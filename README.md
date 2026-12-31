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
| `/admin` on the site | where Owen and Carol add and change sessions, and read messages |
| `src/admin/` | the admin's screens |
| `worker/admin.js` | the admin's backend, and the check that someone is signed in |
| `worker/lookup.js` | reads a video's details from YouTube, and albums from Bandcamp |
| `worker/session.js` | what a session is made of, and what it needs before it can be published |
| `src/pages/` | one file per page |
| `src/index.css` | font and base text styles |
| `public/sessions/` | the first nine sessions' stills. Newer photos are in the database |
| `worker/index.js` | the backend: sessions, photos and the contact form |
| `migrations/` | database tables |
| `cloudflare.config.ts` | database, rate limit and routing |

## Not done yet

- Contact messages are saved, but nobody is emailed about them.
- It has no domain of its own yet.

## Putting the admin online

Locally, `/admin` is open without a login. Online it stays shut until this is done, once:

1. **YouTube key.** In Google Cloud, turn on "YouTube Data API v3" and make an API key limited to that API. Save it with
   `npx cf workers secrets` on the `fishbowl` Worker as `YOUTUBE_KEY` (add `--help` for the options), and in `.dev.vars` as `YOUTUBE_KEY=...` for local use.
   Without it, dates and the list of new videos don't fill in.
2. **Login.** In Cloudflare Zero Trust, add One-time PIN as a login method. Then add a self-hosted application covering two
   paths, `<the site>/admin` and `<the site>/api/admin`, that allows only the team's email addresses.
3. Put the team name and the application's audience tag in `cloudflare.config.ts` as `ACCESS_TEAM` and `ACCESS_AUD`.
4. Apply the migrations to the live database (below), then `npm run deploy`.
5. Check that `/admin` asks for a code, and that `/api/admin/sessions` can't be opened in a private window.

If the site's address changes, add the new address to the application in step 2.

After adding a file to `migrations/`, run `npx cf d1 migrations apply f4d50dd3-6791-48ce-8ebc-dcfbfe57cbf1` before deploying.
