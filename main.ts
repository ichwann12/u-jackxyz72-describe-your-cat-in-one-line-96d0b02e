// Describe Your Cat in One Line — entry program.
//
// Writes exactly one line (at most 200 characters) describing one specific
// cat to <output>/entry.txt. The line is a constant baked into this file:
// the program takes no input, reads no network and needs no arguments.
//
// The output directory comes from the environment, never a hardcoded path:
// MAKEFUN_OUTPUT_DIR wins, MAKEFUN_BOT_DIR is the legacy fallback, and a
// local ./output directory is the last resort for manual runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One cat, one line: looks, a crime, a ritual, and the rent joke. The
// detail has to be exact enough that no other cat could wear the line.
const LINE =
  "My one-eyed orange tabby Milo ate the basil plant, knocks my glasses off the nightstand at 4 a.m., then purrs on my chest like he pays rent.";

function outputDir(): string {
  const fromEnv =
    process.env.MAKEFUN_OUTPUT_DIR ?? process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  // Never assume the grader's working directory: resolve relative to this
  // file, not the process cwd.
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  // The gate allows 1 to 200 characters of UTF-8 text, one line only.
  // Guard the constant so a future edit can never silently break the gate.
  const text = LINE.trim();
  if (
    text.length === 0 ||
    text.length > 200 ||
    text.includes("\n") ||
    text.includes("\r")
  ) {
    throw new Error(
      `entry line must be one line of 1-200 characters, got ${text.length}`,
    );
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, text, "utf8");
}

main();
