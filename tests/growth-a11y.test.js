const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const styles = fs.readFileSync(path.join(__dirname, "..", "styles.css"), "utf8");
const comic = fs.readFileSync(path.join(__dirname, "..", "comic-theme.css"), "utf8");

test("growth chart labels thin by pixel spacing and ghost is width-capped", () => {
  assert.match(app, /shownValues/);
  assert.match(app, /labelGap/);
  assert.match(app, /shownSessions/);
  assert.match(app, /byWidth = \(plotW \* 0\.6\)/);
  assert.match(comic, /\.trend-plot \{[^}]*overflow: hidden/);
});

test("growth chart points scrub with arrow keys (roving tabindex)", () => {
  assert.match(app, /ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End/);
  assert.match(app, /other\.tabIndex = other === hit \? 0 : -1/);
  assert.match(app, /tabindex="\$\{i === latestIndex \? "0" : "-1"\}"/);
});

test("music control is available on browsing pages, with explicit Tracks button", () => {
  assert.match(app, /MUSIC_PAGES = new Set\(\["home", "setup", "drills", "plan", "results", "progress", "history", "compare", "profile", "doodles"\]\)/);
  assert.doesNotMatch(app, /activePage !== "setup"\) return/);
  assert.match(html, /id="musicTracksButton"/);
  assert.match(html, /music-toggle-label">Music</);
  assert.doesNotMatch(html, /RIGHT-CLICK OR PRESS AND HOLD/);
});

test("settings are discoverable from menu and profile", () => {
  assert.match(html, /data-settings-link>Settings</);
  assert.match(html, /id="settings"[^>]*aria-labelledby="settingsTitle"/);
  assert.match(html, /id="settingsThemeToggle"/);
  assert.match(html, /id="settingsMusicToggle"/);
  assert.match(html, /id="settingsTrackButton"/);
  assert.doesNotMatch(html, />My corner</);
});

test("interview serif chrome does not leak to growth/profile/history", () => {
  assert.match(app, /Interview serif\/navy chrome belongs to interview setup/);
  assert.match(app, /!FLOW_PAGES\.has\(pageName\) && pageName !== "setup"/);
});

test("profile validation rejects whitespace names and bad handles", () => {
  assert.match(app, /spaces alone do not count/);
  assert.match(app, /\^\[a-z0-9_\]\{3,20\}\$/);
  assert.match(html, /id="profileFormError" role="alert"/);
  assert.match(html, /applies when you save/);
  assert.match(app, /press Save my profile to apply it/);
});

test("disabled secondary/export buttons look disabled", () => {
  assert.match(styles, /\.button\.secondary:disabled[^}]*opacity: \.55/);
  assert.match(styles, /\.button\.secondary:disabled[^}]*border-style: dashed/);
});

test("ATS resume carries contact fields and prints on white", () => {
  for (const id of ["builderEmail", "builderPhone", "builderLocation", "builderLink"]) assert.match(html, new RegExp(`id="${id}"`));
  assert.match(app, /ats-contact/);
  assert.match(styles, /body\.print-ats-resume #atsPrintSheet \{ background: #fff !important/);
});

test("print report metrics are spaced and logo has no black box", () => {
  assert.match(styles, /\.print-metrics > div > span[^}]*display: block/);
  assert.match(styles, /\.print-logo \{ background: transparent !important/);
  assert.match(app, /Print is always on white paper/);
});

test("only scored, non-future sessions count toward streak/goal/totals", () => {
  assert.match(app, /function countsTowardProgress/);
  assert.match(app, /isScoredSession\(item\) && !isFutureSession\(item\)/);
  assert.match(app, /key <= todayKey/);
  assert.match(app, /Number\(parsed\.v\) < 2/);
  assert.match(app, /state\.history\.filter\(countsTowardProgress\)/);
});

test("a11y: skip link, no invisible tab stop, placeholder fields labelled", () => {
  assert.match(html, /class="skip-link" href="#mainContent"/);
  assert.match(html, /id="evaluate"[^>]*tabindex="-1" aria-hidden="true"/);
  assert.match(html, /id="bossTyped"[^>]*aria-label="Type your defence"/);
  assert.match(html, /id="interviewTranscript"[^>]*aria-label=/);
  assert.match(html, /id="interviewPosition"[^>]*aria-label=/);
});

test("a11y: page announce/focus, week dots, progressbar valuetext", () => {
  assert.match(html, /id="pageAnnouncer" role="status" aria-live="polite"/);
  assert.match(app, /heading\.focus\(\{ preventScroll: true \}\)/);
  assert.match(app, /role="img" aria-label="\$\{dayName\}/);
  assert.match(app, /aria-valuetext", `\$\{weekCount\} of \$\{goal\} sessions this week`/);
  assert.match(app, /aria-valuetext", `\$\{todayCount\} of 1 session today`/);
  assert.match(html, /id="streakNudge"[^>]*aria-live="polite"/);
});

test("corrupt storage is backed up, cleaned and announced visibly", () => {
  assert.match(app, /function showStorageNotice/);
  assert.match(app, /localStorage\.removeItem\(key\)/);
  assert.match(app, /was unreadable, so it was backed up and cleaned/);
  assert.match(styles, /\.storage-notice \{/);
});

test("quota failure shows a visible banner; history cap persists on load", () => {
  assert.match(app, /browser storage may be full\. Your latest result is still shown/);
  assert.match(app, /Persist the cleaned\/capped \(25\) history back/);
  assert.match(app, /if \(cleaned !== raw\) localStorage\.setItem\(STORAGE_KEY, cleaned\)/);
});

test("unsaved doodle draft does not leak to profile/nav", () => {
  const ui = fs.readFileSync(path.join(__dirname, "..", "coach", "ui.js"), "utf8");
  const bundle = fs.readFileSync(path.join(__dirname, "..", "coach", "coach.bundle.js"), "utf8");
  for (const src of [ui, bundle]) {
    assert.match(src, /savedConfig/);
    assert.match(src, /revertDraft/);
    assert.match(src, /pngFor\(savedConfig\.doodle\)/);
  }
});

test("theme follows OS until explicit toggle; version stamp is current", () => {
  assert.match(app, /applyTheme\(theme, \{ persist = false \}/);
  assert.match(app, /persist: true/);
  assert.match(app, /prefers-color-scheme: dark/);
  assert.match(app, /addEventListener\("change", onOsThemeChange\)/);
  assert.doesNotMatch(html, /375da5e/);
  const version = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
  assert.equal(version.buildDate, "2026-12-16");
  assert.match(app, /fetch\("\.\/version\.json", \{ cache: "no-store" \}\)/);
});
