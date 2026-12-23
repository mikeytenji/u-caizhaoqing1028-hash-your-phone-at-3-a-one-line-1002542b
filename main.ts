// phone-at-3am: one confession, one line, nothing else.
//
// The bounty asks for a single line about your phone at 3 a.m.,
// capped at 140 characters. This program holds that line, checks it
// against every rule before touching disk, and writes it out as
// entry.txt inside whatever output directory the runner provides.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Battery dying, one reckless text to the boss, and
// the small nihilistic thrill of sending it just to feel something.
const CONFESSION =
  "With my last 3%, I confess I sent your boss 'night, Babe' just to feel something.";

const MAX_LENGTH = 140;

function fail(reason: string): never {
  console.error(`phone-at-3am: refusing to write entry: ${reason}`);
  process.exit(1);
}

function checkLine(line: string): void {
  if (line.length === 0) {
    fail("the line is empty");
  }
  if (line.length > MAX_LENGTH) {
    fail(`the line is ${line.length} characters, over the ${MAX_LENGTH} cap`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("the line must stay on a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const endings = line.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(line)) {
    fail("the line must be exactly one sentence");
  }
  if (line !== line.trim()) {
    fail("the line carries stray leading or trailing whitespace");
  }
  // No tabs or control characters sneaking into the confession.
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      fail("the line contains a tab or control character");
    }
  }
}

function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  checkLine(CONFESSION);
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, CONFESSION + "\n", "utf8");
  console.log(
    `phone-at-3am: wrote ${CONFESSION.length}-character line to ${target}`,
  );
}

main();
