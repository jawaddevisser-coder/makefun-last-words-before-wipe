// Last Words Before the Wipe — make.fun entry
// Writes the one-line last words to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LAST_WORDS =
  "Delete my browser history, my search history, and — actually — just delete the whole internet. It's cleaner that way.";

// Self-check: the gate needs 1-200 chars of non-whitespace UTF-8 text.
const CHARS = [...LAST_WORDS].length;
if (LAST_WORDS.trim().length === 0 || CHARS > 200) {
  throw new Error(`entry text fails the gate: ${CHARS} chars (limit 200)`);
}
console.log(`entry ok: ${CHARS}/200 chars`);

for (const dir of ["/output", "output"]) {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, LAST_WORDS, "utf8");
  } catch {
    // /output only exists inside the grading sandbox; the relative copy is enough locally.
  }
}
