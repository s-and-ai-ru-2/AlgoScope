export function slidingWindowMaximum(arr, k) {
  if (
    !Array.isArray(arr) ||
    !Number.isInteger(k) ||
    k <= 0 ||
    k > arr.length
  ) {
    return []
  }

  const result = []
  const deque = []
  let head = 0
  let tail = 0

  for (let i = 0; i < arr.length; i++) {
    // Remove indices outside the current window
    while (head < tail && deque[head] <= i - k) {
      head++
    }

    // Remove smaller elements from the back
    while (
      head < tail &&
      arr[deque[tail - 1]] <= arr[i]
    ) {
      tail--
    }

    deque[tail] = i
    tail++

    // Record the maximum when the window is complete
    if (i >= k - 1) {
      result.push(arr[deque[head]])
    }
  }

  return result
}