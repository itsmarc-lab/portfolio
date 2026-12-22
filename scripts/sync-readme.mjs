/* =====================================================================
   sync-readme.mjs: keeps the README badges in step with package.json.
   Runs automatically during `npm run release:patch|minor|major` (see the
   "version" script in package.json), so the version badge always matches
   the release. You can also run it by hand: npm run sync:readme
   ===================================================================== */
import { readFileSync, writeFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf-8"));
const readmePath = new URL("../README.md", import.meta.url);
let readme = readFileSync(readmePath, "utf-8");

// "^19.3.1" -> "19" (the badges show the major version only)
const major = range => String(range).replace(/^[^\d]*/, "").split(".")[0];
const badgeValue = value => encodeURIComponent(value.replace(/-/g, "--").replace(/_/g, "__"));

const before = readme;
readme = readme
  .replace(/badge\/version-(?:--|[^-])+-/, "badge/version-" + badgeValue(pkg.version) + "-")
  .replace(/badge\/node-(?:--|[^-])+-/, "badge/node-" + badgeValue(pkg.engines.node) + "-")
  .replace(/badge\/React-[^-]+-/, "badge/React-" + major(pkg.dependencies.react) + "-")
  .replace(/badge\/Vite-[^-]+-/, "badge/Vite-" + major(pkg.devDependencies.vite) + "-")
  .replace(/badge\/Tailwind_CSS-[^-]+-/, "badge/Tailwind_CSS-" + major(pkg.dependencies.tailwindcss) + "-");

if (readme !== before) writeFileSync(readmePath, readme);
console.log("README badges: version " + pkg.version + ", Node " + pkg.engines.node + ", React " + major(pkg.dependencies.react) + ", Vite " + major(pkg.devDependencies.vite) + ", Tailwind CSS " + major(pkg.dependencies.tailwindcss));
