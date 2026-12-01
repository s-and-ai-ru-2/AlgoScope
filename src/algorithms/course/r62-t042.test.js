import { describe, it, expect } from 'vitest'
import { runInNewContext } from 'node:vm'
import { mooreVotingSources } from '../mooreVoting/mooreVotingSources'

describe('R62-T042: Moore Voting boundary case', () => {
  it('executes the JavaScript source and checks both examples', () => {
    const code = mooreVotingSources.mooreVoting.javascript.code
    const output = []

    runInNewContext(code, {
      console: {
        log: (value) => output.push(value),
      },
    })

    // Existing displayed example
    expect(output[0]).toBe(2)

    // New single-element boundary example
    expect(output[1]).toBe(7)

    expect(output).toEqual([2, 7])
  })
})