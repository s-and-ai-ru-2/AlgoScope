import { describe, expect, it } from 'vitest'
import {
  generateLinearSearchSteps,
  getLinearSearchSource,
  resolveLinearSearchSortLine,
} from '../searching/linearSearchSteps.js'

describe('R62-T031: linearSearchSteps contract regression tests', () => {
  it('finds first element (2), last element (8), and returns miss sentinel (-1) for 5 in [2, 4, 6, 8]', () => {
    const fixture = [2, 4, 6, 8]

    // First element hit
    const firstSteps = generateLinearSearchSteps(fixture, 2)
    const firstLast = firstSteps.at(-1)
    expect(firstLast.type).toBe('found')
    expect(firstLast.foundIndex).toBe(0)
    expect(firstLast.indices).toEqual([0])
    expect(resolveLinearSearchSortLine('javascript', firstLast.lineKey)).toBe(4)

    // Last element hit
    const lastSteps = generateLinearSearchSteps(fixture, 8)
    const lastFinal = lastSteps.at(-1)
    expect(lastFinal.type).toBe('found')
    expect(lastFinal.foundIndex).toBe(3)
    expect(lastFinal.indices).toEqual([3])

    // Miss case -> declared source miss sentinel (-1)
    const missSteps = generateLinearSearchSteps(fixture, 5)
    const missFinal = missSteps.at(-1)
    expect(missFinal.type).toBe('not-found')
    expect(missFinal.foundIndex).toBeNull()
    expect(missFinal.message).toContain('-1')
    expect(resolveLinearSearchSortLine('javascript', missFinal.lineKey)).toBe(7)
    expect(getLinearSearchSource('javascript').code).toContain('return -1')
  })

  it('handles singleton array [7] for both hit and miss', () => {
    const hitSteps = generateLinearSearchSteps([7], 7)
    expect(hitSteps.at(-1).type).toBe('found')
    expect(hitSteps.at(-1).foundIndex).toBe(0)

    const missSteps = generateLinearSearchSteps([7], 3)
    expect(missSteps.at(-1).type).toBe('not-found')
    expect(missSteps.at(-1).foundIndex).toBeNull()
    expect(missSteps.at(-1).message).toContain('-1')
  })

  it('handles empty collection [] cleanly with miss sentinel', () => {
    const emptySteps = generateLinearSearchSteps([], 4)
    expect(emptySteps).toHaveLength(2)
    expect(emptySteps[0].type).toBe('start')
    expect(emptySteps[1].type).toBe('not-found')
    expect(emptySteps[1].foundIndex).toBeNull()
    expect(emptySteps[1].message).toContain('-1')
  })

  it('enforces first-match duplicate-index contract', () => {
    const steps = generateLinearSearchSteps([4, 2, 4, 8], 4)
    const finalStep = steps.at(-1)
    expect(finalStep.type).toBe('found')
    expect(finalStep.foundIndex).toBe(0)
    expect(finalStep.indices).toEqual([0])
  })
})
