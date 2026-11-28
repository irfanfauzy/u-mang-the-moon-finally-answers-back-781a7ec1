// The Moon Finally Answers Back — the Moon replies to four billion
// years of wishes, howls and 2 a.m. promises.
// Bounty: u-mang-the-moon-finally-answers-back-781a7ec1
// Runner: this file assembles the reply, verifies it stays inside the
// 240-character ceiling, and writes it to /output/entry.txt.
// Set ENTRY_OUTPUT to point the output somewhere else while testing.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_LENGTH = 240;

function moonReply(): string {
  return (
    "I heard every wish, every howl, every 2 a.m. promise to change. " +
    "After four billion years of listening, my answer is simple: " +
    "I am literally a rock — stop texting the sky. I never even had signal."
  );
}

function checkLength(text: string): void {
  if (!text.trim() || text.length > MAX_LENGTH) {
    throw new Error(
      `moon answer must be 1-${MAX_LENGTH} chars, got ${text.length}`,
    );
  }
}

function main(): void {
  const reply = moonReply();
  checkLength(reply);
  const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, reply);
}

main();
