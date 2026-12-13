// Bitcoin Next Friday: One Number, One Reason
// Writes a single line to /output/entry.txt: one exact BTC price for
// Friday 18 December 2026 plus the single sharpest reason behind it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call, grounded in market facts verified 13 Dec 2026 (~11:30 UTC):
// BTC trades ~$48,200 after falling from ~$50,430 on 10 Dec to a ~$46,650
// low the same day, then rebounding (+2% in 24h, +11.5% in 7 days).
// The single sharpest reason: short-covering and dip-buying flows are
// still extending that rebound, and the next magnet is the round $50,000
// level it was rejected from on 10 December.
const TARGET_PRICE = "$50,000";
const TARGET_DATE = "Friday 18 December 2026";
const REASON =
  "short-covering and dip-buying flows keep extending the rebound from the 10 December low";

const LINE =
  `Bitcoin closes at ${TARGET_PRICE} on ${TARGET_DATE} as ${REASON}.`;

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function checkNotBlank(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be empty or only whitespace");
  }
}

function checkLength(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
}

function validate(line: string): void {
  checkNotBlank(line);
  checkLength(line);
}

function writeEntry(dir: string, line: string): string {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  // One line plus a trailing newline, so the file is exactly one line.
  writeFileSync(file, line + "\n", "utf8");
  return file;
}

function main(): void {
  validate(LINE);
  const file = writeEntry(outputDir(), LINE);
  console.log(`Wrote ${LINE.length} characters to ${file}`);
}

main();
