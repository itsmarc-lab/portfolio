/* =====================================================================
   vite.config.js: build settings.
   __APP_VERSION__ is filled in from package.json at build time, so the
   version shown in the footer always matches the version you released.
   ===================================================================== */
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8"));

export default defineConfig({
  plugins: [react()],
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },   // replaces __APP_VERSION__ in the source with e.g. "1.0.0"
});
