// Step 5: Matrices & Backtracking
window.LESSONS.push({
  id: 'set-matrix-zeroes',
  step: 5,
  title: 'Set Matrix Zeroes: use the first row and column as your notepad',
  summary: 'Every 0 must wipe its whole row and column, in place. Writing markers into row 0 and column 0 does it with O(1) extra memory.',
  height: 440,
  groups: [{ id: 'grid', label: 'matrix', x: 300, y: 70, w: 360, h: 280 }],
  nodes: [
    { id: 'c00', label: '5', tag: '0,0', kind: 'cell', x: 360, y: 130, w: 60 },
    { id: 'c01', label: '2', tag: '0,1', kind: 'cell', x: 440, y: 130, w: 60, hide: 2 },
    { id: 'm01', label: '0', tag: '0,1', kind: 'cell', x: 440, y: 130, w: 60, appear: 2 },
    { id: 'c02', label: '7', tag: '0,2', kind: 'cell', x: 520, y: 130, w: 60 },
    { id: 'c03', label: '4', tag: '0,3', kind: 'cell', x: 600, y: 130, w: 60, hide: 3 },
    { id: 'm03', label: '0', tag: '0,3', kind: 'cell', x: 600, y: 130, w: 60, appear: 3 },
    { id: 'c10', label: '3', tag: '1,0', kind: 'cell', x: 360, y: 210, w: 60, hide: 2 },
    { id: 'm10', label: '0', tag: '1,0', kind: 'cell', x: 360, y: 210, w: 60, appear: 2 },
    { id: 'c11', label: '0', tag: '1,1', kind: 'cell', x: 440, y: 210, w: 60 },
    { id: 'c12', label: '8', tag: '1,2', kind: 'cell', x: 520, y: 210, w: 60, hide: 4 },
    { id: 'z12', label: '0', tag: '1,2', kind: 'cell', x: 520, y: 210, w: 60, appear: 4 },
    { id: 'c13', label: '6', tag: '1,3', kind: 'cell', x: 600, y: 210, w: 60, hide: 4 },
    { id: 'z13', label: '0', tag: '1,3', kind: 'cell', x: 600, y: 210, w: 60, appear: 4 },
    { id: 'c20', label: '9', tag: '2,0', kind: 'cell', x: 360, y: 290, w: 60, hide: 3 },
    { id: 'm20', label: '0', tag: '2,0', kind: 'cell', x: 360, y: 290, w: 60, appear: 3 },
    { id: 'c21', label: '1', tag: '2,1', kind: 'cell', x: 440, y: 290, w: 60, hide: 4 },
    { id: 'z21', label: '0', tag: '2,1', kind: 'cell', x: 440, y: 290, w: 60, appear: 4 },
    { id: 'c22', label: '2', tag: '2,2', kind: 'cell', x: 520, y: 290, w: 60, hide: 4 },
    { id: 'z22', label: '0', tag: '2,2', kind: 'cell', x: 520, y: 290, w: 60, appear: 4 },
    { id: 'c23', label: '0', tag: '2,3', kind: 'cell', x: 600, y: 290, w: 60 },
    { id: 'naive', label: 'Copy first?', sub: 'a second 3 × 4 grid just to remember the zeros', kind: 'note', x: 820, y: 210, w: 210, hide: 1 },
    { id: 'flags', label: 'flags', sub: 'row0 ?, col0 ?', kind: 'data', icon: 'tag', x: 155, y: 210, w: 230, appear: 1 },
    { id: 'rule', label: 'Marker rule', sub: '0 at (i, j) → write 0 at (i, 0) and (0, j)', kind: 'note', x: 820, y: 130, w: 210, appear: 2 },
  ],
  steps: [
    { title: 'The question: spread every 0 to its row and column',
      text: ['The grid has zeros at <code>(1,1)</code> and <code>(2,3)</code>. Rows 1 and 2 and columns 1 and 3 must all become 0, <b>in place</b>.',
        'Zeroing as you scan is a trap: new zeros look like old ones and wipe the whole grid. A copy fixes that but costs m × n extra cells.'],
      focus: ['grid', 'naive'], states: { c11: 'pulse', c23: 'pulse' },
      metrics: [{ label: 'Copy', value: 'O(m·n) space', tone: 'bad' }, { label: 'Goal', value: 'O(1) space', tone: 'good' }] },
    { title: 'First, save two flags',
      text: ['Row 0 and column 0 are about to become your <b>marker</b> storage, which overwrites them. So first record whether they already hold a 0.',
        'Here neither does: <code>row0 = false</code>, <code>col0 = false</code>.'],
      focus: ['flags', 'c00', 'c01', 'c02', 'c03', 'c10', 'c20'],
      states: { c00: 'pulse', c01: 'pulse', c02: 'pulse', c03: 'pulse', c10: 'pulse', c20: 'pulse' },
      subs: { flags: 'row0 false, col0 false' }, code: 'flags' },
    { title: 'Mark: the 0 at (1,1)',
      text: ['Scan the inner cells. <code>(1,1)</code> is 0, so write 0 at the head of its row, <code>(1,0)</code>, and at the head of its column, <code>(0,1)</code>.',
        'Those cells were going to become 0 anyway, so nothing is lost.'],
      focus: ['c11', 'm10', 'm01', 'rule'], states: { c11: 'bad', m10: 'warn', m01: 'warn' },
      callout: { node: 'm01', text: '(1,1) is 0 → mark (1,0) and (0,1)' }, code: 'mark' },
    { title: 'Mark: the 0 at (2,3)',
      text: ['Same move for <code>(2,3)</code>: write 0 at <code>(2,0)</code> and <code>(0,3)</code>.',
        'Now column 0 says "rows 1 and 2" and row 0 says "columns 1 and 3". The <b>first row and column</b> are a free list of what to wipe.'],
      focus: ['c23', 'm20', 'm03', 'm10', 'm01'], states: { c23: 'bad', m20: 'warn', m03: 'warn', m10: 'warn', m01: 'warn' },
      code: 'mark' },
    { title: 'Fill the inner cells from the markers',
      text: ['Second pass over the inner cells: zero <code>(i,j)</code> if <code>matrix[i][0]</code> or <code>matrix[0][j]</code> is 0.',
        'Row 1 and row 2 become all zeros. Row 0 is left for last, because it still holds the <b>markers</b> this pass reads.'],
      focus: ['z12', 'z13', 'z21', 'z22', 'm10', 'm20', 'm01', 'm03'],
      states: { z12: 'bad', z13: 'bad', z21: 'bad', z22: 'bad', m10: 'warn', m20: 'warn', m01: 'warn', m03: 'warn' },
      code: 'fill' },
    { title: 'Finally, the flags',
      text: ['Only now handle row 0 and column 0 themselves: zero them if <code>row0</code> or <code>col0</code> was true. Both are false here, so <code>5</code> and <code>7</code> survive.',
        'Two passes over m × n cells, two booleans of memory.'],
      focus: ['flags', 'c00', 'c02'], states: { c00: 'good', c02: 'good', flags: 'good' },
      metrics: [{ label: 'Time', value: 'O(m·n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'edge', takeaway: 'Need per-row and per-column notes in place? Store them in the first row and column, and save their own state first.' },
  ],
  code: {
    py: `
class Solution:
    def setZeroes(self, matrix: List[List[int]]) -> None:
        m, n = len(matrix), len(matrix[0])
        row0 = any(v == 0 for v in matrix[0])                #@flags
        col0 = any(row[0] == 0 for row in matrix)            #@flags
        for i in range(1, m):                                #@mark
            for j in range(1, n):                            #@mark
                if matrix[i][j] == 0:                        #@mark
                    matrix[i][0] = matrix[0][j] = 0          #@mark
        for i in range(1, m):                                #@fill
            for j in range(1, n):                            #@fill
                if matrix[i][0] == 0 or matrix[0][j] == 0:   #@fill
                    matrix[i][j] = 0                         #@fill
        if row0:                                             #@edge
            for j in range(n):                               #@edge
                matrix[0][j] = 0                             #@edge
        if col0:                                             #@edge
            for i in range(m):                               #@edge
                matrix[i][0] = 0                             #@edge
`,
    ts: `
function setZeroes(matrix: number[][]): void {
  const m = matrix.length, n = matrix[0].length;
  const row0 = matrix[0].some(v => v === 0);               //@flags
  const col0 = matrix.some(row => row[0] === 0);           //@flags
  for (let i = 1; i < m; i++)                              //@mark
    for (let j = 1; j < n; j++)                            //@mark
      if (matrix[i][j] === 0)                              //@mark
        matrix[i][0] = matrix[0][j] = 0;                   //@mark
  for (let i = 1; i < m; i++)                              //@fill
    for (let j = 1; j < n; j++)                            //@fill
      if (matrix[i][0] === 0 || matrix[0][j] === 0)        //@fill
        matrix[i][j] = 0;                                  //@fill
  if (row0) matrix[0].fill(0);                             //@edge
  if (col0) for (const row of matrix) row[0] = 0;          //@edge
}
`,
    js: `
var setZeroes = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const row0 = matrix[0].some(v => v === 0);               //@flags
  const col0 = matrix.some(row => row[0] === 0);           //@flags
  for (let i = 1; i < m; i++)                              //@mark
    for (let j = 1; j < n; j++)                            //@mark
      if (matrix[i][j] === 0)                              //@mark
        matrix[i][0] = matrix[0][j] = 0;                   //@mark
  for (let i = 1; i < m; i++)                              //@fill
    for (let j = 1; j < n; j++)                            //@fill
      if (matrix[i][0] === 0 || matrix[0][j] === 0)        //@fill
        matrix[i][j] = 0;                                  //@fill
  if (row0) matrix[0].fill(0);                             //@edge
  if (col0) for (const row of matrix) row[0] = 0;          //@edge
};
`,
    java: `
class Solution {
    public void setZeroes(int[][] matrix) {
        int m = matrix.length, n = matrix[0].length;
        boolean row0 = false, col0 = false;
        for (int j = 0; j < n; j++) if (matrix[0][j] == 0) row0 = true;   //@flags
        for (int i = 0; i < m; i++) if (matrix[i][0] == 0) col0 = true;   //@flags
        for (int i = 1; i < m; i++)                                       //@mark
            for (int j = 1; j < n; j++)                                   //@mark
                if (matrix[i][j] == 0)                                    //@mark
                    matrix[i][0] = matrix[0][j] = 0;                      //@mark
        for (int i = 1; i < m; i++)                                       //@fill
            for (int j = 1; j < n; j++)                                   //@fill
                if (matrix[i][0] == 0 || matrix[0][j] == 0)               //@fill
                    matrix[i][j] = 0;                                     //@fill
        if (row0) Arrays.fill(matrix[0], 0);                              //@edge
        if (col0) for (int i = 0; i < m; i++) matrix[i][0] = 0;           //@edge
    }
}
`,
  },
  quiz: [
    { q: 'In a 3 × 3 grid the only 0 is at (2,1). After the marking pass, which cells hold markers?',
      options: ['(2,0) and (0,1)', '(0,2) and (1,0)', '(2,2) and (1,1)', 'Every cell of row 2'],
      answer: 0, why: 'A 0 at (i, j) writes 0 at the head of its row, (i, 0), and the head of its column, (0, j).' },
    { q: 'The grid already has a 0 at (0,2), in the first row. Why do you need the row0 flag?',
      options: ['To know whether to skip column 2', 'Because after marking, row 0 mixes real zeros with markers, so you can no longer tell if row 0 itself must be wiped', 'To speed up the second pass', 'You do not; the markers are enough'],
      answer: 1, why: 'Row 0 is reused as storage. Save its own "has a zero" fact first, then apply it at the very end.' },
  ],
  readMore: [{ title: 'Set Matrix Zeroes', url: 'https://leetcode.com/problems/set-matrix-zeroes/' }],
});

window.LESSONS.push({
  id: 'spiral-matrix',
  step: 5,
  title: 'Spiral Matrix: four walls that close in',
  summary: 'Read a grid in spiral order by keeping four boundaries, walking one edge at a time and pulling that wall inward.',
  height: 500,
  groups: [{ id: 'grid', label: 'matrix', x: 290, y: 60, w: 380, h: 290 }],
  nodes: [
    { id: 'r00', label: '1', tag: '0,0', kind: 'cell', x: 345, y: 125, w: 60 },
    { id: 'r01', label: '2', tag: '0,1', kind: 'cell', x: 435, y: 125, w: 60 },
    { id: 'r02', label: '3', tag: '0,2', kind: 'cell', x: 525, y: 125, w: 60 },
    { id: 'r03', label: '4', tag: '0,3', kind: 'cell', x: 615, y: 125, w: 60 },
    { id: 'r10', label: '5', tag: '1,0', kind: 'cell', x: 345, y: 210, w: 60 },
    { id: 'r11', label: '6', tag: '1,1', kind: 'cell', x: 435, y: 210, w: 60 },
    { id: 'r12', label: '7', tag: '1,2', kind: 'cell', x: 525, y: 210, w: 60 },
    { id: 'r13', label: '8', tag: '1,3', kind: 'cell', x: 615, y: 210, w: 60 },
    { id: 'r20', label: '9', tag: '2,0', kind: 'cell', x: 345, y: 295, w: 60 },
    { id: 'r21', label: '10', tag: '2,1', kind: 'cell', x: 435, y: 295, w: 60 },
    { id: 'r22', label: '11', tag: '2,2', kind: 'cell', x: 525, y: 295, w: 60 },
    { id: 'r23', label: '12', tag: '2,3', kind: 'cell', x: 615, y: 295, w: 60 },
    { id: 'rows', label: 'rows', sub: 'top 0, bottom 2', kind: 'data', icon: 'steps', x: 145, y: 160, w: 200, appear: 1 },
    { id: 'cols', label: 'columns', sub: 'left 0, right 3', kind: 'data', icon: 'steps', x: 145, y: 280, w: 200, appear: 1 },
    { id: 'res', label: 'res', sub: '[ ]', kind: 'data', icon: 'list', x: 480, y: 430, w: 420, appear: 1 },
    { id: 'naive', label: 'Visited grid?', sub: 'm × n extra booleans plus turn-when-blocked logic', kind: 'note', x: 830, y: 210, w: 200, hide: 1 },
  ],
  steps: [
    { title: 'The question: read the grid in a spiral',
      text: ['Return <code>[[1,2,3,4],[5,6,7,8],[9,10,11,12]]</code> clockwise from the outside in: <code>1 2 3 4 8 12 11 10 9 5 6 7</code>.',
        'You could walk and turn whenever you hit a visited cell, but that needs a <b>visited grid</b> of m × n extra booleans.'],
      focus: ['grid', 'naive'],
      metrics: [{ label: 'Visited grid', value: 'O(m·n) space', tone: 'bad' }, { label: 'Goal', value: 'O(1) extra', tone: 'good' }] },
    { title: 'Top row, then lower the top wall',
      text: ['Keep four <b>boundaries</b>: <code>top</code>, <code>bottom</code>, <code>left</code>, <code>right</code>. Everything outside them is already read.',
        'Walk the top row left to right: <code>1 2 3 4</code>. That row is done, so <code>top</code> moves from 0 to 1.'],
      focus: ['rows', 'cols', 'res', 'r00', 'r01', 'r02', 'r03'],
      states: { r00: 'pulse', r01: 'pulse', r02: 'pulse', r03: 'pulse', rows: 'warn' },
      subs: { rows: 'top 1, bottom 2', res: '[1, 2, 3, 4]' }, code: ['bounds', 'loop', 'top'] },
    { title: 'Right column, then pull the right wall in',
      text: ['Go down the right column from the new <code>top</code>: <code>8 12</code>. Then <code>right</code> moves from 3 to 2.',
        'Starting at row 1, not row 0, is what stops <code>4</code> from being read twice.'],
      focus: ['cols', 'res', 'r13', 'r23'],
      states: { r13: 'pulse', r23: 'pulse', r00: 'good', r01: 'good', r02: 'good', r03: 'good', cols: 'warn' },
      subs: { cols: 'left 0, right 2', res: '[1, 2, 3, 4, 8, 12]' }, code: 'right' },
    { title: 'Bottom row, right to left',
      text: ['If <code>top ≤ bottom</code> a bottom row is still unread: walk it backwards, <code>11 10 9</code>, then raise <code>bottom</code> to 1.',
        'That <b>guard</b> matters for a single remaining row: without it you would read it twice.'],
      focus: ['rows', 'res', 'r22', 'r21', 'r20'],
      states: { r22: 'pulse', r21: 'pulse', r20: 'pulse', r00: 'good', r01: 'good', r02: 'good', r03: 'good', r13: 'good', r23: 'good', rows: 'warn' },
      subs: { rows: 'top 1, bottom 1', res: '[1, 2, 3, 4, 8, 12, 11, 10, 9]' }, code: 'bottom' },
    { title: 'Left column, bottom to top',
      text: ['If <code>left ≤ right</code>, climb the left column from <code>bottom</code> up to <code>top</code>: just <code>5</code>. Then <code>left</code> moves to 1.',
        'One full lap done; the walls now frame only the <b>inner</b> cells 6 and 7.'],
      focus: ['cols', 'res', 'r10', 'r11', 'r12'],
      states: { r10: 'pulse', r00: 'good', r01: 'good', r02: 'good', r03: 'good', r13: 'good', r23: 'good', r22: 'good', r21: 'good', r20: 'good', cols: 'warn' },
      subs: { cols: 'left 1, right 2', res: '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5]' }, code: 'left' },
    { title: 'Next lap, until the walls cross',
      text: ['The loop repeats on the inner frame: top row <code>6 7</code>, and <code>top</code> becomes 2. Now <code>top &gt; bottom</code>, so the guards skip the rest and the loop ends.',
        'Each cell is read exactly once.'],
      focus: ['grid', 'res', 'rows'],
      states: { r11: 'pulse', r12: 'pulse', res: 'good', r00: 'good', r01: 'good', r02: 'good', r03: 'good', r13: 'good', r23: 'good', r22: 'good', r21: 'good', r20: 'good', r10: 'good' },
      subs: { rows: 'top 2, bottom 1', res: '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]' },
      metrics: [{ label: 'Time', value: 'O(m·n)', tone: 'good' }, { label: 'Space', value: 'O(1) extra', tone: 'good' }],
      code: ['loop', 'ret'], takeaway: 'Layer-by-layer grid walks: keep four boundaries, walk one side, move that wall, guard the last two sides.' },
  ],
  code: {
    py: `
class Solution:
    def spiralOrder(self, matrix: List[List[int]]) -> List[int]:
        res = []
        top, bottom = 0, len(matrix) - 1                  #@bounds
        left, right = 0, len(matrix[0]) - 1               #@bounds
        while top <= bottom and left <= right:            #@loop
            for j in range(left, right + 1):              #@top
                res.append(matrix[top][j])                #@top
            top += 1                                      #@top
            for i in range(top, bottom + 1):              #@right
                res.append(matrix[i][right])              #@right
            right -= 1                                    #@right
            if top <= bottom:                             #@bottom
                for j in range(right, left - 1, -1):      #@bottom
                    res.append(matrix[bottom][j])         #@bottom
                bottom -= 1                               #@bottom
            if left <= right:                             #@left
                for i in range(bottom, top - 1, -1):      #@left
                    res.append(matrix[i][left])           #@left
                left += 1                                 #@left
        return res                                        #@ret
`,
    ts: `
function spiralOrder(matrix: number[][]): number[] {
  const res: number[] = [];
  let top = 0, bottom = matrix.length - 1;                            //@bounds
  let left = 0, right = matrix[0].length - 1;                         //@bounds
  while (top <= bottom && left <= right) {                            //@loop
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);     //@top
    top++;                                                            //@top
    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);   //@right
    right--;                                                          //@right
    if (top <= bottom) {                                              //@bottom
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]); //@bottom
      bottom--;                                                       //@bottom
    }
    if (left <= right) {                                              //@left
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);  //@left
      left++;                                                         //@left
    }
  }
  return res;                                                         //@ret
}
`,
    js: `
var spiralOrder = function (matrix) {
  const res = [];
  let top = 0, bottom = matrix.length - 1;                            //@bounds
  let left = 0, right = matrix[0].length - 1;                         //@bounds
  while (top <= bottom && left <= right) {                            //@loop
    for (let j = left; j <= right; j++) res.push(matrix[top][j]);     //@top
    top++;                                                            //@top
    for (let i = top; i <= bottom; i++) res.push(matrix[i][right]);   //@right
    right--;                                                          //@right
    if (top <= bottom) {                                              //@bottom
      for (let j = right; j >= left; j--) res.push(matrix[bottom][j]); //@bottom
      bottom--;                                                       //@bottom
    }
    if (left <= right) {                                              //@left
      for (let i = bottom; i >= top; i--) res.push(matrix[i][left]);  //@left
      left++;                                                         //@left
    }
  }
  return res;                                                         //@ret
};
`,
    java: `
class Solution {
    public List<Integer> spiralOrder(int[][] matrix) {
        List<Integer> res = new ArrayList<>();
        int top = 0, bottom = matrix.length - 1;                          //@bounds
        int left = 0, right = matrix[0].length - 1;                       //@bounds
        while (top <= bottom && left <= right) {                          //@loop
            for (int j = left; j <= right; j++) res.add(matrix[top][j]);  //@top
            top++;                                                        //@top
            for (int i = top; i <= bottom; i++) res.add(matrix[i][right]); //@right
            right--;                                                      //@right
            if (top <= bottom) {                                          //@bottom
                for (int j = right; j >= left; j--) res.add(matrix[bottom][j]); //@bottom
                bottom--;                                                 //@bottom
            }
            if (left <= right) {                                          //@left
                for (int i = bottom; i >= top; i--) res.add(matrix[i][left]); //@left
                left++;                                                   //@left
            }
        }
        return res;                                                       //@ret
    }
}
`,
  },
  quiz: [
    { q: 'A 1 × 3 grid [[7, 8, 9]]. After the top row is read, top = 1 and bottom = 0. What stops 9 8 7 from being added again?',
      options: ['The while condition, checked only at the next lap', 'The top ≤ bottom guard before the bottom row', 'Lowering right to 1', 'Nothing; the answer is 7 8 9 9 8 7'],
      answer: 1, why: 'The bottom row is the same row as the top one here. The guard checks that some row is still unread before walking it.' },
    { q: 'Spiral order of [[1, 2], [3, 4]]?',
      options: ['1 2 3 4', '1 3 4 2', '1 2 4 3', '4 3 2 1'],
      answer: 2, why: 'Top row left to right (1 2), right column down (4), bottom row right to left (3).' },
  ],
  readMore: [{ title: 'Spiral Matrix', url: 'https://leetcode.com/problems/spiral-matrix/' }],
});
