const at = (video, name) => `https://i.ytimg.com/vi/${video}/${name}.jpg`;

// The cover, and three moments YouTube picks from every video
export const youtubePhotos = (video) => video ? ["maxresdefault", "maxres1", "maxres2", "maxres3"].map((name) => at(video, name)) : [];

// YouTube sends a tiny grey picture for one it doesn't have
export const isReal = (img) => img.naturalWidth > 120;

const exists = (src) => new Promise((done) => {
  const img = new Image();
  img.onload = () => done(isReal(img));
  img.onerror = () => done(false);
  img.src = src;
});

// The one to start with. A brand new video may only have a small cover, or nothing yet.
export async function firstPhoto(video) {
  for (const name of ["maxres1", "maxres2", "maxresdefault", "hqdefault"]) {
    if (await exists(at(video, name))) return { src: at(video, name), x: 50, y: 50 };
  }
  return null;
}
