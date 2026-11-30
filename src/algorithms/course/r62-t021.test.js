/**
 * R62-T021 — Prefix Sums contract regression tests.
 *
 * Explicit fixture:
 *   Input: [2, -1, 3]
 *   Exclusive prefix array: [0, 2, 1, 4]
 *   range [1, 3) sums to 2
 *
 * Run:
 *   npm test -- src/algorithms/course/r62-t021.test.js
 */

import { describe, it, expect } from 'vitest'
import {
  exclusivePrefixSums,
  inclusivePrefixSums,
  rangeSum,
  prefixSumsTrace,
} from './prefix-sums.js'

// ─── Core fixture ─────────────────────────────────────────────────────────────

describe('exclusivePrefixSums — explicit fixture [2,-1,3]', () => {
  it('[2,-1,3] produces exclusive prefix array [0,2,1,4]', () => {
    expect(exclusivePrefixSums([2, -1, 3])).toEqual([0, 2, 1, 4])
  })

  it('output length is input.length + 1', () => {
    const input = [2, -1, 3]
    const prefix = exclusivePrefixSums(input)
    expect(prefix).toHaveLength(input.length + 1)
  })

  it('first element is always 0 (exclusive semantics)', () => {
    expect(exclusivePrefixSums([2, -1, 3])[0]).toBe(0)
  })

  it('last element equals the full sum of the input', () => {
    const input = [2, -1, 3]
    const prefix = exclusivePrefixSums(input)
    const fullSum = input.reduce((a, b) => a + b, 0)
    expect(prefix[prefix.length - 1]).toBe(fullSum) // 4
  })

  /**
   * Intentional failure guard: mutating one of the intermediate expected
   * values confirms the test fails on a wrong implementation.
   */
  it('fails on a wrong implementation — guards against P[2] = 3 (incorrect)', () => {
    const prefix = exclusivePrefixSums([2, -1, 3])
    expect(prefix[2]).not.toBe(3)   // 1 is correct; 3 would be wrong
    expect(prefix[2]).toBe(1)
  })
})

// ─── Range query ──────────────────────────────────────────────────────────────

describe('rangeSum — explicit fixture range [1,3) on [2,-1,3]', () => {
  it('range [1,3) sums to 2', () => {
    expect(rangeSum([2, -1, 3], 1, 3)).toBe(2)
  })

  it('range [0,3) sums to 4 (full array)', () => {
    expect(rangeSum([2, -1, 3], 0, 3)).toBe(4)
  })

  it('range [0,1) sums to 2 (single element)', () => {
    expect(rangeSum([2, -1, 3], 0, 1)).toBe(2)
  })

  it('empty range [1,1) sums to 0', () => {
    expect(rangeSum([2, -1, 3], 1, 1)).toBe(0)
  })

  it('fails on a wrong implementation — rangeSum([2,-1,3],1,3) !== 3', () => {
    expect(rangeSum([2, -1, 3], 1, 3)).not.toBe(3)
  })
})

// ─── Inclusive prefix ─────────────────────────────────────────────────────────

describe('inclusivePrefixSums — [2,-1,3]', () => {
  it('produces inclusive prefix array [2,1,4]', () => {
    expect(inclusivePrefixSums([2, -1, 3])).toEqual([2, 1, 4])
  })

  it('output length equals input length', () => {
    expect(inclusivePrefixSums([2, -1, 3])).toHaveLength(3)
  })

  it('exclusive P[i+1] === inclusive Q[i] for all i', () => {
    const input = [2, -1, 3]
    const ex = exclusivePrefixSums(input)
    const inc = inclusivePrefixSums(input)
    for (let i = 0; i < input.length; i++) {
      expect(ex[i + 1]).toBe(inc[i])
    }
  })
})

// ─── Additional correctness cases ─────────────────────────────────────────────

describe('exclusivePrefixSums — additional cases', () => {
  it('empty array produces [0]', () => {
    expect(exclusivePrefixSums([])).toEqual([0])
  })

  it('single-element array [5] produces [0,5]', () => {
    expect(exclusivePrefixSums([5])).toEqual([0, 5])
  })

  it('all-zeros [0,0,0] produce [0,0,0,0]', () => {
    expect(exclusivePrefixSums([0, 0, 0])).toEqual([0, 0, 0, 0])
  })

  it('negative-only [-3,-2,-1] produce [0,-3,-5,-6]', () => {
    expect(exclusivePrefixSums([-3, -2, -1])).toEqual([0, -3, -5, -6])
  })

  it('throws TypeError for non-array input', () => {
    expect(() => exclusivePrefixSums(null)).toThrow(TypeError)
    expect(() => exclusivePrefixSums('1,2,3')).toThrow(TypeError)
  })

  it('throws TypeError when elements are non-finite', () => {
    expect(() => exclusivePrefixSums([1, NaN, 3])).toThrow(TypeError)
    expect(() => exclusivePrefixSums([1, Infinity, 3])).toThrow(TypeError)
  })
})

// ─── Trace contract ───────────────────────────────────────────────────────────

describe('prefixSumsTrace — replay/trace contract', () => {
  const trace = prefixSumsTrace([2, -1, 3])

  it('starts with an init step', () => {
    expect(trace[0].type).toBe('init')
    expect(trace[0].input).toEqual([2, -1, 3])
  })

  it('ends with a done step containing the full exclusive prefix array', () => {
    const last = trace[trace.length - 1]
    expect(last.type).toBe('done')
    expect(last.prefix).toEqual([0, 2, 1, 4])
  })

  it('has n+2 steps for n inputs (init + n accumulations + done)', () => {
    expect(trace).toHaveLength(5) // 1 init + 3 accumulate + 1 done
  })

  it('each accumulate step carries the correct runningSum', () => {
    const accumSteps = trace.filter((s) => s.type === 'accumulate')
    expect(accumSteps[0].runningSum).toBe(2)
    expect(accumSteps[1].runningSum).toBe(1)
    expect(accumSteps[2].runningSum).toBe(4)
  })

  it('every step is a plain serializable object (no class instances)', () => {
    for (const step of trace) {
      expect(Object.getPrototypeOf(step)).toBe(Object.prototype)
    }
  })
})
