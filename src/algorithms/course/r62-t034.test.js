import { describe, expect, it } from 'vitest'
import { runFloydWarshall, UNREACHABLE } from './floyd-warshall.js'

describe('R62-T034: Floyd-Warshall invariant and snapshot immutability checks', () => {
  it('computes shortest path A->C = 5, preserves unreachable sentinel, and keeps snapshots immutable', () => {
    const nodes = ['A', 'B', 'C']
    const edges = [
      { from: 'A', to: 'B', weight: 2 },
      { from: 'B', to: 'C', weight: 3 },
      { from: 'A', to: 'C', weight: 9 },
    ]

    const result = runFloydWarshall(nodes, edges)

    expect(result.steps[0].matrix[0][2]).toBe(9)
    expect(result.distances[0][2]).toBe(5)
    expect(result.distances[2][0]).toBe(UNREACHABLE)
    expect(result.distances[1][0]).toBe(UNREACHABLE)

    for (let s = 0; s < result.steps.length; s += 1) {
      const mat = result.steps[s].matrix
      for (let i = 0; i < nodes.length; i += 1) {
        expect(mat[i][i]).toBe(0)
        if (s > 0) {
          const prevMat = result.steps[s - 1].matrix
          for (let j = 0; j < nodes.length; j += 1) {
            expect(mat[i][j]).toBeLessThanOrEqual(prevMat[i][j])
          }
        }
      }
    }
  })
})
