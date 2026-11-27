// "The World in One Day" — news-image-20261127 (hybrid poster version).
//
// entry.png, next to this file, is the finished poster: a 1024x1024 image
// summing up Friday 27 November 2026. Its panels pair AI-generated
// editorial illustrations with programmatically typeset text, so the
// pictures carry the mood and every word stays crisp: a handshake across
// a negotiating table under the US and Russian flags for Trump's "Putin
// wants a deal" line, then allies rejecting the new US tariffs, North
// Korea halting missile shipments to Russia, New Zealand's coalition
// falling one seat short, and UK net migration at its lowest since
// 1997, over a ticker of the day's other stories.
//
// The grader judges the bytes this program writes to /output/entry.png,
// so the job here is to hand those bytes over intact — and to prove,
// before writing anything, that the file on disk really is the poster
// the bounty allows. The checks below therefore go further than a size
// test: the PNG signature must match, the IHDR dimensions must be
// exactly 1024x1024 (the bounty fixes the canvas, it does not merely
// cap it), and the chunk table must walk cleanly from IHDR to the IEND
// trailer at the very end of the file, so a truncated or spliced poster
// fails loudly here instead of silently at the gate. After the copy is
// written it is read back and its SHA-256 compared with the source.
//
// Run it locally with MAKEFUN_OUTPUT_DIR set, e.g.:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1024 * 1024;
const CANVAS = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const poster = readFileSync(join(here, "entry.png"));

if (!SIGNATURE.every((byte, i) => poster[i] === byte)) {
  throw new Error("entry.png does not start with the PNG signature");
}
if (poster.length > MAX_BYTES) {
  throw new Error(`entry.png is ${poster.length} bytes, over the 1 MiB limit`);
}

// The first chunk after the signature must be IHDR with a 13-byte
// payload; anything else is not a well-formed PNG, whatever the
// dimension fields happen to say.
if (poster.readUInt32BE(8) !== 13 || poster.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png does not open with a 13-byte IHDR chunk");
}

// IHDR is always the first chunk: its width and height are big-endian
// uint32s at bytes 16 and 20 of the file.
const width = poster.readUInt32BE(16);
const height = poster.readUInt32BE(20);
if (width !== CANVAS || height !== CANVAS) {
  throw new Error(`entry.png is ${width}x${height}, not the required ${CANVAS}x${CANVAS}`);
}

// Walk the chunk table: 4 bytes of length, 4 of type, the data, then a
// 4-byte CRC. The walk must land exactly on the end of the file, and
// the last chunk must be IEND.
let offset = 8;
let chunks = 0;
let lastType = "";
while (offset < poster.length) {
  const length = poster.readUInt32BE(offset);
  lastType = poster.toString("ascii", offset + 4, offset + 8);
  offset += 12 + length;
  chunks += 1;
  if (offset > poster.length) {
    throw new Error(`chunk ${chunks} (${lastType}) runs past the end of entry.png`);
  }
}
if (offset !== poster.length || lastType !== "IEND") {
  throw new Error("entry.png does not end with a complete IEND chunk");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");
mkdirSync(outDir, { recursive: true });
writeFileSync(target, poster);

const digest = (buf: Buffer) => createHash("sha256").update(buf).digest("hex");
if (digest(readFileSync(target)) !== digest(poster)) {
  throw new Error("written entry.png does not match the source poster");
}
console.log(`entry.png delivered to ${target} (${poster.length} bytes, ${chunks} chunks, sha256 ${digest(poster).slice(0, 12)}…)`);
