// The World in One Day — Sunday 6 December 2026 (news-image-20261206).
//
// One square page of newsprint that sums up Sunday 6 December 2026:
// 60 stories, 13 regions, 15 hand-drawn SVG scenes. The page lives in
// index.html; render.py photographs it once into entry.png (1024x1024,
// below the 1 MiB cap) and that PNG is committed beside this file.
// This program's whole job: prove the committed picture is a complete,
// in-limits PNG, then place an exact copy where the scorer looks, so
// two runs hand over byte-identical files.

import { copyFileSync, readFileSync, statSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT_BYTES = 1_048_576;
const EXPECTED_SIDE = 1024;
const here = dirname(fileURLToPath(import.meta.url));
const picturePath = join(here, "entry.png");

function die(message: string): never {
  throw new Error(`[one-day-20261206] ${message}`);
}

const info = statSync(picturePath);
if (!info.isFile()) die("entry.png is not a file");
if (info.size > LIMIT_BYTES) {
  die(`entry.png weighs ${info.size} bytes, over the ${LIMIT_BYTES} cap`);
}

const png = readFileSync(picturePath);
const signature = [137, 80, 78, 71, 13, 10, 26, 10];
for (let i = 0; i < signature.length; i++) {
  if (png[i] !== signature[i]) die("entry.png lacks the PNG signature");
}
// Walk the chunk list: a whole PNG ends with an IEND chunk, and its
// IHDR must declare exactly 1024x1024.
let offset = 8;
let sawIhdr = false;
let sawIend = false;
while (offset + 12 <= png.length) {
  const length = png.readUInt32BE(offset);
  const type = png.toString("ascii", offset + 4, offset + 8);
  if (type === "IHDR") {
    sawIhdr = true;
    const w = png.readUInt32BE(offset + 8);
    const h = png.readUInt32BE(offset + 12);
    if (w !== EXPECTED_SIDE || h !== EXPECTED_SIDE) {
      die(`IHDR says ${w}x${h}, expected ${EXPECTED_SIDE}x${EXPECTED_SIDE}`);
    }
  }
  if (type === "IEND") {
    sawIend = true;
    break;
  }
  offset += 12 + length;
}
if (!sawIhdr) die("no IHDR chunk found");
if (!sawIend) die("no IEND chunk found — the PNG is truncated");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
copyFileSync(picturePath, target);

const delivered = readFileSync(target);
if (!delivered.equals(png)) die("the delivered copy differs from entry.png");
console.log(
  `[one-day-20261206] ok: ${EXPECTED_SIDE}x${EXPECTED_SIDE} PNG, ${png.length} bytes -> ${target}`,
);
