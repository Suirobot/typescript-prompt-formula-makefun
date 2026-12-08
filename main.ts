import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a reusable one-shot prompt formula. A developer fills the
// {PLACEHOLDERS} once and pastes the text to an AI coding agent to get a
// clean, strict, fully tested TypeScript app in a single pass.
const LINES: string[] = [
  "Act as a senior TypeScript engineer. Build {APP}: {GOAL IN ONE LINE} for {USERS}. Stack: {STACK; default Node 22 + strict TS}.",
  "",
  "HARD RULES",
  "1. strict:true. Ban `any`, `as` casts, @ts-ignore and non-null `!`. Model state with discriminated unions; validate every external input at the boundary ({SCHEMA; default zod}).",
  "2. Fallible code returns Result<T,E> or throws a typed AppError subclass. No empty catch, no swallowed errors, no console.log shipped.",
  "3. Zero TODOs, stubs or mock-data paths: every function finished.",
  "",
  "METHOD",
  "1. Restate the spec in 5 bullets. List assumptions; never pause to ask questions.",
  "2. Types first. Then one failing test per behaviour and edge case. Then the least code that passes.",
  "3. Self-check loop, repeat until green: `tsc --noEmit`, `{LINT; default eslint} --max-warnings 0`, `npm test`, `npm run build`. Fix causes, never the checker: no loosened config, no skipped or deleted tests.",
  "",
  "PROOF BEFORE 'SHIPPED': paste each gate's real output, the test count, files created, and every assumption a human must confirm. No proof, not shipped.",
  "Swap: library -> add public-API type tests; CLI -> test exit codes and stderr.",
];

const FORMULA = LINES.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`entry.txt written: ${FORMULA.length} chars`);
