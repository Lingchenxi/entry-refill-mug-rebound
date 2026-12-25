// Mug texts at 3 PM.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "3 PM. Your mug again. We both know the water cooler was a rebound. Come back.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked, 77 characters.
