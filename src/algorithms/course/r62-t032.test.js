import { describe, expect, it } from 'vitest'
import { generateJobSequencingSteps } from '../greedy/jobSequencingSteps.js'

describe('R62-T032: jobSequencingSteps boundary and tie cases', () => {
  it('handles smallest valid input (1 valid job) per precondition at line 23-39', () => {
    const smallestValid = [{ id: 'J1', profit: 50, deadline: 1 }]
    const steps = generateJobSequencingSteps(smallestValid)
    const finalStep = steps.at(-1)

    expect(finalStep.type).toBe('complete')
    expect(finalStep.variables.totalProfit).toBe(50)
    expect(finalStep.variables.scheduledCount).toBe(1)
    expect(finalStep.variables.missedCount).toBe(0)
    expect(finalStep.timeline).toEqual([
      { slotIndex: 0, label: '0-1', jobId: 'J1', status: 'filled' },
    ])
  })

  it('rejects boundary invalid inputs (profit <= 0 or deadline <= 0) at line 34-39', () => {
    const invalidBoundary = [
      { id: 'J0', profit: 0, deadline: 1 },
      { id: 'JNeg', profit: 40, deadline: 0 },
    ]
    const steps = generateJobSequencingSteps(invalidBoundary)
    expect(steps).toHaveLength(1)
    expect(steps[0].type).toBe('start')
    expect(steps[0].jobs).toEqual([])
    expect(steps[0].timeline).toEqual([])
  })

  it('handles ordinary input with profit tie-breaking (line 86) and slot contention', () => {
    const ordinaryJobs = [
      { id: 'J1', profit: 100, deadline: 2 },
      { id: 'J2', profit: 100, deadline: 1 },
      { id: 'J3', profit: 40, deadline: 1 },
    ]
    const steps = generateJobSequencingSteps(ordinaryJobs)
    const finalStep = steps.at(-1)

    expect(finalStep.type).toBe('complete')
    expect(finalStep.variables.totalProfit).toBe(200)
    expect(finalStep.variables.scheduledCount).toBe(2)
    expect(finalStep.variables.missedCount).toBe(1)
    expect(finalStep.timeline[0].jobId).toBe('J2')
    expect(finalStep.timeline[1].jobId).toBe('J1')
    expect(finalStep.jobs.find((j) => j.id === 'J3')?.status).toBe('missed')
  })
})
