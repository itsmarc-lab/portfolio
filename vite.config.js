/* =====================================================================
   vite.config.js: build settings.
   __APP_VERSION__ is filled in from package.json at build time, so the
   version shown in the footer always matches the version you released.
   ===================================================================== */
import { readFileSync } from "node:fs";
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8"));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },   // replaces __APP_VERSION__ in the source with e.g. "1.0.0"
});
