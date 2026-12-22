/* =====================================================================
   Process.jsx: "How I test": a numbered list of steps.
   The numbers come from CSS (counter), so just edit DATA.process (data.js).
   ===================================================================== */
import { DATA } from "../../data.js";
import Sec from "../Section.jsx";

export default function Process() {
  return (
    <Sec ic="sync" id="process" title="How I test" sub="A repeatable approach, adapted to the risk of each release.">
      <ol className="steps stagger">
        {DATA.process.map(([title, text], index) => <li key={title} style={{ "--step-index": index }}><div><h3>{title}</h3><p>{text}</p></div></li>)}
      </ol>
    </Sec>
  );
}
