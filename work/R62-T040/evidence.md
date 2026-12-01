# Verification Evidence — Issue #15 (R62-T040)

- **Student:** Sanvi Sharma (`2601010318`)
- **Branch:** `R62-T040`
- **Module:** `src/algorithms/course/edit-distance.js`
- **Test file:** `src/algorithms/course/r62-t040.test.js`
- **Note for upstream PRs:** Remove `work/R62-T040/` before submitting to a later upstream branch.

## Tool Versions

- **Node.js:** `v26.14.0`
- **npm:** `11.21.3`
- **Vitest:** `vitest/4.1.7 darwin-arm64 node-v26.14.0`
- **Vite:** `v7.1.11`

## Inputs & Expected vs. Actual

| Case | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Primary fixture | `computeEditDistance('kitten', 'sitting')` | `3` (edit script reconstructs `'sitting'` in 3 edits) | `3` | Pass |
| Identical & empty cases | `('algorithm', 'algorithm')`, `('', '')`, `('', 'abc')`, `('abc', '')` | `0`, `0`, `3`, `3` | `0`, `0`, `3`, `3` | Pass |
| Mutation resistance (clean) | Single-char & branch-isolating pairs + 81-pair recursive oracle | All 4 tests pass | 4/4 passed | Pass |
| Temporary mutant check | Temporarily removed `subCost` from `Math.min(delCost, insCost, subCost)` | Test suite rejects mutant (exits non-zero) | 3/4 tests failed (`kitten->sitting` got `5`, `'a'->'b'` got `2`) | Killed |

## Automated Checks

- `npm test -- src/algorithms/course/r62-t040.test.js`: Passed (1 test file, 4 tests passed in 5ms; 111ms total)
- `npm run build`: Passed (`vite build` transformed 4434 modules in 2.45s)
- `npm run lint`: Passed (`eslint` exited 0 with 0 warnings)
- `npx prettier --check "src/**/*.{js,jsx,css}"`: Passed
- `npm run type-check`: Passed (`tsc --noEmit` exited 0)
