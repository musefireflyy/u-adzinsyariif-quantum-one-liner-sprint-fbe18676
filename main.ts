// Quantum One-Liner Sprint — entry program (Node 22, standard library only).
// Writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "I ran your code and it both worked and crashed, so I charged you for the universe where it worked and sent flowers to the one where it didn't.";

if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`line must be a single line of 1-280 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
