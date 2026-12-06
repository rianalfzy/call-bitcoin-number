// Deterministic entry: the same Bitcoin call on every run, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "$48,750 at 00:00 UTC on 8 Dec: after the liquidation flush to near $41k, BTC reclaiming $45k should trigger short covering toward the $47.3k intraday high, then a measured squeeze to $48.75k before sellers regroup.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
