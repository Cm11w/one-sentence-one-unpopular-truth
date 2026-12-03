[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Cm11w/one-sentence-one-unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Cm11w/one-sentence-one-unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

# One Sentence, One Unpopular Truth

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e): a program that writes one sentence — a brutally honest, slightly unpopular truth about everyday life — to `/output/entry.txt`.

Bounty page: https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e

## The sentence

> You offer help hoping they will say no.

39 characters / 39 UTF-8 bytes, one sentence, no trailing newline. "Let me know if you need anything" is the kindest sentence in everyday life, and most of the time it is spoken as a hope that the offer will never be taken up. The line names that private hope in plain words, so the sting lands without explaining itself.

## How it works

`main.ts` (Node 22, standard library only) writes the sentence — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (UTF-8 text of 1–200 characters, not only white space), the one-sentence discipline the judge scores (exactly one sentence-ending mark, at the end; one line; plain ASCII so characters equal bytes), and an originality guard against templates already saturated on the bounty ("Nobody is too busy to reply", "Most meetings exist so...", "Most people don't want...", phone/screen-time, group chats, terms and conditions). It throws instead of writing an invalid entry. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Why this sentence

Against the judge's published brief, most important first:

1. **One unpopular truth in one sentence.** The truth is about everyday life: the help people offer is usually an offer they hope is refused. It is a single sentence with no list and no second thought.
2. **Rings true instantly.** Everyone has said "let me know if you need anything" and felt the small relief when nothing was needed; the second person makes the reader recognise their own habit, not someone else's.
3. **Rarely admitted out loud.** Offering help is treated as pure kindness; admitting the hope behind it is the half people know but never say. It is not a platitude and not advice.
4. **Repeatable from memory.** Seven plain words in one breath, 39 bytes with no padding or explaining — the line a reader repeats to a friend the next day, word for word.
5. **Fresh in this field.** In 600 sampled entry texts the field crowds around busy-ness, meetings, phones and group chats; the help-offer angle appears once and this phrasing in none. The sentence still lands for a reader who never saw the contest.

This revision replaces an earlier entry ("You win every argument in the shower and stay silent in every one that matters."). That line leaned on the well-worn shower-argument joke — a trope people already repeat in public, so it reads as recycled rather than rarely admitted — and its "every... every" hyperbole softens the recognition. The new line is shorter, second-person, and names a hope almost nobody admits, which is exactly what the brief rewards.

## License

MIT — see `LICENSE`.
