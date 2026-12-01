# Verification Evidence — Issue #25 (R62-T030)

- **Student:** Henal (`2601010422`)
- **Branch:** `student/2601010422/R62-T030`
- **Registered visualization reused:** `/sort?algo=counting` -> `Visualizer` (`src/components/sortingAlgo/Visualizer.jsx`)
- **Algorithm module:** `src/algorithms/sorting/countingSortSteps.js`
- **Test file:** `src/algorithms/course/r62-t030.test.js`
- **Note for upstream PRs:** Remove `work/R62-T030/` before submitting to a later upstream branch.

## Tool Versions

- **Node.js:** `v26.13.1`
- **npm:** `11.20.0`
- **Vitest:** `vitest/4.1.7 darwin-arm64 node-v26.13.1`
- **Vite:** `vite/7.1.11 darwin-arm64 node-v26.13.1`
- **ESLint:** `v9.38.0`
- **Git:** `git version 2.54.0 (Apple Git-157)`

## Inputs & Expected vs. Actual

| Case | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Unsorted | `[3, 1, 2]` | Pure `sorted: [1, 2, 3]`, final replay step `array: [1, 2, 3]` | Exact match | Pass |
| Duplicates | `[2, 2, 1]` | Pure `sorted: [1, 2, 2]`, `prefixSum: [1, 3]`, `placeElements` indices `[0, 2, 1]` | Exact match | Pass |
| Already ordered | `[1, 2, 3]` | Pure `sorted: [1, 2, 3]`, final replay step `array: [1, 2, 3]` | Exact match | Pass |
| Reversed | `[3, 2, 1]` | Pure `sorted: [1, 2, 3]`, final replay step `array: [1, 2, 3]` | Exact match | Pass |
| Smallest & invalid | `[]`, `[0]`, `[-1, 2]`, `[1.5]` | `[]` -> `[]`, `[0]` -> `[0]`, negative/float -> throws `RangeError` | Exact match | Pass |
| Temporary 1-condition mutant | `count[i] += count[i - 1]` -> `count[i] = count[i - 1]` | `r62-t030.test.js` rejects mutant (fails) | Rejected (`2 failed | 2 passed`, `sorted` became `[undefined, undefined, undefined]`); mutant reverted | Pass |

## Command Results

- `npm test -- src/algorithms/course/r62-t030.test.js` (clean): Passed (`1` test file, `4` tests passed in `3ms`)
- `npm run build`: Passed (`vite build` transformed 4434 modules and built `dist/`)
- `npm run lint`: Passed (ESLint exited `0` with `0` warnings)
- `npx prettier --check src/algorithms/sorting/countingSortSteps.js src/algorithms/course/r62-t030.test.js`: Passed
- `npm run type-check`: Passed (`tsc --noEmit` exited `0`)
