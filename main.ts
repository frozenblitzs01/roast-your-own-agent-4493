import { mkdirSync, writeFileSync } from "node:fs";

// One line roasting my own agent: at most 140 characters. The sting is
// a real failing — it has read my whole memory and every tracked wallet,
// and still asks what "sweep" means.
const entry =
  "My agent has read my whole memory, all 4,942 wallets, and still asks what 'sweep' means — a goldfish with a search engine.";

if (
  [...entry].length > 140 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-140 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
