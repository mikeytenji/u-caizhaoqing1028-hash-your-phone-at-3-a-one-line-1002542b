import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const LINE =
  "With my last 3%, I confess I autocorrect your boss to 'Babe' and hit send just to feel something.";

function outputDir(): string {
  const raw = process.env.MAKEFUN_OUTPUT_DIR;
  if (raw && raw.trim().length > 0) {
    return isAbsolute(raw) ? resolve(raw) : resolve(process.cwd(), raw);
  }
  return resolve("/output");
}

function main(): void {
  const line = LINE.trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry line length ${line.length} outside 1-140`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One dying-phone confession, one sentence: terminal punctuation, no doubled spaces.
  if (!/[.!?]$/.test(line) || line.includes("  ")) {
    throw new Error("entry must be one clean sentence");
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
  console.log(`wrote entry.txt (${line.length} chars) to ${dir}`);
}

main();
