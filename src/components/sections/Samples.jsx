/* =====================================================================
   Samples.jsx: the "Sample artifacts" section. It only arranges the cards;
   each card is its own file in the samples/ folder and reads its text from
   DATA.samples (data.js). Everything here is illustrative sample data.
   Layout: ONE card per line on every screen size (phones and desktop):
     1. Bug report         (with a status strip at the bottom)
     2. Suggestion / enhancement (with a status strip at the bottom)
     3. Test run           (animated "Run suite")
   ===================================================================== */
import Sec from "../Section.jsx";
import BugSample from "./samples/BugSample.jsx";
import EnhancementSample from "./samples/EnhancementSample.jsx";
import TestRun from "./samples/TestRun.jsx";

export default function Samples() {
  return (
    <Sec ic="bug" id="samples" title="Sample artifacts" sub="Illustrative examples of how I document, track and run tests (sample data, not from a real product).">
      <div className="grid g1 stagger">
        <BugSample />
        <EnhancementSample />
        <TestRun />
      </div>
    </Sec>
  );
}
