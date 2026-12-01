import { describe, it, expect } from 'vitest'
import { slidingWindowMaximum } from './sliding-window-maximum'

describe('R62-T043: Sliding Window Maximum', () => {
  it('returns the correct result for the required example', () => {
    const result = slidingWindowMaximum(
      [1, 3, -1, -3, 5, 3, 6, 7],
      3
    )

    expect(result).toEqual([3, 3, 5, 5, 6, 7])
  })

  it('matches an independently calculated smaller example', () => {
    const result = slidingWindowMaximum([4, 2, 7, 1, 5], 2)

    // Windows: [4,2], [2,7], [7,1], [1,5]
    // Maximums: 4, 7, 7, 5
    expect(result).toEqual([4, 7, 7, 5])
  })

  it('returns an empty array for window size zero', () => {
    expect(slidingWindowMaximum([1, 2, 3], 0)).toEqual([])
  })

  it('does not modify the original input array', () => {
    const input = [1, 3, -1, -3, 5]

    slidingWindowMaximum(input, 3)

    expect(input).toEqual([1, 3, -1, -3, 5])
  })

  it('handles a window equal to the array length', () => {
    expect(slidingWindowMaximum([2, 8, 4, 6], 4)).toEqual([8])
  })
})