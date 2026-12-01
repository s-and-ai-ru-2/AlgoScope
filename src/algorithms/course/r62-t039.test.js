import { describe, expect, it } from 'vitest'
import {
  DUTCH_FLAG_FIXTURE,
  buildDutchNationalFlagReplaySteps,
  dutchNationalFlagSources,
  generateDutchNationalFlagSteps,
  getDutchNationalFlagSource,
  resolveDutchNationalFlagLine,
  runDutchFlagComplexityExperiment,
  sortDutchNationalFlag,
} from './dutch-national-flag.js'

describe('R62-T039: Dutch National Flag complexity experiment & rejection policy', () => {
  it('sorts [2, 0, 1, 2, 0] into [0, 0, 1, 2, 2] without mutating input', () => {
    const input = [...DUTCH_FLAG_FIXTURE.input]
    const result = sortDutchNationalFlag(input)

    expect(input).toEqual([2, 0, 1, 2, 0])
    expect(result.sorted).toEqual(DUTCH_FLAG_FIXTURE.expected)
    expect(result.sorted).toEqual([0, 0, 1, 2, 2])
    expect(result.metrics.comparisons).toBe(5)
    expect(result.metrics.swaps).toBeLessThanOrEqual(5)
    expect(result.metrics.totalOperations).toBe(
      result.metrics.comparisons + result.metrics.swaps
    )

    expect(sortDutchNationalFlag([]).sorted).toEqual([])
    expect(sortDutchNationalFlag([1]).sorted).toEqual([1])
  })

  it('enforces explicit rejection policy for values outside {0, 1, 2} and non-arrays', () => {
    expect(() => sortDutchNationalFlag([0, 3, 1])).toThrow(RangeError)
    expect(() => sortDutchNationalFlag([-1, 0, 2])).toThrow(RangeError)
    expect(() => sortDutchNationalFlag([0, '1', 2])).toThrow(RangeError)
    expect(() => sortDutchNationalFlag([0, NaN, 2])).toThrow(RangeError)
    expect(() => sortDutchNationalFlag(null)).toThrow(TypeError)
    expect(() => sortDutchNationalFlag('20120')).toThrow(TypeError)
  })

  it('records deterministic O(n) operation and step counts across three bounded sizes without wall-clock timing', () => {
    const measurements = runDutchFlagComplexityExperiment([10, 50, 200])
    expect(measurements).toHaveLength(3)

    for (const m of measurements) {
      expect(m.comparisons).toBe(m.size)
      expect(m.swaps).toBeGreaterThan(0)
      expect(m.swaps).toBeLessThanOrEqual(m.size)
      expect(m.totalOperations).toBe(m.comparisons + m.swaps)
      expect(m.totalOperations).toBeLessThanOrEqual(2 * m.size)
      expect(m.replayStepCount).toBe(m.comparisons + 2)
    }

    expect(measurements[0].totalOperations).toBeLessThan(
      measurements[1].totalOperations
    )
    expect(measurements[1].totalOperations).toBeLessThan(
      measurements[2].totalOperations
    )
  })

  it('keeps source strings, pure results, and replay steps separated with aligned lineMaps', () => {
    const pureResult = sortDutchNationalFlag(DUTCH_FLAG_FIXTURE.input)
    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
    }

    const fromPure = buildDutchNationalFlagReplaySteps(pureResult)
    const fromWrapper = generateDutchNationalFlagSteps(DUTCH_FLAG_FIXTURE.input)
    expect(fromPure).toEqual(fromWrapper)
    expect(buildDutchNationalFlagReplaySteps(null)).toEqual([])
    expect(fromPure[0].type).toBe('start')
    expect(fromPure.at(-1).type).toBe('complete')
    expect(fromPure.at(-1).array).toEqual([0, 0, 1, 2, 2])

    for (const [lang, entry] of Object.entries(dutchNationalFlagSources)) {
      const lines = entry.code.split('\n')
      expect(getDutchNationalFlagSource(lang)).toBe(entry)
      for (const [lineKey, lineNumber] of Object.entries(entry.lineMap)) {
        expect(lineNumber).toBeGreaterThanOrEqual(1)
        expect(lineNumber).toBeLessThanOrEqual(lines.length)
        expect(lines[lineNumber - 1].trim().length).toBeGreaterThan(0)
        expect(resolveDutchNationalFlagLine(lang, lineKey)).toBe(lineNumber)
      }
    }

    for (const step of fromPure) {
      expect(
        resolveDutchNationalFlagLine('javascript', step.lineKey)
      ).toBeTypeOf('number')
    }
  })
})
