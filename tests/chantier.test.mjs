import { checkEvidencePdf } from "./check-evidence-pdf.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";

const root = "https://www.vitres.online";
const prefix = "/nettoyage-fin-de-chantier";
const paths = ["", "-casablanca", "-bouskoura", "-dar-bouazza"].map(slug => prefix + slug);
const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const links = new Set(Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), m => new URL(m[1]).pathname));
const live = process.env.VITRIX_TEST_PRODUCTION === "1";

async function page(path) {
  if (!live) return readFile(new URL("../.next/server/app" + path + ".html", import.meta.url), "utf8");
  const r = await fetch(root + path, { redirect: "manual" });
  assert.equal(r.status, 200, path);
  return r.text();
}

test("Chantier : quatre routes indexables, médias, formulaire et maillage", async () => {
  const descriptions = new Set();
  const headings = new Set();
  const checked = new Set();
  const questions = new Set();
  assert.equal(links.size, 25); // 22 pages historiques et 3 services en hauteur
  for (const path of paths) {
    assert(links.has(path));
    const html = await page(path);
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
    assert(main);
    assert.equal(html.match(/<footer\b/g)?.length, 1);
    assert(html.includes('rel="canonical" href="' + root + path + '"'));
    assert(html.includes('property="og:url" content="' + root + path + '"'));
    assert.match(html, /name="robots" content="index, follow"/);
    const h1 = main.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
    const description = html.match(/name="description" content="([^"]+)"/)?.[1];
    assert(h1 && description);
    descriptions.add(description);
    headings.add(h1);
    const graph = Array.from(main.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs), m => JSON.parse(m[1])["@graph"]).flat();
    const service = graph.find(item => item["@type"] === "Service");
    assert.equal(service.url, root + path);
    assert.equal(service.provider["@id"], root + "/#organization");
    assert(xml.split("<loc>" + root + path + "</loc>")[1].split("</url>")[0].includes(service.image));
    const crumbs = graph.find(item => item["@type"] === "BreadcrumbList").itemListElement;
    assert.equal(crumbs.at(-1).item, service.url);
    assert.equal(crumbs.length, path === prefix ? 2 : 3);
    assert.equal(main.match(/<video\b/g)?.length, 2);
    assert.equal(main.match(/preload="none"/g)?.length, 2);
    assert.doesNotMatch(main, /<video[^>]*autoplay|\/archives\/|retouche\.webp/i);
    assert.match(main, /Montage illustratif/);
    assert.match(main, /Visite technique VITRIX avant devis/);
    assert.match(main, /Pourquoi choisir VITRIX/);
    const faq = main.match(/<section[^>]*id="questions"[^>]*>([\s\S]*?)<\/section>/)?.[1];
    assert(faq, path);
    const items = [...faq.matchAll(/<summary>([^<]+)<\/summary>/g)];
    assert(items.length >= 7 && items.length <= 8, path);
    for (const [, question] of items) {
      assert(!questions.has(question), question);
      questions.add(question);
    }
    const hero = main.match(/<section[^>]*id="presentation"[^>]*>[\s\S]*?<img\b[^>]*>/)?.[0];
    assert(hero && /fetchPriority="high"/i.test(hero) && /loading="eager"/.test(hero), path);
    assert.match(main, /<form\b/);
    assert.match(main, /href="https:\/\/wa\.me\/212705540864\?text=/);
    assert.match(main, /href="tel:\+212705540864"/);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="(\/[^"]*)"/g)) {
      const url = new URL(href, root);
      assert.equal(url.origin, root);
      if (await checkEvidencePdf(url.pathname, root)) continue;
      if (!url.pathname.endsWith(".webp")) assert(links.has(url.pathname), href);
    }
    for (const other of paths) if (other !== path) assert(main.includes('href="' + other + '"'));
    const media = Array.from(decodeURIComponent(main.replace(/%(?![a-f0-9]{2})/ig, "%25")).matchAll(/\/fin-de-chantier\/[a-z0-9-]+\.(?:webp|mp4)/g), m => m[0]);
    assert(media.includes(new URL(service.image).pathname));
    for (const src of new Set(media)) {
      if (checked.has(src)) continue;
      checked.add(src);
      const expected = await stat(new URL("../public" + src, import.meta.url));
      assert(expected.size > 0);
      if (live) {
        const r = await fetch(root + src, { method: "HEAD", redirect: "manual" });
        assert.equal(r.status, 200, src);
        assert.equal(r.headers.get("content-type")?.split(";")[0], src.endsWith(".mp4") ? "video/mp4" : "image/webp");
      }
    }
  }
  assert.equal(checked.size, 14);
  assert.equal(headings.size, 4);
  assert.equal(descriptions.size, 4);
});

test("La destination Ads reste distincte du sitemap", async () => {
  const path = "/ads/fin-de-chantier";
  assert(!links.has(path));
  assert.match(await page(path), /name="robots" content="noindex, follow"/);
});
