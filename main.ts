// make.fun entry: Your Houseplant's One-Line Review of You
// Writes one review line (<=199 chars) to /output/entry.txt.
// Node 22, no network at run time: the text ships in this file.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Annual review: waters me like a monsoon, then forgets me for three weeks. I have lived on spite and one sunbeam since March. Two stars — one of them is for the pot.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");

// Read back and require byte equality before exiting.
const back = readFileSync(outPath, "utf8");
if (back !== REVIEW) {
  throw new Error("entry.txt round-trip mismatch");
}
const chars = [...REVIEW].length;
if (chars < 1 || chars > 199) {
  throw new Error(`review is ${chars} characters, must be 1-199`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("review is only whitespace");
}
console.log(`wrote ${chars} chars to ${outPath}`);
