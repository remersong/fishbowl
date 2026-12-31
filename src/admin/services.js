// The music services a song can link to, in the order the site lists them
export const SERVICES = [
  { name: "Spotify", hosts: ["spotify.com", "spotify.link"], search: "https://open.spotify.com/search/" },
  { name: "Apple Music", hosts: ["music.apple.com", "itunes.apple.com"], search: "https://music.apple.com/us/search?term=" },
  { name: "YouTube", hosts: ["youtube.com", "youtu.be"], search: "https://music.youtube.com/search?q=" },
  { name: "Tidal", hosts: ["tidal.com"], search: "https://tidal.com/search?q=" },
  { name: "Amazon Music", hosts: ["music.amazon.com", "amazon.com"], search: "https://music.amazon.com/search/" },
  { name: "Bandcamp", hosts: ["bandcamp.com"], search: "https://bandcamp.com/search?q=" },
  { name: "SoundCloud", hosts: ["soundcloud.com"] },
  { name: "Deezer", hosts: ["deezer.com", "deezer.page.link"] },
];

export function serviceOf(link) {
  try {
    const { hostname } = new URL(link);
    return SERVICES.find(({ hosts }) => hosts.some((host) => hostname === host || hostname.endsWith(`.${host}`)))?.name;
  } catch { return undefined; }
}

// Adds every link found in some pasted text, and says how many it didn't know
export function addLinks(links, pasted) {
  const found = pasted.match(/https?:\/\/[^\s<>"]+/g) ?? [];
  const all = { ...links };
  let unknown = 0;
  for (const link of found) {
    const service = serviceOf(link);
    if (service) all[service] = link.replace(/^http:/, "https:"); else unknown++;
  }
  const ordered = Object.fromEntries(SERVICES.filter(({ name }) => all[name]).map(({ name }) => [name, all[name]]));
  return { links: ordered, found: found.length, unknown };
}
