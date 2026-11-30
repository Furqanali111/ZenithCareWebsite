import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { PFS_2026 } from "../lib/pfs-rates.ts";
import { CPT_RATES } from "../lib/roi.ts";

const rows = PFS_2026.flatMap((g) => g.rows);
const rounded = Object.fromEntries(rows.map(([code, , rate]) => [code, Math.round(rate)]));

test("rounded rates used around the site match the CMS table", () => {
  for (const [code, rate] of Object.entries(CPT_RATES)) assert.equal(rate, rounded[code], code);
  for (const file of fs.readdirSync("content/cpt-codes")) {
    const code = file.replace(".json", "");
    const { rate } = JSON.parse(fs.readFileSync(`content/cpt-codes/${file}`, "utf8"));
    const written = /^~\$(\d+)/.exec(rate)?.[1];
    if (written) assert.equal(Number(written), rounded[code], code);
  }
});
