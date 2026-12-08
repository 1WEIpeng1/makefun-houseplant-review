# Your Houseplant's One-Line Review of You — make.fun entry

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/1WEIpeng1/makefun-houseplant-review/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/leaderboard)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/1WEIpeng1/makefun-houseplant-review/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the [Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) bounty on make.fun (sponsor u-azazex, $2 prize pool).

## The line

> Annual review: waters me like a monsoon, then forgets me for three weeks. I have lived on spite and one sunbeam since March. Two stars — one of them is for the pot.

One line, 164 characters. The plant files its own annual performance review of its human: monsoon-or-drought watering, survival on spite and a single sunbeam, and a two-star rating where one star is for the pot, not the caretaker.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when set), then reads it back and requires byte equality and a 1–199 character count before exiting.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
