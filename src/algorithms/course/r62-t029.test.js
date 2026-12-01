import { describe, it, expect } from 'vitest'
import {
  computeSieve,
  buildSieveReplaySteps,
  generateSieveSteps,
} from '../mathTheory/mathTheorySteps.jsx'
import {
  sieveSources,
  getSieveSource,
  resolveSieveLine,
} from '../mathTheory/mathTheorySources.jsx'

describe('R62-T029: Sieve of Eratosthenes pure computation, metrics, and replay steps', () => {
  it('identifies primes up to 12 as [2, 3, 5, 7, 11] and marks 0 and 1 as not prime', () => {
    const result = computeSieve(12)

    expect(result.limit).toBe(12)
    expect(result.isPrime[0]).toBe(false)
    expect(result.isPrime[1]).toBe(false)
    expect(result.primes).toEqual([2, 3, 5, 7, 11])
    expect(result.isPrime).toEqual([
      false,
      false,
      true,
      true,
      false,
      true,
      false,
      true,
      false,
      false,
      false,
      true,
      false,
    ])

    const zeroResult = computeSieve(0)
    expect(zeroResult.isPrime).toEqual([false])
    expect(zeroResult.primes).toEqual([])

    const oneResult = computeSieve(1)
    expect(oneResult.isPrime).toEqual([false, false])
    expect(oneResult.primes).toEqual([])
    expect(() => computeSieve(-1)).toThrow(RangeError)
  })

  it('records deterministic operation and step counts across three bounded valid sizes (12, 30, 100)', () => {
    const boundedSizes = [
      {
        n: 12,
        expectedPrimesCount: 5,
        expectedChecks: 2,
        expectedMarkings: 7,
        expectedOperations: 9,
        expectedSteps: 11,
      },
      {
        n: 30,
        expectedPrimesCount: 10,
        expectedChecks: 4,
        expectedMarkings: 24,
        expectedOperations: 28,
        expectedSteps: 30,
      },
      {
        n: 100,
        expectedPrimesCount: 25,
        expectedChecks: 9,
        expectedMarkings: 104,
        expectedOperations: 113,
        expectedSteps: 115,
      },
    ]

    const recorded = []

    for (const item of boundedSizes) {
      const pureResult = computeSieve(item.n)
      const replaySteps = generateSieveSteps(item.n)

      expect(pureResult.primes).toHaveLength(item.expectedPrimesCount)
      expect(pureResult.operationCounts).toEqual({
        checks: item.expectedChecks,
        markings: item.expectedMarkings,
        totalOperations: item.expectedOperations,
      })
      expect(replaySteps).toHaveLength(item.expectedSteps)

      recorded.push({
        n: item.n,
        ...pureResult.operationCounts,
        stepCount: replaySteps.length,
      })
    }

    expect(recorded[0].totalOperations).toBeLessThan(
      recorded[1].totalOperations
    )
    expect(recorded[1].totalOperations).toBeLessThan(
      recorded[2].totalOperations
    )
    expect(recorded[0].stepCount).toBeLessThan(recorded[1].stepCount)
    expect(recorded[1].stepCount).toBeLessThan(recorded[2].stepCount)
  })

  it('preserves separation between source strings, pure results, and replay steps', () => {
    const pureResult = computeSieve(12)
    expect(pureResult.events.length).toBeGreaterThan(0)

    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
      expect(ev).not.toHaveProperty('duration')
    }

    const fromPure = buildSieveReplaySteps(pureResult)
    const fromGenerator = generateSieveSteps(12)
    expect(fromPure).toEqual(fromGenerator)
    expect(buildSieveReplaySteps(null)).toEqual([])

    const finalStep = fromGenerator[fromGenerator.length - 1]
    expect(finalStep.type).toBe('complete')
    expect(finalStep.lineKey).toBe('result')
    expect(finalStep.array[0]).toBe(false)
    expect(finalStep.array[1]).toBe(false)
    expect(finalStep.variables.primesCount).toBe(5)
    expect(finalStep.message).toBe(
      'Completed! Found 5 primes: [2, 3, 5, 7, 11]'
    )

    expect(getSieveSource('javascript')).toBe(sieveSources.javascript.code)
    for (const step of fromGenerator) {
      expect(resolveSieveLine('javascript', step.lineKey)).toBeTypeOf('number')
    }
  })
})
