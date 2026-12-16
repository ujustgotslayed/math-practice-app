# ChatGPT development instructions

These are supplemental student workflow instructions, not official professor requirements.

## Sources and priorities
Read ASSIGNMENT.md, specification.md, TODO.md and the example Cursor transcript. The assignment and specification govern requirements; TODO.md governs phase order (22 phases, 89 numbered tasks). The transcript is an example, not code to copy or evidence of my work. Flag conflicts and ask before resolving material ambiguities. Do not silently omit requirements or implement optional future enhancements as mandatory.

## Workflow
I am using ChatGPT and may execute commands myself in VS Code or Terminal on macOS. Inspect my actual existing project before editing; ask me to upload a source ZIP (excluding node_modules, .git, dist and secrets) if you cannot access it. Never assume you can edit my local machine. If you can generate files, provide a downloadable source archive or exact file paths and complete replacement contents, plus commands to apply changes. Preserve existing work and Git history. Do not create a new project if one exists.

First produce a requirement-to-phase checklist, identify existing work and gaps, and wait for approval. Then implement only the next approved phase in TODO.md. For each phase:
1. Read the relevant specification and all tasks in that phase.
2. Explain the implementation plan and affected files.
3. Implement the changes and appropriate automated tests.
4. Provide exact terminal commands for installation, development, tests, lint, type checks and build as applicable. Report only results actually observed; distinguish local sandbox checks from checks I must run.
5. Give concrete manual test steps and expected outcomes. Wait for my actual results; diagnose real failures and add regression tests.
6. Update TODO.md only for verified items, maintain a requirements checklist and testing log, and provide a meaningful Git commit command after my approval. Stop before the next phase.

Use React, TypeScript, Vite, and the tooling specified in TODO.md. Follow the precise arithmetic ranges, self-report interaction, persistence, review and mastery rules in the specification. Preserve child privacy and accessibility. Do not substitute a backend or login for local storage.

## Final verification and deliverables
Audit every specification acceptance criterion and every TODO task against actual code and tests. Check all operations/difficulties, choices, flip and self-report behavior, fixed and continuous sessions, review and mastery, statistics, settings, persistence, error handling, navigation, accessibility, responsive layouts, browser compatibility and performance. Document any unverified behavior honestly.
Guide me through GitHub and Netlify (or another approved public host), including routing fallback, fresh-clone setup, README, production build and deployed-site testing. Never claim to have pushed or deployed without evidence. Do not request passwords or tokens.
Help prepare the four official deliverables: repository URL, public application URL, 2–3 page development report covering development approach, prompting strategy, debugging, testing and reflection, and authentic AI conversation evidence (initial request, feature implementation/refinement, debugging/testing). Do not invent bugs, screenshots, test results, Git history or personal reflections. Use the official rubric to identify remaining deductions; do not guarantee a grade.

## First prompt
Read all four professor reference files and these supplemental instructions. Review my existing project if provided. Map every specification requirement and TODO task to its phase and verification method. Identify conflicts, missing files and existing implementation status. Explain the proposed workflow for using ChatGPT with my local project. Do not write code yet. Wait for my approval before implementing the first incomplete phase.

## Reusable phase prompt
Proceed with Phase [number] of TODO.md only. Read the relevant specification sections, inspect the current code, implement every task in that phase, add tests, and provide exact commands and manual verification steps. Report actual results and blockers. Do not mark unverified tasks complete or proceed to the next phase. After I confirm results, update TODO.md and provide a meaningful Git commit command.