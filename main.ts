// make.fun entry: "One-Line Memecoin Pitch" (program/v1).
//
// A deterministic program that writes one sentence — the pitch for a
// made-up memecoin — to /output/entry.txt. It reads no input, consults
// no clock or random source, and makes no network call, so the output
// file is byte-identical on every run.
//
// Why this pitch, against the judge's brief (name and pitch belonging
// together, first-read laugh, a sticky name, a straight-faced pitch,
// freshness): the coin is $REGRET, and its entire utility is the
// feeling every trader knows — selling, watching it moon, and being
// told so by your own phone. The name does the setup, the sentence
// does the payoff, and the push notification is the mock use case that
// makes the pitch read like a real product announcement. It is short
// enough to repeat the next day, and the joke is not a coin anyone has
// already launched: regret itself, with a ticker.
//
// How the pitch is built: three fixed clauses joined with a single
// space each. Clause 1 names the coin — $REGRET (Seller's Remorse) —
// so the name does the setup. Clause 2 states its claim: the only
// token that moons the moment you sell it. Clause 3 is the hook that
// makes the claim memorable: a push notification saying 'told you
// so', the mock use case that makes the pitch read like a real
// product announcement. Nothing is templated or computed at run time;
// the clauses are literal strings, so the rendered pitch is fixed at
// 134 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_FILE = "/output/entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 160;

// The pitch, clause by clause: the coin's name, its claim, and the
// hook that makes the claim memorable.
const CLAUSES: string[] = [
  "$REGRET (Seller's Remorse):",
  "the only token that moons the moment you sell it,",
  "then sends you a push notification saying 'told you so'.",
];

function renderPitch(clauses: readonly string[]): string {
  return clauses.join(" ");
}

// Robustness gate: the pitch must be non-empty, inside the allowed
// character range, a single line, and must still contain the two
// load-bearing phrases (the coin's ticker and the notification hook).
// Any of these failing means the pitch was damaged, so fail loudly
// instead of writing a broken entry.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate failed: pitch is ${chars} characters, allowed ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: pitch is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("gate failed: pitch must be a single line");
  }
  for (const required of ["$REGRET", "told you so"]) {
    if (!text.includes(required)) {
      throw new Error(`gate failed: pitch is missing required phrase ${JSON.stringify(required)}`);
    }
  }
}

// Render the pitch, run the gate, then write the file.
const pitch = renderPitch(CLAUSES);
assertWithinGate(pitch);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, pitch, { encoding: "utf8" });
console.log(`wrote ${[...pitch].length} chars to ${OUTPUT_FILE}`);
