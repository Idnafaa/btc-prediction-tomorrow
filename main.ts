// Bitcoin Prediction Price Tomorrow — writes one short BTC price forecast
// to /output/entry.txt. The gate accepts UTF-8 text of 1 to 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: $55,800 for the 5 Dec 2026 close. After a 10.5% capitulation
// flush and $2.6B of liquidations, the forced selling is spent, and oversold
// bounces typically reclaim about half the fall — the midpoint of
// $59,400 → $50,855 is ≈ $55,100, with short-covering carrying a little past.
const FORECAST =
  "BTC closes 5 Dec 2026 at $55,800. Today's 10.5% flush from $59,400 to $50,855 forced out $2.6B in liquidations; with that leverage gone, the oversold bounce reclaims half the fall, past the $55,100 midpoint. Wrong if an hourly close loses $50,855.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORECAST, "utf8");
console.log(`wrote ${FORECAST.length} chars`);
