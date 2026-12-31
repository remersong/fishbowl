import { useEffect, useRef, useState } from "react";
import { src } from "../sessions.js";
import Paper from "./Paper.jsx";

// Which paper goes on which
const PAPERS = {
  blue: "bg-blue text-white",
  black: "bg-black text-blue",
  sky: "bg-sky text-blue",
};

// Only used on the About page, where the art is made once. An artist cut out of their own video, on paper. Move over it and the real place opens up behind them.
// Without a mouse, it opens while it's in the middle of the screen.
export default function Collage({ shape, cut, paper, className = "", style }) {
  const box = useRef(null);
  const [open, setOpen] = useState(false);
  const [file, across] = cut;

  useEffect(() => {
    if (matchMedia("(hover: hover)").matches) return;
    const seen = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  const position = { objectPosition: `${across}% 50%` };
  return (
    <div ref={box} className={`collage ${PAPERS[paper]} ${open ? "open" : ""} ${className}`} style={{ "--at": `${across}%`, ...style }}>
      <Paper shape={shape} />
      <img className="place" src={src(cut)} alt="" loading="lazy" style={position} />
      <img src={`/cutouts/${file}.webp`} alt="" style={position} />
    </div>
  );
}
