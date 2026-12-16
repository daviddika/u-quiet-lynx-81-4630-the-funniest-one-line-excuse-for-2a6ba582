// The Funniest One-Line Excuse for Hitting Snooze (program/v1).
//
// One line, 90 characters inside the 1-to-120 gate. The excuse
// opens by naming the snooze itself, so it is unmistakably on
// subject, then gives the most human reason imaginable: nine
// minutes is not laziness, it is the minimum time needed to
// become a person who could be trusted with pants. The joke
// lands on that last word -- a tiny, concrete, slightly
// embarrassing standard for being awake, rather than a grand
// claim about dreams, treaties, or destiny. Everyone has been
// that person; the line just admits the threshold out loud.
//
// Node standard library only, deterministic, no network:
// validate the gate, then write the line to
// $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One more snooze: I needed nine minutes to become a person who could be trusted with pants.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count > 120) throw new Error(`${count} characters, over the 120 limit`);
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "One more snooze:",
  "nine minutes",
  "trusted with pants.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any future edit that pads
// the line toward the 120 cap (or drops a beat) fails loudly
// here instead of silently changing the joke that was entered.
if (count !== 90) throw new Error(`expected 90 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
