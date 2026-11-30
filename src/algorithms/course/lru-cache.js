/**
 * LRU Cache — pure algorithm/trace module (R62-T025).
 *
 * This module exposes:
 *   - LRUCache class           — deterministic LRU cache implementation
 *   - lruCacheTrace(ops)       — ordered replay/trace steps from an op list
 *
 * Design contract
 * ───────────────
 * • Pure module — no UI, no routing, no React imports.
 * • Deterministic: given the same capacity and operation sequence the
 *   output is always identical (no random IDs, no Date.now()).
 * • Animation timing is exposed as a plain `duration` field on each step
 *   so tests can assert it without running actual timers.
 * • Steps are plain serializable objects (no class instances).
 * • No duplication of any registered visualization.
 *
 * LRU eviction policy
 * ───────────────────
 * • Capacity is a positive integer ≥ 1.
 * • put(key, value): insert or update. On update the entry is moved to the
 *   most-recently-used (MRU) position. If capacity is exceeded after
 *   insertion, the least-recently-used (LRU) entry is evicted.
 * • get(key): return the value and move the entry to MRU. Return -1 on miss.
 * • Size never exceeds capacity.
 * • getA after putA, putB refreshes A's recency without increasing size.
 *
 * Internal representation
 * ───────────────────────
 * Uses a doubly-linked list (most-recent at head, least-recent at tail)
 * combined with a Map for O(1) access, matching the standard LRU contract.
 */

// ─── Doubly-linked list node ───────────────────────────────────────────────

class Node {
  constructor(key, value) {
    this.key = key
    this.value = value
    this.prev = null
    this.next = null
  }
}

// ─── LRUCache ──────────────────────────────────────────────────────────────

export class LRUCache {
  /**
   * @param {number} capacity - positive integer
   */
  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new RangeError(`capacity must be a positive integer, got ${capacity}`)
    }
    this.capacity = capacity
    this._map = new Map()   // key → Node
    // Sentinel head (MRU end) and tail (LRU end)
    this._head = new Node(null, null)
    this._tail = new Node(null, null)
    this._head.next = this._tail
    this._tail.prev = this._head
  }

  /** Current number of entries. */
  get size() {
    return this._map.size
  }

  /**
   * Return the value for key, or -1 if absent.
   * Moves the accessed entry to MRU position.
   * @param {*} key
   * @returns {*} value or -1
   */
  get(key) {
    const node = this._map.get(key)
    if (!node) return -1
    this._moveToFront(node)
    return node.value
  }

  /**
   * Insert or update key → value.
   * On update the entry is refreshed to MRU.
   * Evicts LRU entry when capacity is exceeded.
   * @param {*} key
   * @param {*} value
   * @returns {{ evicted: *|null }} key of evicted entry, or null
   */
  put(key, value) {
    let evicted = null
    if (this._map.has(key)) {
      const node = this._map.get(key)
      node.value = value
      this._moveToFront(node)
    } else {
      const node = new Node(key, value)
      this._map.set(key, node)
      this._addToFront(node)
      if (this._map.size > this.capacity) {
        const lru = this._removeTail()
        this._map.delete(lru.key)
        evicted = lru.key
      }
    }
    return { evicted }
  }

  /**
   * Ordered list of keys from MRU (index 0) to LRU (index size-1).
   * @returns {Array<*>}
   */
  keysFromMRU() {
    const keys = []
    let cur = this._head.next
    while (cur !== this._tail) {
      keys.push(cur.key)
      cur = cur.next
    }
    return keys
  }

  // ── Private helpers ───────────────────────────────────────────────────────

  _addToFront(node) {
    node.prev = this._head
    node.next = this._head.next
    this._head.next.prev = node
    this._head.next = node
  }

  _remove(node) {
    node.prev.next = node.next
    node.next.prev = node.prev
  }

  _moveToFront(node) {
    this._remove(node)
    this._addToFront(node)
  }

  _removeTail() {
    const lru = this._tail.prev
    this._remove(lru)
    return lru
  }
}

// ─── Trace / replay ────────────────────────────────────────────────────────

/**
 * Execute a sequence of LRU operations and produce an ordered trace of steps.
 *
 * @param {number} capacity - cache capacity
 * @param {Array<{op:'put'|'get', key:*, value?:*}>} operations
 * @returns {Array<Object>} ordered steps (plain serializable objects)
 *
 * Each step shape:
 *   { type, op, key, value?, result?, evicted?, cacheState, size, capacity, message, duration }
 */
export function lruCacheTrace(capacity, operations) {
  const cache = new LRUCache(capacity)
  const steps = []

  steps.push({
    type: 'init',
    capacity,
    cacheState: [],
    size: 0,
    message: `LRU cache initialised with capacity ${capacity}.`,
    duration: 500,
  })

  for (let i = 0; i < operations.length; i++) {
    const { op, key, value } = operations[i]

    if (op === 'put') {
      const { evicted } = cache.put(key, value)
      const state = cache.keysFromMRU()
      steps.push({
        type: 'put',
        op: 'put',
        key,
        value,
        evicted: evicted ?? null,
        cacheState: [...state],
        size: cache.size,
        capacity,
        message: evicted !== null
          ? `put(${key}, ${value}) → evicted LRU key "${evicted}". Cache: [${state.join(', ')}]`
          : `put(${key}, ${value}). Cache: [${state.join(', ')}]`,
        duration: 700,
      })
    } else if (op === 'get') {
      const result = cache.get(key)
      const state = cache.keysFromMRU()
      steps.push({
        type: 'get',
        op: 'get',
        key,
        result,
        evicted: null,
        cacheState: [...state],
        size: cache.size,
        capacity,
        message: result === -1
          ? `get(${key}) → -1 (miss).`
          : `get(${key}) → ${result}. "${key}" moved to MRU. Cache: [${state.join(', ')}]`,
        duration: 600,
      })
    } else {
      throw new TypeError(`Unknown op "${op}"; expected "put" or "get".`)
    }
  }

  return steps
}
