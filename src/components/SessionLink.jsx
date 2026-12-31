import { Link, useViewTransitionState } from "react-router";
import CutPhoto from "./CutPhoto.jsx";

// A session's photo with its caption. Opening it carries the photo over to the session's page.
export default function SessionLink({ session }) {
  const to = `/sessions/${session.slug}`;
  const opening = useViewTransitionState(to);
  return (
    <Link to={to} viewTransition className="group block">
      <CutPhoto session={session} style={opening ? { viewTransitionName: "plate" } : undefined} />
      <h3 className="type-name mt-3 group-hover:text-blue">{session.artist}</h3>
      <p>{session.place}</p>
    </Link>
  );
}
