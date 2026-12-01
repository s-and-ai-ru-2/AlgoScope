/**
 * Concrete fixture and explicit validation policy for the Dutch National Flag algorithm.
 *
 * - Valid values: strictly `0`, `1`, and `2`.
 * - Rejection policy: non-array inputs throw `TypeError`; any element outside
 *   `{0, 1, 2}` (including `3`, `-1`, `NaN`, strings, booleans) throws `RangeError`
 *   before any sorting state is mutated.
 */
export const DUTCH_FLAG_FIXTURE = Object.freeze({
  input: [2, 0, 1, 2, 0],
  expected: [0, 0, 1, 2, 2],
  allowedValues: [0, 1, 2],
})

export const dutchNationalFlagSources = {
  javascript: {
    code: `function dutchNationalFlag(nums) {
  let low = 0, mid = 0, high = nums.length - 1;
  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[low], nums[mid]] = [nums[mid], nums[low]];
      low++; mid++;
    } else if (nums[mid] === 1) {
      mid++;
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--;
    }
  }
  return nums;
}`,
    lineMap: {
      function: 1,
      loop: 3,
      branch0: 5,
      branch1: 8,
      branch2: 10,
      complete: 14,
    },
  },
  python: {
    code: `def dutch_national_flag(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums`,
    lineMap: {
      function: 1,
      loop: 3,
      branch0: 5,
      branch1: 9,
      branch2: 11,
      complete: 13,
    },
  },
}

export function getDutchNationalFlagSource(language = 'javascript') {
  return (
    dutchNationalFlagSources[language] ?? dutchNationalFlagSources.javascript
  )
}

export function resolveDutchNationalFlagLine(language, lineKey) {
  const source = getDutchNationalFlagSource(language)
  return (
    source.lineMap[lineKey] ??
    dutchNationalFlagSources.javascript.lineMap[lineKey]
  )
}

function validateDutchFlagInput(input) {
  if (!Array.isArray(input)) {
    throw new TypeError('Input must be an array containing only 0, 1, or 2.')
  }
  for (let i = 0; i < input.length; i += 1) {
    const value = input[i]
    if (value !== 0 && value !== 1 && value !== 2) {
      throw new RangeError(
        `Invalid value ${String(value)} at index ${i}: only 0, 1, and 2 are allowed.`
      )
    }
  }
}

/**
 * Pure 3-way Dutch National Flag partition (`O(n)` time, `O(1)` extra space).
 * Records deterministic operation counts instead of wall-clock durations.
 */
export function sortDutchNationalFlag(input) {
  validateDutchFlagInput(input)

  const arr = [...input]
  let low = 0
  let mid = 0
  let high = arr.length - 1
  let comparisons = 0
  let swaps = 0
  const events = []

  while (mid <= high) {
    comparisons += 1
    const value = arr[mid]

    if (value === 0) {
      const from = low
      const to = mid
      const tmp = arr[low]
      arr[low] = arr[mid]
      arr[mid] = tmp
      swaps += 1
      low += 1
      mid += 1
      events.push({
        kind: 'partition-0',
        value,
        swappedIndices: [from, to],
        pointers: { low, mid, high },
        snapshot: [...arr],
      })
    } else if (value === 1) {
      mid += 1
      events.push({
        kind: 'partition-1',
        value,
        swappedIndices: null,
        pointers: { low, mid, high },
        snapshot: [...arr],
      })
    } else {
      const from = mid
      const to = high
      const tmp = arr[mid]
      arr[mid] = arr[high]
      arr[high] = tmp
      swaps += 1
      high -= 1
      events.push({
        kind: 'partition-2',
        value,
        swappedIndices: [from, to],
        pointers: { low, mid, high },
        snapshot: [...arr],
      })
    }
  }

  return {
    input: [...input],
    sorted: arr,
    length: arr.length,
    metrics: {
      comparisons,
      swaps,
      totalOperations: comparisons + swaps,
    },
    events,
  }
}

export function buildDutchNationalFlagReplaySteps(pureResult) {
  if (!pureResult || !Array.isArray(pureResult.events)) return []

  const steps = [
    {
      type: 'start',
      lineKey: 'function',
      array: [...pureResult.input],
      pointers: { low: 0, mid: 0, high: pureResult.length - 1 },
      message: `Start Dutch National Flag sort on ${pureResult.length} elements.`,
    },
  ]

  for (const event of pureResult.events) {
    const lineKey =
      event.kind === 'partition-0'
        ? 'branch0'
        : event.kind === 'partition-1'
          ? 'branch1'
          : 'branch2'
    steps.push({
      type: event.kind,
      lineKey,
      array: [...event.snapshot],
      pointers: { ...event.pointers },
      message:
        event.kind === 'partition-1'
          ? 'Value is 1; advance mid pointer.'
          : `Value is ${event.value}; swap indices ${event.swappedIndices[0]} and ${event.swappedIndices[1]}.`,
    })
  }

  steps.push({
    type: 'complete',
    lineKey: 'complete',
    array: [...pureResult.sorted],
    pointers: null,
    message: `Sorted in ${pureResult.metrics.comparisons} comparisons and ${pureResult.metrics.swaps} swaps.`,
  })

  return steps
}

export function generateDutchNationalFlagSteps(input) {
  return buildDutchNationalFlagReplaySteps(sortDutchNationalFlag(input))
}

/**
 * Deterministic complexity experiment across bounded sizes without timing thresholds.
 */
export function runDutchFlagComplexityExperiment(sizes = [10, 50, 200]) {
  return sizes.map((size) => {
    if (!Number.isInteger(size) || size < 0) {
      throw new RangeError(
        `Size must be a non-negative integer, received ${size}`
      )
    }
    const input = Array.from({ length: size }, (_, i) => (2 - (i % 3)) % 3)
    const result = sortDutchNationalFlag(input)
    const replaySteps = buildDutchNationalFlagReplaySteps(result)
    return {
      size,
      comparisons: result.metrics.comparisons,
      swaps: result.metrics.swaps,
      totalOperations: result.metrics.totalOperations,
      replayStepCount: replaySteps.length,
    }
  })
}
