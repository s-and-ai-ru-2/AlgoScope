# R62-T023 — Euclid GCD Steps: Independent Reference Comparison Evidence

Student: Shashwat Mehta (2601010456)
Task: R62-T023 · 3 of 5
Branch: R62-T023

## Environment

    Node:    v24.7.0
    npm:     11.5.2
    Vitest:  4.1.7
    Vite:    7.x (per package-lock.json)
    Platform: macOS (darwin-arm64)

## Files changed

- `src/algorithms/course/euclid-gcd-steps.js` — new pure algorithm/trace module exporting `euclidGCD`, `euclidGCDRemainders`, `euclidGCDTrace` (bounded contract, no UI coupling)
- `src/algorithms/course/r62-t023.test.js` — 31 focused regression tests with independent reference comparison

## Explicit fixture verified

| Assertion | Expected | Actual |
|-----------|----------|--------|
| `euclidGCD(54, 24)` | `6` | ✅ `6` |
| `euclidGCDRemainders(54, 24)` | `[6, 0]` | ✅ `[6, 0]` |
| First remainder: `54 % 24` | `6` | ✅ `6` |
| Independent reference (prime factorisation): `2¹×3¹` | `6` | ✅ `6` |
| Cross-check vs registered visualizer `generateEuclideanGCDSteps` | `6` | ✅ `6` |

## Zero-input policy

| Input | Behaviour |
|-------|-----------|
| `gcd(n, 0)` for `n > 0` | Returns `n` (loop exits immediately, `b` already 0) |
| `gcd(0, n)` for `n > 0` | Returns `n` (one iteration: `n % 0` → `x=n, y=0`) |
| `gcd(0, 0)` | Throws `RangeError('euclidGCD(0, 0) is undefined')` |
| `gcd(-54, 24)` | Returns `6` (inputs normalised via `Math.abs`) |

## Checks

| Command | Result |
|---------|--------|
| `npm test -- src/algorithms/course/r62-t023.test.js` | ✅ 31/31 passed, exit 0 |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ 0 warnings, exit 0 |

## Transcript

```
$ npm test -- src/algorithms/course/r62-t023.test.js
> vitest run src/algorithms/course/r62-t023.test.js
 RUN  v4.1.7
 Test Files  1 passed (1)
      Tests  31 passed (31)
exit code 0

$ npm run build
✓ built in 2.50s
exit code 0

$ npm run lint
eslint . ...
exit code 0
```
