import SessionLink from "../components/SessionLink.jsx";
import { sessions } from "../sessions.js";

// Pictures of different sizes, five to a set, then it starts again
const PLATES = [
  ["lg:col-start-1 lg:col-end-8", "aspect-4/5 lg:aspect-3/2"],
  ["lg:col-start-9 lg:col-end-13", "aspect-4/5"],
  ["lg:col-start-1 lg:col-end-5", "aspect-4/5"],
  ["lg:col-start-6 lg:col-end-13", "aspect-4/5 lg:aspect-3/2"],
  ["col-span-2 lg:col-start-4 lg:col-end-10", "aspect-video"],
];

export default function Sessions() {
  return (
    <div className="gutters pt-32 sm:pt-44">
      <title>Sessions | Fish Bowl</title>
      <h1 className="type-title mb-12 sm:mb-20">Sessions</h1>
      <ul className="grid grid-cols-2 lg:items-end gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-28 lg:grid-cols-12">
        {sessions.map((s, n) => {
          const [place, shape] = PLATES[n % PLATES.length];
          return (
            <li key={s.slug} className={place}>
              <SessionLink session={s} shape={shape} />
              <h2 className="mt-3 text-2xl leading-tight sm:text-3xl">{s.artist}</h2>
              <p className="italic">{s.place}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
