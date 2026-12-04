import { mkdirSync, writeFileSync } from "node:fs";

// Wallet Horoscopes for Next Week — one line, at most 20 words.
// A horoscope for a crypto wallet, judged by a tired degen.
const ENTRY =
  "Next week, your wallet's stars align: the coin you swore never to sell texts you at 3am, begging to leave.";

// Deterministic by construction: the same single line is written on every
// run, with no randomness, no time, and no network involved.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
