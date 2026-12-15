const test = require("node:test");
const assert = require("node:assert/strict");
const handleRequest = require("../server.js");
const build = handleRequest.buildAnalyzeUserPrompt;
const system = handleRequest.buildEvaluationSystemInstruction;

test("word mode: target word usage is measured for the judge", () => {
  const used = build("The mirror was cracked and cold.", { mode: "word", text: "Mirror", difficulty: "Easy", duration: 60 }, 50, false);
  assert.match(used, /random word/);
  assert.match(used, /word was used/);
  const missed = build("I like trains and stations.", { mode: "word", text: "Mirror", difficulty: "Easy", duration: 60 }, 50, false);
  assert.match(missed, /word was NOT used/);
});

test("debate mode: assigned side is explicit", () => {
  const against = build("Uniforms cost families money.", { mode: "debate", text: "School uniforms should be required. Argue against it.", duration: 60 }, 40, false);
  assert.match(against, /Assigned side: argue AGAINST/);
  const forSide = build("Uniforms save time.", { mode: "debate", text: "School uniforms should be required. Argue for it.", duration: 60 }, 40, false);
  assert.match(forSide, /Assigned side: argue FOR/);
});

test("situation, topic, presentation, followup, interview context lines", () => {
  assert.match(build("Please come with me.", { mode: "situation", text: "Convince a friend to join you.", duration: 60 }, 40, false), /implied listener and goal/);
  assert.match(build("Friends matter.", { mode: "topic", text: "What makes a good friend?", duration: 60 }, 40, false), /answered the actual question/);
  assert.match(build("Here is my idea.", { mode: "topic", packId: "presentation", text: "Present an idea.", duration: 120 }, 100, false), /Mode: presentation/);
  assert.match(build("I practice daily.", { mode: "followup", text: "Explain why practice matters. Then answer a follow-up.", duration: 60 }, 40, false), /Mode: follow-up/);
  assert.match(build("I led a team.", { mode: "interview", text: "Tell me about a time you led.", duration: 60 }, 40, false), /hiring manager/);
});

test("story mode: edgy flag, words used/missed, twist timing", () => {
  const prompt = build("I found a lantern by the river.", {
    mode: "story", text: "Tell a story", difficulty: "Story", duration: 120,
    story: { format: "twist", words: ["lantern", "ticket"], twist: "The stranger has your face.", edgy: true }
  }, 110, false);
  assert.match(prompt, /EDGY \(uncanny\) deck/);
  assert.match(prompt, /used lantern; missed ticket/);
  assert.match(prompt, /revealed halfway/);
  assert.match(prompt, /do not penalize the opening/);
  assert.match(system({ mode: "story", text: "Tell a story" }, false), /hook/);
});

test("measured metrics: target vs actual, wpm, filler count; typed stays pace-free", () => {
  const spoken = build("Um, uh, hello there friend.", { mode: "topic", text: "Q?", duration: 60 }, 30, false);
  assert.match(spoken, /target length was 60 seconds/);
  assert.match(spoken, /words per minute/);
  assert.match(spoken, /2 filler words/);
  const typed = build("Um, hello there friend.", { mode: "topic", text: "Q?", duration: 60 }, 30, true);
  assert.match(typed, /typed, not spoken/);
  assert.doesNotMatch(typed, /words per minute/);
});

test("presentation mode: slide text + notes context, rubric keys", () => {
  const prompt = build("Costs fell fast this year.", {
    mode: "presentation", text: "Present: Solar", duration: 180,
    presentation: { path: "slides", format: "slides",
      slides: [{ text: "Solar costs fell 40 percent", notes: "mention hostel savings" }] }
  }, 170, false);
  assert.match(prompt, /Presentation path: slides/);
  assert.match(prompt, /Solar costs fell 40 percent/);
  assert.match(prompt, /mention hostel savings/);
  assert.match(system({ mode: "presentation", text: "Present" }, false), /slideFlow/);
});

test("boss questions prompt carries slides and level tone", () => {
  const { system: sys, user } = handleRequest.buildBossQuestionsPrompt({
    topic: "Solar", transcript: "costs fell", level: "external",
    slides: [{ text: "Solar costs fell", notes: "hostel" }]
  });
  assert.match(sys, /External Examiner/);
  assert.match(user, /Solar costs fell/);
});
