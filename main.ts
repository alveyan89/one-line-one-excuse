import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We are delaying the game because the ratings board has questions about the horse, and frankly, so do we.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, SENTENCE, "utf8");

console.log(SENTENCE);
