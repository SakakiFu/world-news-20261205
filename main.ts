// Entry point for the 5 December 2026 world-news image.
//
// Self-contained: it reads entry.png from the same directory as this file,
// validates it, and copies it to $MAKEFUN_OUTPUT_DIR. It reads nothing
// outside this directory, touches no network, and never invokes any
// external renderer.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  console.error(`main.ts: entry.png not found next to main.ts (${source})`);
  process.exit(1);
}

const bytes = readFileSync(source);
const size = statSync(source).size;

if (size > 1024 * 1024) {
  console.error(`main.ts: entry.png is ${size} bytes, over the 1 MiB limit`);
  process.exit(1);
}

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  console.error("main.ts: entry.png is not a valid PNG file");
  process.exit(1);
}

// IHDR chunk: bytes 16-19 are the width, bytes 20-23 are the height.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  console.error(`main.ts: entry.png is ${width}x${height}, expected 1024x1024`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
console.log(`main.ts: copied entry.png (${size} bytes) to ${target}`);
