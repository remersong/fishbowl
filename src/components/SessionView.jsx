import Player from "./Player.jsx";
import Songs from "./Songs.jsx";
import { monthOf } from "../sessions.js";

// Everything about one session. The site and the admin's preview both show this, so they always match.
export default function SessionView({ session }) {
  return (
    <>
      <Player session={session} />
      <div className="mt-8 grid gap-12 sm:mt-12 lg:grid-cols-2">
        <div>
          <h1>{session.artist}</h1>
          <p className="mt-3 text-neutral-600">{[session.place, monthOf(session)].filter(Boolean).join(", ")}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          <section>
            <h2 className="mb-3 text-base">Songs</h2>
            <Songs songs={session.songs} />
            {session.bandcamp && <a href={session.bandcamp.url} className="mt-6 inline-block underline underline-offset-4">Listen on Bandcamp</a>}
          </section>
          {session.credits.length > 0 && (
            <section>
              <h2 className="mb-3 text-base">Credits</h2>
              <dl className="space-y-3">
                {session.credits.map(({ role, name }, n) => (
                  <div key={n}><dt className="text-sm text-neutral-600">{role}</dt><dd>{name}</dd></div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
