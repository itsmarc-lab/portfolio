/* =====================================================================
   Skills.jsx: the "Toolbox" cards. One card per key in DATA.skills,
   one chip per item. Add or rename cards by editing DATA.skills (data.js).
   ===================================================================== */
import { DATA } from "../../data.js";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

export default function Skills() {
  return (
    <Sec ic="build" id="skills" title="Toolbox" sub="Methods, reporting and domain knowledge I use daily.">
      <div className="grid g3 stagger">
        {Object.entries(DATA.skills).map(([group, items]) => (
          <Card className="card" key={group}>
            <h3>{group}</h3>
            <ul className="chips">{items.map(item => <li className="chip" key={item}>{item}</li>)}</ul>
          </Card>
        ))}
      </div>
    </Sec>
  );
}
