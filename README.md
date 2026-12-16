# Math Practice

An arithmetic practice application for children ages 7–12, built with React, TypeScript, Vite and React Router. Practice addition, subtraction, multiplication and division at four difficulty levels. Choose a session length, select an answer, reveal the card and self-report your result. Review mistakes, track mastery and view progress statistics.

## Run locally

Use Node.js 26 (the version used for the verified local build) and npm.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Stop with Ctrl+C.

## Verify and build

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
npm run preview
npm audit
```

The production files are in `dist/`. Netlify configuration and SPA redirects are included. Import the GitHub repository into Netlify, select build command `npm run build`, publish directory `dist`, and Node 26. No environment secrets or backend are required.

## Architecture

- `src/app`: router, shared context and persistence coordination.
- `src/pages`: home, setup, practice, summary, statistics and settings.
- `src/components`: reusable selectors, layout and question cards.
- `src/services`: question generation, session progress, mistake review and local storage.
- `src/types`: shared data models.
- `docs`: requirements, decisions, testing and development evidence.

## Privacy and limitations

No accounts, personal identifiers, analytics or server-side progress storage. Practice data is stored in the current browser using localStorage. Clearing browser data removes progress; settings provide a reset. Hosting providers may keep ordinary access logs. Storage quotas vary by browser; the app warns when saving fails. Recent sessions are displayed up to 20; attempt history is retained for aggregate accuracy.

See `docs/FINAL_VERIFICATION.md` for verified results and remaining manual checks. The supplied reference Markdown files are text exports, not byte-identical originals.
