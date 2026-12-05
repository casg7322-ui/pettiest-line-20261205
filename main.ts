import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Zoom's AI summary snitched on me to my boss: muted to eat chips loudly for four minutes, timestamped under Action Items.";

// The gate counts Unicode code points, so spread the string instead of
// trusting .length (which counts UTF-16 code units).
const length = [...line].length;
if (length < 1 || length > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
