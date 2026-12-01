export function queueUsingTwoStacks(operations) {
  const inStack = []
  const outStack = []
  const steps = []

  for (const operation of operations) {
    let dequeued = null

    if (operation.type === 'enqueue') {
      inStack.push(operation.value)
    } else if (operation.type === 'dequeue') {
      if (outStack.length === 0) {
        while (inStack.length > 0) {
          outStack.push(inStack.pop())
        }
      }

      if (outStack.length > 0) {
        dequeued = outStack.pop()
      }
    } else {
      throw new Error(`Unknown operation: ${operation.type}`)
    }

    // The queue is the reversed outStack followed by inStack.
    const queue = [
      ...outStack.slice().reverse(),
      ...inStack,
    ]

    // Save independent snapshots after this operation.
    steps.push({
      operation: { ...operation },
      dequeued,
      inStack: [...inStack],
      outStack: [...outStack],
      queue,
    })
  }

  return steps
}
