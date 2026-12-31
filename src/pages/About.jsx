import Collage from "../components/Collage.jsx";
import Paper from "../components/Paper.jsx";
import { sessions, YOUTUBE } from "../sessions.js";

const CREW = [["Owen Smith", "Directs, shoots and edits"], ["Carol Newhart", "Produces"], ["Robert Glazer", "Records and mixes the audio"]];

const minutes = sessions.map((s) => s.minutes);
const STEPS = [
  { art: { shape: "trees", cut: ["james-3", 55], paper: "sky" }, title: "We pick a spot", text: "Always outside. So far that’s been a beach, a reservoir, the LA river, the woods and the top of a hill." },
  { art: { shape: "eucalyptus", cut: ["patrick-3", 48], paper: "blue" }, title: "They play", text: "Two or three songs, live." },
  { art: { shape: "waves", cut: ["oscar-2", 41], paper: "black" }, title: "We talk", text: "Some sessions have a few questions between the songs." },
  { title: "You watch", text: `It all goes on YouTube. Sessions run from ${Math.min(...minutes)} to ${Math.max(...minutes)} minutes.` },
];

export default function About() {
  return (
    <div className="gutters pt-6 sm:pt-12">
      <title>About | Fish Bowl</title>
      <h1 className="type-title">About</h1>
      <p className="type-lead mt-8 max-w-[25em] sm:mt-14">
        Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.
      </p>

      <section aria-labelledby="session" className="mt-24 sm:mt-36">
        <h2 id="session" className="type-head mb-7 sm:mb-10">How a session goes</h2>
        <ol className="grid gap-x-5 gap-y-12 sm:grid-cols-2 sm:gap-y-16">
          {STEPS.map(({ art, title, text }) => (
            <li key={title}>
              {art ? <Collage {...art} className="aspect-4/3" /> : (
                <a href={YOUTUBE} aria-label="Fish Bowl Sessions on YouTube" className="block aspect-4/3 bg-blue text-white"><Paper shape="play" fit="xMidYMid meet" className="h-full w-full p-[8%]" /></a>
              )}
              <h3 className="type-name mt-3.5">{title}</h3>
              <p className="max-w-[30em]">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="crew" className="mt-24 sm:mt-36">
        <h2 id="crew" className="type-head mb-7 sm:mb-10">Who we are</h2>
        <dl className="grid gap-x-5 gap-y-7 sm:grid-cols-3">
          {CREW.map(([name, does]) => <div key={name}><dt className="type-name">{name}</dt><dd>{does}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
