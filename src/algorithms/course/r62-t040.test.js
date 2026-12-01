import { describe, expect, it } from 'vitest'
import {
  EDIT_DISTANCE_FIXTURE,
  buildEditDistanceReplaySteps,
  computeEditDistance,
  editDistanceSources,
  generateEditDistanceSteps,
  getEditDistanceSource,
  resolveEditDistanceLine,
} from './edit-distance.js'

function applyEditOperations(operations) {
  let out = ''
  let edits = 0
  for (const step of operations) {
    if (step.op === 'match') {
      out += step.from
    } else if (step.op === 'substitute' || step.op === 'insert') {
      out += step.to
      edits += 1
    } else if (step.op === 'delete') {
      edits += 1
    }
  }
  return { reconstructed: out, edits }
}

/**
 * Independent recursive oracle for short strings (<= 6 chars) to catch any
 * DP table indexing or transition mutation.
 */
function recursiveOracle(a, b) {
  const memo = new Map()
  function solve(i, j) {
    if (i === 0) return j
    if (j === 0) return i
    const key = `${i},${j}`
    if (memo.has(key)) return memo.get(key)
    const ans =
      a[i - 1] === b[j - 1]
        ? solve(i - 1, j - 1)
        : 1 + Math.min(solve(i - 1, j), solve(i, j - 1), solve(i - 1, j - 1))
    memo.set(key, ans)
    return ans
  }
  return solve(a.length, b.length)
}

describe('R62-T040: Edit Distance mutation-resistant regression tests', () => {
  it('computes unit-cost edit distance 3 for kitten->sitting, 0 for identical, and 3 for ""->"abc"', () => {
    const fixture = computeEditDistance(
      EDIT_DISTANCE_FIXTURE.source,
      EDIT_DISTANCE_FIXTURE.target
    )
    expect(fixture.distance).toBe(EDIT_DISTANCE_FIXTURE.expectedDistance)
    expect(fixture.distance).toBe(3)
    expect(applyEditOperations(fixture.operations)).toEqual({
      reconstructed: 'sitting',
      edits: 3,
    })

    expect(computeEditDistance('algorithm', 'algorithm').distance).toBe(0)
    expect(computeEditDistance('', '').distance).toBe(0)
    expect(computeEditDistance('', 'abc').distance).toBe(3)
    expect(computeEditDistance('abc', '').distance).toBe(3)
    expect(() => computeEditDistance(null, 'abc')).toThrow(TypeError)
  })

  it('kills single-condition mutants of the decisive match/mismatch recurrence', () => {
    // Rejects mutant: charging +1 on character match
    expect(computeEditDistance('a', 'a').distance).toBe(0)
    expect(computeEditDistance('ab', 'ab').distance).toBe(0)

    // Rejects mutant: omitting substitution (dp[i-1][j-1]) from mismatch min
    // (delete + insert would yield 2 instead of 1)
    expect(computeEditDistance('a', 'b').distance).toBe(1)
    expect(computeEditDistance('cat', 'cut').distance).toBe(1)

    // Rejects mutant: omitting deletion (dp[i-1][j]) from mismatch min
    expect(computeEditDistance('abc', 'ac').distance).toBe(1)

    // Rejects mutant: omitting insertion (dp[i][j-1]) from mismatch min
    expect(computeEditDistance('ac', 'abc').distance).toBe(1)

    // Rejects mutant: off-by-one character indexing or asymmetric swaps
    expect(computeEditDistance('ab', 'ba').distance).toBe(2)
    expect(computeEditDistance('abc', 'ABC').distance).toBe(3)

    // Cell-by-cell recurrence invariant on kitten -> sitting
    const { dp, source, target } = computeEditDistance('kitten', 'sitting')
    for (let i = 1; i <= source.length; i += 1) {
      for (let j = 1; j <= target.length; j += 1) {
        const expected =
          source[i - 1] === target[j - 1]
            ? dp[i - 1][j - 1]
            : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
        expect(dp[i][j]).toBe(expected)
      }
    }
  })

  it('agrees with an independent recursive oracle across deterministic pairs', () => {
    const samples = ['', 'a', 'ab', 'ba', 'aba', 'bab', 'abba', 'baba', 'caab']
    for (const a of samples) {
      for (const b of samples) {
        const result = computeEditDistance(a, b)
        const oracle = recursiveOracle(a, b)
        expect(result.distance).toBe(oracle)
        expect(applyEditOperations(result.operations)).toEqual({
          reconstructed: b,
          edits: oracle,
        })
      }
    }
  })

  it('preserves separation between source strings, pure results, and replay steps', () => {
    const pureResult = computeEditDistance('kitten', 'sitting')
    for (const ev of pureResult.events) {
      expect(ev).not.toHaveProperty('lineKey')
      expect(ev).not.toHaveProperty('message')
    }

    const fromPure = buildEditDistanceReplaySteps(pureResult)
    const fromWrapper = generateEditDistanceSteps('kitten', 'sitting')
    expect(fromPure).toEqual(fromWrapper)
    expect(buildEditDistanceReplaySteps(null)).toEqual([])
    expect(fromPure[0].type).toBe('start')
    expect(fromPure.at(-1).type).toBe('complete')

    for (const [lang, entry] of Object.entries(editDistanceSources)) {
      const lines = entry.code.split('\n')
      expect(getEditDistanceSource(lang)).toBe(entry)
      for (const [lineKey, lineNumber] of Object.entries(entry.lineMap)) {
        expect(lineNumber).toBeGreaterThanOrEqual(1)
        expect(lineNumber).toBeLessThanOrEqual(lines.length)
        expect(lines[lineNumber - 1].trim().length).toBeGreaterThan(0)
        expect(resolveEditDistanceLine(lang, lineKey)).toBe(lineNumber)
      }
    }

    for (const step of fromPure) {
      expect(resolveEditDistanceLine('javascript', step.lineKey)).toBeTypeOf(
        'number'
      )
    }
  })
})
