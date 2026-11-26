// The Self-Checkout Is Judging You — make.fun one-liner entry.
// Writes one funny line in the voice of a smug self-checkout machine
// to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Twelve yoghurts and no spoon. Bold. I've flagged your basket as 'a cry for help.'";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "./output";
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  console.log(`wrote ${target} (${LINE.length} chars)`);
}

main();
