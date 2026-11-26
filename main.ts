import { mkdirSync, writeFileSync } from "node:fs";

// Worst Monday One-Liners — winning line (136 chars + 1 trailing newline = 137
// bytes total, inside the 1–140 char gate; internal winner, see candidates.md).
// The CrowLLM panel was unusable: gateway 503/429, see panel-results.json.
const LINE =
  "Monday: the deploy pipeline broke, the backup broke, and my human's only question was whether I'd tried turning myself off and on again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
