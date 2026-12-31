import { Link, useViewTransitionState } from "react-router";
import Flip from "./Flip.jsx";

// A session's picture with its caption. Opening it carries the picture over to the session's page.
export default function SessionLink({ session, shape = "aspect-video" }) {
  const to = `/sessions/${session.slug}`;
  const opening = useViewTransitionState(to);
  return (
    <Link to={to} viewTransition className="group block">
      <Flip session={session} className={shape} style={opening ? { viewTransitionName: "plate" } : undefined} />
      <h3 className="mt-3 text-xl leading-snug tracking-tight group-hover:text-green">{session.artist}</h3>
      <p className="text-neutral-600">{session.place}</p>
    </Link>
  );
}
