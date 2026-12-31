import { useRef } from "react";
import { Button, IconButton, input } from "./ui.jsx";

export default function CreditsField({ data, change, roles, names }) {
  const { credits } = data;
  const list = useRef(null);
  const set = (next) => change({ credits: next });
  const edit = (n, part) => set(credits.with(n, { ...credits[n], ...part }));

  return (
    <>
      <datalist id="roles">{roles.map((role) => <option key={role} value={role} />)}</datalist>
      <datalist id="names">{names.map((name) => <option key={name} value={name} />)}</datalist>
      <ul ref={list} className="space-y-3">
        {credits.map(({ role, name }, n) => (
          <li key={n} className="flex items-center gap-1">
            <div className="grid flex-1 gap-1.5 sm:grid-cols-2">
              <input list="roles" aria-label={`Credit ${n + 1}, what they did`} placeholder="What they did" value={role} onChange={(e) => edit(n, { role: e.target.value })} className={input} />
              <input list="names" aria-label={`Credit ${n + 1}, name`} placeholder="Name" value={name} onChange={(e) => edit(n, { name: e.target.value })} className={input} />
            </div>
            <IconButton icon="remove" label="Remove this credit" onClick={() => set(credits.toSpliced(n, 1))} />
          </li>
        ))}
      </ul>
      <Button className={credits.length ? "mt-4" : ""} onClick={() => { set([...credits, { role: "", name: "" }]); requestAnimationFrame(() => list.current?.querySelector("li:last-child input")?.focus()); }}>Add a credit</Button>
    </>
  );
}
