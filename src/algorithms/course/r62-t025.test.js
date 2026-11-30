/**
 * R62-T025 — LRU Cache: deterministic execution.
 *
 * Primary fixture (capacity 2):
 *   put(A) → cache: [A]
 *   put(B) → cache: [B, A]
 *   get(A) → 'A_val', refreshes A to MRU → cache: [A, B]
 *   put(C) → evicts B (LRU) → cache: [C, A]
 *
 * Key properties verified:
 *   • put(A), put(B), get(A), put(C): B is evicted, not A.
 *   • get(A) refreshes recency without increasing size.
 *   • Determinism: identical inputs always produce identical step sequences.
 *   • Animation timing: duration field is a positive number on every step.
 *   • Size never exceeds capacity at any step.
 *
 * Run:
 *   npm test -- src/algorithms/course/r62-t025.test.js
 */

import { describe, it, expect } from 'vitest'
import { LRUCache, lruCacheTrace } from './lru-cache.js'

// ─── LRUCache unit tests ──────────────────────────────────────────────────────

describe('LRUCache — primary fixture (capacity 2)', () => {
  it('put(A), put(B): cache contains both, size = 2', () => {
    const cache = new LRUCache(2)
    cache.put('A', 'A_val')
    cache.put('B', 'B_val')
    expect(cache.size).toBe(2)
    expect(cache.get('A')).toBe('A_val')
    expect(cache.get('B')).toBe('B_val')
  })

  it('get(A) after put(A),put(B) refreshes A to MRU without increasing size', () => {
    const cache = new LRUCache(2)
    cache.put('A', 'A_val')
    cache.put('B', 'B_val')
    const before = cache.size
    cache.get('A')
    expect(cache.size).toBe(before) // size unchanged
    expect(cache.keysFromMRU()[0]).toBe('A') // A is now MRU
  })

  it('put(C) after put(A),put(B),get(A) evicts B (LRU), not A', () => {
    const cache = new LRUCache(2)
    cache.put('A', 'A_val')
    cache.put('B', 'B_val')
    cache.get('A')                        // A → MRU, B → LRU
    const { evicted } = cache.put('C', 'C_val')
    expect(evicted).toBe('B')             // B was LRU
    expect(cache.get('B')).toBe(-1)       // B is gone
    expect(cache.get('A')).toBe('A_val')  // A still present
    expect(cache.get('C')).toBe('C_val')  // C present
  })

  it('size never exceeds capacity after eviction', () => {
    const cache = new LRUCache(2)
    cache.put('A', 'A_val')
    cache.put('B', 'B_val')
    cache.get('A')
    cache.put('C', 'C_val')
    expect(cache.size).toBe(2)
  })

  it('MRU order after full sequence is [C, A]', () => {
    const cache = new LRUCache(2)
    cache.put('A', 'A_val')
    cache.put('B', 'B_val')
    cache.get('A')
    cache.put('C', 'C_val')
    expect(cache.keysFromMRU()).toEqual(['C', 'A'])
  })

  it('fails on wrong implementation — evicted key is not A or null', () => {
    const cache = new LRUCache(2)
    cache.put('A', 'A_val')
    cache.put('B', 'B_val')
    cache.get('A')
    const { evicted } = cache.put('C', 'C_val')
    expect(evicted).not.toBe('A')
    expect(evicted).not.toBeNull()
    expect(evicted).toBe('B')
  })
})

describe('LRUCache — get miss returns -1', () => {
  it('get on absent key returns -1', () => {
    const cache = new LRUCache(2)
    expect(cache.get('X')).toBe(-1)
  })

  it('get on evicted key returns -1', () => {
    const cache = new LRUCache(1)
    cache.put('A', 1)
    cache.put('B', 2)   // evicts A
    expect(cache.get('A')).toBe(-1)
  })
})

describe('LRUCache — update (put on existing key)', () => {
  it('put on existing key updates value and moves to MRU without eviction', () => {
    const cache = new LRUCache(2)
    cache.put('A', 1)
    cache.put('B', 2)
    const { evicted } = cache.put('A', 99)  // update, no eviction
    expect(evicted).toBeNull()
    expect(cache.get('A')).toBe(99)
    expect(cache.size).toBe(2)
    expect(cache.keysFromMRU()[0]).toBe('A')
  })
})

describe('LRUCache — capacity 1', () => {
  it('every new distinct put evicts the previous entry', () => {
    const cache = new LRUCache(1)
    cache.put('X', 10)
    expect(cache.get('X')).toBe(10)
    cache.put('Y', 20)
    expect(cache.get('X')).toBe(-1)
    expect(cache.get('Y')).toBe(20)
    expect(cache.size).toBe(1)
  })
})

describe('LRUCache — constructor validation', () => {
  it('throws RangeError for capacity 0', () => {
    expect(() => new LRUCache(0)).toThrow(RangeError)
  })

  it('throws RangeError for negative capacity', () => {
    expect(() => new LRUCache(-1)).toThrow(RangeError)
  })

  it('throws RangeError for float capacity', () => {
    expect(() => new LRUCache(1.5)).toThrow(RangeError)
  })
})

// ─── lruCacheTrace determinism & step contract ────────────────────────────────

describe('lruCacheTrace — primary fixture trace (capacity 2)', () => {
  const ops = [
    { op: 'put', key: 'A', value: 'A_val' },
    { op: 'put', key: 'B', value: 'B_val' },
    { op: 'get', key: 'A' },
    { op: 'put', key: 'C', value: 'C_val' },
  ]

  it('produces 5 steps: init + 4 operations', () => {
    expect(lruCacheTrace(2, ops)).toHaveLength(5)
  })

  it('first step is init', () => {
    const steps = lruCacheTrace(2, ops)
    expect(steps[0].type).toBe('init')
    expect(steps[0].capacity).toBe(2)
    expect(steps[0].cacheState).toEqual([])
  })

  it('after put(A): cacheState = ["A"], size = 1', () => {
    const steps = lruCacheTrace(2, ops)
    expect(steps[1].cacheState).toEqual(['A'])
    expect(steps[1].size).toBe(1)
    expect(steps[1].evicted).toBeNull()
  })

  it('after put(B): cacheState = ["B","A"] (B is MRU), size = 2', () => {
    const steps = lruCacheTrace(2, ops)
    expect(steps[2].cacheState).toEqual(['B', 'A'])
    expect(steps[2].size).toBe(2)
    expect(steps[2].evicted).toBeNull()
  })

  it('after get(A): result = "A_val", cacheState = ["A","B"] (A moved to MRU), size unchanged = 2', () => {
    const steps = lruCacheTrace(2, ops)
    const getStep = steps[3]
    expect(getStep.type).toBe('get')
    expect(getStep.result).toBe('A_val')
    expect(getStep.cacheState).toEqual(['A', 'B'])
    expect(getStep.size).toBe(2)      // size not increased
  })

  it('after put(C): evicted = "B", cacheState = ["C","A"], size = 2', () => {
    const steps = lruCacheTrace(2, ops)
    const putC = steps[4]
    expect(putC.evicted).toBe('B')
    expect(putC.cacheState).toEqual(['C', 'A'])
    expect(putC.size).toBe(2)
  })

  it('fails on wrong implementation — step[4].evicted is not "A" or null', () => {
    const steps = lruCacheTrace(2, ops)
    expect(steps[4].evicted).not.toBe('A')
    expect(steps[4].evicted).not.toBeNull()
  })
})

describe('lruCacheTrace — determinism', () => {
  it('two runs with identical ops produce byte-identical step sequences', () => {
    const ops = [
      { op: 'put', key: 'A', value: 1 },
      { op: 'put', key: 'B', value: 2 },
      { op: 'get', key: 'A' },
      { op: 'put', key: 'C', value: 3 },
    ]
    const run1 = lruCacheTrace(2, ops)
    const run2 = lruCacheTrace(2, ops)
    expect(JSON.stringify(run1)).toBe(JSON.stringify(run2))
  })

  it('different op sequences produce different step sequences', () => {
    const opsA = [{ op: 'put', key: 'X', value: 1 }]
    const opsB = [{ op: 'put', key: 'Y', value: 2 }]
    const run1 = lruCacheTrace(2, opsA)
    const run2 = lruCacheTrace(2, opsB)
    expect(JSON.stringify(run1)).not.toBe(JSON.stringify(run2))
  })
})

describe('lruCacheTrace — animation timing (duration field)', () => {
  it('every step has a positive numeric duration field', () => {
    const ops = [
      { op: 'put', key: 'A', value: 1 },
      { op: 'get', key: 'A' },
    ]
    const steps = lruCacheTrace(2, ops)
    for (const step of steps) {
      expect(typeof step.duration).toBe('number')
      expect(step.duration).toBeGreaterThan(0)
    }
  })

  it('put steps have duration 700, get steps have duration 600', () => {
    const ops = [
      { op: 'put', key: 'A', value: 1 },
      { op: 'get', key: 'A' },
    ]
    const steps = lruCacheTrace(2, ops)
    expect(steps[1].duration).toBe(700)   // put
    expect(steps[2].duration).toBe(600)   // get
  })
})

describe('lruCacheTrace — step shape contract', () => {
  it('every step has required fields: type, cacheState, size, capacity, message, duration', () => {
    const ops = [{ op: 'put', key: 'A', value: 1 }]
    const steps = lruCacheTrace(2, ops)
    const required = ['type', 'cacheState', 'size', 'capacity', 'message', 'duration']
    for (const step of steps) {
      for (const field of required) {
        expect(step).toHaveProperty(field)
      }
    }
  })

  it('every step is a plain serializable object (no class instances)', () => {
    const ops = [{ op: 'put', key: 'A', value: 1 }]
    for (const step of lruCacheTrace(2, ops)) {
      expect(Object.getPrototypeOf(step)).toBe(Object.prototype)
    }
  })

  it('cacheState is an array on every step', () => {
    const ops = [
      { op: 'put', key: 'A', value: 1 },
      { op: 'get', key: 'A' },
    ]
    for (const step of lruCacheTrace(2, ops)) {
      expect(Array.isArray(step.cacheState)).toBe(true)
    }
  })

  it('size never exceeds capacity on any step', () => {
    const ops = [
      { op: 'put', key: 'A', value: 1 },
      { op: 'put', key: 'B', value: 2 },
      { op: 'get', key: 'A' },
      { op: 'put', key: 'C', value: 3 },
      { op: 'put', key: 'D', value: 4 },
    ]
    for (const step of lruCacheTrace(2, ops)) {
      expect(step.size).toBeLessThanOrEqual(step.capacity)
    }
  })
})

describe('lruCacheTrace — get miss step', () => {
  it('get on absent key produces step with result = -1', () => {
    const steps = lruCacheTrace(2, [{ op: 'get', key: 'Z' }])
    const getStep = steps[1]
    expect(getStep.type).toBe('get')
    expect(getStep.result).toBe(-1)
    expect(getStep.evicted).toBeNull()
  })
})
