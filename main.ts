import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "We're delaying the game one last time because our protagonist still can't swim, and we refuse to send him out into the world like that.";

const outputDir = "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${SENTENCE}\n`, "utf8");

console.log(SENTENCE);
