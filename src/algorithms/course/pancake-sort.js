
import { createStep } from '../../lib/utils'

export const generatePancakeSortSteps = (inputArray) => {
  const arr = [...inputArray]
  const steps = []

  steps.push(
    createStep({
      lineKey: 'start',
      type: 'start',
      array: arr,
      message: 'Starting Pancake Sort',
    })
  )

  for (let size = arr.length; size > 1; size--) {
    let maxIndex = 0

    for (let i = 1; i < size; i++) {
      if (arr[i] > arr[maxIndex]) {
        maxIndex = i
      }
    }

    if (maxIndex === size - 1) {
      continue
    }

    if (maxIndex !== 0) {
      const k = maxIndex + 1

      arr.splice(0, k, ...arr.slice(0, k).reverse())

      steps.push(
        createStep({
          lineKey: 'flip',
          type: 'flip',
          array: arr,
          indices: [0, k - 1],
          variables: { k },
          message: `Reversed the first ${k} elements`,
        })
      )
    }

    const k = size

    arr.splice(0, k, ...arr.slice(0, k).reverse())

    steps.push(
      createStep({
        lineKey: 'flip',
        type: 'flip',
        array: arr,
        indices: [0, k - 1],
        variables: { k },
        message: `Reversed the first ${k} elements`,
      })
    )
  }

  steps.push(
    createStep({
      lineKey: 'complete',
      type: 'complete',
      array: arr,
      message: 'Pancake Sort completed',
    })
  )

  return steps
}
