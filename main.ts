import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Grandpa's Funniest One-Liner (make.fun program/v1).
// This program writes one grandpa text — the hammer verdict — to /output/entry.txt.
// The sealed gate accepts UTF-8 text of 1 to 200 characters,
// not only white space.
const ENTRY =
  "I looked at the photos of your new boyfriend and based on the way he holds a hammer I am giving the relationship six months and one leaky faucet.";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `invalid length ${length}: must be ${MIN_LENGTH}-${MAX_LENGTH} characters`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("invalid text: only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("invalid text: entry must be one line");
  }
}

function main(): void {
  validateEntry(ENTRY);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, ENTRY, { encoding: "utf8" });
  chmodSync(OUT_FILE, 0o644);

  const readBack = readFileSync(OUT_FILE, { encoding: "utf8" });
  if (readBack !== ENTRY) {
    throw new Error(
      `read-back mismatch: wrote ${JSON.stringify(ENTRY)} but read ${JSON.stringify(readBack)}`,
    );
  }
  console.log(`entry written: ${[...ENTRY].length} characters -> ${OUT_FILE}`);
}

main();
