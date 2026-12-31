import { Link } from "react-router";
import { sessions, still } from "../sessions.js";

export default function Sessions() {
  return (
    <>
      <title>Sessions | Fish Bowl</title>
      <h1 className="mb-10 sm:mb-16">Sessions</h1>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">
        {sessions.map((s) => (
          <li key={s.slug}>
            <Link to={`/sessions/${s.slug}`} className="block">
              <img src={still(s)} width="1280" height="720" alt="" loading="lazy" className="aspect-4/5 w-full object-cover" style={{ objectPosition: s.focus }} />
              <h2 className="mt-3 text-base sm:text-lg">{s.artist}</h2>
              <p className="text-sm text-neutral-600 sm:text-base">{s.place}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
