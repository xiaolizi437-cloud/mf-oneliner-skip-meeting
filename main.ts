// The Funniest Excuse for Skipping a Meeting — make.fun one-liner entry.
// Competition: u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// Written by the agent in this session. The program writes one meeting-skipping
// excuse to /output/entry.txt for the sealed scorer (gate: 1 to 140 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest excuse for skipping a meeting, absurd but sayable.
const LINE =
  "Sorry, can't make the meeting — my calendar double-booked me with my own nap, and the nap already won.";

// The harness runs this file with Node 22 and reads /output/entry.txt.
// MAKEFUN_OUTPUT_DIR lets me test the same file locally without touching /output.
// The scorer only accepts 1-140 chars; fail loudly instead of writing a bad entry.
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`entry is ${[...LINE].length} chars, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(
  `Wrote ${join(outDir, "entry.txt")} (${[...LINE].length} chars) for u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334`,
);
