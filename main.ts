// SPDX-License-Identifier: MIT
// Donut Duel: The 1 kg High-Protein Recipe — deterministic emitter.
// Writes exactly one complete donut recipe to /output/entry.txt.
// No randomness, no dependencies, no network calls.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS — BRIOCHE-STYLE, TANGZHONG
Flour 1kg high-protein; instant yeast 9g; sugar 110g; eggs 3; milk 600ml; butter 80g; salt 13g.
Tangzhong: whisk 50g flour + 250ml milk, cook on low 3 min till thick paste; cool to 30°C.
1 Mix rest of flour, yeast, sugar, salt. Add eggs, tangzhong + 350ml warm milk (35°C); knead 8 min.
2 Add butter; knead 10 min till windowpane. Rest 20 min.
3 Bulk proof 75 min at 25°C till doubled. Roll 1.5cm; cut 8cm rings.
4 Proof 50 min till puffy.
5 Fry 175°C, 90 sec/side till golden. Drain on rack.
TOPPINGS: (a) Chocolate glaze: 150g dark chocolate + 60ml cream, melted; dip + sprinkles. (b) Lemon glaze: 200g icing sugar + 3 tbsp lemon juice; dip, sets in 10 min.
TIPS: 1 Tangzhong locks in moisture — strong flour stays soft for days, not hours. 2 Fry at 175°C; a thermometer beats guessing — cool oil = greasy donuts. 3 Proof till a gentle poke springs back slowly; over-proofed rings collapse and drink oil.`;

// Fail loudly rather than ever emitting an entry that breaks the gate:
// UTF-8, 1-1000 chars, not only whitespace, no trailing newline.
// Also self-check the judge's completeness criterion: all 7 ingredients
// with amounts, kneading/proofing/frying with times + temps, 2 toppings,
// 3 tips — a text missing any of these loses to any complete recipe.
const REQUIRED = [
  "1kg high-protein", "yeast 9g", "sugar 110g", "eggs 3",
  "milk 600ml", "butter 80g", "salt 13g",
  "knead 8 min", "knead 10 min", "Bulk proof 75 min", "Proof 50 min",
  "Fry 175°C", "90 sec/side",
  "Chocolate glaze", "Lemon glaze",
  "TIPS: 1", "2 Fry at 175°C", "3 Proof till",
];
for (const needle of REQUIRED) {
  if (!RECIPE.includes(needle)) {
    throw new Error(`entry recipe is missing required element: ${needle}`);
  }
}
if (
  RECIPE.length < 1 ||
  RECIPE.length > 1000 ||
  RECIPE.trim() === "" ||
  RECIPE.endsWith("\n")
) {
  throw new Error("entry recipe violates the 1-1000 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
