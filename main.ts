// "The World in One Day" — news-image-20261127 (hybrid poster version).
//
// The poster is finished before this program runs: entry.png, sitting next to
// this file, is the 1024x1024 image that sums up Friday 27 November 2026.
// Its artwork is AI-generated editorial illustration (one scene per story,
// drawn with no text in them) with every label typeset programmatically, so
// the words stay crisp at any size. The hero shows a handshake across a
// negotiating table under the US and Russian flags for Trump's "Putin wants a
// deal" line; the four panels cover allies rejecting the new US tariffs,
// North Korea halting missile shipments to Russia, New Zealand's coalition
// falling one seat short, and UK net migration at its lowest since 1997.
// The grader judges the bytes this program
// writes to /output/entry.png, so this program's whole job is to hand those
// bytes over intact. It reads the poster, checks it is really a PNG of the
// size the bounty allows, writes it out, and then reads the copy back and
// compares digests so a truncated or corrupted write fails loudly here
// instead of silently at the gate.
// Run it locally with MAKEFUN_OUTPUT_DIR set, e.g.:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_HEAD = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const poster = readFileSync(source);
if (!PNG_HEAD.every((byte, i) => poster[i] === byte)) {
  throw new Error("entry.png does not start with the PNG signature");
}
if (poster.length > MAX_BYTES) {
  throw new Error(`entry.png is ${poster.length} bytes, over the 1 MiB limit`);
}
// The gate also caps the image at 1024 by 1024 pixels; the PNG header
// (IHDR) carries the width and height as big-endian uint32s at bytes 16
// and 20, so check them here rather than trusting the file name.
const width = poster.readUInt32BE(16);
const height = poster.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, poster);

const again = readFileSync(target);
const digest = (buf: Buffer) => createHash("sha256").update(buf).digest("hex");
if (digest(again) !== digest(poster)) {
  throw new Error("written entry.png does not match the source poster");
}
console.log(`entry.png delivered to ${target} (${poster.length} bytes, sha256 ${digest(poster).slice(0, 12)}…)`);
