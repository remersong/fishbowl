import { bindings, defineConfig } from "cf/config";

// Made up. The local database commands in package.json need an ID to go by.
const LOCAL_DB = "00000000-0000-4000-8000-000000000001";
const LIVE_DB = "f4d50dd3-6791-48ce-8ebc-dcfbfe57cbf1";

export default defineConfig(({ mode }) => ({
	worker: {
		name: "fishbowl",
		compatibilityDate: "2026-12-01",
		entrypoint: "worker/index.js",
		// Everything else is the React app
		assets: { notFoundHandling: "single-page-application", runWorkerFirst: ["/api/*", "/photos/*"] },
		env: {
			DB: bindings.d1({ name: "fishbowl", id: mode === "development" ? LOCAL_DB : LIVE_DB }),
			// The admin's login, from Cloudflare Access. Until both are filled in, the live admin stays shut.
			ACCESS_TEAM: bindings.text(""),
			ACCESS_AUD: bindings.text(""),
			// Lets the admin read a video's date, length and description. Locally it goes in .dev.vars
			YOUTUBE_KEY: bindings.secret(),
			// Contact form: 5 messages a minute from one address
			CONTACT_LIMIT: bindings.rateLimit({ namespace: "1001", simple: { limit: 5, period: 60 } }),
		},
	},
}));
