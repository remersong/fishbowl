import { Link } from "react-router";
import { useSessions } from "../sessions.js";

export default function Music() {
  const records = useSessions().filter((s) => s.bandcamp);
  return (
    <>
      <title>Music | Fish Bowl</title>
      <h1 className="mb-10 sm:mb-16">Music</h1>
      <ul className="border-b border-neutral-200">
        {records.map(({ slug, artist, bandcamp }) => (
          <li key={slug} className="grid gap-6 border-t border-neutral-200 py-10 lg:grid-cols-2 lg:gap-8">
            <div>
              <h2 className="text-2xl">{artist}</h2>
              <p className="mt-1 max-w-md text-neutral-600">{bandcamp.title}</p>
              <p className="mt-5 flex gap-6">
                <a href={bandcamp.url} className="underline underline-offset-4">Bandcamp</a>
                <Link to={`/sessions/${slug}`} className="underline underline-offset-4">Watch the session</Link>
              </p>
            </div>
            <iframe
              className="h-80 w-full"
              src={`https://bandcamp.com/EmbeddedPlayer/album=${bandcamp.album}/size=large/bgcol=ffffff/linkcol=000000/artwork=small/transparent=true/`}
              title={`${bandcamp.title} by ${artist}`}
              loading="lazy"
            />
          </li>
        ))}
      </ul>
    </>
  );
}
