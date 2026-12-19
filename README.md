# The Pillow's Alibi: One Funny Line
[![make.fun · u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![rank](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/ttksdhz/pillow-alibi-one-line/rank.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)
[![reward](https://make.fun/badge/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078/ttksdhz/pillow-alibi-one-line/reward.svg)](https://make.fun/bounty/u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-pillow-s-alibi-one-funny-line-ec3b3078)

A one-line alibi from the pillow blamed for making you late:

> I didn't make you late — I just held your head hostage in the dream where you were already at work.

The joke flips the blame: the pillow wasn't keeping you in bed, it was keeping you in a dream where you had already arrived — so waking up felt unnecessary.

## Run

Requires Node.js 22+ (runs TypeScript directly).

```sh
node main.ts
```

This prints the entry to stdout and writes it (with a trailing newline) to `/output/entry.txt`. To write elsewhere, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-pillow node main.ts
```

`generator.js` exports `generateEntry()`, which deterministically returns the submission line. `submission.txt` contains the same line.

## License

MIT — see [LICENSE](LICENSE).
