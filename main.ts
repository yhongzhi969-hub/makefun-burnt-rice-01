import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Save the burnt rice in exactly three short steps: stop the scorch,
// lift only the clean top layer, then steam off the burnt smell.
const steps = [
  "1. Take the pot off the heat at once and set it, still lidded, on a cold wet towel for 2 minutes; do not stir or scrape.",
  "2. With a wide spoon, lift only the pale top layer into a clean bowl, stopping well above the dark crust so no charred bits come with it.",
  "3. Lay a slice of plain bread on the rice, cover with a clean damp cloth for 5 minutes to absorb the burnt smell, remove the bread, fluff once with a fork and serve.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), steps + "\n", "utf8");
