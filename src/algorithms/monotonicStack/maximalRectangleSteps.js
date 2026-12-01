import { createStep } from '../../lib/utils'

export const maximalRectangleSources = {
  javascript: {
    code: `function maximalRectangle(matrix) {
  if (matrix.length === 0) return 0;
  let maxArea = 0;
  const cols = matrix[0].length;
  const heights = new Array(cols).fill(0);

  for (let row = 0; row < matrix.length; row++) {
    for (let col = 0; col < cols; col++) {
      heights[col] = matrix[row][col] === '1' ? heights[col] + 1 : 0;
    }

    const stack = [];
    for (let i = 0; i <= cols; i++) {
      while (stack.length > 0 && (i === cols || heights[i] < heights[stack[stack.length - 1]])) {
        const h = heights[stack.pop()];
        const w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
        maxArea = Math.max(maxArea, h * w);
      }
      if (i < cols) stack.push(i);
    }
  }
  return maxArea;
}`,
    lineMap: {
      setup: 2,
      rowLoop: 6,
      updateHeights: 8,
      stackSetup: 11,
      stackLoop: 12,
      whileLoop: 13,
      popAndCalc: 14,
      updateMax: 16,
      push: 18,
      complete: 21,
    },
  },
  python: {
    code: `def maximalRectangle(matrix):
    if not matrix: return 0
    maxArea = 0
    cols = len(matrix[0])
    heights = [0] * cols

    for row in range(len(matrix)):
        for col in range(cols):
            heights[col] = heights[col] + 1 if matrix[row][col] == '1' else 0

        stack = []
        for i in range(cols + 1):
            while stack and (i == cols or heights[i] < heights[stack[-1]]):
                h = heights[stack.pop()]
                w = i if not stack else i - stack[-1] - 1
                maxArea = max(maxArea, h * w)
            if i < cols: stack.append(i)
            
    return maxArea`,
    lineMap: {
      setup: 2,
      rowLoop: 7,
      updateHeights: 9,
      stackSetup: 11,
      stackLoop: 12,
      whileLoop: 13,
      popAndCalc: 14,
      updateMax: 16,
      push: 17,
      complete: 19,
    },
  },
  java: {
    code: `public int maximalRectangle(char[][] matrix) {
    if (matrix.length == 0) return 0;
    int maxArea = 0;
    int cols = matrix[0].length;
    int[] heights = new int[cols];

    for (int row = 0; row < matrix.length; row++) {
        for (int col = 0; col < cols; col++) {
            heights[col] = matrix[row][col] == '1' ? heights[col] + 1 : 0;
        }

        Stack<Integer> stack = new Stack<>();
        for (int i = 0; i <= cols; i++) {
            while (!stack.isEmpty() && (i == cols || heights[i] < heights[stack.peek()])) {
                int h = heights[stack.pop()];
                int w = stack.isEmpty() ? i : i - stack.peek() - 1;
                maxArea = Math.max(maxArea, h * w);
            }
            if (i < cols) stack.push(i);
        }
    }
    return maxArea;
}`,
    lineMap: {
      setup: 2,
      rowLoop: 7,
      updateHeights: 9,
      stackSetup: 12,
      stackLoop: 13,
      whileLoop: 14,
      popAndCalc: 15,
      updateMax: 17,
      push: 19,
      complete: 22,
    },
  },
  cpp: {
    code: `int maximalRectangle(vector<vector<char>>& matrix) {
    if (matrix.empty()) return 0;
    int maxArea = 0;
    int cols = matrix[0].size();
    vector<int> heights(cols, 0);

    for (int row = 0; row < matrix.size(); row++) {
        for (int col = 0; col < cols; col++) {
            heights[col] = matrix[row][col] == '1' ? heights[col] + 1 : 0;
        }

        stack<int> st;
        for (int i = 0; i <= cols; i++) {
            while (!st.empty() && (i == cols || heights[i] < heights[st.top()])) {
                int h = heights[st.top()]; 
                st.pop();
                int w = st.empty() ? i : i - st.top() - 1;
                maxArea = max(maxArea, h * w);
            }
            if (i < cols) st.push(i);
        }
    }
    return maxArea;
}`,
    lineMap: {
      setup: 2,
      rowLoop: 7,
      updateHeights: 9,
      stackSetup: 12,
      stackLoop: 13,
      whileLoop: 14,
      popAndCalc: 15,
      updateMax: 18,
      push: 20,
      complete: 23,
    },
  },
  c: {
    code: `int maximalRectangle(char** matrix, int matrixSize, int* matrixColSize) {
    if (matrixSize == 0) return 0;
    int maxArea = 0;
    int cols = matrixColSize[0];
    int* heights = (int*)calloc(cols, sizeof(int));

    for (int row = 0; row < matrixSize; row++) {
        for (int col = 0; col < cols; col++) {
            heights[col] = matrix[row][col] == '1' ? heights[col] + 1 : 0;
        }

        int* stack = (int*)malloc((cols + 1) * sizeof(int));
        int top = -1;
        for (int i = 0; i <= cols; i++) {
            while (top >= 0 && (i == cols || heights[i] < heights[stack[top]])) {
                int h = heights[stack[top--]];
                int w = (top == -1) ? i : i - stack[top] - 1;
                if (h * w > maxArea) maxArea = h * w;
            }
            if (i < cols) stack[++top] = i;
        }
        free(stack);
    }
    free(heights);
    return maxArea;
}`,
    lineMap: {
      setup: 2,
      rowLoop: 7,
      updateHeights: 9,
      stackSetup: 12,
      stackLoop: 14,
      whileLoop: 15,
      popAndCalc: 16,
      updateMax: 18,
      push: 20,
      complete: 25,
    },
  },
  go: {
    code: `func maximalRectangle(matrix [][]byte) int {
    if len(matrix) == 0 { return 0 }
    maxArea := 0
    cols := len(matrix[0])
    heights := make([]int, cols)

    for row := 0; row < len(matrix); row++ {
        for col := 0; col < cols; col++ {
            if matrix[row][col] == '1' { heights[col]++ } else { heights[col] = 0 }
        }

        stack := []int{}
        for i := 0; i <= cols; i++ {
            for len(stack) > 0 && (i == cols || heights[i] < heights[stack[len(stack)-1]]) {
                topIdx := stack[len(stack)-1]
                stack = stack[:len(stack)-1]
                h := heights[topIdx]
                
                w := i
                if len(stack) > 0 { w = i - stack[len(stack)-1] - 1 }
                
                if h * w > maxArea { maxArea = h * w }
            }
            if i < cols { stack = append(stack, i) }
        }
    }
    return maxArea
}`,
    lineMap: {
      setup: 2,
      rowLoop: 7,
      updateHeights: 9,
      stackSetup: 12,
      stackLoop: 13,
      whileLoop: 14,
      popAndCalc: 15,
      updateMax: 20,
      push: 22,
      complete: 26,
    },
  },
  rust: {
    code: `pub fn maximal_rectangle(matrix: Vec<Vec<char>>) -> i32 {
    if matrix.is_empty() { return 0; }
    let mut max_area = 0;
    let cols = matrix[0].len();
    let mut heights = vec![0; cols];

    for row in 0..matrix.len() {
        for col in 0..cols {
            heights[col] = if matrix[row][col] == '1' { heights[col] + 1 } else { 0 };
        }

        let mut stack: Vec<usize> = Vec::new();
        for i in 0..=cols {
            while !stack.is_empty() && (i == cols || heights[i] < heights[*stack.last().unwrap()]) {
                let h = heights[stack.pop().unwrap()];
                let w = if stack.is_empty() { i } else { i - stack.last().unwrap() - 1 };
                max_area = max_area.max(h * w as i32);
            }
            if i < cols { stack.push(i); }
        }
    }
    max_area
}`,
    lineMap: {
      setup: 2,
      rowLoop: 7,
      updateHeights: 9,
      stackSetup: 12,
      stackLoop: 13,
      whileLoop: 14,
      popAndCalc: 15,
      updateMax: 17,
      push: 19,
      complete: 23,
    },
  },
}

export function getMaximalRectangleSource(language = 'javascript') {
  const lang = language.toLowerCase()
  return maximalRectangleSources[lang] ?? maximalRectangleSources.javascript
}

export function resolveMaximalRectangleLine(language, lineKey) {
  if (!lineKey) return undefined
  const source = getMaximalRectangleSource(language)
  return (
    source.lineMap[lineKey] ??
    maximalRectangleSources.javascript.lineMap[lineKey]
  )
}

export function createStack(initialItems = []) {
  const items = Array.isArray(initialItems) ? [...initialItems] : []

  return {
    push(value) {
      items.push(value)
      return items.length
    },
    pop() {
      if (items.length === 0) return undefined
      return items.pop()
    },
    peek() {
      if (items.length === 0) return undefined
      return items[items.length - 1]
    },
    drain() {
      const drained = []
      while (items.length > 0) {
        drained.push(items.pop())
      }
      return drained
    },
    isEmpty() {
      return items.length === 0
    },
    size() {
      return items.length
    },
    toArray() {
      return [...items]
    },
    clear() {
      items.length = 0
    },
  }
}

export function executeStackOperations(operations = [], initialItems = []) {
  const stack = createStack(initialItems)
  const popped = []

  for (const operation of operations) {
    if (!operation) continue
    switch (operation.type) {
      case 'push':
        stack.push(operation.value)
        break
      case 'pop':
        if (!stack.isEmpty()) {
          popped.push(stack.pop())
        }
        break
      case 'drain':
        popped.push(...stack.drain())
        break
      case 'clear':
        stack.clear()
        break
      default:
        break
    }
  }

  return {
    popped,
    remaining: stack.toArray(),
    isEmpty: stack.isEmpty(),
    size: stack.size(),
  }
}

export function computeMaximalRectangle(matrixInput) {
  if (!Array.isArray(matrixInput) || matrixInput.length === 0) {
    return {
      maxArea: 0,
      rows: 0,
      cols: 0,
      matrix: [],
      heights: [],
      events: [],
    }
  }

  const matrix = matrixInput.map((row) => row.map((val) => String(val)))
  const rows = matrix.length
  const cols = matrix[0]?.length ?? 0

  if (cols === 0) {
    return {
      maxArea: 0,
      rows,
      cols: 0,
      matrix,
      heights: [],
      events: [],
    }
  }

  const heights = new Array(cols).fill(0)
  const events = []
  let maxArea = 0

  events.push({
    kind: 'start',
    row: -1,
    heights: [...heights],
    stack: [],
    rows,
    cols,
    maxArea,
  })

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      heights[col] = matrix[row][col] === '1' ? heights[col] + 1 : 0
    }

    events.push({
      kind: 'updateHeights',
      row,
      heights: [...heights],
      stack: [],
      maxArea,
    })

    const stack = createStack()

    for (let i = 0; i <= cols; i++) {
      const currentHeight = i === cols ? 0 : heights[i]

      events.push({
        kind: 'stackLoop',
        row,
        col: i,
        currentHeight,
        heights: [...heights],
        stack: stack.toArray(),
        maxArea,
      })

      while (
        !stack.isEmpty() &&
        (i === cols || currentHeight < heights[stack.peek()])
      ) {
        const peekIndex = stack.peek()
        events.push({
          kind: 'compare',
          row,
          col: i,
          currentHeight,
          peekIndex,
          peekHeight: heights[peekIndex],
          heights: [...heights],
          stack: stack.toArray(),
          maxArea,
        })

        const topIndex = stack.pop()
        const h = heights[topIndex]
        const w = stack.isEmpty() ? i : i - stack.peek() - 1
        const area = h * w

        events.push({
          kind: 'popAndCalc',
          row,
          col: i,
          topIndex,
          h,
          w,
          area,
          heights: [...heights],
          stack: stack.toArray(),
          maxArea,
        })

        if (area > maxArea) {
          maxArea = area
          events.push({
            kind: 'updateMax',
            row,
            heights: [...heights],
            stack: stack.toArray(),
            maxArea,
          })
        }
      }

      if (i < cols) {
        stack.push(i)
        events.push({
          kind: 'push',
          row,
          col: i,
          heights: [...heights],
          stack: stack.toArray(),
          maxArea,
        })
      }
    }
  }

  events.push({
    kind: 'complete',
    row: -1,
    heights: [...heights],
    stack: [],
    maxArea,
  })

  return {
    maxArea,
    rows,
    cols,
    matrix,
    heights: [...heights],
    events,
  }
}

export function buildMaximalRectangleReplaySteps(computation) {
  if (
    !computation ||
    !Array.isArray(computation.events) ||
    computation.events.length === 0
  ) {
    return []
  }

  const { matrix, cols, events } = computation
  const steps = []

  for (const ev of events) {
    switch (ev.kind) {
      case 'start':
        steps.push(
          createStep({
            lineKey: 'setup',
            type: 'start',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            message:
              'Starting Maximal Rectangle. Initializing empty heights array.',
            variables: { rows: ev.rows, cols: ev.cols, maxArea: ev.maxArea },
            duration: 800,
          })
        )
        break
      case 'updateHeights':
        steps.push(
          createStep({
            lineKey: 'updateHeights',
            type: 'active',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            message: `Row ${ev.row}: Updated heights array. Cells with '0' reset height to 0.`,
            variables: { row: ev.row, maxArea: ev.maxArea },
            duration: 1000,
          })
        )
        break
      case 'stackLoop':
        steps.push(
          createStep({
            lineKey: 'stackLoop',
            type: 'outer-loop',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            indices: ev.col < cols ? [ev.col] : [],
            message:
              ev.col === cols
                ? `Row ${ev.row} ended. Flushing remaining stack.`
                : `Row ${ev.row}: Process column ${ev.col} (height: ${ev.currentHeight}).`,
            variables: { row: ev.row, col: ev.col, maxArea: ev.maxArea },
            duration: 600,
          })
        )
        break
      case 'compare':
        steps.push(
          createStep({
            lineKey: 'whileLoop',
            type: 'compare',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            indices: [ev.col, ev.peekIndex],
            message: `Height ${ev.currentHeight} < stack top ${ev.peekHeight}. Monotonic property broken.`,
            variables: { row: ev.row, col: ev.col, maxArea: ev.maxArea },
            duration: 700,
          })
        )
        break
      case 'popAndCalc':
        steps.push(
          createStep({
            lineKey: 'popAndCalc',
            type: 'calculate',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            indices: [ev.topIndex],
            message: `Pop col ${ev.topIndex}. Height = ${ev.h}, Width = ${ev.w}, Area = ${ev.area}.`,
            variables: {
              row: ev.row,
              h: ev.h,
              w: ev.w,
              area: ev.area,
              maxArea: ev.maxArea,
            },
            duration: 850,
          })
        )
        break
      case 'updateMax':
        steps.push(
          createStep({
            lineKey: 'updateMax',
            type: 'update',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            message: `New Max Area found: ${ev.maxArea}!`,
            variables: { row: ev.row, maxArea: ev.maxArea },
            duration: 800,
          })
        )
        break
      case 'push':
        steps.push(
          createStep({
            lineKey: 'push',
            type: 'push',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            indices: [ev.col],
            message: `Push col ${ev.col} to stack.`,
            variables: { row: ev.row, maxArea: ev.maxArea },
            duration: 650,
          })
        )
        break
      case 'complete':
        steps.push(
          createStep({
            lineKey: 'complete',
            type: 'complete',
            matrix,
            currentRow: ev.row,
            array: ev.heights,
            stack: ev.stack,
            message: `Finished! Maximal Rectangle Area is ${ev.maxArea}.`,
            variables: { maxArea: ev.maxArea },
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

export function generateMaximalRectangleSteps(matrixInput) {
  return buildMaximalRectangleReplaySteps(computeMaximalRectangle(matrixInput))
}
