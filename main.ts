// Restart Required to Update: The Honest One-Line Popup
// make.fun competition: u-bryanphan-restart-required-to-update-the-honest-one-38780de7
//
// Writes one brutally honest "Restart Required to Install Updates" popup line
// to /output/entry.txt. The gate requires UTF-8 text of 1 to 199 characters,
// not only white space. The line below is 184 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "Restart required to install updates. Your 40 unsaved tabs, the essay due in an hour, and your last shred of patience close in 5 minutes. 'Remind me later' is decorative. It always was.";

// Enforce the gate ourselves: /output/entry.txt must be UTF-8 text of
// 1 to 199 characters, not only white space. Fail loudly instead of
// shipping an invalid entry.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 199 || /^\s*$/.test(ENTRY)) {
  throw new Error(`entry violates the 1-199 character gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
process.stdout.write(ENTRY + "\n");
