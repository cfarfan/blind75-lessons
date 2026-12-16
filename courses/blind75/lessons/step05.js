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
      metrics: [{ label: 'Copy', value: 'O(m × n) space', tone: 'bad' }, { label: 'Goal', value: 'O(1) space', tone: 'good' }] },
    { title: 'First, save two flags',
      text: ['Row 0 and column 0 are about to become your <b>marker</b> storage, which overwrites them. So first record whether they already hold a 0.',
        'Here neither does: <code>row0 = false</code>, <code>col0 = false</code>.'],
      focus: ['flags', 'c00', 'c01', 'c02', 'c03', 'c10', 'c20'],
      states: { c00: 'pulse', c01: 'pulse', c02: 'pulse', c03: 'pulse', c10: 'pulse', c20: 'pulse' },
      subs: { flags: 'row0 false, col0 false' }, code: 'flags' },
    { title: 'Mark: the 0 at (1,1)',
      text: ['Scan the <b>inner cells</b>. <code>(1,1)</code> is 0, so write 0 at the head of its row, <code>(1,0)</code>, and at the head of its column, <code>(0,1)</code>.',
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
        'Two passes over m × n cells, and only <b>two booleans</b> of extra memory.'],
      focus: ['flags', 'c00', 'c02'], states: { c00: 'good', c02: 'good', flags: 'good' },
      metrics: [{ label: 'Time', value: 'O(m × n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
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
    cpp: `
class Solution {
public:
    void setZeroes(vector<vector<int>>& matrix) {
        int m = matrix.size(), n = matrix[0].size();
        bool row0 = false, col0 = false;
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
        if (row0) fill(matrix[0].begin(), matrix[0].end(), 0);            //@edge
        if (col0) for (int i = 0; i < m; i++) matrix[i][0] = 0;           //@edge
    }
};
`,
    go: `
func setZeroes(matrix [][]int) {
    m, n := len(matrix), len(matrix[0])
    row0, col0 := false, false
    for j := 0; j < n; j++ { if matrix[0][j] == 0 { row0 = true } } //@flags
    for i := 0; i < m; i++ { if matrix[i][0] == 0 { col0 = true } } //@flags
    for i := 1; i < m; i++ {                                        //@mark
        for j := 1; j < n; j++ {                                    //@mark
            if matrix[i][j] == 0 {                                  //@mark
                matrix[i][0], matrix[0][j] = 0, 0                   //@mark
            }
        }
    }
    for i := 1; i < m; i++ {                                        //@fill
        for j := 1; j < n; j++ {                                    //@fill
            if matrix[i][0] == 0 || matrix[0][j] == 0 {             //@fill
                matrix[i][j] = 0                                    //@fill
            }
        }
    }
    if row0 { for j := 0; j < n; j++ { matrix[0][j] = 0 } }         //@edge
    if col0 { for i := 0; i < m; i++ { matrix[i][0] = 0 } }         //@edge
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
      metrics: [{ label: 'Visited grid', value: 'O(m × n) space', tone: 'bad' }, { label: 'Goal', value: 'O(1) extra', tone: 'good' }] },
    { title: 'Top row, then lower the top wall',
      text: ['Keep four <b>boundaries</b>: <code>top</code>, <code>bottom</code>, <code>left</code>, <code>right</code>. Everything outside them is already read.',
        'Walk the top row left to right: <code>1 2 3 4</code>. That row is done, so <code>top</code> moves from 0 to 1.'],
      focus: ['rows', 'cols', 'res', 'r00', 'r01', 'r02', 'r03'],
      states: { r00: 'pulse', r01: 'pulse', r02: 'pulse', r03: 'pulse', rows: 'warn' },
      subs: { rows: 'top 1, bottom 2', res: '[1, 2, 3, 4]' }, code: ['bounds', 'loop', 'top'] },
    { title: 'Right column, then pull the right wall in',
      text: ['Go down the <b>right column</b> from the new <code>top</code>: <code>8 12</code>. Then <code>right</code> moves from 3 to 2.',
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
      text: ['The loop repeats on the inner frame: top row <code>6 7</code>, and <code>top</code> becomes 2. Now <code>top &gt; bottom</code>: the guard skips the bottom row, the two column walks find no cells, and <code>left</code> passes <code>right</code> too.',
        'The <b>walls have crossed</b>, so the loop ends. Each cell was read exactly once.'],
      focus: ['grid', 'res', 'rows', 'cols'],
      states: { r11: 'pulse', r12: 'pulse', res: 'good', r00: 'good', r01: 'good', r02: 'good', r03: 'good', r13: 'good', r23: 'good', r22: 'good', r21: 'good', r20: 'good', r10: 'good' },
      subs: { rows: 'top 2, bottom 1', cols: 'left 2, right 1', res: '[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]' },
      metrics: [{ label: 'Time', value: 'O(m × n)', tone: 'good' }, { label: 'Space', value: 'O(1) extra', tone: 'good' }],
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
    cpp: `
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& matrix) {
        vector<int> res;
        int top = 0, bottom = (int)matrix.size() - 1;                         //@bounds
        int left = 0, right = (int)matrix[0].size() - 1;                      //@bounds
        while (top <= bottom && left <= right) {                              //@loop
            for (int j = left; j <= right; j++) res.push_back(matrix[top][j]); //@top
            top++;                                                            //@top
            for (int i = top; i <= bottom; i++) res.push_back(matrix[i][right]); //@right
            right--;                                                          //@right
            if (top <= bottom) {                                              //@bottom
                for (int j = right; j >= left; j--) res.push_back(matrix[bottom][j]); //@bottom
                bottom--;                                                     //@bottom
            }
            if (left <= right) {                                              //@left
                for (int i = bottom; i >= top; i--) res.push_back(matrix[i][left]); //@left
                left++;                                                       //@left
            }
        }
        return res;                                                           //@ret
    }
};
`,
    go: `
func spiralOrder(matrix [][]int) []int {
    res := []int{}
    top, bottom := 0, len(matrix)-1                                   //@bounds
    left, right := 0, len(matrix[0])-1                                //@bounds
    for top <= bottom && left <= right {                              //@loop
        for j := left; j <= right; j++ { res = append(res, matrix[top][j]) } //@top
        top++                                                         //@top
        for i := top; i <= bottom; i++ { res = append(res, matrix[i][right]) } //@right
        right--                                                       //@right
        if top <= bottom {                                            //@bottom
            for j := right; j >= left; j-- { res = append(res, matrix[bottom][j]) } //@bottom
            bottom--                                                  //@bottom
        }
        if left <= right {                                            //@left
            for i := bottom; i >= top; i-- { res = append(res, matrix[i][left]) } //@left
            left++                                                    //@left
        }
    }
    return res                                                        //@ret
}
`,
  },
  quiz: [
    { q: 'A 1 × 3 grid [[7, 8, 9]]. After the top row is read, top = 1 and bottom = 0. What stops 8 7 from being added again?',
      options: ['The while condition, checked only at the next lap', 'The top ≤ bottom guard before the bottom row', 'Lowering right to 1', 'Nothing; the answer is 7 8 9 8 7'],
      answer: 1, why: 'The bottom row is the same row as the top one here. The guard checks that some row is still unread before walking it.' },
    { q: 'Spiral order of [[1, 2], [3, 4]]?',
      options: ['1 2 3 4', '1 3 4 2', '1 2 4 3', '4 3 2 1'],
      answer: 2, why: 'Top row left to right (1 2), right column down (4), bottom row right to left (3).' },
  ],
  readMore: [{ title: 'Spiral Matrix', url: 'https://leetcode.com/problems/spiral-matrix/' }],
});

window.LESSONS.push({
  id: 'rotate-image',
  step: 5,
  title: 'Rotate Image: a turn is a transpose plus a mirror',
  summary: 'Turn a square grid 90° clockwise without a second grid: flip it across the diagonal, then reverse every row.',
  height: 460,
  groups: [
    { id: 'ga', label: 'matrix', x: 30, y: 75, w: 250, h: 285 },
    { id: 'gb', label: 'after transpose', x: 355, y: 75, w: 250, h: 285, appear: 1 },
    { id: 'gc', label: 'after reversing rows', x: 680, y: 75, w: 250, h: 285, appear: 2 },
  ],
  nodes: [
    { id: 'a00', label: '10', tag: '0,0', kind: 'cell', x: 80, y: 140, w: 56 },
    { id: 'a01', label: '20', tag: '0,1', kind: 'cell', x: 155, y: 140, w: 56 },
    { id: 'a02', label: '30', tag: '0,2', kind: 'cell', x: 230, y: 140, w: 56 },
    { id: 'a10', label: '40', tag: '1,0', kind: 'cell', x: 80, y: 225, w: 56 },
    { id: 'a11', label: '50', tag: '1,1', kind: 'cell', x: 155, y: 225, w: 56 },
    { id: 'a12', label: '60', tag: '1,2', kind: 'cell', x: 230, y: 225, w: 56 },
    { id: 'a20', label: '70', tag: '2,0', kind: 'cell', x: 80, y: 310, w: 56 },
    { id: 'a21', label: '80', tag: '2,1', kind: 'cell', x: 155, y: 310, w: 56 },
    { id: 'a22', label: '90', tag: '2,2', kind: 'cell', x: 230, y: 310, w: 56 },
    { id: 'b00', label: '10', tag: '0,0', kind: 'cell', x: 405, y: 140, w: 56, appear: 1 },
    { id: 'b01', label: '40', tag: '0,1', kind: 'cell', x: 480, y: 140, w: 56, appear: 1 },
    { id: 'b02', label: '70', tag: '0,2', kind: 'cell', x: 555, y: 140, w: 56, appear: 1 },
    { id: 'b10', label: '20', tag: '1,0', kind: 'cell', x: 405, y: 225, w: 56, appear: 1 },
    { id: 'b11', label: '50', tag: '1,1', kind: 'cell', x: 480, y: 225, w: 56, appear: 1 },
    { id: 'b12', label: '80', tag: '1,2', kind: 'cell', x: 555, y: 225, w: 56, appear: 1 },
    { id: 'b20', label: '30', tag: '2,0', kind: 'cell', x: 405, y: 310, w: 56, appear: 1 },
    { id: 'b21', label: '60', tag: '2,1', kind: 'cell', x: 480, y: 310, w: 56, appear: 1 },
    { id: 'b22', label: '90', tag: '2,2', kind: 'cell', x: 555, y: 310, w: 56, appear: 1 },
    { id: 'c00', label: '70', tag: '0,0', kind: 'cell', x: 730, y: 140, w: 56, appear: 2 },
    { id: 'c01', label: '40', tag: '0,1', kind: 'cell', x: 805, y: 140, w: 56, appear: 2 },
    { id: 'c02', label: '10', tag: '0,2', kind: 'cell', x: 880, y: 140, w: 56, appear: 2 },
    { id: 'c10', label: '80', tag: '1,0', kind: 'cell', x: 730, y: 225, w: 56, appear: 2 },
    { id: 'c11', label: '50', tag: '1,1', kind: 'cell', x: 805, y: 225, w: 56, appear: 2 },
    { id: 'c12', label: '20', tag: '1,2', kind: 'cell', x: 880, y: 225, w: 56, appear: 2 },
    { id: 'c20', label: '90', tag: '2,0', kind: 'cell', x: 730, y: 310, w: 56, appear: 2 },
    { id: 'c21', label: '60', tag: '2,1', kind: 'cell', x: 805, y: 310, w: 56, appear: 2 },
    { id: 'c22', label: '30', tag: '2,2', kind: 'cell', x: 880, y: 310, w: 56, appear: 2 },
    { id: 'naive', label: 'Copy into a new grid?', sub: 'n × n extra cells; the task says in place', kind: 'note', x: 480, y: 220, w: 210, hide: 1 },
    { id: 'rule', label: 'Where a value lands', sub: '(i, j) → (j, n − 1 − i)', kind: 'note', x: 480, y: 410, w: 300, appear: 3 },
  ],
  steps: [
    { title: 'The question: turn the grid a quarter clockwise',
      text: ['Rotate this 3 × 3 grid 90° clockwise, <b>in place</b>: the top row <code>10 20 30</code> must end up as the right column, top to bottom.',
        'Writing the answer into a second grid is easy, but it costs n × n extra cells and the task forbids it.'],
      focus: ['ga', 'naive'], states: { a00: 'pulse', a01: 'pulse', a02: 'pulse' },
      metrics: [{ label: 'Copy', value: 'O(n²) space', tone: 'bad' }, { label: 'Goal', value: 'O(1) space', tone: 'good' }] },
    { title: 'Step one: transpose',
      text: ['<b>Transpose</b>: swap <code>matrix[i][j]</code> with <code>matrix[j][i]</code>, so rows become columns. The diagonal <code>10 50 90</code> stays put.',
        'Only swap pairs with <code>j &gt; i</code>. Visiting every pair would swap each one twice and undo the work.'],
      focus: ['ga', 'gb'], states: { a01: 'warn', a10: 'warn', b01: 'warn', b10: 'warn', a00: 'good', a11: 'good', a22: 'good', b00: 'good', b11: 'good', b22: 'good' },
      callout: { node: 'b01', text: '(0,1) ↔ (1,0): 20 and 40 trade places' }, code: 'swap' },
    { title: 'Step two: reverse every row',
      text: ['Now each row holds the right values but backwards. <b>Reverse each row</b>: <code>10 40 70</code> becomes <code>70 40 10</code>.',
        'That is the rotated grid: the old top row <code>10 20 30</code> now reads down the right column.'],
      focus: ['gb', 'gc'], states: { b00: 'warn', b02: 'warn', c00: 'warn', c02: 'good', c12: 'good', c22: 'good' },
      code: 'rev' },
    { title: 'Why it works: follow one value',
      text: ['Transpose sends <code>(i, j)</code> to <code>(j, i)</code>; reversing the row sends column <code>i</code> to <code>n − 1 − i</code>. Together: <code>(i, j) → (j, n − 1 − i)</code>, the <b>quarter turn</b>.',
        'Corner <code>10</code> goes from <code>(0,0)</code> to <code>(0,2)</code>; <code>70</code> from <code>(2,0)</code> to <code>(0,0)</code>.'],
      focus: ['a00', 'a20', 'c02', 'c00', 'rule'], states: { a00: 'good', c02: 'good', a20: 'pulse', c00: 'pulse' } },
    { title: 'Two passes, no extra grid',
      text: ['The transpose touches each cell once and so does the row reversal: <code>O(n²)</code> time, and each swap needs one temporary value.',
        'The same trick gives the other turn: transpose, then reverse the <b>row order</b>, turns counter-clockwise.'],
      focus: ['gc'], states: { c00: 'good', c01: 'good', c02: 'good', c10: 'good', c11: 'good', c12: 'good', c20: 'good', c21: 'good', c22: 'good' },
      metrics: [{ label: 'Time', value: 'O(n²)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['swap', 'rev'], takeaway: 'Hard in-place moves often split into two easy reflections: transpose, then mirror.' },
  ],
  code: {
    py: `
class Solution:
    def rotate(self, matrix: List[List[int]]) -> None:
        n = len(matrix)
        for i in range(n):                                                   #@swap
            for j in range(i + 1, n):                                        #@swap
                matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]      #@swap
        for row in matrix:                                                   #@rev
            row.reverse()                                                    #@rev
`,
    ts: `
function rotate(matrix: number[][]): void {
  const n = matrix.length;
  for (let i = 0; i < n; i++)                                       //@swap
    for (let j = i + 1; j < n; j++)                                 //@swap
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];  //@swap
  for (const row of matrix) row.reverse();                          //@rev
}
`,
    js: `
var rotate = function (matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++)                                       //@swap
    for (let j = i + 1; j < n; j++)                                 //@swap
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];  //@swap
  for (const row of matrix) row.reverse();                          //@rev
};
`,
    java: `
class Solution {
    public void rotate(int[][] matrix) {
        int n = matrix.length;
        for (int i = 0; i < n; i++)                                 //@swap
            for (int j = i + 1; j < n; j++) {                       //@swap
                int t = matrix[i][j];                               //@swap
                matrix[i][j] = matrix[j][i];                        //@swap
                matrix[j][i] = t;                                   //@swap
            }
        for (int[] row : matrix)                                    //@rev
            for (int l = 0, r = n - 1; l < r; l++, r--) {           //@rev
                int t = row[l]; row[l] = row[r]; row[r] = t;        //@rev
            }
    }
}
`,
    cpp: `
class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size();
        for (int i = 0; i < n; i++)                                 //@swap
            for (int j = i + 1; j < n; j++)                         //@swap
                swap(matrix[i][j], matrix[j][i]);                   //@swap
        for (auto& row : matrix)                                    //@rev
            reverse(row.begin(), row.end());                        //@rev
    }
};
`,
    go: `
func rotate(matrix [][]int) {
    n := len(matrix)
    for i := 0; i < n; i++ {                                        //@swap
        for j := i + 1; j < n; j++ {                                //@swap
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j] //@swap
        }
    }
    for _, row := range matrix {                                    //@rev
        for l, r := 0, n-1; l < r; l, r = l+1, r-1 {                //@rev
            row[l], row[r] = row[r], row[l]                         //@rev
        }
    }
}
`,
  },
  quiz: [
    { q: 'You need a 90° counter-clockwise turn, in place. Which two passes do it?',
      options: ['Transpose, then reverse each row', 'Transpose, then reverse the order of the rows', 'Reverse each row, then reverse each row again', 'Transpose twice'],
      answer: 1, why: 'Transpose, then mirror top to bottom. Mirroring left to right (reversing each row) gives the clockwise turn instead.' },
    { q: 'In a 4 × 4 grid rotated clockwise, where does the value at (1,0) end up?',
      options: ['(2,0)', '(0,1)', '(0,2)', '(3,1)'],
      answer: 2, why: '(i, j) → (j, n − 1 − i): j = 0 gives row 0, and 4 − 1 − 1 = 2 gives column 2.' },
  ],
  readMore: [{ title: 'Rotate Image', url: 'https://leetcode.com/problems/rotate-image/' }],
});

window.LESSONS.push({
  id: 'word-search',
  step: 5,
  title: 'Word Search: walk, mark, and undo on the way back',
  summary: 'Find a word as a chain of touching cells by depth-first search that marks each cell it enters and unmarks it when it backs out.',
  height: 420,
  groups: [{ id: 'grid', label: 'board', x: 290, y: 60, w: 380, h: 290 }],
  nodes: [
    { id: 'c00', label: 'R', tag: '0,0', kind: 'cell', x: 345, y: 125, w: 60 },
    { id: 'c01', label: 'A', tag: '0,1', kind: 'cell', x: 435, y: 125, w: 60 },
    { id: 'c02', label: 'T', tag: '0,2', kind: 'cell', x: 525, y: 125, w: 60 },
    { id: 'c03', label: 'E', tag: '0,3', kind: 'cell', x: 615, y: 125, w: 60 },
    { id: 'c10', label: 'O', tag: '1,0', kind: 'cell', x: 345, y: 210, w: 60 },
    { id: 'c11', label: 'C', tag: '1,1', kind: 'cell', x: 435, y: 210, w: 60 },
    { id: 'c12', label: 'A', tag: '1,2', kind: 'cell', x: 525, y: 210, w: 60 },
    { id: 'c13', label: 'N', tag: '1,3', kind: 'cell', x: 615, y: 210, w: 60 },
    { id: 'c20', label: 'D', tag: '2,0', kind: 'cell', x: 345, y: 295, w: 60 },
    { id: 'c21', label: 'E', tag: '2,1', kind: 'cell', x: 435, y: 295, w: 60 },
    { id: 'c22', label: 'T', tag: '2,2', kind: 'cell', x: 525, y: 295, w: 60 },
    { id: 'c23', label: 'S', tag: '2,3', kind: 'cell', x: 615, y: 295, w: 60 },
    { id: 'word', label: 'word', sub: '"CATS"', kind: 'data', icon: 'letter', x: 145, y: 130, w: 200 },
    { id: 'path', label: 'path', sub: '(empty)', kind: 'data', icon: 'layers', x: 145, y: 280, w: 200, appear: 1 },
    { id: 'naive', label: 'List every path?', sub: 'the number of paths explodes with word length', kind: 'note', x: 830, y: 210, w: 200, hide: 1 },
    { id: 'rule', label: 'Mark rule', sub: 'enter: cell = #, leave: put the letter back', kind: 'note', x: 830, y: 210, w: 200, appear: 1 },
  ],
  edges: [
    { id: 'd1', from: 'c11', to: 'c21', dashed: true, appear: 1, hide: 2 },
    { id: 'p1', from: 'c11', to: 'c01', appear: 2, hide: 4 },
    { id: 'p2', from: 'c01', to: 'c02', appear: 2, hide: 4 },
    { id: 'q1', from: 'c11', to: 'c12', appear: 4 },
    { id: 'q2', from: 'c12', to: 'c22', appear: 4 },
    { id: 'q3', from: 'c22', to: 'c23', appear: 4 },
  ],
  steps: [
    { title: 'The question: is the word hiding in the grid?',
      text: ['Can you spell <code>CATS</code> by stepping between cells that touch up, down, left or right, using each cell <b>at most once</b>?',
        'Listing every path first is hopeless: the count explodes. Instead, grow one path letter by letter and drop it the moment a letter is wrong.'],
      focus: ['grid', 'word', 'naive'],
      metrics: [{ label: 'Every path', value: 'explodes', tone: 'bad' }, { label: 'Idea', value: 'prune early', tone: 'good' }] },
    { title: 'Start at the C, mark it, try down',
      text: ['Scan for <code>word[0]</code>: only <code>(1,1)</code> is a C. Enter it and <b>mark</b> it <code>#</code> so the path cannot step on it again.',
        'Directions go down, up, right, left. Down is <code>E</code>, not <code>A</code>: that call returns false at once.'],
      focus: ['c11', 'c21', 'd1', 'path', 'rule'], states: { c11: 'warn', c21: 'bad' },
      flows: [{ edge: 'd1', label: 'E ≠ A', tone: 'bad' }],
      subs: { path: 'C' }, code: ['start', 'mark', 'prune'] },
    { title: 'Up to A, then right to T',
      text: ['Up is <code>A</code>: it matches <code>word[1]</code>, so mark it and <b>recurse</b>. From there, right is <code>T</code>, which matches <code>word[2]</code>. Mark it too.',
        'The path is now <code>C A T</code>, and each of its cells reads <code>#</code> on the board.'],
      focus: ['c11', 'c01', 'c02', 'p1', 'p2', 'path'], states: { c11: 'warn', c01: 'warn', c02: 'warn' },
      flows: [{ edge: 'p1', label: 'A', tone: 'info' }, { edge: 'p2', label: 'T', delay: 0.8, tone: 'info' }],
      subs: { path: 'C A T' }, code: ['try', 'mark'] },
    { title: 'Dead end: undo and back up',
      text: ['No S touches this T: below is <code>A</code>, right is <code>E</code>, left is the marked A. Every call fails, so put the <code>T</code> back and return false. A has no other match either, so it is restored too.',
        'That undo is <b>backtracking</b>: the cells are free again for the next path.'],
      focus: ['c11', 'c01', 'c02', 'c12', 'c03', 'p1', 'p2', 'path'], states: { c11: 'warn', c01: 'bad', c02: 'bad' },
      callout: { node: 'c02', text: 'no S next to T → restore T, then A' },
      subs: { path: 'C' }, code: 'unmark' },
    { title: 'Right from C: A, T, S',
      text: ['Back at C, the next direction is right: <code>A</code> at <code>(1,2)</code>. Then down to <code>T</code>, then right to <code>S</code>.',
        'Now <code>k == 4</code>, the <b>whole word</b> matched, and <code>true</code> travels back up every call. Each cell is unmarked on the way out.'],
      focus: ['c11', 'c12', 'c22', 'c23', 'q1', 'q2', 'q3', 'path'], states: { c11: 'good', c12: 'good', c22: 'good', c23: 'good', path: 'good' },
      flows: [{ edge: 'q1', label: 'A', tone: 'info' }, { edge: 'q2', label: 'T', delay: 0.6, tone: 'info' }, { edge: 'q3', label: 'S', delay: 1.2, tone: 'info' }],
      subs: { path: 'C A T S ✓' }, code: ['try', 'found'] },
    { title: 'Cost: branches per letter',
      text: ['Every cell can start a search. After the first letter each step has at most 3 new directions (the 4th is where you came from), over <code>L</code> letters.',
        'Marking in place means no visited set: the only extra memory is the <b>recursion stack</b>, one frame per letter.'],
      focus: ['grid', 'path'], states: { c11: 'good', c12: 'good', c22: 'good', c23: 'good' },
      metrics: [{ label: 'Time', value: 'O(m × n × 3ᴸ)', tone: 'warn' }, { label: 'Space', value: 'O(L)', tone: 'info' }],
      code: ['mark', 'unmark'], takeaway: 'Backtracking: choose, mark, recurse, unmark. Prune the moment the partial answer is wrong.' },
  ],
  code: {
    py: `
class Solution:
    def exist(self, board: List[List[str]], word: str) -> bool:
        m, n = len(board), len(board[0])

        def dfs(i: int, j: int, k: int) -> bool:
            if k == len(word):                                              #@found
                return True                                                 #@found
            if not (0 <= i < m and 0 <= j < n) or board[i][j] != word[k]:   #@prune
                return False                                                #@prune
            board[i][j] = '#'                                               #@mark
            ok = (dfs(i + 1, j, k + 1) or dfs(i - 1, j, k + 1) or           #@try
                  dfs(i, j + 1, k + 1) or dfs(i, j - 1, k + 1))             #@try
            board[i][j] = word[k]                                           #@unmark
            return ok

        return any(dfs(i, j, 0) for i in range(m) for j in range(n))        #@start
`,
    ts: `
function exist(board: string[][], word: string): boolean {
  const m = board.length, n = board[0].length;
  const dfs = (i: number, j: number, k: number): boolean => {
    if (k === word.length) return true;                                 //@found
    if (i < 0 || j < 0 || i >= m || j >= n || board[i][j] !== word[k])  //@prune
      return false;                                                     //@prune
    board[i][j] = '#';                                                  //@mark
    const ok = dfs(i + 1, j, k + 1) || dfs(i - 1, j, k + 1) ||          //@try
               dfs(i, j + 1, k + 1) || dfs(i, j - 1, k + 1);            //@try
    board[i][j] = word[k];                                              //@unmark
    return ok;
  };
  for (let i = 0; i < m; i++)                                           //@start
    for (let j = 0; j < n; j++)                                         //@start
      if (dfs(i, j, 0)) return true;                                    //@start
  return false;
}
`,
    js: `
var exist = function (board, word) {
  const m = board.length, n = board[0].length;
  const dfs = (i, j, k) => {
    if (k === word.length) return true;                                 //@found
    if (i < 0 || j < 0 || i >= m || j >= n || board[i][j] !== word[k])  //@prune
      return false;                                                     //@prune
    board[i][j] = '#';                                                  //@mark
    const ok = dfs(i + 1, j, k + 1) || dfs(i - 1, j, k + 1) ||          //@try
               dfs(i, j + 1, k + 1) || dfs(i, j - 1, k + 1);            //@try
    board[i][j] = word[k];                                              //@unmark
    return ok;
  };
  for (let i = 0; i < m; i++)                                           //@start
    for (let j = 0; j < n; j++)                                         //@start
      if (dfs(i, j, 0)) return true;                                    //@start
  return false;
};
`,
    java: `
class Solution {
    public boolean exist(char[][] board, String word) {
        for (int i = 0; i < board.length; i++)                              //@start
            for (int j = 0; j < board[0].length; j++)                       //@start
                if (dfs(board, word, i, j, 0)) return true;                 //@start
        return false;
    }

    private boolean dfs(char[][] b, String w, int i, int j, int k) {
        if (k == w.length()) return true;                                   //@found
        if (i < 0 || j < 0 || i >= b.length || j >= b[0].length             //@prune
                || b[i][j] != w.charAt(k)) return false;                    //@prune
        b[i][j] = '#';                                                      //@mark
        boolean ok = dfs(b, w, i + 1, j, k + 1) || dfs(b, w, i - 1, j, k + 1)  //@try
                || dfs(b, w, i, j + 1, k + 1) || dfs(b, w, i, j - 1, k + 1);   //@try
        b[i][j] = w.charAt(k);                                              //@unmark
        return ok;
    }
}
`,
    cpp: `
class Solution {
public:
    bool exist(vector<vector<char>>& board, string word) {
        int m = board.size(), n = board[0].size();
        function<bool(int, int, int)> dfs = [&](int i, int j, int k) -> bool {
            if (k == (int)word.size()) return true;                               //@found
            if (i < 0 || j < 0 || i >= m || j >= n || board[i][j] != word[k])     //@prune
                return false;                                                     //@prune
            board[i][j] = '#';                                                    //@mark
            bool ok = dfs(i + 1, j, k + 1) || dfs(i - 1, j, k + 1) ||             //@try
                      dfs(i, j + 1, k + 1) || dfs(i, j - 1, k + 1);               //@try
            board[i][j] = word[k];                                                //@unmark
            return ok;
        };
        for (int i = 0; i < m; i++)                                               //@start
            for (int j = 0; j < n; j++)                                           //@start
                if (dfs(i, j, 0)) return true;                                    //@start
        return false;
    }
};
`,
    go: `
func exist(board [][]byte, word string) bool {
    m, n := len(board), len(board[0])
    var dfs func(i, j, k int) bool
    dfs = func(i, j, k int) bool {
        if k == len(word) { return true }                                         //@found
        if i < 0 || j < 0 || i >= m || j >= n || board[i][j] != word[k] {         //@prune
            return false                                                          //@prune
        }
        board[i][j] = '#'                                                         //@mark
        ok := dfs(i+1, j, k+1) || dfs(i-1, j, k+1) ||                             //@try
              dfs(i, j+1, k+1) || dfs(i, j-1, k+1)                                //@try
        board[i][j] = word[k]                                                     //@unmark
        return ok
    }
    for i := 0; i < m; i++ {                                                      //@start
        for j := 0; j < n; j++ {                                                  //@start
            if dfs(i, j, 0) { return true }                                       //@start
        }
    }
    return false
}
`,
  },
  quiz: [
    { q: 'Board [[A, B], [C, D]], word "ABA". What does the search return?',
      options: ['True: A → B → back to A', 'False: the only A is still marked # when the path tries to return to it', 'True, if the search starts at B instead', 'False, because B and A are not adjacent'],
      answer: 1, why: 'A cell stays marked for as long as it is on the current path, so a word can never reuse it.' },
    { q: 'Why put the letter back after the recursive calls?',
      options: ['To free memory', 'To make the recursion stop', 'A later path, from another branch or another start cell, may need that cell', 'Strings are immutable, so the mark is lost anyway'],
      answer: 2, why: 'The mark only means "on the current path". Once you back out, the cell is fair game again.' },
  ],
  readMore: [{ title: 'Word Search', url: 'https://leetcode.com/problems/word-search/' }],
});
