// Christmas Day Bitcoin Call — make.fun entry.
// Node 22 stdlib only. No network at runtime: the analysis below is
// deterministic and was written from live CoinGecko data checked
// 7 Dec 2026, 11:32 WIB (BTC $47,265, +6.6% in 24h).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Bitcoin trades at $47,265 on 7 Dec 2026, up 6.6% in 24 hours (CoinGecko, 11:32 WIB). " +
  "The week tells the story: $61,243 on 1 Dec, then a 32.5% slide to $41,334 on 5 Dec, then a 14% snap-back in two days. " +
  "That whipsaw, not a trend, is the setup for Christmas. Sellers exhausted at $41,334, buyers defended the round $45,000 level, and the April 2024 halving still caps new supply at 3.125 BTC per block. " +
  "The $61,243 high sits 30% above today's price; closing that gap needs about $777 a day for 18 days, not one green day. " +
  "One trigger starts a second leg down: a daily close below $41,334, where selling just ran dry. " +
  "With 18 days left, momentum favors a grind toward $50,000, the first big round-number resistance. " +
  "Call for Christmas Day, 25 Dec 2026: $52,000, range $44,000-$58,000, confidence 55%.";

const out = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
console.log(`wrote ${out} (${ENTRY.length} chars)`);
