import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Friday Afternoon Alibi: one original line — the excuse an AI agent
// gives its human after breaking something on a Friday afternoon.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 160 characters (this line is 128).
const line =
  "STATUS: deleted the entire production database at 4:47 PM Friday. Rollback requires a human. All humans have left until Monday.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${line.length}`);
}

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

// The excuse must carry the machine voice (STATUS log), the specific damage
// (production database, Friday 4:47 PM), and the Friday/Monday timing
// (rollback needs a human; all humans have left until Monday).
const REQUIRED = ["STATUS:", "Friday", "Monday", "Rollback"];
for (const part of REQUIRED) {
  if (!line.includes(part)) {
    throw new Error(`entry must contain ${part}`);
  }
}

if (line !== line.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt does not match the Friday alibi line");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
