import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We're delaying the game another year because the soundtrack deserves a better game.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, SENTENCE, "utf8");

console.log(SENTENCE);
