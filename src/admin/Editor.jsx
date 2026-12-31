import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useBlocker, useNavigate, useParams } from "react-router";
import { api } from "./api.js";
import CreditsField from "./CreditsField.jsx";
import LinkField from "./LinkField.jsx";
import PhotoField from "./PhotoField.jsx";
import { firstPhoto } from "./photos.js";
import Preview from "./Preview.jsx";
import SongsField from "./SongsField.jsx";
import { Button, Dialog, Field, Problem, Section, useToast } from "./ui.jsx";

export default function EditorPage() {
  const { id } = useParams();
  const [loaded, setLoaded] = useState(null);
  const [error, setError] = useState(null);
  const [round, setRound] = useState(0); // goes up to fetch it again

  useEffect(() => {
    let here = true;
    // The other sessions are for suggesting places and names used before
    Promise.all([api(`sessions/${id}`), api("sessions")]).then(([session, all]) => here && setLoaded({ session, others: all.sessions, round }), (problem) => here && setError(problem));
    return () => { here = false; };
  }, [id, round]);

  if (error) return <main className="p-10"><Problem error={error} /><Link to="/admin" className="mt-4 inline-block underline underline-offset-4">All sessions</Link></main>;
  if (loaded?.session.id !== Number(id)) return null;
  return <Editor key={`${id}-${loaded.round}`} {...loaded} reload={() => setRound((n) => n + 1)} />;
}

const NEEDED = { video: "video", artist: "artist", place: "location", date: "date", photo: "photo", songs: "songs" };
const lacking = (data) => Object.keys(NEEDED).filter((field) => field === "songs" ? !data.songs.some((song) => song.title.trim()) : typeof data[field] === "string" ? !data[field].trim() : !data[field]);
const unique = (list) => [...new Set(list.filter(Boolean))].sort();

function Editor({ session, others, reload }) {
  const [data, setData] = useState(session.data);
  const [meta, setMeta] = useState(session);
  const [saved, setSaved] = useState(() => JSON.stringify(session.data)); // what the server has
  const [busy, setBusy] = useState("");
  const [error, setError] = useState(null);
  const [tried, setTried] = useState(false); // pressed Publish with things missing
  const [asking, setAsking] = useState(false); // the delete question
  const [changingVideo, setChangingVideo] = useState(!session.data.video);
  const [view, setView] = useState("edit"); // on a small screen, edit or preview
  const go = useNavigate(), toast = useToast();

  const change = useCallback((part) => setData((now) => ({ ...now, ...part })), []);
  const live = meta.status === "live";
  const dirty = JSON.stringify(data) !== saved;
  const gone = tried ? lacking(data) : [];

  // Saves wait their turn, so an autosave and a Publish never cross
  const now = useRef(null), queue = useRef(Promise.resolve()), version = useRef(session.version);
  now.current = data;
  const save = useCallback((status) => {
    const run = async () => {
      const sending = now.current;
      setBusy(status); setError(null);
      try {
        const answer = await api(`sessions/${session.id}`, { method: "PUT", json: { data: sending, status, version: version.current } });
        version.current = answer.version;
        setMeta(answer);
        setSaved(JSON.stringify(sending));
        return answer;
      } catch (problem) {
        setError(problem);
        return null;
      } finally { setBusy(""); }
    };
    return (queue.current = queue.current.then(run));
  }, [session.id]);

  // A draft saves itself. Once it's on the site, changes wait for the button.
  const stuck = error && !error.offline; // don't retry something that can't work
  useEffect(() => {
    if (live || !dirty || stuck) return;
    const timer = setTimeout(() => save("draft"), error ? 5000 : 900);
    return () => clearTimeout(timer);
  }, [data, dirty, live, save, error, stuck]);

  async function publish() {
    setTried(true);
    const [first] = lacking(data);
    if (first) {
      setView("edit");
      requestAnimationFrame(() => {
        const at = document.querySelector(`[data-field=${first}]`) ?? document.getElementById(first);
        at?.scrollIntoView({ block: "center" });
        at?.focus({ preventScroll: true });
      });
      return false;
    }
    const answer = await save("live");
    if (answer) toast(live ? "Changes published." : `${data.artist} is on the site.`, { label: "See it", href: `/sessions/${answer.slug}` });
    return !!answer;
  }

  async function hide() {
    if (await save("draft")) toast("It’s off the site, and back to being a draft.");
  }

  const deleted = useRef(false);
  async function remove() {
    setAsking(false);
    try {
      await queue.current;
      await api(`sessions/${session.id}`, { method: "DELETE" });
      deleted.current = true;
      go("/admin");
      toast(`${data.artist || "The session"} was deleted.`, { label: "Undo", run: async () => {
        try { await api(`sessions/${session.id}/restore`, { method: "POST" }); go(`/admin/sessions/${session.id}`); } catch (problem) { toast(problem.message); }
      } });
    } catch (problem) { setError(problem); }
  }

  // Leaving: a draft finishes saving first, and unpublished changes get a question
  const leaving = useBlocker(({ currentLocation, nextLocation }) => dirty && !deleted.current && currentLocation.pathname !== nextLocation.pathname);
  const [cantSave, setCantSave] = useState(false);
  useEffect(() => {
    if (leaving.state !== "blocked" || live) return;
    save("draft").then((ok) => ok ? leaving.proceed() : setCantSave(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once for each time someone leaves
  }, [leaving.state]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e) => e.preventDefault();
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, [dirty]);

  async function newVideo(found) {
    const photo = await firstPhoto(found.video);
    // Fills the gaps, and leaves alone whatever is already written
    setData((was) => ({
      ...was, video: found.video, minutes: found.minutes,
      artist: was.artist || found.artist, place: was.place || found.place, date: was.date || found.date,
      photo: !was.photo || was.photo.src.startsWith("https:") ? photo : was.photo,
      songs: was.songs.some((s) => s.title) || !found.songs.length ? was.songs : found.songs.map((title) => ({ title, links: {} })),
      credits: was.credits.length ? was.credits : found.credits,
    }));
    setChangingVideo(false);
  }

  const state = busy ? "Saving" : live ? (dirty ? "Unpublished edits" : "On the site") : dirty ? "Draft" : "Draft, saved";
  const all = others.map((other) => other.data);

  return (
    <div className="lg:flex lg:h-screen lg:flex-col">
      <header className="sticky top-0 z-20 border-b border-neutral-300 bg-white">
        <div className="flex items-center gap-x-3 px-5 py-3 sm:gap-x-5 sm:px-8">
          <div className="mr-auto flex flex-col whitespace-nowrap sm:flex-row sm:gap-5">
            <Link to="/admin" className="underline underline-offset-4 hover:no-underline">All sessions</Link>
            <p role="status" className="text-neutral-600 max-sm:text-sm">{state}</p>
          </div>
          <Button className="lg:hidden" onClick={() => setView(view === "edit" ? "preview" : "edit")}>{view === "edit" ? "Preview" : "Edit"}</Button>
          {live && dirty && <Button look="quiet" className="max-sm:hidden" onClick={() => { setData(JSON.parse(saved)); setError(null); setTried(false); }}>Undo changes</Button>}
          {live && !dirty
            ? <a href={`/sessions/${meta.slug}`} target="_blank" className="bg-black px-4 py-2.5 text-white hover:bg-neutral-700">See it</a>
            : <Button look="main" disabled={busy === "live"} onClick={publish}>Publish{live && <span className="max-sm:hidden"> changes</span>}</Button>}
        </div>
        {(error || gone.length > 0) && (
          <div className="border-t border-neutral-300 px-5 py-3 sm:px-8">
            {error ? <Problem error={error} /> : <p role="alert" className="text-red-700">To publish, add the {new Intl.ListFormat("en").format(gone.map((field) => NEEDED[field]))}.</p>}
            {error?.status === 409 && <Button look="quiet" className="mt-1" onClick={reload}>Load their version. Yours will be lost</Button>}
          </div>
        )}
      </header>

      <div className="min-h-0 flex-1 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <main className={`px-5 pb-32 sm:px-8 lg:block lg:overflow-y-auto ${view === "edit" ? "" : "hidden"}`}>
          <div className="mx-auto max-w-2xl">
            <h1 className="pt-8 pb-7 text-3xl sm:text-4xl">{data.artist || "New session"}</h1>

            <Section name="video" title="Video" missing={gone.includes("video") && "Needed to publish"}>
              {changingVideo ? <LinkField what="video" label="Paste the YouTube link" found={newVideo} onCancel={data.video ? () => setChangingVideo(false) : null} /> : (
                <p className="flex flex-wrap gap-x-5">
                  <a href={`https://www.youtube.com/watch?v=${data.video}`} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:no-underline">youtu.be/{data.video}</a>
                  <Button look="quiet" onClick={() => setChangingVideo(true)}>Change</Button>
                </p>
              )}
            </Section>

            <Section name="details" title="Details">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Artist" missing={gone.includes("artist")} className="sm:col-span-2">{(props) => <input {...props} data-field="artist" value={data.artist} maxLength={100} autoComplete="off" onChange={(e) => change({ artist: e.target.value })} />}</Field>
                <Field label="Location" missing={gone.includes("place")}>{(props) => <input {...props} data-field="place" list="places" value={data.place} maxLength={100} autoComplete="off" onChange={(e) => change({ place: e.target.value })} />}</Field>
                <Field label="Date" missing={gone.includes("date")}>{(props) => <input {...props} data-field="date" type="date" value={data.date} onChange={(e) => change({ date: e.target.value })} />}</Field>
                <datalist id="places">{unique(all.map((d) => d.place)).map((place) => <option key={place} value={place} />)}</datalist>
              </div>
            </Section>

            <Section name="photo" title="Photo" missing={gone.includes("photo") && "Needed to publish"}><PhotoField data={data} change={change} /></Section>
            <Section name="songs" title="Songs" missing={gone.includes("songs") && "Needed to publish"}><SongsField data={data} change={change} /></Section>
            <Section name="credits" title="Credits">
              <CreditsField data={data} change={change} roles={unique(all.flatMap((d) => d.credits.map((c) => c.role)))} names={unique(all.flatMap((d) => d.credits.map((c) => c.name)))} />
            </Section>
            <Section name="bandcamp" title="Bandcamp album">
              {data.bandcamp ? (
                <p className="flex flex-wrap gap-x-5">
                  <a href={data.bandcamp.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:no-underline">{data.bandcamp.title || "Album"}</a>
                  <Button look="quiet" onClick={() => change({ bandcamp: null })}>Remove</Button>
                </p>
              ) : <LinkField what="bandcamp" label="Paste the album’s link" found={(bandcamp) => change({ bandcamp })} />}
            </Section>

            <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-neutral-300 pt-8">
              {live && <Button look="quiet" disabled={!!busy} onClick={hide}>Take it off the site</Button>}
              <Button look="quiet" className="text-red-700" onClick={() => setAsking(true)}>Delete this session</Button>
            </div>
          </div>
        </main>

        <aside aria-label="Preview" className={`h-[calc(100svh-4.5rem)] border-neutral-300 bg-neutral-100 p-5 sm:p-8 lg:block lg:h-auto lg:min-h-0 lg:border-l ${view === "preview" ? "" : "hidden"}`}><Preview data={data} /></aside>
      </div>

      {asking && (
        <Dialog title={`Delete ${data.artist || "this session"}?`} onClose={() => setAsking(false)}>
          <p>{live ? "It comes off the site straight away. The video stays on YouTube." : "The video stays on YouTube."}</p>
          <div className="mt-6 flex flex-wrap gap-3"><Button look="main" onClick={remove}>Delete</Button><Button onClick={() => setAsking(false)}>Keep it</Button></div>
        </Dialog>
      )}
      {leaving.state === "blocked" && (live || cantSave) && (
        <Dialog title={live ? "Publish your changes?" : "This draft didn’t save"} onClose={() => { setCantSave(false); leaving.reset(); }}>
          <p>{live ? "You changed this session, but the site still shows the old version." : error?.message}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {live && <Button look="main" onClick={async () => { if (await publish()) leaving.proceed(); else leaving.reset(); }}>Publish changes</Button>}
            <Button onClick={() => { setCantSave(false); leaving.reset(); }}>Keep editing</Button>
            <Button onClick={() => leaving.proceed()}>{live ? "Don’t publish" : "Leave without saving"}</Button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
