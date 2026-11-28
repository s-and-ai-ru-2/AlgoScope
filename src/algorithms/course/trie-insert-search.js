export class TrieNode {
  constructor() {
    this.children = new Map()
    this.isEndOfWord = false
    this.terminalCount = 0
  }
}

export function createTrie() {
  return new TrieNode()
}

export function insertWord(root, word) {
  let current = root
  const steps = [{ action: 'start', word, char: null }]

  for (const char of word) {
    if (!current.children.has(char)) {
      current.children.set(char, new TrieNode())
      steps.push({ action: 'create-node', word, char })
    } else {
      steps.push({ action: 'traverse-node', word, char })
    }
    current = current.children.get(char)
  }

  if (!current.isEndOfWord) {
    current.isEndOfWord = true
    current.terminalCount = 1
  }
  steps.push({
    action: 'mark-terminal',
    word,
    isEndOfWord: current.isEndOfWord,
  })

  return { root, steps }
}

export function searchWord(root, word) {
  let current = root
  for (const char of word) {
    if (!current.children.has(char)) {
      return false
    }
    current = current.children.get(char)
  }
  return current.isEndOfWord
}

export function startsWithPrefix(root, prefix) {
  let current = root
  for (const char of prefix) {
    if (!current.children.has(char)) {
      return false
    }
    current = current.children.get(char)
  }
  return true
}
