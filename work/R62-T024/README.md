# R62-T024 — binarySearchSteps Invariant/Property Checks Evidence

Student: Shashwat Mehta (2601010456)
Task: R62-T024 · 4 of 5
Branch: R62-T024

## Environment

    Node:    v24.7.0
    npm:     11.5.2
    Vitest:  4.1.7
    Vite:    7.x (per package-lock.json)
    Platform: macOS (darwin-arm64)

## Files changed

- `src/algorithms/course/r62-t024.test.js` — 40 focused invariant/property regression tests

No new pure module needed: `generateBinarySearchSteps` already exists and is correctly implemented in `src/algorithms/searching/binarySearchSteps.js`.

## Fixtures verified

| Input         | Target | Expected result        | Status |
|---------------|--------|------------------------|--------|
| `[2, 4, 6, 8]` | `2`   | found at index 0       | ✅ |
| `[2, 4, 6, 8]` | `8`   | found at index 3       | ✅ |
| `[2, 4, 6, 8]` | `5`   | not found (miss)       | ✅ |
| `[7]`          | `7`   | found at index 0       | ✅ |
| `[7]`          | `1`   | not found (miss)       | ✅ |
| `[]`           | `5`   | not found (empty)      | ✅ |

## Invariants checked

| ID | Invariant | Status |
|----|-----------|--------|
| I1 | `low <= high` on every loop/mid/compare step | ✅ |
| I2 | `mid = floor((low + high) / 2)` on every mid step | ✅ |
| I3 | Array snapshots not mutated by later steps | ✅ |
| I4 | `indices` tuple is `[mid, low, high]` on mid/compare/bounds-update/found steps | ✅ |
| I5 | Miss sentinel: `foundIndex` is `null` on every non-found step | ✅ |
| I6 | Duplicate-index contract: `indices = [0, 0, 0]` for singleton when `low=high=mid=0` | ✅ |

## Checks

| Command | Result |
|---------|--------|
| `npm test -- src/algorithms/course/r62-t024.test.js` | ✅ 40/40 passed, exit 0 |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ 0 warnings, exit 0 |

## Transcript

```
$ npm test -- src/algorithms/course/r62-t024.test.js
> vitest run src/algorithms/course/r62-t024.test.js
 RUN  v4.1.7
 Test Files  1 passed (1)
      Tests  40 passed (40)
exit code 0

$ npm run build
✓ built in 2.50s
exit code 0

$ npm run lint
eslint . ...
exit code 0
```
