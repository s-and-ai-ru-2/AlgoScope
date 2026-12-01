import { describe, it, expect } from 'vitest'
import * as graphSearchModule from '../searching/graphSearchSources'
import { graphSearchSources, getSource } from '../searching/graphSearchSources'

function runDisplayedBfs(sourceCode, startNode) {
  const output = []
  const captureConsole = {
    log: (value) => output.push(value),
  }
  const factory = new Function(
    'console',
    `${sourceCode}\nreturn { graph, bfs };`
  )
  const { graph, bfs } = factory(captureConsole)
  bfs(startNode)
  return { output, graph }
}

describe('R62-T028: graphSearchSources displayed bfs/javascript snippet', () => {
  const selectedAlgorithm = 'bfs'
  const selectedLanguage = 'javascript'

  it('uses the first exported algorithm entry (bfs) and javascript code string', () => {
    const exportedKeys = Object.keys(graphSearchModule)
    expect(exportedKeys).toEqual(['graphSearchSources', 'getSource'])

    const algorithmEntries = Object.keys(graphSearchSources)
    expect(algorithmEntries[0]).toBe(selectedAlgorithm)

    const sourceCode = getSource(selectedAlgorithm, selectedLanguage)
    expect(sourceCode).toBe(
      graphSearchSources[selectedAlgorithm][selectedLanguage].code
    )
    expect(sourceCode).toContain('function bfs(startNode)')
    expect(sourceCode).not.toContain('createStep')
    expect(sourceCode).not.toContain('vis-network')
  })

  it('executes displayed bfs/javascript example from startNode 1', () => {
    const sourceCode = getSource(selectedAlgorithm, selectedLanguage)
    const { output, graph } = runDisplayedBfs(sourceCode, 1)

    expect(Object.keys(graph).map(Number)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    expect(output).toEqual([1, 2, 5, 6, 3, 7, 4, 9, 8])
  })

  it('executes displayed bfs/javascript on independently computed startNode 8', () => {
    const sourceCode = getSource(selectedAlgorithm, selectedLanguage)
    const { output } = runDisplayedBfs(sourceCode, 8)

    expect(output).toEqual([8, 7, 9, 2, 5, 1, 3, 4, 6])
  })

  it('documents and verifies unsupported input behavior for displayed bfs/javascript', () => {
    const sourceCode = getSource(selectedAlgorithm, selectedLanguage)

    const missingNodeResult = runDisplayedBfs(sourceCode, 99)
    expect(Object.hasOwn(missingNodeResult.graph, 99)).toBe(false)
    expect(missingNodeResult.output).toEqual([99])

    const undefinedNodeResult = runDisplayedBfs(sourceCode, undefined)
    expect(undefinedNodeResult.output).toEqual([undefined])

    expect(getSource('nonexistent', selectedLanguage)).toBe('')
    expect(getSource(selectedAlgorithm, 'nonexistent')).toBe('')
  })
})
