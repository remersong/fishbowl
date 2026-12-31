import { useState } from "react";
import { Link } from "react-router";
import Flip from "../components/Flip.jsx";
import Paper from "../components/Paper.jsx";
import PlayLabel from "../components/PlayLabel.jsx";
import SessionLink from "../components/SessionLink.jsx";
import Video from "../components/Video.jsx";
import { monthOf, sessions } from "../sessions.js";

const [latest, ...older] = sessions;

export default function Home() {
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <title>Fish Bowl Sessions</title>

      <section aria-label="Latest session">
        {playing ? (
          <>
            <h1 className="sr-only">Fish Bowl Sessions</h1>
            <Video session={latest} className="mx-auto aspect-video w-full max-w-[calc((100svh-6rem)*16/9)]" />
          </>
        ) : (
          // The art here is always the same. Only the photo changes, to the latest session's.
          <div className="wobbles relative overflow-x-clip">
            <Paper shape="hills" fit="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[72%] w-full text-blue" />
            <Paper shape="sun" className="absolute top-[0.5vw] left-1/2 hidden w-[25vw] -translate-x-1/2 text-blue sm:block" />
            <h1 className="gutters relative flex justify-between text-[21vw] leading-[0.85] font-extrabold tracking-[-0.045em] sm:text-[15.5vw]">
              <span>Fish</span> <span>Bowl</span> <span className="sr-only">Sessions</span>
            </h1>
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${latest.artist}, ${latest.minutes} minutes`} className="group relative mx-auto mt-[2vw] block w-[88vw] cursor-pointer text-left sm:-mt-[1vw] sm:w-[min(62vw,calc((100svh-6rem-13vw)*16/9))]">
              <Flip session={latest} eager className="cut-1 aspect-video w-full" />
              <PlayLabel minutes={latest.minutes} name={latest.artist} className="absolute bottom-[6%] left-[4%] bg-white group-hover:bg-black group-hover:text-white" />
            </button>
          </div>
        )}
        <div className="gutters mt-5 flex flex-wrap items-baseline justify-between gap-x-10">
          <h2 className="type-head"><Link to={`/sessions/${latest.slug}`} viewTransition className="hover:text-blue">{latest.artist}</Link></h2>
          <p>{latest.place}, {monthOf(latest)}</p>
        </div>
      </section>

      <p className="type-lead gutters my-24 max-w-[27em] sm:my-36">
        Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.
      </p>

      <section aria-labelledby="recent" className="gutters">
        <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-10 sm:mb-10">
          <h2 id="recent" className="type-head">Recent sessions</h2>
          <Link to="/sessions" viewTransition className="link">All sessions</Link>
        </div>
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 sm:gap-y-14">
          {older.slice(0, 4).map((s) => <li key={s.slug}><SessionLink session={s} /></li>)}
        </ul>
      </section>
    </>
  );
}
