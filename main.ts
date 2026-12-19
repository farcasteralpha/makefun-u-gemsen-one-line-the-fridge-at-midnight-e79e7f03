// The Fridge at Midnight
// Revision: draft one cast me as a burglar apologising to the leftovers,
// but that frame is well worn and the apology slowed the payoff down.
// The replacement keeps the guilty hush and swaps in a fresher identity:
// a raccoon with a mortgage, an animal that raids bins saddled with the
// most adult obligation there is. Shredded cheese straight from the bag
// is the specific, recognisable detail, and "destroy the evidence" turns
// the eating itself into the cover-up, so the last words do the twist.

import { chmodSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

const line =
  "Opening the fridge at midnight turns me into a raccoon with a mortgage: silent, guilty, and eating shredded cheese straight from the bag to destroy the evidence.";

if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error("the line must fit on one line within 280 characters");
}

const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });

// Empty the folder's contents only. In the grader /output is a mount
// point, so removing the directory itself would fail the run.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

const target = join(outDir, "entry.txt");
writeFileSync(target, line + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);
