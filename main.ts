// Entry: a wallet's one-line Yelp review of its owner (max 199 characters).
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★☆☆☆☆ He opened me for 'just parking' and somehow funded tacos, a parking ticket, and a tip for the man who wrote it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
