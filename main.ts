// One line for a phone at 3 a.m. — the whole entry, nothing else.
//
// The bounty asks for a single line, so this program guards that
// promise before writing anything: the text must be present, short
// enough, physically one line, and finished with exactly one piece
// of sentence-ending punctuation. Only then does it land on disk.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "With my last 3%, I confess I sent your boss 'night, Babe' just to feel something.";

const MAX_LENGTH = 140;
const NEWLINE = String.fromCharCode(10);
const CARRIAGE = String.fromCharCode(13);

function fail(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

function inspectCandidate(candidate: string): void {
  if (candidate.length === 0) {
    fail("the line is empty");
  }
  if (candidate.length > MAX_LENGTH) {
    fail("the line runs past " + MAX_LENGTH + " characters");
  }
  if (candidate.trim() !== candidate) {
    fail("whitespace clings to one of the edges; trim it before submitting");
  }
  // The dying battery is the whole scene: without the last 3% the
  // confession loses its reason to exist, so refuse any drift here.
  if (!candidate.includes("3%")) {
    fail("the line must keep its last 3% of battery");
  }
  if (candidate.includes(NEWLINE) || candidate.includes(CARRIAGE)) {
    fail("the entry must stay on one physical line");
  }
  for (const glyph of candidate) {
    const code = glyph.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      fail("a control character slipped into the text");
    }
  }
  const closers = [".", "!", "?"];
  const finalGlyph = candidate.charAt(candidate.length - 1);
  if (!closers.includes(finalGlyph)) {
    fail("the line needs sentence-ending punctuation at the end");
  }
  const body = candidate.slice(0, candidate.length - 1);
  for (const glyph of body) {
    if (closers.includes(glyph)) {
      fail("only the final character may end a sentence");
    }
  }
}

function outputDirectory(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment && fromEnvironment.length > 0) {
    return fromEnvironment;
  }
  return "/output";
}

inspectCandidate(confession);

const destination = outputDirectory();
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), confession + NEWLINE, "utf8");
console.log("wrote entry.txt (" + confession.length + " characters)");
