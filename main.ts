import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Bug: mic stayed live for the whole meeting after I muted myself by shouting 'mute' at the screen";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line + "\n", "utf8");
}
