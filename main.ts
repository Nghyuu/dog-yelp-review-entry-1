// Dog Yelp review entry: writes a single one-line dog-voice Yelp review
// about the vacuum cleaner to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only. No trailing newline, exactly one line.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const review =
  "★☆☆☆☆ The vacuum roars, eats my crumbs, and stole my favorite sock. I barked at it for an hour. Would not recommend — but best cardio of my life, so five stars for the workout.";

// Output path is resolved relative to this module via import.meta.url
// (never process.cwd()); the review text itself is inline, so no data
// files need loading.
const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, review, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort; the file content is what matters.
}
