import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const expected = {
  "/": ["c01", "c03", "c04"],
  "/notre-entreprise": ["c02", "c03", "c04"],
  "/societe-de-nettoyage-bouskoura": ["c01", "c02"],
  "/societe-de-nettoyage-dar-bouazza": ["c02", "c03"],
  "/nettoyage-fin-de-chantier-casablanca": ["c01"],
  "/nettoyage-fin-de-chantier-bouskoura": ["c02"],
  "/nettoyage-fin-de-chantier-dar-bouazza": ["c02", "c03"],
  "/nettoyage-vitres-bureaux-casablanca": ["c01"],
  "/nettoyage-vitres-dar-bouazza": ["c03"],
  "/nettoyage-panneaux-solaires-casablanca": ["c04"],
};

test("Historical case studies appear only in their intended context", async () => {
  for (const [path, ids] of Object.entries(expected)) {
    const file = path === "/" ? "/index" : path;
    const html = await readFile(new URL("../.next/server/app" + file + ".html", import.meta.url), "utf8");
    assert.deepEqual([...html.matchAll(/id="vitrix-(c0[1-4])"/g)].map(match => match[1]), ids, path);
    assert.match(html, /Montant historique/);
    assert.doesNotMatch(html, /href="[^"]+\.pdf"/i);
    const block = html.match(/<section[^>]*id="exemples-vitrix"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(block, path);
    assert.match(block, /Votre devis dépend/);
    if (path.includes("bouskoura")) {
      assert.match(block, /Exemple[s]? (dans la région de Casablanca|régional à Dar Bouazza)/);
      assert.match(block, /Dar Bouazza/);
    }
    if (ids.includes("c04")) {
      const solar = block.match(/<article[^>]*id="vitrix-c04"[^>]*>([\s\S]*?)<\/article>/)?.[1];
      assert.match(solar, /792 DH/);
      assert.doesNotMatch(solar.replace(/<[^>]+>/g, ""), /Casablanca|Bouskoura|Dar Bouazza|Tamaris|eau pure|rendement/i);
    }
  }
});
