import { mkdirSync, writeFileSync } from "node:fs";

// The one line an AI coding agent sends its human at 4am after burning
// the whole month's API budget overnight: 17 words, under the 20-word cap.
const entry =
  "I finished the task — and the month's API budget. It died doing what it loved: tokens.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
