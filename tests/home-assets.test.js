const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const handleRequest = require("../server.js");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const vercel = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));

function getStaticAsset(asset) {
  return new Promise((resolve) => {
    let status = 0;
    let headers = {};
    handleRequest(
      { method: "GET", url: `/${asset}`, headers: {} },
      {
        writeHead(code, values) { status = code; headers = values; },
        end(body) { resolve({ status, headers, body: Buffer.from(body || "") }); }
      }
    );
  });
}

test("Home artwork is served locally and included in Vercel builds", async () => {
  const assets = [...new Set([...html.matchAll(/\.\/(assets\/home\/[^"']+\.png)/g)].map((match) => match[1]))];
  const deployed = new Set(vercel.builds.filter((build) => build.use === "@vercel/static").map((build) => build.src));
  assert.equal(assets.length, 3, "Home should reference three generated illustrations");

  for (const asset of assets) {
    assert.ok(deployed.has(asset), `${asset} must be deployed by Vercel`);
    const result = await getStaticAsset(asset);
    assert.equal(result.status, 200, `${asset} must be served locally`);
    assert.equal(result.headers["content-type"], "image/png");
    assert.deepEqual(result.body.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  }
});
