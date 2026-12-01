import { spawnSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
import * as shortestPathModule from '../searching/shortestPathSources.js'
import {
  getSource,
  shortestPathSources,
} from '../searching/shortestPathSources.js'

const ENTRY_NAME = 'dijkstra'
const VIEW_MODE = 'network'
const LANGUAGE_NAME = 'python'

function runPythonDijkstraSnippet(graph, start) {
  const code = getSource(ENTRY_NAME, VIEW_MODE, LANGUAGE_NAME)
  const runner = [
    code,
    'import json, math, sys',
    'payload = json.loads(sys.stdin.read())',
    'res = dijkstra(payload["graph"], payload["start"])',
    'out = {k: ("inf" if math.isinf(v) else v) for k, v in res.items()}',
    'print(json.dumps(out))',
  ].join('\n')

  const proc = spawnSync('python3', ['-c', runner], {
    input: JSON.stringify({ graph, start }),
    encoding: 'utf8',
  })

  return {
    status: proc.status,
    stdout: proc.stdout.trim(),
    stderr: proc.stderr.trim(),
    data: proc.status === 0 ? JSON.parse(proc.stdout.trim()) : null,
  }
}

describe('R62-T038: shortestPathSources (dijkstra / network / python)', () => {
  it('preserves exported collection shape and treats the entry as source text only', () => {
    expect(Object.keys(shortestPathModule)).toEqual([
      'shortestPathSources',
      'getSource',
    ])
    const entries = Object.keys(shortestPathSources)
    expect(entries[0]).toBe(ENTRY_NAME)
    expect(Object.keys(shortestPathSources[ENTRY_NAME])).toEqual([
      'network',
      'grid',
    ])

    const code = getSource(ENTRY_NAME, VIEW_MODE, LANGUAGE_NAME)
    expect(code).toBe(
      shortestPathSources[ENTRY_NAME][VIEW_MODE][LANGUAGE_NAME].code
    )
    expect(code).toContain('def dijkstra(graph, start):')
    expect(code).not.toContain('steps.push')
  })

  it('executes the displayed example in an isolated Python process', () => {
    const graph = {
      A: { B: 1, C: 4 },
      B: { C: 2 },
      C: {},
    }
    const result = runPythonDijkstraSnippet(graph, 'A')

    expect(result.status).toBe(0)
    expect(result.data).toEqual({ A: 0, B: 1, C: 3 })
  })

  it('computes shortest paths on an independently chosen graph with unreachable node', () => {
    const graph = {
      S: { X: 5, Y: 2 },
      X: { Z: 1 },
      Y: { X: 1, Z: 7 },
      Z: {},
      U: {},
    }
    const result = runPythonDijkstraSnippet(graph, 'S')

    expect(result.status).toBe(0)
    expect(result.data).toEqual({
      S: 0,
      X: 3,
      Y: 2,
      Z: 4,
      U: 'inf',
    })
  })

  it('documents and tests unsupported inputs (missing start node KeyError and invalid lookup keys)', () => {
    const graph = {
      A: { B: 2 },
      B: {},
    }
    const missingStartResult = runPythonDijkstraSnippet(graph, 'Z')

    expect(missingStartResult.status).not.toBe(0)
    expect(missingStartResult.stderr).toContain("KeyError: 'Z'")

    expect(getSource('unknown', VIEW_MODE, LANGUAGE_NAME)).toBe('')
    expect(getSource(ENTRY_NAME, 'unknown', LANGUAGE_NAME)).toBe('')
    expect(getSource(ENTRY_NAME, VIEW_MODE, 'unknown')).toBe('')
  })
})
