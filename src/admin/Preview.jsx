import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const SIZES = { Computer: 1280, Phone: 390 };

// The real page, shrunk to fit, following along as you type
export default function Preview({ data }) {
  const [size, setSize] = useState(() => (innerWidth < 1024 ? "Phone" : "Computer"));
  const [space, setSpace] = useState(null);
  const box = useRef(null), frame = useRef(null), latest = useRef(data);

  const send = useCallback(() => {
    const session = { ...latest.current, songs: latest.current.songs.filter((s) => s.title.trim()), credits: latest.current.credits.filter((c) => c.role && c.name) };
    frame.current?.contentWindow?.postMessage({ session }, location.origin);
  }, []);
  useEffect(() => { latest.current = data; send(); }, [data, send]);
  useEffect(() => {
    const hear = (e) => { if (e.source === frame.current?.contentWindow && e.data?.ready) send(); };
    addEventListener("message", hear);
    return () => removeEventListener("message", hear);
  }, [send]);

  useLayoutEffect(() => {
    const watch = new ResizeObserver(([{ contentRect }]) => setSpace(contentRect));
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);

  const width = SIZES[size], scale = space ? Math.min(1, space.width / width) : 1;
  return (
    <div className="flex h-full flex-col">
      <div role="group" aria-label="Preview size" className="flex gap-5 pb-3">
        {Object.keys(SIZES).map((name) => (
          <button key={name} type="button" aria-pressed={size === name} onClick={() => setSize(name)} className={`cursor-pointer underline-offset-8 hover:underline ${size === name ? "underline" : "text-neutral-600"}`}>{name}</button>
        ))}
      </div>
      <div ref={box} className="relative min-h-0 flex-1 overflow-hidden">
        {space?.width > 0 && (
          <iframe ref={frame} src="/admin/preview" title="Preview of the page" className="absolute top-0 left-1/2 origin-top border border-neutral-300 bg-white"
            style={{ width, height: space.height / scale, transform: `translateX(-50%) scale(${scale})` }} />
        )}
      </div>
    </div>
  );
}
