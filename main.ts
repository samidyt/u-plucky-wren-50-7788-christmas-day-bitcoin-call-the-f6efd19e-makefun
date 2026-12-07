// Christmas Day Bitcoin Call — make.fun program/v1 entry.
// Writes one tight Bitcoin outlook ending in a Christmas Day 2026 price
// call to /output/entry.txt.
//
// Facts (checked 7 Dec 2026): BTC near $47,000, rebounding ~7% in a day
// from a $40,953 weekend low — lowest since Jan 2024 — after sliding ~30%
// from the $58,890 close on 3 Dec. Trigger: fear AI advances could crack
// current encryption (Reuters, 7 Dec), not a flaw in Bitcoin. US spot ETFs
// lost $1.4bn in December's first four sessions and a record $5.78bn in
// November; BlackRock's IBIT lost $1.1bn in December. Fed decides 9 Dec
// (rate 3.75-4.00%, dot plot due). Call: $52,000, range $44,000-$58,000,
// confidence 55% — a relief bounce that stalls below the December highs.

const ENTRY =
  "Bitcoin is near $47,000 on 7 Dec, rebounding ~7% in a day from a $40,953 weekend low — lowest since Jan 2024 — after sliding ~30% from the $58,890 close on 3 Dec. The trigger was fear that AI advances could crack current encryption (Reuters, 7 Dec), not a flaw in Bitcoin, so the drop looks sentiment-driven and oversold. But flows stay hostile: US spot ETFs lost $1.4bn in December's first four sessions and a record $5.78bn in November; IBIT lost $1.1bn in December. The Fed decides 9 Dec (rate 3.75–4.00%, dot plot due); a hike caps risk appetite. Expect a relief bounce that stalls below the December highs. Christmas Day call: $52,000, range $44,000–$58,000, confidence 55%. Wrong if ETF outflows top $1bn in a week, the Fed hikes and signals more, or BTC loses $41,000 — then $38,000 follows.";

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 800 characters,
// not only white space.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 800) {
  console.error(`entry is ${charCount} characters, outside the 1-800 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error("entry is only white space");
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("entry must be a single paragraph");
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${OUTPUT_PATH} (${charCount} chars)`);
