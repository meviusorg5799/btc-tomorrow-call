// BTC Tomorrow: Sharpest Price Call Wins
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR else /output).
// Node 22 stdlib only. The entry text lives in entry.txt beside this script.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${join(outDir, "entry.txt")}`);
