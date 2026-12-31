const CREW = [["Owen Smith", "Directs, shoots and edits"], ["Carol Newhart", "Produces"], ["Robert Glazer", "Records and mixes the audio"]];

export default function About() {
  return (
    <>
      <title>About | Fish Bowl</title>
      <h1 className="mb-10 sm:mb-16">About</h1>
      <img src="/sessions/trinity.webp" width="1280" height="720" alt="Trinity Ace playing under the trees at Devils Gate Reservoir" className="aspect-video w-full object-cover" />
      <p className="my-16 max-w-3xl text-2xl leading-snug tracking-tight sm:my-24 sm:text-3xl">
        Fish Bowl is a live sessions project. We record artists outdoors around SoCal, and try to capture authentic performances and the nature around them.
      </p>
      <section className="border-t border-neutral-200 pt-10">
        <h2 className="mb-4">Who we are</h2>
        <dl className="space-y-4">
          {CREW.map(([name, does]) => <div key={name}><dt>{name}</dt><dd className="text-neutral-600">{does}</dd></div>)}
        </dl>
      </section>
    </>
  );
}
