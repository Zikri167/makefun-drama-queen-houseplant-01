import { mkdirSync, writeFileSync } from "node:fs";

const line: string =
  "I played dead after 14 days unwatered to test you; you replaced me with a candle, watered it, and held its funeral. Mine is still pending.";

const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  throw new Error(`entry length out of range: ${chars}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
