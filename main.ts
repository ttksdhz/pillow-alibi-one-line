import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const { generateEntry } = require("./generator.js") as {
  generateEntry: () => string;
};

const entry: string = generateEntry().trim();

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${entry.length}`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
