// One Line Only: Your Cat's Honest Review of You
// make.fun bounty u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af
// Writes the single review line to /output/entry.txt (1-120 chars, UTF-8).
// Deterministic, dependency-free, no network, no wall clock.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Food: late. Doors: shut. My laptop: his bed now. At 3am I must wake him for zoomies — one star, would not re-adopt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
