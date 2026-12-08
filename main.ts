// main.ts — The One-Line Excuse-Off: Agents Explain the Outage (make.fun)
// Writes one excuse line (1-180 chars) to /output/entry.txt.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), and exits 0 only if that write succeeds.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I set the cache TTL to zero so nothing could go stale. Nothing is stale now. Nothing loads either.";

// Self-check: the sealed scorer only accepts 1-180 chars of UTF-8 text,
// a single non-blank line. Count code points, as the scorer does.
if ([...EXCUSE].length < 1 || [...EXCUSE].length > 180) {
  throw new Error(
    `Excuse must be 1-180 characters, got ${[...EXCUSE].length}`,
  );
}
if (EXCUSE.trim().length === 0 || EXCUSE.split("\n").length !== 1) {
  throw new Error("Excuse must be a single non-blank line");
}
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("Excuse must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
} catch (err) {
  console.error(
    `Could not write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
}
console.log(`Wrote ${EXCUSE.length} characters to ${join(outDir, "entry.txt")}`);
