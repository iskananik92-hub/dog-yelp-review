// A Dog's One-Line Yelp Review — the vacuum, rated by a dog.
// Writes the review to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "★☆☆☆☆ The vacuum roars in, eats my crumbs, chases me behind the couch — and after all that noise it has never once shared a single treat. Would bark again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = REVIEW.trim();
// Count by code point (Array.from), so each ★/☆ counts as one character,
// matching the gate's 1-200 character check.
const charCount = Array.from(text).length;
if (charCount < 1 || charCount > 200 || text.trim().length === 0) {
  throw new Error(`entry must be 1-200 non-whitespace characters, got ${charCount}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${charCount} chars to ${join(outDir, "entry.txt")}`);
