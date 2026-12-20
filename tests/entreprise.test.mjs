import { checkEvidencePdf } from "./check-evidence-pdf.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const origin = "https://www.vitres.online";
const routes = ["/notre-entreprise", "/societe-de-nettoyage-bouskoura", "/societe-de-nettoyage-dar-bouazza"];
const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const sitemap = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname));

async function rendered(path) {
  if (process.env.VITRIX_TEST_PRODUCTION === "1") {
    const response = await fetch(origin + path, { redirect: "manual" });
    assert.equal(response.status, 200, path);
    return response.text();
  }
  return readFile(new URL("../.next/server/app" + path + ".html", import.meta.url), "utf8");
}

test("Company pages expose distinct FAQs, service links, verified media and contact actions", async () => {
  const questions = new Set();
  for (const path of routes) {
    const html = await rendered(path);
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
    assert(main, path);
    assert.match(main, /id="realisations"/);
    assert.match(main, /href="\/nettoyage-vitres-casablanca#realisations"/);
    assert.match(main, /href="https:\/\/maps\.app\.goo\.gl\//);
    assert.match(main, /href="tel:\+212705540864"/);
    assert.match(main, /href="https:\/\/wa\.me\/212705540864\?text=/);
    assert.match(main, /<form\b[\s\S]*name="Prestation"/);
    const faq = [...main.matchAll(/<summary>([^<]+)<\/summary>/g)].filter(([, q]) => q !== "Menu");
    assert.equal(faq.length, 8, path);
    for (const [, question] of faq) {
      assert(!questions.has(question), question);
      questions.add(question);
    }
    for (const [, href] of main.matchAll(/<a\b[^>]*href="(\/[^"]*)"/g)) {
      const pathname = new URL(href, origin).pathname;
      if (!await checkEvidencePdf(pathname, origin)) assert(sitemap.has(pathname), href);
    }
    const graph = [...main.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap(([, data]) => JSON.parse(data)["@graph"]);
    assert.equal(graph[0].url, origin + path);
    const organization = path === routes[0] ? graph[0].mainEntity : graph[0].provider;
    assert.equal(organization["@id"], origin + "/#organization");
    assert.equal(graph[1].itemListElement.at(-1).item, origin + path);
  }
  const gallery = await rendered("/nettoyage-vitres-casablanca");
  assert.match(gallery, /id="realisations"/);
});

