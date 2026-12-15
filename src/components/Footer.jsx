/* =====================================================================
   Footer.jsx: the page footer.
   Order of the bottom area: (1) data privacy notice, (2) report a bug button,
   (3) the site version. The bug form is loaded lazily: its code is only
   downloaded after the page is ready, which keeps the first load fast.
   ===================================================================== */
import { lazy, Suspense } from "react";
import { DATA } from "../data.js";
import PrivacyNotice from "./PrivacyNotice.jsx";

const BugReport = lazy(() => import("./BugReport.jsx"));   // split into its own downloadable chunk

// __APP_VERSION__ is set by vite.config.js from package.json ("dev" if it is ever missing).
const VERSION = typeof __APP_VERSION__ === "undefined" ? "dev" : __APP_VERSION__;

export default function Footer() {
  return (
    <footer className="site">
      © {new Date().getFullYear()} {DATA.name} <br />
      You made it to the bottom · Proof I know how to end things <br />
      Made in {DATA.place} <span aria-hidden="true">{"\u{1F3DD}\u{FE0F}"}</span>

      {/* Stacked, centered actions: privacy notice first, report-a-bug button below it */}
      <div className="footacts">
        <PrivacyNotice />
        {/* fallback={null}: show nothing while the small chunk downloads */}
        <Suspense fallback={null}>
          <BugReport email={DATA.email} endpoint={DATA.bugEndpoint} accessKey={DATA.bugKey} />
        </Suspense>
      </div>

      {/* Website version, always the same as "version" in package.json */}
      <p className="ver" title="Website version">v{VERSION}</p>
    </footer>
  );
}
