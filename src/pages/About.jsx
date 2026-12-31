import { sessions } from "../sessions.js";

const CREW = [["Owen Smith", "Directs, shoots and edits"], ["Carol Newhart", "Produces"], ["Robert Glazer", "Records and mixes the audio"]];

const minutes = sessions.map((s) => s.minutes);
const STEPS = [
  { still: "james-3", alt: "James Eichman sitting on the rocks in a stream", title: "We pick a spot", text: "Always outside. So far that’s been a beach, a reservoir, the LA river, the woods and the top of a hill.", look: "lg:col-start-1 lg:col-end-9" },
  { still: "patrick-3", alt: "Patrick Ryan playing guitar under the trees", title: "They play", text: "Two or three songs, live.", look: "lg:col-start-6 lg:col-end-13" },
  { still: "oscar-2", alt: "Oscar Lindsey talking into a microphone on a pier", title: "We talk", text: "Some sessions have a few questions between the songs.", look: "lg:col-start-2 lg:col-end-9" },
  { still: "trinity-0", alt: "Trinity Ace playing under the trees at Devils Gate Reservoir", title: "You watch", text: `It all goes on YouTube. Sessions run from ${Math.min(...minutes)} to ${Math.max(...minutes)} minutes.`, look: "lg:col-start-1 lg:col-end-13" },
];

export default function About() {
  return (
    <div className="gutters pt-32 sm:pt-44">
      <title>About | Fish Bowl</title>
      <h1 className="sr-only">About</h1>
      <p className="type-lead grid gap-x-8 lg:grid-cols-12">
        <span className="lg:col-start-6 lg:col-end-13">Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.</span>
      </p>

      <section aria-labelledby="session" className="mt-28 sm:mt-48">
        <h2 id="session" className="type-title mb-14 sm:mb-24">How a session goes</h2>
        <ol className="space-y-20 sm:space-y-36">
          {STEPS.map(({ still, alt, title, text, look }) => (
            <li key={title} className="grid lg:grid-cols-12 lg:gap-x-8">
              <div className={look}>
                <img src={`/sessions/${still}.webp`} width="1280" height="720" alt={alt} loading="lazy" className="w-full" />
                <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
                  <h3 className="type-head">{title}</h3>
                  <p className="mt-1 max-w-md sm:mt-2.5">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="crew" className="mt-28 grid gap-x-8 gap-y-8 sm:mt-48 lg:grid-cols-12">
        <h2 id="crew" className="type-title lg:col-span-5">Who we are</h2>
        <dl className="space-y-6 lg:col-start-7 lg:col-end-13">
          {CREW.map(([name, does]) => <div key={name}><dt className="type-head">{name}</dt><dd className="italic">{does}</dd></div>)}
        </dl>
      </section>
    </div>
  );
}
