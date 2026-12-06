// Quantum One-Liner Sprint — make.fun bounty entry
// A quantum computer, in one line, on the dread of being measured.
// All paths are resolved relative to this script file, never process.cwd().
// The program writes only into MAKEFUN_OUTPUT_DIR — never into its own directory,
// and never deletes anything.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Being observed is my worst nightmare — one glance and I collapse from infinite possibilities into one very disappointing answer.";

const MAX_CHARS = 270;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }

  const line = LINE.trim();
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `Line must be 1–${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be exactly one line");
  }

  // Create the output directory if missing; never delete it.
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

main();
