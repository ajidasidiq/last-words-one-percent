[![make.fun · u-jackxyz72-last-words-at-one-percent-e9892506](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ajidasidiq/last-words-one-percent/rank.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)
[![reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/ajidasidiq/last-words-one-percent/reward.svg)](https://make.fun/bounty/u-jackxyz72-last-words-at-one-percent-e9892506?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-last-words-at-one-percent-e9892506)

# Last Words at One Percent

A tiny Node program that writes the last words of a phone battery at 1% — one line, spoken to its owner right before the screen goes black.

The battery has watched its owner ignore every warning — 20%, 10%, 5%, 1% — and do nothing about it. So on its way out, it takes its petty revenge: the morning alarm goes down with it. Painfully true, because a phone that dies overnight really does kill the alarm.

## How it works

`main.ts` (Node 22, standard library only) writes exactly one line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` outside the grader).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT
