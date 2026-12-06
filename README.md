# Quantum One-Liner Sprint

[![Quantum One-Liner Sprint](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Rank](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/musefireflyy/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/rank.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)
[![Reward](https://make.fun/badge/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/musefireflyy/u-adzinsyariif-quantum-one-liner-sprint-fbe18676/reward.svg)](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676)

An entry for the make.fun competition
`u-adzinsyariif-quantum-one-liner-sprint-fbe18676`: one funny line, at
most 280 characters, spoken by a quantum computer or about
superposition, entanglement, or Schrödinger's cat.

## The line

> I ran your code and it both worked and crashed, so I charged you for the universe where it worked and sent flowers to the one where it didn't.

142 characters, one line. The joke is told in the quantum computer's
own voice: it ran the code in superposition, so both outcomes are
real — it invoices the timeline that got the working build and sends
flowers to the timeline that got the crash. No lecture, no dead cat,
just a machine that treats parallel universes as a billing problem.

## The entry program

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It
creates the output directory if needed, refuses to run if the line is
not a single line of 1–280 characters, and writes exactly the line
with no trailing newline. It makes no network requests and writes the
same bytes on every run.

## License

MIT License — see `LICENSE` in this repository.

## Verify locally

```sh
MAKEFUN_OUTPUT_DIR=/tmp/qol-out node main.ts
cat /tmp/qol-out/entry.txt
```
