// oneliner4-late — The Funniest One-Line Late Excuse
//
// Joke craft notes (original, written for this entry):
//
// 1. Start with the social contract.
//    "Sorry I'm late" is the plain, expected opening. It tells the listener
//    immediately that this is an apology, not a dodge, so the silliness
//    that follows lands as good-natured rather than evasive. It also works
//    unchanged for a boss, a friend, or a date — no audience-specific slang
//    that would need swapping out.
//
// 2. Swap the cliche for a tiny, specific scene.
//    The tired excuses are traffic and dogs. Instead, the delay is caused
//    by a neighbor's toddler — a character nobody can stay mad at — and a
//    pair of hidden shoes. Specificity is what makes a one-liner feel real:
//    a toddler, shoes, and a game are all concrete images the listener can
//    picture in under a second, which is exactly the budget a single
//    sentence allows.
//
// 3. Give the culprit a motive that reframes the delay.
//    The shoes were not lost; they were hidden "to win hide-and-seek."
//    That one phrase turns an annoyance into a competition the speaker
//    was unknowingly playing, and it quietly explains why simply grabbing
//    another pair or rushing out was not the obvious fix — the game had
//    rules, even if only one player knew them.
//
// 4. End on the concession, not the complaint.
//    The twist is "he earned the win." The speaker accepts defeat with
//    grace, which flips the expected ending (frustration at the toddler)
//    into admiration. A concession is funnier and warmer than a gripe,
//    and it closes the sentence with a small verdict the listener can
//    agree with: yes, the toddler did earn it.
//
// 5. Keep it tight and sayable.
//    Eighteen words, one breath, no subordinate-clause maze. Every word
//    either sets the scene, advances the tiny story, or lands the twist.
//    If a word could be cut without losing the picture or the punchline,
//    it was cut.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line is assembled from parts so each beat of the joke stays visible:
// apology -> culprit -> motive -> concession.
const parts: string[] = [
  "Sorry I'm late,",
  "my neighbor's toddler hid my shoes",
  "to win hide-and-seek",
  "and honestly, he earned the win.",
];

const line: string = parts.join(" ");

// Gate checks for this bounty: entry.txt must be 1-160 characters,
// a single sentence, and a single line.
function countSentences(text: string): number {
  const terminators = text.match(/[.!?]+(?=\s|$)/g);
  return terminators ? terminators.length : 0;
}

const charCount: number = [...line].length;
const wordCount: number = line.trim().split(/\s+/).length;

if (charCount < 1 || charCount > 160) {
  throw new Error(`Entry must be 1-160 characters, got ${charCount}.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if (countSentences(line) !== 1) {
  throw new Error(`Entry must be a single sentence, got ${countSentences(line)}.`);
}
// Revision after running the entry once: guard the sayable-in-one-breath
// budget too, so a future edit cannot quietly bloat the excuse past the
// eighteen words the joke was tightened to.
const MAX_WORDS = 20;
if (wordCount > MAX_WORDS) {
  throw new Error(`Entry must stay under ${MAX_WORDS} words, got ${wordCount}.`);
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");

console.log(line);
console.log(`Characters: ${charCount} / 160`);
console.log(`Words: ${wordCount}`);
console.log(`Wrote ${outputPath}`);
