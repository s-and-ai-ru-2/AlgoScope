import { describe, it, expect } from 'vitest'
import {
  createStack,
  executeStackOperations,
  computeMaximalRectangle,
  buildMaximalRectangleReplaySteps,
  generateMaximalRectangleSteps,
  getMaximalRectangleSource,
  resolveMaximalRectangleLine,
} from '../monotonicStack/maximalRectangleSteps'

describe('R62-T026: pure stack & maximal rectangle separation', () => {
  it('handles empty-state behavior cleanly for stack operations', () => {
    const stack = createStack()

    expect(stack.isEmpty()).toBe(true)
    expect(stack.size()).toBe(0)
    expect(stack.peek()).toBeUndefined()
    expect(stack.pop()).toBeUndefined()
    expect(stack.drain()).toEqual([])
    expect(stack.toArray()).toEqual([])

    const emptyOpResult = executeStackOperations([
      { type: 'pop' },
      { type: 'drain' },
    ])
    expect(emptyOpResult).toEqual({
      popped: [],
      remaining: [],
      isEmpty: true,
      size: 0,
    })
  })

  it('push A, B, C -> pop twice -> push D -> drain gives C, B, D, A', () => {
    const stack = createStack()
    const poppedOrder = []

    expect(stack.push('A')).toBe(1)
    expect(stack.push('B')).toBe(2)
    expect(stack.push('C')).toBe(3)
    expect(stack.isEmpty()).toBe(false)
    expect(stack.size()).toBe(3)
    expect(stack.peek()).toBe('C')
    expect(stack.toArray()).toEqual(['A', 'B', 'C'])

    poppedOrder.push(stack.pop())
    poppedOrder.push(stack.pop())
    expect(poppedOrder).toEqual(['C', 'B'])
    expect(stack.size()).toBe(1)
    expect(stack.peek()).toBe('A')
    expect(stack.toArray()).toEqual(['A'])

    expect(stack.push('D')).toBe(2)
    expect(stack.peek()).toBe('D')
    expect(stack.toArray()).toEqual(['A', 'D'])

    const drained = stack.drain()
    expect(drained).toEqual(['D', 'A'])
    poppedOrder.push(...drained)

    expect(poppedOrder).toEqual(['C', 'B', 'D', 'A'])
    expect(stack.isEmpty()).toBe(true)
    expect(stack.size()).toBe(0)
    expect(stack.peek()).toBeUndefined()
    expect(stack.pop()).toBeUndefined()
    expect(stack.drain()).toEqual([])
    expect(stack.toArray()).toEqual([])

    const batchResult = executeStackOperations([
      { type: 'push', value: 'A' },
      { type: 'push', value: 'B' },
      { type: 'push', value: 'C' },
      { type: 'pop' },
      { type: 'pop' },
      { type: 'push', value: 'D' },
      { type: 'drain' },
    ])
    expect(batchResult).toEqual({
      popped: ['C', 'B', 'D', 'A'],
      remaining: [],
      isEmpty: true,
      size: 0,
    })
  })

  it('handles empty matrix inputs in pure computation and replay steps', () => {
    expect(computeMaximalRectangle([])).toEqual({
      maxArea: 0,
      rows: 0,
      cols: 0,
      matrix: [],
      heights: [],
      events: [],
    })
    expect(computeMaximalRectangle([[]])).toEqual({
      maxArea: 0,
      rows: 1,
      cols: 0,
      matrix: [[]],
      heights: [],
      events: [],
    })
    expect(generateMaximalRectangleSteps([])).toEqual([])
    expect(generateMaximalRectangleSteps(null)).toEqual([])
    expect(buildMaximalRectangleReplaySteps(null)).toEqual([])
  })

  it('separates pure maximal rectangle computation from display/animation replay steps', () => {
    const matrix = [
      ['1', '0', '1', '0', '0'],
      ['1', '0', '1', '1', '1'],
      ['1', '1', '1', '1', '1'],
      ['1', '0', '0', '1', '0'],
    ]

    const pureResult = computeMaximalRectangle(matrix)
    expect(pureResult.maxArea).toBe(6)
    expect(pureResult.rows).toBe(4)
    expect(pureResult.cols).toBe(5)
    expect(pureResult.heights).toEqual([4, 0, 0, 3, 0])
    expect(pureResult.events.length).toBeGreaterThan(0)

    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
      expect(ev).not.toHaveProperty('duration')
    }

    const replaySteps = buildMaximalRectangleReplaySteps(pureResult)
    const generatedSteps = generateMaximalRectangleSteps(matrix)
    expect(replaySteps).toEqual(generatedSteps)

    const finalStep = generatedSteps[generatedSteps.length - 1]
    expect(finalStep.type).toBe('complete')
    expect(finalStep.lineKey).toBe('complete')
    expect(finalStep.currentRow).toBe(-1)
    expect(finalStep.stack).toEqual([])
    expect(finalStep.variables.maxArea).toBe(6)
    expect(finalStep.message).toBe('Finished! Maximal Rectangle Area is 6.')

    const source = getMaximalRectangleSource('javascript')
    expect(typeof source.code).toBe('string')
    for (const step of generatedSteps) {
      expect(
        resolveMaximalRectangleLine('javascript', step.lineKey)
      ).toBeTypeOf('number')
    }
  })
})
