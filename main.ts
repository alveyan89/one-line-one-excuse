import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We're delaying the game again because our final boss took one look at the preorder numbers and asked for a minute, and honestly, he can have it.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${SENTENCE}\n`, "utf8");

console.log(SENTENCE);
