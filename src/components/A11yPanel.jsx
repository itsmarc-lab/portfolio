/* =====================================================================
   A11yPanel.jsx: the "Accessibility & display" dropdown.
   It only EDITS the settings object `s`; <App/> applies them to the page
   (see App.jsx) and saves them in the visitor's browser.
   ===================================================================== */
import { ACCENTS, DEFAULTS, TEXT_SIZES } from "../config.js";
import { Icon, ICONS } from "../utils/icons.jsx";

// One on/off row. Defined OUTSIDE the panel so React does not rebuild it
// on every render (which would drop keyboard focus).
function Switch({ label, on, onClick }) {
  return (
    <button className="opt" aria-pressed={on} onClick={onClick}>
      <span>{label}</span>
      <span className="sw" aria-hidden="true" /> {/* the visual toggle; the state is announced via aria-pressed */}
    </button>
  );
}

export default function A11yPanel({ open, s, setS, theme, setTheme, onClose }) {
  // Change one or more settings while keeping the rest.
  const update = patch => setS({ ...s, ...patch });
  return (
    // "open" adds the class that fades the panel in; hidden panels cannot be reached by keyboard.
    <div className={"a11y" + (open ? " open" : "")} id="a11y" role="region" aria-labelledby="a11y-h">
      <div className="a11y-top">
        <p className="a11y-title" id="a11y-h">Accessibility &amp; display</p>
        <button className="iconbtn" aria-label="Close settings" onClick={onClose}><Icon d={ICONS.close} /></button>
      </div>

      {/* Text size: scales the whole page (applied with CSS zoom in App.jsx) */}
      <p className="a11y-lbl" id="l-size">Text size</p>
      <div className="seg" role="group" aria-labelledby="l-size">
        {TEXT_SIZES.map((n, i) => (
          <button key={n} className="opt" aria-pressed={s.size === n} aria-label={"Text size " + n + " percent"} onClick={() => update({ size: n })}>
            {["A", "A+", "A++"][i]}
          </button>
        ))}
      </div>

      {/* Color mode: light or dark */}
      <p className="a11y-lbl" id="l-mode">Color mode</p>
      <div className="seg" role="group" aria-labelledby="l-mode">
        {[["light", "Light"], ["dark", "Dark"]].map(([k, label]) => (
          <button key={k} className="opt" aria-pressed={theme === k} onClick={() => setTheme(k)}>{label}</button>
        ))}
      </div>

      {/* Accent color swatches (palettes are defined in index.css section 7) */}
      <p className="a11y-lbl" id="l-acc">Accent color</p>
      <div className="seg swatches" role="group" aria-labelledby="l-acc">
        {ACCENTS.map(([id, name, color]) => (
          <button key={id} className="swatch" style={{ background: color }} aria-label={name} aria-pressed={s.accent === id} onClick={() => update({ accent: id })} />
        ))}
      </div>

      {/* Reading & vision switches (styles live in index.css section 8) */}
      <p className="a11y-lbl">Reading &amp; vision</p>
      <Switch label="High contrast" on={s.contrast} onClick={() => update({ contrast: !s.contrast })} />
      <Switch label="Readable font & spacing" on={s.font} onClick={() => update({ font: !s.font })} />
      <Switch label="Underline all links" on={s.links} onClick={() => update({ links: !s.links })} />
      <Switch label="Reduce motion" on={s.motion} onClick={() => update({ motion: !s.motion })} />

      <div className="cta"><button className="btn" onClick={() => setS(DEFAULTS)}>Reset to defaults</button></div>
    </div>
  );
}
