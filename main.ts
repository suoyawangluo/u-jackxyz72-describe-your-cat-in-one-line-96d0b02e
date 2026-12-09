import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, at most 200 characters: looks, behaviour and crimes of one
// specific cat — a one-eared orange tabby with a 4:12 a.m. bathroom ritual,
// a dumpling habit, and a sink she treats as paid-for property.
const entry =
  "Miso, a one-eared orange tabby, screams outside the bathroom at 4:12 a.m., steals warm dumplings off the counter, then sleeps in the sink like she pays the rent.";

if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) {
  throw new Error(`Invalid entry: ${entry.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
