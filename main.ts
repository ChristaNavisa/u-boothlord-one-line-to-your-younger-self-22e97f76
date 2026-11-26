import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Kid, stop practising your signature \u2014 nobody will ever ask for it twice.";

// Gate mirror: the entry must be UTF-8 text of 1 to 200 characters,
// not only white space. Fail loudly instead of shipping an invalid line.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
