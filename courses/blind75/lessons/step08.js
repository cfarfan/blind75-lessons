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

window.LESSONS.push({
  id: 'clone-graph',
  step: 8,
  title: 'Clone Graph: map every old node to its copy',
  summary: 'Deep-copy a graph that has cycles. A map from each original node to its copy makes DFS stop at nodes it already cloned and wires the copies together.',
  height: 440,
  groups: [
    { id: 'orig', label: 'original', x: 40, y: 60, w: 300, h: 330 },
    { id: 'copy', label: 'clone', x: 620, y: 60, w: 300, h: 330 },
  ],
  nodes: [
    { id: 'o1', label: '1', kind: 'cell', x: 110, y: 135, w: 60 },
    { id: 'o2', label: '2', kind: 'cell', x: 270, y: 135, w: 60 },
    { id: 'o3', label: '3', kind: 'cell', x: 270, y: 320, w: 60 },
    { id: 'o4', label: '4', kind: 'cell', x: 110, y: 320, w: 60 },
    { id: 'n1', label: '1′', kind: 'cell', x: 690, y: 135, w: 60, appear: 1 },
    { id: 'n2', label: '2′', kind: 'cell', x: 850, y: 135, w: 60, appear: 2 },
    { id: 'n3', label: '3′', kind: 'cell', x: 850, y: 320, w: 60, appear: 3 },
    { id: 'n4', label: '4′', kind: 'cell', x: 690, y: 320, w: 60, appear: 3 },
    { id: 'map', label: 'old_to_new', sub: 'map: { }', kind: 'data', icon: 'table', x: 480, y: 228, w: 200, appear: 1 },
  ],
  edges: [
    { id: 'o12', from: 'o1', to: 'o2', oneway: false },
    { id: 'o23', from: 'o2', to: 'o3', oneway: false },
    { id: 'o34', from: 'o3', to: 'o4', oneway: false },
    { id: 'o41', from: 'o4', to: 'o1', oneway: false },
    { id: 'c12', from: 'n1', to: 'n2', oneway: false, appear: 2 },
    { id: 'c23', from: 'n2', to: 'n3', oneway: false, appear: 3 },
    { id: 'c34', from: 'n3', to: 'n4', oneway: false, appear: 3 },
    { id: 'c41', from: 'n4', to: 'n1', oneway: false, appear: 3 },
  ],
  steps: [
    { title: 'The question: copy a graph with cycles',
      text: ['You get node 1 of a connected graph: 1–2, 2–3, 3–4, 4–1. Build a <b>deep copy</b>: four brand-new nodes wired the same way, sharing nothing with the original.',
        'Naively copying "this node, then its neighbours" walks 1 → 2 → 1 → 2… around the cycle forever.'],
      focus: ['o1', 'o2', 'o3', 'o4', 'o12', 'o23', 'o34', 'o41'],
      flows: [{ edge: 'o12', label: 'copy 2', tone: 'bad' }, { edge: 'o12', label: 'copy 1', tone: 'bad', reverse: true, delay: 1.1 }],
      metrics: [{ label: 'Naive recursion', value: 'never ends', tone: 'bad' }] },
    { title: 'Create the copy, then record it',
      text: ['<code>clone(1)</code>: node 1 is not in the map, so create <code>1′</code> and store <code>1 → 1′</code> in a <b>hash map</b> before touching any neighbour.',
        'Storing it first is what breaks the cycle on the way back.'],
      focus: ['o1', 'n1', 'map'], states: { o1: 'pulse', n1: 'good' },
      subs: { map: 'map: { 1→1′ }' }, code: ['init', 'create', 'store'] },
    { title: 'A node already in the map is reused',
      text: ['Node 1\'s first neighbour is 2: <code>clone(2)</code> creates <code>2′</code>. Node 2\'s neighbour 1 is <b>already in the map</b>, so <code>clone(1)</code> returns <code>1′</code> at once. No loop.',
        'Now <code>1′</code> and <code>2′</code> list each other as neighbours.'],
      focus: ['o1', 'o2', 'o12', 'n1', 'n2', 'c12', 'map'], states: { o2: 'pulse', n2: 'good', n1: 'good' },
      flows: [{ edge: 'o12', label: 'clone(2)' }, { edge: 'o12', label: 'in map', tone: 'good', reverse: true, delay: 1.1 }],
      subs: { map: 'map: { 1→1′, 2→2′ }' }, callout: { node: 'map', text: '1 in map → return 1′', below: true },
      code: ['hit', 'loop'] },
    { title: 'DFS finishes the copy',
      text: ['The same moves continue depth-first: 2 → 3 creates <code>3′</code>, 3 → 4 creates <code>4′</code>. Node 4\'s neighbour 1 is in the map, so the walk turns back.',
        'Each <code>clone()</code> call <b>returns the copy</b>, and the caller appends it to its own neighbour list. That is how the edges get wired.'],
      focus: ['o2', 'o3', 'o4', 'o1', 'o23', 'o34', 'o41', 'n1', 'n2', 'n3', 'n4', 'c12', 'c23', 'c34', 'c41', 'map'],
      states: { n1: 'good', n2: 'good', n3: 'good', n4: 'good' },
      flows: [{ edge: 'o23', label: 'clone(3)' }, { edge: 'o34', label: 'clone(4)', delay: 0.9 }, { edge: 'o41', label: 'in map', tone: 'good', delay: 1.8 }],
      subs: { map: 'map: { 1→1′, 2→2′, 3→3′, 4→4′ }' }, code: ['loop', 'ret'] },
    { title: 'One copy per node, one wire per edge',
      text: ['Every node is created once (the map guarantees it) and every neighbour list is walked once. Time is O(V + E).',
        'The map and the call stack hold up to V entries: O(V) space. BFS with the same <b>old → new map</b> works too.'],
      states: { n1: 'good', n2: 'good', n3: 'good', n4: 'good', map: 'good' },
      metrics: [{ label: 'Time', value: 'O(V + E)', tone: 'good' }, { label: 'Space', value: 'O(V)', tone: 'info' }],
      code: ['init', 'hit'], takeaway: 'Copying anything with cycles: map old → new, and store the copy before you recurse.' },
  ],
  code: {
    py: `
class Solution:
    def cloneGraph(self, node: Optional['Node']) -> Optional['Node']:
        old_to_new = {}                             #@init

        def clone(n: 'Node') -> 'Node':
            if n in old_to_new:                     #@hit
                return old_to_new[n]                #@hit
            copy = Node(n.val)                      #@create
            old_to_new[n] = copy                    #@store
            for nb in n.neighbors:                  #@loop
                copy.neighbors.append(clone(nb))    #@loop
            return copy                             #@ret

        return clone(node) if node else None
`,
    ts: `
function cloneGraph(node: _Node | null): _Node | null {
  const oldToNew = new Map<_Node, _Node>();        //@init
  const clone = (n: _Node): _Node => {
    const seen = oldToNew.get(n);                  //@hit
    if (seen) return seen;                         //@hit
    const copy = new _Node(n.val);                 //@create
    oldToNew.set(n, copy);                         //@store
    for (const nb of n.neighbors) {                //@loop
      copy.neighbors.push(clone(nb));              //@loop
    }
    return copy;                                   //@ret
  };
  return node ? clone(node) : null;
}
`,
    js: `
var cloneGraph = function (node) {
  const oldToNew = new Map();                      //@init
  const clone = (n) => {
    if (oldToNew.has(n)) return oldToNew.get(n);   //@hit
    const copy = new _Node(n.val);                 //@create
    oldToNew.set(n, copy);                         //@store
    for (const nb of n.neighbors) {                //@loop
      copy.neighbors.push(clone(nb));              //@loop
    }
    return copy;                                   //@ret
  };
  return node ? clone(node) : null;
};
`,
    java: `
class Solution {
    private final Map<Node, Node> oldToNew = new HashMap<>();   //@init

    public Node cloneGraph(Node node) {
        if (node == null) return null;
        if (oldToNew.containsKey(node)) return oldToNew.get(node);   //@hit
        Node copy = new Node(node.val);                     //@create
        oldToNew.put(node, copy);                           //@store
        for (Node nb : node.neighbors) {                    //@loop
            copy.neighbors.add(cloneGraph(nb));             //@loop
        }
        return copy;                                        //@ret
    }
}
`,
  },
  quiz: [
    { q: 'In <code>clone(n)</code>, you create the copy but store it in the map only <em>after</em> cloning all neighbours. What happens on the graph 1–2?',
      options: ['It works, just slower', 'clone(1) → clone(2) → clone(1) → … never ends', 'It returns the original node 1', 'It copies node 2 twice but finishes'],
      answer: 1, why: 'The map is the visited mark. If 1 is not in it yet when 2 looks back, 2 starts cloning 1 again, and the cycle never stops.' },
    { q: 'A graph has 5 nodes and 7 edges. How many <code>Node</code> objects does a correct clone create?',
      options: ['7', '12', '14', '5'],
      answer: 3, why: 'One copy per original node, no matter how many edges point at it. Edges become neighbour-list entries, not new nodes.' },
  ],
  readMore: [{ title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' }],
});
