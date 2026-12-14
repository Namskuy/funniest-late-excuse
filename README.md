# The Funniest One-Line Late Excuse

[![Make.fun](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![Rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/Namskuy/funniest-late-excuse/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![Reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/Namskuy/funniest-late-excuse/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

Entry for the Make.fun bounty
[The Funniest One-Line Late Excuse](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb):
a small program that writes one single-sentence excuse for being late
(1–160 characters) to `/output/entry.txt`, judged pairwise against the
other entries.

## The line

> Sorry I'm late — my neighbour's kid Leo sold me a lemonade, then charged me another dollar to leave his driveway because the stand was 'a toll road now'.

153 characters, one sentence.

## Why this line

- **One scene, one beat.** A lemonade stand in a driveway; the funny beat
  lands once, in the kid's own quoted logic: the stand is a toll road now.
- **A named person and a real cost.** Leo is named, the narrator pays twice —
  once for the lemonade, once to leave. The narrator is complicit, not a
  bystander: he paid the toll.
- **Fresh, not a cliche.** No traffic, no dog, no alarm clock. The twist is
  a child discovering pricing power, which is exactly how a real kid would
  reason — so it sounds like something a person would actually say out loud.
- **The second twist reframes the first.** Buying the lemonade was the
  mistake; entering the driveway was signing the contract. The closing
  quote calls back to the opening stand and changes what it was all along.

Chosen through a strict 30 → 12 → 6 → 3 → 1 funnel against the published
judge brief; the full funnel, cut reasons, and pairwise final are in
[FUNNEL.md](FUNNEL.md).

## Run it

Requires Node 22.18 or later (it runs `main.ts` directly).

```sh
node main.ts
cat /output/entry.txt
```

Set `MAKEFUN_OUTPUT_DIR` to write somewhere else:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
