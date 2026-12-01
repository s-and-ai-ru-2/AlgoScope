import { describe, it, expect } from 'vitest'
import { queueUsingTwoStacks } from './queue-using-two-stacks'

describe('R62-T044: Queue Using Two Stacks', () => {
  const operations = [
    { type: 'enqueue', value: 'A' },
    { type: 'enqueue', value: 'B' },
    { type: 'dequeue' },
    { type: 'enqueue', value: 'C' },
    { type: 'dequeue' },
    { type: 'dequeue' },
  ]

  it('follows FIFO order for the required sequence', () => {
    const steps = queueUsingTwoStacks(operations)

    expect(steps.map((step) => step.dequeued)).toEqual([
      null, null, 'A', null, 'B', 'C',
    ])

    expect(steps.map((step) => step.queue)).toEqual([
      ['A'],
      ['A', 'B'],
      ['B'],
      ['B', 'C'],
      ['C'],
      [],
    ])
  })

  it('maintains the queue invariant after every operation', () => {
    const steps = queueUsingTwoStacks(operations)

    for (const step of steps) {
      const expectedQueue = [
        ...step.outStack.slice().reverse(),
        ...step.inStack,
      ]

      expect(step.queue).toEqual(expectedQueue)
      expect(step.queue.length).toBe(
        step.inStack.length + step.outStack.length
      )
    }
  })

  it('does not mutate earlier snapshots after later operations', () => {
    const steps = queueUsingTwoStacks(operations)

    expect(steps[0]).toEqual({
      operation: { type: 'enqueue', value: 'A' },
      dequeued: null,
      inStack: ['A'],
      outStack: [],
      queue: ['A'],
    })

    expect(steps[1].queue).toEqual(['A', 'B'])
    expect(steps[1].inStack).toEqual(['A', 'B'])
    expect(steps[1].outStack).toEqual([])
  })

  it('handles dequeue on an empty queue', () => {
    const steps = queueUsingTwoStacks([
      { type: 'dequeue' },
    ])

    expect(steps[0].dequeued).toBeNull()
    expect(steps[0].queue).toEqual([])
  })
})
