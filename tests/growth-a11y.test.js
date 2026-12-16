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
