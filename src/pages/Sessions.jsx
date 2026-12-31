import SessionLink from "../components/SessionLink.jsx";
import { sessions } from "../sessions.js";

export default function Sessions() {
  return (
    <div className="pt-8 sm:pt-16">
      <title>Sessions | Fish Bowl</title>
      <h1 className="type-title mb-8 sm:mb-14">Sessions</h1>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-16 lg:grid-cols-3">
        {sessions.map((s) => <li key={s.slug}><SessionLink session={s} shape="aspect-4/5" /></li>)}
      </ul>
    </div>
  );
}
