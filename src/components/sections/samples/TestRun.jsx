/* =====================================================================
   TestRun.jsx: the clickable fake TEST RUN ("Run suite").
   While it runs: a progress bar fills, each row shows "Running" with a
   spinner and a highlighted row, then pops to PASS or FAIL, and a summary
   appears at the end. With "reduce motion" on, the results show at once.
   Test cases come from DATA.tests (data.js).
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../../../data.js";
import { prefersReducedMotion } from "../../../utils/motion.js";

const RUN_MS = 650;      // how long a row shows "Running"
const GAP_MS = 250;      // short pause before the next row starts

const LABEL = { idle: "Not run", queued: "Queued", running: "Running", pass: "PASS", fail: "FAIL" };

export default function TestRun() {
  const total = DATA.tests.length;
  const idle = DATA.tests.map(() => "idle");
  const [rows, setRows] = useState(idle);         // state per row: idle | queued | running | pass | fail
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(0);            // how many rows have finished (drives the progress bar)
  const [summary, setSummary] = useState("");     // "4 passed · 1 failed" after a run
  const timers = useRef([]);                      // remembered so they can be cancelled

  useEffect(() => () => timers.current.forEach(clearTimeout), []);   // stop timers if the visitor leaves

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
  const finish = () => {
    const pass = DATA.tests.filter(t => t[2] === "pass").length;
    setSummary(pass + " passed · " + (total - pass) + " failed · " + total + " tests");
    setRunning(false);
  };

  const run = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setSummary(""); setDone(0);
    if (prefersReducedMotion()) {                 // no animation: show the results immediately
      setRows(DATA.tests.map(t => t[2])); setDone(total); finish(); return;
    }
    setRunning(true);
    setRows(DATA.tests.map(() => "queued"));      // every row waits in line
    DATA.tests.forEach((test, i) => {
      const start = i * (RUN_MS + GAP_MS);
      later(() => setRows(r => r.map((x, j) => (j === i ? "running" : x))), start);                 // this row starts running
      later(() => {
        setRows(r => r.map((x, j) => (j === i ? test[2] : x)));                                      // ...then shows its result
        setDone(i + 1);
        if (i === total - 1) finish();
      }, start + RUN_MS);
    });
  };

  return (
    <div className="card">
      <h3>Test run</h3>
      <p>Press run to execute the sample suite.</p>

      {/* Progress bar (decorative: the result text below carries the information) */}
      <div className="bar" aria-hidden="true"><i style={{ width: (done / total) * 100 + "%" }} /></div>

      <div className="scroll">{/* lets the table scroll sideways on tiny screens instead of breaking the layout */}
        <table>
          <caption className="sr">Sample test results</caption>
          <thead><tr><th scope="col">ID</th><th scope="col">Case</th><th scope="col">Result</th></tr></thead>
          <tbody>
            {DATA.tests.map(([id, name], i) => (
              <tr key={id} className={rows[i] === "running" ? "running" : ""}>
                <td className="mono">{id}</td>
                <td>{name}</td>
                <td><span className={"tag " + rows[i]}>{LABEL[rows[i]]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {summary && <p className="summary">{summary}</p>}
      {/* Announces progress to screen-reader users (invisible on screen) */}
      <div className="sr" aria-live="polite">{running ? "Running tests" : summary ? "Run finished. " + summary : ""}</div>
      <div className="cta"><button className="btn p action-lg mobile-up" onClick={run} disabled={running}>{running ? "Running…" : "▶ Run suite"}</button></div>
    </div>
  );
}
