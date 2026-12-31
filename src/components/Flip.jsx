import { useEffect, useRef, useState } from "react";
import { src } from "../sessions.js";

// A picture that turns through a session's stills: with the scroll if `scroll` is set,
// and with the mouse as it moves across.
export default function Flip({ session, scroll = false, eager = false, className = "", style }) {
  const box = useRef(null), over = useRef(false);
  const [at, setAt] = useState(0);
  // The other stills only load once the picture is getting close
  const [near, setNear] = useState(false);
  const { stills } = session;

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); seen.disconnect(); } }, { rootMargin: "300px" });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!scroll || !near || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const turn = () => {
      frame = 0;
      if (over.current) return;
      const { top, height } = box.current.getBoundingClientRect();
      // 0 when the picture's middle reaches three quarters down the window, 1 when it reaches the top quarter
      const through = (innerHeight * 0.75 - (top + height / 2)) / (innerHeight * 0.5);
      setAt(Math.max(0, Math.min(stills.length - 1, Math.floor(through * stills.length))));
    };
    const ask = () => { frame ||= requestAnimationFrame(turn); };
    addEventListener("scroll", ask, { passive: true });
    return () => { removeEventListener("scroll", ask); cancelAnimationFrame(frame); };
  }, [scroll, near, stills.length]);

  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    over.current = true;
    const { left, width } = box.current.getBoundingClientRect();
    setAt(Math.max(0, Math.min(stills.length - 1, Math.floor(((e.clientX - left) / width) * stills.length))));
  };
  const leave = () => { over.current = false; if (!scroll) setAt(0); };

  return (
    <div ref={box} className={`flip ${className}`} style={style} onPointerMove={move} onPointerLeave={leave}>
      {stills.map((still, n) => (n === 0 || near) && (
        <img key={still[0]} src={src(still)} alt="" className={n === at ? "on" : ""} loading={eager ? "eager" : "lazy"} fetchPriority={eager && n === 0 ? "high" : undefined} style={{ objectPosition: `${still[1]}% 50%` }} />
      ))}
    </div>
  );
}
