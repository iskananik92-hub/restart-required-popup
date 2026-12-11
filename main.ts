import { mkdirSync, writeFileSync } from "node:fs";

// The popup speaks in its own voice: a flat, cheerful instruction that
// treats the restart as already decided. That bluntness is the joke's setup.
const HEADER = "Update ready: restart now.";

// The stakes: a concrete number of tabs plus one vivid, specific piece of
// work at risk (a job application, 6 hours, since 9:04 a.m.). Specificity is
// what makes the interruption sting instead of reading as generic.
const STAKES =
  "Your 40 unsaved tabs are about to vanish, including the job application you spent 6 hours on since 9:04 a.m.";

// The second twist, delivered in the final words: the work was never saved
// even once, so nothing can be recovered. This is the punchline.
const TWIST = "and saved zero times.";

const line = `${HEADER} ${STAKES} ${TWIST}`;

// Gate: the sealed scorer only accepts UTF-8 text of 1-199 characters that
// is not only whitespace, and the entry is a single popup line. Fail loudly
// instead of writing an invalid entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 199) {
  throw new Error(`Entry must be 1-199 characters, got ${charCount}.`);
}
if (line.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

console.log(line);
console.log(`Characters: ${[...line].length}`);
