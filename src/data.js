/* =====================================================================
   data.js: ALL of your content lives here.
   To change anything you see on the website (text, links, numbers,
   skills, jobs), edit this file only. No other file needs touching.
   ===================================================================== */

export const DATA = {
  // ---------- Identity ----------
  name: "Marc Itable",                 // shown in the nav, headline, footer and email subjects
  place: "Jagna, Bohol",               // shown in the footer ("Made in ...")
  initials: "MI",                      // shown inside the photo circle when there is no photo
  photo: "/images/profile.webp",       // PHOTO: file in public/images/, an https URL, or a data:image/... string. Empty = show initials.
  role: "Manual Tester · Mobile App QA", // reserved for later use (not displayed right now)
  email: "marc.chris.noel.itable@gmail.com", // shown in the Contact section and used for every "email me" button

  // ---------- Availability pill in the top nav ----------
  status: "parttime",                  // "available" (green) | "parttime" (orange) | "unavailable" (red)

  // ---------- Forms and chat (all optional) ----------
  bugEndpoint: "https://formspree.io/f/xkjbrvde",     // Formspree form that receives "Report a bug" messages
  bugKey: "",                                         // only for Web3Forms (Formspree does not need it)
  contactEndpoint: "https://formspree.io/f/xrpkqyen", // Formspree form that receives the contact form messages
  contactKey: "",                                     // only for Web3Forms
  chatEndpoint: "",                    // "Ask my portfolio" AI: leave empty to use built-in answers, or set to "/api/chat" after you deploy the serverless function (see README)

  // ---------- Pop-up shown once when a visitor reaches the bottom of the page ----------
  promo: {
    badge: "Open for projects part-time only",
    title: "Let’s analyze your plan and build the solution.",
    text: "Everything is negotiable. Reach out now so we can analyze your plan and create a solution for your product or business.",
  },

  // ---------- Hero paragraph (under the big headline) ----------
  pitch: "I’m a tester focused on mobile app testing for an e-commerce product. I turn real user flows into clear bug reports, practical enhancement ideas and thorough audits. Beyond testing, I analyze business problems and recommend solutions. I started in web development, so I speak the developers’ language, and I use AI to speed up test design and reporting while verifying every result myself.",

  // ---------- Social buttons in the Contact section (https links only) ----------
  links: { LinkedIn: "https://linkedin.com/in/marcitable", GitHub: "https://github.com/itsmarc-lab", Facebook: "https://www.facebook.com/M.007.019.097.1", Instagram: "https://www.instagram.com/marcrux_" },

  // ---------- "At a glance" cards: [value, label]. Numbers count up when scrolled into view ----------
  stats: [["8", "Years of experience"], ["50+", "Projects completed"], ["Mobile & Web Apps", "Current testing focus"], ["E-commerce", "Product domain"]],

  // ---------- Languages & apps: [name, icon key or badge text, short note, (languages only) level] ----------
  // Only list what you can talk about in an interview.
  // LEVELS: "Solid" = comfortable from my development days; "Familiar" = I understand it and have practiced it.
  langs: [["HTML", "</>", "Page structure", "Solid"], ["CSS", "{ }", "Styling & layout", "Solid"], ["JavaScript", "JS", "Web behavior", "Solid"], ["PHP", "PHP", "Server-side scripts", "Solid"], ["SQL", "SQL", "Database queries", "Solid"], ["Bootstrap", "BS", "Responsive UI framework", "Solid"], ["AJAX", "AJAX", "Page updates without reload", "Solid"], ["Laravel", "LAR", "Set up for self-practice; backend of the product I test", "Familiar"]],
  apps: [["Postman", "send", "API testing"], ["BrowserStack", "devices", "Cross-device & browser testing"], ["monday.com", "board", "Task & bug tracking"], ["Google Services", "cloud", "Workspace & cloud tools"], ["Microsoft Services", "apps", "Office & collaboration tools"], ["Figma", "brush", "Design review & UI checks"]],

  // ---------- Toolbox cards: one card per key, one chip per item ----------
  skills: {
    "Testing": ["Mobile app testing", "iOS & Android testing", "Functional testing", "Regression testing", "Test Planning", "Survey logic testing", "App audits"],
    "Reporting": ["Bug reports", "Reproduction steps", "Severity & priority", "Possible Impact", "Enhancement proposals"],
    "Business Analysis": ["Business problem analysis", "Solution recommendations", "Enhancement proposals", "Process improvement", "Requirements review"],
    "Domain": ["E-commerce flows", "Order & checkout", "Product listing", "Web-based surveys", "Logic & branching"],
    "Dev Background": ["Web app development", "Process digitization", "Reading UI behavior", "Clear dev communication"],
    "AI-Assisted Testing": ["Brainstorming test scenarios", "Drafting test cases", "Edge-case discovery", "Polishing bug reports", "Human-verified results"],
  },

  // ---------- Work highlights cards ----------
  projects: [
    { title: "E-commerce Mobile App", role: "Mobile App Tester · Current", problem: "A shopping app has to work on every screen, in every state, for every kind of shopper.", did: "Functional testing of core shopping flows, detailed bug reports, enhancement solutions, and audits of the app.", result: "Developers get reproducible reports and practical fixes, not vague complaints.", stack: ["Functional", "Bug reports", "Audit"] },
    { title: "Web-Based Logical Surveys", role: "Survey QA", problem: "Surveys with branching logic can send respondents down the wrong path or break.", did: "Tested question logic, skip patterns and flows end to end on web-based surveys.", result: "Logic errors caught before respondents saw them.", stack: ["Logic testing", "End-to-end", "Flow checks"] },
    { title: "Digitizing Manual Processes", role: "Internship · Web Development", problem: "Manual, paper-style processes were slow and error-prone.", did: "Developed simple web apps to digitize those processes.", result: "Hands-on understanding of how software is built, and where it breaks.", stack: ["Web apps", "Digitization"] },
  ],

  // ---------- "How I test" steps: [title, description] ----------
  process: [
    ["Understand the feature", "Learn what the user is trying to do and what the product should do for them."],
    ["Plan the testing", "Cover the happy path, edge cases, bad input and interruptions like calls or lost network. I use AI to brainstorm extra scenarios, then review and keep only what’s valuable."],
    ["Test on real use", "Run through the flows, then explore freely to find what the plan missed."],
    ["Report clearly", "Steps, expected vs actual, device and OS details, and evidence, so a developer can reproduce it fast."],
    ["Verify after deployment", "Retest fixes, run regression and smoke tests on the release build, then confirm everything works in the live environment."],
    ["Suggest improvements", "Go beyond bugs and propose enhancements that make the app easier to use."],
  ],

  // ---------- Sample test cases for the "Run suite" demo: [id, name, outcome ("pass" | "fail")] ----------
  tests: [
    ["TC-101", "Login with valid account", "pass"],
    ["TC-118", "Add item to cart from product page", "pass"],
    ["TC-124", "Cart total after removing an item", "fail"],
    ["TC-131", "Checkout after app is sent to background", "pass"],
    ["TC-140", "Search with special characters", "pass"],
  ],

  // ---------- Education card (under the experience timeline) ----------
  education: [{ school: "Holy Name University", degree: "Bachelor of Science in Information Technology (BSIT)", year: "2018" }],

  // ---------- Experience timeline, newest first ----------
  // `when` format: "2023 – Present", "2021 – 2023", or "Mar 2023 – Present" for short stints.
  jobs: [
    { co: "E-commerce Product", title: "Mobile Application Tester", when: "April 2025 – Present", pts: ["Functional testing of the mobile app.", "Writing bug reports and enhancement solutions.", "Conducting app audits."] },
    { co: "Survey QA Team", title: "Survey QA/Tester", when: "October 2018 – August 2024", pts: ["Tested web-based logical surveys for correct flow and logic."] },
    { co: "Internship (OJT)", title: "Web Development Trainee", when: "June 2018 – September 2018", pts: ["Developed simple web apps to digitize manual processes."] },
  ],
};

// Top menu items: [label, section id]. The ORDER here is also the order of the
// "next section" arrows, so keep it the same as the order of sections on the page.
export const NAV = [["At a glance", "glance"], ["Toolbox", "skills"], ["Tech", "stack"], ["Work", "work"], ["Process", "process"], ["Samples", "samples"], ["Experience", "experience"], ["Contact", "contact"]];
