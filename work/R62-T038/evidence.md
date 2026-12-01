# Verification Evidence — Issue #13 (R62-T038)

- **Student:** Sanvi Sharma (`2601010318`)
- **Branch:** `R62-T038`
- **Target module:** `src/algorithms/searching/shortestPathSources.js`
- **Selected displayed snippet:** `shortestPathSources.dijkstra.network.python.code` (`dijkstra` / `network` / `python`)
- **Test file:** `src/algorithms/course/r62-t038.test.js`
- **Note for upstream PRs:** Remove `work/R62-T038/` before submitting to a later upstream branch.

## Tool Versions

- **Node.js:** `v26.14.0`
- **npm:** `11.21.3`
- **Python:** `Python 3.14.10`
- **Vitest:** `vitest/4.1.7 darwin-arm64 node-v26.14.0`
- **Vite:** `v7.1.11`

## Inputs & Expected vs. Actual

| Case | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Collection shape & exports | `Object.keys(shortestPathModule)`, `Object.keys(shortestPathSources)` | `['shortestPathSources', 'getSource']`, first entry `'dijkstra'`, `['network', 'grid']` | Exact match | Pass |
| Displayed example | `dijkstra({'A': {'B': 1, 'C': 4}, 'B': {'C': 2}, 'C': {}}, 'A')` | `{'A': 0, 'B': 1, 'C': 3}` | `{'A': 0, 'B': 1, 'C': 3}` | Pass |
| Independent graph + unreachable | `dijkstra({'S': {'X': 5, 'Y': 2}, 'X': {'Z': 1}, 'Y': {'X': 1, 'Z': 7}, 'Z': {}, 'U': {}}, 'S')` | `{'S': 0, 'X': 3, 'Y': 2, 'Z': 4, 'U': 'inf'}` | `{'S': 0, 'X': 3, 'Y': 2, 'Z': 4, 'U': 'inf'}` | Pass |
| Unsupported inputs | `dijkstra({'A': {'B': 2}, 'B': {}}, 'Z')`; invalid `getSource` keys | Non-zero exit with `KeyError: 'Z'`; `getSource` returns `''` | Non-zero exit with `KeyError: 'Z'`; `''` returned | Pass |

## Automated Checks

- `npm test -- src/algorithms/course/r62-t038.test.js`: Passed (1 test file, 4 tests passed in 78ms; 189ms total)
- `npm run build`: Passed (`vite build` transformed 4434 modules in 2.46s)
- `npm run lint`: Passed (`eslint` exited 0 with 0 warnings)
- `npx prettier --check "src/**/*.{js,jsx,css}"`: Passed
- `npm run type-check`: Passed (`tsc --noEmit` exited 0)
