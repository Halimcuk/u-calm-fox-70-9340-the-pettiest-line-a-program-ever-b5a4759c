// The Pettiest Line a Program Ever Delivered
// Writes exactly one line (1-140 chars) to <OUTPUT_DIR>/entry.txt.
// Deterministic, no network, no dependencies.
// The line: a password manager that forgot the one secret it exists to keep.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My password manager forgot my master password, then demanded that exact password as proof I was me.";

function main(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  // Length gate: 1-140 characters, not only whitespace.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry length ${LINE.length} is outside the 1-140 character gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(`Wrote ${LINE.length}-character entry to ${join(outputDir, "entry.txt")}`);
}

main();
