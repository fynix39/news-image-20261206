// news-image-20261206 entry: copy the rendered front page to /output/entry.png.
//
// The image is drawn in full by news-image-20261206-build.py (PIL,
// DejaVu, 1024x1024, 39 date-verified stories for Sunday 6 December
// 2026) and shipped in this repository as entry.png. This program is
// a plain Node 22 stdlib copy: no network, no dependencies, fully
// deterministic — the same bytes come out on every run.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dst = join(outDir, "entry.png");

if (!existsSync(src)) {
  throw new Error(`entry.png not found at ${src}`);
}
const bytes = readFileSync(src);
// PNG magic: 89 50 4E 47 0D 0A 1A 0A
const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(magic)) {
  throw new Error("entry.png is not a PNG (bad magic bytes)");
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
// IHDR: chunk type at offset 12 must be "IHDR" and its width/height
// (big-endian uint32 at offsets 16 and 20) must be 1024x1024.
if (bytes.toString("ascii", 12, 16) !== "IHDR") {
  throw new Error("entry.png has no IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
mkdirSync(outDir, { recursive: true });
copyFileSync(src, dst);
// Read back the copy and confirm it is byte-for-byte the source.
const written = readFileSync(dst);
if (!written.equals(bytes)) {
  throw new Error("output differs from entry.png after copy");
}
console.log(`wrote ${dst} (${bytes.length} bytes)`);
