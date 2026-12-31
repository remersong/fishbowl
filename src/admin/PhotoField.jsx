import { useRef, useState } from "react";
import Photo from "../components/Photo.jsx";
import { api } from "./api.js";
import { isReal, youtubePhotos } from "./photos.js";
import { Button, Problem } from "./ui.jsx";

// Shrinks a photo in the browser, so nobody has to think about file sizes
async function shrink(file) {
  const picture = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!picture) throw new Error("This browser can’t open that file. Try a JPG or PNG.");
  for (const [longest, quality] of [[2000, 0.86], [2000, 0.72], [1600, 0.7], [1200, 0.65]]) {
    const scale = Math.min(1, longest / Math.max(picture.width, picture.height));
    const canvas = Object.assign(document.createElement("canvas"), { width: Math.round(picture.width * scale), height: Math.round(picture.height * scale) });
    const paint = canvas.getContext("2d");
    paint.fillStyle = "#fff"; // JPEG has no transparency
    paint.fillRect(0, 0, canvas.width, canvas.height);
    paint.drawImage(picture, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (blob && blob.size < 1_800_000) return blob;
  }
  throw new Error("That photo is too big to use.");
}

const clamp = (n) => Math.min(100, Math.max(0, Math.round(n)));
const ARROWS = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] };

export default function PhotoField({ data, change }) {
  const { photo, video } = data;
  const [own, setOwn] = useState(photo && !photo.src.startsWith("https:") ? [photo.src] : []);
  const [broken, setBroken] = useState([]);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const [error, setError] = useState(null);
  const file = useRef(null);
  const choices = [...new Set([...own, photo?.src, ...youtubePhotos(video)])].filter((src) => src && !broken.includes(src));

  async function upload(chosen) {
    if (!chosen || busy) return;
    setBusy(true); setError(null);
    try {
      const { src } = await api("photos", { method: "POST", body: await shrink(chosen) });
      setOwn((all) => [src, ...all]);
      change({ photo: { src, x: 50, y: 50 } });
    } catch (problem) { setError(problem); }
    setBusy(false);
  }

  const point = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    if (e.detail) change({ photo: { ...photo, x: clamp(((e.clientX - left) / width) * 100), y: clamp(((e.clientY - top) / height) * 100) } }); // detail is 0 for a key press
  };
  const nudge = (e) => {
    const by = ARROWS[e.key];
    if (!by) return;
    e.preventDefault();
    change({ photo: { ...photo, x: clamp(photo.x + by[0]), y: clamp(photo.y + by[1]) } });
  };

  return (
    <div
      onDragOver={(e) => { if (e.dataTransfer.types.includes("Files")) { e.preventDefault(); setOver(true); } }}
      onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOver(false); }}
      onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files[0]); }}
      className={over ? "outline-2 outline-offset-8 outline-black outline-dashed" : ""}
    >
      {photo && (
        <>
          <p className="mb-3">Click on the face, so it’s never cropped out.</p>
          <div className="flex items-start gap-3">
            <button type="button" onClick={point} onKeyDown={nudge} aria-label="Where the face is. Click it, or move the marker with the arrow keys" className="relative min-w-0 flex-1 cursor-crosshair">
              <img src={photo.src} alt="" draggable={false} className="block w-full" />
              <span aria-hidden="true" className="pointer-events-none absolute size-8 -translate-1/2 rounded-full border-2 border-white shadow-[0_0_0_1.5px_#000,inset_0_0_0_1.5px_#000]" style={{ left: `${photo.x}%`, top: `${photo.y}%` }} />
            </button>
            <div className="w-1/4 shrink-0">
              <Photo session={data} eager className="aspect-4/5" />
              <p className="mt-1.5 text-sm text-neutral-600">On the Sessions page</p>
            </div>
          </div>
        </>
      )}
      <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
        {choices.map((src) => (
          <button key={src} type="button" aria-label="Use this photo" aria-pressed={photo?.src === src} onClick={() => photo?.src !== src && change({ photo: { src, x: 50, y: 50 } })} className="cursor-pointer outline-offset-2 aria-pressed:outline-2 aria-pressed:outline-black">
            <img src={src} alt="" className="aspect-video w-full bg-neutral-200 object-cover" onError={() => setBroken((all) => [...all, src])} onLoad={(e) => { if (src.startsWith("https:") && !isReal(e.currentTarget)) setBroken((all) => [...all, src]); }} />
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Button onClick={() => file.current.click()} disabled={busy}>{busy ? "Uploading" : "Upload a photo"}</Button>
        <span className="hidden text-neutral-600 lg:inline">or drop one here</span>
        <input ref={file} type="file" accept="image/*" aria-label="Upload a photo" className="hidden" onChange={(e) => { upload(e.target.files[0]); e.target.value = ""; }} />
      </div>
      <Problem error={error} className="mt-3" />
    </div>
  );
}
