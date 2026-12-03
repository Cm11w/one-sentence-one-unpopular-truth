// One Sentence, One Unpopular Truth — make.fun entry (revision 2, 2026-12-03).
//
// Writes one sentence to /output/entry.txt: a brutally honest, slightly
// unpopular truth about everyday life. Node 22 standard library only.
// Deterministic: no network, no clock, no randomness — every run writes
// the identical bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE = "You google symptoms until the diagnosis feels survivable.";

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

// Originality guard: the latest-per-entrant field (935 entry texts
// sampled 2026-12-03) crowds around Most/Nobody openers (55%), meetings
// and updates, phones, group chats, busy-replies, screen-time reviews,
// honest-feedback praise and help offers ("let me know if you need
// anything" now appears in several variants). The symptom-search angle
// appears in none of the 935 texts; refuse to write if the sentence
// ever drifts into a saturated template.
const SATURATED = [
  "too busy",
  "meetings exist",
  "nobody is",
  "most people",
  "group chat",
  "screen time",
  "performance review",
  "honest feedback",
  "need anything",
  "offer help",
  "read later",
];
function checkOriginality(text: string): void {
  const lower = text.toLowerCase();
  for (const phrase of SATURATED) {
    if (lower.includes(phrase)) {
      throw new Error(`originality: saturated field phrase "${phrase}"`);
    }
  }
}

// Judge-fit discipline: the brief rewards a truth the reader recognises
// as their own habit and can repeat from memory. Hold the sentence to
// second person (it accuses the reader, not strangers), one concrete
// mechanism ("google symptoms until...") and one reversal (the search
// stops at the survivable answer, not the true one), in plain words
// with no padding. Round-2 neighbours (ranks 43-53) all pair a specific
// mechanism with a reversal; the superseded help-offer line kept the
// brevity but its sting was mild and its theme has since been copied.
function checkJudgeFit(text: string): void {
  if (!text.startsWith("You ")) {
    throw new Error("judge fit: sentence must address the reader in second person");
  }
  if (!text.includes(" until ")) {
    throw new Error("judge fit: mechanism must run until its reversal");
  }
  const words = text.split(" ").length;
  if (words > 12) {
    throw new Error(`judge fit: ${words} words, too padded to repeat from memory`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
checkGate(SENTENCE);
checkOneSentence(SENTENCE);
checkOriginality(SENTENCE);
checkJudgeFit(SENTENCE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
