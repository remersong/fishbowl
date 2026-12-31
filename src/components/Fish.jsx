import { useEffect, useRef } from "react";

const POSES = 28; // drawings in one lap of the bowl
const PER_POSE = 42; // pixels of scrolling between drawings

// The flipbook in the corner of the page: scroll, and the fish swims round its bowl.
// It moves only when you do.
export default function Fish() {
  const fish = useRef(null), tail = useRef(null);

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const pose = calm ? 3 : Math.floor(scrollY / PER_POSE);
      const a = (pose / POSES) * Math.PI * 2 + 0.5;
      // Going round, it gets narrow as it turns and smaller at the back
      const facing = -Math.sin(a), wide = Math.sign(facing || 1) * Math.max(0.34, Math.abs(facing));
      const size = 1.45 + Math.cos(a + Math.PI / 2) * 0.12;
      fish.current.setAttribute("transform", `translate(${50 + Math.cos(a) * 17} ${61 + Math.sin(a * 2) * 5}) scale(${wide * size} ${size})`);
      tail.current.setAttribute("transform", `scale(${pose % 2 ? 1 : 0.72} 1)`);
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", ask, { passive: true });
    return () => { removeEventListener("scroll", ask); cancelAnimationFrame(frame); };
  }, []);

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="pointer-events-none fixed right-3 bottom-3 z-20 w-11 sm:right-7 sm:bottom-6 sm:w-19" fill="none" stroke="#000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M29 16C14 26 7 40 8 55c1 17 11 30 23 36 11 2 27 2 38 0 12-6 22-19 23-36 1-15-6-29-21-39-13 2-29 2-42 0Z" fill="#fff" />
      <path d="M26 14.500c15 3.500 33 3.500 48 0" />
      <path d="M13.500 37c9-3 15 2.500 24 .5s15-3 24-.5 16 1.500 25-.5" strokeWidth="1.600" />
      <g ref={fish}>
        <path d="M15 0C9-8-4-9-12-1.500-4 8 9 8 15 0Z" fill="#07502f" stroke="none" />
        <path d="M2-6C-1-11-5-12-8-11.500c1 3 1 5 .5 7Z" fill="#07502f" stroke="none" />
        <g transform="translate(-11 -.5)"><path ref={tail} d="M0 0C-4-3-8-8-13-8c2 5 2 11-.5 17C-8 8-4 4 0 0Z" fill="#07502f" stroke="none" /></g>
      </g>
    </svg>
  );
}
