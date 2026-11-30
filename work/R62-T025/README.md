# R62-T025 — LRU Cache: Deterministic Execution Evidence

Student: Shashwat Mehta (2601010456)
Task: R62-T025 · 5 of 5
Branch: R62-T025

## Environment

    Node:    v24.7.0
    npm:     11.5.2
    Vitest:  4.1.7
    Vite:    7.x (per package-lock.json)
    Platform: macOS (darwin-arm64)

## Files changed

- `src/algorithms/course/lru-cache.js` — new pure module (LRU class + trace generator)
- `src/algorithms/course/r62-t025.test.js` — 29 focused regression tests

## Primary fixture verified (capacity 2)

| Operation | cacheState (MRU→LRU) | size | evicted |
|-----------|----------------------|------|---------|
| `put(A, A_val)` | `[A]`       | 1 | null |
| `put(B, B_val)` | `[B, A]`    | 2 | null |
| `get(A)` → `A_val` | `[A, B]` | 2 (unchanged) | null |
| `put(C, C_val)` | `[C, A]`    | 2 | **B** ✅ |

- `get(A)` refreshes A to MRU without increasing size ✅
- `put(C)` evicts B (the LRU after A was refreshed), not A ✅

## Determinism

- Two runs of `lruCacheTrace(2, ops)` with identical operations produce
  byte-identical step sequences (verified via JSON.stringify equality) ✅
- No `Date.now()`, `Math.random()` or ID counters in trace output ✅
- Animation timing exposed as plain `duration` field (init: 500, put: 700, get: 600) ✅

## Checks

| Command | Result |
|---------|--------|
| `npm test -- src/algorithms/course/r62-t025.test.js` | ✅ 29/29 passed, exit 0 |
| `npm run build` | ✅ exit 0 |
| `npm run lint` | ✅ 0 warnings, exit 0 |

## Transcript

```
$ npm test -- src/algorithms/course/r62-t025.test.js
> vitest run src/algorithms/course/r62-t025.test.js
 RUN  v4.1.7
 Test Files  1 passed (1)
      Tests  29 passed (29)
exit code 0

$ npm run build
✓ built in 2.47s
exit code 0

$ npm run lint
eslint . ...
exit code 0
```
