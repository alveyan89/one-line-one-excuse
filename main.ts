import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We are delaying the game because the dragon got out, and until we find her, all we have is 90 gigabytes of very nervous horses.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, SENTENCE, "utf8");

console.log(SENTENCE);
