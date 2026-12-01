
import { describe, it, expect } from 'vitest'
import { generatePancakeSortSteps } from './pancake-sort'

describe('Pancake Sort', () => {
  it('sorts the required fixture [3, 1, 2]', () => {
    const steps = generatePancakeSortSteps([3, 1, 2])

    expect(steps.length).toBeGreaterThan(0)
    expect(steps[steps.length - 1].array).toEqual([1, 2, 3])
  })

  it('does not modify the original input array', () => {
    const input = [3, 1, 2]

    generatePancakeSortSteps(input)

    expect(input).toEqual([3, 1, 2])
  })

  it('preserves duplicate elements', () => {
    const steps = generatePancakeSortSteps([3, 1, 3, 2])

    expect(steps[steps.length - 1].array).toEqual([1, 2, 3, 3])
  })

  it('records only valid prefix reversals', () => {
    const input = [3, 1, 2]
    const steps = generatePancakeSortSteps(input)

    const reversalSteps = steps.filter(
      (step) => step.type === 'flip'
    )

    let previousArray = [...input]

    for (const step of reversalSteps) {
      const k = step.variables.k

      expect(k).toBeGreaterThanOrEqual(1)
      expect(k).toBeLessThanOrEqual(previousArray.length)

      const expected = [...previousArray]
      expected.splice(0, k, ...expected.slice(0, k).reverse())

      expect(step.array).toEqual(expected)

      previousArray = [...step.array]
    }
  })
})
