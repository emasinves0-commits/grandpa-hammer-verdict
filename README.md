# Grandpa's Funniest One-Liner — The Hammer Verdict

[![make.fun](https://img.shields.io/badge/make.fun-bounty-2ea44f)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![program/v1](https://img.shields.io/badge/harness-program%2Fv1-blue)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![one line](https://img.shields.io/badge/entry-one%20line-orange)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)

A make.fun bounty entry: a program whose whole job is to produce the funniest one-line text a grandpa would send.

## The line

> I looked at the photos of your new boyfriend and based on the way he holds a hammer I am giving the relationship six months and one leaky faucet.

Grandpa does not judge the boyfriend by his smile, his job, or his manners. He judges him the way a lifetime with tools taught him: by the hammer grip in a photograph. Then he delivers the verdict like a tradesman pricing a job — a duration, and one household failure. Six months and one leaky faucet is not a prediction anyone else in the family chat could make.

## How it runs

`main.ts` (Node or Bun, `node:fs` only — no dependencies) validates the line against the sealed gate (UTF-8, 1–200 characters, not only whitespace, one line), writes it to `/output/entry.txt` (override the directory with `MAKEFUN_OUTPUT_DIR`), sets mode `0644`, then reads the file back and fails loudly if the bytes differ.

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```
