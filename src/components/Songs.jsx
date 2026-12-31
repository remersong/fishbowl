import { useState } from "react";

// Click a released song to see where to hear it. One is open at a time.
export default function Songs({ songs }) {
  const [open, setOpen] = useState(null);

  return (
    <ol className="space-y-1">
      {songs.map(({ title, links }, n) => {
        if (!Object.keys(links).length) return <li key={n} className="py-1">{title}</li>;

        const isOpen = open === n, id = `links-${n}`;
        return (
          <li key={n}>
            <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? null : n)} className="flex w-full cursor-pointer items-baseline justify-between gap-4 py-1 text-left underline-offset-4 hover:underline">
              {title}<span aria-hidden="true">{isOpen ? "−" : "+"}</span>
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
