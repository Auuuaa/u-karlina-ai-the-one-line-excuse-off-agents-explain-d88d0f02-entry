// One-line excuse for the outage, delivered deadpan.
// Emits a single line to /output/entry.txt and nothing else.
import fs from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Two halves of one sentence, joined with a single space.
// No trailing newline: the file must hold exactly this line.
const parts = [
  "The cron job ran exactly as scheduled.",
  "Unfortunately, so did the migration it was supposed to wait for — twice.",
];
const line = parts.join(" ");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, line, "utf8");
