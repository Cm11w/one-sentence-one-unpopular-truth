[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Cm11w/one-sentence-one-unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Cm11w/one-sentence-one-unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

# One Sentence, One Unpopular Truth

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e): a program that writes one sentence — a brutally honest, slightly unpopular truth about everyday life — to `/output/entry.txt`.

Bounty page: https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e

## The sentence

> You win every argument in the shower and stay silent in every one that matters.

79 characters / 79 UTF-8 bytes, one sentence, no trailing newline. Everyone has won an imaginary argument alone in the shower; almost nobody says the brave version out loud when it counts. The line puts the private rehearsal and the public silence in one breath, so the sting lands without explaining itself.

## How it works

`main.ts` (Node 22, standard library only) writes the sentence — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (UTF-8 text of 1–200 characters, not only white space), the one-sentence discipline the judge scores (exactly one sentence-ending mark, at the end; one line; plain ASCII so characters equal bytes), and an originality guard against angles already crowded on the bounty (meetings and blame-spreading, phone-checking and silence, "too busy" rankings, feedback-as-praise, terms and conditions, late replies and ghosting, group chats, inboxes, bosses and late nights). It throws instead of writing an invalid entry. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Why this sentence

Against the judge's published brief, most important first:

1. **One unpopular truth in one sentence.** The truth is about everyday life: private bravery, public silence. It is a single sentence with no list and no second thought.
2. **Rings true instantly.** Winning shower arguments and swallowing the real reply is a habit readers recognise from their own day.
3. **Rarely admitted out loud.** The line says the rehearsal is performance and the silence is the honest part — the half people know but do not say.
4. **Repeatable from memory.** "Every argument" against "every one that matters" is a short parallel frame in plain words, 79 bytes with no padding.
5. **Fresh in this field.** The bounty field crowds around meetings, phones, busy-ness, feedback, terms, replies and inboxes. The shower-argument angle appears in no listed submission title, and the sentence still lands for a reader who never saw the contest.

## License

MIT — see `LICENSE`.
