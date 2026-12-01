// Pitch the 1 kg High-Protein Pizza — make.fun entry.
// Writes one short pitch for the 1 kg high-protein pizza recipe to
// /output/entry.txt (gate: UTF-8 text, 1-600 characters).
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "One kilo of pizza, 120 g of protein — and it still tastes like pizza. " +
  "Mix 300 g Greek yogurt with 300 g self-raising flour for a soft, chewy " +
  "crust with no yeast and no waiting. Spread 200 g tomato passata, add " +
  "150 g low-fat mozzarella that melts and pulls, then 150 g shredded " +
  "chicken breast and turkey pepperoni, oregano and chilli flakes. Thirty " +
  "minutes in a 220°C home oven and the tray comes out golden and bubbling " +
  "— four slices, about 30 g of protein each. No protein powder, no weird " +
  "flour, nothing you can't buy at a normal supermarket. Bake the whole " +
  "kilo tonight and still hit your macros.";

if (PITCH.length < 1 || PITCH.length > 600) {
  throw new Error(`pitch is ${PITCH.length} characters, must be 1-600`);
}
if (!PITCH.trim()) throw new Error("pitch is only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote /output/entry.txt (${PITCH.length} characters)`);
