import { useState } from "react";
import { still } from "../sessions.js";

// Shows the still until you press play. YouTube only loads after that.
export default function Player({ session }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="aspect-video w-full bg-black"
        src={`https://www.youtube-nocookie.com/embed/${session.video}?autoplay=1&rel=0&playsinline=1`}
        title={`${session.artist}, live at ${session.place}`}
        allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${session.artist}`} className="relative block w-full cursor-pointer">
      <img src={still(session)} width="1280" height="720" alt="" className="aspect-video w-full object-cover" />
      <span className="absolute bottom-4 left-4 bg-white px-4 py-2 text-sm sm:bottom-6 sm:left-6">Play</span>
    </button>
  );
}
