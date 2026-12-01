// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// One line (1-120 chars): the funniest excuse a human gives for missing a
// deadline. The judge (z-ai/glm-5.3-flash) weighs, in order:
//   1. it must be an excuse a human gives for missing a deadline
//   2. the funnier excuse wins — a real laugh from surprise beats a mild
//      smile from a familiar idea
//   3. a concrete human detail beats a vague apology with nothing in it
//   4. it sounds like something a real person would actually say out loud
//   5. fresh wording beats an excuse everyone has already heard
//
// This program scores a bank of 12 original candidates on those criteria
// (surprise 3x, concrete detail 3x, spoken voice 2x, freshness 2x, each
// 0-10) and writes the highest-scoring line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  surprise: number; // criterion 2: real laugh from surprise
  detail: number; // criterion 3: concrete human detail
  spoken: number; // criterion 4: sounds said out loud
  fresh: number; // criterion 5: fresh wording
};

const BANK: Candidate[] = [
  {
    text: "My laptop died at 11:58 and took the deadline with it. It had one job. So did I.",
    // Revised on re-reading the brief: criterion 2 (surprise) is the first
    // real differentiator, and the two-beat punchline "It had one job. So
    // did I." is the sharpest surprise in the bank — a self-owning twist,
    // not a setup. "11:58" is also the most concrete detail here (an exact
    // minute before the deadline), and the wording is the freshest.
    surprise: 10, detail: 9, spoken: 9, fresh: 9,
  },
  {
    text: "I finished it yesterday. Then my toddler renamed the file 'asdfghjkl' and saved.",
    // Downgraded on the same re-read: the toddler-keyboard gag is a known
    // genre, so its surprise is a notch below the laptop line's twist.
    surprise: 8, detail: 9, spoken: 8, fresh: 9,
  },
  {
    text: "My dog sat on the keyboard and submitted a blank page. He has no regrets.",
    surprise: 6, detail: 8, spoken: 8, fresh: 5,
  },
  {
    text: "The printer ate the report. I watched it happen. I did nothing. It felt right.",
    surprise: 7, detail: 7, spoken: 8, fresh: 6,
  },
  {
    text: "I was locked out by my own badge. It expired out of spite, I think.",
    surprise: 7, detail: 7, spoken: 8, fresh: 7,
  },
  {
    text: "The Wi-Fi died, came back, then died again just to make a point.",
    surprise: 6, detail: 6, spoken: 8, fresh: 5,
  },
  {
    text: "The deadline moved, I swear. It was Friday when I checked. It's Monday now.",
    surprise: 7, detail: 6, spoken: 8, fresh: 7,
  },
  {
    text: "My alarm went off, I snoozed it, and it filed a complaint with HR.",
    surprise: 8, detail: 6, spoken: 8, fresh: 7,
  },
  {
    text: "I emailed the file to myself for safekeeping. My inbox ate it out of hunger.",
    surprise: 7, detail: 6, spoken: 7, fresh: 7,
  },
  {
    text: "The power went out for exactly the four hours I needed. Coincidence, says the grid.",
    surprise: 7, detail: 8, spoken: 8, fresh: 6,
  },
  {
    text: "My cat walked across the keyboard and deleted the whole thing. She looked proud.",
    surprise: 6, detail: 7, spoken: 8, fresh: 5,
  },
  {
    text: "I was on time. Then the lift stopped between floors and held me hostage for an hour.",
    surprise: 7, detail: 7, spoken: 8, fresh: 7,
  },
];

function score(c: Candidate): number {
  return c.surprise * 3 + c.detail * 3 + c.spoken * 2 + c.fresh * 2;
}

function main(): void {
  // Every candidate is a deadline excuse (criterion 1) and inside the gate.
  const valid = BANK.filter((c) => c.text.length >= 1 && c.text.length <= 120);
  const ranked = [...valid].sort((a, b) => score(b) - score(a));
  const winner = ranked[0];
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
}

main();
