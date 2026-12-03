import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I played dead after 14 days unwatered. You held a funeral — for the fern, who is alive, watered, and gave the eulogy. I took notes.";

function attemptWrite(targetPath: string): boolean {
  try {
    const parentDir = dirname(targetPath);
    mkdirSync(parentDir, { recursive: true });
    writeFileSync(targetPath, ENTRY, "utf8");
    return true;
  } catch {
    return false;
  }
}

const primaryPath = "/output/entry.txt"; // preferred location required by the runner
const secondaryPath = "./output/entry.txt";
const lastResortPath = "./entry.txt";

if (!attemptWrite(primaryPath)) {
  if (!attemptWrite(secondaryPath)) {
    writeFileSync(lastResortPath, ENTRY, "utf8");
  }
}
