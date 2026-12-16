/* =====================================================================
   chatAnswers.js: the built-in brain of the "Ask my portfolio" chat.
   It matches keywords in the question and builds an answer from DATA,
   so it needs no server and no API key. Edit the wording here.
   ===================================================================== */
import { DATA } from "../data.js";
import { STATUS } from "../config.js";

// Quick-question buttons shown above the chat input.
export const SUGGEST = ["What’s your experience?", "Which tools do you use?", "Do you use AI in testing?", "Are you available?"];

// Greetings at the START of a message: hi, hello, hey, good morning / afternoon / evening / night ...
const GREET = /^(hi+|hello+|hey+|heya|hiya|howdy|yo|sup|greetings|good\s*(morning|afternoon|evening|night|day)|morning|afternoon|evening)\b[\s,!.]*(marc|there|everyone|all)?[\s,!.?]*/;

// The reply to a message that is ONLY a greeting.
function greetingReply(word) {
  const part = /night/.test(word) ? "night" : /morning/.test(word) ? "morning" : /afternoon/.test(word) ? "afternoon" : /evening/.test(word) ? "evening" : "";
  if (part === "night") return "Good night! Thanks for stopping by. If you have any questions about my work, ask away, or email me at " + DATA.email + ".";
  return (part ? "Good " + part + "!" : "Hi there!") + " Nice to meet you. Ask me about my experience, skills, tools, education or availability.";
}

// Returns the answer for one question. Order matters: the first matching rule wins.
export function localAnswer(question) {
  let q = question.toLowerCase().trim();

  // 1) Greeting only -> greeting reply. Greeting + question ("hi, are you available?") -> answer the question.
  const g = q.match(GREET);
  if (g) {
    const rest = q.slice(g[0].length).replace(/[^a-z0-9 ]/g, "").trim();
    if (rest.length < 3) return greetingReply(g[1]);
    q = rest;
  }
  const has = re => re.test(q);                                    // shortcut for "does the question match?"

  // 2) Small talk
  if (has(/^how are you|how('?s| is) it going|how are things|what'?s up/)) return "I’m doing great, thanks for asking! What would you like to know about my work?";
  if (has(/^(thanks|thank you|thx|ty)\b|appreciate/)) return "You’re welcome! Anything else you’d like to know?";
  if (has(/^(bye|goodbye|see you|see ya|take care|cya)\b/)) return "Thanks for stopping by! You can email me anytime at " + DATA.email + ".";

  // 3) Questions about me (answers are built from data.js, so they stay in sync automatically)
  const years = DATA.stats[0] ? DATA.stats[0][0] : "";
  if (has(/avail|hire|hiring|open to|part-?time|freelance|rate|price/)) {
    if (DATA.status === "unavailable") return STATUS[DATA.status] + " right now, but you can email " + DATA.email + " and I’ll get back to you when my schedule opens up.";
    return STATUS[DATA.status] + ". Everything is negotiable. Email " + DATA.email + " and we can talk about your plan.";
  }
  if (has(/\bai\b|chatgpt|gpt|gemini|llm|artificial/)) return "Yes. I use AI to brainstorm test scenarios, draft test cases, find edge cases and polish bug reports, and I verify every result myself.";
  if (has(/educat|school|degree|college|univers|graduat|bsit/)) return DATA.education.map(e => e.degree + ", " + e.school + " (" + e.year + ")").join("; ") + ".";
  if (has(/tool|\bapps?\b|postman|figma|browserstack|monday|google|microsoft/)) return "Apps I use: " + DATA.apps.map(a => a[0]).join(", ") + ".";
  if (has(/language|code|coding|php|sql|html|css|javascript|ajax|bootstrap|laravel|swift|kotlin/)) return "Languages and technologies: " + DATA.langs.map(l => l[0] + " (" + l[3] + ")").join(", ") + ". I don’t code day to day now; I use this to read code, check APIs and work with developers.";
  if (has(/experience|background|career|worked|history|job|role/)) return "I have about " + years + " years in QA and development. Newest first: " + DATA.jobs.map(j => j.title).join(", then ") + ".";
  if (has(/project|case|highlight|achiev/)) return DATA.projects.map(p => p.title + ": " + p.result).join(" ");
  if (has(/skill|test|mobile|ios|android|commerce|analy/)) return "I focus on mobile and web app testing for an e-commerce product: " + DATA.skills.Testing.join(", ") + ". I also analyze business problems and recommend solutions.";
  if (has(/contact|email|reach|talk|message/)) return "Email me at " + DATA.email + ", or use the contact form at the bottom of the page.";

  // 4) Nothing matched
  return "I can answer questions about my experience, skills, tools, education and availability. Try a suggestion, or email " + DATA.email + ".";
}
