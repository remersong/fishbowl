// The backend. For now it only takes messages from the contact form and saves them.

const LIMITS = { name: 100, email: 200, message: 5000 };

async function contact(request, env) {
  if (request.method !== "POST") return Response.json({ error: "Use POST." }, { status: 405, headers: { Allow: "POST" } });

  const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get("cf-connecting-ip") ?? "local" });
  if (!success) return Response.json({ error: "Too many messages. Try again in a minute." }, { status: 429 });

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "That message could not be read." }, { status: 400 });

  // "website" is hidden from people, so only bots fill it in. Let them think it worked.
  if (body.website) return Response.json({ ok: true });

  const clean = {};
  for (const [field, max] of Object.entries(LIMITS)) {
    const value = typeof body[field] === "string" ? body[field].trim() : "";
    if (!value) return Response.json({ error: `Please add your ${field}.` }, { status: 400 });
    if (value.length > max) return Response.json({ error: `Your ${field} is too long (${max} characters at most).` }, { status: 400 });
    clean[field] = value;
  }
  if (!/^\S+@\S+\.\S+$/.test(clean.email)) return Response.json({ error: "Please check your email address." }, { status: 400 });

  await env.DB.prepare("INSERT INTO messages (name, email, message) VALUES (?, ?, ?)").bind(clean.name, clean.email, clean.message).run();
  return Response.json({ ok: true }, { status: 201 });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") return contact(request, env);
    return Response.json({ error: "Not found." }, { status: 404 });
  },
};
