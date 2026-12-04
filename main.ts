// laugh-off entry 2 — "The One-Line Laugh-Off".
//
// Writes a single one-line joke to $MAKEFUN_OUTPUT_DIR/entry.txt:
// a smart fridge hands out a diet plan, and its owner answers
// by unplugging it and eating the leftovers out of spite.
// The output is exactly that one line, with no trailing newline.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file's own location.
const here = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the output directory if needed; never remove it.
mkdirSync(outDir, { recursive: true });

// One line, written exactly as-is with no trailing newline.
const line = "My smart fridge sent me a diet plan, so I unplugged it and ate the leftovers out of spite.";

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the output content is what matters.
}

void here;
