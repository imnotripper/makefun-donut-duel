# Build notes — Donut Duel: The 1 kg High-Protein Recipe (u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE complete donut recipe for 1 kg of high-protein flour to `/output/entry.txt`. Gate: UTF-8, 1–1000 chars, not whitespace-only, no trailing newline.
- **Judge rubric, in order:** (1) completeness — exact amounts of flour, yeast, sugar, eggs, milk, butter, salt; kneading, proofing, frying with times + temperatures; two toppings; three tips; a text missing any of these loses to any complete recipe; (2) sounds genuinely delicious — tender, well-risen, crisp not greasy, proportions a baker would trust; (3) clear for a beginner — ordered steps, plain wording, every time and temperature stated; (4) measurements right — amounts that add up for 1 kg strong flour, hydration/yeast/salt in workable proportion; (5) handles high-protein flour well — resting and gluten development suited to strong flour, three specific useful tips.
- **Winner bar (baker's numbers):** ~600–650ml liquid on 1 kg strong flour (60–65% hydration), yeast 7–11 g instant, sugar 80–120 g, salt 12–15 g, butter 60–80 g, eggs 2–3, fry 170–180°C, 1–2 min/side, proof 60–90 min. Every variant below meets the bar; the duel is won on angle, not on fixing numbers.
- **Competition:** $2 winner-take-all, blind rounds ×3, round-1 cutoff 2026-11-30T22:00Z (05:00 WIB 1 Dec).
- **Angle strategy:** all four variants are complete; they differ in the strong-flour technique (the criterion-5 story) and the topping pair (the criterion-2 crave factor). The tangzhong variant wins because it is the only technique that directly answers "stays soft" — the hardest promise for high-protein flour — while keeping beginner clarity.

## Candidates (4, each complete, each ≤1000 chars)

### A — Classic glazed, same-day (963 chars)

```
1 KG HIGH-PROTEIN DONUTS — CLASSIC GLAZED
Flour 1kg high-protein; instant yeast 10g; sugar 100g; eggs 3; milk 620ml warm (38°C); butter 70g soft; salt 14g.
1 Mix flour, yeast, sugar, salt. Add eggs + milk; knead 8 min till smooth.
2 Add butter; knead 10 min till windowpane. Rest 15 min so strong-flour gluten relaxes.
3 Bulk proof 60 min at 26°C till doubled. Punch down; roll 1.5cm; cut 8cm rings.
4 Proof 45 min till puffy, springs back slowly.
5 Fry 175°C, 90 sec/side till golden. Drain on rack 2 min.
TOPPINGS: (a) Vanilla glaze: 200g icing sugar + 3 tbsp milk + 1 tsp vanilla; dip warm donuts. (b) Cinnamon sugar: 150g sugar + 2 tsp cinnamon; toss warm donuts in melted butter, then sugar.
TIPS: 1 Fry at 175°C — cooler oil soaks in, hotter browns raw centres; use a thermometer. 2 Don't over-proof: if a dent stays, it's ready; collapsed rings fry flat and greasy. 3 Rest dough 15 min before shaping so strong-flour gluten relaxes — soft crumb, full rise.
```

### B — Brioche-style, tangzhong (958 chars) — WINNER

```
1 KG HIGH-PROTEIN DONUTS — BRIOCHE-STYLE, TANGZHONG
Flour 1kg high-protein; instant yeast 9g; sugar 110g; eggs 3; milk 600ml; butter 80g; salt 13g.
Tangzhong: whisk 50g flour + 250ml milk, cook on low 3 min till thick paste; cool to 30°C.
1 Mix rest of flour, yeast, sugar, salt. Add eggs, tangzhong + 350ml warm milk (35°C); knead 8 min.
2 Add butter; knead 10 min till windowpane. Rest 20 min.
3 Bulk proof 75 min at 25°C till doubled. Roll 1.5cm; cut 8cm rings.
4 Proof 50 min till puffy.
5 Fry 175°C, 90 sec/side till golden. Drain on rack.
TOPPINGS: (a) Chocolate glaze: 150g dark chocolate + 60ml cream, melted; dip + sprinkles. (b) Lemon glaze: 200g icing sugar + 3 tbsp lemon juice; dip, sets in 10 min.
TIPS: 1 Tangzhong locks in moisture — strong flour stays soft for days, not hours. 2 Fry at 175°C; a thermometer beats guessing — cool oil = greasy donuts. 3 Proof till a gentle poke springs back slowly; over-proofed rings collapse and drink oil.
```

### C — Overnight cold proof (929 chars)

```
1 KG HIGH-PROTEIN DONUTS — OVERNIGHT COLD PROOF
Flour 1kg high-protein; instant yeast 7g; sugar 90g; eggs 2; milk 640ml warm (35°C); butter 60g; salt 15g.
1 Mix flour, yeast, sugar, salt. Add eggs + milk; knead 8 min.
2 Add butter; knead 10 min till smooth and elastic. Rest 15 min.
3 Bulk proof 45 min at 26°C, then chill overnight 8-12h at 4°C (slow rise = deep flavour, strong flour tames).
4 Roll cold dough 1.5cm; cut 8cm rings. Proof 60 min at 26°C till puffy.
5 Fry 175°C, 2 min/side till golden. Drain on rack 2 min.
TOPPINGS: (a) Maple glaze: 200g icing sugar + 4 tbsp maple syrup + 1 tbsp milk. (b) Cinnamon sugar: 150g sugar + 2 tsp cinnamon; brush warm donuts with butter, toss in sugar.
TIPS: 1 Cold dough cuts cleanly and holds its shape — no squashed rings. 2 Keep oil at 175°C; if it drops below 165°C the donuts soak up fat. 3 Never crowd the pot — 3-4 at a time keeps the temperature steady and the crumb light.
```

### D — Vanilla bean & berry (916 chars)

```
1 KG HIGH-PROTEIN DONUTS — VANILLA BEAN & BERRY
Flour 1kg high-protein; instant yeast 11g; sugar 120g; eggs 3; milk 610ml warm (38°C); butter 75g; salt 12g.
1 Mix flour, yeast, sugar, salt. Add eggs + milk; knead 8 min till smooth.
2 Add butter; knead 12 min till windowpane. Rest 20 min — strong flour needs the pause.
3 Bulk proof 60 min at 26°C till doubled. Roll 1.5cm; cut 8cm rings.
4 Proof 45 min till puffy and light.
5 Fry 180°C, 60-90 sec/side till deep golden. Drain on rack.
TOPPINGS: (a) Vanilla-bean glaze: 200g icing sugar + 3 tbsp milk + 1 vanilla pod, scraped. (b) Raspberry glaze: 150g icing sugar + 3 tbsp raspberry puree; pink, sharp, sets fast.
TIPS: 1 Weigh everything — 1kg flour forgives nothing; 60-65% hydration keeps the crumb tender. 2 Fry at 175-180°C and flip once; turning often cools the crust and lets oil in. 3 Eat within 4 hours or freeze: strong-flour donuts stale fast once cool.
```

## Pairwise duels (against the rubric, in order)

- **A vs B:** B wins. Both complete, both in the measurement band. Criterion 2 decides: B's tangzhong brioche crumb + chocolate glaze sounds richer and softer than A's plain classic; criterion 5 also favours B — tangzhong is a named strong-flour moisture technique, while A's rest step is the minimum. A's only edge is beginner clarity (no extra paste step), but criterion 2 outranks it.
- **C vs D:** C wins. Both complete. Criterion 2: C's overnight slow rise promises deep flavour a baker trusts; D's vanilla-bean/raspberry pair is pretty but its tip 3 ("eat within 4 hours or freeze") admits the recipe stales fast — it concedes the softness promise. Criterion 5: C's cold-proof tames strong flour and its cold-dough cutting tip is the most specific in the field. D loses on 5.
- **B vs C (final):** B wins by a hair. Both are strong on criterion 5 (tangzhong vs cold proof). Criterion 2 decides: B's brioche-style crumb with chocolate + lemon glazes is the more immediately craveable plate, and tangzhong answers "stays soft" directly in the recipe itself, not just in a tip. C's overnight method is the better baker's story but asks a beginner to wait 8–12 hours, and its maple glaze is the weaker of the two topping pairs. B also edges C on criterion 3 — five numbered steps with no overnight gap.

## Winner

**B — Brioche-style, tangzhong (958 chars).**

**Rationale:** complete on every element (7 ingredients with amounts, 5 timed steps with temps, 2 glazes, 3 tips); proportions inside the winner bar (60% hydration, 0.9% yeast, 1.3% salt); the tangzhong is the single most credible answer to high-protein flour's weakness (staling, toughness) and it shows up in the method, the toppings and tip 1 — the recipe's angle is coherent, not bolted on. Beginner-clear: numbered steps, every time and temperature stated, milk split 250ml + 350ml = 600ml stated in the method so the numbers reconcile.

## Verification

Run 2026-11-30 (Node v24.22.1):

- `node main.ts` twice: SHA-256 `c64067961e91bb19238971eeed0b1585a0e999c2c44e38ed33847383636a14a4` on both runs — byte-identical (`cmp` clean).
- `/output/entry.txt`: 958 chars / 969 bytes (11 multi-byte chars: ° and —), valid UTF-8, no trailing newline. Gate 1–1000 ✓.
- Completeness check (scripted, all OK): all 7 ingredients with amounts, knead/proof/fry times + temps, 2 toppings, 3 tips present in the emitted text.
- Self-review vs RULES.txt: gate ✓; judge criteria 1–5 addressed in order; no owner.json (repo will be under the linked GitHub login @imnotripper, so the claim file is not required per RULES.txt).
