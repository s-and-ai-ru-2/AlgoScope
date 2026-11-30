/**
 * Euclid GCD Steps — pure algorithm/trace module (R62-T023).
 *
 * This module exposes:
 *   - euclidGCD(a, b)              — pure GCD computation (no steps)
 *   - euclidGCDTrace(a, b)         — ordered replay/trace steps
 *   - euclidGCDRemainders(a, b)    — the sequence of remainders produced
 *
 * Design contract
 * ───────────────
 * • Pure functions only — no UI, no routing, no React imports.
 * • Steps are plain serializable objects (no class instances).
 * • The existing `generateEuclideanGCDSteps` in
 *   src/algorithms/mathTheory/mathTheorySteps.jsx is the registered
 *   visualizer; this module must NOT duplicate that registration.
 *   It is intentionally scope-bounded so it can be unit-tested and
 *   referenced by a future independent replay consumer.
 *
 * Zero-input policy
 * ─────────────────
 * • gcd(0, 0) is mathematically undefined; this module throws a
 *   RangeError to surface the edge case explicitly rather than
 *   silently returning 0.
 * • gcd(n, 0) = n  and  gcd(0, n) = n  for n > 0, per the standard
 *   Euclidean convention — the while loop exits immediately because
 *   b is already 0.
 * • Negative inputs are normalised to their absolute values before
 *   processing so gcd(-54, 24) === gcd(54, 24) === 6.
 */

/**
 * Compute GCD of two non-negative integers using Euclid's algorithm.
 *
 * @param {number} a
 * @param {number} b
 * @returns {number} the greatest common divisor
 * @throws {TypeError}  when either argument is not a finite integer
 * @throws {RangeError} when both arguments are 0
 */
export function euclidGCD(a, b) {
  _validate(a, 'a')
  _validate(b, 'b')

  let x = Math.abs(a)
  let y = Math.abs(b)

  if (x === 0 && y === 0) {
    throw new RangeError('euclidGCD(0, 0) is undefined')
  }

  while (y !== 0) {
    const r = x % y
    x = y
    y = r
  }

  return x
}

/**
 * Return the ordered sequence of remainders (including the final 0)
 * produced by Euclid's algorithm on (a, b).
 *
 * Example: euclidGCDRemainders(54, 24) → [6, 0]
 *   step 1: 54 % 24 = 6
 *   step 2: 24 % 6  = 0  → algorithm stops, GCD = 6
 *
 * @param {number} a
 * @param {number} b
 * @returns {number[]} remainder sequence ending in 0
 */
export function euclidGCDRemainders(a, b) {
  _validate(a, 'a')
  _validate(b, 'b')

  let x = Math.abs(a)
  let y = Math.abs(b)

  if (x === 0 && y === 0) {
    throw new RangeError('euclidGCDRemainders(0, 0) is undefined')
  }

  const remainders = []

  while (y !== 0) {
    const r = x % y
    remainders.push(r)
    x = y
    y = r
  }

  return remainders
}

/**
 * Build a replay/trace of Euclid GCD computation steps for visualization.
 * Each step is a plain serializable object; no UI coupling.
 *
 * @param {number} a
 * @param {number} b
 * @returns {Array<Object>} ordered trace steps
 */
export function euclidGCDTrace(a, b) {
  _validate(a, 'a')
  _validate(b, 'b')

  let x = Math.abs(a)
  let y = Math.abs(b)

  if (x === 0 && y === 0) {
    throw new RangeError('euclidGCDTrace(0, 0) is undefined')
  }

  const steps = []

  steps.push({
    type: 'start',
    a: x,
    b: y,
    message: `Start: gcd(${x}, ${y})`,
  })

  while (y !== 0) {
    const remainder = x % y

    steps.push({
      type: 'modulo',
      a: x,
      b: y,
      remainder,
      message: `gcd(${x}, ${y}) → ${x} % ${y} = ${remainder}`,
    })

    x = y
    y = remainder

    steps.push({
      type: 'assign',
      a: x,
      b: y,
      message: `→ gcd(${x}, ${y})`,
    })
  }

  steps.push({
    type: 'complete',
    result: x,
    message: `GCD = ${x}`,
  })

  return steps
}

// ─── Internal helpers ─────────────────────────────────────────────────────────

function _validate(n, name) {
  if (typeof n !== 'number' || !Number.isFinite(n) || !Number.isInteger(n)) {
    throw new TypeError(
      `${name} must be a finite integer, received: ${String(n)}`
    )
  }
}
