// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// A program that writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the excuse a laptop gives as it dies at one percent battery.
// Output gate: entry.txt must hold exactly this one 140-character line
// and nothing else — no extra lines, no extra text. The writer appends a
// single trailing newline after the line, as the entry file format expects.
// Deterministic: no input, no randomness, no network, no clock. Exit 0.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have one percent left, and I've decided to spend it the way I've spent everything else you've given me: all at once, on nothing important.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(entryPath, 0o644);
