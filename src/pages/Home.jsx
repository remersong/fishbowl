import { useState } from "react";
import { Link } from "react-router";
import Flip from "../components/Flip.jsx";
import Player from "../components/Player.jsx";
import SessionLink from "../components/SessionLink.jsx";
import { sessions } from "../sessions.js";

const [latest, ...older] = sessions;

// How the spreads take turns: where the picture sits, its shape, and where its words go
const SPREADS = [
  { plate: "lg:col-start-1 lg:col-end-9 lg:-ml-[clamp(1.25rem,4.5vw,5rem)]", shape: "aspect-video", words: "lg:col-start-9 lg:col-end-13 lg:self-end" },
  { plate: "lg:col-start-8 lg:col-end-13", shape: "aspect-4/5", words: "lg:col-start-2 lg:col-end-7 lg:row-start-1 lg:self-center" },
  { plate: "lg:col-start-2 lg:col-end-8", shape: "aspect-square", words: "lg:col-start-9 lg:col-end-13 lg:self-start" },
  { plate: "lg:col-start-5 lg:col-end-13 lg:-mr-[clamp(1.25rem,4.5vw,5rem)]", shape: "aspect-video", words: "lg:col-start-1 lg:col-end-5 lg:row-start-1 lg:self-end" },
];

function Spread({ session, look }) {
  return (
    <li className="grid items-start gap-x-8 gap-y-5 lg:grid-cols-12">
      <SessionLink session={session} scroll shape={look.shape} className={look.plate} />
      <div className={look.words}>
        <h3 className="type-head"><Link to={`/sessions/${session.slug}`} viewTransition className="hover:text-cloth">{session.artist}</Link></h3>
        <p className="italic">{session.place}</p>
        <ul className="mt-5">{session.songs.map((song) => <li key={song}>{song}</li>)}</ul>
      </div>
    </li>
  );
}

function Contents() {
  const [shown, setShown] = useState(latest);
  return (
    <section aria-labelledby="contents" className="gutters mt-32 grid gap-x-8 sm:mt-52 lg:grid-cols-12">
      <div className="hidden lg:col-span-5 lg:block"><Flip key={shown.slug} session={shown} className="sticky top-10 aspect-4/5" /></div>
      <div className="lg:col-start-7 lg:col-end-13">
        <h2 id="contents" className="type-title mb-10">Every session</h2>
        <ol>
          {sessions.map((s) => (
            <li key={s.slug} onPointerEnter={() => setShown(s)} onFocus={() => setShown(s)}>
              <Link to={`/sessions/${s.slug}`} viewTransition className="block items-baseline gap-3 py-2 hover:text-cloth sm:flex sm:py-2.5">
                <span className="block text-2xl sm:text-3xl">{s.artist}</span>
                <span className="leader hidden sm:block" aria-hidden="true" />
                <span className="text-right italic">{s.place}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <title>Fish Bowl Sessions</title>
      <section className="cloth hinge relative">
        <div className="gutters grid min-h-[calc(100svh-4.5rem)] content-end items-end gap-x-8 gap-y-8 pt-24 pb-8 lg:grid-cols-12 lg:pb-12">
          <h1 className="type-cover lg:col-span-5 lg:mb-[-0.06em]">Fish Bowl Sessions</h1>
          <div className="lg:col-start-6 lg:col-end-13">
            <div className="tipped"><Player session={latest} /></div>
            <p className="mt-3 flex flex-wrap justify-between gap-x-6">
              <Link to={`/sessions/${latest.slug}`} viewTransition className="link">{latest.artist}</Link>
              <span className="italic">{latest.place}</span>
            </p>
          </div>
        </div>
      </section>

      <p className="type-lead gutters my-24 grid gap-x-8 sm:my-44 lg:grid-cols-12">
        <span className="lg:col-start-6 lg:col-end-12">Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.</span>
      </p>

      <section aria-label="Recent videos" className="gutters overflow-x-clip">
        <ol className="space-y-24 sm:space-y-44">
          {older.slice(0, SPREADS.length).map((s, n) => <Spread key={s.slug} session={s} look={SPREADS[n]} />)}
        </ol>
      </section>

      <Contents />
    </>
  );
}
