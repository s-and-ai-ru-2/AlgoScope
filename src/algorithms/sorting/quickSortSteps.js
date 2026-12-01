import { createStep } from '../../lib/utils'

export const quickSortSources = {
  javascript: {
    code: `function quickSort(arr, low, high) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}

function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 9,
      pivotSelect: 10,
      compare: 13,
      swap: 15,
      finalSwap: 18,
      complete: 7,
    },
  },
  python: {
    code: `def quick_sort(arr, low, high):
    if low < high:
        pi = partition(arr, low, high)
        quick_sort(arr, low, pi - 1)
        quick_sort(arr, pi + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] < pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 7,
      pivotSelect: 8,
      compare: 11,
      swap: 13,
      finalSwap: 14,
      complete: 5,
    },
  },
  java: {
    code: `public void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

private int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = (low - 1);
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 9,
      pivotSelect: 10,
      compare: 13,
      swap: 15,
      finalSwap: 20,
      complete: 7,
    },
  },
  cpp: {
    code: `void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = (low - 1);
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 9,
      pivotSelect: 10,
      compare: 13,
      swap: 15,
      finalSwap: 18,
      complete: 7,
    },
  },
  c: {
    code: `void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 9,
      pivotSelect: 10,
      compare: 13,
      swap: 15,
      finalSwap: 20,
      complete: 7,
    },
  },
  rust: {
    code: `fn quick_sort(arr: &mut [i32], low: isize, high: isize) {
    if low < high {
        let pi = partition(arr, low, high);
        quick_sort(arr, low, pi - 1);
        quick_sort(arr, pi + 1, high);
    }
}

fn partition(arr: &mut [i32], low: isize, high: isize) -> isize {
    let pivot = arr[high as usize];
    let mut i = low - 1;
    for j in low..high {
        if arr[j as usize] < pivot {
            i += 1;
            arr.swap(i as usize, j as usize);
        }
    }
    arr.swap((i + 1) as usize, high as usize);
    i + 1
}`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 9,
      pivotSelect: 10,
      compare: 13,
      swap: 15,
      finalSwap: 18,
      complete: 7,
    },
  },
  go: {
    code: `func quickSort(arr []int, low, high int) {
    if low < high {
        pi := partition(arr, low, high)
        quickSort(arr, low, pi-1)
        quickSort(arr, pi+1, high)
    }
}

func partition(arr []int, low, high int) int {
    pivot := arr[high]
    i := low - 1
    for j := low; j < high; j++ {
        if arr[j] < pivot {
            i++
            arr[i], arr[j] = arr[j], arr[i]
        }
    }
    arr[i+1], arr[high] = arr[high], arr[i+1]
    return i + 1
}`,
    lineMap: {
      function: 1,
      recursion: 2,
      partitionCall: 3,
      partitionFunc: 9,
      pivotSelect: 10,
      compare: 13,
      swap: 15,
      finalSwap: 18,
      complete: 7,
    },
  },
}

export function getQuickSortSource(language = 'javascript') {
  const lang = String(language).toLowerCase()
  return quickSortSources[lang] ?? quickSortSources.javascript
}

export function resolveQuickSortLine(language, lineKey) {
  if (!lineKey) return undefined
  const source = getQuickSortSource(language)
  return source.lineMap[lineKey] ?? quickSortSources.javascript.lineMap[lineKey]
}

/**
 * Concrete Lomuto Quick Sort fixture (ascending order):
 * Input `[3, 1, 2]` (`low = 0`, `high = 2`):
 * 1. Select last-element pivot `2` at index `2` (`i = -1`).
 * 2. Scan `j = 0` (`3 < 2` is false), then `j = 1` (`1 < 2` is true -> `i = 0`, swap `0` and `1` => `[1, 3, 2]`).
 * 3. Final pivot swap at `i + 1 = 1` with `high = 2` => `[1, 2, 3]` (`pi = 1`).
 * 4. Base-case subranges `[0, 0]` (`1`) and `[2, 2]` (`3`) finalize sorted output `[1, 2, 3]`.
 */
export const QUICK_SORT_FIXTURE = {
  input: [3, 1, 2],
  expected: [1, 2, 3],
  pivotStrategy: 'lomuto-last-element',
  order: 'ascending',
}

export function computeQuickSort(inputArray = []) {
  const arr = Array.isArray(inputArray) ? [...inputArray] : []
  const n = arr.length
  const sortedIndices = []
  const events = []

  events.push({
    kind: 'start',
    array: [...arr],
    sortedIndices: [],
    length: n,
  })

  if (n === 0) {
    events.push({
      kind: 'complete',
      array: [],
      sortedIndices: [],
      length: 0,
    })

    return {
      sorted: [],
      length: 0,
      events,
    }
  }

  const performPartition = (low, high) => {
    const pivot = arr[high]
    events.push({
      kind: 'pivotSelect',
      array: [...arr],
      low,
      high,
      pivot,
      sortedIndices: [...sortedIndices],
    })

    let i = low - 1
    for (let j = low; j < high; j++) {
      events.push({
        kind: 'compare',
        array: [...arr],
        low,
        high,
        pivot,
        i,
        j,
        comparedValue: arr[j],
        sortedIndices: [...sortedIndices],
      })

      if (arr[j] < pivot) {
        i++
        if (i !== j) {
          ;[arr[i], arr[j]] = [arr[j], arr[i]]
          events.push({
            kind: 'swap',
            array: [...arr],
            low,
            high,
            pivot,
            i,
            j,
            movedValue: arr[j],
            sortedIndices: [...sortedIndices],
          })
        }
      }
    }

    ;[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]
    const pi = i + 1
    events.push({
      kind: 'finalSwap',
      array: [...arr],
      low,
      high,
      pivot,
      pi,
      sortedIndices: [...sortedIndices],
    })

    return pi
  }

  const performQuickSort = (low, high) => {
    events.push({
      kind: 'recursion',
      array: [...arr],
      low,
      high,
      sortedIndices: [...sortedIndices],
    })

    if (low < high) {
      const pi = performPartition(low, high)
      sortedIndices.push(pi)
      performQuickSort(low, pi - 1)
      performQuickSort(pi + 1, high)
    } else if (low === high) {
      if (!sortedIndices.includes(low)) sortedIndices.push(low)
    }
  }

  performQuickSort(0, n - 1)

  events.push({
    kind: 'complete',
    array: [...arr],
    sortedIndices: Array.from({ length: n }, (_, index) => index),
    length: n,
  })

  return {
    sorted: [...arr],
    length: n,
    events,
  }
}

export function buildQuickSortReplaySteps(computation) {
  if (
    !computation ||
    !Array.isArray(computation.events) ||
    computation.events.length === 0
  ) {
    return []
  }

  const steps = []

  for (const ev of computation.events) {
    switch (ev.kind) {
      case 'start':
        steps.push(
          createStep({
            lineKey: 'function',
            type: 'start',
            array: ev.array,
            sortedIndices: ev.sortedIndices,
            message: 'Quick Sort starts.',
            variables: { n: ev.length },
            duration: 700,
          })
        )
        break
      case 'recursion':
        steps.push(
          createStep({
            lineKey: 'recursion',
            type: 'outer-loop',
            array: ev.array,
            indices: [ev.low, ev.high],
            sortedIndices: ev.sortedIndices,
            message: `Quick Sort on range [${ev.low}, ${ev.high}].`,
            variables: { low: ev.low, high: ev.high },
            duration: 500,
          })
        )
        break
      case 'pivotSelect':
        steps.push(
          createStep({
            lineKey: 'pivotSelect',
            type: 'pivot',
            array: ev.array,
            indices: [ev.high],
            sortedIndices: ev.sortedIndices,
            message: `Selected pivot ${ev.pivot} at index ${ev.high}.`,
            variables: { low: ev.low, high: ev.high, pivot: ev.pivot },
            duration: 600,
          })
        )
        break
      case 'compare':
        steps.push(
          createStep({
            lineKey: 'compare',
            type: 'compare',
            array: ev.array,
            indices: [ev.j, ev.high],
            sortedIndices: ev.sortedIndices,
            message: `Compare ${ev.comparedValue} with pivot ${ev.pivot}.`,
            variables: {
              low: ev.low,
              high: ev.high,
              pivot: ev.pivot,
              i: ev.i,
              j: ev.j,
            },
            duration: 400,
          })
        )
        break
      case 'swap':
        steps.push(
          createStep({
            lineKey: 'swap',
            type: 'swap',
            array: ev.array,
            indices: [ev.i, ev.j],
            sortedIndices: ev.sortedIndices,
            message: `${ev.movedValue} is smaller than pivot, move it to index ${ev.i}.`,
            variables: {
              low: ev.low,
              high: ev.high,
              pivot: ev.pivot,
              i: ev.i,
              j: ev.j,
            },
            duration: 600,
          })
        )
        break
      case 'finalSwap':
        steps.push(
          createStep({
            lineKey: 'finalSwap',
            type: 'swap',
            array: ev.array,
            indices: [ev.pi, ev.high],
            sortedIndices: ev.sortedIndices,
            message: `Place pivot ${ev.pivot} in its correct position at index ${ev.pi}.`,
            variables: {
              low: ev.low,
              high: ev.high,
              pivot: ev.pivot,
              pi: ev.pi,
            },
            duration: 700,
          })
        )
        break
      case 'complete':
        steps.push(
          createStep({
            lineKey: 'complete',
            type: 'complete',
            array: ev.array,
            sortedIndices: ev.sortedIndices,
            message: 'Quick Sort is complete.',
            variables: { n: ev.length },
            duration: 900,
          })
        )
        break
      default:
        break
    }
  }

  return steps
}

export function generateQuickSortSteps(inputArray) {
  return buildQuickSortReplaySteps(computeQuickSort(inputArray))
}
