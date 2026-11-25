// One-Liner Laugh Lab — u-suroso-69-one-liner-laugh-lab-6ccf3aae
// Writes one short funny line: the excuse a robot vacuum gives after eating a sock.
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text, 1-200 characters,
// not only whitespace. Written from scratch with Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't eat your sock — I conducted an unscheduled fiber inspection, and frankly, it failed the taste test.";

export function validate(text: string): void {
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} chars, over the 200-char gate`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Never rmSync the output dir itself: the grader bind-mounts it.
// Only create it (recursive) and write the file inside.
mkdirSync(outputDir, { recursive: true });
validate(ENTRY);
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to ${join(outputDir, "entry.txt")}`);
