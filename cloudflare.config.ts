import { bindings, defineConfig } from "cf/config";

// Made up. The local database commands in package.json need an ID to go by.
const LOCAL_DB = "00000000-0000-4000-8000-000000000001";
const LIVE_DB = "f4d50dd3-6791-48ce-8ebc-dcfbfe57cbf1";

export default defineConfig(({ mode }) => ({
	worker: {
		name: "fishbowl",
		compatibilityDate: "2026-12-01",
		entrypoint: "worker/index.js",
		// Everything outside /api is the React app
		assets: { notFoundHandling: "single-page-application", runWorkerFirst: ["/api/*"] },
		env: {
			DB: bindings.d1({ name: "fishbowl", id: mode === "development" ? LOCAL_DB : LIVE_DB }),
			// Contact form: 5 messages a minute from one address
			CONTACT_LIMIT: bindings.rateLimit({ namespace: "1001", simple: { limit: 5, period: 60 } }),
		},
	},
}));
