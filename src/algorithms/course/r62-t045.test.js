import { describe, it, expect } from 'vitest'
import { fastExponentiation } from './fast-exponentiation'

describe('R62-T045: Fast Exponentiation', () => {
  it('calculates 2^10 as 1024', () => {
    const output = fastExponentiation(2, 10)

    expect(output.result).toBe(1024)
    expect(output.base).toBe(2)
    expect(output.exponent).toBe(10)
  })

  it('returns 1 when the exponent is zero', () => {
    const output = fastExponentiation(7, 0)

    expect(output.result).toBe(1)
    expect(output.steps.map((step) => step.operation)).toEqual([
      'start',
      'complete',
    ])
  })

  it('uses a number of iterations based on exponent bit length', () => {
    const output = fastExponentiation(2, 10)
    const loopSteps = output.steps.filter(
      (step) =>
        step.operation === 'multiply' ||
        step.operation === 'skip-multiply'
    )

    // Binary 1010 has 4 bits, so there are 4 loop iterations.
    expect(loopSteps).toHaveLength(4)
    expect(output.steps).toHaveLength(10)
  })

  it('produces identical results and traces for identical inputs', () => {
    const first = fastExponentiation(3, 7)
    const second = fastExponentiation(3, 7)

    expect(second).toEqual(first)
  })

  it('records the correct intermediate results', () => {
    const output = fastExponentiation(2, 3)

    expect(
      output.steps
        .filter((step) => step.operation === 'multiply')
        .map((step) => step.result)
    ).toEqual([2, 8])

    expect(output.result).toBe(8)
  })

  it('rejects negative exponents', () => {
    expect(() => fastExponentiation(2, -1)).toThrow()
  })
})
