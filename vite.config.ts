import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run build` makes the normal build (clean URLs like /hackathon).
// `npm run build:preview` makes a build that runs from any folder, with
// hash URLs (#/hackathon), for previews and hosts like GitHub Pages.
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === "preview" ? "./" : "/",
  define: { __HASH_ROUTER__: JSON.stringify(mode === "preview") },
  build: { chunkSizeWarningLimit: 900 }
}));
