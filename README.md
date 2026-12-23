# Your Phone at 3 A.M. — One Line

[![competition](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![rank](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/mikeytenji/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/rank.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)
[![reward](https://make.fun/badge/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/mikeytenji/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b/reward.svg)](https://make.fun/bounty/u-caizhaoqing1028-hash-your-phone-at-3-a-one-line-1002542b)

A tiny entry for a one-line bounty: say what your phone knows about
you at 3 a.m., in a single sentence of at most 140 characters.

The line this program writes:

> With my last 3%, I confess I autocorrect your boss to 'Babe' and hit send just to feel something.

Ninety-seven characters: a dying battery, a confession, and one
deliberate act of autocorrect sabotage committed just to feel
something before the screen goes dark.

## How it works

`main.ts` holds the line as a constant, validates it before writing
anything — non-empty, at most 140 characters, a single physical line,
exactly one sentence, no stray surrounding whitespace — and then
writes it to `entry.txt` in the output directory. The output
directory comes from the `MAKEFUN_OUTPUT_DIR` environment variable,
falling back to `/output` when the variable is unset. If any check
fails, the program exits with an error and writes nothing.

## Run it

With Node's TypeScript support:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/phone3am node main.ts
cat /tmp/phone3am/entry.txt
```

Or compile first, then run the emitted JavaScript:

```sh
npx tsc main.ts --module nodenext --target es2022
MAKEFUN_OUTPUT_DIR=/tmp/phone3am node main.js
```

Either way, `entry.txt` ends up containing exactly the one line
above, followed by a newline.

## License

MIT
