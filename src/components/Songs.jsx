import { useState } from "react";
import { listen } from "../listen.js";

// Click a released song to see where to hear it. One is open at a time.
export default function Songs({ session }) {
  const [open, setOpen] = useState(null);

  return (
    <ol>
      {session.songs.map((song, n) => {
        const links = listen[session.slug]?.[song];
        if (!links) return <li key={song} className="type-head py-2">{song}</li>;

        const isOpen = open === song, id = `links-${n}`;
        return (
          <li key={song}>
            <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : song)} className={`flex w-full cursor-pointer items-baseline justify-between gap-6 type-head py-2 text-left hover:text-blue ${isOpen ? "text-blue" : ""}`}>
              {song}
              <svg viewBox="0 0 20 20" aria-hidden="true" className="w-5 shrink-0 sm:w-7 self-center" stroke="currentColor" strokeWidth="2.4"><path d={isOpen ? "M2 10h16" : "M2 10h16M10 2v16"} /></svg>
            </button>
            {/* opens by growing, so you see where the links came from */}
            <div id={id} inert={!isOpen} className={`grid transition-[grid-template-rows] duration-250 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <ul className="flex flex-wrap gap-x-6 gap-y-1 overflow-hidden">
                {Object.entries(links).map(([service, url]) => (
                  <li key={service} className="pt-1 pb-5"><a href={url} target="_blank" rel="noreferrer" className="link">{service}</a></li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
