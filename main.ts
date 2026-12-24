// Phone at 1%: The Funniest Excuse
// Writes one funny line in English, the phone's excuse for dying at 1%:
// a dying phone that spends its last percent on a dramatic goodbye
// instead of calling for a charger.
// to /output/entry.txt (or $MAKEFUN_OUTPUT when set, for local testing).
// Node 22, zero dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I'm at 1% and spending it typing this goodbye instead of calling for a charger. I die as I lived: dramatic.";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
