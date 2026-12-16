const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

test("vercel routes every API endpoint server.js implements", () => {
  const vercel = JSON.parse(read("vercel.json"));
  const routed = vercel.routes.map((r) => r.src);
  for (const ep of ["transcribe", "analyze", "boss-questions", "status", "interview/start", "interview/continue", "interview/probe"]) {
    assert.ok(routed.includes(`^/api/${ep}$`), `missing vercel route /api/${ep}`);
  }
});

test("restored signed-in session enters; firebase failure keeps guests in", () => {
  const app = read("app.js");
  assert.match(app, /if \(user\) \{\s*\/\/ Explicit login AND a restored/);
  assert.match(app, /else if \(user && document\.body\.classList\.contains\("auth-gate"\)\)/);
  const handler = app.slice(app.indexOf("speakup:firebase-load-error"));
  assert.match(handler.slice(0, 700), /if \(guestAccessGranted\)/);
  assert.doesNotMatch(app, /local Firebase config/);
});
test("share link grants guest access only on explicit click; guest button above email form", () => {
  const app = read("app.js"); const html = read("index.html");
  const click = app.slice(app.indexOf("el.openSpeakUp"));
  assert.match(click.slice(0, 400), /guestAccessGranted = true;\s*setGuestAccess\(true\);/);
  assert.ok(html.indexOf('id="authGuestEntry"') < html.indexOf('id="authForm"'));
  assert.match(html, /id="authLoading"/);
});
