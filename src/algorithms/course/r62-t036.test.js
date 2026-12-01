import vm from 'node:vm'
import { describe, expect, it } from 'vitest'
import * as searchingModule from '../searching/searchingSources.js'
import {
  getSearchingSource,
  searchingSources,
} from '../searching/searchingSources.js'

const ENTRY_NAME = 'linearSearch'
const LANGUAGE_NAME = 'javascript'

function runLinearSearchSnippet(arr, target) {
  const code = getSearchingSource(ENTRY_NAME, LANGUAGE_NAME)
  const sandbox = {}
  const context = vm.createContext(sandbox)
  const script = new vm.Script(`${code}\nlinearSearch;`)
  const fn = script.runInContext(context)
  return fn(arr, target)
}

describe('R62-T036: searchingSources (linearSearch / javascript)', () => {
  it('preserves exported collection shape without treating snippets as step generators', () => {
    expect(Object.keys(searchingModule)).toEqual([
      'searchingSources',
      'getSearchingSource',
    ])

    const algorithmEntries = Object.keys(searchingSources)
    expect(algorithmEntries[0]).toBe(ENTRY_NAME)
    expect(algorithmEntries).toEqual(['linearSearch', 'binarySearch'])

    expect(Object.keys(searchingSources[ENTRY_NAME])).toEqual([
      'javascript',
      'python',
      'java',
      'cpp',
      'c',
      'rust',
      'go',
    ])

    const snippet = getSearchingSource(ENTRY_NAME, LANGUAGE_NAME)
    expect(typeof snippet).toBe('string')
    expect(snippet).toBe(searchingSources[ENTRY_NAME][LANGUAGE_NAME].code)
    expect(snippet).toContain(
      'Example: linearSearch([10, 25, 30, 45], 30) === 2'
    )
    expect(snippet).not.toContain('steps.push')
    expect(getSearchingSource('unknown', LANGUAGE_NAME)).toBe('')
    expect(getSearchingSource(ENTRY_NAME, 'unknown')).toBe('')
  })

  it('executes the displayed example linearSearch([10, 25, 30, 45], 30) -> 2', () => {
    expect(runLinearSearchSnippet([10, 25, 30, 45], 30)).toBe(2)
  })

  it('computes actual results on an independently chosen input including duplicates and miss', () => {
    // First-match semantics on [5, 8, 5, 1]
    expect(runLinearSearchSnippet([5, 8, 5, 1], 5)).toBe(0)
    expect(runLinearSearchSnippet([5, 8, 5, 1], 1)).toBe(3)
    expect(runLinearSearchSnippet([5, 8, 5, 1], 9)).toBe(-1)
    expect(runLinearSearchSnippet([], 5)).toBe(-1)
  })
})
