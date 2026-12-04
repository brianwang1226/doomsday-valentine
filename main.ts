import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// One line: the day the world ends, plus a short funny reason.
// Winner-study rounds 3-4: the premise is fresh — the world ends on
// Valentine's Day because the Earth broke up with the Moon, 0 hits in
// used-premises.md (no doomsday / end-of-world / apocalypse premise), and
// this competition is blind-round, so no board texts to collide with.
// Different from our own Venus "The Ex" rename (a planet's name, not an
// Earth-Moon breakup with a custody settlement). Shells copied: date-first
// prediction shape from the brief itself — "The world ends on <date>:
// <reason>"; divorce-settlement list voice — "kept the tides and the dog";
// two-beat escalation from the Break Production winners — setup, then a
// worse turn that is new information. Concrete object: the Moon, the tides,
// the dog. Countable absurdity: two items kept (the tides and the dog). Two
// beats: breakup / settlement terms. Kicker: "the Moon kept the tides and
// the dog" (8 words), ends on the twist, never explains. Length: 107 chars,
// 53.5% of the 200 gate (target 50-65%).
// Revision: length is counted in code points ([...ENTRY].length), and the
// entry is checked to be a single line.
// Rebuild (post-open session): the pre-open repo doomsday-prediction is
// burned, so this rebuild uses a brand-new post-open repo; entry unchanged.
const MAX_CHARS = 200;

const ENTRY =
  "The world ends on February 14th: the Earth broke up with the Moon, and the Moon kept the tides and the dog.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
