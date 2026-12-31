import { shapes } from "../art/shapes.js";

// A cut-paper shape. `fit` is an SVG preserveAspectRatio: how it fills a box that isn't its own proportions.
export default function Paper({ shape, fit = "xMidYMid slice", className = "" }) {
  const { width, cuts } = shapes[shape];
  return (
    <svg viewBox={`0 0 ${width} 1000`} preserveAspectRatio={fit} fill="currentColor" aria-hidden="true" className={`paper ${className}`}>
      {cuts.map((d, n) => <g key={n}><path d={d} fillRule="evenodd" /></g>)}
    </svg>
  );
}
