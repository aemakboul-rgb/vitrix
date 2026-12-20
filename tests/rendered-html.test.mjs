import { checkEvidencePdf } from "./check-evidence-pdf.mjs";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const origin = "https://www.vitres.online";
const priorityPaths = [
  "/",
  "/nettoyage-vitres-casablanca",
  "/nettoyage-panneaux-solaires-casablanca",
  "/femme-de-menage-casablanca",
  "/conseils-nettoyage-casablanca",
];

const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc));
const paths = new Set(urls.map((url) => url.pathname));

async function renderedPage(path) {
  if (process.env.VITRIX_TEST_PRODUCTION === '1') {
    const response = await fetch(new URL(path, origin), { redirect: 'manual' });
    assert.equal(response.status, 200, path);
    return response.text();
  }
  const artifact = "../.next/server/app" + (path === "/" ? "/index" : path) + ".html";
  return readFile(new URL(artifact, import.meta.url), "utf8");
}

test("sitemap pages have unique titles, one H1 and indexable self-canonical HTML", async () => {
  assert.equal(paths.size, urls.length, "Duplicate sitemap entries");
  for (const path of priorityPaths) assert.ok(paths.has(path), "Missing from sitemap: " + path);

  const titles = new Set();
  for (const url of urls) {
    assert.equal(url.origin, origin);
    const html = await renderedPage(url.pathname);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical, "Missing canonical: " + url.pathname);
    assert.equal(new URL(canonical).href, url.href);
    assert.doesNotMatch(html, /<meta[^>]+name="(?:robots|googlebot)"[^>]+content="[^"]*\bnoindex\b/i);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title, "Missing title: " + url.pathname);
    assert.ok(!titles.has(title), "Duplicate title: " + title);
    titles.add(title);
    assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, url.pathname);
  }
});

test("priority pages expose service links, contact paths and forms in initial HTML", async () => {
  for (const path of priorityPaths) {
    const html = await renderedPage(path);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
      const target = new URL(href, origin);
      assert.equal(target.origin, origin, href);
      if (await checkEvidencePdf(target.pathname, origin)) continue;
      if (target.pathname.endsWith(".webp")) {
        if (process.env.VITRIX_TEST_PRODUCTION === "1") {
          const image = await fetch(target, { method: "HEAD", redirect: "manual" });
          assert.equal(image.status, 200, href);
          assert.equal(image.headers.get("content-type")?.split(";")[0], "image/webp", href);
        } else {
          const image = await readFile(new URL("../public" + target.pathname, import.meta.url));
          assert.equal(image.toString("ascii", 0, 4), "RIFF", href);
          assert.equal(image.toString("ascii", 8, 12), "WEBP", href);
        }
      } else {
        assert.ok(paths.has(target.pathname), "Unknown link on " + path + ": " + href);
      }
    }
    assert.match(html, /href="https:\/\/wa\.me\/212705540864\b/, path);
    if (path !== "/conseils-nettoyage-casablanca") assert.match(html, /href="tel:\+212705540864"/, path);
  }

  const home = await renderedPage("/");
  assert.match(home, /<title>Société de nettoyage à Casablanca \| VITRIX<\/title>/);
  assert.match(home, /Entreprise de nettoyage professionnel[\s\S]*à Casablanca/);
  assert.match(home, /href="\/nettoyage-vitres-casablanca"[^>]*>Nettoyage de vitres à Casablanca/);
  assert.match(home, /<form\b[\s\S]*id="quote_form_submit"/);
  assert.match(home, /<select\b[^>]*name="city"[\s\S]*Mohammédia[\s\S]*Aïn Harrouda/i);
  assert.match(home, /https:\/\/maps\.app\.goo\.gl\/xduL87J6SuBMxeX58/);
  assert.match(home, /GTM-TSSNX4JW/);
  for (const image of ["nettoyage-vitres.webp","nettoyage-panneaux-solaires.webp","nettoyage-fin-chantier.webp","grand-menage.webp","nettoyage-canapes-tapis-moquettes.webp","nettoyage-entretien-villas.webp","femmes-de-menage.webp","entretien-bureaux-locaux-professionnels.webp","nettoyage-facades-alucobond.webp","nettoyage-vitrines-enseignes-commerciales.webp"]) {
    const tag = [...home.matchAll(/<img\b[^>]*>/g)].map(([img]) => img).find((img) =>
      img.includes("url=%2Fservices%2F" + image) && img.includes('loading="lazy"'),
    );
    assert.ok(tag?.match(/\bsrcset="[^"]+"/i) && tag.includes('sizes="'), "Responsive card missing: " + image);
  }

  const menage = await renderedPage("/femme-de-menage-casablanca");
  assert.match(menage, /<form\b[^>]*method="post"[\s\S]*<select\b[^>]*name="ville"/i);
});
