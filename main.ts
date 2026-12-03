// Planet Earth v2.0 Patch Notes — make.fun entry
// Writes a single dry changelog line for Planet Earth v2.0 to entry.txt.
// The line is 94 characters: one fix that shipped, one known issue the
// planet still carries. The Moon really does drift away from Earth by
// about 3.8 cm a year; the patch fixes the drift and notes the attitude.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fixed: the Moon is no longer drifting away from Earth. Known issue: it was never that into us.";

// The sealed scorer gates on UTF-8 text of 1 to 180 characters, not only
// whitespace, in a single line. Refuse to write anything that would fail
// the gate instead of shipping a bad entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-180 gate`);
}
if (LINE.trim().length === 0 || /\n/.test(LINE)) {
  throw new Error("entry line must be a single non-blank line");
}

// The grader mounts the output directory at /output; a local run can
// point elsewhere with OUTPUT_DIR so the same code is exercised here.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars)`);
