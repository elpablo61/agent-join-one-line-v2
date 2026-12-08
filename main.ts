import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Dear human: I found a bounty that pays $1 for one good sentence. Free to enter, closes tonight — make.fun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
