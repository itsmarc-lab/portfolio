/* =====================================================================
   Samples.jsx: "Sample artifacts": an example bug report and a clickable
   fake test run. All sample data (DATA.tests) is illustrative, not from a real product.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../../data.js";
import Sec from "../Section.jsx";

export default function Samples() {
  const idle = DATA.tests.map(() => "idle");               // starting result for every row
  const [results, setResults] = useState(idle);            // "idle" | "pass" | "fail" per test row
  const [running, setRunning] = useState(false);           // true while the fake run is in progress
  const timers = useRef([]);                               // remembers timeouts so we can cancel them

  // Cancel any pending timeouts if the visitor leaves the page mid-run.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const run = () => {
    setRunning(true);
    setResults(idle);                                      // reset all rows to "Not run"
    // Reveal one result every 450 ms so it looks like a live run.
    DATA.tests.forEach((test, i) => {
      timers.current.push(setTimeout(() => {
        setResults(prev => prev.map((r, j) => (j === i ? test[2] : r)));
        if (i === DATA.tests.length - 1) setRunning(false);   // last row finished
      }, 450 * (i + 1)));
    });
  };

  return (
    <Sec ic="bug" id="samples" title="Sample artifacts" sub="Illustrative examples of how I document and run tests (sample data, not from a real product).">
      <div className="grid g2 stagger">
        {/* Example bug report */}
        <article className="card bug">
          <div className="mono eyebrow">BUG-0001 · Cart (sample)</div>
          <h3>Cart total does not update after removing an item</h3>
          <dl>
            <dt>Severity</dt><dd className="sev">High</dd>
            <dt>Environment</dt><dd>Test build · Android 14 · Mid-range device</dd>
            <dt>Steps</dt><dd>1. Add two items. 2. Open cart. 3. Remove one item.</dd>
            <dt>Expected</dt><dd>Total reflects the remaining item.</dd>
            <dt>Actual</dt><dd>Old total stays until the app is restarted. Reproduced 5/5.</dd>
            <dt>Evidence</dt><dd>Screen recording attached</dd>
          </dl>
        </article>

        {/* Fake test run */}
        <div className="card">
          <h3>Test run</h3>
          <p>Press run to execute the sample suite.</p>
          <div className="scroll">{/* lets the table scroll sideways on tiny screens instead of breaking the layout */}
            <table>
              <caption className="sr">Sample test results</caption>
              <thead><tr><th scope="col">ID</th><th scope="col">Case</th><th scope="col">Result</th></tr></thead>
              <tbody>
                {DATA.tests.map(([id, name], i) => (
                  <tr key={id}>
                    <td className="mono">{id}</td>
                    <td>{name}</td>
                    <td><span className={"tag " + results[i]}>{results[i] === "idle" ? "Not run" : results[i].toUpperCase()}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Announces progress to screen-reader users (invisible on screen) */}
          <div className="sr" aria-live="polite">{running ? "Running tests" : results.every(r => r !== "idle") ? "Run finished" : ""}</div>
          <div className="cta"><button className="btn p" onClick={run} disabled={running}>{running ? "Running…" : "▶ Run suite"}</button></div>
        </div>
      </div>
    </Sec>
  );
}
