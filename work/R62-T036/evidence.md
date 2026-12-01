# Verification Evidence — Issue #11 (R62-T036)

- **Student:** Sanvi Sharma (`2601010318`)
- **Branch:** `R62-T036`
- **Target module:** `src/algorithms/searching/searchingSources.js`
- **Selected displayed snippet:** `searchingSources.linearSearch.javascript.code` (`linearSearch`, `javascript`)
- **Test file:** `src/algorithms/course/r62-t036.test.js`
- **Note for upstream PRs:** Remove `work/R62-T036/` before submitting to a later upstream branch.

## Tool Versions

- **Node.js:** `v26.14.0`
- **npm:** `11.21.3`
- **Vitest:** `vitest/4.1.7 darwin-arm64 node-v26.14.0`
- **Vite:** `v7.1.11`

## Inputs & Expected vs. Actual

| Case | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Collection shape & exports | `Object.keys(searchingModule)`, `Object.keys(searchingSources)` | `['searchingSources', 'getSearchingSource']`, first entry `'linearSearch'`, 7 language keys preserved | Exact match | Pass |
| Displayed example | `linearSearch([10, 25, 30, 45], 30)` | `2` | `2` | Pass |
| Independently computed inputs | `linearSearch([5, 8, 5, 1], 5)`, `linearSearch([5, 8, 5, 1], 1)`, `linearSearch([5, 8, 5, 1], 9)`, `linearSearch([], 5)` | `0`, `3`, `-1`, `-1` | `0`, `3`, `-1`, `-1` | Pass |

## Automated Checks

- `npm test -- src/algorithms/course/r62-t036.test.js`: Passed (1 test file, 3 tests passed in 2ms; 105ms total)
- `npm run build`: Passed (`vite build` transformed 4434 modules in 2.54s)
- `npm run lint`: Passed (`eslint` exited 0 with 0 warnings)
- `npx prettier --check "src/**/*.{js,jsx,css}"`: Passed
- `npm run type-check`: Passed (`tsc --noEmit` exited 0)
