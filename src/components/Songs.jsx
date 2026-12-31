import { useState } from "react";
import { listen } from "../listen.js";

// Click a released song to see where to hear it. One is open at a time.
export default function Songs({ session }) {
  const [open, setOpen] = useState(null);

  return (
    <ol className="space-y-1">
      {session.songs.map((song, n) => {
        const links = listen[session.slug]?.[song];
        if (!links) return <li key={song} className="py-1">{song}</li>;

        const isOpen = open === song, id = `links-${n}`;
        return (
          <li key={song}>
            <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : song)} className="flex w-full cursor-pointer items-baseline justify-between gap-4 py-1 text-left underline-offset-4 hover:underline">
              {song}<span aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            <ul id={id} hidden={!isOpen} className="space-y-1 pt-1 pb-4 pl-4">
              {Object.entries(links).map(([service, url]) => (
                <li key={service}><a href={url} target="_blank" rel="noreferrer" className="text-neutral-600 underline underline-offset-4 hover:text-black">{service}</a></li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
