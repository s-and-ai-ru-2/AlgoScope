# R62-T022 — mergeSortSteps Boundary Cases Evidence

Student: Shashwat Mehta (2601010456)
Task: R62-T022 · 2 of 5
Branch: R62-T022

## Environment

    Node:    v24.7.0
    npm:     11.5.2
    Vitest:  4.1.7
    Vite:    7.x (per package-lock.json)
    Platform: macOS (darwin-arm64)

## Files changed

- `src/algorithms/course/r62-t022.test.js` — 19 focused boundary-case regression tests for `generateMergeSortSteps`

No new pure module was needed: `generateMergeSortSteps` already exists and is correctly implemented in `src/algorithms/sorting/mergeSortSteps.js`.
No UI changes were made; the step contract and source mapping are verified in the tests.

## Boundary fixtures

| Input         | Expected output | Result |
|---------------|-----------------|--------|
| `[3, 1, 2]`   | `[1, 2, 3]`     | ✅ PASS |
| `[2, 2, 1]`   | `[1, 2, 2]`     | ✅ PASS |
| `[1, 2, 3]`   | `[1, 2, 3]`     | ✅ PASS |
| `[3, 2, 1]`   | `[1, 2, 3]`     | ✅ PASS |
| `[]`          | `[]`            | ✅ PASS |
| `[5]`         | `[5]`           | ✅ PASS |

## Tie behavior

The source uses `L[i] <= R[j]` in the merge comparison, which picks the left element first on equal values — standard stable-merge behavior. `[2, 2, 1]` correctly produces `[1, 2, 2]`.

## Checks

| Command | Result |
|---------|--------|
| `npm test -- src/algorithms/course/r62-t022.test.js` | ✅ 19/19 passed, exit 0 |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ 0 warnings, exit 0 |

## Transcript

```
$ npm test -- src/algorithms/course/r62-t022.test.js
> vitest run src/algorithms/course/r62-t022.test.js
 RUN  v4.1.7
 Test Files  1 passed (1)
      Tests  19 passed (19)
exit code 0

$ npm run build
✓ built in 2.53s
exit code 0

$ npm run lint
eslint . ...
exit code 0
```
