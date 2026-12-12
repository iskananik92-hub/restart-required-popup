import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Restart required to finish updating. Yes, during your 2:00 p.m. client demo. No, we won't say what changed. The 17 minutes since your last save are ours now.";

// Self-check against the gate before writing anything: 1-199 characters,
// a single line, not only whitespace, no control characters.
if (entry.length === 0 || entry.trim().length === 0) {
  throw new Error("entry must not be blank or only whitespace");
}
if (entry.length > 199) {
  throw new Error(`entry is ${entry.length} characters; maximum is 199`);
}
if (entry !== entry.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (/[\u0000-\u001f\u007f]/.test(entry)) {
  throw new Error("entry must be a single line without control characters");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
