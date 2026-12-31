// Talks to worker/admin.js. A failed call throws an Error whose message can be shown as it is.
export async function api(path, { method = "GET", json, body } = {}) {
  let res;
  try {
    res = await fetch(`/api/admin/${path}`, {
      method, body: json ? JSON.stringify(json) : body,
      headers: json && { "content-type": "application/json" },
      redirect: "manual", // when a sign-in has run out, Cloudflare answers with a redirect to its login page
    });
  } catch {
    throw Object.assign(new Error("Can’t reach the site. Check your connection."), { offline: true });
  }
  if (res.type === "opaqueredirect" || res.status === 401) throw Object.assign(new Error("You’ve been signed out."), { signedOut: true });
  const answer = await res.json().catch(() => null);
  if (!res.ok || !answer) throw Object.assign(new Error(answer?.error ?? "Something went wrong. Try again in a moment."), { status: res.status, missing: answer?.missing });
  return answer;
}

export const lookUp = (what, link) => api(`${what}?link=${encodeURIComponent(link)}`);
