const test = require("node:test");
const assert = require("node:assert/strict");
const P = require("../presentation.js");

test("formats, phases, boss levels complete", () => {
  assert.equal(P.FORMATS.length, 4);
  P.FORMATS.forEach((f) => assert.ok(P.PROMPTS[f.id].length >= 3));
  assert.deepEqual(P.PHASES, ["Hook", "Problem", "Idea", "Takeaway"]);
  assert.equal(P.BOSS_LEVELS.length, 3);
  assert.equal(P.getBossLevel("external").name, "External Examiner");
});

test("notes coverage spoken vs missed", () => {
  const cov = P.notesCoverage(
    ["mention cost savings for hostel students", "tell the train story"],
    "the cost savings for hostel students are huge and obvious"
  );
  assert.equal(cov.total, 2);
  assert.equal(cov.items[0].covered, true);
  assert.equal(cov.items[1].covered, false);
  assert.equal(cov.percent, 50);
});

test("reading slides detection", () => {
  const slide = "photosynthesis converts sunlight water carbon dioxide into oxygen glucose energy plants";
  assert.equal(P.readingScore(slide, slide).reading, true);
  assert.equal(P.readingScore(slide, "plants eat light and breathe out air for us").reading, false);
});

test("local rubric rewards structure, punishes rambling slide", () => {
  const good = P.scorePresentationLocally({
    transcript: "Imagine losing your hostel deposit. The problem is messy records. First, our app tracks every payment. For example, one hostel saved hours weekly. In short, try it this week and start today.",
    slides: [{ text: "Problem", notes: "messy records", seconds: 40, spoken: "imagine losing deposit messy records problem" }],
    targetSeconds: 180, durationSeconds: 170
  });
  assert.ok(good.scores.hook >= 6);
  assert.ok(good.scores.takeaway >= 6);
  const bad = P.scorePresentationLocally({
    transcript: "um uh like stuff and things you know basically whatever",
    slides: [{ text: "x", notes: "", seconds: 400, spoken: "um uh" }],
    targetSeconds: 180, durationSeconds: 400
  });
  assert.ok(bad.scores.timing < good.scores.timing);
});

test("boss damage strong vs weak", () => {
  const strong = P.bossDamage("Because we tested it with forty students and measured the result specifically, the data shows errors dropped, for example in our second trial we found the same pattern again clearly.", "professor");
  const weak = P.bossDamage("um like maybe i guess sort of", "professor");
  assert.ok(strong.damage > weak.damage);
  assert.equal(strong.strong, true);
  assert.ok(weak.counter > 0);
});

test("fallback boss questions from slides, external is edgier", () => {
  const qs = P.fallbackBossQuestions([{ text: "Solar costs fell 40 percent\nDetails" }], "solar", "external");
  assert.equal(qs.length, 5);
  assert.match(qs[0].question, /Solar costs/);
  assert.equal(qs[0].source, "local");
});

test("pace state ahead behind on", () => {
  assert.equal(P.paceState(200, 300, 0, 5).state, "behind");
  assert.equal(P.paceState(10, 300, 3, 5).state, "ahead");
  assert.equal(P.paceState(120, 300, 1, 5).state, "on");
  // Regression: never "Ahead" seconds into the first slide.
  assert.equal(P.paceState(2, 300, 0, 5).state, "on");
  assert.equal(P.paceState(50, 300, 0, 5).state, "on");
  assert.equal(P.paceState(70, 300, 2, 5).state, "ahead");
  assert.equal(P.paceState(100, 300, 2, 5).state, "on");
});

test("pptx xml text extraction", () => {
  const xml = "<a:p><a:r><a:t>Hello</a:t></a:r><a:r><a:t> world</a:t></a:r></a:p><a:p><a:t>Second &amp; line</a:t></a:p>";
  assert.equal(P.xmlText(xml), "Hello world\nSecond & line");
});

test("character roster six archetypes, equal fair stats", () => {
  assert.equal(P.CHARACTERS.length, 6);
  assert.deepEqual(P.CHARACTERS.map((c) => c.id),
    ["cap-crusader", "spin-rider", "nail-gunner", "quiet-killer", "string-fighter", "vampire-lord"]);
  assert.ok(!P.getCharacter("vampire-lord").locked, "vampire lord unlocked");
  P.CHARACTERS.forEach((c) => {
    const rows = P.characterSprite(c.id);
    assert.equal(rows.length, 22);
    rows.forEach((r) => assert.equal(r.length, 16));
  });
  const answer = "because we tested with forty students and measured the result specifically for example data shows it clearly again and in our second trial we found the same measured pattern with real numbers from the hostel records";
  const crit = P.bossDamage(answer, "professor", "spin-rider", () => 0.1);
  const noCrit = P.bossDamage(answer, "professor", "spin-rider", () => 0.99);
  assert.equal(crit.crit, true);
  assert.ok(crit.damage > noCrit.damage);
  // Fair: identical stats, ability flavour only, no advantage.
  P.CHARACTERS.forEach((c) => {
    assert.deepEqual(
      { hp: c.hp, damage: c.damage, crit: c.crit, composure: c.composure, defense: c.defense, heal: c.heal || 0 },
      { hp: 100, damage: 1, crit: 0.15, composure: 0, defense: 0, heal: 0 }, c.id);
  });
  const weak = "um like maybe";
  const outcomes = P.CHARACTERS.map((c) => P.bossDamage(answer, "professor", c.id, () => 0.99));
  outcomes.forEach((o) => assert.deepEqual(o, outcomes[0]));
  const counters = P.CHARACTERS.map((c) => P.bossDamage(weak, "professor", c.id, () => 0.99).counter);
  counters.forEach((n) => assert.equal(n, counters[0]));
});

test("bossStrikeOutcome: no hidden character bonuses in any round/coverage context", () => {
  const fs = require("node:fs");
  const strong = "because we tested with forty students and measured the result specifically for example data shows it clearly again and in our second trial we found the same measured pattern";
  const weak = "um like maybe i guess";
  for (const answer of [strong, weak, ""]) {
    const outcomes = P.CHARACTERS.map((c) => P.bossStrikeOutcome(answer, "professor", c.id, () => 0.99));
    outcomes.forEach((o) => assert.deepEqual(o, outcomes[0]));
    const crits = P.CHARACTERS.map((c) => P.bossStrikeOutcome(answer, "external", c.id, () => 0));
    crits.forEach((o) => assert.deepEqual(o, crits[0]));
  }
  // The strike path in app.js must not reintroduce per-character
  // multipliers (Quiet Killer round-1 x1.3 / String Fighter coverage
  // x1.15 were the audit findings).
  const app = fs.readFileSync(require("node:path").join(__dirname, "..", "app.js"), "utf8");
  const strike = app.slice(app.indexOf("function bossStrike"), app.indexOf("function renderStoryResult"));
  assert.match(strike, /bossStrikeOutcome/);
  assert.doesNotMatch(strike, /quiet-killer|string-fighter|1\.3|1\.15|coverage/);
});

test("boss typed fallback: manual button, no-speech timeout, error/end reveal", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.match(html, /id="bossTypeBtn"[^>]*>Type instead</);
  assert.match(app, /fight\.typedTimerId = setTimeout/);
  assert.match(app, /rec\.onerror = \(\) => revealBossTyped/);
  assert.match(app, /rec\.onend = \(\) => \{[^}]*revealBossTyped/s);
  assert.match(app, /#bossTypeBtn"\)\?\.addEventListener\("click"/);
});

test("coverage is per-slide and excludes never-presented slides", () => {
  const r = P.scorePresentationLocally({
    transcript: "cost savings for hostel students are huge. imagine the problem first. in short try it today and start now please.",
    slides: [
      { text: "Costs", notes: "mention cost savings for hostel students", seconds: 40, spoken: "cost savings for hostel students are huge" },
      { text: "Story", notes: "tell the train story", seconds: 30, spoken: "cost savings for hostel students again" },
      { text: "Close", notes: "ask them to join today", seconds: 0, spoken: "" }
    ],
    targetSeconds: 180, durationSeconds: 90
  });
  assert.equal(r.coverage.items[0].covered, true);
  // Words spoken on another slide do not cover this slide's note.
  assert.equal(r.coverage.items[1].covered, false);
  assert.equal(r.coverage.items[2].presented, false);
  assert.equal(r.coverage.total, 2);
  assert.equal(r.coverage.notPresented, 1);
  assert.equal(r.coverage.percent, 50);
});

test("assistant boss has a distinct sprite asset, credits copy is honest", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const assistant = P.getBossLevel("assistant");
  assert.notEqual(assistant.sprite, P.getBossLevel("professor").sprite);
  assert.ok(fs.existsSync(path.join(__dirname, "..", assistant.sprite)), assistant.sprite);
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  assert.doesNotMatch(html, /original pixel-art splashes/);
  assert.match(html, /Liberated Pixel Cup \(LPC\)/);
});

test("deck title is a title, not the whole first PDF slide", () => {
  const pdfText = "Hostel Mess Feedback System Students freeze when asked to defend their project viva questions and the second bullet point explains layout checking and wrapping behaviour in great detail for everyone";
  const title = P.deckTitle([{ text: pdfText }], "mess-feedback.pdf");
  assert.ok(title.length <= 75, title);
  assert.ok(!title.includes("wrapping behaviour"), title);
  assert.equal(P.deckTitle([{ text: "Slide 1: The Problem\nStudents freeze." }], "x.pdf"), "The Problem");
  assert.equal(P.deckTitle([{ text: "" }], "my-deck_final.pptx"), "my deck final");
  const qs = P.fallbackBossQuestions([{ text: pdfText }], "mess", "professor");
  assert.ok(qs[0].question.length < 140, qs[0].question);
});
