// Step 8: Graphs
window.LESSONS.push({
  id: 'number-of-islands',
  step: 8,
  title: 'Number of Islands: count one cell, sink the whole island',
  summary: 'Count groups of connected land in a grid. Each time you hit new land, count it and sink its island with DFS, so no cell is counted twice.',
  height: 440,
  groups: [{ id: 'grid', label: 'grid', x: 70, y: 70, w: 360, h: 320 }],
  nodes: [
    { id: 'a0', label: '1', kind: 'cell', x: 130, y: 125, w: 56 },
    { id: 'a1', label: '1', kind: 'cell', x: 210, y: 125, w: 56 },
    { id: 'a2', label: '0', kind: 'cell', x: 290, y: 125, w: 56 },
    { id: 'a3', label: '0', kind: 'cell', x: 370, y: 125, w: 56 },
    { id: 'b0', label: '1', kind: 'cell', x: 130, y: 197, w: 56 },
    { id: 'b1', label: '0', kind: 'cell', x: 210, y: 197, w: 56 },
    { id: 'b2', label: '0', kind: 'cell', x: 290, y: 197, w: 56 },
    { id: 'b3', label: '1', kind: 'cell', x: 370, y: 197, w: 56 },
    { id: 'c0', label: '0', kind: 'cell', x: 130, y: 269, w: 56 },
    { id: 'c1', label: '0', kind: 'cell', x: 210, y: 269, w: 56 },
    { id: 'c2', label: '1', kind: 'cell', x: 290, y: 269, w: 56 },
    { id: 'c3', label: '1', kind: 'cell', x: 370, y: 269, w: 56 },
    { id: 'd0', label: '1', kind: 'cell', x: 130, y: 341, w: 56 },
    { id: 'd1', label: '0', kind: 'cell', x: 210, y: 341, w: 56 },
    { id: 'd2', label: '0', kind: 'cell', x: 290, y: 341, w: 56 },
    { id: 'd3', label: '0', kind: 'cell', x: 370, y: 341, w: 56 },
    { id: 'count', label: 'islands', sub: 'count = 0', kind: 'metric', icon: 'sum', x: 720, y: 130, w: 190 },
    { id: 'rule', label: 'sink(r, c)', sub: 'if the cell is land: set it to 0, then sink up, down, left and right', kind: 'note', x: 720, y: 300, w: 260, appear: 2 },
  ],
  edges: [
    { id: 's1', from: 'a0', to: 'a1', appear: 2 },
    { id: 's2', from: 'a0', to: 'b0', appear: 2 },
    { id: 's3', from: 'b3', to: 'c3', appear: 3 },
    { id: 's4', from: 'c3', to: 'c2', appear: 3 },
  ],
  steps: [
    { title: 'The question: how many islands?',
      text: ['A grid holds <code>1</code> (land) and <code>0</code> (water). Land cells that touch up, down, left or right form one <b>island</b>. Count the islands.',
        'Counting the 1s gives 7, which is wrong: one island can span many cells. You need to know which cells belong together.'],
      focus: ['a0', 'a1', 'b0', 'b3', 'c2', 'c3', 'd0', 'count'],
      metrics: [{ label: 'Land cells', value: '7', tone: 'warn' }, { label: 'Islands', value: '?' }] },
    { title: 'Scan until you hit land',
      text: ['Walk the grid row by row. Cell <code>(0, 0)</code> is land you have never touched, so it starts a <b>new island</b>: <code>count = 1</code>.',
        'Now make sure the rest of this island never gets counted again.'],
      focus: ['a0', 'count'], states: { a0: 'pulse', count: 'pulse' },
      subs: { count: 'count = 1' }, code: ['loop', 'hit'] },
    { title: 'Sink the whole island with DFS',
      text: ['Call <code>sink(0, 0)</code>. It sets the cell to 0, then calls itself on the four neighbours. That <b>depth-first search</b> reaches <code>(0, 1)</code> and <code>(1, 0)</code>; water and the grid edge stop it.',
        'The sunk cells (orange) are 0 now, so the scan will skip them.'],
      focus: ['a0', 'a1', 'b0', 's1', 's2', 'rule'], states: { a0: 'warn', a1: 'warn', b0: 'warn' },
      flows: [{ edge: 's1', label: 'sink', tone: 'warn' }, { edge: 's2', tone: 'warn', delay: 0.5 }],
      callout: { node: 'rule', text: 'grid[r][c] = "0"', below: true }, code: ['guard', 'sink', 'spread'] },
    { title: 'Next new land: island 2',
      text: ['The scan continues. <code>(0, 1)</code> and <code>(1, 0)</code> are now 0, so they are skipped. <code>(1, 3)</code> is fresh land: <code>count = 2</code>.',
        'Its DFS sinks <code>(2, 3)</code>, and from there <code>(2, 2)</code>. A chain of any shape is <b>connected</b>, and DFS follows it all.'],
      focus: ['b3', 'c3', 'c2', 's3', 's4', 'count'], states: { a0: 'good', a1: 'good', b0: 'good', b3: 'warn', c3: 'warn', c2: 'warn' },
      flows: [{ edge: 's3', label: 'sink', tone: 'warn' }, { edge: 's4', tone: 'warn', delay: 0.9 }],
      subs: { count: 'count = 2' }, code: ['hit', 'spread'] },
    { title: 'A single cell is an island too',
      text: ['<code>(3, 0)</code> is land with only water around it: <code>count = 3</code>, and its DFS stops at once.',
        'The scan reaches the end and returns <b>3</b>. Every land cell was sunk exactly once.'],
      focus: ['d0', 'count'], states: { a0: 'good', a1: 'good', b0: 'good', b3: 'good', c3: 'good', c2: 'good', d0: 'good', count: 'good' },
      subs: { count: 'count = 3' }, metrics: [{ label: 'Islands', value: '3', tone: 'good' }], code: ['hit', 'end'] },
    { title: 'Each cell is touched a constant number of times',
      text: ['The scan visits every cell once, and each land cell is sunk once and checked by at most 4 neighbours. Time is O(rows × cols).',
        'The DFS call stack can be as deep as the biggest island: O(rows × cols) in the worst case. A <b>BFS queue</b> works the same way.'],
      metrics: [{ label: 'Time', value: 'O(m·n)', tone: 'good' }, { label: 'Space', value: 'O(m·n)', tone: 'info' }],
      code: ['loop', 'sink'], takeaway: 'Count a group once, then erase it with DFS so you never count it again.' },
  ],
  code: {
    py: `
class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        rows, cols = len(grid), len(grid[0])

        def sink(r: int, c: int) -> None:
            if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != '1':  #@guard
                return                                  #@guard
            grid[r][c] = '0'                            #@sink
            sink(r + 1, c); sink(r - 1, c)              #@spread
            sink(r, c + 1); sink(r, c - 1)              #@spread

        count = 0
        for r in range(rows):                           #@loop
            for c in range(cols):                       #@loop
                if grid[r][c] == '1':                   #@hit
                    count += 1                          #@hit
                    sink(r, c)                          #@hit
        return count                                    #@end
`,
    ts: `
function numIslands(grid: string[][]): number {
  const rows = grid.length, cols = grid[0].length;
  const sink = (r: number, c: number): void => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;  //@guard
    grid[r][c] = '0';                       //@sink
    sink(r + 1, c); sink(r - 1, c);         //@spread
    sink(r, c + 1); sink(r, c - 1);         //@spread
  };
  let count = 0;
  for (let r = 0; r < rows; r++) {          //@loop
    for (let c = 0; c < cols; c++) {        //@loop
      if (grid[r][c] === '1') {             //@hit
        count++;                            //@hit
        sink(r, c);                         //@hit
      }
    }
  }
  return count;                             //@end
}
`,
    js: `
var numIslands = function (grid) {
  const rows = grid.length, cols = grid[0].length;
  const sink = (r, c) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;  //@guard
    grid[r][c] = '0';                       //@sink
    sink(r + 1, c); sink(r - 1, c);         //@spread
    sink(r, c + 1); sink(r, c - 1);         //@spread
  };
  let count = 0;
  for (let r = 0; r < rows; r++) {          //@loop
    for (let c = 0; c < cols; c++) {        //@loop
      if (grid[r][c] === '1') {             //@hit
        count++;                            //@hit
        sink(r, c);                         //@hit
      }
    }
  }
  return count;                             //@end
};
`,
    java: `
class Solution {
    public int numIslands(char[][] grid) {
        int count = 0;
        for (int r = 0; r < grid.length; r++) {             //@loop
            for (int c = 0; c < grid[0].length; c++) {      //@loop
                if (grid[r][c] == '1') {                    //@hit
                    count++;                                //@hit
                    sink(grid, r, c);                       //@hit
                }
            }
        }
        return count;                                       //@end
    }

    private void sink(char[][] grid, int r, int c) {
        if (r < 0 || c < 0 || r >= grid.length || c >= grid[0].length || grid[r][c] != '1') return;  //@guard
        grid[r][c] = '0';                                   //@sink
        sink(grid, r + 1, c); sink(grid, r - 1, c);         //@spread
        sink(grid, r, c + 1); sink(grid, r, c - 1);         //@spread
    }
}
`,
  },
  quiz: [
    { q: 'Grid rows: <code>110</code>, <code>011</code>, <code>001</code>. How many islands?',
      options: ['3', '2', '1', '5'],
      answer: 2, why: 'The 1s form one staircase: each step touches the next one up/down or left/right, so one DFS sinks all five cells.' },
    { q: 'Why does the DFS set each land cell to <code>0</code> as soon as it reaches it?',
      options: ['To save memory on the grid', 'So the scan and the DFS itself never visit that cell again', 'Because LeetCode expects the grid to end all zeros', 'To sort the islands by size'],
      answer: 1, why: 'Sinking is the visited mark. Without it the DFS would bounce between neighbours forever, and the scan would count the same island again.' },
  ],
  readMore: [{ title: 'Number of Islands', url: 'https://leetcode.com/problems/number-of-islands/' }],
});
