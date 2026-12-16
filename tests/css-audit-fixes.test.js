const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const comic = fs.readFileSync(path.join(root, "comic-theme.css"), "utf8");
const coach = fs.readFileSync(path.join(root, "coach/coach.css"), "utf8");

function stripComments(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/"[^"]*"/g, '""');
}

test("stylesheets have balanced braces", () => {
  for (const [name, css] of [["styles.css", styles], ["comic-theme.css", comic], ["coach.css", coach]]) {
    const clean = stripComments(css);
    assert.equal(clean.split("{").length, clean.split("}").length, name);
  }
});

test("drill-footer rule closes before share/offline/install CSS (P0-9)", () => {
  const footer = styles.indexOf(".drill-footer {");
  const share = styles.indexOf("body.share-view #topbar");
  assert.ok(footer > -1 && share > footer);
  assert.match(styles.slice(footer, share), /color: var\(--muted\);\s*}/);
});

test("presentation stage respects hidden (P0-1)", () => {
  assert.match(comic, /\.pres-stage\[hidden\] \{ display:none !important; \}/);
});

test("twist card is excluded from speaking-screen relative rule (P0-2)", () => {
  assert.match(styles, /\.speaking-screen\.active > :not\(\.recording-corners\):not\(\.story-twist-card\)/);
});

test("boss end overlay sits above the arena (P0-4)", () => {
  assert.match(comic, /\.boss-end \{[^}]*z-index:20;/);
});

test("light presentation surfaces pin dark text for dark mode (P0-11)", () => {
  for (const selector of [".pres-hero", ".pres-path, .pres-topic", ".pres-notes", ".pres-live-notes", ".pres-slide-report article"]) {
    const rule = comic.slice(comic.indexOf(selector));
    assert.match(rule.slice(0, 300), /color:\s*#111/, selector);
  }
});

test("dark result title and profile/goal text are readable (P0-11)", () => {
  assert.match(comic, /html\[data-theme="dark"\] \.report \.report-header h1 \{ color: #f7f3e9; \}/);
  assert.match(comic, /html\[data-theme="dark"\] \.goal-card \{ background: #141b2b;/);
  assert.match(comic, /\.streak-nudge \{ background: #ffe600; color: #141b2b; \}/);
  assert.match(coach, /html\[data-theme="dark"\] \.doodle-collection-label \{ color: #f7f3e9; \}/);
  assert.match(styles, /html\[data-side="interview"\]\[data-theme="dark"\] \.built-resume-title/);
});

test("guest entry is a 48px button and headings clear the topbar", () => {
  assert.match(styles, /\.auth-guest-link \{\s*align-self: center;\s*min-height: 48px;/);
  assert.match(styles, /scroll-margin-top: 132px/);
  assert.match(styles, /\.theme-toggle \{ width: 44px; min-width: 44px; min-height: 44px; \}/);
});
