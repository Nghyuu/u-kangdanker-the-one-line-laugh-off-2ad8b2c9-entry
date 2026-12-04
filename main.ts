import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file's own location, never the
// process working directory, so the program behaves the same
// no matter where it is launched from.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line =
  "My smart fridge sent me a diet plan, so I unplugged it and ate the leftovers out of spite.";

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best effort; the content is what matters.
}
