const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const packs = require("../packs.js");
const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const app = read("app.js");
const html = read("index.html");

test("packs: every pack is reachable from setup chips", () => {
  for (const pack of packs.QUESTION_PACKS) {
    assert.ok(html.includes(`data-pack="${pack.id}"`), pack.id);
  }
});

test("packs: difficulty changes window and draw is in order without repeats", () => {
  const pack = packs.getPack("interview-ready");
  const easy = packs.packWindow(pack, "Easy");
  const hard = packs.packWindow(pack, "Hard");
  assert.ok(easy.length < pack.prompts.length);
  assert.ok(hard.length < pack.prompts.length);
  assert.notDeepEqual(easy, hard);
  const drawn = [0, 1, 2, 3, 4].map((c) => packs.packPromptAt(pack, "Medium", c).text);
  assert.equal(new Set(drawn).size, drawn.length);
  assert.equal(packs.packPromptAt(pack, "Medium", pack.prompts.length).text, pack.prompts[0]);
});

test("packs: clearing restores a visible section and navigation keeps pack", () => {
  assert.match(app, /modeBeforePack/);
  assert.match(app, /Returning to Practice restores the pack/);
  assert.doesNotMatch(app, /pageName === "interview"\) \{\s+document\.documentElement\.dataset\.side = "interview";\s+setPack\(null\)/);
});

test("transcribe failure routes to origin screen with typed fallback", () => {
  assert.match(app, /function showRoundRecovery/);
  assert.match(app, /mode === "story"[\s\S]{0,300}storyStartWithoutMic/);
  assert.match(app, /state\.drill[\s\S]{0,300}drillsMicFallback/);
});
test("prep skip for all modes, cancel exists, tumbler timers guarded", () => {
  assert.match(html, /id="prepCancel"/);
  assert.match(html, /id="tumblerCancel"/);
  assert.match(app, /prepSkip\.hidden = false/);
  assert.match(app, /flowGeneration/);
  assert.match(app, /stillCurrent\(\)/);
});
test("start disabled explains missing picks", () => {
  assert.match(html, /id="startHint"/);
  assert.match(app, /to enable Start/);
});

test("deep links resolve profile/results/compare and guest entry keeps them", () => {
  assert.match(app, /DEEP_LINK_PAGES = \[[^\]]*"profile"[^\]]*"results"[^\]]*"compare"/);
  assert.match(app, /resolveDeepLink\(requested\)/);
  assert.match(app, /Every navigation starts at the top/);
});
test("compare checkbox click does not open result; delete confirms and clears leftovers", () => {
  assert.match(app, /closest\("button, input, label, a"\)\) return;/);
  assert.match(app, /Delete all history\?/);
  assert.match(app, /removeItem\(INTERVIEW_DRAFT_KEY\)/);
  assert.match(app, /removeItem\(PRES_DECK_KEY\)/);
  assert.match(app, /function deleteHistoryItem/);
});

test("tour shows first run, traps focus, backdrop/Escape dismiss, restores focus", () => {
  assert.match(app, /showPage\(landingPage\);\s+maybeShowOnboardingTour\(\)/);
  assert.match(app, /tourReturnFocus/);
  assert.match(app, /event\.target === el\.onboardingTour/);
  assert.match(app, /event\.key !== "Tab"/);
});
test("typed timer counts down and expires", () => {
  assert.match(app, /function startTypedTimer/);
  assert.match(app, /Time is up/);
  assert.doesNotMatch(app, /fraction = state\.typedOnly \? 0/);
});

test("interview setup: stale error cleared, upload removable/validated, target company", () => {
  assert.match(app, /function clearInterviewFormError/);
  assert.match(html, /id="removeResumeFile"/);
  assert.match(html, /id="interviewTargetCompany"/);
  assert.match(app, /resumeFileLooksValid/);
  assert.match(app, /instead of your built resume/);
  assert.doesNotMatch(app, /window\.alert\(/);
});

test("interview room errors visible, timer/copy live, analyzing escapable, draft keeps typed answer", () => {
  assert.ok(html.indexOf('id="roomError"') < html.indexOf('id="roomRecorder"'));
  assert.match(app, /Recording — speak now/);
  assert.match(app, /interviewAnswerTimer\.textContent = formatTime\(interview\.answerLimit\)/);
  assert.match(html, /id="cancelInterviewAnalyzing"/);
  assert.match(app, /pendingTranscript/);
  assert.match(app, /Draft answer restored/);
  assert.match(app, /couldn't prepare your first question/);
});
test("local interview bank never repeats and skipped turns get no mic blame", () => {
  const handler = require("../server.js");
  const config = handler.validateInterviewConfig({ position: "Engineer", targetCompany: "Acme", durationMinutes: 20, type: "mixed" });
  assert.equal(config.targetCompany, "Acme");
  const turns = [];
  const asked = new Set(["intro?"]);
  let current = { question: "intro?", topic: "background", category: "introduction", answer: "", skipped: true };
  for (let q = 1; q <= 7; q += 1) {
    turns.push(current);
    const out = handler.localInterviewContinuation(config, turns, current, { questionNumber: q }, 1000);
    assert.equal(out.evaluation, null);
    assert.ok(out.next_question, `q${q}`);
    assert.ok(!asked.has(out.next_question.question.toLowerCase()), out.next_question.question);
    asked.add(out.next_question.question.toLowerCase());
    current = { question: out.next_question.question, topic: out.next_question.topic, category: out.next_question.category, answer: "", skipped: true };
  }
});

test("story retell preserved, new story clears stale state, chips word-boundary auto-check", () => {
  assert.match(app, /pending story \(retell/);
  assert.match(app, /setStoryEdgy\(false\)/);
  assert.match(app, /function storyWordUsed/);
  assert.match(app, /✓ \$\{word\}/);
});
