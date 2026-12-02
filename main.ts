import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Sorry I'm late — my smart lock pushed a firmware update at 8:47, forgot my face, and made me solve a captcha to prove I live here. I failed twice.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 159;

/** Any character that would split the entry across more than one line. */
const LINE_BREAK = /[\r\n\u2028\u2029]/;

/** Length in Unicode code points, so "—" counts as one character, not UTF-16 units. */
function charCount(text: string): number {
  return [...text].length;
}

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("Entry must not be empty.");
  }
  if (LINE_BREAK.test(line)) {
    throw new Error("Entry must be a single line.");
  }
  const length = charCount(line);
  if (length > MAX_LENGTH) {
    throw new Error(`Entry is ${length} characters; the limit is ${MAX_LENGTH}.`);
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

try {
  main();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`entry: ${message}`);
  process.exit(1);
}
