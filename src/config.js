/* =====================================================================
   config.js: fixed settings shared by several components
   (accent colors, default accessibility settings, status labels).
   ===================================================================== */

// shadcn accent choices. IDs match the [data-accent="..."] blocks in index.css.
export const ACCENTS = [
  ["amber", "Amber", "#d97706"],
  ["red", "Red", "#dc2626"],
  ["orange", "Orange", "#ea580c"],
  ["green", "Green", "#16a34a"],
  ["blue", "Blue", "#2563eb"],
  ["violet", "Violet", "#7c3aed"],
];

// Text sizes (percent) offered in the accessibility panel.
export const TEXT_SIZES = [100, 115, 130];

// What a first-time visitor gets (and what "Reset to defaults" restores).
export const DEFAULTS = { accent: "amber", size: 100, contrast: false, font: false, links: false, motion: false };

// Text shown next to the colored availability dot (keys match DATA.status).
export const STATUS = { available: "Available for work", parttime: "Available for part-time", unavailable: "Not available for work" };

// SECURITY: saved settings come from localStorage, which anyone can edit,
// so we only accept known-good values and fall back to the defaults otherwise.
export function cleanSettings(x) {
  const out = { ...DEFAULTS };
  if (x && typeof x === "object") {
    if (ACCENTS.some(a => a[0] === x.accent)) out.accent = x.accent;       // must be one of our accent ids
    if (TEXT_SIZES.includes(x.size)) out.size = x.size;                     // must be one of our sizes
    ["contrast", "font", "links", "motion"].forEach(k => { if (typeof x[k] === "boolean") out[k] = x[k]; });
  }
  return out;
}
