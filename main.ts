// One Line, No Deadline Met — u-markk-st-one-line-no-deadline-met-6adc00ce
// Writes a single-line joke excusing a missed deadline to /output/entry.txt.
// Gate: UTF-8 text, 1-200 chars, not only whitespace, exactly one line.
//
// The joke: the deadline was delegated to "Future Me", the classic
// procrastinator's alibi — then the alibi itself goes on strike. It is an
// excuse (the work was handed off and never came back), it has a turn
// (the scapegoat unionises), it lands its punch at the end, and it sounds
// like something a cornered person would actually say.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I delegated the deadline to Future Me, but Future Me just unionised and refuses to work overtime.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Self-checking gate: mirror the sealed scorer before writing anything.
// The entry must be UTF-8 text of 1-200 characters, not only whitespace,
// and a single line — otherwise it scores Valid 0 and never reaches the judge.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  console.error(`GATE FAIL: entry is ${chars.length} chars (must be 1-200).`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error("GATE FAIL: entry is only whitespace.");
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  console.error("GATE FAIL: entry must be a single line.");
  process.exit(1);
}
console.error(`GATE PASS: ${chars.length} chars, single line.`);

writeFileSync(outPath, ENTRY, "utf8");
console.log(ENTRY);
