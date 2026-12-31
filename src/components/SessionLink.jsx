import { Link, useViewTransitionState } from "react-router";
import Flip from "./Flip.jsx";

// A session's picture, linked. Opening it carries the picture over to the session's page.
export default function SessionLink({ session, shape, className = "", ...flip }) {
  const to = `/sessions/${session.slug}`;
  const opening = useViewTransitionState(to);
  return (
    <Link to={to} viewTransition aria-label={session.artist} className={`block ${className}`}>
      <Flip session={session} className={shape} {...flip} style={opening ? { viewTransitionName: "plate" } : undefined} />
    </Link>
  );
}
