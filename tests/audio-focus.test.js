const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("UI sounds use ambient audio session so they mix with other apps", () => {
  assert.match(app, /navigator\.audioSession\.type = type/);
  assert.match(app, /setAudioSessionType\("ambient"\)/);
});

test("button click is Web Audio, never a media element", () => {
  assert.doesNotMatch(app, /buttonClickPlayers|prepareButtonClickPlayers/);
  assert.match(app, /createBufferSource\(\)/);
  assert.match(app, /decodeAudioData/);
  assert.doesNotMatch(html, /preload[^>]*digital-click/);
});

test("sfx context suspends when idle and clears media session", () => {
  assert.match(app, /scheduleSfxIdleSuspend/);
  assert.match(app, /sfxAudioCtx\.suspend\(\)/);
  assert.match(app, /session\.metadata = null/);
  assert.match(app, /session\.playbackState = "none"/);
});

test("background music is off by default and not preloaded", () => {
  assert.match(app, /MUSIC_ENABLED_KEY\) === "true"/);
  assert.doesNotMatch(app, /MUSIC_ENABLED_KEY\) !== "false"/);
  assert.match(app, /audio\.preload = "none"/);
  assert.match(html, /id="backgroundMusicToggle"[^>]*aria-pressed="false"/);
});

test("background music hard-pauses when the page is hidden", () => {
  assert.match(app, /visibilitychange/);
  assert.match(app, /pagehide/);
  assert.match(app, /hardPauseForBackground/);
  assert.doesNotMatch(app, /Keep the track running silently/);
});
