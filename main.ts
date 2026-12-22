import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const text =
  "u up? it's your mug. empty since 11:04, watching you sip water like we never met. refill me before i tell the plant everything.";

if (text.length < 1 || text.length > 160) {
  throw new Error("entry text must be 1-160 characters");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", text + "\n", { mode: 0o644 });
