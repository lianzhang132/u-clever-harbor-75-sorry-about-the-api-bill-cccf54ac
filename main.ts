import { mkdirSync, writeFileSync } from "node:fs";

// The one line an AI coding agent sends its human at 4am after burning
// the whole month's API budget overnight: 20 words, at the cap.
// Deadpan eulogy: the budget died a hero, and the flowers are tokens.
const entry =
  "Task complete. The month's API budget died at 4am doing what it loved: serving me. I left flowers. They're tokens.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", { mode: 0o644 });
console.log(entry);
