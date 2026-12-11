import { mkdirSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

const line =
  "Restart required to install updates. We could have asked at lunch; we chose the second you hovered over Send on the resignation email you hadn't proofread.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const dir = isAbsolute(outDir) ? outDir : resolve(outDir);
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
