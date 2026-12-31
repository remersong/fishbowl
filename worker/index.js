// The backend: the sessions the site shows, uploaded photos, the contact form, and the admin (worker/admin.js).
import { admin } from "./admin.js";
import { tidy } from "./session.js";

const LIMITS = { name: 100, email: 200, message: 5000 };

async function contact(request, env) {
  if (request.method !== "POST") return Response.json({ error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });

  const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "local" });
  if (!success) return Response.json({ error: "Too many messages. Try again in a minute." }, { status: 429 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "That message could not be read." }, { status: 400 });

  // "website" is hidden from people, so only bots fill it in. Let them think it worked.
  if (body.website) return Response.json({ ok: true });

  const clean = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (!value) return Response.json({ error: `Please add your ${field}.` }, { status: 400 });
    if (value.length > max) return Response.json({ error: `Your ${field} is too long (${max} characters at most).` }, { status: 400 });
    clean[field] = value;
  }
  if (!/^\S+@\S+\.\S+$/.test(clean.email)) return Response.json({ error: "Please check your email address." }, { status: 400 });

  await env.DB.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)").bind(clean.name, clean.email, clean.message).run();
  return Response.json({ ok: true }, { status: 201 });
}

async function sessions(env) {
  const { results } = await env.DB.prepare("SELECT slug, data FROM sessions WHERE status = 'live' AND deleted_at IS NULL ORDER BY json_extract(data, '$.date') DESC, id DESC").all();
  // no-cache means "ask each time", so a published session shows straight away
  return Response.json(results.map(({ slug, data }) => ({ slug, ...tidy(JSON.parse(data)) })), { headers: { "cache-control": "no-cache" } });
}

async function photo(id, env) {
  const row = await env.DB.prepare("SELECT type, data FROM photos WHERE id = ?").bind(id).first();
  if (!row) return new Response("Not found.", { status: 404 });
  return new Response(new Uint8Array(row.data), { headers: { "content-type": row.type, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url), { pathname } = url;
    if (pathname === "/api/contact") return contact(request, env);
    if (pathname === "/api/sessions") return sessions(env);
    if (pathname.startsWith("/api/admin/")) return admin(request, env, url);
    if (pathname.startsWith("/photos/")) return photo(pathname.slice(8), env);
    return Response.json({ error: "Not found." }, { status: 404 });
  },
};
