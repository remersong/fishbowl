import { Link } from "react-router";
import { sessions } from "../sessions.js";

const records = sessions.filter((s) => s.bandcamp);
// Sleeves step across the page. Bandcamp's player stops being square if it gets much wider than this
const SLEEVES = ["lg:col-start-1", "lg:col-start-6", "lg:col-start-3", "lg:col-start-9", "lg:col-start-5"];

export default function Music() {
  return (
    <div className="gutters pt-32 sm:pt-44">
      <title>Music | Fish Bowl</title>
      <h1 className="type-title mb-12 sm:mb-20">Music</h1>
      <ul className="grid items-end gap-x-8 gap-y-16 sm:grid-cols-2 sm:gap-y-28 lg:grid-cols-12">
        {records.map(({ slug, artist, bandcamp }, n) => (
          <li key={slug} className={`max-w-120 lg:col-span-4 ${SLEEVES[n % SLEEVES.length]}`}>
            {/* just the sleeve, with a play button */}
            <iframe
              className="aspect-square w-full bg-[#e8ebe9]"
              src={`https://bandcamp.com/EmbeddedPlayer/album=${bandcamp.album}/size=large/bgcol=ffffff/linkcol=07502f/minimal=true/transparent=true/`}
              title={`${bandcamp.title} by ${artist}`}
              loading="lazy"
            />
            <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">{artist}</h2>
            <p className="italic">{bandcamp.title}</p>
            <p className="mt-3 flex gap-6">
              <a href={bandcamp.url} className="link">Bandcamp</a>
              <Link to={`/sessions/${slug}`} viewTransition className="link">Watch the session</Link>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
