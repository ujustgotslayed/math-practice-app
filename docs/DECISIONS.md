# Decisions

- Approved stack: React, TypeScript, Vite; browser-only persistence in later phases. Routing and state management are deferred to their respective phases.
- Phase 1 uses a minimal welcome screen rather than implementing the Phase 2 home page.
- Numeric difficulty levels 1–4 and string operation/source unions follow the specification. AppSettings field names are chosen locally because the specification lists preferences rather than an exact interface.
- Dependency versions are pinned in package.json; the lockfile must be generated on the student's machine.
- Reference files are extracted text, with formatting differences from the originals. Replace with original Markdown if available; preserve unchecked baseline.
- Approved later-phase decisions: nonnegative subtraction; integer division with nonzero divisors; default addition/beginner/10 questions; mastery threshold 3; reset mastery progress after incorrect review; canonicalize commutative pairs; filter review by chosen operation and difficulty; self-report only after reveal; reset statistics preserves settings; clear-all restores defaults. Follow numbered TODO order.

Batch 2: React Router DOM 7 added; BrowserRouter requires hosting fallback later. Card preview permits manually requesting another card after self-report; no persistent attempts or session counters until Phase 7. Animation toggle is preview-local until settings phase. Review mode deferred to Phase 14. Division ranges follow approved ambiguity resolutions. No dependency upgrades attempted without audit details.
