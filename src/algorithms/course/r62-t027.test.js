import { describe, it, expect } from 'vitest'
import {
  QUICK_SORT_FIXTURE,
  quickSortSources,
  getQuickSortSource,
  resolveQuickSortLine,
  computeQuickSort,
  buildQuickSortReplaySteps,
  generateQuickSortSteps,
} from '../sorting/quickSortSteps'

describe('R62-T027: quickSort pure computation, replay steps, and line maps', () => {
  it('sorts the concrete fixture [3, 1, 2] ascending without mutating input', () => {
    const input = [...QUICK_SORT_FIXTURE.input]
    const pureResult = computeQuickSort(input)

    expect(input).toEqual([3, 1, 2])
    expect(pureResult.sorted).toEqual(QUICK_SORT_FIXTURE.expected)
    expect(pureResult.sorted).toEqual([1, 2, 3])
    expect(pureResult.length).toBe(3)

    const replaySteps = generateQuickSortSteps(input)
    const finalStep = replaySteps[replaySteps.length - 1]
    expect(finalStep.type).toBe('complete')
    expect(finalStep.array).toEqual([1, 2, 3])
    expect(finalStep.sortedIndices).toEqual([0, 1, 2])
  })

  it('sorts [2, 2, 1], already ordered [1, 2, 3], and reversed [3, 2, 1] ascending', () => {
    const cases = [
      { input: [2, 2, 1], expected: [1, 2, 2] },
      { input: [1, 2, 3], expected: [1, 2, 3] },
      { input: [3, 2, 1], expected: [1, 2, 3] },
    ]

    for (const { input, expected } of cases) {
      const originalCopy = [...input]
      const pureResult = computeQuickSort(input)
      expect(input).toEqual(originalCopy)
      expect(pureResult.sorted).toEqual(expected)

      const steps = generateQuickSortSteps(input)
      const finalStep = steps[steps.length - 1]
      expect(finalStep.type).toBe('complete')
      expect(finalStep.array).toEqual(expected)
      expect(finalStep.sortedIndices).toEqual([0, 1, 2])
    }
  })

  it('handles smallest supported collections: empty [] and single-element [42]', () => {
    const emptyResult = computeQuickSort([])
    expect(emptyResult.sorted).toEqual([])
    expect(emptyResult.length).toBe(0)

    const emptySteps = generateQuickSortSteps([])
    expect(emptySteps).toHaveLength(2)
    expect(emptySteps[0].type).toBe('start')
    expect(emptySteps[1].type).toBe('complete')
    expect(emptySteps[1].array).toEqual([])
    expect(emptySteps[1].sortedIndices).toEqual([])

    const singleResult = computeQuickSort([42])
    expect(singleResult.sorted).toEqual([42])
    expect(singleResult.length).toBe(1)

    const singleSteps = generateQuickSortSteps([42])
    const singleFinal = singleSteps[singleSteps.length - 1]
    expect(singleFinal.type).toBe('complete')
    expect(singleFinal.array).toEqual([42])
    expect(singleFinal.sortedIndices).toEqual([0])
  })

  it('preserves separation between pure results, replay steps, and aligned lineMaps', () => {
    const pureResult = computeQuickSort([3, 1, 2])
    expect(pureResult.events.length).toBeGreaterThan(0)
    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
      expect(ev).not.toHaveProperty('duration')
    }

    const fromPure = buildQuickSortReplaySteps(pureResult)
    const fromGenerator = generateQuickSortSteps([3, 1, 2])
    expect(fromPure).toEqual(fromGenerator)
    expect(buildQuickSortReplaySteps(null)).toEqual([])

    for (const [lang, entry] of Object.entries(quickSortSources)) {
      const lines = entry.code.split('\n')
      expect(getQuickSortSource(lang)).toBe(entry)

      for (const [lineKey, lineNumber] of Object.entries(entry.lineMap)) {
        expect(lineNumber).toBeGreaterThanOrEqual(1)
        expect(lineNumber).toBeLessThanOrEqual(lines.length)
        expect(lines[lineNumber - 1].trim().length).toBeGreaterThan(0)
        expect(resolveQuickSortLine(lang, lineKey)).toBe(lineNumber)
      }

      expect(lines[entry.lineMap.partitionFunc - 1]).toContain('partition')
      expect(lines[entry.lineMap.pivotSelect - 1]).toContain('pivot')
      expect(lines[entry.lineMap.compare - 1]).toContain('< pivot')
    }
  })
})
