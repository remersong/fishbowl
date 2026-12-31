import { Link } from "react-router";
import Player from "../components/Player.jsx";
import { monthOf, sessions, still } from "../sessions.js";

const [latest, ...older] = sessions;

export default function Home() {
  return (
    <>
      <title>Fish Bowl Sessions</title>
      <h1 className="sr-only">Fish Bowl Sessions</h1>

      <section aria-label="Latest session">
        <Player session={latest} />
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
          <h2 className="text-3xl sm:text-4xl"><Link to={`/sessions/${latest.slug}`}>{latest.artist}</Link></h2>
          <p className="text-neutral-600">{latest.place}, {monthOf(latest)}</p>
        </div>
      </section>

      <p className="my-20 max-w-2xl text-2xl leading-snug tracking-tight sm:my-32 sm:text-3xl">
        Live sessions, recorded outdoors around Southern California.
      </p>

      <section aria-labelledby="recent">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 id="recent">Recent videos</h2>
          <Link to="/sessions" className="underline underline-offset-4">All sessions</Link>
        </div>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {older.slice(0, 4).map((s) => (
            <li key={s.slug}>
              <Link to={`/sessions/${s.slug}`} className="block">
                <img src={still(s)} width="1280" height="720" alt="" loading="lazy" className="aspect-video w-full object-cover" />
                <h3 className="mt-3 text-lg font-medium">{s.artist}</h3>
                <p className="text-neutral-600">{s.place}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
