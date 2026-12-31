import { useRef, useState } from "react";
import { addLinks, SERVICES } from "./services.js";
import { Button, IconButton, input } from "./ui.jsx";

const swap = (list, a, b) => list.with(a, list[b]).with(b, list[a]);

function Links({ song, artist, change }) {
  const [typed, setTyped] = useState("");
  const [note, setNote] = useState("");
  const have = Object.entries(song.links);
  const query = encodeURIComponent(`${artist} ${song.title}`.trim());

  function take(text) {
    const { links, found, unknown } = addLinks(song.links, text);
    if (!found) return setTyped(text);
    change({ ...song, links });
    setTyped("");
    setNote(unknown ? "That link isn’t from a music service this page knows." : "");
  }

  return (
    <div className="mt-2">
      {have.length > 0 && (
        <ul className="mb-2 flex flex-wrap gap-2">
          {have.map(([service, url]) => (
            <li key={service} className="flex items-center bg-neutral-100">
              <a href={url} target="_blank" rel="noreferrer" className="py-1.5 pl-3 underline-offset-4 hover:underline">{service}</a>
              <button type="button" aria-label={`Remove the ${service} link`} title="Remove" className="cursor-pointer px-2.5 py-1.5 text-neutral-600 hover:text-black" onClick={() => { const { [service]: _, ...links } = song.links; change({ ...song, links }); }}>×</button>
            </li>
          ))}
        </ul>
      )}
      <input aria-label={`Streaming links for ${song.title || "this song"}`} placeholder="Paste streaming links" value={typed} onChange={(e) => { setNote(""); take(e.target.value); }} autoComplete="off" className={input} />
      {note && <p role="alert" className="mt-1.5 text-red-700">{note}</p>}
      {song.title && (
        <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-neutral-600">
          {SERVICES.some((s) => s.search && !song.links[s.name]) && "Look for it on"}
          {SERVICES.filter((s) => s.search && !song.links[s.name]).map((s) => (
            <a key={s.name} href={s.search + query} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-black">{s.name}</a>
          ))}
        </p>
      )}
    </div>
  );
}

export default function SongsField({ data, change }) {
  const { songs, artist } = data;
  const list = useRef(null);
  const set = (next) => change({ songs: next });
  const focus = (n) => requestAnimationFrame(() => list.current?.querySelectorAll("[data-title]")[n]?.focus());
  const addAfter = (n) => { set(songs.toSpliced(n + 1, 0, { title: "", links: {} })); focus(n + 1); };

  return (
    <>
      <ol ref={list} className="space-y-7">
        {songs.map((song, n) => (
          <li key={n}>
            <div className="flex items-center gap-1">
              <input
                data-title aria-label={`Song ${n + 1}`} placeholder="Song title" value={song.title} autoComplete="off" className={`${input} mr-1 font-medium`}
                onChange={(e) => set(songs.with(n, { ...song, title: e.target.value }))}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addAfter(n); } }}
                // a pasted list becomes a song on each line
                onPaste={(e) => {
                  const lines = e.clipboardData.getData("text").split("\n").map((line) => line.trim()).filter(Boolean);
                  if (lines.length < 2) return;
                  e.preventDefault();
                  const more = lines.map((title) => ({ title, links: {} }));
                  set(song.title ? songs.toSpliced(n + 1, 0, ...more) : songs.toSpliced(n, 1, { ...more[0], links: song.links }, ...more.slice(1)));
                }}
              />
              <IconButton icon="up" label="Move up" disabled={n === 0} onClick={() => set(swap(songs, n, n - 1))} />
              <IconButton icon="down" label="Move down" disabled={n === songs.length - 1} onClick={() => set(swap(songs, n, n + 1))} />
              <IconButton icon="remove" label="Remove this song" onClick={() => set(songs.toSpliced(n, 1))} />
            </div>
            <Links song={song} artist={artist} change={(next) => set(songs.with(n, next))} />
          </li>
        ))}
      </ol>
      <Button className={songs.length ? "mt-6" : ""} onClick={() => addAfter(songs.length - 1)}>Add a song</Button>
    </>
  );
}
