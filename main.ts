// Your Instant Noodles' One-Line Yelp Review of Your Life Choices
//
// The reviewer is the packet itself: one pack of instant noodles,
// boiled at 2am by the same person, again, instead of going to bed.
// Three candidate lines were drafted against the same yardstick --
// a star rating folded into the voice, paired receipt numbers from
// that particular night, and a verdict that turns instead of whines:
//
//   1. The unwashed-mug line: 3 minutes of dinner traded for
//      40 minutes of avoiding bed. Specific, but the mug does
//      most of the work and the landing is a shrug.
//   2. The loading-screen line: 2:07am, packet #3 since Monday,
//      a laptop at 4%. Sharp image, slightly crowded receipt.
//   3. The snooze-button line: 2:13am, a saucepan still crusted
//      from packet #2, "just one episode" whispered at episode 6.
//      Every number accuses him, and the verdict reclassifies
//      the noodles entirely. This is the one that ships.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STAR_RATING = "★☆☆☆☆";
const BOIL_TIME = "2:13am";
const PREVIOUS_PACKET = "#2";
const EPISODE_CLAIMED = "just one episode";
const EPISODE_ACTUAL = 6;

function buildReview(): string {
  const receipt =
    `Boiled at ${BOIL_TIME} in a saucepan still crusted from packet ${PREVIOUS_PACKET}, ` +
    `served to someone whispering "${EPISODE_CLAIMED}" at episode ${EPISODE_ACTUAL}`;
  const verdict = "I am not dinner, I am their snooze button with MSG.";
  return `${STAR_RATING} ${receipt} — ${verdict}`;
}

function assertGateShape(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1..199 characters, got ${length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const line = buildReview();
  assertGateShape(line);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
