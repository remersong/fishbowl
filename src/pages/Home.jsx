import { useState } from "react";
import { Link } from "react-router";
import Paper from "../components/Paper.jsx";
import PlayLabel from "../components/PlayLabel.jsx";
import SessionLink from "../components/SessionLink.jsx";
import Video from "../components/Video.jsx";
import { monthOf, sessions } from "../sessions.js";

const [latest, ...older] = sessions;
const picture = "absolute inset-0 h-full w-full";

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
          // The name goes behind the artist's head, one word on each side. On a phone it sits above them.
          <div className="wobbles relative overflow-x-clip pt-[23vw] sm:h-[min(52vw,calc(100svh-5.5rem))] sm:pt-0">
            <div className="relative aspect-square sm:absolute sm:inset-0 sm:aspect-auto">
              <Paper shape={latest.art.shape} fit="xMidYMin slice" className={`${picture} text-blue`} />
            </div>
            <h1 className="gutters absolute inset-x-0 top-0 flex justify-between text-[21vw] leading-[0.85] font-extrabold tracking-[-0.045em] sm:top-[19%] sm:text-[15.5vw]">
              <span>Fish</span> <span>Bowl</span> <span className="sr-only">Sessions</span>
            </h1>
            <div className="absolute inset-x-0 bottom-0 aspect-square sm:inset-0 sm:aspect-auto">
              <img src={`/cutouts/${latest.art.cut[0]}.webp`} alt={`${latest.artist} at ${latest.place}`} fetchPriority="high" className={`${picture} object-cover object-top`} />
            </div>
            <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${latest.artist}, ${latest.minutes} minutes`} className="group absolute inset-0 cursor-pointer">
              <PlayLabel minutes={latest.minutes} name={latest.artist} className="absolute bottom-0 left-0 bg-white group-hover:bg-black group-hover:text-white" />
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
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-5 sm:gap-y-14">
          {older.slice(0, 4).map((s, n) => <li key={s.slug} className={n % 3 ? "sm:col-span-2" : "sm:col-span-3"}><SessionLink session={s} size="h-[clamp(20rem,38vw,38rem)]" /></li>)}
        </ul>
      </section>
    </>
  );
}
