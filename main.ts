// Entry contract: reads the one-liner from entry.txt next to this file,
// writes it unchanged to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// and must preserve the text byte-for-byte — no trimming, no rewording.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(dir, "entry.txt"), "utf8");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text);
