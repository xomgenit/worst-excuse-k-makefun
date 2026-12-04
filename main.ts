// The Worst Excuse for Replying k to a Three-Paragraph Message
// Writes the one-line excuse to /output/entry.txt for the judge.

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I read all three paragraphs twice, wrote four back, deleted them for being too much, wrote one honest line, deleted it for being too little, and by then my thumb — unpaid since 2019 — had clocked out, left a sticky note saying 'handle it,' and sent you its resignation: k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse);
