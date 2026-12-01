import { describe, expect, it } from 'vitest'
import {
  MAZE_DFS_FIXTURE,
  buildMazeDfsReplaySteps,
  generateMazeDfs,
  generateMazeDfsSteps,
  getMazeDfsSource,
  mazeDfsSources,
  resolveMazeDfsLine,
} from './maze-generation-with-dfs.js'

function collectReachableCells(adjacency, start) {
  const queue = [start]
  const seen = new Set([`${start[0]},${start[1]}`])
  while (queue.length > 0) {
    const [r, c] = queue.shift()
    for (const [nr, nc] of adjacency[`${r},${c}`] || []) {
      const key = `${nr},${nc}`
      if (!seen.has(key)) {
        seen.add(key)
        queue.push([nr, nc])
      }
    }
  }
  return seen
}

describe('R62-T037: DFS maze generation executable documentation', () => {
  it('generates a deterministic 3x3 perfect maze with fixed seed 42 where all 9 cells are reachable and 8 edges exist', () => {
    const run1 = generateMazeDfs(MAZE_DFS_FIXTURE.rows, MAZE_DFS_FIXTURE.cols, {
      seed: MAZE_DFS_FIXTURE.seed,
      start: MAZE_DFS_FIXTURE.start,
    })
    const run2 = generateMazeDfs(MAZE_DFS_FIXTURE.rows, MAZE_DFS_FIXTURE.cols, {
      seed: MAZE_DFS_FIXTURE.seed,
      start: MAZE_DFS_FIXTURE.start,
    })

    expect(run1).toEqual(run2)
    expect(run1.cellCount).toBe(MAZE_DFS_FIXTURE.expectedCellCount)
    expect(run1.edgeCount).toBe(MAZE_DFS_FIXTURE.expectedEdgeCount)
    expect(run1.edges).toHaveLength(8)

    const reachable = collectReachableCells(
      run1.adjacency,
      MAZE_DFS_FIXTURE.start
    )
    expect(reachable.size).toBe(9)
    for (let r = 0; r < 3; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        expect(reachable.has(`${r},${c}`)).toBe(true)
      }
    }

    const edgeSet = new Set()
    for (const [[r1, c1], [r2, c2]] of run1.edges) {
      const manhattan = Math.abs(r1 - r2) + Math.abs(c1 - c2)
      expect(manhattan).toBe(1)
      const endpoints = [`${r1},${c1}`, `${r2},${c2}`].sort().join('--')
      expect(edgeSet.has(endpoints)).toBe(false)
      edgeSet.add(endpoints)
    }
    expect(edgeSet.size).toBe(8)
  })

  it('produces distinct mazes for different seeds and rejects out-of-bounds inputs', () => {
    const mazeSeed42 = generateMazeDfs(3, 3, { seed: 42 })
    const mazeSeed99 = generateMazeDfs(3, 3, { seed: 99 })

    expect(mazeSeed42.edges).not.toEqual(mazeSeed99.edges)
    expect(() => generateMazeDfs(0, 3)).toThrow(RangeError)
    expect(() => generateMazeDfs(3, 3, { start: [3, 0] })).toThrow(RangeError)
  })

  it('keeps source strings, pure results, and replay steps separated with aligned lineMaps', () => {
    const pureResult = generateMazeDfs(
      MAZE_DFS_FIXTURE.rows,
      MAZE_DFS_FIXTURE.cols,
      { seed: MAZE_DFS_FIXTURE.seed }
    )
    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
    }

    const replayFromPure = buildMazeDfsReplaySteps(pureResult)
    const replayFromWrapper = generateMazeDfsSteps(3, 3, { seed: 42 })
    expect(replayFromPure).toEqual(replayFromWrapper)
    expect(buildMazeDfsReplaySteps(null)).toEqual([])
    expect(replayFromPure[0].type).toBe('start')
    expect(replayFromPure.at(-1).type).toBe('complete')

    for (const [lang, entry] of Object.entries(mazeDfsSources)) {
      const lines = entry.code.split('\n')
      expect(getMazeDfsSource(lang)).toBe(entry)
      for (const [lineKey, lineNumber] of Object.entries(entry.lineMap)) {
        expect(lineNumber).toBeGreaterThanOrEqual(1)
        expect(lineNumber).toBeLessThanOrEqual(lines.length)
        expect(lines[lineNumber - 1].trim().length).toBeGreaterThan(0)
        expect(resolveMazeDfsLine(lang, lineKey)).toBe(lineNumber)
      }
      expect(lines[entry.lineMap.visit - 1]).toContain('visited.add')
      expect(lines[entry.lineMap.carve - 1]).toContain(
        lang === 'javascript' ? 'edges.push' : 'edges.append'
      )
      expect(lines[entry.lineMap.complete - 1]).toContain('return edges')
    }

    for (const step of replayFromPure) {
      expect(resolveMazeDfsLine('javascript', step.lineKey)).toBeTypeOf(
        'number'
      )
    }
  })
})
