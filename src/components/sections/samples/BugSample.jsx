/* =====================================================================
   BugSample.jsx: a sample BUG REPORT card.
   Content comes from DATA.samples.bug (data.js). All sample data.
   ===================================================================== */
import { DATA } from "../../../data.js";
import StatusBar from "./StatusBar.jsx";

export default function BugSample() {
  const b = DATA.samples.bug;
  return (
    <article className="card art">
      <div className="mono eyebrow">{b.id} · {b.area} (sample)</div>
      <h3>{b.title}</h3>
      <dl className="kv">
        <dt>Severity</dt><dd className="sev">{b.severity}</dd>
        <dt>Environment</dt><dd>{b.environment}</dd>
        <dt>OS version</dt><dd>{b.osVersion}</dd>
        <dt>App build</dt><dd>{b.build}</dd>
        <dt>Steps</dt><dd>{b.steps}</dd>
        <dt>Expected</dt><dd>{b.expected}</dd>
        <dt>Actual</dt><dd>{b.actual}</dd>
        <dt>Evidence</dt><dd>{b.evidence}</dd>
      </dl>
      <StatusBar offset={2} />{/* starts at "Dev In Progress" */}
    </article>
  );
}
