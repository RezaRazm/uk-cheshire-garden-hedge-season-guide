#!/usr/bin/env node
/**
 * UK & Cheshire Seasonal Garden, Hedge & Exterior Maintenance Checker
 * Zero dependencies. Usage: node scripts/check-season.mjs [month-number-1-to-12]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rules = JSON.parse(
  fs.readFileSync(path.join(root, "data/wildlife-hedge-rules.json"), "utf8"),
);
const calendar = JSON.parse(
  fs.readFileSync(path.join(root, "data/cheshire-seasonal-maintenance.json"), "utf8"),
);

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const arg = process.argv[2];
const month = arg ? Number.parseInt(arg, 10) : new Date().getMonth() + 1;
if (!Number.isInteger(month) || month < 1 || month > 12) {
  console.error("Usage: node scripts/check-season.mjs [month 1-12]");
  process.exit(1);
}

const season = calendar.seasons.find((s) => s.months.includes(month));
const isNestingPeak = rules.statutoryRules.wildBirds.peakNestingMonths.includes(month);
const trimOk = rules.hedgeSpecies.filter((h) => h.bestTrimMonths.includes(month));
const hardCutOk = rules.hedgeSpecies.filter((h) => h.hardCutbackMonths.includes(month));

console.log(`=== ${monthNames[month - 1]} (${season.name}) — ${calendar.region} ===\n`);
console.log(
  `Wildlife check (${rules.statutoryRules.wildBirds.legislation}):`,
  isNestingPeak
    ? "PEAK BIRD-NESTING SEASON (March-August). Inspect carefully; defer heavy cut-backs."
    : "Outside main March-August nesting peak (still check for active nests).",
);
console.log(`Alert: ${season.wildlifeAlert}\n`);

console.log("Hedge species suited to light trimming this month:");
if (trimOk.length === 0) console.log("  - None (dormant winter period; avoid frosty trims)");
for (const h of trimOk) console.log(`  - ${h.species}: ${h.notes}`);

console.log("\nHedge species suited to heavier cut-back / dormant reduction:");
if (hardCutOk.length === 0) console.log("  - Defer heavy reductions until outside peak nesting season.");
for (const h of hardCutOk) console.log(`  - ${h.species}`);

console.log("\nSeasonal property & garden priorities:");
for (const item of season.priorities) console.log(`  - ${item}`);
