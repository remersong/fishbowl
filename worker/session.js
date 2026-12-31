// What a session is made of. Everything saved goes through clean(), so the site can trust what it reads.

const text = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const percent = (value) => (Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 50);
const list = (value, max) => (Array.isArray(value) ? value.slice(0, max) : []).filter((item) => item && typeof item === "object");

const web = (value) => {
  try {
    const url = new URL(text(value, 1000));
    return url.protocol === "https:" ? url.href : "";
  } catch { return ""; }
};

const PHOTO = /^(\/sessions\/[\w-]+\.webp|\/photos\/[\w-]+|https:\/\/i\.ytimg\.com\/vi\/[\w-]{11}\/\w+\.jpg)$/;

export function clean(data) {
  const { video, minutes, artist, place, date, photo, songs, credits, bandcamp } = data ?? {};
  return {
    video: /^[\w-]{11}$/.test(video) ? video : "",
    minutes: Number.isInteger(minutes) && minutes > 0 ? minutes : null,
    artist: text(artist, 100),
    place: text(place, 100),
    date: /^\d{4}-\d\d-\d\d$/.test(date) && !Number.isNaN(Date.parse(date)) ? date : "",
    photo: PHOTO.test(photo?.src) ? { src: photo.src, x: percent(photo.x), y: percent(photo.y) } : null,
    songs: list(songs, 30).map((song) => ({
      title: text(song.title, 200),
      links: Object.fromEntries(Object.entries(song.links ?? {}).slice(0, 20).map(([service, url]) => [text(service, 40), web(url)]).filter(([service, url]) => service && url)),
    })),
    credits: list(credits, 30).map((credit) => ({ role: text(credit.role, 100), name: text(credit.name, 100) })),
    bandcamp: Number.isInteger(bandcamp?.album) && web(bandcamp.url) ? { album: bandcamp.album, title: text(bandcamp.title, 200), url: web(bandcamp.url) } : null,
  };
}

// Rows left empty in the form are fine in a draft, but never reach the site
export const tidy = (data) => ({
  ...data,
  songs: data.songs.filter((song) => song.title),
  credits: data.credits.filter((credit) => credit.role && credit.name),
});

const NEEDED = ["video", "artist", "place", "date", "photo"];
export const missing = (data) => [...NEEDED.filter((field) => !data[field]), ...(data.songs.some((song) => song.title) ? [] : ["songs"])];

export const slugOf = (artist) =>
  artist.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/['’.]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "session";
