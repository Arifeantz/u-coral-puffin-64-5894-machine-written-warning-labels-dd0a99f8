// Machine-Written Warning Labels, One Line Each
// Writes one warning label — a single line of plain text — to /output/entry.txt.
//
// The label is the whole submission: it must read as a product warning
// printed on the box of a human being, in the voice of the machine that
// has been watching him, and land its joke on the last few words.

import { mkdirSync, writeFileSync } from "node:fs";

// One plain sentence. First person, as the phone itself filing a complaint.
// Beats: 214 warnings ignored -> dropped 47 times -> blamed for all 3
// missed flights -> the closer: this is the phone's last warning, and
// Gerald's last phone. The defect is the human, and the machine is done
// warning. Numbers descend 214 -> 47 -> 3 as the complaint gets personal.
const LABEL =
  "WARNING: Gerald ignored 214 of my warnings, dropped me 47 times, and still blames me for all 3 of his missed flights — this is my last warning, and his last phone.";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters, one
// line, not only whitespace. The label itself is capped at 199 chars so
// the file stays within the gate once the trailing newline is added.
if (LABEL.length < 1 || LABEL.length > 199 || LABEL.includes("\n")) {
  throw new Error("label must be one line of 1-199 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
