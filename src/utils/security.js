/* =====================================================================
   security.js: small helpers that keep unsafe values out of links and images.
   React already escapes all text, and nothing here uses dangerouslySetInnerHTML;
   these helpers add a second layer for values that end up inside href / src.
   ===================================================================== */

// Only allow normal web links. Blocks javascript:, data: and similar tricks.
export function safeUrl(u) {
  try {
    const p = new URL(u, "https://example.com");                    // the base lets relative links parse
    return p.protocol === "https:" || p.protocol === "http:" ? p.href : "#";
  } catch (e) {
    return "#";                                                      // not a valid URL at all
  }
}

// Allowed image sources:
//  - https images
//  - images from your own site: a path starting with ONE slash, like /images/profile.webp
//  - base64 png / jpeg / webp / gif
// SVG is excluded on purpose because it can carry scripts.
export function safeImg(u) {
  return typeof u === "string" && /^(https:\/\/|\/(?!\/)|data:image\/(png|jpeg|webp|gif);base64,)/i.test(u) ? u : "";
}
