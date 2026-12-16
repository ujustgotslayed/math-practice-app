# Testing log

## Phase 1 — 2026-12-12, sandbox

Node 22.16.0, npm 10.9.2, global TypeScript 5.8.3.

- npm ping: failed EAI_AGAIN (registry DNS unavailable).
- npm install --offline --ignore-scripts --no-audit --no-fund: failed ENOTCACHED (@eslint/js).
- Standalone shared-model check: `tsc --noEmit --strict --target ES2022 --module ESNext --moduleResolution bundler src/types/index.ts` exited 0.
- npm run lint, format:check, test: exited 127 (tools not installed).
- npm run typecheck and build: exited 1 (missing vite/client and node type definitions).
- Browser checks: pending local installation.

These are environment-blocked checks, not successful application tests. No lockfile was generated. No Git commit was made.

## Local verification (student fills in)

Record date, Node/npm versions, install, format, lint, typecheck, test, build, dev and preview outcomes. Include actual error output if any. Confirm the welcome screen and browser console. Do not mark tasks complete until verified.

## Phase 1 — student Mac results, December 12
Node 26.13.1; npm install succeeded; Vite 7.1.4 ready in 781 ms; format check, lint and typecheck passed; Vitest 1/1 passed; build passed in 656 ms. Browser preview and console confirmation not supplied. npm reported 11 vulnerabilities (8 moderate, 1 high, 2 critical); detailed audit pending.

## Phases 2–6 — sandbox
Registry ping failed EAI_AGAIN. Standalone strict TypeScript compilation of generator and utilities passed. Node smoke test generated 16,000 questions across all 16 operation/difficulty combinations and checked operand validity, four distinct nonnegative integer choices and inclusion of the correct answer; passed. React tests, full build, lint and formatting require local installation of React Router. Lockfile is the student's original Phase 1 lockfile and must be updated with npm install. No browser checks or Git commits performed.

## Batch 7–19
Standalone strict TypeScript compilation of progress/storage services passed. Runtime assertions covered 80 session attempts and 48 review questions across 16 combinations, mastery, aggregate statistics, storage roundtrip and malformed JSON. Offline npm install failed ENOTCACHED (react-router-dom); full React checks and browser verification pending. Earlier dependency audit findings remain unresolved.

## December 12 local verification
Initial 26/27 tests: localStorage undefined under Node 26. Storage stub resolved that error, revealing incompatible AbortSignal in router navigation. Native Node constructors and async queries corrected the flow; adding Node types resolved TS2307. Targeted dependency upgrades reduced audit findings 11 → 3 → 0. Final baseline: 27/27, four files, 1.09 s, build 939 ms, lint/typecheck/format passed. Final patch adds three tests; rerun required.
