/* =====================================================================
   Experience.jsx: the job timeline plus the Education card.
   Edit DATA.jobs and DATA.education (data.js). Newest job first.
   ANIMATION: when the section scrolls into view, the vertical line draws itself
   from the OLDEST job (bottom) up to the CURRENT job (top), and each dot lights up
   as the line reaches it (see index.css section 12). Two CSS variables drive it:
     --n  on the list = number of jobs (sets how long the line takes)
     --d  on each job = delay before its dot appears (the oldest job first)
   ===================================================================== */
import { DATA } from "../../data.js";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

const DOT_STEP = 0.75;   // seconds between one dot and the next

export default function Experience() {
  const n = DATA.jobs.length;
  return (
    <Sec ic="school" id="experience" title="Experience & education" sub="Where I’ve worked, what I owned, and where I studied.">
      <ol className="tl stagger" style={{ "--n": n }}>
        {DATA.jobs.map((job, i) => (
          // i = 0 is the newest job at the top, so its dot appears last
          <li key={job.title + job.co} style={{ "--d": (n - 1 - i) * DOT_STEP + "s" }}>
            <h3>{job.title} · {job.co}</h3>
            {job.when && <time className="when">{job.when}</time>}   {/* date label, hidden if `when` is empty */}
            <ul>{job.pts.map(point => <li key={point}>{point}</li>)}</ul>
          </li>
        ))}
      </ol>
      <Card className="card edu">
        <h3>Education</h3>
        {DATA.education.map(e => (
          <p key={e.school}><b>{e.degree}</b><br />{e.school} · <time className="mono">{e.year}</time></p>
        ))}
      </Card>
    </Sec>
  );
}
