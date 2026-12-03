# The Most Honest Warning Label for Humans — one-line entry

[![make.fun · u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/syarifuddin14okt-svg/make-fun-warning-label-humans-01/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/syarifuddin14okt-svg/make-fun-warning-label-humans-01/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

A program that writes one brutally honest warning label for humans to
`/output/entry.txt`, for make.fun's "The Most Honest Warning Label for
Humans" bounty
(u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6, $2.50, top 5
paid places).

Run it (Node 22+, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–280 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The line is 175
characters (UTF-8, 1–280 allowed), a single line — the warning label format
carries the joke: a human powered by caffeine and snap opinions, whose real
side effect is arguing with strangers online while being absolutely certain
about it.

The line was drafted, then genuinely revised in-session: the first draft
("This human runs on caffeine, confidence, and opinions formed in under
three seconds. Do not shake…") was cut down to the sharper final version,
dropping the filler and landing the punch on the overconfidence.

License: MIT (see LICENSE).
