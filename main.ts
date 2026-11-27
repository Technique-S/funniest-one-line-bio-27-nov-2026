// Entry point: validate the judged one-line dating-app bio, then write it to /output/entry.txt.
// A post-write read-back keeps the output honest if the platform copies bytes differently.
// The module owns the text and its gate check; this driver only validates and persists it.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { BIOS, validate } from "./bio.ts";

function main(): void {
  const line = BIOS[0];
  const n = validate(line);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, line, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== line) {
    throw new Error("entry.txt did not round-trip the validated bio");
  }
  if (written.includes("\n") || written.includes("\r")) {
    throw new Error("the bio must stay on a single line");
  }
  console.log("wrote " + target + " (" + n + " characters)");
}

main();
