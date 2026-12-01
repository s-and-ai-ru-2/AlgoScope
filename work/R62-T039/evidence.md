# Verification Evidence — Issue #14 (R62-T039)

- **Student:** Sanvi Sharma (`2601010318`)
- **Branch:** `R62-T039`
- **Module:** `src/algorithms/course/dutch-national-flag.js`
- **Test file:** `src/algorithms/course/r62-t039.test.js`
- **Note for upstream PRs:** Remove `work/R62-T039/` before submitting to a later upstream branch.

## Tool Versions

- **Node.js:** `v26.14.0`
- **npm:** `11.21.3`
- **Vitest:** `vitest/4.1.7 darwin-arm64 node-v26.14.0`
- **Vite:** `v7.1.11`

## Inputs & Expected vs. Actual

| Case | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Primary fixture | `[2, 0, 1, 2, 0]` | `[0, 0, 1, 2, 2]` (input unmutated) | `[0, 0, 1, 2, 2]` (input unmutated) | Pass |
| Rejection policy | `[0, 3, 1]`, `[-1, 0, 2]`, `[0, '1', 2]`, `[0, NaN, 2]`, `null`, `'20120'` | `RangeError` for invalid elements; `TypeError` for non-arrays | `RangeError` / `TypeError` thrown | Pass |
| Complexity (`n = 10`) | Cyclic `[2, 0, 1, ...]` of length 10 | `comparisons = 10`, `totalOperations <= 20` | `comparisons=10, swaps=7, totalOperations=17, replayStepCount=12` | Pass |
| Complexity (`n = 50`) | Cyclic `[2, 0, 1, ...]` of length 50 | `comparisons = 50`, `totalOperations <= 100` | `comparisons=50, swaps=33, totalOperations=83, replayStepCount=52` | Pass |
| Complexity (`n = 200`) | Cyclic `[2, 0, 1, ...]` of length 200 | `comparisons = 200`, `totalOperations <= 400` | `comparisons=200, swaps=133, totalOperations=333, replayStepCount=202` | Pass |

## Automated Checks

- `npm test -- src/algorithms/course/r62-t039.test.js`: Passed (1 test file, 4 tests passed in 3ms; 108ms total)
- `npm run build`: Passed (`vite build` transformed 4434 modules in 2.44s)
- `npm run lint`: Passed (`eslint` exited 0 with 0 warnings)
- `npx prettier --check "src/**/*.{js,jsx,css}"`: Passed
- `npm run type-check`: Passed (`tsc --noEmit` exited 0)
