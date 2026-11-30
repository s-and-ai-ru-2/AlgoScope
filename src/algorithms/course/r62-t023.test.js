/**
 * R62-T023 — Euclid GCD steps: independent reference comparison.
 *
 * Explicit fixture:
 *   gcd(54, 24) → remainders [6, 0], GCD = 6
 *     step 1: 54 % 24 = 6
 *     step 2: 24 % 6  = 0  → GCD is 6
 *
 * Zero-input policy:
 *   gcd(n, 0) = n  for n > 0  (loop exits immediately, b already 0)
 *   gcd(0, n) = n  for n > 0  (single iteration: n % 0 skipped, x→n)
 *   gcd(0, 0) → RangeError    (mathematically undefined)
 *
 * Also exercises generateEuclideanGCDSteps from the registered visualizer
 * to confirm both implementations agree on the same fixture.
 *
 * Run:
 *   npm test -- src/algorithms/course/r62-t023.test.js
 */

import { describe, it, expect } from 'vitest'
import {
  euclidGCD,
  euclidGCDRemainders,
  euclidGCDTrace,
} from './euclid-gcd-steps.js'
import { generateEuclideanGCDSteps } from '../mathTheory/mathTheorySteps.jsx'

// ─── Core fixture: (54, 24) → remainders [6, 0], GCD = 6 ─────────────────────

describe('euclidGCD — explicit fixture (54, 24)', () => {
  it('gcd(54, 24) = 6', () => {
    expect(euclidGCD(54, 24)).toBe(6)
  })

  it('independent reference: hand-calculated gcd(54,24) via prime factorisation', () => {
    // 54 = 2 × 3³   24 = 2³ × 3   common factors: 2¹ × 3¹ = 6
    const reference = 6
    expect(euclidGCD(54, 24)).toBe(reference)
  })

  it('commutative: gcd(24, 54) = gcd(54, 24)', () => {
    expect(euclidGCD(24, 54)).toBe(euclidGCD(54, 24))
  })

  it('fails on wrong implementation — result is not 3, 12, or 54', () => {
    expect(euclidGCD(54, 24)).not.toBe(3)
    expect(euclidGCD(54, 24)).not.toBe(12)
    expect(euclidGCD(54, 24)).not.toBe(54)
  })
})

// ─── Remainder sequence ───────────────────────────────────────────────────────

describe('euclidGCDRemainders — explicit fixture (54, 24)', () => {
  it('(54, 24) produces remainder sequence [6, 0]', () => {
    expect(euclidGCDRemainders(54, 24)).toEqual([6, 0])
  })

  it('sequence has exactly 2 entries for (54, 24)', () => {
    expect(euclidGCDRemainders(54, 24)).toHaveLength(2)
  })

  it('first remainder is 54 % 24 = 6', () => {
    expect(euclidGCDRemainders(54, 24)[0]).toBe(6)
  })

  it('last remainder is always 0 (termination condition)', () => {
    const r = euclidGCDRemainders(54, 24)
    expect(r[r.length - 1]).toBe(0)
  })

  it('fails on wrong sequence — not [0, 6] or [6, 6]', () => {
    expect(euclidGCDRemainders(54, 24)).not.toEqual([0, 6])
    expect(euclidGCDRemainders(54, 24)).not.toEqual([6, 6])
  })
})

// ─── Trace steps ──────────────────────────────────────────────────────────────

describe('euclidGCDTrace — (54, 24)', () => {
  const trace = euclidGCDTrace(54, 24)

  it('starts with a start step for gcd(54, 24)', () => {
    expect(trace[0].type).toBe('start')
    expect(trace[0].a).toBe(54)
    expect(trace[0].b).toBe(24)
  })

  it('ends with a complete step carrying result = 6', () => {
    const last = trace[trace.length - 1]
    expect(last.type).toBe('complete')
    expect(last.result).toBe(6)
  })

  it('the first modulo step records remainder = 6 (54 % 24)', () => {
    const modStep = trace.find((s) => s.type === 'modulo')
    expect(modStep).toBeDefined()
    expect(modStep.remainder).toBe(6)
    expect(modStep.a).toBe(54)
    expect(modStep.b).toBe(24)
  })

  it('every step is a plain serializable object', () => {
    for (const step of trace) {
      expect(Object.getPrototypeOf(step)).toBe(Object.prototype)
    }
  })

  it('every step carries a message string', () => {
    for (const step of trace) {
      expect(typeof step.message).toBe('string')
      expect(step.message.length).toBeGreaterThan(0)
    }
  })
})

// ─── Additional GCD correctness cases ────────────────────────────────────────

describe('euclidGCD — additional reference pairs (hand-verified)', () => {
  it('gcd(48, 18) = 6  (classic textbook example)', () => {
    expect(euclidGCD(48, 18)).toBe(6)
  })

  it('gcd(100, 75) = 25', () => {
    expect(euclidGCD(100, 75)).toBe(25)
  })

  it('gcd(13, 7) = 1  (coprime)', () => {
    expect(euclidGCD(13, 7)).toBe(1)
  })

  it('gcd(12, 12) = 12  (equal inputs)', () => {
    expect(euclidGCD(12, 12)).toBe(12)
  })

  it('gcd(1, 1000000) = 1', () => {
    expect(euclidGCD(1, 1000000)).toBe(1)
  })

  it('handles negative inputs via absolute value: gcd(-54, 24) = 6', () => {
    expect(euclidGCD(-54, 24)).toBe(6)
    expect(euclidGCD(54, -24)).toBe(6)
    expect(euclidGCD(-54, -24)).toBe(6)
  })
})

// ─── Zero-input policy ────────────────────────────────────────────────────────

describe('euclidGCD — zero-input policy', () => {
  it('gcd(n, 0) = n for n > 0  (loop exits immediately)', () => {
    expect(euclidGCD(6, 0)).toBe(6)
    expect(euclidGCD(54, 0)).toBe(54)
  })

  it('gcd(0, n) = n for n > 0', () => {
    expect(euclidGCD(0, 6)).toBe(6)
    expect(euclidGCD(0, 24)).toBe(24)
  })

  it('gcd(0, 0) throws RangeError (mathematically undefined)', () => {
    expect(() => euclidGCD(0, 0)).toThrow(RangeError)
    expect(() => euclidGCD(0, 0)).toThrow('euclidGCD(0, 0) is undefined')
  })

  it('euclidGCDRemainders(n, 0) returns [] — b is already 0, loop never runs', () => {
    // When b = 0 the while loop is skipped immediately; there are no
    // remainder-producing iterations, so the sequence is empty.
    expect(euclidGCDRemainders(6, 0)).toEqual([])
  })

  it('euclidGCDTrace(0, 0) throws RangeError', () => {
    expect(() => euclidGCDTrace(0, 0)).toThrow(RangeError)
  })
})

// ─── TypeError guards ─────────────────────────────────────────────────────────

describe('euclidGCD — input validation', () => {
  it('throws TypeError for non-integer float', () => {
    expect(() => euclidGCD(1.5, 2)).toThrow(TypeError)
  })

  it('throws TypeError for NaN', () => {
    expect(() => euclidGCD(NaN, 6)).toThrow(TypeError)
  })

  it('throws TypeError for Infinity', () => {
    expect(() => euclidGCD(Infinity, 6)).toThrow(TypeError)
  })

  it('throws TypeError for string', () => {
    expect(() => euclidGCD('54', 24)).toThrow(TypeError)
  })
})

// ─── Cross-check against registered visualizer ───────────────────────────────

describe('cross-check: euclidGCD vs generateEuclideanGCDSteps (54, 24)', () => {
  it('the pure module result matches the registered visualizer final step', () => {
    const steps = generateEuclideanGCDSteps(54, 24)
    const complete = [...steps].reverse().find((s) => s.type === 'complete')
    expect(complete).toBeDefined()
    expect(complete.variables.result).toBe(euclidGCD(54, 24)) // both = 6
  })

  it('the registered visualizer also produces remainder 6 in the first compare step', () => {
    const steps = generateEuclideanGCDSteps(54, 24)
    const firstCompare = steps.find((s) => s.type === 'compare')
    expect(firstCompare).toBeDefined()
    expect(firstCompare.variables.remainder).toBe(6)
  })
})
