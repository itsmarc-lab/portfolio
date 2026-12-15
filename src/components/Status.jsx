/* =====================================================================
   Status.jsx: the small availability pill (colored dot + text) in the top nav.
   Set DATA.status to "available" (green), "parttime" (orange) or "unavailable" (red).
   ===================================================================== */
import { DATA } from "../data.js";
import { STATUS } from "../config.js";

export default function Status() {
  // If DATA.status has a typo, fall back to "available" instead of crashing.
  const key = STATUS[DATA.status] ? DATA.status : "available";
  return (
    // The class st-<key> colors the dot (see index.css section 6).
    <span className={"status st-" + key}>
      <i className="dot" aria-hidden="true" />
      {/* On phones CSS hides this text visually but screen readers still read it. */}
      <span className="t">{STATUS[key]}</span>
    </span>
  );
}
