import { useState } from "react";
import { lookUp } from "./api.js";
import { Button, input, Problem } from "./ui.jsx";

// Paste a link, and it's looked up straight away. Used for the video and the Bandcamp album.
export default function LinkField({ what, label, found, onCancel }) {
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  async function look(link) {
    if (!link.trim() || busy) return;
    setBusy(true); setError(null);
    try { await found(await lookUp(what, link.trim())); setTyped(""); } catch (problem) { setError(problem); }
    setBusy(false);
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); look(typed); }}>
      <div className="flex gap-2">
        <input aria-label={label} placeholder={label} value={typed} readOnly={busy} autoComplete="off" className={input} autoFocus={!!onCancel}
          onChange={(e) => { setTyped(e.target.value); setError(null); }}
          onPaste={(e) => { if (!typed) { e.preventDefault(); const text = e.clipboardData.getData("text"); setTyped(text); look(text); } }} />
        <Button type="submit" disabled={busy || !typed.trim()}>{busy ? "Looking" : "Add"}</Button>
        {onCancel && <Button look="quiet" className="px-2" onClick={onCancel}>Cancel</Button>}
      </div>
      <Problem error={error} className="mt-2" />
    </form>
  );
}
