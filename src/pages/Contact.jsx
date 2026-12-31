import { useState } from "react";

const field = "mt-2 block w-full border border-neutral-400 px-3 py-2.5";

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
    <>
      <title>Contact | Fish Bowl</title>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
        <h1>Contact</h1>
        {state === "sent" ? (
          <p role="status" className="text-lg">Thanks, we got your message.</p>
        ) : (
          <form onSubmit={send} className="space-y-6">
            <label className="block">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
            <label className="block">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
            <label className="block">Message<textarea name="message" required maxLength={5000} rows={7} className={field} /></label>
            {/* a trap for bots, see worker/index.js */}
            <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <button disabled={state === "sending"} className="cursor-pointer bg-black px-6 py-3 text-white disabled:opacity-50">
              {state === "sending" ? "Sending" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </>
  );
}
