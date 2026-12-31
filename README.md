# Fish Bowl

The Fish Bowl Sessions site. React and Tailwind, with a small Cloudflare Worker as the backend.

    npm install
    npm run dev        # site, backend and a local database together
    npm run messages   # read what the contact form saved locally
    npm run deploy     # put changes online
    npm run messages:live   # read real messages from the live site

Live at https://fishbowl.remersong.workers.dev

| Where | What |
| --- | --- |
| `src/sessions.js` | every session. Add new ones here, and the pages update |
| `src/listen.js` | streaming links for each released song |
| `src/pages/` | one file per page |
| `src/index.css` | colours, type sizes and the bookcloth |
| `src/components/Flip.jsx` | pictures that turn through a session's stills |
| `src/components/Fish.jsx` | the flipbook in the corner |
| `public/sessions/` | the stills |
| `worker/index.js` | the backend: `POST /api/contact` |
| `migrations/` | database tables |
| `cloudflare.config.ts` | database, rate limit and routing |

## Not done yet

- Contact messages are saved, but nobody is emailed about them.
- It has no domain of its own yet.

After adding a file to `migrations/`, run `npx cf d1 migrations apply f4d50dd3-6791-48ce-8ebc-dcfbfe57cbf1` before deploying.
