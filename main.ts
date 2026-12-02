// The Dinner Table Argument Line — v2 entry.
//
// The opinion below is the whole program output: one sentence about the
// oldest dinner-table con in the book. Somebody always announces they are
// not hungry, orders nothing, and then grazes off every plate at the table
// like a tax collector. Everyone at the table has watched it happen, so the
// line lands as a live accusation instead of a food-preference complaint.
//
// The program validates the sentence against the competition gate
// (one line, 1-180 characters, at most 30 words, no double spaces)
// and writes it, exactly as-is, to entry.txt
// inside the harness output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The unpopular opinion: "I'm not hungry" is a reservation to eat
// everybody else's dinner for free.
const OPINION =
  "Saying 'I'm not hungry' and then eating off everyone's plate isn't sharing — it's a tax nobody at the table agreed to pay.";

// Competition gate: a single line of 1 to 180 characters.
// The competition description asks for roughly 25 words, so the
// line is also capped at 30 words; the current line is 23 words.
// Double spaces inside the line are rejected outright.
const CHAR_LIMIT = 180;
const WORD_LIMIT = 30;

const PROBLEMS: Array<(text: string) => string | null> = [
  (text) =>
    text.length === 0 || text.length > CHAR_LIMIT
      ? `length ${text.length} is outside 1-${CHAR_LIMIT} characters`
      : null,
  (text) => {
    const words = text.trim().split(/\s+/).filter((word) => word.length > 0);
    return words.length > WORD_LIMIT
      ? `word count ${words.length} exceeds ${WORD_LIMIT} words`
      : null;
  },
  (text) =>
    text.includes("  ") ? "line must not contain a double space" : null,
  (text) => (text.trim().length === 0 ? "line is only whitespace" : null),
  (text) =>
    text.includes("\n") || text.includes("\r")
      ? "line must be a single line"
      : null,
  (text) =>
    text !== text.trim()
      ? "line must not start or end with whitespace"
      : null,
];

function validateOpinion(text: string): void {
  const problems = PROBLEMS.map((check) => check(text)).filter(
    (problem): problem is string => problem !== null,
  );
  if (problems.length > 0) {
    throw new Error(`entry invalid: ${problems.join("; ")}`);
  }
}

function entryPath(): string {
  // The harness sets MAKEFUN_OUTPUT_DIR; fall back to /output when it
  // is absent. A relative directory is resolved against this script's
  // own folder (via import.meta.url), so the program works no matter
  // which directory the grader runs it from.
  const here = dirname(fileURLToPath(import.meta.url));
  const rawDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const dir = rawDir.startsWith("/") ? rawDir : resolve(here, rawDir);
  return resolve(dir, "entry.txt");
}

function main(): void {
  validateOpinion(OPINION);

  const target = entryPath();
  mkdirSync(dirname(target), { recursive: true });
  // Write the sentence byte-for-byte, with no trailing newline.
  writeFileSync(target, OPINION, "utf8");
}

main();
