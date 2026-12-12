# Lessons and facts (harness memory)

Read on demand: before a non-trivial task in an area listed here, and in
`/harness-improve`. One line per entry. Rules: `.claude/HARNESS.md`.

## Facts (verified, in this repo)

- In this repo, NurseCalc tests are `cd nursecalc && npx vitest run` (Vitest, files in `nursecalc/tests/`).
- In this repo, the formula source of truth is `nursecalc/NurseCalc_Formula_and_Drug_Reference.md`.
- In this repo, NurseCalc deploys to GitHub Pages only from `main` (`.github/workflows/deploy.yml`); other branches only build.
- In this repo, Joash runs NurseCalc on Windows with `nursecalc/start.bat` and updates with `nursecalc/update.bat`.
- In this repo, `.claude/hooks/test-guard.mjs` runs the NurseCalc tests after any edit under `nursecalc/src/lib/`, `nursecalc/src/data/` or `nursecalc/src/catalog.js`.

## Lessons (evidence, not yet built in)

<!-- YYYY-MM-DD | what happened | evidence | proposed component -->

## Applied

<!-- YYYY-MM-DD | lesson | component | file -->
