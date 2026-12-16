/* =====================================================================
   EnhancementSample.jsx: a sample SUGGESTION / ENHANCEMENT card
   (description, suggestion, acceptance criteria, impact).
   Content comes from DATA.samples.enhancement (data.js). All sample data.
   ===================================================================== */
import { DATA } from "../../../data.js";
import StatusBar from "./StatusBar.jsx";

export default function EnhancementSample() {
  const e = DATA.samples.enhancement;
  return (
    <article className="card art">
      <div className="mono eyebrow">{e.id} · {e.type} (sample)</div>
      <h3>{e.title}</h3>
      <dl className="kv">
        <dt>Priority</dt><dd><span className="pill">{e.priority}</span></dd>
        <dt>Description</dt><dd>{e.description}</dd>
        <dt>Suggestion</dt><dd>{e.suggestion}</dd>
        <dt>Acceptance criteria</dt>
        <dd><ol className="ac">{e.criteria.map(c => <li key={c}>{c}</li>)}</ol></dd>
        <dt>Impact</dt><dd>{e.impact}</dd>
      </dl>
      <StatusBar offset={0} />{/* starts at "Scoping" */}
    </article>
  );
}
