/* =====================================================================
   ChatWidget.jsx: the "Ask my portfolio" chat (button at bottom-right).
   Answers come from chatAnswers.js. If DATA.chatEndpoint is set, the question
   is sent there first (your AI function) and the built-in answer is the fallback.
   The reply shows typing dots for a moment, then appears word by word.
   ===================================================================== */
import { useEffect, useRef, useState } from "react";
import { DATA } from "../data.js";
import { Icon, ICONS } from "../utils/icons.jsx";
import { prefersReducedMotion } from "../utils/motion.js";
import { SUGGEST, localAnswer } from "./chatAnswers.js";

const sleep = ms => new Promise(r => setTimeout(r, ms));          // wait helper used for the typing effect

export default function ChatWidget() {
  const [open, setOpen] = useState(false);       // is the chat panel open?
  const [q, setQ] = useState("");                // text in the input box
  const [busy, setBusy] = useState(false);       // true while an answer is being prepared or typed
  const [typing, setTyping] = useState(false);   // true while the three "typing" dots show
  const [said, setSaid] = useState("");          // finished answer, read out once by screen readers
  const [msgs, setMsgs] = useState([{ r: "bot", t: "Hi! Ask me about " + DATA.name.split(" ")[0] + "’s experience, testing process, samples, tools or availability." }]);
  const list = useRef(null);                     // the scrolling message list

  // Keep the newest message in view.
  useEffect(() => { list.current && (list.current.scrollTop = list.current.scrollHeight); }, [msgs, open]);

  const ask = async text => {
    const t = text.trim().slice(0, 300);                           // limit the question length
    if (!t || busy) return;                                        // ignore empty questions or double sends
    setMsgs(m => [...m, { r: "me", t }]); setQ(""); setBusy(true); setTyping(true);
    const started = Date.now();

    // Optional AI endpoint (same-site path or https only). Any problem falls back to the built-in answer.
    let answer = "";
    const ep = /^(\/[^/]|https:\/\/)/.test(DATA.chatEndpoint || "") ? DATA.chatEndpoint : "";
    if (ep) {
      try {
        const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), 15000);
        const r = await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: t }), signal: ctrl.signal });
        clearTimeout(timer);
        const j = await r.json();
        if (r.ok && typeof j.answer === "string") answer = j.answer.slice(0, 1500);
      } catch (e) { /* ignore: fall back below */ }
    }
    const full = answer || localAnswer(t);
    const reduce = prefersReducedMotion();

    // 1) A slight pause with typing dots (about 0.9 s in total, counting any real waiting time).
    if (!reduce) await sleep(Math.max(0, 900 - (Date.now() - started)));
    setTyping(false);

    // 2) The answer appears step by step, word by word.
    const words = full.split(" ");
    setMsgs(m => [...m, { r: "bot", t: "" }]);
    for (let i = 1; i <= words.length; i++) {
      if (!reduce) await sleep(35);
      const part = words.slice(0, i).join(" ");
      setMsgs(m => { const copy = m.slice(); copy[copy.length - 1] = { r: "bot", t: part }; return copy; });
    }
    setSaid(full); setBusy(false);
  };

  return (
    <>
      {/* The round button that opens and closes the chat */}
      <button className="fab" aria-expanded={open} aria-controls="chat" aria-label="Ask my portfolio" title="Ask my portfolio" onClick={() => setOpen(!open)}>
        <Icon d={open ? ICONS.close : ICONS.chat} />
      </button>

      <div className={"chat" + (open ? " open" : "")} id="chat" role="region" aria-label="Ask my portfolio">
        <div className="chat-h">
          <div>Ask my portfolio<small>{DATA.chatEndpoint ? "AI-powered answers about my experience" : "Quick answers from my portfolio info"}</small></div>
          <button className="iconbtn" aria-label="Close chat" onClick={() => setOpen(false)}><Icon d={ICONS.close} /></button>
        </div>

        {/* Messages. aria-live is off here because word-by-word updates would be noisy; the finished answer is announced below. */}
        <div className="msgs" ref={list} role="log" aria-live="off">
          {msgs.map((m, i) => <div key={i} className={"msg " + m.r}>{m.t}</div>)}
          {typing && <div className="msg bot typing" aria-label="Typing"><i /><i /><i /></div>}
          <div className="sr" aria-live="polite">{said}</div>
        </div>

        {/* Quick questions (disabled while an answer is being typed) */}
        <div className="sugg">{SUGGEST.map(x => <button key={x} disabled={busy} onClick={() => ask(x)}>{x}</button>)}</div>

        <div className="chat-f">
          <label htmlFor="cq" className="sr">Your question</label>
          <input id="cq" type="text" maxLength={300} placeholder="Ask a question…" value={q} onChange={e => setQ(e.target.value)} onKeyDown={e => e.key === "Enter" && ask(q)} />
          <button className="iconbtn" aria-label="Send question" disabled={busy} onClick={() => ask(q)}><Icon d={ICONS.send} /></button>
        </div>
      </div>
    </>
  );
}
