import { Link, useParams } from "react-router";
import Player from "../components/Player.jsx";
import SessionLink from "../components/SessionLink.jsx";
import Songs from "../components/Songs.jsx";
import { monthOf, sessions, src } from "../sessions.js";
import NotFound from "./NotFound.jsx";

export default function Session() {
  const { slug } = useParams();
  const at = sessions.findIndex((s) => s.slug === slug);
  if (at < 0) return <NotFound />;

  const session = sessions[at], next = sessions[(at + 1) % sessions.length];
  const [, second, third] = session.stills;
  return (
    <>
      <title>{`${session.artist} | Fish Bowl`}</title>
      <div className="gutters pt-32 sm:pt-36">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-3 sm:mb-12">
          <h1 className="type-title">{session.artist}</h1>
          <p className="sm:text-right"><span className="italic">{session.place}</span><br />{monthOf(session)}</p>
        </div>
        {/* the key gives each session a fresh player, so the last video stops */}
        <Player key={slug} session={session} style={{ viewTransitionName: "plate" }} />

        <div className="mt-14 grid gap-x-8 gap-y-14 sm:mt-24 lg:grid-cols-12">
          <section aria-label="Songs" className="lg:col-start-6 lg:col-end-13 lg:row-start-1">
            <Songs key={slug} session={session} />
            {session.bandcamp && <p className="mt-6"><a href={session.bandcamp.url} className="link">{session.artist} on Bandcamp</a></p>}
          </section>
          <dl className="space-y-4 lg:col-span-4 lg:row-start-1">
            {Object.entries(session.credits).map(([role, name]) => (
              <div key={role}><dt className="italic">{role}</dt><dd>{name}</dd></div>
            ))}
          </dl>
        </div>

        <div className="mt-20 grid items-end gap-4 sm:mt-36 sm:gap-8 lg:grid-cols-12">
          {second && <img src={src(second)} width="1280" height="720" alt="" loading="lazy" className={third ? "lg:col-span-8" : "lg:col-span-10 lg:col-start-2"} />}
          {third && <img src={src(third)} width="1280" height="720" alt="" loading="lazy" className="aspect-4/5 w-2/3 justify-self-end object-cover lg:col-span-4 lg:w-full" style={{ objectPosition: `${third[1]}% 50%` }} />}
        </div>
      </div>

      <nav aria-label="Next session" className="gutters mt-28 grid items-center gap-x-8 gap-y-6 sm:mt-44 lg:grid-cols-12">
        <SessionLink key={next.slug} session={next} shape="aspect-video" className="lg:col-span-5" />
        <p className="lg:col-start-7 lg:col-end-13"><span className="italic">Next</span><br /><Link to={`/sessions/${next.slug}`} viewTransition className="type-title hover:text-cloth">{next.artist}</Link></p>
      </nav>
    </>
  );
}
