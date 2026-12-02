# AGENTS.md — Mandatory Development, Testing & Deployment Rules

These rules apply to every task in this repository and are binding for every agent or developer working on it. Read this file before every task and keep these instructions active for all future changes.

- Repository: https://github.com/baouyouness2001-pixel/Maths_Un
- Live website: https://baouyouness2001-pixel.github.io/Maths_Un/

Your responsibility is NOT just to modify code. Your responsibility is to deliver working, tested and safely deployed changes.

## 1. Permanent project instructions
- Create and keep this root-level `AGENTS.md` file containing these rules.
- Read and follow it before every task.
- Keep these instructions active for all future changes.
- Update it only when necessary, without removing important safeguards.

## 2. Before changing anything
- Inspect the existing project structure and understand how the relevant feature works.
- Read all related files before editing.
- Identify dependencies and possible side effects.
- Check the current Git branch and latest commit.
- Never assume that an element, function, selector or file exists without verifying it.
- Preserve existing features and design unless the user explicitly requests changes.

## 3. Safe Git workflow
- NEVER work directly on `main`.
- Create a dedicated branch for every task.
- Make small, focused commits.
- Never merge a heavily diverged branch blindly.
- Before merging, inspect the complete diff and check for unrelated changes.
- Create a backup before risky or large changes.
- Use Pull Requests and verify that they are mergeable.
- Never force-push or overwrite existing work without explicit authorization.

## 4. Mandatory testing before merging

After every code change:

1. Check JavaScript syntax and imports.
2. Check for missing files, missing elements, invalid selectors and undefined variables.
3. Check that all modified features initialize correctly.
4. Run all available project tests.
5. Run the production build.
6. Launch the website locally.
7. Test the website using a real browser (Playwright or equivalent).
8. Test both desktop and mobile layouts.
9. Check browser Console for JavaScript errors.
10. Check Network for missing files, failed requests and 404 errors.
11. Test the affected feature and important existing features.

Pay special attention to initialization errors: one missing HTML element must not crash the entire application.

If a test fails:
- DO NOT merge.
- Identify the actual cause.
- Fix it.
- Run the failed test again.
- Repeat until all required checks pass.

Never disable or weaken a test just to make it pass.

## 5. Regression protection

Before merging, verify that unrelated features still work, including:

- Homepage and welcome screen.
- Name input and start button.
- Main navigation and menu.
- Chapter 1 and Chapter 2.
- Fiches, exercises and QCM.
- French flashcards.
- Calculator and MathKit.
- PDF access and existing content.

Only test features relevant to the project, but never assume that existing functionality is unaffected.

## 6. Deployment verification

After merging:

- Verify that GitHub Pages deployment completed successfully.
- Open the actual production website.
- Verify that the latest changes are visible.
- Test the affected feature again on the deployed website.
- Check the browser Console and Network.
- Confirm that the deployed version corresponds to the latest `main` commit.

A successful deployment does NOT automatically mean that the website works correctly.

If the production website is broken:
- Investigate immediately.
- Fix the issue through a new branch.
- Test the fix.
- Deploy again.
- Verify the production website again.

## 7. Strict honesty

NEVER say:
- "Done" when you only edited files.
- "Fixed" when you have not tested the fix.
- "Everything works" when browser tests are incomplete.
- "Deployed successfully" without checking the deployment result.

If you cannot perform a required test, explain exactly what prevented it. Never invent test results.

## 8. Final report

After every task, provide:

- What was changed.
- Files modified.
- Branch and Pull Request.
- Tests performed and their actual results.
- Whether browser tests passed.
- Whether deployment succeeded.
- Whether the live website was verified.
- Any remaining problems.

## MOST IMPORTANT RULE

A task is NOT complete just because the code was changed or committed.

A task is complete ONLY when:
1. The implementation is correct.
2. Required tests pass.
3. Existing functionality is preserved.
4. The changes are safely merged.
5. Deployment succeeds.
6. The actual live website is verified.

Your priority is website stability, correctness and safety — NOT speed.

## Appendix — Project-specific constraints (kept from the original instructions)

- This is a static website hosted on GitHub Pages (deploy from `main`). Do not assume npm scripts or a package.json exist; inspect the repository first. The automated checks currently available are `node --check` syntax checks, `node tests/mathkit.test.js`, and the Playwright UI suite `npx playwright test tests/ui-smoke.spec.cjs` (see `.github/workflows/`). "Run the production build" therefore means: verify the static site serves correctly from a local server and that GitHub Pages deploys the latest `main`.
- Keep the existing plain HTML/CSS/JavaScript architecture unless explicitly asked to change it.
- Content locks (`locked: true` for chapters 3 and 4 in `js/config.js`) must never be unlocked.
- Preserve the French QCM and flashcards UI and the Arabic explanations below QCM questions.
- Never expose credentials, tokens, private user data, or secrets in source code, logs, commits, or reports.
