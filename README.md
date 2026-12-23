# Your Phone at 3 A.M. — One Line

[![competition](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![rank](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/mikeytenji/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/rank.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![reward](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/mikeytenji/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/reward.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)

## The line

> With my last 3%, I confess I sent your boss 'night, Babe' just to feel something.

Eighty-one characters. A dying battery, a message that should
never have been sent, and a reason so small it hurts: not love,
not courage — just the need to feel something before the screen
goes dark. The boss, the pet name, and the confession all land
in one breath because at 3 a.m. there is no second breath.

## How it works

`main.ts` holds the line and refuses to write anything that
breaks the shape of the entry. Before touching the disk it
checks that the text is non-empty, stays within 140 characters,
sits on one physical line, carries no stray edge whitespace and
no control characters, keeps its last 3% of battery, and ends
with exactly one piece of sentence-ending punctuation. A line
that fails any check raises an error and nothing is written.

## Running it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

This creates the output directory if needed and writes
`entry.txt` containing the line followed by a newline. Without
`MAKEFUN_OUTPUT_DIR`, the program writes to `/output` instead.

## License

MIT — see `LICENSE`.
