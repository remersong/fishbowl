import { useState } from "react";
import Flip from "./Flip.jsx";

// Shows the stills until you press play. YouTube only loads after that.
export default function Player({ session, style }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="block aspect-video w-full bg-black"
        src={`https://www.youtube-nocookie.com/embed/${session.video}?autoplay=1&rel=0&playsinline=1`}
        title={`${session.artist}, live at ${session.place}`}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${session.artist}, ${session.minutes} minutes`} className="group relative block w-full cursor-pointer text-left">
      <Flip session={session} eager className="aspect-video w-full" style={style} />
      <span className="absolute bottom-3 left-3 flex items-center gap-2.5 bg-white py-2 pr-4 pl-3.5 leading-none text-black transition-colors group-hover:bg-cloth group-hover:text-white sm:bottom-5 sm:left-5">
        <svg viewBox="0 0 12 14" className="w-2.5" fill="currentColor" aria-hidden="true"><path d="M0 0v14l12-7z" /></svg>
        Play, {session.minutes} min
      </span>
    </button>
  );
}
