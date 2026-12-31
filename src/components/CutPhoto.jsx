import Flip from "./Flip.jsx";

// Five, so the colours never line up in columns of two or three
const PAPERS = ["bg-blue", "bg-black", "bg-sky", "bg-blue", "bg-sky"];

// A session's photo, cut out by hand and stuck on a scrap of paper. Which cut and which paper
// follow from the session's number, so nobody has to choose.
export default function CutPhoto({ session, eager = false, style }) {
  const { number } = session;
  return (
    <div className="scrap" style={style}>
      <div className={`cut-${(number + 2) % 4} absolute ${PAPERS[number % PAPERS.length]}`} />
      <Flip session={session} eager={eager} className={`cut-${number % 4} aspect-3/2 w-full`} />
    </div>
  );
}
