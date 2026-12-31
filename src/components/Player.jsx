import { useState } from "react";
import Flip from "./Flip.jsx";
import PlayLabel from "./PlayLabel.jsx";
import Video from "./Video.jsx";

// Shows the stills until you press play
export default function Player({ session, style }) {
  const [playing, setPlaying] = useState(false);

  if (playing) return <Video session={session} className="relative aspect-video w-full" />;
  return (
    <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${session.artist}, ${session.minutes} minutes`} className="group relative block w-full cursor-pointer text-left">
      <Flip session={session} eager className="aspect-video w-full" style={style} />
      <PlayLabel minutes={session.minutes} className="absolute bottom-0 left-0 bg-white group-hover:bg-blue group-hover:text-white" />
    </button>
  );
}
