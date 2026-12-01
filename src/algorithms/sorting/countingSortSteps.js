import { createStep } from '../../lib/utils'

export const countingSortSources = {
  javascript: {
    code: `function countingSort(arr) {
  let n = arr.length;
  let max = Math.max(...arr);
  let count = new Array(max + 1).fill(0);
  for (let i = 0; i < n; i++) {
    count[arr[i]]++;
  }
  for (let i = 1; i <= max; i++) {
    count[i] += count[i - 1];
  }
  let output = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    output[count[arr[i]] - 1] = arr[i];
    count[arr[i]]--;
  }
  for (let i = 0; i < n; i++) {
    arr[i] = output[i];
  }
}`,
    lineMap: {
      function: 1,
      setup: 2,
      countOccurrences: 5,
      prefixSum: 8,
      placeElements: 12,
      copyBack: 16,
      complete: 19,
    },
  },
  python: {
    code: `def counting_sort(arr):
    n = len(arr)
    max_val = max(arr)
    count = [0] * (max_val + 1)
    for x in arr:
        count[x] += 1
    for i in range(1, max_val + 1):
        count[i] += count[i - 1]
    output = [0] * n
    for i in range(n - 1, -1, -1):
        output[count[arr[i]] - 1] = arr[i]
        count[arr[i]] -= 1
    for i in range(n):
        arr[i] = output[i]`,
    lineMap: {
      function: 1,
      setup: 2,
      countOccurrences: 5,
      prefixSum: 7,
      placeElements: 10,
      copyBack: 13,
      complete: 14,
    },
  },
  java: {
    code: `public void countingSort(int[] arr) {
    int n = arr.length;
    int max = Arrays.stream(arr).max().getAsInt();
    int[] count = new int[max + 1];
    for (int i = 0; i < n; i++) {
        count[arr[i]]++;
    }
    for (int i = 1; i <= max; i++) {
        count[i] += count[i - 1];
    }
    int[] output = new int[n];
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}`,
    lineMap: {
      function: 1,
      setup: 2,
      countOccurrences: 5,
      prefixSum: 8,
      placeElements: 12,
      copyBack: 16,
      complete: 19,
    },
  },
  cpp: {
    code: `void countingSort(vector<int>& arr) {
    int n = arr.size();
    int max = *max_element(arr.begin(), arr.end());
    vector<int> count(max + 1, 0);
    for (int i = 0; i < n; i++) {
        count[arr[i]]++;
    }
    for (int i = 1; i <= max; i++) {
        count[i] += count[i - 1];
    }
    vector<int> output(n);
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }
    for (int i = 0; i < n; i++) {
        arr[i] = output[i];
    }
}`,
    lineMap: {
      function: 1,
      setup: 2,
      countOccurrences: 5,
      prefixSum: 8,
      placeElements: 12,
      copyBack: 16,
      complete: 19,
    },
  },
  c: {
    code: `void countingSort(int arr[], int n) {
    int max = arr[0];
    for (int i = 1; i < n; i++)
        if (arr[i] > max) max = arr[i];
    int count[max + 1];
    memset(count, 0, sizeof(count));
    for (int i = 0; i < n; i++)
        count[arr[i]]++;
    for (int i = 1; i <= max; i++)
        count[i] += count[i - 1];
    int output[n];
    for (int i = n - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }
    for (int i = 0; i < n; i++)
        arr[i] = output[i];
}`,
    lineMap: {
      function: 1,
      setup: 4,
      countOccurrences: 7,
      prefixSum: 9,
      placeElements: 12,
      copyBack: 16,
      complete: 18,
    },
  },
  rust: {
    code: `fn counting_sort(arr: &mut [i32]) {
    let n = arr.len();
    let max = *arr.iter().max().unwrap() as usize;
    let mut count = vec![0; max + 1];
    for &x in arr.iter() {
        count[x as usize] += 1;
    }
    for i in 1..=max {
        count[i] += count[i - 1];
    }
    let mut output = vec![0; n];
    for i in (0..n).rev() {
        output[count[arr[i] as usize] - 1] = arr[i];
        count[arr[i] as usize] -= 1;
    }
    for i in 0..n {
        arr[i] = output[i];
    }
}`,
    lineMap: {
      function: 1,
      setup: 3,
      countOccurrences: 5,
      prefixSum: 8,
      placeElements: 12,
      copyBack: 16,
      complete: 19,
    },
  },
  go: {
    code: `func countingSort(arr []int) {
    n := len(arr)
    max := arr[0]
    for _, v := range arr {
        if v > max { max = v }
    }
    count := make([]int, max+1)
    for _, v := range arr {
        count[v]++
    }
    for i := 1; i <= max; i++ {
        count[i] += count[i-1]
    }
    output := make([]int, n)
    for i := n - 1; i >= 0; i-- {
        output[count[arr[i]]-1] = arr[i]
        count[arr[i]]--
    }
    for i := 0; i < n; i++ {
        arr[i] = output[i]
    }
}`,
    lineMap: {
      function: 1,
      setup: 7,
      countOccurrences: 9,
      prefixSum: 12,
      placeElements: 16,
      copyBack: 20,
      complete: 23,
    },
  },
}

export function getCountingSortSource(language = 'javascript') {
  const lang = String(language).toLowerCase()
  return countingSortSources[lang] ?? countingSortSources.javascript
}

export function resolveCountingSortLine(language, lineKey) {
  if (!lineKey) {
    return undefined
  }
  const source = getCountingSortSource(language)
  return (
    source.lineMap[lineKey] ?? countingSortSources.javascript.lineMap[lineKey]
  )
}

export function computeCountingSort(inputArray = []) {
  const arr = Array.isArray(inputArray) ? [...inputArray] : []
  const n = arr.length
  const events = []

  if (
    arr.some(
      (val) => typeof val !== 'number' || !Number.isInteger(val) || val < 0
    )
  ) {
    throw new RangeError('Counting Sort only supports non-negative integers')
  }

  if (n === 0) {
    events.push({
      kind: 'start',
      array: [],
      length: 0,
      max: 0,
    })
    events.push({
      kind: 'complete',
      array: [],
      sortedIndices: [],
      length: 0,
    })
    return {
      sorted: [],
      length: 0,
      max: 0,
      events,
    }
  }

  const max = Math.max(...arr)
  const count = new Array(max + 1).fill(0)

  events.push({
    kind: 'start',
    array: [...arr],
    length: n,
    max,
  })

  events.push({
    kind: 'setup',
    array: [...arr],
    length: n,
    max,
  })

  for (let i = 0; i < n; i++) {
    count[arr[i]]++
    events.push({
      kind: 'countOccurrences',
      array: [...arr],
      i,
      val: arr[i],
      countAtVal: count[arr[i]],
    })
  }

  for (let i = 1; i <= max; i++) {
    count[i] += count[i - 1]
    events.push({
      kind: 'prefixSum',
      array: [...arr],
      i,
      prefixSum: count[i],
    })
  }

  const output = new Array(n)
  for (let i = n - 1; i >= 0; i--) {
    const val = arr[i]
    const pos = count[val] - 1
    output[pos] = val
    count[val]--

    events.push({
      kind: 'placeElements',
      array: [...arr],
      i,
      val,
      pos,
      newCount: count[val],
    })
  }

  for (let i = 0; i < n; i++) {
    arr[i] = output[i]
    events.push({
      kind: 'copyBack',
      array: [...arr],
      i,
      val: arr[i],
    })
  }

  events.push({
    kind: 'complete',
    array: [...arr],
    sortedIndices: Array.from({ length: n }, (_, index) => index),
    length: n,
  })

  return {
    sorted: [...arr],
    length: n,
    max,
    events,
  }
}

export function buildCountingSortReplaySteps(computation) {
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
            message: 'Counting Sort starts.',
            variables: { n: ev.length, max: ev.max },
            duration: 700,
          })
        )
        break
      case 'setup':
        steps.push(
          createStep({
            lineKey: 'setup',
            type: 'setup',
            array: ev.array,
            message: `Initialized count array of size ${ev.max + 1}.`,
            variables: { n: ev.length, max: ev.max },
            duration: 500,
          })
        )
        break
      case 'countOccurrences':
        steps.push(
          createStep({
            lineKey: 'countOccurrences',
            type: 'active',
            array: ev.array,
            indices: [ev.i],
            message: `Value ${ev.val} found. Increment count[${ev.val}].`,
            variables: { i: ev.i, val: ev.val, countAtVal: ev.countAtVal },
            duration: 400,
          })
        )
        break
      case 'prefixSum':
        steps.push(
          createStep({
            lineKey: 'prefixSum',
            type: 'outer-loop',
            array: ev.array,
            message: `Compute prefix sum: count[${ev.i}] = ${ev.prefixSum}.`,
            variables: { i: ev.i, prefixSum: ev.prefixSum },
            duration: 300,
          })
        )
        break
      case 'placeElements':
        steps.push(
          createStep({
            lineKey: 'placeElements',
            type: 'insert',
            array: ev.array,
            indices: [ev.i],
            message: `Place ${ev.val} at output index ${ev.pos} (from count[${ev.val}]).`,
            variables: {
              i: ev.i,
              val: ev.val,
              pos: ev.pos,
              newCount: ev.newCount,
            },
            duration: 600,
          })
        )
        break
      case 'copyBack':
        steps.push(
          createStep({
            lineKey: 'copyBack',
            type: 'insert',
            array: ev.array,
            indices: [ev.i],
            message: `Copy ${ev.val} back to original array at index ${ev.i}.`,
            variables: { i: ev.i, val: ev.val },
            duration: 400,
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
            message: 'Counting Sort is complete.',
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

export function generateCountingSortSteps(inputArray) {
  return buildCountingSortReplaySteps(computeCountingSort(inputArray))
}
