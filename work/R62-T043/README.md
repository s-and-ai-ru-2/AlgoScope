# R62-T043 — Sliding Window Maximum

**Student:** Drishti Jain  
**Student ID:** 2601010129  
**Section:** B  
**Task:** 3 of 5

## Implementation

Created `src/algorithms/course/sliding-window-maximum.js`.

The `slidingWindowMaximum(arr, k)` function returns the maximum element in every window of size `k`.

The implementation uses a deque of array indices to maintain useful candidates for the maximum.

- Time complexity: O(n)
- Auxiliary space complexity: O(n)
- Invalid window sizes return an empty array.
- The original input array is not modified.

## Test cases

| Input | Expected output |
|---|---|
| `[1,3,-1,-3,5,3,6,7]`, k = 3 | `[3,3,5,5,6,7]` |
| `[4,2,7,1,5]`, k = 2 | `[4,7,7,5]` |
| `[1,2,3]`, k = 0 | `[]` |
| `[2,8,4,6]`, k = 4 | `[8]` |

The smaller example was independently checked by manually calculating the maximum of each window.

## Verification

- Focused Vitest tests: 5 passed, 0 failed.
- Production build: Passed.
- ESLint: Passed.

The test file is `src/algorithms/course/r62-t043.test.js`.

No existing visualizer UI was changed. This task adds a standalone pure algorithm function.
