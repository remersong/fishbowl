import { Link } from "react-router";
import Paper from "../components/Paper.jsx";
import { sessions } from "../sessions.js";

// The paper behind the sleeves, in turn
const SHAPES = ["laurel", "trees", "eucalyptus"];

const records = sessions.filter((s) => s.bandcamp);

export default function Music() {
  return (
    <div className="gutters pt-6 sm:pt-12">
      <title>Music | Fish Bowl</title>
      <h1 className="type-title mb-9 sm:mb-16">Music</h1>
      <ul className="grid gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-y-16 lg:grid-cols-3">
        {records.map(({ slug, artist, bandcamp }, n) => (
          <li key={slug}>
            <div className={`wobbles relative p-[13%] ${n % 2 ? "bg-blue text-white" : "bg-sky text-blue"}`}>
              <Paper shape={SHAPES[n % SHAPES.length]} className="absolute inset-0 h-full w-full" />
              {/* just the sleeve, with a play button */}
              <iframe
                className="relative aspect-square w-full"
                src={`https://bandcamp.com/EmbeddedPlayer/album=${bandcamp.album}/size=large/bgcol=ffffff/linkcol=1e46d2/minimal=true/transparent=true/`}
                title={`${bandcamp.title} by ${artist}`}
                loading="lazy"
              />
            </div>
            <h2 className="type-name mt-3.5">{artist}</h2>
            <p>{bandcamp.title}</p>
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
