/* =====================================================================
   App.jsx: the root of the website.
   Responsibilities:
   1. Light / dark theme (starts from the visitor's system setting).
   2. Accessibility settings: load them, apply them to <html>, save them.
   3. Put every section on the page, in order.
   ===================================================================== */
import { lazy, Suspense, useEffect, useState } from "react";
import { DEFAULTS, cleanSettings } from "./config.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Glance from "./components/sections/Glance.jsx";
import Skills from "./components/sections/Skills.jsx";
import Stack from "./components/sections/Stack.jsx";
import Work from "./components/sections/Work.jsx";
import Process from "./components/sections/Process.jsx";
import Samples from "./components/sections/Samples.jsx";
import Experience from "./components/sections/Experience.jsx";
import Contact from "./components/sections/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

// Not needed for the first screen, so they are downloaded after the page is ready (faster first load).
const ChatWidget = lazy(() => import("./components/ChatWidget.jsx"));
const PromoModal = lazy(() => import("./components/PromoModal.jsx"));

export default function App() {
  // ---------- 1. Theme ----------
  // Start from the visitor's system preference; the toggle buttons override it.
  const [theme, setTheme] = useState(() => window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);   // CSS reads data-theme

  // After the first paint, allow color transitions (so the theme fades when switched, but not on page load).
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add("ready")));
    return () => cancelAnimationFrame(id);
  }, []);

  // ---------- 2. Accessibility settings ----------
  // Load saved choices (validated by cleanSettings), or use the defaults.
  const [s, setS] = useState(() => {
    try { return cleanSettings(JSON.parse(localStorage.getItem("a11y") || "{}")); } catch (e) { return DEFAULTS; }
  });
  // Whenever a setting changes: write it onto <html> as data- attributes (index.css reads them) and save it.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-accent", s.accent);                        // color palette
    root.setAttribute("data-contrast", s.contrast ? "high" : "off");   // high contrast
    root.setAttribute("data-font", s.font ? "readable" : "off");       // readable font and spacing
    root.setAttribute("data-links", s.links ? "underline" : "off");    // underline all links
    root.setAttribute("data-motion", s.motion ? "reduce" : "off");     // reduce motion
    document.getElementById("root").style.zoom = s.size / 100;         // text size: scales the whole page
    // Viewport height inside the zoomed root needs compensating to fit the visible screen.
    root.style.setProperty("--a11y-viewport-height", `${10000 / s.size}vh`);
    root.style.setProperty("--a11y-viewport-dynamic-height", `${10000 / s.size}dvh`);
    try { localStorage.setItem("a11y", JSON.stringify(s)); } catch (e) {}   // remember for next visit
  }, [s]);

  // ---------- 3. The page ----------
  return (
    <>
      <Header theme={theme} setTheme={setTheme} s={s} setS={setS} />
      <main id="main">{/* "Skip to content" in index.html jumps here */}
        <Hero reduceMotion={s.motion} /><Glance reduceMotion={s.motion} /><Skills reduceMotion={s.motion} /><Stack reduceMotion={s.motion} /><Work reduceMotion={s.motion} highContrast={s.contrast} /><Process /><Samples /><Experience /><Contact />
      </main>
      <Footer />
      <BackToTop />
      <Suspense fallback={null}>
        <ChatWidget />
        <PromoModal />
      </Suspense>
    </>
  );
}
