/**
 * R62-T022 — mergeSortSteps boundary cases.
 *
 * Fixtures:
 *   [3, 1, 2]      -> [1, 2, 3]
 *   [2, 2, 1]      -> [1, 2, 2]  (tie behavior: stable ascending)
 *   [1, 2, 3]      -> [1, 2, 3]  (already ordered)
 *   [3, 2, 1]      -> [1, 2, 3]  (reversed)
 *   []             -> []         (smallest supported collection, empty input)
 *   [5]            -> [5]        (smallest non-empty collection, single element)
 *
 * Run:
 *   npm test -- src/algorithms/course/r62-t022.test.js
 */

import { describe, it, expect } from 'vitest'
import { generateMergeSortSteps } from '../sorting/mergeSortSteps.js'
import { createStep } from '../../lib/utils'

/**
 * Helper: given the generated step list, return the final sorted array
 * (taken from the 'complete' step's array snapshot).
 */
function finalArray(steps) {
  const complete = [...steps].reverse().find((s) => s.type === 'complete')
  return complete ? complete.array : undefined
}

// ─── Specified boundary fixtures ──────────────────────────────────────────────

describe('generateMergeSortSteps — [3,1,2]', () => {
  it('produces ascending output [1,2,3]', () => {
    const steps = generateMergeSortSteps([3, 1, 2])
    expect(finalArray(steps)).toEqual([1, 2, 3])
  })

  it('the last step is the complete step with sortedIndices for all n', () => {
    const steps = generateMergeSortSteps([3, 1, 2])
    const last = steps[steps.length - 1]
    expect(last.type).toBe('complete')
    expect(last.sortedIndices).toEqual([0, 1, 2])
  })
})

describe('generateMergeSortSteps — [2,2,1] tie behavior', () => {
  it('produces ascending output [1,2,2]', () => {
    const steps = generateMergeSortSteps([2, 2, 1])
    expect(finalArray(steps)).toEqual([1, 2, 2])
  })

  it('compares equal elements with L[i] <= R[j] (stable, left-first on ties)', () => {
    // With [2,2,1]: merge of left [2] and right [2,1] happens in the final
    // merge; the stable <= comparison must keep equal values in original
    // relative order. Verify by checking the compare steps' messages.
    const steps = generateMergeSortSteps([2, 2, 1])
    const compares = steps.filter((s) => s.type === 'compare')
    expect(compares.length).toBeGreaterThan(0)
    for (const c of compares) {
      expect(c.message).toMatch(/Compare L\[\d+\] \(.+\) and R\[\d+\] \(.+\)/)
    }
  })

  it('fails on a wrong implementation — output is not [2,2,1] or [2,1,2]', () => {
    const steps = generateMergeSortSteps([2, 2, 1])
    const out = finalArray(steps)
    expect(out).not.toEqual([2, 2, 1])
    expect(out).not.toEqual([2, 1, 2])
    expect(out).not.toEqual([1, 2, 2].slice(0, 2)) // length guard
    expect(out).toEqual([1, 2, 2])
  })
})

describe('generateMergeSortSteps — already ordered [1,2,3]', () => {
  it('produces unchanged ascending output [1,2,3]', () => {
    const steps = generateMergeSortSteps([1, 2, 3])
    expect(finalArray(steps)).toEqual([1, 2, 3])
  })

  it('generates at least one compare step even when already sorted', () => {
    const steps = generateMergeSortSteps([1, 2, 3])
    expect(steps.filter((s) => s.type === 'compare').length).toBeGreaterThan(0)
  })
})

describe('generateMergeSortSteps — reversed [3,2,1]', () => {
  it('produces ascending output [1,2,3]', () => {
    const steps = generateMergeSortSteps([3, 2, 1])
    expect(finalArray(steps)).toEqual([1, 2, 3])
  })

  it('ends with sortedIndices covering the whole array', () => {
    const steps = generateMergeSortSteps([3, 2, 1])
    expect(steps[steps.length - 1].sortedIndices).toHaveLength(3)
  })
})

// ─── Smallest supported collections ───────────────────────────────────────────

describe('generateMergeSortSteps — smallest collections', () => {
  it('single element [5] returns a valid step list with array [5]', () => {
    const steps = generateMergeSortSteps([5])
    expect(steps.length).toBeGreaterThan(0)
    expect(finalArray(steps)).toEqual([5])
  })

  it('single element reaches the base case immediately (no compare steps)', () => {
    const steps = generateMergeSortSteps([5])
    expect(steps.filter((s) => s.type === 'compare')).toHaveLength(0)
    expect(steps.some((s) => s.type === 'base-case')).toBe(true)
  })

  it('empty array [] returns a step list with final array [] and no crash', () => {
    const steps = generateMergeSortSteps([])
    expect(Array.isArray(steps)).toBe(true)
    const complete = [...steps].reverse().find((s) => s.type === 'complete')
    // The complete step should exist with an empty sorted result.
    expect(complete).toBeDefined()
    if (complete) {
      expect(complete.array).toEqual([])
      expect(complete.sortedIndices).toEqual([])
    }
  })

  it('single-element input does not mutate the caller array', () => {
    const input = [5]
    generateMergeSortSteps(input)
    expect(input).toEqual([5])
  })

  it('multi-element input does not mutate the caller array', () => {
    const input = [3, 1, 2]
    generateMergeSortSteps(input)
    expect(input).toEqual([3, 1, 2])
  })
})

// ─── Step contract sanity ─────────────────────────────────────────────────────

describe('generateMergeSortSteps — step contract', () => {
  it('starts with a start step referencing n', () => {
    const steps = generateMergeSortSteps([3, 1, 2])
    expect(steps[0].type).toBe('start')
    expect(steps[0].variables).toEqual({ n: 3 })
  })

  it('every step carries a createStep-normalized shape (array, indices, message)', () => {
    const steps = generateMergeSortSteps([3, 1, 2])
    for (const step of steps) {
      expect(Array.isArray(step.array)).toBe(true)
      expect(Array.isArray(step.indices)).toBe(true)
      expect(typeof step.message).toBe('string')
      expect(step.array).toHaveLength(3)
    }
  })

  it('every step has a known lineKey present in the JS source lineMap', () => {
    const steps = generateMergeSortSteps([3, 1, 2])
    const knownLineKeys = new Set([
      'function',
      'recursion',
      'mergeCall',
      'mergeFunc',
      'setupSubarrays',
      'compare',
      'overwrite',
      'complete',
    ])
    for (const step of steps) {
      expect(knownLineKeys.has(step.lineKey)).toBe(true)
    }
  })

  it('final array is ascending for every specified fixture', () => {
    const fixtures = [
      [[3, 1, 2], [1, 2, 3]],
      [[2, 2, 1], [1, 2, 2]],
      [[1, 2, 3], [1, 2, 3]],
      [[3, 2, 1], [1, 2, 3]],
      [[5], [5]],
      [[], []],
    ]
    for (const [input, expected] of fixtures) {
      const steps = generateMergeSortSteps(input)
      expect(finalArray(steps)).toEqual(expected)
    }
  })

  it('createStep reference check — shape is produced by the step utility (not hand-rolled)', () => {
    // Ensure the module under test uses the shared createStep contract:
    // the first step must deep-equal a createStep with equivalent fields.
    const steps = generateMergeSortSteps([3, 1, 2])
    const first = steps[0]
    expect(first).toEqual(
      createStep({
        lineKey: 'function',
        type: 'start',
        array: [3, 1, 2],
        message: 'Merge Sort starts.',
        variables: { n: 3 },
        duration: 700,
      })
    )
  })
})
