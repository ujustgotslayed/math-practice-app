# Release verification

## Verified baseline (student Mac, December 12, 2026)
Node 26.13.1; Vitest 5.1.2; Vite 7.3.8. Formatting, lint, TypeScript, 27/27 tests across four files, production build (939 ms, 57 modules), npm audit (zero vulnerabilities) passed. Main JS 301.19 kB / 97.00 kB gzip; statistics and settings separate chunks. These results precede the final patch.

## Final patch
Preserves dependency lockfile and test compatibility fixes. Adds storage recovery, corruption and 3000-attempt regression tests; avoids rewriting unchanged storage categories; memoizes aggregate statistics; preserves an ended session when replacing a saved session; updates README and Node deployment configuration. Re-run all checks: new tests are not yet verified. The 3000-attempt test measures serialized character count, not actual browser quota.

## Manual release checks (not yet verified)
- Complete five questions, including a wrong self-report; verify summary and statistics.
- Review a mistake, verify mastery after three correct reviews; change settings and refresh.
- Refresh mid-card and resume; test cancel/confirm navigation and continuous mode.
- Keyboard-only session, screen reader, reduced motion, 200% zoom, mobile/tablet layout; run browser accessibility audit.
- Chrome, Safari, Firefox and Edge; check direct routes and refresh on deployed site.
- Confirm reset behavior, privacy, and public access without login.

No browser or deployment checks are claimed as completed. Full schema migration and quota stress in a real browser remain limitations. TODO checkboxes are not bulk-marked as verified.
