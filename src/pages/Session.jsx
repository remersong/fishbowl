import { useParams } from "react-router";
import Paper from "../components/Paper.jsx";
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
      <div className="gutters flex flex-wrap items-end justify-between gap-x-10 gap-y-3 pt-6 pb-8 sm:pt-12 sm:pb-12">
        <h1 className="type-title">{session.artist}</h1>
        <p className="sm:text-right">{session.place}<br />{monthOf(session)}</p>
      </div>

      {/* the video, laid on paper: hills or waves, turn about */}
      <div className="relative py-[4.5vw]">
        <Paper key={slug} shape={session.number % 2 ? "waves" : "hills"} className="absolute inset-0 h-full w-full text-blue" />
        {/* the key gives each session a fresh player, so the last video stops */}
        <div className="relative mx-auto w-[min(84vw,calc((100svh-7rem)*16/9))]">
          <Player key={slug} session={session} style={{ viewTransitionName: "plate" }} />
        </div>
      </div>

      <div className="gutters mt-12 grid gap-x-16 gap-y-12 sm:mt-20 lg:grid-cols-12">
        <section aria-label="Songs" className="lg:col-span-8">
          <Songs key={slug} session={session} />
          {session.bandcamp && <p className="mt-7"><a href={session.bandcamp.url} className="link">{session.artist} on Bandcamp</a></p>}
        </section>
        <dl className="space-y-4 lg:col-span-4 lg:pt-3">
          {Object.entries(session.credits).map(([role, name]) => (
            <div key={role}><dt>{role}</dt><dd className="font-bold">{name}</dd></div>
          ))}
        </dl>
      </div>

      <section aria-labelledby="more" className="gutters mt-28 sm:mt-40">
        <h2 id="more" className="type-head mb-7 sm:mb-10">More sessions</h2>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-3">
          {more.map((s) => <li key={s.slug}><SessionLink session={s} /></li>)}
        </ul>
      </section>
    </>
  );
}
