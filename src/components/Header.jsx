/* =====================================================================
   Header.jsx: the sticky top bar.
   Contains: logo (name + "Quality Assurance"), the section links, the
   availability pill, the accessibility button, the light/dark button and
   the hamburger (phones and small laptops). Also hosts the accessibility panel.
   ===================================================================== */
import { useEffect, useState } from "react";
import { DATA, NAV } from "../data.js";
import { Icon, ICONS } from "../utils/icons.jsx";
import Status from "./Status.jsx";
import A11yPanel from "./A11yPanel.jsx";

export default function Header({ theme, setTheme, s, setS }) {
  const [panel, setPanel] = useState(false);   // is the accessibility panel open?
  const [open, setOpen] = useState(false);     // is the hamburger menu open?
  const [active, setActive] = useState("");    // id of the section on screen (highlights its link)

  useEffect(() => {
    // Escape closes whichever dropdown is open (keyboard accessibility).
    const onKey = e => { if (e.key === "Escape") { setOpen(false); setPanel(false); } };
    document.addEventListener("keydown", onKey);

    // Watch every section; the one crossing the middle of the screen becomes "active".
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
      NAV.forEach(([, id]) => { const el = document.getElementById(id); el && io.observe(el); });
    }
    return () => { document.removeEventListener("keydown", onKey); io && io.disconnect(); };   // cleanup
  }, []);

  return (
    <header className="top"><div className="wrap">
      {/* Logo: full name with a small secondary line underneath */}
      <a className="logo" href="#top"><b>{DATA.name}</b><small>Quality Assurance</small></a>

      {/* Section links. On small screens CSS turns this into the dropdown opened by the hamburger. */}
      <nav aria-label="Main" id="menu" className={"links" + (open ? " open" : "")}>
        {NAV.map(([label, id]) => (
          <a key={id} href={"#" + id} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>

      <Status />

      {/* Accessibility settings button (opens the panel below) */}
      <button className="iconbtn" aria-expanded={panel} aria-controls="a11y" aria-label="Accessibility settings" onClick={() => { setPanel(!panel); setOpen(false); }}>
        <Icon d={ICONS.access} />
      </button>

      {/* Light / dark switch. key={theme} makes the icon re-mount so it plays its spin animation. */}
      <button className="iconbtn modebtn" aria-pressed={theme === "dark"} aria-label="Dark mode" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        <Icon key={theme} d={theme === "dark" ? ICONS.sun : ICONS.moon} />
      </button>

      {/* Hamburger: aria-expanded tells screen readers whether the menu is open */}
      <button className="iconbtn burger" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => { setOpen(!open); setPanel(false); }}>
        <Icon key={open ? "x" : "m"} d={open ? ICONS.close : ICONS.menu} />
      </button>

      <A11yPanel open={panel} s={s} setS={setS} theme={theme} setTheme={setTheme} onClose={() => setPanel(false)} />
    </div></header>
  );
}
