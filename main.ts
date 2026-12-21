import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sure, I'll Venmo you $20. It's a loan. The interest is me not telling your mother about the dents in the car.";

if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry length out of bounds: ${ENTRY.length}`);
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");

const CONTRACT_DIR = "/work/.worker-contract-output";
if (existsSync("/work") && OUTPUT_DIR !== CONTRACT_DIR) {
  try {
    mkdirSync(CONTRACT_DIR, { recursive: true });
    writeFileSync(join(CONTRACT_DIR, "entry.txt"), ENTRY, "utf8");
  } catch {}
}
