// Sessions come from the database, where Owen and Carol add them at /admin.
import { use } from "react";

export const YOUTUBE = "https://www.youtube.com/@fishbowl.sessions";

let loading;
const load = () => loading ??= fetch("/api/sessions").then((res) => {
  if (!res.ok) throw new Error("Sessions did not load.");
  return res.json();
});

// Every published session, newest first
export const useSessions = () => use(load());

export const monthOf = (session) =>
  session.date && new Date(session.date).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
