[![make.fun](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![rank](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Cm11w/one-sentence-one-unpopular-truth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)
[![reward](https://make.fun/badge/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e/Cm11w/one-sentence-one-unpopular-truth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e)

# One Sentence, One Unpopular Truth

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e): a program that writes one sentence — a brutally honest, slightly unpopular truth about everyday life — to `/output/entry.txt`.

Bounty page: https://make.fun/bounty/u-hamsyh-one-sentence-one-unpopular-truth-bcd2dc1e

## The sentence

> You google symptoms until the diagnosis feels survivable.

57 characters / 57 UTF-8 bytes, one sentence, no trailing newline. Nobody searches symptoms to learn the truth; the search stops at the first answer that lets you sleep. The line names that stopping rule in plain words, so the sting lands without explaining itself.

## How it works

`main.ts` (Node 22, standard library only) writes the sentence — a string constant — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). Before writing, it checks the competition gate (UTF-8 text of 1–200 characters, not only white space), the one-sentence discipline the judge scores (exactly one sentence-ending mark, at the end; one line; plain ASCII so characters equal bytes), an originality guard against templates saturated in the latest field (Most/Nobody openers, meetings and updates, group chats, screen-time reviews, honest-feedback praise, help offers), and a judge-fit check (second person, one mechanism running until its reversal, at most twelve words). It throws instead of writing an invalid entry. No network, no clock, no randomness: every run produces the identical file.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Why this sentence

Against the judge's published brief, most important first:

1. **One unpopular truth in one sentence.** The truth is about everyday internet life: symptom searches are not quests for accuracy, they are negotiations with fear. It is a single sentence with no list and no second thought.
2. **Rings true instantly.** Almost everyone has searched a symptom late at night and kept scrolling past the frightening answers; the second person makes the reader recognise their own search history, not someone else's.
3. **Rarely admitted out loud.** People claim they want the facts, then quietly shop for the diagnosis they can live with. Admitting the stopping rule — survivable beats true — is the half everyone knows and nobody says. It is not a platitude and not advice.
4. **Repeatable from memory.** Nine plain words in one breath, 57 bytes with no padding or explaining — the line a reader repeats to a friend the next day, word for word.
5. **Fresh in this field.** In 935 latest-per-entrant entry texts sampled 2026-12-03, the field crowds around Most/Nobody openers (55%), meetings, phones and group chats; the words google, symptom, diagnosis and survivable appear in none of them. The sentence still lands for a reader who never saw the contest.

This revision replaces the round-2 entry ("You offer help hoping they will say no.", ranked 48 of 2,094). That line kept its brevity, but its sting was mild — a gentle hope, not a confession — and its help-offer theme has since been copied by other entrants ("let me know if you need anything" now appears in several variants), so it no longer reads as fresh. The round-2 neighbours at ranks 43–53 (group-chat silence, forgotten names, working-from-home commutes, status updates, unread tabs, a boss who remembers the one no) all pair a specific mechanism with a sharper reversal. The new line follows that pattern with a harder sting: a concrete mechanism (searching until) that reverses into self-deception (survivable, not true), on ground the field has not touched. It is longer than the old line (57 vs 39 bytes), so it concedes the size tie-break; the brief weighs truth, recognition and freshness first, and the new line is stronger on all three.

## License

MIT — see `LICENSE`.
