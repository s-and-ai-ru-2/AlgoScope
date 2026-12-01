import { describe, it, expect } from 'vitest'
import {
  countingSortSources,
  getCountingSortSource,
  resolveCountingSortLine,
  computeCountingSort,
  buildCountingSortReplaySteps,
  generateCountingSortSteps,
} from '../sorting/countingSortSteps'

describe('R62-T030: Counting Sort pure computation, replay steps, and mutant regression', () => {
  it('sorts [3, 1, 2], [2, 2, 1], [1, 2, 3], and [3, 2, 1] ascending without mutating input', () => {
    const cases = [
      { input: [3, 1, 2], expected: [1, 2, 3] },
      { input: [2, 2, 1], expected: [1, 2, 2] },
      { input: [1, 2, 3], expected: [1, 2, 3] },
      { input: [3, 2, 1], expected: [1, 2, 3] },
    ]

    for (const { input, expected } of cases) {
      const snapshot = [...input]
      const pureResult = computeCountingSort(input)

      expect(input).toEqual(snapshot)
      expect(pureResult.sorted).toEqual(expected)
      expect(pureResult.length).toBe(input.length)

      const replaySteps = generateCountingSortSteps(input)
      const finalStep = replaySteps[replaySteps.length - 1]
      expect(finalStep.type).toBe('complete')
      expect(finalStep.array).toEqual(expected)
      expect(finalStep.sortedIndices).toEqual([0, 1, 2])
    }
  })

  it('handles smallest supported collections ([] and [0]) and rejects negative/non-integer inputs', () => {
    const emptyResult = computeCountingSort([])
    expect(emptyResult.sorted).toEqual([])
    expect(emptyResult.length).toBe(0)

    const emptySteps = generateCountingSortSteps([])
    expect(emptySteps).toHaveLength(2)
    expect(emptySteps[0].type).toBe('start')
    expect(emptySteps[1].type).toBe('complete')
    expect(emptySteps[1].array).toEqual([])
    expect(emptySteps[1].sortedIndices).toEqual([])

    const singleResult = computeCountingSort([0])
    expect(singleResult.sorted).toEqual([0])
    expect(singleResult.length).toBe(1)

    const singleSteps = generateCountingSortSteps([0])
    const singleFinal = singleSteps[singleSteps.length - 1]
    expect(singleFinal.type).toBe('complete')
    expect(singleFinal.array).toEqual([0])
    expect(singleFinal.sortedIndices).toEqual([0])

    expect(() => computeCountingSort([-1, 2])).toThrow(RangeError)
    expect(() => computeCountingSort([1.5])).toThrow(RangeError)
  })

  it('rejects a one-condition mutant of the decisive prefix-sum / placement operations', () => {
    // Decisive operations: cumulative prefix sum `count[i] += count[i - 1]` and
    // stable placement `pos = count[val] - 1` with `count[val]--`.
    // Any one-condition mutant (e.g. `count[i] = count[i - 1]`, `pos = count[val]`,
    // or `count[val]++`) breaks duplicate placement on [2, 2, 1] and order on [3, 1, 2].
    const dupResult = computeCountingSort([2, 2, 1])
    expect(dupResult.sorted).toEqual([1, 2, 2])

    const prefixSums = dupResult.events
      .filter((ev) => ev.kind === 'prefixSum')
      .map((ev) => ({ i: ev.i, prefixSum: ev.prefixSum }))
    expect(prefixSums).toEqual([
      { i: 1, prefixSum: 1 },
      { i: 2, prefixSum: 3 },
    ])

    const placements = dupResult.events
      .filter((ev) => ev.kind === 'placeElements')
      .map((ev) => ({ i: ev.i, val: ev.val, pos: ev.pos }))
    expect(placements).toEqual([
      { i: 2, val: 1, pos: 0 },
      { i: 1, val: 2, pos: 2 },
      { i: 0, val: 2, pos: 1 },
    ])

    expect(computeCountingSort([3, 1, 2]).sorted).toEqual([1, 2, 3])
  })

  it('preserves separation between source strings, pure results, and replay steps', () => {
    const pureResult = computeCountingSort([3, 1, 2])
    expect(pureResult.events.length).toBeGreaterThan(0)

    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
      expect(ev).not.toHaveProperty('duration')
    }

    const fromPure = buildCountingSortReplaySteps(pureResult)
    const fromGenerator = generateCountingSortSteps([3, 1, 2])
    expect(fromPure).toEqual(fromGenerator)
    expect(buildCountingSortReplaySteps(null)).toEqual([])

    const jsSource = getCountingSortSource('javascript')
    expect(jsSource).toBe(countingSortSources.javascript)
    for (const step of fromGenerator) {
      expect(resolveCountingSortLine('javascript', step.lineKey)).toBeTypeOf(
        'number'
      )
    }
  })
})
