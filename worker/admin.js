import { createRemoteJWKSet, jwtVerify } from "jose";
import { latestVideos, lookUpBandcamp, lookUpVideo, Problem } from "./lookup.js";
import { clean, missing, slugOf } from "./session.js";

const say = (error, status, more) => Response.json({ error, ...more }, { status });

// Cloudflare Access signs people in before they get here. This checks its signature as well, so a mistake in
// the Access settings leaves the admin closed. Returns the person's email, or null.
let keys;
async function whoIs(request, env) {
  // true only under `npm run dev`. A build replaces it with false.
  if (import.meta.env.DEV) return "you@localhost";
  if (!env.ACCESS_TEAM || !env.ACCESS_AUD) return null;
  const issuer = `https://${env.ACCESS_TEAM}.cloudflareaccess.com`;
  keys ??= createRemoteJWKSet(new URL(`${issuer}/cdn-cgi/access/certs`));
  try {
    const { payload } = await jwtVerify(request.headers.get("cf-access-jwt-assertion") ?? "", keys, { issuer, audience: env.ACCESS_AUD, algorithms: ["RS256"] });
    return payload.email || null;
  } catch { return null; }
}

const COLUMNS = "id, slug, status, data, version, updated_by, updated_at";
const show = (row) => ({ id: row.id, slug: row.slug, status: row.status, version: row.version, updatedBy: row.updated_by, updatedAt: `${row.updated_at.replace(" ", "T")}Z`, data: JSON.parse(row.data) });

async function freeSlug(artist, id, env) {
  const base = slugOf(artist);
  const { results } = await env.DB.prepare("SELECT slug FROM sessions WHERE slug IS NOT NULL AND id != ?").bind(id).all();
  const taken = new Set(results.map((row) => row.slug));
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!taken.has(slug)) return slug;
  }
}

async function save(id, request, env, who) {
  const body = await request.json().catch(() => null);
  const row = await env.DB.prepare(`SELECT ${COLUMNS} FROM sessions WHERE id = ? AND deleted_at IS NULL`).bind(id).first();
  if (!row) return say("This session was deleted.", 404);
  if (!body?.data || !["draft", "live"].includes(body.status)) return say("That could not be read.", 400);

  const data = clean(body.data);
  if (body.status === "live" && missing(data).length) return say("Some things are still missing.", 422, { missing: missing(data) });
  // The address is chosen the first time it goes live, and then stays, so shared links keep working
  const slug = row.slug ?? (body.status === "live" ? await freeSlug(data.artist, id, env) : null);

  const saved = await env.DB.prepare(`UPDATE sessions SET data = ?, status = ?, slug = ?, version = version + 1, updated_by = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? AND version = ? AND deleted_at IS NULL RETURNING ${COLUMNS}`)
    .bind(JSON.stringify(data), body.status, slug, who, id, body.version ?? 0).first();
  if (!saved) return say(`${row.updated_by || "Someone"} changed this session while you had it open.`, 409);
  return Response.json(show(saved));
}

const KINDS = [["image/jpeg", [0xff, 0xd8, 0xff]], ["image/png", [0x89, 0x50, 0x4e, 0x47]], ["image/webp", [0x52, 0x49, 0x46, 0x46]]];
async function addPhoto(request, env) {
  const bytes = await request.arrayBuffer();
  const start = new Uint8Array(bytes.slice(0, 4));
  const type = KINDS.find(([, magic]) => magic.every((byte, n) => start[n] === byte))?.[0];
  if (!type) return say("That file isn’t a photo this page can use. Try a JPG or PNG.", 415);
  if (bytes.byteLength > 1_900_000) return say("That photo is too big.", 413);
  const id = crypto.randomUUID();
  await env.DB.prepare("INSERT INTO photos (id, type, data) VALUES (?, ?, ?)").bind(id, type, bytes).run();
  return Response.json({ src: `/photos/${id}` }, { status: 201 });
}

async function route(request, env, url, who) {
  const [what, id, action] = url.pathname.replace("/api/admin/", "").split("/");
  const { method } = request;
  const is = (m, path) => method === m && path;

  if (is("GET", what === "sessions" && !id)) {
    const { results } = await env.DB.prepare(`SELECT ${COLUMNS} FROM sessions WHERE deleted_at IS NULL ORDER BY status = 'live', json_extract(data, '$.date') DESC, id DESC`).all();
    return Response.json({ who, sessions: results.map(show) });
  }
  if (is("POST", what === "sessions" && !id)) {
    const data = clean((await request.json().catch(() => null))?.data);
    const row = await env.DB.prepare(`INSERT INTO sessions (data, updated_by) VALUES (?, ?) RETURNING ${COLUMNS}`).bind(JSON.stringify(data), who).first();
    return Response.json(show(row), { status: 201 });
  }
  if (what === "sessions" && /^\d+$/.test(id)) {
    if (is("GET", !action)) {
      const row = await env.DB.prepare(`SELECT ${COLUMNS} FROM sessions WHERE id = ? AND deleted_at IS NULL`).bind(+id).first();
      return row ? Response.json(show(row)) : say("This session was deleted.", 404);
    }
    if (is("PUT", !action)) return save(+id, request, env, who);
    if (is("DELETE", !action) || is("POST", action === "restore")) {
      await env.DB.prepare(`UPDATE sessions SET deleted_at = ${method === "DELETE" ? "CURRENT_TIMESTAMP" : "NULL"}, version = version + 1, updated_by = ? WHERE id = ?`).bind(who, +id).run();
      return Response.json({ ok: true });
    }
  }
  if (is("POST", what === "photos")) return addPhoto(request, env);
  if (is("GET", what === "video")) return Response.json(await lookUpVideo(url.searchParams.get("link"), env));
  if (is("GET", what === "videos")) return Response.json(await latestVideos(env));
  if (is("GET", what === "bandcamp")) return Response.json(await lookUpBandcamp(url.searchParams.get("link")));
  if (is("GET", what === "messages")) {
    const { results } = await env.DB.prepare("SELECT id, name, email, message, sent_at FROM messages ORDER BY id DESC LIMIT 200").all();
    return Response.json(results.map(({ sent_at, ...rest }) => ({ ...rest, sentAt: `${sent_at.replace(" ", "T")}Z` })));
  }
  return say("Not found.", 404);
}

export async function admin(request, env, url) {
  const who = await whoIs(request, env);
  if (!who) return say("Please sign in.", 401);
  // Another website must not be able to use someone's sign-in to change things
  if (request.method !== "GET" && request.headers.get("origin") !== url.origin) return say("Not allowed.", 403);
  try {
    const res = await route(request, env, url, who);
    res.headers.set("cache-control", "no-store");
    return res;
  } catch (error) {
    if (error instanceof Problem) return say(error.message, 422);
    console.error(error);
    return say("Something went wrong on our side. Try again in a moment.", 500);
  }
}
