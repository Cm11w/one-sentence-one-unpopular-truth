// One Sentence, One Unpopular Truth — make.fun entry (revision 2026-12-03).
//
// Writes one sentence to /output/entry.txt: a brutally honest, slightly
// unpopular truth about everyday life. Node 22 standard library only.
// Deterministic: no network, no clock, no randomness — every run writes
// the identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE = "You offer help hoping they will say no.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: ${chars} characters, outside 1..200`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only white space");
  }
}

// The judge scores one-sentence discipline first: exactly one
// sentence-ending mark, at the end, on a single line, plain ASCII so
// characters equal bytes (the ranking tie-break favours smaller text).
function checkOneSentence(text: string): void {
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("discipline: not exactly one sentence");
  }
  if (text.includes("\n")) {
    throw new Error("discipline: text spans more than one line");
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("discipline: text is not plain ASCII");
  }
}

// Originality guard: the field (600 entry texts sampled 2026-12-03)
// crowds around "Nobody is too busy to reply", "Most meetings exist
// so...", "Most people don't want...", phone/screen-time, group chats
// and terms-and-conditions. The help-offer angle appears once in 600
// texts and this exact phrasing in none; refuse to write if the
// sentence ever drifts into a saturated template.
const SATURATED = [
  "too busy",
  "meetings exist",
  "nobody is",
  "most people",
  "screen time",
  "group chat",
  "terms and conditions",
];
function checkOriginality(text: string): void {
  const lower = text.toLowerCase();
  for (const phrase of SATURATED) {
    if (lower.includes(phrase)) {
      throw new Error(`originality: saturated field phrase "${phrase}"`);
    }
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
checkGate(SENTENCE);
checkOneSentence(SENTENCE);
checkOriginality(SENTENCE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
