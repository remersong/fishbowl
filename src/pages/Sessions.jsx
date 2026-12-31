import SessionLink from "../components/SessionLink.jsx";
import { sessions } from "../sessions.js";

export default function Sessions() {
  return (
    <div className="gutters pt-6 sm:pt-12">
      <title>Sessions | Fish Bowl</title>
      <h1 className="type-title mb-9 sm:mb-16">Sessions</h1>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 sm:gap-y-14 lg:grid-cols-3">
        {sessions.map((s) => <li key={s.slug}><SessionLink session={s} /></li>)}
      </ul>
    </div>
  );
}
