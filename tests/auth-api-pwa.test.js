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
