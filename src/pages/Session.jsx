import { Link, useParams } from "react-router";
import Player from "../components/Player.jsx";
import Songs from "../components/Songs.jsx";
import { monthOf, sessions } from "../sessions.js";
import NotFound from "./NotFound.jsx";

export default function Session() {
  const { slug } = useParams();
  const at = sessions.findIndex((s) => s.slug === slug);
  if (at < 0) return <NotFound />;

  const session = sessions[at], newer = sessions[at - 1], older = sessions[at + 1];
  return (
    <>
      <title>{`${session.artist} | Fish Bowl`}</title>
      {/* the key gives each session a fresh player, so the last video stops */}
      <Player key={slug} session={session} />

      <div className="mt-8 grid gap-12 sm:mt-12 lg:grid-cols-2">
        <div>
          <h1>{session.artist}</h1>
          <p className="mt-3 text-neutral-600">{session.place}, {monthOf(session)}</p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2">
          <section>
            <h2 className="mb-3 text-base">Songs</h2>
            <Songs key={slug} session={session} />
            {session.bandcamp && <a href={session.bandcamp.url} className="mt-6 inline-block underline underline-offset-4">Listen on Bandcamp</a>}
          </section>
          <section>
            <h2 className="mb-3 text-base">Credits</h2>
            <dl className="space-y-3">
              {Object.entries(session.credits).map(([role, name]) => (
                <div key={role}><dt className="text-sm text-neutral-600">{role}</dt><dd>{name}</dd></div>
              ))}
            </dl>
          </section>
        </div>
      </div>

      <nav aria-label="More sessions" className="mt-20 flex justify-between gap-8 border-t border-neutral-200 pt-6">
        {newer ? <Link to={`/sessions/${newer.slug}`}><span className="block text-sm text-neutral-600">Newer</span>{newer.artist}</Link> : <span />}
        {older && <Link to={`/sessions/${older.slug}`} className="text-right"><span className="block text-sm text-neutral-600">Older</span>{older.artist}</Link>}
      </nav>
    </>
  );
}
