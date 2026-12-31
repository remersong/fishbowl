// Fills in what it can from YouTube and Bandcamp, so there is less to type.

export class Problem extends Error {}

const CHANNEL_UPLOADS = "UUsKCvMHy2Y723UoybyXJtXg"; // the Fish Bowl channel's list of uploads

export function videoId(input) {
  const typed = String(input ?? "").trim();
  if (/^[\w-]{11}$/.test(typed)) return typed;
  try {
    const url = new URL(typed.includes("://") ? typed : `https://${typed}`);
    const host = url.hostname.replace(/^(www|m|music)\./, "");
    const id = host === "youtu.be" ? url.pathname.split("/")[1] : host === "youtube.com" ? url.searchParams.get("v") ?? url.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)/)?.[1]
      : host === "studio.youtube.com" ? url.pathname.match(/^\/video\/([^/]+)/)?.[1] : null;
    return /^[\w-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}

const get = (url) => fetch(url, { signal: AbortSignal.timeout(8000) }).catch(() => null);

async function youtube(path, params, key) {
  const res = await get(`https://www.googleapis.com/youtube/v3/${path}?${new URLSearchParams({ ...params, key })}`);
  if (res?.ok) return res.json();
  console.error("YouTube API", path, res?.status, await res?.text().catch(() => ""));
  return null;
}

// Fish Bowl's titles read "Artist | Live set in Place", and its descriptions follow a pattern too:
// songs in quotes, then "Directed, shot, and edited by Owen Smith" and so on.
export function read(title, description = "") {
  const [artist, rest = ""] = title.split(/\s+[|–—]\s+/);
  const intro = description.split("\n\n")[0];
  const place = description.match(/\b[Ff]ilmed (?:at|in|on) (?:the )?(\p{Lu}[^.\n]*)/u)?.[1]
    ?? rest.match(/\b(?:in|at|on|under|beside|by) (?:the )?(\p{Lu}.*)$/u)?.[1]
    ?? intro.match(/["”],?[^"”.]*\b(?:in|at) (?:the )?(\p{Lu}[^.,\n]*)/u)?.[1] ?? "";
  const songs = [...intro.matchAll(/["“]([^"“”]+)["”]/g)].map((m) => m[1].replace(/[,.]$/, "").replaceAll("'", "’"));
  const credits = [];
  for (const [, role, name] of description.matchAll(/(?:^|[.\n]\s*)(\p{Lu}[^.\n"“”]*?) by (\p{Lu}[^.\n]*)/gu)) {
    const job = role.replace(/, and /, " and ").replace(/ played$/, "").trim();
    if (job.length <= 40) credits.push({ role: job, name: name.trim() });
  }
  return { artist: artist.trim(), place: place.trim(), songs, credits };
}

const ISO = /^P(?:(\d+)D)?T?(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/;
export function minutesOf(duration) {
  const [, d = 0, h = 0, m = 0, s = 0] = duration?.match(ISO)?.map((n) => Number(n ?? 0)) ?? [];
  return Math.max(1, Math.round(d * 1440 + h * 60 + m + s / 60)) || null;
}

// The day in California, where a session posted in the evening is still that day's
const dayOf = (time) => new Date(time).toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });

export async function lookUpVideo(input, env) {
  const id = videoId(input);
  if (!id) throw new Problem("That doesn’t look like a YouTube link.");

  if (env.YOUTUBE_KEY) {
    const answer = await youtube("videos", { part: "snippet,contentDetails", id }, env.YOUTUBE_KEY);
    if (answer && !answer.items?.length) throw new Problem("YouTube can’t find that video. If it’s private, make it unlisted or public first.");
    if (answer) {
      const { snippet, contentDetails } = answer.items[0];
      return { video: id, ...read(snippet.title, snippet.description), date: dayOf(snippet.publishedAt), minutes: minutesOf(contentDetails.duration) };
    }
  }
  // Without a key YouTube only gives the title
  const res = await get(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`);
  if (res?.ok) return { video: id, ...read((await res.json()).title), date: "", minutes: null };
  if (res && res.status < 500) throw new Problem("YouTube can’t find that video. If it’s private, make it unlisted or public first.");
  throw new Problem("YouTube isn’t answering. Try again in a moment.");
}

export async function latestVideos(env) {
  if (!env.YOUTUBE_KEY) return [];
  const answer = await youtube("playlistItems", { part: "snippet", playlistId: CHANNEL_UPLOADS, maxResults: 25 }, env.YOUTUBE_KEY);
  return (answer?.items ?? []).map(({ snippet }) => ({ video: snippet.resourceId.videoId, title: snippet.title, date: dayOf(snippet.publishedAt) }));
}

const decode = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");

export async function lookUpBandcamp(input) {
  let url;
  try { url = new URL(String(input).trim()); } catch { /* handled below */ }
  // Only ever fetch bandcamp.com
  if (url?.protocol !== "https:" || !/^[a-z0-9-]+\.bandcamp\.com$/.test(url.hostname) || url.port) throw new Problem("That doesn’t look like a Bandcamp link.");
  if (!url.pathname.startsWith("/album/")) throw new Problem("Open the album on Bandcamp and paste that link. It has /album/ in it.");
  url.search = url.hash = "";
  const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(8000) }).catch(() => null);
  if (!res?.ok) throw new Problem("Bandcamp can’t find that album. Check the link and try again.");
  const html = await res.text();
  const item = JSON.parse(decode(html.match(/<meta name="bc-page-properties"\s+content="([^"]*)"/)?.[1] ?? "null"));
  const title = decode(html.match(/<meta property="og:title"\s+content="([^"]*)"/)?.[1] ?? "").replace(/, by [^,]*$/, "");
  if (item?.item_type !== "a" || !Number.isInteger(item.item_id)) throw new Problem("Bandcamp’s page didn’t say which album it is. Try again in a moment.");
  return { album: item.item_id, title, url: url.href };
}
