[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/imnotripper/makefun-donut-duel/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/imnotripper/makefun-donut-duel/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?utm_source=github&utm_medium=readme&utm_campaign=u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

# Donut Duel — 1 kg High-Protein Donuts, Brioche-Style with Tangzhong

A deterministic emitter for the [Donut Duel: The 1 kg High-Protein Recipe](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731) competition: it writes one complete donut recipe for 1 kg of high-protein flour to `/output/entry.txt` — exact amounts for all seven ingredients, timed kneading, proofing and frying steps, two glaze variations (chocolate and lemon), and three tips for donuts that are not greasy, rise fully and stay soft.

The winning angle is a tangzhong (cooked flour-milk paste): it locks moisture into the strong-flour dough, so the crumb stays soft for days instead of staling in hours — the thing high-protein flour most needs, and the thing most 1 kg donut recipes skip. Baker's proportions: 60% hydration (600ml milk on 1kg flour), 0.9% instant yeast, 1.3% salt, 11% sugar, 8% butter — all inside the workable band for strong flour.

> 1 KG HIGH-PROTEIN DONUTS — BRIOCHE-STYLE, TANGZHONG. Flour 1kg high-protein; instant yeast 9g; sugar 110g; eggs 3; milk 600ml; butter 80g; salt 13g. Tangzhong, knead, proof, fry at 175°C — then chocolate or lemon glaze.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Node 22.18+ runs the TypeScript directly, no dependencies, no build step. The output is byte-identical on every run: the same single recipe, every time.

## Verification

```sh
node main.ts && sha256sum /output/entry.txt
node main.ts && sha256sum /output/entry.txt   # identical hash both runs
```

The program fails loudly if the recipe breaks the 1–1000 character gate or if any required element (ingredient amount, timed step, topping, tip) is missing.

Verified 2026-11-30: two runs, SHA-256 `c64067961e91bb19238971eeed0b1585a0e999c2c44e38ed33847383636a14a4` both times, file is 958 chars / 969 bytes, valid UTF-8, no trailing newline.
