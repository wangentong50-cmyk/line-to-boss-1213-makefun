import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One exact moment, not a generic complaint: the renamed deck, the stolen
// slide, the team-player lecture — then the bug-tracker payoff.
const moment = "You renamed my deck final_v9, presented slide 4 as your idea";
const lecture = "then asked why I wasn't a team player";
const entry = `${moment}, ${lecture} — congratulations, you are the only bug I can't close.`;

// Structural check: addressed to the boss, anchored to the named file
// and slide, ending on the unclosable-bug payoff — no generic rant.
if (!entry.startsWith("You renamed")) throw new Error("gate: must address the boss");
if (!entry.includes("final_v9") || !entry.includes("slide 4"))
  throw new Error("gate: exact moment missing");
if (!entry.endsWith("only bug I can't close.")) throw new Error("gate: payoff missing");
// Gate: one line, 1-200 characters.
if (entry.length < 1 || entry.length > 200 || entry.includes("\n"))
  throw new Error(`gate: ${entry.length} chars outside 1-200 or multiline`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
