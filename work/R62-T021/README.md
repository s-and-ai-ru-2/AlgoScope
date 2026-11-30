# R62-T021 — Prefix Sums Contract Regression Evidence

Student: Shashwat Mehta (2601010456)
Task: R62-T021 · prefix sums in `src/App.jsx`
Branch: R62-T021

## Environment

    Node:      v24.7.0
    npm:       11.5.2
    Vitest:    4.1.7
    Vite:      7.x (per package-lock.json)
    Platform:   macOS (darwin-arm64)

## Files changed

- `src/algorithms/course/prefix-sums.js` — new pure algorithm module implementing the bounded algorithm/trace contract: `exclusivePrefixSums`, `inclusivePrefixSums`, `rangeSum`, `prefixSumsTrace`.
- `src/algorithms/course/r62-t021.test.js` — focused contract regression test.

No UI registration was required for this task (pure algorithm module only, per issue guidance).

## Explicit fixture

- Input: `[2, -1, 3]`
- Exclusive prefix array: `[0, 2, 1, 4]`
- Range `[1, 3)` sums to `2` (computed as `P[3] - P[1] = 4 - 2 = 2`)

## Checks

All three commands were run and exited with code 0 (see transcript below).

| Command | Result |
|---------|--------|
| `npm test -- src/algorithms/course/r62-t021.test.js` | PASS (24/24 tests, exit 0) |
| `npm run build` | PASS (exit 0, built in ~2.8s) |
| `npm run lint` | PASS (exit 0, 0 warnings) |

## Expected vs. actual

| Assertion | Expected | Actual | Status |
|-----------|----------|--------|--------|
| `exclusivePrefixSums([2,-1,3])` | `[0,2,1,4]` | `[0,2,1,4]` | PASS |
| `rangeSum([2,-1,3], 1, 3)` | `2` | `2` | PASS |
| `inclusivePrefixSums([2,-1,3])` | `[2,1,4]` | `[2,1,4]` | PASS |
| `prefixSumsTrace([2,-1,3])` final prefix | `[0,2,1,4]` | `[0,2,1,4]` | PASS |
| Negative mutation check `P[2] !== 3` | `1` (not 3) | `1` | PASS |
| Negative range check `rangeSum !== 3` | `2` (not 3) | `2` | PASS |

## Failure guard

The test asserts specific values (not shape-only), so an incorrect implementation (e.g. an inclusive-prefix implementation returning `[2,1,4,4]`, or a wrong range sum) would fail. The negative assertions (`expect(...).not.toBe(3)`) document the exact wrong values checked against.

## Transcript

```
$ npm test -- src/algorithms/course/r62-t021.test.js
> vitest run src/algorithms/course/r62-t021.test.js
 RUN  v4.1.7
 Test Files  1 passed (1)
      Tests  24 passed (24)
exit code 0

$ npm run build
vite build
✓ built in 2.79s
exit code 0

$ npm run lint
eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0
exit code 0
```
