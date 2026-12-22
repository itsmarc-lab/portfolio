/* =====================================================================
   Stack.jsx: "Languages & tools": two cards of icon tiles.
   Data comes from DATA.langs and DATA.apps (data.js).
   ===================================================================== */
import { DATA } from "../../data.js";
import { Icon, ICONS } from "../../utils/icons.jsx";
import Sec from "../Section.jsx";
import { Card } from "@/components/ui/card";

// One tile = icon badge + name (+ level pill) + short note.
// `ic` is either a key of ICONS (draws that icon) or plain text (shown as a badge such as </> or JS).
function Tile({ ic, name, note, level }) {
  return (
    <li className="tile">
      <span className="tile-ic" aria-hidden="true">{ICONS[ic] ? <Icon d={ICONS[ic]} /> : ic}</span>
      <span>
        <b>{name}{level && <em className={"lvl " + level.toLowerCase()}>{level}</em>}</b>
        <span className="d">{note}</span>
      </span>
    </li>
  );
}

export default function Stack() {
  return (
    <Sec ic="code" id="stack" title="Languages & tools" sub="What I can read and work with, and the apps I use day to day.">
      <div className="grid g2 stagger">
        <Card className="card">
          <h3>Languages &amp; technologies</h3>
          {/* Key that explains the two level pills */}
          <ul className="legend" aria-label="Skill level key">
            <li><em className="lvl solid">Solid</em>comfortable from my developement days</li>
            <li><em className="lvl familiar">Familiar</em>understand it, have practiced it for personal use</li>
          </ul>
          <ul className="tiles">
            {DATA.langs.map(([name, ic, note, level]) => <Tile key={name} ic={ic} name={name} note={note} level={level} />)}
          </ul>
          <p className="cnote">I don’t code day to day now. I use these to read code, check APIs and work with developers.</p>
        </Card>
        <Card className="card">
          <h3>Apps I use</h3>
          <ul className="tiles">
            {DATA.apps.map(([name, ic, note]) => <Tile key={name} ic={ic} name={name} note={note} />)}
          </ul>
        </Card>
      </div>
    </Sec>
  );
}
