// One Bold Line: Crypto and AI Predictions for 2027. The call commits
// to a concrete outcome — an AI agent moving $10 billion of crypto
// on-chain while its owner sleeps — and the punchline is how quickly
// the extraordinary becomes routine: the market calls it a Tuesday.
// The date is the commitment; the Tuesday is the shrug.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By June 2027, an AI agent will quietly move $10 billion of crypto on-chain while its owner sleeps — and the market will call it a Tuesday.";

const chars = [...line].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars}`);
}
if (line.includes("\n") || line.trim() !== line) {
  throw new Error("entry must be a single trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${chars} characters)`);
