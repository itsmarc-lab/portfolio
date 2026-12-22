import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

let server;
let localAnswer;
let DATA;
let ACCENTS;
let STATUS;

before(async () => {
  server = await createServer({ configFile: false, envFile: false, server: { middlewareMode: true }, logLevel: "silent" });
  ({ localAnswer } = await server.ssrLoadModule("/src/components/chatAnswers.js"));
  ({ DATA } = await server.ssrLoadModule("/src/data.js"));
  ({ ACCENTS, STATUS } = await server.ssrLoadModule("/src/config.js"));
});

after(async () => {
  if (server) await server.close();
});

test("answers about the testing process and portfolio samples", () => {
  assert.match(localAnswer("How do you test?"), new RegExp(DATA.process[0][0]));
  assert.match(localAnswer("Show me your sample test cases"), /illustrative bug report/);
  assert.match(localAnswer("Show me your sample test cases"), /not data from a real product/);
});

test("prioritizes AI and site bug reporting over sample keywords", () => {
  assert.match(localAnswer("Do you use AI to draft test cases?"), /verify every result/);
  assert.match(localAnswer("How do I report a bug on this website?"), /Report a bug in the footer/);
  assert.match(localAnswer("How do I report a bug?"), /Report a bug in the footer/);
});

test("describes accessibility settings and current accent choices", () => {
  const answer = localAnswer("Can I change the accent color?");
  for (const [, label] of ACCENTS) assert.ok(answer.includes(label));
  assert.match(answer, /reduced motion/);
});

test("answers about experience, tools, availability, and listed languages", () => {
  assert.ok(localAnswer("What’s your experience?").includes(DATA.jobs[0].when));
  assert.ok(localAnswer("What projects have you worked on?").includes(DATA.projects[0].title));
  assert.ok(localAnswer("Which tools do you use?").includes(DATA.apps[0][0]));
  assert.ok(localAnswer("Are you available?").includes(STATUS[DATA.status]));
  assert.match(localAnswer("Do you use React?"), /React \(Familiar\)/);
  assert.match(localAnswer("Do you use Swift?"), /isn’t listed/);
});

test("greetings with a question and unrelated questions get appropriate replies", () => {
  assert.match(localAnswer("Hi, how do you test?"), /testing process/i);
  assert.match(localAnswer("What is the weather?"), /Try a suggestion/);
});
