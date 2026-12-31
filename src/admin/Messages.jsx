import { useEffect, useState } from "react";
import { api } from "./api.js";
import { Problem } from "./ui.jsx";

export default function Messages() {
  const [messages, setMessages] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => { api("messages").then(setMessages, setError); }, []);

  return (
    <main className="mx-auto max-w-5xl px-5 pt-6 pb-32 sm:px-10 sm:pt-10">
      <h1 className="mb-6 text-2xl sm:text-3xl">Messages</h1>
      <Problem error={error} />
      {messages?.length === 0 && <p>No messages yet. What people send from the Contact page shows up here.</p>}
      <ul>
        {messages?.map(({ id, name, email, message, sentAt }) => (
          <li key={id} className="grid gap-x-8 gap-y-3 border-t border-neutral-300 py-7 sm:grid-cols-[14rem_1fr]">
            <div className="min-w-0">
              <h2 className="text-lg break-words">{name}</h2>
              <p className="break-words text-neutral-600">{email}</p>
              <p className="text-neutral-600">{new Date(sentAt).toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" })}</p>
            </div>
            <div className="min-w-0">
              <p className="max-w-2xl break-words whitespace-pre-line">{message}</p>
              <p className="mt-4"><a href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Fish Bowl Sessions")}`} className="underline underline-offset-4 hover:no-underline">Reply by email</a></p>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
