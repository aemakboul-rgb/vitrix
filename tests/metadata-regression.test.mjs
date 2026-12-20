import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const rows = JSON.parse(await readFile(new URL("./metadata-reference.json", import.meta.url), "utf8"));
const allowedChanges = new Set(["/", "/notre-entreprise", "/societe-de-nettoyage-bouskoura", "/societe-de-nettoyage-dar-bouazza"]);

function decode(value) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", "#x27": "'", "#39": "'" };
  return value.replace(/&(amp|lt|gt|quot|apos|#x27|#39);/g, (_, key) => entities[key]);
}

test("Rendered metadata is unchanged on the 18 protected SEO pages and two Ads pages", async () => {
  assert.equal(rows.length, 24);
  for (const { p, title, desc, canonical } of rows) {
    const path = p === "/" ? "/index" : p;
    const html = await readFile(new URL("../.next/server/app" + path + ".html", import.meta.url), "utf8");
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).href, canonical, p);
    if (p.startsWith("/ads/")) assert.match(html, /name="robots" content="noindex, follow"/, p);
    if (allowedChanges.has(p)) continue;
    assert.equal(decode(html.match(/<title>(.*?)<\/title>/)[1]), title, p);
    assert.equal(decode(html.match(/name="description" content="([^"]+)"/)[1]), desc, p);
  }
});

