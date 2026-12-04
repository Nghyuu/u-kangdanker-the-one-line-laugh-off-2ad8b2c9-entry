// Entry 3 for "The One-Line Laugh-Off" — a single original funny line.
// The program prints one joke to /output/entry.txt and nothing else.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The joke itself: written fresh for this entry, one sentence.
const LINE =
  "I muted the family group chat, and now my mom texts me screenshots of it to ask why I'm ignoring her.";

// Resolve our own folder from this file's location, never from cwd.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const charCount = [...LINE].length;
if (charCount < 1 || charCount > 200 || LINE.trim().length === 0) {
  throw new Error(`line must be 1-200 characters, got ${charCount}`);
}

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}
