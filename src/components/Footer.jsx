/* =====================================================================
   Footer.jsx: the page footer.
   The bug form is loaded lazily to keep the first load fast.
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
      <div className="footrow wrap">
        <span>© {new Date().getFullYear()} {DATA.name}</span>
        <span className="footplace">Made in {DATA.place} <span aria-hidden="true">{"\u{1F3DD}\u{FE0F}"}</span></span>
        <div className="footacts">
          <PrivacyNotice />
          {/* fallback={null}: show nothing while the small chunk downloads */}
          <Suspense fallback={null}>
            <BugReport email={DATA.email} />
          </Suspense>
        </div>
        <span className="ver" title="Website version">v{VERSION}</span>
      </div>
    </footer>
  );
}
