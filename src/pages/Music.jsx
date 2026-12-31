import { Link } from "react-router";
import { sessions } from "../sessions.js";

const records = sessions.filter((s) => s.bandcamp);

export default function Music() {
  return (
    <div className="pt-8 sm:pt-16">
      <title>Music | Fish Bowl</title>
      <h1 className="type-title mb-8 sm:mb-14">Music</h1>
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-3">
        {records.map(({ slug, artist, bandcamp }) => (
          <li key={slug}>
            {/* just the sleeve, with a play button */}
            <iframe
              className="aspect-square w-full"
              src={`https://bandcamp.com/EmbeddedPlayer/album=${bandcamp.album}/size=large/bgcol=ffffff/linkcol=0b4d30/minimal=true/transparent=true/`}
              title={`${bandcamp.title} by ${artist}`}
              loading="lazy"
            />
            <h2 className="mt-3 text-xl leading-snug tracking-tight">{artist}</h2>
            <p className="text-neutral-600">{bandcamp.title}</p>
            <p className="mt-2 flex gap-5">
              <a href={bandcamp.url} className="link">Bandcamp</a>
              <Link to={`/sessions/${slug}`} viewTransition className="link">Watch the session</Link>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
