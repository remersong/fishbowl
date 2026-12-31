import { sessions } from "../sessions.js";

const CREW = [["Owen Smith", "Directs, shoots and edits"], ["Carol Newhart", "Produces"], ["Robert Glazer", "Records and mixes the audio"]];

const minutes = sessions.map((s) => s.minutes);
const STEPS = [
  { still: "james-3", alt: "James Eichman sitting on the rocks in a stream", title: "We pick a spot", text: "Always outside. So far that’s been a beach, a reservoir, the LA river, the woods and the top of a hill." },
  { still: "patrick-3", alt: "Patrick Ryan playing guitar under the trees", title: "They play", text: "Two or three songs, live." },
  { still: "oscar-2", alt: "Oscar Lindsey talking into a microphone on a pier", title: "We talk", text: "Some sessions have a few questions between the songs." },
  { still: "trinity-0", alt: "Trinity Ace playing under the trees at Devils Gate Reservoir", title: "You watch", text: `It all goes on YouTube. Sessions run from ${Math.min(...minutes)} to ${Math.max(...minutes)} minutes.` },
];

export default function About() {
  return (
    <div className="pt-8 sm:pt-16">
      <title>About | Fish Bowl</title>
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
        <h1 className="type-title lg:col-span-4">About</h1>
        <p className="type-lead max-w-[34em] lg:col-start-5 lg:col-end-13">
          Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.
        </p>
      </div>

      <section aria-labelledby="session" className="mt-24 sm:mt-36">
        <h2 id="session" className="type-title mb-8 sm:mb-12">How a session goes</h2>
        <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16">
          {STEPS.map(({ still, alt, title, text }) => (
            <li key={title}>
              <img src={`/sessions/${still}.webp`} width="1280" height="720" alt={alt} loading="lazy" className="w-full" />
              <h3 className="mt-3 text-xl leading-snug tracking-tight">{title}</h3>
              <p className="max-w-[30em] text-neutral-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="crew" className="mt-24 grid gap-x-8 gap-y-6 sm:mt-36 lg:grid-cols-12">
        <h2 id="crew" className="type-title lg:col-span-4">Who we are</h2>
        <dl className="grid gap-6 sm:grid-cols-3 lg:col-start-5 lg:col-end-13 lg:pt-2">
          {CREW.map(([name, does]) => <div key={name}><dt className="text-xl leading-snug tracking-tight">{name}</dt><dd className="text-neutral-600">{does}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
