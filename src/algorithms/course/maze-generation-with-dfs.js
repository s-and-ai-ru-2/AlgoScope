/**
 * Concrete executable documentation fixture for DFS maze generation.
 *
 * A 3x3 grid has 9 cells (`(0, 0)` .. `(2, 2)`). Starting randomized DFS from
 * `(0, 0)` with fixed seed `42` always carves the same spanning tree:
 * - Every cell is visited and reachable from `(0, 0)` (`reachableCount === 9`).
 * - A perfect maze on 9 cells has exactly `9 - 1 = 8` undirected passage edges
 *   and zero cycles.
 */
export const MAZE_DFS_FIXTURE = Object.freeze({
  rows: 3,
  cols: 3,
  seed: 42,
  start: [0, 0],
  expectedCellCount: 9,
  expectedEdgeCount: 8,
})

/**
 * Displayed source snippets with 1-based `lineMap` entries aligned to replay `lineKey`s.
 * Kept strictly separate from pure execution (`generateMazeDfs`) and replay output.
 */
export const mazeDfsSources = {
  javascript: {
    code: `function generateMazeDfs(rows, cols, start, rng) {
  const visited = new Set();
  const edges = [];
  function dfs(r, c) {
    visited.add(\`\${r},\${c}\`);
    for (const [nr, nc] of shuffledNeighbors(r, c, rows, cols, rng)) {
      if (!visited.has(\`\${nr},\${nc}\`)) {
        edges.push([[r, c], [nr, nc]]);
        dfs(nr, nc);
      }
    }
  }
  dfs(start[0], start[1]);
  return edges;
}`,
    lineMap: {
      function: 1,
      visit: 5,
      neighbors: 6,
      carve: 8,
      recurse: 9,
      complete: 14,
    },
  },
  python: {
    code: `def generate_maze_dfs(rows, cols, start, rng):
    visited = set()
    edges = []
    def dfs(r, c):
        visited.add((r, c))
        for nr, nc in shuffled_neighbors(r, c, rows, cols, rng):
            if (nr, nc) not in visited:
                edges.append(((r, c), (nr, nc)))
                dfs(nr, nc)
    dfs(start[0], start[1])
    return edges`,
    lineMap: {
      function: 1,
      visit: 5,
      neighbors: 6,
      carve: 8,
      recurse: 9,
      complete: 11,
    },
  },
}

export function getMazeDfsSource(language = 'javascript') {
  return mazeDfsSources[language] ?? mazeDfsSources.javascript
}

export function resolveMazeDfsLine(language, lineKey) {
  const source = getMazeDfsSource(language)
  return source.lineMap[lineKey] ?? mazeDfsSources.javascript.lineMap[lineKey]
}

const DIRECTIONS = [
  [-1, 0],
  [0, 1],
  [1, 0],
  [0, -1],
]

function createSeededRng(seed) {
  let state = seed >>> 0 || 1
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function cellKey(r, c) {
  return `${r},${c}`
}

function validateGridInputs(rows, cols, start, seed) {
  if (!Number.isInteger(rows) || rows <= 0) {
    throw new RangeError(`rows must be a positive integer, received ${rows}`)
  }
  if (!Number.isInteger(cols) || cols <= 0) {
    throw new RangeError(`cols must be a positive integer, received ${cols}`)
  }
  if (!Number.isInteger(seed)) {
    throw new TypeError(`seed must be an integer, received ${seed}`)
  }
  if (
    !Array.isArray(start) ||
    start.length !== 2 ||
    !Number.isInteger(start[0]) ||
    !Number.isInteger(start[1]) ||
    start[0] < 0 ||
    start[0] >= rows ||
    start[1] < 0 ||
    start[1] >= cols
  ) {
    throw new RangeError('start must be an in-bounds [row, col] integer pair')
  }
}

/**
 * Pure deterministic DFS maze generator (spanning tree over a `rows x cols` grid).
 */
export function generateMazeDfs(
  rows = MAZE_DFS_FIXTURE.rows,
  cols = MAZE_DFS_FIXTURE.cols,
  { seed = MAZE_DFS_FIXTURE.seed, start = MAZE_DFS_FIXTURE.start } = {}
) {
  validateGridInputs(rows, cols, start, seed)

  const rng = createSeededRng(seed)
  const visited = new Set()
  const visitedOrder = []
  const edges = []
  const events = []
  const adjacency = {}

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      adjacency[cellKey(r, c)] = []
    }
  }

  function shuffledNeighbors(r, c) {
    const neighbors = []
    for (const [dr, dc] of DIRECTIONS) {
      const nr = r + dr
      const nc = c + dc
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
        neighbors.push([nr, nc])
      }
    }
    for (let i = neighbors.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1))
      const tmp = neighbors[i]
      neighbors[i] = neighbors[j]
      neighbors[j] = tmp
    }
    return neighbors
  }

  function dfs(r, c) {
    const currentKey = cellKey(r, c)
    visited.add(currentKey)
    visitedOrder.push([r, c])
    events.push({ type: 'visit', cell: [r, c], visitedCount: visited.size })

    for (const [nr, nc] of shuffledNeighbors(r, c)) {
      const nextKey = cellKey(nr, nc)
      if (!visited.has(nextKey)) {
        const edge = [
          [r, c],
          [nr, nc],
        ]
        edges.push(edge)
        adjacency[currentKey].push([nr, nc])
        adjacency[nextKey].push([r, c])
        events.push({ type: 'carve', from: [r, c], to: [nr, nc] })
        dfs(nr, nc)
      }
    }
  }

  dfs(start[0], start[1])

  return {
    rows,
    cols,
    seed,
    start: [...start],
    cellCount: rows * cols,
    edgeCount: edges.length,
    edges,
    adjacency,
    visitedOrder,
    events,
  }
}

/**
 * Projects pure DFS maze events into UI replay steps with aligned `lineKey`s.
 */
export function buildMazeDfsReplaySteps(pureResult) {
  if (!pureResult || !Array.isArray(pureResult.events)) return []

  const steps = [
    {
      type: 'start',
      lineKey: 'function',
      activeCell: [...pureResult.start],
      edge: null,
      visitedCount: 0,
      message: `Start DFS maze generation on ${pureResult.rows}x${pureResult.cols} grid (seed=${pureResult.seed}).`,
    },
  ]

  for (const event of pureResult.events) {
    if (event.type === 'visit') {
      steps.push({
        type: 'visit',
        lineKey: 'visit',
        activeCell: [...event.cell],
        edge: null,
        visitedCount: event.visitedCount,
        message: `Visit cell (${event.cell[0]}, ${event.cell[1]}).`,
      })
    } else if (event.type === 'carve') {
      steps.push({
        type: 'carve',
        lineKey: 'carve',
        activeCell: [...event.to],
        edge: [[...event.from], [...event.to]],
        visitedCount: null,
        message: `Carve passage (${event.from[0]}, ${event.from[1]}) <-> (${event.to[0]}, ${event.to[1]}).`,
      })
    }
  }

  steps.push({
    type: 'complete',
    lineKey: 'complete',
    activeCell: null,
    edge: null,
    visitedCount: pureResult.cellCount,
    message: `Completed perfect maze: ${pureResult.cellCount} cells reachable with ${pureResult.edgeCount} passages.`,
  })

  return steps
}

export function generateMazeDfsSteps(rows, cols, options) {
  return buildMazeDfsReplaySteps(generateMazeDfs(rows, cols, options))
}
