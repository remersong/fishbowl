import { Link, useViewTransitionState } from "react-router";
import Collage from "./Collage.jsx";

// A session's collage with its caption. Opening it carries the picture over to the session's page.
export default function SessionLink({ session, size = "h-[clamp(15rem,34vw,34rem)]" }) {
  const to = `/sessions/${session.slug}`;
  const opening = useViewTransitionState(to);
  return (
    <Link to={to} viewTransition className="group block">
      <Collage {...session.art} className={size} style={opening ? { viewTransitionName: "plate" } : undefined} />
      <h3 className="type-name mt-3.5 group-hover:text-blue">{session.artist}</h3>
      <p>{session.place}</p>
    </Link>
  );
}
