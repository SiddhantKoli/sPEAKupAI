const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");

function section(start, end) {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from + start.length);
  assert.ok(from >= 0 && to > from, `Missing source section: ${start}`);
  return source.slice(from, to);
}

function harness(settings = {}) {
  let now = 100000;
  const saved = JSON.stringify({ enabled: true, intensity: "gentle", voice: false, quiet: false, ...settings });
  const chip = { hidden: true, dataset: {} };
  const text = { textContent: "" };
  const transcript = { value: "" };
  const state = { interview: null, drill: null, liveCoach: null, pauseSilenceSince: null, pauseSamples: [] };
  const context = {
    state,
    el: { liveCoach: chip, liveCoachText: text, liveCoachMute: { textContent: "Mute" } },
    window: { SpeechRecognition: class { start() {} } },
    localStorage: { getItem: () => saved, setItem: () => {} },
    document: { querySelectorAll: () => [] },
    Date: { now: () => now },
    performance: { now: () => now },
    setTimeout: () => 1,
    clearTimeout: () => {},
    LIVE_COACH_SETTINGS_KEY: "speakup-live-coach-v1",
    LIVE_COACH_MAX_LOGGED: 12,
    LIVE_COACH_WPM_WINDOW_MS: 15000,
    LIVE_COACH_PACE_MIN: 120,
    LIVE_COACH_PACE_MAX: 160,
    PAUSE_SILENCE_LEVEL: 5,
    PAUSE_MIN_SECONDS: 1,
    round1: (value) => Math.round(value * 10) / 10,
    wordRegex: /\b[\w']+\b/g,
    countFillerBreakdown: (value) => {
      const count = (value.match(/\bum\b/gi) || []).length;
      return count ? [{ filler: "um", count }] : [];
    },
    transcriptTarget: () => transcript,
    updateDrillLive: () => {}
  };
  vm.createContext(context);
  vm.runInContext(section("const LIVE_COACH_DEFAULTS =", "function renderDrillResult"), context);
  vm.runInContext(section("function startSpeechRecognition()", "function startTimer()"), context);
  vm.runInContext(section("function trackPauseSample(", "function stopWaveform()"), context);
  return { context, state, chip, text, advance: (ms) => { now += ms; } };
}

test("normal practice shows listening state and a live filler nudge", () => {
  const { context, state, chip, text, advance } = harness();
  context.showLiveCoach();
  assert.equal(chip.hidden, false);
  assert.match(text.textContent, /Listening for pace, fillers, and pauses/);
  context.startSpeechRecognition();
  advance(1000);
  state.recognition.onresult({ resultIndex: 0, results: [{ 0: { transcript: "um um um" }, isFinal: false }] });
  assert.match(text.textContent, /3 fillers detected/);
  assert.equal(chip.dataset.state, "nudge");
  const result = {};
  context.attachLiveCoachFeedback(result);
  assert.equal(result.liveCoach.nudges.length, 1);
  assert.equal(result.liveCoach.nudges[0].shown, true);
});

test("quiet mode logs a nudge without showing it", () => {
  const { context, state, text } = harness({ quiet: true });
  context.showLiveCoach();
  context.noteLiveCoachCandidate("pause", "Long pause — keep going", "Keep going");
  context.flushLiveCoachNudges();
  assert.match(text.textContent, /Listening quietly/);
  assert.equal(state.liveCoach.nudges[0].shown, false);
});

test("Mute keeps coaching visible and can be reversed", () => {
  const { context, state, chip, text } = harness();
  context.showLiveCoach();
  context.toggleLiveCoachMute();
  assert.equal(state.liveCoach.muted, true);
  assert.equal(chip.hidden, false);
  assert.match(text.textContent, /muted/);
  assert.equal(context.el.liveCoachMute.textContent, "Unmute");
  context.toggleLiveCoachMute();
  assert.equal(state.liveCoach.muted, false);
  assert.match(text.textContent, /Listening for pace/);
});

test("disabled coaching and drills leave the coach hidden", () => {
  const off = harness({ enabled: false });
  off.context.showLiveCoach();
  assert.equal(off.state.liveCoach, null);
  assert.equal(off.chip.hidden, true);

  const drill = harness();
  drill.state.drill = { id: "pace" };
  drill.context.showLiveCoach();
  assert.equal(drill.state.liveCoach, null);
  assert.equal(drill.chip.hidden, true);
});

test("pause coaching stays visible when live word recognition is unavailable", () => {
  const { context, state, chip, text, advance } = harness();
  context.showLiveCoach();
  context.window.SpeechRecognition = undefined;
  context.startSpeechRecognition();
  assert.match(text.textContent, /live words unavailable/);
  context.trackPauseSample(0);
  advance(3100);
  context.trackPauseSample(0);
  assert.equal(chip.dataset.state, "nudge");
  assert.match(text.textContent, /Long pause/);
  assert.equal(state.liveCoach.nudges[0].shown, true);
});

test("a recognition service error switches the visible coach to pause-only", () => {
  const { context, state, text } = harness();
  context.showLiveCoach();
  context.startSpeechRecognition();
  state.recognition.onerror({ error: "network" });
  assert.equal(state.liveCoach.transcriptSupported, false);
  assert.match(text.textContent, /live words unavailable/);
});
