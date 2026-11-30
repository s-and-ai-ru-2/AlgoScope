/**
 * Prefix Sums — pure algorithm module (R62-T021).
 *
 * This module implements the bounded algorithm/trace contract only:
 * no UI, routing or visualization registration is included (that is an
 * optional follow-up). It is intentionally pure so it can be unit tested
 * and reused by a future replay/step visualizer.
 */

/**
 * Compute the exclusive prefix sums array of a numeric input.
 *
 * For input [a0, a1, ..., a(n-1)] the exclusive prefix array P has length
 * n + 1 where P[0] = 0 and P[i] = a0 + ... + a(i-1).
 *
 * Example: [2, -1, 3] -> [0, 2, 1, 4]
 *
 * @param {number[]} values - numeric input values
 * @returns {number[]} exclusive prefix array of length values.length + 1
 */
export function exclusivePrefixSums(values) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array of numbers')
  }

  const prefix = [0]
  let running = 0

  for (let i = 0; i < values.length; i++) {
    const value = values[i]
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError(
        `values[${i}] must be a finite number, received: ${String(value)}`
      )
    }
    running += value
    prefix.push(running)
  }

  return prefix
}

/**
 * Compute the inclusive prefix sums array of a numeric input.
 *
 * For input [a0, a1, ..., a(n-1)] the inclusive prefix array Q has length n
 * where Q[0] = a0 and Q[i] = a0 + ... + ai.
 *
 * Example: [2, -1, 3] -> [2, 1, 4]
 *
 * @param {number[]} values - numeric input values
 * @returns {number[]} inclusive prefix array of length values.length
 */
export function inclusivePrefixSums(values) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array of numbers')
  }

  const prefix = []

  for (let i = 0; i < values.length; i++) {
    const value = values[i]
    if (typeof value !== 'number' || !Number.isFinite(value)) {
      throw new TypeError(
        `values[${i}] must be a finite number, received: ${String(value)}`
      )
    }
    prefix.push((prefix[i - 1] ?? 0) + value)
  }

  return prefix
}

/**
 * Sum the range [start, end) of the original input using its exclusive
 * prefix array: sum = P[end] - P[start].
 *
 * Example: for [2, -1, 3], range [1, 3) sums to P[3] - P[1] = 4 - 2 = 2.
 *
 * @param {number[]} values - the original numeric input
 * @param {number} start - inclusive range start index
 * @param {number} end - exclusive range end index
 * @returns {number} the sum of values[start..end-1]
 */
export function rangeSum(values, start, end) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array of numbers')
  }
  if (
    !Number.isInteger(start) ||
    !Number.isInteger(end) ||
    start < 0 ||
    end > values.length ||
    start > end
  ) {
    throw new RangeError(
      `invalid range [${start}, ${end}) for input of length ${values.length}`
    )
  }

  const prefix = exclusivePrefixSums(values)
  return prefix[end] - prefix[start]
}

/**
 * Build a replay/trace of computation steps for visualization purposes.
 * Each step is a plain serializable object so a future UI can replay it.
 *
 * Steps follow the bounded algorithm/trace contract; no UI is coupled here.
 *
 * @param {number[]} values - numeric input values
 * @returns {Array<Object>} ordered trace steps
 */
export function prefixSumsTrace(values) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array of numbers')
  }

  const prefix = exclusivePrefixSums(values)
  const steps = []

  steps.push({
    type: 'init',
    input: [...values],
    prefix: [0],
    runningSum: 0,
    message: `exclusive prefix starts at [0] for input of length ${values.length}`,
  })

  let running = 0
  for (let i = 0; i < values.length; i++) {
    running += values[i]
    steps.push({
      type: 'accumulate',
      index: i,
      value: values[i],
      runningSum: running,
      prefix: [...prefix.slice(0, i + 2)],
      message: `prefix[${i + 1}] = prefix[${i}] + values[${i}] = ${running}`,
    })
  }

  steps.push({
    type: 'done',
    prefix: [...prefix],
    message: `exclusive prefix array: [${prefix.join(', ')}]`,
  })

  return steps
}
