/* =====================================================================
   Footer.jsx: the page footer. The "Report a bug" form is loaded lazily:
   its code is only downloaded after the page is ready, which keeps the first load fast.
   ===================================================================== */
import { lazy, Suspense } from "react";
import { DATA } from "../data.js";
import PrivacyNotice from "./PrivacyNotice.jsx";

const BugReport = lazy(() => import("./BugReport.jsx"));   // split into its own downloadable chunk

export default function Footer() {
  return (
    <footer className="site">
      © {new Date().getFullYear()} {DATA.name} <br />
      You made it to the bottom · Proof I know how to end things <br />
      Made in {DATA.place} <span aria-hidden="true">{"\u{1F3DD}\u{FE0F}"}</span> <br />
      {/* Two small actions side by side: report a bug, and the privacy notice (warning icon) */}
      <span className="footlinks">
        {/* fallback={null}: show nothing while the small chunk downloads */}
        <Suspense fallback={null}>
          <BugReport email={DATA.email} endpoint={DATA.bugEndpoint} accessKey={DATA.bugKey} />
        </Suspense>
        <PrivacyNotice />
      </span>
    </footer>
  );
}
