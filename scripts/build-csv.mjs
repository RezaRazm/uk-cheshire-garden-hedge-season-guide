#!/usr/bin/env node
/**
 * Flattens the two JSON files into tidy CSVs for spreadsheets, Kaggle, Tableau or R.
 * Zero dependencies. Usage: node scripts/build-csv.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const data = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../data");
const read = (f) => JSON.parse(fs.readFileSync(path.join(data, f), "utf8"));
const rules = read("wildlife-hedge-rules.json");
const calendar = read("cheshire-seasonal-maintenance.json");
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replaceAll('"', '""')}"` : String(v));
const write = (file, rows) => {
  fs.writeFileSync(path.join(data, file), rows.map((r) => r.map(cell).join(",")).join("\n") + "\n");
  console.log(`${file}: ${rows.length - 1} rows`);
};

const nesting = rules.statutoryRules.wildBirds.peakNestingMonths;
write("hedge-calendar-by-month.csv", [
  ["species", "month_number", "month", "light_trim", "heavier_cut_back", "peak_bird_nesting"],
  ...rules.hedgeSpecies.flatMap((h) =>
    months.map((name, i) => [
      h.species, i + 1, name,
      h.bestTrimMonths.includes(i + 1), h.hardCutbackMonths.includes(i + 1), nesting.includes(i + 1),
    ])),
]);
write("seasonal-tasks.csv", [
  ["season", "months", "task_order", "task"],
  ...calendar.seasons.flatMap((s) => s.priorities.map((t, i) => [s.name, s.months.join(" "), i + 1, t])),
]);
