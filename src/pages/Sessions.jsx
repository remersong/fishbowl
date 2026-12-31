import SessionLink from "../components/SessionLink.jsx";
import { sessions } from "../sessions.js";

// Landscape shapes get a double-width space. Newest first either way.
const WIDE = ["hills", "bridge", "waves"];

export default function Sessions() {
  return (
    <div className="gutters pt-6 sm:pt-12">
      <title>Sessions | Fish Bowl</title>
      <h1 className="type-title mb-9 sm:mb-16">Sessions</h1>
      <ul className="grid grid-flow-dense grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-3">
        {sessions.map((s) => <li key={s.slug} className={WIDE.includes(s.art.shape) ? "col-span-2" : ""}><SessionLink session={s} /></li>)}
      </ul>
    </div>
  );
}
