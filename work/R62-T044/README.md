# R62-T044 — Queue Using Two Stacks

**Student:** Drishti Jain  
**Student ID:** 2601010129  
**Section:** B  
**Task:** 4 of 5

## Implementation

Created `src/algorithms/course/queue-using-two-stacks.js`.

The `queueUsingTwoStacks(operations)` function implements a FIFO queue using two stacks:

- `inStack`: stores newly enqueued elements.
- `outStack`: supplies elements for dequeue operations.
- When `outStack` is empty, elements are transferred from `inStack` to `outStack`.

## Queue invariant

The queue order is always:

`reverse(outStack) + inStack`

The function records the operation, dequeued value, both stack states, and queue state after every operation.

Each recorded snapshot uses independent array copies so later operations cannot mutate earlier snapshots.

## Required sequence

Operations:
- Enqueue A
- Enqueue B
- Dequeue
- Enqueue C
- Dequeue
- Dequeue

Expected dequeue order: A, B, C.

Expected queue states:
- [A]
- [A, B]
- [B]
- [B, C]
- [C]
- []

## Verification

- Focused Vitest tests: 4 passed, 0 failed.
- Production build: Passed.
- ESLint: Passed.

Test file: `src/algorithms/course/r62-t044.test.js`.

No existing visualizer UI was changed. This task adds a standalone pure algorithm module.
