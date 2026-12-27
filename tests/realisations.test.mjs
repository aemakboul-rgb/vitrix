import { checkEvidencePdf } from "./check-evidence-pdf.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function rendered(file) {
  if (process.env.VITRIX_TEST_PRODUCTION !== "1") {
    return readFile(new URL("../.next/server/app" + file + ".html", import.meta.url), "utf8");
  }
  const response = await fetch(new URL(file === "/index" ? "/" : file, "https://www.vitres.online"), {redirect:"manual"});
  assert.equal(response.status, 200, file);
  return response.text();
}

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
    const html = await rendered(file);
    assert.deepEqual([...html.matchAll(/id="vitrix-(c0[1-4])"/g)].map(match => match[1]), ids, path);
    assert.match(html, /Montant historique/);
    const pdfs = [...html.matchAll(/href="(\/preuves-vitrix\/[^"]+\.pdf)"/g)].map(([, url]) => url);
    assert.equal(pdfs.length, ids.filter(id => id !== "c04").length, path);
    for (const pdf of pdfs) assert(await checkEvidencePdf(pdf, "https://www.vitres.online"), pdf);
    const block = html.match(/<section[^>]*id="exemples-vitrix"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(block, path);
    assert.match(block, /Votre devis dépend/);
    if (pdfs.length) assert.match(block, /ni des factures, ni des engagements tarifaires/);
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

test("Evidence clips have a deferred accessible trigger and no initial video player", async () => {
  for (const path of ["/index", "/societe-de-nettoyage-dar-bouazza"]) {
    const html = await rendered(path);
    assert.match(html, /<button[^>]+aria-label="Afficher la vidéo/);
    assert.doesNotMatch(html, /<video\b/);
  }
});
