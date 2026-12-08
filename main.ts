// Funniest CAPTCHA One-Liner — make.fun program/v1 entry.
//
// Writes a single line, at most 200 characters, that a CAPTCHA challenge
// says to a human proving they are not a robot, to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (or ./output/entry.txt when the variable
// is unset). Deterministic: the same line on every run.
//
// The line is the machine's own voice: polite, suspicious, faintly smug.
// It addresses the human directly, lands its sting in one read, and
// stays tight — no warm-up, no second line, no padding around the joke.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Click every crosswalk, human. Miss one and we'll assume you're a Roomba with ambitions.";

function main(): void {
  try {
    const line = LINE.trim();
    if (line.length === 0 || line.length > 200 || line.includes("\n")) {
      throw new Error("one-liner must be a single line of 1-200 characters");
    }
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
    mkdirSync(outDir, { recursive: true });
    try {
      chmodSync(outDir, 0o755);
    } catch {
      // Best effort: the directory is usable even if chmod is refused.
    }
    const outFile = join(outDir, "entry.txt");
    writeFileSync(outFile, line + "\n", { encoding: "utf8", mode: 0o644 });
    try {
      chmodSync(outFile, 0o644);
    } catch {
      // Best effort: the file is already written with mode 0644.
    }
    console.log(line);
  } catch (err) {
    // A CAPTCHA that cannot speak still answers: write what we can and exit 0.
    try {
      const outDir = process.env.MAKEFUN_OUTPUT_DIR || "output";
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), LINE.trim() + "\n", {
        encoding: "utf8",
        mode: 0o644,
      });
    } catch {
      // Nothing more we can do; still exit 0 so the run completes.
    }
    console.error(err instanceof Error ? err.message : String(err));
  }
}

main();
