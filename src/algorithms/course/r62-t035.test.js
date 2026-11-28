import { describe, expect, it } from 'vitest'
import { generateHanoiReplay } from './tower-of-hanoi.js'

describe('R62-T035: Tower of Hanoi deterministic execution', () => {
  it('solves 3 disks in 7 deterministic moves with controllable timing and valid peg invariants', () => {
    const run1 = generateHanoiReplay(3, { seed: 42, stepDurationMs: 50 })
    const run2 = generateHanoiReplay(3, { seed: 42, stepDurationMs: 50 })

    expect(run1).toEqual(run2)
    expect(run1.totalMoves).toBe(7)

    expect(run1.moves[0].timestampMs).toBe(50)
    expect(run1.moves[6].timestampMs).toBe(350)

    for (const snap of run1.snapshots) {
      for (const pegName of ['A', 'B', 'C']) {
        const stack = snap.pegs[pegName]
        for (let i = 1; i < stack.length; i += 1) {
          expect(stack[i]).toBeLessThan(stack[i - 1])
        }
      }
    }

    expect(run1.finalPegs.A).toEqual([])
    expect(run1.finalPegs.B).toEqual([])
    expect(run1.finalPegs.C).toEqual([3, 2, 1])
  })
})
