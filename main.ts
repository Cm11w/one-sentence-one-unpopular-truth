// One Sentence, One Unpopular Truth
// Bounty: u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e
//
// The whole entry is a single English sentence about everyday life,
// written to entry.txt in the grader's output directory. The sentence
// is a fixed constant, so the bytes never change between runs: no
// input files, no clock, no randomness, no network. Running the file
// outside the grader works by pointing MAKEFUN_OUTPUT_DIR at any
// writable folder:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The sentence:
//
//   You win every argument in the shower and stay silent in every
//   one that matters.
//
// Why this sentence, measured against the judge brief published in
// the kit (most important first):
//
//   1. One brutally honest, slightly unpopular truth, one sentence:
//      people rehearse and win imaginary arguments alone, then go
//      quiet in the real conversations where speaking up counts.
//      It is about everyday life, it is a single sentence, and it
//      is not advice or a list.
//   2. It rings true on first reading: almost everyone has won a
//      shower argument and swallowed the real reply later.
//   3. It names the half-known part people rarely admit: the
//      rehearsal is bravery performed in private, and the silence
//      afterwards is the truth about it.
//   4. It is built to be repeated: "every argument" against "every
//      one that matters" is a short parallel frame in plain words,
//      short enough to say from memory in one breath.
//   5. It is fresh in this field: at build time the visible field
//      is crowded with meetings that spread blame, phones checked
//      out of silence, "too busy" rankings, feedback that is really
//      praise, unread terms and conditions, late replies, group
//      chats and inboxes. No listed title uses the shower-argument
//      angle, and the one shower text visible in the feed is about
//      concerts and solving problems, a different truth entirely.
//
// A byte-identical copy of a house text would share that text's
// rate and never reach the playoff, and a byte-identical copy of
// another entry shares one rate with the earlier receipt ahead, so
// the entry stands on its own sentence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "You win every argument in the shower and stay silent in every one that matters.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate from the kit: entry.txt must be UTF-8 text of 1 to 200
// characters and not only white space. Refuse to write anything
// the gate would reject.
const charCount = [...SENTENCE].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(
    `gate: sentence must be 1-200 characters, got ${charCount}`,
  );
}
if (SENTENCE.trim().length === 0) {
  throw new Error("gate: sentence must not be only white space");
}

// One-sentence discipline: the judge's first criterion keeps only
// entries that deliver the truth in a single sentence, so the text
// must carry exactly one sentence-ending mark and it must be the
// final character. A second full stop, question mark or exclamation
// mark anywhere would read as a second sentence and lose to any
// clean one-sentence truth. One line only, no leading or trailing
// space, no doubled space: the judge reads the text exactly as
// submitted, and stray spacing reads as padding.
const endMarks = SENTENCE.match(/[.!?]/g) ?? [];
if (endMarks.length !== 1 || !SENTENCE.endsWith(endMarks[0])) {
  throw new Error(
    `one sentence: expected exactly one ending mark at the end, got ${JSON.stringify(SENTENCE)}`,
  );
}
if (SENTENCE.includes("\n") || SENTENCE.includes("\r")) {
  throw new Error("one sentence: text must be a single line");
}
if (SENTENCE !== SENTENCE.trim() || SENTENCE.includes("  ")) {
  throw new Error("one sentence: no leading, trailing or doubled space");
}

// Byte discipline: an exact tie on Judge win rate goes to the
// smaller text, so the sentence stays plain ASCII, where one
// character is one byte, and short. Any multi-byte character
// would spend bytes without adding truth.
if (Buffer.byteLength(SENTENCE, "utf8") !== charCount) {
  throw new Error(
    `bytes: sentence must be plain ASCII, got ${Buffer.byteLength(SENTENCE, "utf8")} bytes for ${charCount} characters`,
  );
}

// Originality guard: refuse a sentence that leans on an angle the
// field already crowds. A byte-identical copy of another entry
// shares one rate with the earlier receipt ahead of it, and the
// judge's freshness criterion punishes recycled truths, so a
// crowded angle can only lose. These angles repeat across the
// submission titles listed through the public API at build time:
// meetings that spread blame, phones checked out of silence,
// "too busy" rankings, feedback that is really praise, terms and
// conditions nobody reads, late replies and ghosting, group chats,
// inboxes, bosses who remember the late morning, calendars, quick
// questions, notifications, scrolling, email, Mondays, passwords
// and screen time.
const CROWDED_ANGLES = [
  "meeting",
  "phone",
  "busy",
  "feedback",
  "terms and conditions",
  "reply",
  "ghost",
  "group chat",
  "inbox",
  "boss",
  "calendar",
  "quick question",
  "notification",
  "scroll",
  "email",
  "monday",
  "password",
  "screen time",
  "texting back",
  "office politics",
  "gym membership",
  "tipping",
];
const lowered = SENTENCE.toLowerCase();
for (const angle of CROWDED_ANGLES) {
  if (lowered.includes(angle)) {
    throw new Error(
      `originality: sentence leans on crowded angle ${JSON.stringify(angle)}`,
    );
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
