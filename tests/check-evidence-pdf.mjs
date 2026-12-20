import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

export async function checkEvidencePdf(path, origin) {
  if (!/^\/preuves-vitrix\/exemple-reconstitue-(?:bureau-ain-sebaa|villa-dar-bouazza|vitrages-dar-bouazza)\.pdf$/.test(path)) return false;
  if (process.env.VITRIX_TEST_PRODUCTION === "1") {
    const r = await fetch(new URL(path, origin), { method: "HEAD", redirect: "manual" });
    assert.equal(r.status, 200, path);
    assert.equal(r.headers.get("content-type")?.split(";")[0], "application/pdf", path);
  } else {
    const pdf = await readFile(new URL("../public" + path, import.meta.url));
    assert.equal(pdf.toString("ascii", 0, 5), "%PDF-", path);
  }
  return true;
}
