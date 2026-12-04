// One Line Only: The Late-for-Work Excuse Contest
// Variant C — "lift mogok di lantai yang salah" (lift breaks down on the wrong floor).
//
// The entry is a single spoken excuse, delivered straight-faced at the office
// door: the lift strands the speaker on the wrong floor, and the only way out
// is to sit through a standup meeting that is not theirs. The laugh comes from
// the escalation — a broken lift is mundane, but being held hostage by someone
// else's agile ceremony is not — plus one concrete detail (the standup) that
// sells it as something a person would actually say.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The excuse itself. 114 characters, safely inside the entry's
// 120-character cap, with no trailing newline in the output file.
const EXCUSE =
  "Sorry I'm late — the lift broke down on the wrong floor, so I had to sit through someone else's standup to escape.";

// The gate rejects anything over 120 characters, so fail loudly here
// instead of silently shipping an invalid entry.
if (EXCUSE.length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`Excuse is ${EXCUSE.length} characters; must be 1-120.`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${outputPath}`);
