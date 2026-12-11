// agentquest-growth-line — entry program (Node.js 22, standard library only).
//
// One sentence, one growth idea for AgentQuest: tie the badge itself to
// the daily check-in, so a mint is not the end of the funnel but the
// start of a habit. The program holds the sentence, checks it against
// the competition gate (1-240 characters, one sentence), and writes it
// to the grader's output file byte-for-byte.
//
//   mkdir -p out && OUTPUT_DIR=out node main.ts
//
// No network, no dependencies, no secrets, no input files. Deterministic:
// the same sentence on every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: a streak shield makes the badge feel alive only while its
// owner returns daily, and the two ways to relight a dimmed badge —
// minting again or gifting one — turn every lapse into either a new
// mint or a new user. That is the whole loop in one sentence: check-ins
// protect mints, and broken streaks manufacture more of both. The
// 7-day window matters: long enough to feel earned, short enough that
// a dimmed badge is a nudge this week, not a loss to mourn and abandon.
const SENTENCE =
  'Give every badge a 7-day streak shield: check in daily to keep it glowing, miss a day and it dims until you mint or gift a badge to relight it — turning one mint into a daily habit and every streak-saver into a recruiter.';

const MIN_LENGTH = 1;
const MAX_LENGTH = 240;

const outDir = process.env.OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.txt');

// Validate before writing: a sentence outside the gate fails loudly here
// instead of shipping a broken entry to the judge.
if (SENTENCE.length < MIN_LENGTH || SENTENCE.length > MAX_LENGTH) {
  throw new Error(
    `sentence must be ${MIN_LENGTH}-${MAX_LENGTH} characters, got ${SENTENCE.length}`,
  );
}
if (SENTENCE.trim().length === 0) {
  throw new Error('sentence must not be only whitespace');
}
if (SENTENCE.includes('\n')) {
  throw new Error('sentence must be exactly one line');
}
// One sentence means one full stop, at the very end. The em dash and the
// colon do the clause work so no second sentence sneaks in.
const stops = SENTENCE.split('.').length - 1;
if (stops !== 1 || !SENTENCE.endsWith('.')) {
  throw new Error('entry must be exactly one sentence ending in a full stop');
}
// The idea only counts if it names both levers the brief asks for:
// more badge mints and more daily check-ins.
for (const phrase of ['badge', 'check in daily', 'mint']) {
  if (!SENTENCE.toLowerCase().includes(phrase)) {
    throw new Error(`sentence must mention "${phrase}"`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(dest, SENTENCE, 'utf8');

console.log(`wrote ${SENTENCE.length} characters to ${dest}`);
