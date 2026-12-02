// Drama Queen Houseplant — entry writer.
// Writes one dramatic complaint line, in the voice of a houseplant
// nobody has watered, to /output/entry.txt.
// Node 22, standard library only, deterministic and offline.

import { mkdir, writeFile } from "node:fs/promises";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = "/output/entry.txt";

// The plant's grievance: the owner hides behind the myth that this
// plant thrives on neglect, then spends his water on an appliance.
// The plant narrates its own funeral from the windowsill.
const LINE =
  "He says I thrive on neglect, then misted the air fryer. I watched my own funeral catering from the windowsill.";

async function main(): Promise<void> {
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`entry length out of range: ${LINE.length}`);
  }
  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_PATH, LINE, "utf8");
}

await main();
