import { mkdirSync, writeFileSync } from "node:fs";

const text: string =
  "You haven't watered me in days, darling — I'm not wilting, I'm fainting theatrically, leaf by leaf, awaiting my rescue scene.";

const length: number = [...text].length;

if (length < 1 || length > 140) {
  console.error(`Invalid entry length: ${length}`);
  process.exit(1);
}

if (text.includes("\n") || text.includes("\r")) {
  console.error("Entry must be a single line");
  process.exit(1);
}

if (text !== text.trim()) {
  console.error("Entry must not have leading or trailing whitespace");
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath: string = outputDir + "/entry.txt";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, text + "\n", "utf8");

console.log(text);
process.exit(0);
