import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: deadpan "Sir," gives the appliance a voice, and the capped ME
// lands the reversal — the owner measures by knuckle, yet blames the machine.
// Gate: UTF-8 text, 1-140 characters, not only whitespace.
const line =
  "Six years you've blamed me for mushy rice. Sir, you measure water with vibes and a knuckle, then call ME inconsistent.";

if (line.trim().length === 0 || [...line].length < 1 || [...line].length > 140) {
  throw new Error(`Gate failed: line must be 1-140 chars, got ${[...line].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`Wrote ${[...line].length} chars to entry.txt`);
