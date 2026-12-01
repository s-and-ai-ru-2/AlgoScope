# Verification Evidence — Issue #12 (R62-T037)

- **Student:** Sanvi Sharma (`2601010318`)
- **Branch:** `R62-T037`
- **Module:** `src/algorithms/course/maze-generation-with-dfs.js`
- **Test file:** `src/algorithms/course/r62-t037.test.js`
- **Note for upstream PRs:** Remove `work/R62-T037/` before submitting to a later upstream branch.

## Tool Versions

- **Node.js:** `v26.14.0`
- **npm:** `11.21.3`
- **Vitest:** `vitest/4.1.7 darwin-arm64 node-v26.14.0`
- **Vite:** `v7.1.11`

## Inputs & Expected vs. Actual

| Case | Input | Expected | Actual | Status |
| --- | --- | --- | --- | --- |
| Concrete 3x3 DFS fixture | `generateMazeDfs(3, 3, { seed: 42, start: [0, 0] })` | Deterministic spanning tree: 9 reachable cells, 8 undirected adjacent edges, 0 duplicates | 9 reachable cells, 8 edges, deterministic across runs | Pass |
| Seed sensitivity & bounds | `seed: 99`, invalid `rows=0`, out-of-bounds `start=[3, 0]` | Distinct tree for `seed=99`; `RangeError` for invalid inputs | Distinct edges; `RangeError` thrown | Pass |
| Source / pure / replay separation | `mazeDfsSources`, `pureResult.events`, `buildMazeDfsReplaySteps` | Pure events exclude `lineKey`/`message`; every `lineMap` entry resolves to matching non-empty line | Exact match | Pass |

## Automated Checks

- `npm test -- src/algorithms/course/r62-t037.test.js`: Passed (1 test file, 3 tests passed in 3ms; 109ms total)
- `npm run build`: Passed (`vite build` transformed 4434 modules in 2.46s)
- `npm run lint`: Passed (`eslint` exited 0 with 0 warnings)
- `npx prettier --check "src/**/*.{js,jsx,css}"`: Passed
- `npm run type-check`: Passed (`tsc --noEmit` exited 0)
