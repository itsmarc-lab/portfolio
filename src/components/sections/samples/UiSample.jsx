/* =====================================================================
   UiSample.jsx: a sample UI REPORT that compares the app with the Figma design
   (description, Figma link, expected-vs-actual table, acceptance criteria).
   Content comes from DATA.samples.ui (data.js). All sample data.
   ===================================================================== */
import { DATA } from "../../../data.js";
import { safeUrl } from "../../../utils/security.js";

export default function UiSample() {
  const u = DATA.samples.ui;
  return (
    <article className="card art span2">
      <div className="mono eyebrow">{u.id} · UI vs Figma (sample)</div>
      <h3>{u.title}</h3>
      <dl className="kv">
        <dt>Severity</dt><dd><span className="pill">{u.severity}</span></dd>
        <dt>Build</dt><dd>{u.build}</dd>
        <dt>Figma link</dt>
        <dd><a href={safeUrl(u.figma)} target="_blank" rel="noopener noreferrer">{u.figmaLabel}<span className="sr"> (opens in a new tab)</span></a></dd>
        <dt>Description</dt><dd>{u.description}</dd>
      </dl>

      {/* Visual comparison: the two buttons are drawn at the heights from the first spec row */}
      <div className="mock" aria-hidden="true">
        <div><span className="mock-btn exp">Pay now</span><small>Figma (expected)</small></div>
        <div><span className="mock-btn act">Pay now</span><small>App (actual)</small></div>
      </div>

      {/* Expected vs actual. A row is a "Mismatch" when the two values differ. */}
      <div className="scroll">
        <table>
          <caption className="sr">Figma design compared with the app</caption>
          <thead><tr><th scope="col">Property</th><th scope="col">Figma</th><th scope="col">App</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {u.specs.map(([prop, figma, app]) => (
              <tr key={prop}>
                <td>{prop}</td><td className="mono">{figma}</td><td className="mono">{app}</td>
                <td><span className={"tag " + (figma === app ? "pass" : "fail")}>{figma === app ? "Match" : "Mismatch"}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4 className="art-h">Acceptance criteria</h4>
      <ol className="ac">{u.criteria.map(c => <li key={c}>{c}</li>)}</ol>
    </article>
  );
}
