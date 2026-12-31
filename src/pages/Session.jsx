import { Link, useParams } from "react-router";
import SessionView from "../components/SessionView.jsx";
import { useSessions } from "../sessions.js";
import NotFound from "./NotFound.jsx";

export default function Session() {
  const sessions = useSessions();
  const { slug } = useParams();
  const at = sessions.findIndex((s) => s.slug === slug);
  if (at < 0) return <NotFound />;

  const session = sessions[at], newer = sessions[at - 1], older = sessions[at + 1];
  return (
    <>
      <title>{`${session.artist} | Fish Bowl`}</title>
      {/* the key gives each session a fresh page, so the last video stops */}
      <SessionView key={slug} session={session} />

      <nav aria-label="More sessions" className="mt-20 flex justify-between gap-8 border-t border-neutral-200 pt-6">
        {newer ? <Link to={`/sessions/${newer.slug}`}><span className="block text-sm text-neutral-600">Newer</span>{newer.artist}</Link> : <span />}
        {older && <Link to={`/sessions/${older.slug}`} className="text-right"><span className="block text-sm text-neutral-600">Older</span>{older.artist}</Link>}
      </nav>
    </>
  );
}
