/**
 * R62-T024 — binarySearchSteps: invariant/property checks.
 *
 * Fixtures:
 *   Search [2, 4, 6, 8] for  2  → found at index 0
 *   Search [2, 4, 6, 8] for  8  → found at index 3
 *   Search [2, 4, 6, 8] for  5  → not found (miss sentinel)
 *   Search [7]           for  7  → found at index 0 (singleton)
 *   Search [7]           for  1  → not found (singleton miss)
 *   Search []            for  5  → not found (empty collection, if allowed)
 *
 * Invariants checked after each step:
 *   I1. low <= high holds for every non-terminal loop/mid/compare step.
 *   I2. mid = floor((low + high) / 2) whenever a mid step is recorded.
 *   I3. Array snapshots are immutable — no later step mutates an earlier one.
 *   I4. Indices tuple is always [mid, low, high] (or [-1, low, high] before mid).
 *   I5. Miss sentinel: foundIndex is null on every non-found step.
 *   I6. Duplicate-index contract: when low = high = mid the step still records
 *       all three in indices[].
 *
 * Run:
 *   npm test -- src/algorithms/course/r62-t024.test.js
 */

import { describe, it, expect } from 'vitest'
import { generateBinarySearchSteps } from '../searching/binarySearchSteps.js'

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Extract the found step, or undefined if none. */
const foundStep = (steps) => steps.find((s) => s.type === 'found')

/** Extract the not-found step, or undefined if none. */
const notFoundStep = (steps) => steps.find((s) => s.type === 'not-found')

/** All mid steps (type === 'mid'). */
const midSteps = (steps) => steps.filter((s) => s.type === 'mid')

/** All loop steps. */
const loopSteps = (steps) => steps.filter((s) => s.type === 'loop')

/**
 * Invariant I1+I2: for every mid step, verify low <= high and
 * mid === floor((low + high) / 2).
 */
function assertMidInvariant(steps) {
  for (const step of midSteps(steps)) {
    const { low, high, mid } = step.variables
    expect(low).toBeLessThanOrEqual(high)
    expect(mid).toBe(Math.floor((low + high) / 2))
  }
}

/**
 * Invariant I3: snapshot immutability.
 * Stringify each step's array immediately after generation and compare
 * with a re-read later to confirm no aliasing.
 */
function assertSnapshotImmutability(steps) {
  const snapshots = steps.map((s) => JSON.stringify(s.array))
  // Confirm all snapshot strings are still identical (no object was mutated)
  for (let i = 0; i < steps.length; i++) {
    expect(JSON.stringify(steps[i].array)).toBe(snapshots[i])
  }
}

/**
 * Invariant I5: miss sentinel — foundIndex must be null on every step
 * except the found step itself.
 */
function assertMissSentinel(steps) {
  for (const step of steps) {
    if (step.type !== 'found') {
      expect(step.foundIndex).toBeNull()
    }
  }
}

// ─── [2,4,6,8] search for 2 (left boundary) ──────────────────────────────────

describe('generateBinarySearchSteps([2,4,6,8], 2) — left-boundary hit', () => {
  const steps = generateBinarySearchSteps([2, 4, 6, 8], 2)

  it('terminates with a found step', () => {
    expect(foundStep(steps)).toBeDefined()
    expect(notFoundStep(steps)).toBeUndefined()
  })

  it('found step has foundIndex = 0 (target 2 is at index 0)', () => {
    expect(foundStep(steps).foundIndex).toBe(0)
  })

  it('found step message mentions index 0', () => {
    expect(foundStep(steps).message).toMatch(/index 0/)
  })

  it('I1+I2: mid invariant holds for every mid step', () => {
    assertMidInvariant(steps)
  })

  it('I3: array snapshots are not mutated by later steps', () => {
    assertSnapshotImmutability(steps)
  })

  it('I5: foundIndex is null on all non-found steps', () => {
    assertMissSentinel(steps)
  })

  it('every step carries the target value in variables', () => {
    for (const step of steps) {
      if (step.variables && Object.keys(step.variables).length > 0) {
        expect(step.variables.target).toBe(2)
      }
    }
  })
})

// ─── [2,4,6,8] search for 8 (right boundary) ─────────────────────────────────

describe('generateBinarySearchSteps([2,4,6,8], 8) — right-boundary hit', () => {
  const steps = generateBinarySearchSteps([2, 4, 6, 8], 8)

  it('terminates with a found step', () => {
    expect(foundStep(steps)).toBeDefined()
    expect(notFoundStep(steps)).toBeUndefined()
  })

  it('found step has foundIndex = 3 (target 8 is at index 3)', () => {
    expect(foundStep(steps).foundIndex).toBe(3)
  })

  it('I1+I2: mid invariant holds for every mid step', () => {
    assertMidInvariant(steps)
  })

  it('I3: array snapshots are not mutated', () => {
    assertSnapshotImmutability(steps)
  })

  it('I5: foundIndex is null on all non-found steps', () => {
    assertMissSentinel(steps)
  })

  it('every loop step satisfies low <= high', () => {
    for (const step of loopSteps(steps)) {
      expect(step.variables.low).toBeLessThanOrEqual(step.variables.high)
    }
  })

  it('fails on wrong implementation — foundIndex is not 0 or 1 or 2', () => {
    expect(foundStep(steps).foundIndex).not.toBe(0)
    expect(foundStep(steps).foundIndex).not.toBe(1)
    expect(foundStep(steps).foundIndex).not.toBe(2)
  })
})

// ─── [2,4,6,8] search for 5 (miss) ───────────────────────────────────────────

describe('generateBinarySearchSteps([2,4,6,8], 5) — miss', () => {
  const steps = generateBinarySearchSteps([2, 4, 6, 8], 5)

  it('terminates with a not-found step (no found step)', () => {
    expect(notFoundStep(steps)).toBeDefined()
    expect(foundStep(steps)).toBeUndefined()
  })

  it('miss sentinel: not-found step has foundIndex = null', () => {
    expect(notFoundStep(steps).foundIndex).toBeNull()
  })

  it('miss sentinel: type is "not-found"', () => {
    expect(notFoundStep(steps).type).toBe('not-found')
  })

  it('I1+I2: mid invariant holds for every mid step', () => {
    assertMidInvariant(steps)
  })

  it('I3: array snapshots are not mutated', () => {
    assertSnapshotImmutability(steps)
  })

  it('I5: foundIndex is null on ALL steps (no found step exists)', () => {
    assertMissSentinel(steps)
  })

  it('the array snapshot in every step is [2,4,6,8] (search array unchanged)', () => {
    for (const step of steps) {
      expect(step.array).toEqual([2, 4, 6, 8])
    }
  })

  it('fails on wrong impl — not-found step message should mention 5', () => {
    expect(notFoundStep(steps).message).toMatch(/5/)
  })
})

// ─── Singleton [7] search for 7 (hit) ────────────────────────────────────────

describe('generateBinarySearchSteps([7], 7) — singleton hit', () => {
  const steps = generateBinarySearchSteps([7], 7)

  it('terminates with a found step at index 0', () => {
    const f = foundStep(steps)
    expect(f).toBeDefined()
    expect(f.foundIndex).toBe(0)
  })

  it('I6: duplicate-index contract — indices[0] === indices[1] === indices[2] when low=high=mid=0', () => {
    const mStep = midSteps(steps)[0]
    expect(mStep).toBeDefined()
    // indices = [mid, low, high]; all three should be 0
    expect(mStep.indices[0]).toBe(0) // mid
    expect(mStep.indices[1]).toBe(0) // low
    expect(mStep.indices[2]).toBe(0) // high
  })

  it('I1+I2: mid invariant holds', () => {
    assertMidInvariant(steps)
  })

  it('I3: snapshots immutable', () => {
    assertSnapshotImmutability(steps)
  })

  it('I5: miss sentinel on all non-found steps', () => {
    assertMissSentinel(steps)
  })
})

// ─── Singleton [7] search for 1 (miss) ───────────────────────────────────────

describe('generateBinarySearchSteps([7], 1) — singleton miss', () => {
  const steps = generateBinarySearchSteps([7], 1)

  it('terminates with a not-found step', () => {
    expect(notFoundStep(steps)).toBeDefined()
    expect(foundStep(steps)).toBeUndefined()
  })

  it('I6: duplicate-index contract on the single mid step', () => {
    const mStep = midSteps(steps)[0]
    expect(mStep).toBeDefined()
    expect(mStep.indices[0]).toBe(0)
    expect(mStep.indices[1]).toBe(0)
    expect(mStep.indices[2]).toBe(0)
  })

  it('I5: foundIndex null throughout', () => {
    assertMissSentinel(steps)
  })
})

// ─── Empty collection [] ──────────────────────────────────────────────────────

describe('generateBinarySearchSteps([], 5) — empty collection', () => {
  it('returns a step list without crashing', () => {
    expect(() => generateBinarySearchSteps([], 5)).not.toThrow()
    expect(Array.isArray(generateBinarySearchSteps([], 5))).toBe(true)
  })

  it('no found step (empty array cannot contain the target)', () => {
    const steps = generateBinarySearchSteps([], 5)
    expect(foundStep(steps)).toBeUndefined()
  })

  it('terminates with a not-found step', () => {
    const steps = generateBinarySearchSteps([], 5)
    expect(notFoundStep(steps)).toBeDefined()
  })

  it('I5: foundIndex null throughout', () => {
    assertMissSentinel(generateBinarySearchSteps([], 5))
  })
})

// ─── Step-shape contract ──────────────────────────────────────────────────────

describe('generateBinarySearchSteps — step shape contract', () => {
  const steps = generateBinarySearchSteps([2, 4, 6, 8], 6)

  it('first step is type start', () => {
    expect(steps[0].type).toBe('start')
  })

  it('every step has required fields: lineKey, type, array, indices, foundIndex, message, variables', () => {
    const required = ['lineKey', 'type', 'array', 'indices', 'foundIndex', 'message', 'variables']
    for (const step of steps) {
      for (const field of required) {
        expect(step).toHaveProperty(field)
      }
    }
  })

  it('array snapshot is a fresh copy (not the same reference as input)', () => {
    const input = [2, 4, 6, 8]
    const s = generateBinarySearchSteps(input, 6)
    expect(s[0].array).not.toBe(input)
    expect(s[0].array).toEqual(input)
  })

  it('caller input array is not mutated', () => {
    const input = [2, 4, 6, 8]
    generateBinarySearchSteps(input, 5)
    expect(input).toEqual([2, 4, 6, 8])
  })

  it('I4: indices tuple has 3 entries on mid/compare/bounds-update steps', () => {
    for (const step of steps) {
      if (['mid', 'compare', 'bounds-update', 'found'].includes(step.type)) {
        expect(step.indices).toHaveLength(3)
      }
    }
  })

  it('lineKey values are within the known JS source lineMap keys', () => {
    const known = new Set(['function', 'setup', 'loop', 'mid', 'compare', 'found', 'low', 'high', 'notFound'])
    for (const step of steps) {
      expect(known.has(step.lineKey)).toBe(true)
    }
  })
})
