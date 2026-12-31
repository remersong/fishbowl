import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import Photo from "../components/Photo.jsx";
import { api, lookUp } from "./api.js";
import { firstPhoto } from "./photos.js";
import { Button, input, Problem, useToast } from "./ui.jsx";

const TEAM = [["Directed, shot and edited", "Owen Smith"], ["Audio recorded and mixed", "Robert Glazer"], ["Produced", "Carol Newhart"]].map(([role, name]) => ({ role, name }));
const dayOf = (date) => date && new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function SessionList() {
  const [sessions, setSessions] = useState(null);
  const [videos, setVideos] = useState([]);
  const [error, setError] = useState(null);
  const [link, setLink] = useState("");
  const [adding, setAdding] = useState(null); // the link or video being looked up
  const [addError, setAddError] = useState(null);
  const [find, setFind] = useState("");
  const go = useNavigate(), toast = useToast();

  useEffect(() => {
    api("sessions").then((answer) => setSessions(answer.sessions), setError);
    api("videos").then(setVideos, () => {}); // a shortcut only, so no need to mention it if it fails
  }, []);

  async function add(typed) {
    if (!typed.trim() || adding) return;
    setAdding(typed); setAddError(null);
    try {
      const found = await lookUp("video", typed);
      const same = sessions?.find((s) => s.data.video === found.video);
      if (same) { toast("That video already has a session. Here it is."); return go(`/admin/sessions/${same.id}`); }
      const data = {
        ...found,
        photo: await firstPhoto(found.video),
        songs: (found.songs.length ? found.songs : [""]).map((title) => ({ title, links: {} })),
        credits: found.credits.length ? found.credits : TEAM,
        bandcamp: null,
      };
      const { id } = await api("sessions", { method: "POST", json: { data } });
      go(`/admin/sessions/${id}`);
    } catch (problem) { setAddError(problem); setAdding(null); }
  }

  if (error) return <main className="mx-auto max-w-5xl px-5 py-10 sm:px-10"><Problem error={error} /></main>;

  const used = new Set(sessions?.map((s) => s.data.video));
  const fresh = sessions ? videos.filter((v) => !used.has(v.video)).slice(0, 4) : [];
  const wanted = find.trim().toLowerCase();
  const shown = sessions?.filter(({ data }) => `${data.artist} ${data.place}`.toLowerCase().includes(wanted));

  return (
    <main className="mx-auto max-w-5xl px-5 pt-6 pb-32 sm:px-10 sm:pt-10">
      <section aria-labelledby="new" className="bg-neutral-100 p-5 sm:p-8">
        <h1 id="new" className="mb-5 text-2xl sm:text-3xl">New session</h1>
        <form onSubmit={(e) => { e.preventDefault(); add(link); }} className="flex flex-col gap-3 sm:flex-row">
          <input
            aria-label="YouTube link" placeholder="Paste the YouTube link" value={link} disabled={!!adding} autoComplete="off" className={`${input} flex-1`}
            onChange={(e) => setLink(e.target.value)}
            onPaste={(e) => { const text = e.clipboardData.getData("text"); if (/youtu/.test(text) && !link) { e.preventDefault(); setLink(text); add(text); } }}
          />
          <Button type="submit" look="main" disabled={!!adding || !sessions}>{adding === link && adding ? "Reading the video" : "Start"}</Button>
        </form>
        <Problem error={addError} className="mt-3" />
        {fresh.length > 0 && (
          <>
            <p className="mt-7 mb-3">Or pick a video that isn’t on the site yet</p>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {fresh.map((v) => (
                <li key={v.video}>
                  <button type="button" disabled={!!adding} onClick={() => add(v.video)} className="group block w-full cursor-pointer text-left disabled:cursor-default disabled:opacity-50">
                    <img src={`https://i.ytimg.com/vi/${v.video}/mqdefault.jpg`} alt="" className="aspect-video w-full bg-neutral-200 object-cover" />
                    <span className="mt-2 block leading-snug group-hover:underline">{adding === v.video ? "Reading the video" : v.title}</span>
                    <span className="text-sm text-neutral-600">{dayOf(v.date)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section aria-labelledby="all" className="mt-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 id="all" className="text-2xl sm:text-3xl">Sessions</h2>
          {sessions?.length > 8 && <input type="search" aria-label="Find a session" placeholder="Find a session" value={find} onChange={(e) => setFind(e.target.value)} className={`${input} sm:w-64`} />}
        </div>
        <ul>
          {shown?.map(({ id, status, data }) => (
            <li key={id} className="border-t border-neutral-300 last:border-b">
              <Link to={`/admin/sessions/${id}`} className="group flex items-center gap-4 py-3 hover:bg-neutral-100 sm:gap-6">
                <Photo session={data} className="aspect-video w-24! shrink-0 sm:w-32!" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-lg font-medium group-hover:underline">{data.artist || "No name yet"}</span>
                  <span className="block truncate text-neutral-600">{data.place || "No location yet"}</span>
                </span>
                <span className="shrink-0 pr-3 text-right">
                  {status === "draft" ? <span className="bg-black px-2.5 py-1 text-sm text-white">Draft</span> : <span className="text-neutral-600 max-sm:hidden">{dayOf(data.date)}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {shown?.length === 0 && <p className="border-t border-neutral-300 py-8">{wanted ? `Nothing matches “${find.trim()}”.` : "No sessions yet. Paste a YouTube link above to add the first."}</p>}
      </section>
    </main>
  );
}
