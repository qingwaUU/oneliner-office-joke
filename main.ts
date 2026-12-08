import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Office One-Liner Open: one joke about office life.
// One line, 99 characters: a coffee run that comes back with work instead.
// Gate: /output/entry.txt must be 1-280 characters; this line is 99.
const officeJoke =
  "I went to the kitchen for coffee and came back with a new project, two action items, and no coffee.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), officeJoke + "\n", "utf8");
