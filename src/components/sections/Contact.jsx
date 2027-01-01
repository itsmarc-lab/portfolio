/* =====================================================================
   Contact.jsx: the last section.
   Left card:  the contact form (sends to W3Forms, see ContactForm.jsx).
   Right card: direct email address, "Copy email" and the social buttons.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { Copy } from "lucide-react";
import { DATA } from "../../data.js";
import { Icon, ICONS, SocialIcon } from "../../utils/icons.jsx";
import { safeUrl } from "../../utils/security.js";
import Sec from "../Section.jsx";
import ContactForm from "../ContactForm.jsx";
import { Card } from "@/components/ui/card";

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Some mobile browsers expose the Clipboard API but reject the write.
    }
  }

  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.tabIndex = -1;
  field.setAttribute("aria-hidden", "true");
  Object.assign(field.style, { position: "fixed", top: "0", left: "0", width: "1px", height: "1px", opacity: "0" });
  const previous = document.activeElement;
  document.body.appendChild(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    field.setSelectionRange(0, field.value.length);
    if (!document.execCommand("copy")) throw new Error("Copy was not permitted.");
  } finally {
    field.remove();
    if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  }
}

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("idle");
  const [copySequence, setCopySequence] = useState(0);
  const copyTimer = useRef(null);
  const copied = copyStatus === "copied";
  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const copy = async () => {
    if (copyStatus === "copying") return;
    clearTimeout(copyTimer.current);
    setCopyStatus("copying");
    try {
      await copyText(DATA.email);
      setCopySequence(n => n + 1);
      setCopyStatus("copied");
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 2500);
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <Sec ic="mail" id="contact" title="Let’s hunt down bugs before your users find them." sub="Got a release to protect or a team that needs a sharp-eyed tester? Tell me about it and let’s make your next launch your smoothest one.">
      <div className="grid g2 stagger">
        {/* Left: the form */}
        <Card className="card">
          <ContactForm email={DATA.email} />
        </Card>

        {/* Right: direct contact options */}
        <Card className="card">
          <h3>Prefer to go direct?</h3>
          <div className="mailbox">
            <span className="mb-ic" aria-hidden="true"><Icon d={ICONS.mail} /></span>
            <div>
              <span className="mb-lbl">Email me</span>
              <a className="mb-addr" href={"mailto:" + DATA.email} target="_top">{DATA.email}</a>
            </div>
          </div>
          <div className="cta contact-actions" style={{ marginTop: 8 }}>
            <button className={"btn copy-email" + (copied ? " copied" : "")} onClick={copy} aria-busy={copyStatus === "copying"}>
              <Copy aria-hidden="true" />
              <span key={"label-" + copySequence} className="copy-label">{copied ? "Copied" : "Copy email"}</span>
              {copied && <span key={"check-" + copySequence} className="copy-check" aria-hidden="true">✓</span>}
            </button>
            {/* One button per social link. safeUrl blocks unsafe links; rel="noopener noreferrer" protects this page. */}
            {Object.entries(DATA.links).map(([name, url]) => (
              <a className="btn soc" key={name} href={safeUrl(url)} target="_blank" rel="noopener noreferrer">
                <SocialIcon name={name.toLowerCase()} /><span>{name}</span><span className="sr"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          {copyStatus === "error" && <p className="copy-error" role="alert">Couldn’t copy the email. Please select the address above to copy it.</p>}
          <div className="sr" aria-live="polite">{copied ? "Email address copied" : ""}</div>
        </Card>
      </div>
    </Sec>
  );
}
