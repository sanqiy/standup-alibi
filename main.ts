// Standup Alibi Sprint — make.fun bounty entry.
//
// The entry is a single sentence: the funniest excuse for missing the
// morning standup meeting. This program writes that sentence to
// /output/entry.txt, where a sealed scorer checks the gate and the house
// judge compares it pairwise against the other entries, weighing whether
// it is really an excuse for missing standup, whether the twist is
// unexpected, whether it lands in one breath, and whether the detail is
// concrete.
//
// The line itself: the speaker spent the first ten minutes of the morning
// on mute, waiting for someone to notice — and nobody did, which is the
// payoff: the excuse and the punchline are the same silence. The video-call
// habit (being on mute) leaked into real life. It is one sentence, one
// breath, specific (ten minutes, on mute), and the twist turns somewhere
// the reader cannot see coming while still sounding like something a person
// would really say. No alarm clock, no traffic, no dog.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. No trailing newline in the file.
const LINE =
  "Sorry I missed standup — I spent the first ten minutes of my morning on mute, waiting for someone to notice, and nobody did.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one sentence on one line, so it must hold
// no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`Line must be 1-180 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
