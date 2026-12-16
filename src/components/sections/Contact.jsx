/* =====================================================================
   Contact.jsx: the last section.
   Left card:  the contact form (sends to Formspree, see ContactForm.jsx).
   Right card: direct email address, "Copy email" and the social buttons.
   ===================================================================== */
import { useState } from "react";
import { DATA } from "../../data.js";
import { Icon, ICONS, SocialIcon } from "../../utils/icons.jsx";
import { safeUrl } from "../../utils/security.js";
import Sec from "../Section.jsx";
import ContactForm from "../ContactForm.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);           // true for 2.5 s after "Copy email" is pressed

  // Copy the email address to the clipboard (may be blocked by some browsers; then nothing happens).
  const copy = async () => {
    try { await navigator.clipboard.writeText(DATA.email); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    catch (e) { setCopied(false); }
  };

  return (
    <Sec ic="mail" id="contact" title="Let’s hunt down bugs before your users find them." sub="Got a release to protect or a team that needs a sharp-eyed tester? Tell me about it and let’s make your next launch your smoothest one.">
      <div className="grid g2 stagger">
        {/* Left: the form */}
        <div className="card">
          <h3>Tell me what you’re building</h3>
          <ContactForm ownerName={DATA.name} email={DATA.email} endpoint={DATA.contactEndpoint} accessKey={DATA.contactKey} />
        </div>

        {/* Right: direct contact options */}
        <div className="card">
          <h3>Prefer to go direct?</h3>
          <div className="mailbox">
            <span className="mb-ic" aria-hidden="true"><Icon d={ICONS.mail} /></span>
            <div>
              <span className="mb-lbl">Email me</span>
              <a className="mb-addr" href={"mailto:" + DATA.email} target="_top">{DATA.email}</a>
            </div>
          </div>
          <div className="cta" style={{ marginTop: 8 }}>
            <button className="btn" onClick={copy}>{copied ? "Copied ✓" : "Copy email"}</button>
            {/* One button per social link. safeUrl blocks unsafe links; rel="noopener noreferrer" protects this page. */}
            {Object.entries(DATA.links).map(([name, url]) => (
              <a className="btn soc" key={name} href={safeUrl(url)} target="_blank" rel="noopener noreferrer">
                <SocialIcon name={name.toLowerCase()} /><span>{name}</span><span className="sr"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <div className="sr" aria-live="polite">{copied ? "Email address copied" : ""}</div>
        </div>
      </div>
    </Sec>
  );
}
