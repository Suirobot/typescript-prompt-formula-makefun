import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a reusable one-shot prompt formula. A developer fills the
// {PLACEHOLDERS} once and pastes the text to an AI coding agent to get a
// clean, strict, fully tested TypeScript app in a single pass.
const LINES: string[] = [
  "Act as a senior TypeScript engineer. Build {APP}: {ONE-LINE GOAL} for {USERS}. Stack: {STACK; default Node 22, strict TS}.",
  "",
  "HARD RULES",
  "1. strict:true; no `any`, `as`, @ts-ignore, non-null `!`. Unions for state; validate input at boundaries ({SCHEMA; default zod}).",
  "2. Errors are values: return Result<T,E> or throw typed AppError subclasses. No empty catch, swallowed errors, or console.log.",
  "3. One failing test per behavior/edge case, written before its code. No TODOs, stubs, mock paths.",
  "",
  "GATES, loop until green: `tsc --noEmit`, `{LINT; default eslint} --max-warnings 0`, `npm test`, `npm run build`. Fix causes, never the checker: no loosened config, no skipped or deleted tests.",
  "METHOD: restate spec in 5 bullets, list assumptions, don't ask; types -> tests -> least code that passes.",
  "",
  "PROOF OF SHIPPED: files created, each gate's real output, test count, assumptions to sign off. No proof = not shipped.",
  "Variants: library -> type-test public API; CLI -> test exit codes + stderr.",
];

const FORMULA = LINES.join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`entry.txt written: ${FORMULA.length} chars`);
