import { Link } from "react-router";
import Player from "../components/Player.jsx";
import SessionLink from "../components/SessionLink.jsx";
import { monthOf, sessions } from "../sessions.js";

const [latest, ...older] = sessions;

export default function Home() {
  return (
    <>
      <title>Fish Bowl Sessions</title>
      <h1 className="sr-only">Fish Bowl Sessions</h1>

      {/* as wide as the page, but never so tall that the caption falls off the screen */}
      <section aria-label="Latest session" className="mx-auto max-w-[max(20rem,calc((100svh-12.5rem)*16/9))]">
        <Player session={latest} />
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-10">
          <h2 className="type-title"><Link to={`/sessions/${latest.slug}`} viewTransition className="hover:text-black">{latest.artist}</Link></h2>
          <p className="text-neutral-600">{latest.place}, {monthOf(latest)}</p>
        </div>
      </section>

      <p className="type-lead mx-auto my-24 max-w-[34em] sm:my-40">
        Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.
      </p>

      <section aria-labelledby="recent">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 id="recent" className="text-xl tracking-tight">Recent sessions</h2>
          <Link to="/sessions" viewTransition className="link">All sessions</Link>
        </div>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16">
          {older.slice(0, 4).map((s) => <li key={s.slug}><SessionLink session={s} /></li>)}
        </ul>
      </section>
    </>
  );
}
