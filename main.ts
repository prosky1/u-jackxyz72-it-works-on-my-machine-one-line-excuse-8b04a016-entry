// It Works on My Machine: One Line Excuse
// Writes the single-line excuse to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "because the database password only lives on a sticky note on my monitor, the deploy ran at 04:12, and the investor watched prod lock him out while my laptop logged me in like royalty.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate: the sealed scorer requires UTF-8 text of 1-200 characters,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const charCount = [...EXCUSE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Excuse must be 1-200 characters, got ${charCount}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("Excuse must not be only whitespace");
}
if (EXCUSE.includes("\n")) {
  throw new Error("Excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");

// Verify the written file is byte-identical to the intended text.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt is not byte-identical to the excuse");
}
console.log(`Wrote ${charCount} characters to ${OUTPUT_PATH} (verified byte-identical)`);
