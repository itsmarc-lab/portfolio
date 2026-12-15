/* =====================================================================
   Experience.jsx: the job timeline plus the Education card.
   Edit DATA.jobs and DATA.education (data.js). Newest job first.
   ===================================================================== */
import { DATA } from "../../data.js";
import Sec from "../Section.jsx";

export default function Experience() {
  return (
    <Sec ic="school" id="experience" title="Experience & education" sub="Where I’ve worked, what I owned, and where I studied.">
      <ol className="tl stagger">
        {DATA.jobs.map(job => (
          <li key={job.title + job.co}>
            <h3>{job.title} · {job.co}</h3>
            {job.when && <time className="when mono">{job.when}</time>}   {/* date pill, hidden if `when` is empty */}
            <ul>{job.pts.map(point => <li key={point}>{point}</li>)}</ul>
          </li>
        ))}
      </ol>
      <div className="card edu">
        <h3>Education</h3>
        {DATA.education.map(e => (
          <p key={e.school}><b>{e.degree}</b><br />{e.school} · <time className="mono">{e.year}</time></p>
        ))}
      </div>
    </Sec>
  );
}
