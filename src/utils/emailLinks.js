/* =====================================================================
   emailLinks.js: opens the visitor's email service with the message filled in.

   Rules (what happens when a visitor taps a button):
   - DESKTOP:  open the service's website compose page in a new tab
               (Gmail, Outlook, Yahoo). Apple Mail opens the Mail app on a Mac,
               and iCloud Mail on the web everywhere else (iCloud has no
               "compose" link, so the message is copied to paste).
   - ANDROID:  open the service's app (Chrome "intent" link). If the app is
               not installed, Android sends the visitor to the website.
   - iPHONE/iPAD: open the service's app through its URL scheme. If the app
               is not installed (the page is still visible after 1.5 s), go to the website.
               Apple Mail opens through a normal mailto: link.
   Mobile websites often ignore the prefilled text, so on phones the message is
   also copied to the clipboard, ready to paste.
   ===================================================================== */

// What kind of device is this? (mobile / ios / android / mac)
export function getPlatform() {
  const ua = navigator.userAgent || "";
  // iPadOS pretends to be a Mac, so a Mac with a touch screen is really an iPad.
  const ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const mac = !ios && /Macintosh|Mac OS X/i.test(ua);
  return { ios, android, mac, mobile: ios || android };
}

// Builds every link for one message: { to, subject, body } -> web / app / mailto links.
export function emailTargets({ to, subject, body }) {
  const e = encodeURIComponent;                                         // makes text safe inside a URL
  const q = "subject=" + e(subject) + "&body=" + e(body);               // the part shared by most links

  // Website compose pages (used on desktop, and as the fallback when an app is missing)
  const web = {
    gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=" + e(to) + "&su=" + e(subject) + "&body=" + e(body),
    outlook: "https://outlook.office.com/mail/deeplink/compose?to=" + e(to) + "&" + q,
    yahoo: "https://compose.mail.yahoo.com/?to=" + e(to) + "&" + q,
    apple: "https://www.icloud.com/mail/",                              // iCloud has no compose link
  };

  const mailto = "mailto:" + to + "?" + q;                              // the phone's default mail app (Apple Mail on iPhone)

  // iPhone / iPad app URL schemes
  const iosApp = {
    gmail: "googlegmail:///co?to=" + e(to) + "&" + q,
    outlook: "ms-outlook://compose?to=" + e(to) + "&" + q,
    yahoo: "ymail://mail/compose?to=" + e(to) + "&" + q,
    apple: mailto,
  };

  // Android: an "intent" link opens a specific app by its package name and falls back to the website if it is missing.
  const androidPackage = { gmail: "com.google.android.gm", outlook: "com.microsoft.office.outlook", yahoo: "com.yahoo.mobile.client.android.mail" };
  const androidIntent = svc =>
    "intent:" + to + "?" + q + "#Intent;scheme=mailto;action=android.intent.action.SENDTO;package=" + androidPackage[svc] + ";S.browser_fallback_url=" + e(web[svc]) + ";end";

  return { web, mailto, iosApp, androidIntent };
}

// Opens the chosen service. service = "apple" | "gmail" | "outlook" | "yahoo".
// copyText = the whole message (copied for the cases where the website cannot prefill it).
// Returns a short message to show the visitor (or "" when nothing needs saying).
export function openEmail(service, targets, copyText) {
  const p = getPlatform();
  const { web, mailto, iosApp, androidIntent } = targets;
  const copy = () => { try { navigator.clipboard.writeText(copyText); } catch (err) { /* clipboard blocked: ignore */ } };

  // ----- Apple Mail -----
  if (service === "apple") {
    if (p.ios || p.mac) { window.location.href = mailto; return ""; }   // opens Apple Mail (if it is the default mail app)
    copy();
    window.open(web.apple, "_blank", "noopener");                       // Windows / Linux / Android: iCloud Mail website
    return "iCloud Mail opened in a new tab. Your message is copied, so paste it into a new message.";
  }

  // ----- Desktop: the service's website -----
  if (!p.mobile) { window.open(web[service], "_blank", "noopener"); return ""; }

  // ----- Phones and tablets -----
  copy();                                                               // websites on phones often ignore prefilled text
  const note = "If it opens empty, paste your message. It has been copied.";
  if (p.android) { window.location.href = androidIntent(service); return note; }   // app, or website if the app is missing

  // iPhone / iPad: try the app, then fall back to the website if we are still on this page after 1.5 s.
  let left = false;
  const mark = () => { left = true; };                                  // the page was hidden: the app opened
  document.addEventListener("visibilitychange", mark, { once: true });
  window.addEventListener("pagehide", mark, { once: true });
  window.addEventListener("blur", mark, { once: true });
  window.location.href = iosApp[service];
  setTimeout(() => { if (!left && !document.hidden) window.location.href = web[service]; }, 1500);
  return note;
}
