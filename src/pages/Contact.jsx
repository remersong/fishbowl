import { useState } from "react";

const field = "mt-1 block w-full border-0 border-b border-white bg-transparent py-2 text-2xl focus:shadow-[0_1px_0_#fff] focus:outline-none";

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
    <div className="cloth gutters flex flex-1 flex-col pt-32 pb-16 sm:pt-44 sm:pb-28">
      <title>Contact | Fish Bowl</title>
      <div className="grid gap-x-8 gap-y-12 lg:grid-cols-12">
        <h1 className="type-title lg:col-span-5">Contact</h1>
        <div className="lg:col-start-7 lg:col-end-13">
          {state === "sent" ? (
            <p role="status" className="type-lead">Thanks, we got your message.</p>
          ) : (
            <form onSubmit={send} className="space-y-9">
              <label className="block">Name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
              <label className="block">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
              <label className="block">Message<textarea name="message" required maxLength={5000} rows={4} className={`${field} field-sizing-content min-h-36 resize-none`} /></label>
              {/* a trap for bots, see worker/index.js */}
              <div className="hidden" aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off" /></div>
              {error && <p role="alert" className="border-l-2 border-white pl-4">{error}</p>}
              <button disabled={state === "sending"} className="cursor-pointer bg-white px-7 py-3 text-xl text-cloth transition-colors hover:bg-black hover:text-white disabled:opacity-60">
                {state === "sending" ? "Sending" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
