import { useEffect, useState } from "react";
import SessionView from "../components/SessionView.jsx";

// Shown inside the editor's preview frame. The editor sends it the session as it's typed.
export default function PreviewPage() {
  const [session, setSession] = useState(null);
  useEffect(() => {
    const hear = (e) => { if (e.origin === location.origin && e.source === parent && e.data?.session) setSession(e.data.session); };
    // Links would lead away from the preview
    const stay = (e) => { if (e.target.closest?.("a")) { e.preventDefault(); e.stopPropagation(); } };
    addEventListener("message", hear);
    addEventListener("click", stay, true);
    if (parent !== window) parent.postMessage({ ready: true }, location.origin);
    return () => { removeEventListener("message", hear); removeEventListener("click", stay, true); };
  }, []);
  return session && <SessionView key={session.video} session={session} />;
}
