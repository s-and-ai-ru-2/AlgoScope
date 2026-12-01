/**
 * Concrete fixture for unit-cost Levenshtein edit distance.
 * - `kitten` -> `sitting`: 3 edits (substitute k->s, substitute e->i, insert g).
 * - Identical strings have edit distance 0.
 * - `""` -> `"abc"` has edit distance 3.
 */
export const EDIT_DISTANCE_FIXTURE = Object.freeze({
  source: 'kitten',
  target: 'sitting',
  expectedDistance: 3,
})

export const editDistanceSources = {
  javascript: {
    code: `function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }
  return dp[a.length][b.length];
}`,
    lineMap: {
      function: 1,
      baseCase: 3,
      match: 8,
      mismatch: 10,
      complete: 14,
    },
  },
  python: {
    code: `def edit_distance(a, b):
    dp = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(len(a) + 1): dp[i][0] = i
    for j in range(len(b) + 1): dp[0][j] = j
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[len(a)][len(b)]`,
    lineMap: {
      function: 1,
      baseCase: 3,
      match: 8,
      mismatch: 10,
      complete: 11,
    },
  },
}

export function getEditDistanceSource(language = 'javascript') {
  return editDistanceSources[language] ?? editDistanceSources.javascript
}

export function resolveEditDistanceLine(language, lineKey) {
  const source = getEditDistanceSource(language)
  return (
    source.lineMap[lineKey] ?? editDistanceSources.javascript.lineMap[lineKey]
  )
}

/**
 * Pure unit-cost Levenshtein edit distance with DP table, optimal edit script,
 * and domain events (no UI formatting or timing fields).
 */
export function computeEditDistance(source, target) {
  if (typeof source !== 'string' || typeof target !== 'string') {
    throw new TypeError('Both source and target must be strings.')
  }

  const m = source.length
  const n = target.length
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  const events = []

  for (let i = 0; i <= m; i += 1) {
    dp[i][0] = i
  }
  for (let j = 0; j <= n; j += 1) {
    dp[0][j] = j
  }
  events.push({
    kind: 'base-case',
    table: dp.map((row) => [...row]),
  })

  for (let i = 1; i <= m; i += 1) {
    for (let j = 1; j <= n; j += 1) {
      const matched = source[i - 1] === target[j - 1]
      let chosenOp = 'match'
      if (matched) {
        dp[i][j] = dp[i - 1][j - 1]
      } else {
        const delCost = dp[i - 1][j]
        const insCost = dp[i][j - 1]
        const subCost = dp[i - 1][j - 1]
        const best = Math.min(delCost, insCost, subCost)
        dp[i][j] = 1 + best
        chosenOp =
          best === subCost
            ? 'substitute'
            : best === delCost
              ? 'delete'
              : 'insert'
      }
      events.push({
        kind: matched ? 'match' : 'mismatch',
        op: chosenOp,
        cell: [i, j],
        value: dp[i][j],
        table: dp.map((row) => [...row]),
      })
    }
  }

  const operations = []
  let i = m
  let j = n
  while (i > 0 || j > 0) {
    if (
      i > 0 &&
      j > 0 &&
      source[i - 1] === target[j - 1] &&
      dp[i][j] === dp[i - 1][j - 1]
    ) {
      operations.push({ op: 'match', from: source[i - 1], to: target[j - 1] })
      i -= 1
      j -= 1
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      operations.push({
        op: 'substitute',
        from: source[i - 1],
        to: target[j - 1],
      })
      i -= 1
      j -= 1
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      operations.push({ op: 'delete', from: source[i - 1], to: null })
      i -= 1
    } else {
      operations.push({ op: 'insert', from: null, to: target[j - 1] })
      j -= 1
    }
  }
  operations.reverse()

  return {
    source,
    target,
    distance: dp[m][n],
    dp,
    operations,
    events,
  }
}

export function buildEditDistanceReplaySteps(pureResult) {
  if (!pureResult || !Array.isArray(pureResult.events)) return []

  const steps = [
    {
      type: 'start',
      lineKey: 'function',
      activeCell: null,
      table: null,
      message: `Start edit distance from "${pureResult.source}" to "${pureResult.target}".`,
    },
  ]

  for (const event of pureResult.events) {
    if (event.kind === 'base-case') {
      steps.push({
        type: 'base-case',
        lineKey: 'baseCase',
        activeCell: [0, 0],
        table: event.table.map((row) => [...row]),
        message: 'Initialized base prefix deletion and insertion costs.',
      })
    } else {
      steps.push({
        type: event.kind,
        lineKey: event.kind === 'match' ? 'match' : 'mismatch',
        activeCell: [...event.cell],
        table: event.table.map((row) => [...row]),
        message: `Cell (${event.cell[0]}, ${event.cell[1]}) -> ${event.value} (${event.op}).`,
      })
    }
  }

  steps.push({
    type: 'complete',
    lineKey: 'complete',
    activeCell: [pureResult.source.length, pureResult.target.length],
    table: pureResult.dp.map((row) => [...row]),
    message: `Minimum unit-cost edit distance is ${pureResult.distance}.`,
  })

  return steps
}

export function generateEditDistanceSteps(source, target) {
  return buildEditDistanceReplaySteps(computeEditDistance(source, target))
}
