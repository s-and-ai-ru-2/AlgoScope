import { describe, expect, it } from 'vitest'
import {
  createTrie,
  insertWord,
  searchWord,
  startsWithPrefix,
} from './trie-insert-search.js'

describe('R62-T033: Trie insert and search', () => {
  it('matches hand-calculated reference for car, cat, prefix ca, and duplicate insert', () => {
    const trie = createTrie()

    insertWord(trie, 'car')
    insertWord(trie, 'cat')

    expect(searchWord(trie, 'ca')).toBe(false)
    expect(startsWithPrefix(trie, 'ca')).toBe(true)
    expect(searchWord(trie, 'car')).toBe(true)
    expect(searchWord(trie, 'cat')).toBe(true)

    insertWord(trie, 'car')
    const cNode = trie.children.get('c')
    const aNode = cNode.children.get('a')
    const rNode = aNode.children.get('r')

    expect(aNode.children.size).toBe(2)
    expect(rNode.isEndOfWord).toBe(true)
    expect(rNode.terminalCount).toBe(1)
  })
})
