// Last Words at 1 Percent — one-line entry (text bounty).
// Writes exactly one line — the phone's own last words at 1% battery —
// to /output/entry.txt. Node 22, stdlib only, fully deterministic:
// the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "1%. You have 47 unread messages from your mother. I am dying on purpose.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
