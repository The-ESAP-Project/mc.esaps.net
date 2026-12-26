import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Fully static output: the single landing page is pre-rendered at build time
// and served as plain files (e.g. by AsterYggdrasil's frontend.landing_dir).
export default defineConfig({
	site: "https://mc.esaps.net",
	output: "static",
	integrations: [react()],
	vite: {
		plugins: [tailwindcss()],
	},
});
