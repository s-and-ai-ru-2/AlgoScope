export const UNREACHABLE = Infinity

function cloneMatrix(matrix) {
  return matrix.map((row) => [...row])
}

export function runFloydWarshall(nodes, edges) {
  const n = nodes.length
  const indexMap = new Map(nodes.map((node, idx) => [node, idx]))

  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (__, j) => (i === j ? 0 : UNREACHABLE))
  )

  for (const { from, to, weight } of edges) {
    const u = indexMap.get(from)
    const v = indexMap.get(to)
    if (u !== undefined && v !== undefined && weight < dist[u][v]) {
      dist[u][v] = weight
    }
  }

  const steps = [
    {
      k: -1,
      intermediate: null,
      matrix: cloneMatrix(dist),
    },
  ]

  for (let k = 0; k < n; k += 1) {
    for (let i = 0; i < n; i += 1) {
      for (let j = 0; j < n; j += 1) {
        if (dist[i][k] !== UNREACHABLE && dist[k][j] !== UNREACHABLE) {
          const candidate = dist[i][k] + dist[k][j]
          if (candidate < dist[i][j]) {
            dist[i][j] = candidate
          }
        }
      }
    }
    steps.push({
      k,
      intermediate: nodes[k],
      matrix: cloneMatrix(dist),
    })
  }

  return {
    nodes: [...nodes],
    distances: cloneMatrix(dist),
    steps,
  }
}
