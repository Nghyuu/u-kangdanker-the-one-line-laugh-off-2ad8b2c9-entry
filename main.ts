// One-Line Laugh-Off entry.
// Writes exactly one funny line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No trailing newline: the file holds only the line itself.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The output directory is created, never removed: the grader owns it and
// runs as a different user, so deleting or re-permissioning it would fail.
// Only the output file itself is chmodded, and only inside a try/catch.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "I asked the barista for something strong, so she handed me her resignation letter.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Permissions are best-effort on filesystems that do not support them.
}
