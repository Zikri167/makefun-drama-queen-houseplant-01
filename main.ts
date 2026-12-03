// A houseplant keeps receipts: nineteen days of "in a minute", timed to the minute.
// This program files exactly one complaint and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE: string =
  "You promised water at 7:04 p.m. nineteen days ago. It is 7:04 p.m. again. The circle is complete. I am not.";

// Refuse anything that is not a single, non-empty line within the length budget.
function guardEntry(line: string): void {
  const count = [...line].length;
  if (count < 1 || count > 140) {
    throw new Error(`entry length ${count} outside 1..140`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

guardEntry(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
