import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Restarting at 4:58 p.m. You postponed me 14 times; I chose two minutes before your report is due. Fair is fair.";

if (
  line.length < 1 ||
  line.length > 199 ||
  line.trim().length === 0 ||
  line.includes("\n") ||
  line.includes("\r")
) {
  throw new Error(`Gate violation: entry must be one line of 1-199 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
