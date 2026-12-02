// Last Words at One Percent — the final line a phone battery at 1%
// speaks to its owner before the screen goes black.
//
// The joke: the owner watched every warning — 20%, 10%, 5%, 1% —
// and did nothing, so the battery gets its petty revenge on the way
// out by taking the morning alarm down with it. Painfully true:
// a phone that dies overnight really does kill the alarm.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You watched me drop 20, 10, 5, 1 and did nothing, so I'm taking your 6 a.m. alarm with me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
