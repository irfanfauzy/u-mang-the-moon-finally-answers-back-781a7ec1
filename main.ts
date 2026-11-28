// The Moon Finally Answers Back — entry for make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1.
// The program writes a single line to /output/entry.txt.
// The line is fixed (161 bytes, within the gate);
// ENTRY_OUTPUT only overrides the output path for local testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "I heard every wish, every howl, every 2 a.m. promise to change. After four billion years of listening, my answer is simple: I am a rock \u2014 stop texting the sky.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
