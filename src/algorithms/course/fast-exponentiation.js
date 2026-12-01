export function fastExponentiation(base, exponent) {
  if (
    typeof base !== 'number' ||
    !Number.isFinite(base) ||
    typeof exponent !== 'number' ||
    !Number.isSafeInteger(exponent) ||
    exponent < 0
  ) {
    throw new Error('Base must be finite and exponent must be a non-negative safe integer')
  }

  let result = 1
  let currentBase = base
  let remainingExponent = exponent
  const steps = []

  steps.push({
    operation: 'start',
    base: currentBase,
    exponent: remainingExponent,
    result,
  })

  while (remainingExponent > 0) {
    const bit = remainingExponent % 2

    if (bit === 1) {
      result *= currentBase
    }

    const step = {
      operation: bit === 1 ? 'multiply' : 'skip-multiply',
      base: currentBase,
      exponent: remainingExponent,
      bit,
      result,
    }

    steps.push(step)

    currentBase *= currentBase
    remainingExponent = Math.floor(remainingExponent / 2)

    steps.push({
      operation: 'square-and-shift',
      base: currentBase,
      exponent: remainingExponent,
      result,
    })
  }

  steps.push({
    operation: 'complete',
    base: currentBase,
    exponent: remainingExponent,
    result,
  })

  return {
    base,
    exponent,
    result,
    steps,
  }
}
