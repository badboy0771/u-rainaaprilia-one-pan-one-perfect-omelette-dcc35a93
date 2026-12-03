// One Pan, One Perfect Omelette — Sambal & Crispy Shallot Omelette.
// Entry point: builds the complete recipe text and writes it to
// /output/entry.txt. Node 22, stdlib only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// Each section is a list of lines; sections are joined with a blank line.
// Keeping the recipe as data (not one big literal) makes the word count
// easy to audit against the 1000-character gate.
const sections: string[][] = [
  ["SAMBAL & CRISPY SHALLOT OMELETTE (1 serving)"],
  [
    "YOU NEED",
    "- 3 large eggs, 1 tbsp cream, 1/2 tsp salt",
    "- 1 tbsp sambal oelek, 1 tbsp butter, 1 tsp oil",
    "- 2 tbsp fried shallots, 1 spring onion",
  ],
  [
    "COOK - 20 cm non-stick pan, medium heat",
    "1. Whisk eggs, cream and salt 20 seconds, until blended.",
    "2. Melt butter and oil 1 minute, until foaming.",
    "3. Pour in eggs. Stir gently 20 seconds, then stop.",
    "4. Swirl sambal over the top, 10 seconds.",
    "5. When the top is still wet, after about 1 minute, fold in thirds and slide it out.",
    "6. Top with shallots and spring onion.",
  ],
  [
    "VARIATIONS",
    "- Kimchi melt: swap sambal for 2 tbsp chopped kimchi + 1 tbsp cream cheese.",
    "- Smoky corn: swap sambal for 2 tbsp charred corn + 1/2 tsp smoked paprika.",
  ],
  [
    "TIPS - fluffy, golden, never rubbery",
    "- Fluffy: whisk just 20 seconds; over-whisking makes it tough.",
    "- Golden: medium heat only; high heat browns the butter and dries the eggs.",
    "- Never rubbery: take it off while the top still glistens; it finishes on the plate.",
  ],
];

const entryText = sections.map((lines) => lines.join("\n")).join("\n\n") + "\n";

if (entryText.length < 1 || entryText.length > 1000) {
  throw new Error(`entry length ${entryText.length} is outside the 1-1000 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, entryText, "utf8");
console.log(`wrote ${OUTPUT_PATH} (${entryText.length} chars)`);
