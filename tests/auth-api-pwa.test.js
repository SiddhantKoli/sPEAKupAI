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
  const handler = app.slice(app.indexOf('addEventListener("speakup:firebase-load-error"'));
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

test("API rate limit, 405s, JSON errors and user-facing copy", () => {
  const server = read("server.js");
  assert.match(server, /RATE_LIMIT_MAX/);
  assert.match(server, /429/);
  assert.match(server, /API_METHODS/);
  assert.match(server, /throw httpError\(400, "Request data is invalid\."\)/);
  assert.doesNotMatch(server, /JSON\.parse\(bodyBuffer/);
  assert.doesNotMatch(server, /Add GEMINI_API_KEY|to \.env, then/);
});

test("payload: firebase/coach lazy, scripts deferred, one logo, music preload none", () => {
  const html = read("index.html"); const app = read("app.js");
  assert.doesNotMatch(html, /firebase-auth\.bundle\.js|coach\/coach\.bundle\.js/);
  assert.match(html, /app\.js\?v=[^"]*" defer/);
  assert.equal((html.match(/data-theme-logo/g) || []).length, 4);
  assert.doesNotMatch(html, /rel="icon"[^>]*speakup-logo/);
  assert.match(app, /function ensureFirebase\(\)/);
  assert.match(app, /function ensureCoach\(\)/);
  // audio-focus fix verified: no src/preload until enabled on an allowed
  // browsing page (growth stream widened music beyond setup; flow/auth silent)
  assert.match(app, /audio\.preload = "none"/);
  assert.match(app, /MUSIC_PAGES\.has\(activePage\)/);
  assert.match(app, /musicAllowedHere\(\) && enabled/);
  assert.doesNotMatch(read("vercel.json"), /"logo\.png"/);
});

test("CSP present, no inline head script, pdf.js self-hosted", () => {
  const html = read("index.html"); const app = read("app.js");
  assert.doesNotMatch(html.split("</head>")[0], /<script>(?![^>]*src)/);
  assert.match(html, /theme-init\.js/);
  const vercel = JSON.parse(read("vercel.json"));
  const csp = vercel.routes[0].headers["Content-Security-Policy"];
  assert.match(csp, /default-src 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.doesNotMatch(app, /cdnjs/);
  assert.match(app, /import\("\.\/vendor\/pdf\.min\.mjs"\)/);
  assert.ok(fs.existsSync(path.join(root, "vendor/pdf.worker.min.mjs")));
});

test("SW precaches versioned shell, ignoreSearch, update prompt, fresh stamp", () => {
  const sw = read("sw.js"); const html = read("index.html");
  for (const url of html.matchAll(/(?:src|href)="\.\/([^"]+\?v=[^"]+)"/g)) {
    if (/firebase|coach\.bundle/.test(url[1])) continue;
    assert.ok(sw.includes(`"/${url[1]}"`), `precache missing ${url[1]}`);
  }
  assert.match(sw, /ignoreSearch: true/);
  assert.doesNotMatch(sw, /firebase-auth\.bundle/);
  assert.match(sw, /SKIP_WAITING/);
  assert.match(read("app.js"), /swUpdate/);
  assert.doesNotMatch(html + read("version.json"), /375da5e/);
});

test("CSV formula injection neutralized; story/pres scores exported", () => {
  const app = read("app.js");
  assert.match(app, /Formula injection/);
  assert.match(app, /HISTORY_EXPORT_SCORE_KEYS = \[\.\.\.KNOWN_SCORE_KEYS\]/);
  assert.match(app, /KNOWN_SCORE_KEYS = \[[^\]]*"hook"[^\]]*"slideFlow"/);
});

test("PNG export is real; print button labelled honestly", () => {
  assert.match(read("app.js"), /function downloadReportPng/);
  assert.match(read("app.js"), /toBlob/);
  assert.match(read("index.html"), /Print \/ PDF report/);
  assert.match(read("index.html"), /id="exportPng"/);
});

test("manifest, favicon, robots, cache headers", () => {
  const manifest = JSON.parse(read("manifest.json"));
  assert.equal(manifest.id, "/");
  assert.ok(manifest.icons.some((i) => i.purpose === "maskable" && i.src.includes("maskable")));
  assert.equal(manifest.orientation, undefined);
  for (const f of ["favicon.ico", "robots.txt", "sitemap.xml", "icons/icon-maskable-512.png"]) {
    assert.ok(fs.existsSync(path.join(root, f)), f);
  }
  const vercel = read("vercel.json");
  assert.match(vercel, /Cache-Control/);
  assert.match(vercel, /stale-while-revalidate/);
  assert.match(read("server.js"), /stale-while-revalidate/);
});

test("SW first install does not reload; returning guest enters immediately", () => {
  const app = read("app.js");
  assert.match(app, /hadController/);
  assert.match(app, /else setTimeout\(\(\) => \{ if \(!initialEntryResolved\) enterWebsite\("home"\); \}, 0\)/);
});
