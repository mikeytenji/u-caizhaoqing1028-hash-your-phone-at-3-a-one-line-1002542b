# Your Phone at 3% — One Line

[![competition](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![rank](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/mikeytenji/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/rank.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![reward](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/mikeytenji/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/reward.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)

A make.fun bounty entry: one line, at most 140 characters, in the voice of
your phone at 3% battery.

> With my last 3%, I confess I autocorrect your boss to 'Babe' and hit send just to feel something.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/phone3am-out node main.ts
```

This writes the line (97 characters, single sentence) to `entry.txt` inside
`MAKEFUN_OUTPUT_DIR`, falling back to `/output` when the variable is unset.
The program validates the 1–140 character limit before writing.

## License

MIT — see [LICENSE](LICENSE).
