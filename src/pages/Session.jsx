import { useParams } from "react-router";
import Player from "../components/Player.jsx";
import SessionLink from "../components/SessionLink.jsx";
import Songs from "../components/Songs.jsx";
import { monthOf, sessions } from "../sessions.js";
import NotFound from "./NotFound.jsx";

export default function Session() {
  const { slug } = useParams();
  const at = sessions.findIndex((s) => s.slug === slug);
  if (at < 0) return <NotFound />;

  const session = sessions[at];
  const more = [1, 2, 3].map((n) => sessions[(at + n) % sessions.length]);
  return (
    <>
      <title>{`${session.artist} | Fish Bowl`}</title>
      {/* the key gives each session a fresh player, so the last video stops */}
      <div className="mx-auto max-w-[max(20rem,calc((100svh-12.5rem)*16/9))]">
        <Player key={slug} session={session} style={{ viewTransitionName: "plate" }} />

        <div className="mt-6 grid gap-x-8 gap-y-10 sm:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="type-title">{session.artist}</h1>
            <p className="mt-2 text-neutral-600">{session.place}<br />{monthOf(session)}</p>
          </div>
          <section aria-label="Songs" className="lg:col-span-4">
            <Songs key={slug} session={session} />
            {session.bandcamp && <p className="mt-4"><a href={session.bandcamp.url} className="link">{session.artist} on Bandcamp</a></p>}
          </section>
          <dl className="space-y-3 lg:col-span-3 lg:pt-1.5 lg:pl-6">
            {Object.entries(session.credits).map(([role, name]) => (
              <div key={role}><dt className="text-neutral-600">{role}</dt><dd>{name}</dd></div>
            ))}
          </dl>
        </div>
      </div>

      <section aria-labelledby="more" className="mt-28 sm:mt-40">
        <h2 id="more" className="mb-6 text-xl tracking-tight">More sessions</h2>
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
          {more.map((s) => <li key={s.slug}><SessionLink session={s} /></li>)}
        </ul>
      </section>
    </>
  );
}
