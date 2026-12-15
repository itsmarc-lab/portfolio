/* =====================================================================
   Work.jsx: "Work highlights" cards (problem, approach, result, tags).
   Edit them in DATA.projects (data.js).
   ===================================================================== */
import { DATA } from "../../data.js";
import Sec from "../Section.jsx";

export default function Work() {
  return (
    <Sec ic="briefcase" id="work" title="Work highlights" sub="What I tested or built, and what it achieved.">
      <div className="grid g3 stagger">
        {DATA.projects.map(p => (
          <article className="card" key={p.title}>
            <h3>{p.title}</h3>
            <div className="eyebrow">{p.role}</div>
            <p><b>Problem:</b> {p.problem}</p>
            <p><b>Approach:</b> {p.did}</p>
            <p className="res">{p.result}</p>                {/* green result line */}
            <ul className="chips">{p.stack.map(tag => <li className="chip mono" key={tag}>{tag}</li>)}</ul>
          </article>
        ))}
      </div>
    </Sec>
  );
}
