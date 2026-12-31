import { useState } from "react";
import Paper from "../components/Paper.jsx";

const field = "mt-1.5 block w-full border-2 border-black bg-white px-3.5 py-3 font-normal focus:border-blue";

export default function Contact() {
  const [state, setState] = useState("idle"); // idle, sending, sent
  const [error, setError] = useState("");

  async function send(event) {
    event.preventDefault();
    const body = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (res.ok) return setState("sent");
      const answer = await res.json().catch(() => ({}));
      setError(answer.error ?? "Your message didn’t send. Please try again.");
    } catch {
      setError("Your message didn’t send. Check your connection and try again.");
    }
    setState("idle");
  }

  return (
    <div className="gutters grid gap-x-5 gap-y-9 pt-6 sm:pt-12 lg:grid-cols-2">
      <title>Contact | Fish Bowl</title>
      <div className="flex flex-col gap-10">
        <h1 className="type-title">Contact</h1>
        <Paper shape="laurel" fit="xMinYMid meet" className="mt-16 hidden w-3/4 overflow-visible! text-blue lg:block" />
      </div>
      <div className="max-w-2xl lg:pt-5">
        {state === "sent" ? (
          <p role="status" className="type-lead">Thanks, we got your message.</p>
        ) : (
          <form onSubmit={send} className="space-y-6">
            <label className="block font-bold">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
            <label className="block font-bold">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
            <label className="block font-bold">Message<textarea name="message" required maxLength={5000} rows={7} className={field} /></label>
            {/* a trap for bots, see worker/index.js */}
            <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <button disabled={state === "sending"} className="cursor-pointer bg-blue px-6 py-3.5 text-lg font-bold text-white transition-colors hover:bg-black disabled:opacity-60">
              {state === "sending" ? "Sending" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
