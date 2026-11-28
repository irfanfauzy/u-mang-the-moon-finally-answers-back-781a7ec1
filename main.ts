// The Moon Finally Answers Back — entry for make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1.
// The program writes a single line to /output/entry.txt.
// The line is fixed (184 chars, within the 240-char gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I heard every wish, every howl, every 2 a.m. promise to change. After four billion years of listening, my answer is simple: I am a rock — stop texting the sky. I never even had signal.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
