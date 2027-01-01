/* =====================================================================
   PrivacyNotice.jsx: a simple warning chip ("⚠ Data privacy notice").
   It never opens by itself: tapping it opens a dialog that lists ALL the
   details, in three parts:
     1. A short warning,
     2. MY data on this site,
     3. YOUR data (visitors and clients): what is collected, why, and who handles it,
     4. The Philippine laws behind it.
   The chip is used next to the contact form and in the footer.
   Edit the wording below. Names, e-mail, place and links come from data.js.
   ===================================================================== */
import { useId, useRef, useState } from "react";
import { DATA } from "../data.js";
import { Icon, ICONS } from "../utils/icons.jsx";
import useDialog from "../hooks/useDialog.js";

// start = "top" (default, used in the footer) or "client" (used next to the contact form: opens at the visitors' part).
export default function PrivacyNotice({ start = "top" }) {
  const [open, setOpen] = useState(false);
  const dlg = useRef(null);            // the dialog box (for focus handling)
  const back = useRef(null);           // the chip to return focus to on close
  const uid = useId();                 // unique ids: this component appears more than once on the page
  const aiOn = !!DATA.chatEndpoint;    // is the optional AI chat connected? (changes one sentence below)

  const show = () => { back.current = document.activeElement; setOpen(true); };
  const close = () => { setOpen(false); back.current && back.current.focus && back.current.focus(); };
  useDialog(open, close, dlg, null, start === "client" ? '[data-pv="client"]' : null);   // footer: starts at the top; contact form: starts at "Your data"

  return (
    <>
      {/* The simple warning chip. aria-haspopup tells screen readers it opens a dialog. */}
      <button className="warnbtn" aria-haspopup="dialog" onClick={show}>
        <Icon d={ICONS.warning} />Data privacy notice
      </button>

      {/* Dark backdrop (click it to close) + the dialog */}
      <div className={"modal" + (open ? " open" : "")} onClick={e => e.target === e.currentTarget && close()}>
        <div className="dlg wide privacy-dlg" ref={dlg} role="dialog" aria-modal="true" aria-labelledby={uid + "-t"}>
          <button className="iconbtn x" aria-label="Close" onClick={close}><Icon d={ICONS.close} /></button>

          <span className="badge warn"><Icon d={ICONS.warning} />Warning</span>
          <h2 id={uid + "-t"}>Data privacy notice</h2>

          {/* 1. The short warning */}
          <div className="alertbox">
            <Icon d={ICONS.warning} />
            <p>The information on this site is shared for <b>recognition and identification purposes only</b>. Misusing it may be punishable under Philippine law.</p>
          </div>

          {/* 2. My data */}
          <h3>My data on this site</h3>
          <ul className="plain">
            <li>My name, profile photo and the place I’m based ({DATA.place}).</li>
            <li>My work history, education, skills and tools.</li>
            <li>My contact details: email address and social profile links.</li>
          </ul>
          <p>It is here so people can know who I am and how to reach me. Copying, collecting, selling or using it for anything else without my consent, such as impersonation, scams, fraud, harassment or spam, is not allowed.</p>

          {/* 3. Your data */}
          <h3 data-pv="client">Your data (visitors and clients)</h3>
          <dl>
            <dt>Contact form</dt>
            <dd>Your name, email address and message, plus the date and time it was sent. Used only to reply to you.</dd>
            <dt>Bug report form</dt>
            <dd>The title and description you write, the date and time (with time zone), the page address, and your email if you choose to add it. Used only to look into the problem.</dd>
            <dt>“Ask my portfolio” chat</dt>
            <dd>{aiOn ? "Your questions are sent to an AI service so it can write an answer." : "Answers are built on the page itself from the information on this site. Your questions are not sent or stored."}</dd>
            <dt>Saved on your device only</dt>
            <dd>Your accessibility choices (text size, colors, contrast, font, links, motion) are kept in your browser so they are remembered next time. A small note that the pop-up was shown is kept for your current visit only. Neither is sent to me.</dd>
            <dt>Who handles it</dt>
            <dd>Form messages pass through W3Forms, the form service this site uses. Like most websites, the web host may also log basic technical data such as your IP address.</dd>
            <dt>Your choices</dt>
            <dd>To have your message deleted or corrected, email <a href={"mailto:" + DATA.email}>{DATA.email}</a>. The Data Privacy Act also gives you rights over your personal data.</dd>
          </dl>

          {/* 4. The laws */}
          <h3>The law behind this notice</h3>
          <ul className="plain">
            <li><b>Republic Act No. 10173</b>, the Data Privacy Act of 2012, protects personal information and is enforced by the National Privacy Commission.</li>
            <li><b>Republic Act No. 10175</b>, the Cybercrime Prevention Act of 2012, covers offenses such as illegal access and computer-related identity theft.</li>
          </ul>

          <p className="fine">This is a general notice, not legal advice. Learn more at the <a href="https://privacy.gov.ph/" target="_blank" rel="noopener noreferrer">National Privacy Commission<span className="sr"> (opens in a new tab)</span></a>.</p>
          <button className="btn p action-lg mobile-up" onClick={close}>I understand</button>
        </div>
      </div>
    </>
  );
}
