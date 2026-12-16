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
      text: ['Call <code>sink(0, 0)</code>. It sets the cell to 0, then calls itself on the four neighbors. That <b>depth-first search</b> reaches <code>(0, 1)</code> and <code>(1, 0)</code>; water and the grid edge stop it.',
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
      text: ['The scan visits every cell once, and each land cell is sunk once and checked by at most 4 neighbors. Time is O(rows × cols).',
        'The DFS call stack can be as deep as the biggest island: O(rows × cols) in the worst case. A <b>BFS queue</b> works the same way.',
        'Python stops at about 1,000 nested calls; the recursive version passes only because LeetCode raises that limit. Elsewhere, use the BFS queue.'],
      metrics: [{ label: 'Time', value: 'O(m × n)', tone: 'good' }, { label: 'Space', value: 'O(m × n)', tone: 'info' }],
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
    cpp: `
class Solution {
    void sink(vector<vector<char>>& grid, int r, int c) {
        if (r < 0 || c < 0 || r >= (int)grid.size() || c >= (int)grid[0].size() || grid[r][c] != '1') return; //@guard
        grid[r][c] = '0';                                   //@sink
        sink(grid, r + 1, c); sink(grid, r - 1, c);         //@spread
        sink(grid, r, c + 1); sink(grid, r, c - 1);         //@spread
    }

public:
    int numIslands(vector<vector<char>>& grid) {
        int count = 0;
        for (int r = 0; r < (int)grid.size(); r++) {        //@loop
            for (int c = 0; c < (int)grid[0].size(); c++) { //@loop
                if (grid[r][c] == '1') {                    //@hit
                    count++;                                //@hit
                    sink(grid, r, c);                       //@hit
                }
            }
        }
        return count;                                       //@end
    }
};
`,
    go: `
func numIslands(grid [][]byte) int {
	rows, cols := len(grid), len(grid[0])
	var sink func(r, c int)
	sink = func(r, c int) {
		if r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] != '1' { //@guard
			return                                                         //@guard
		}
		grid[r][c] = '0'                    //@sink
		sink(r+1, c); sink(r-1, c)          //@spread
		sink(r, c+1); sink(r, c-1)          //@spread
	}
	count := 0
	for r := 0; r < rows; r++ {             //@loop
		for c := 0; c < cols; c++ {         //@loop
			if grid[r][c] == '1' {          //@hit
				count++                     //@hit
				sink(r, c)                  //@hit
			}
		}
	}
	return count                            //@end
}
`,
  },
  quiz: [
    { q: 'Grid rows: 110, 011, 001. How many islands?',
      options: ['3', '2', '1', '5'],
      answer: 2, why: 'The 1s form one staircase: each step touches the next one up/down or left/right, so one DFS sinks all five cells.' },
    { q: 'Why does the DFS set each land cell to 0 as soon as it reaches it?',
      options: ['To save memory on the grid', 'So the scan and the DFS itself never visit that cell again', 'Because LeetCode expects the grid to end all zeros', 'To sort the islands by size'],
      answer: 1, why: 'Sinking is the visited mark. Without it the DFS would bounce between neighbors forever, and the scan would count the same island again.' },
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
        'Naively copying "this node, then its neighbors" walks 1 → 2 → 1 → 2… around the cycle forever.'],
      focus: ['o1', 'o2', 'o3', 'o4', 'o12', 'o23', 'o34', 'o41'],
      flows: [{ edge: 'o12', label: 'copy 2', tone: 'bad' }, { edge: 'o12', label: 'copy 1', tone: 'bad', reverse: true, delay: 1.1 }],
      metrics: [{ label: 'Naive recursion', value: 'never ends', tone: 'bad' }] },
    { title: 'Create the copy, then record it',
      text: ['<code>clone(1)</code>: node 1 is not in the map, so create <code>1′</code> and store <code>1 → 1′</code> in a <b>hash map</b> before touching any neighbor.',
        'Storing it first is what breaks the cycle on the way back.'],
      focus: ['o1', 'n1', 'map'], states: { o1: 'pulse', n1: 'good' },
      subs: { map: 'map: { 1→1′ }' }, code: ['init', 'create', 'store'] },
    { title: 'A node already in the map is reused',
      text: ['Node 1\'s first neighbor is 2: <code>clone(2)</code> creates <code>2′</code>. Node 2\'s neighbor 1 is <b>already in the map</b>, so <code>clone(1)</code> returns <code>1′</code> at once. No loop.',
        'Now <code>1′</code> and <code>2′</code> list each other as neighbors.'],
      focus: ['o1', 'o2', 'o12', 'n1', 'n2', 'c12', 'map'], states: { o2: 'pulse', n2: 'good', n1: 'good' },
      flows: [{ edge: 'o12', label: 'clone(2)', tone: 'info' }, { edge: 'o12', label: 'in map', tone: 'good', reverse: true, delay: 1.1 }],
      subs: { map: 'map: { 1→1′, 2→2′ }' }, callout: { node: 'map', text: '1 in map → return 1′', below: true },
      code: ['hit', 'loop'] },
    { title: 'DFS finishes the copy',
      text: ['The same moves continue depth-first: 2 → 3 creates <code>3′</code>, 3 → 4 creates <code>4′</code>. Node 4\'s neighbor 1 is in the map, so the walk turns back.',
        'Each <code>clone()</code> call <b>returns the copy</b>, and the caller appends it to its own neighbor list. That is how the edges get wired.'],
      focus: ['o2', 'o3', 'o4', 'o1', 'o23', 'o34', 'o41', 'n1', 'n2', 'n3', 'n4', 'c12', 'c23', 'c34', 'c41', 'map'],
      states: { n1: 'good', n2: 'good', n3: 'good', n4: 'good' },
      flows: [{ edge: 'o23', label: 'clone(3)', tone: 'info' }, { edge: 'o34', label: 'clone(4)', delay: 0.9, tone: 'info' }, { edge: 'o41', label: 'in map', tone: 'good', delay: 1.8 }],
      subs: { map: 'map: { 1→1′, 2→2′, 3→3′, 4→4′ }' }, code: ['loop', 'ret'] },
    { title: 'One copy per node, one wire per edge',
      text: ['Every node is created once (the map guarantees it) and every neighbor list is walked once. Time is O(V + E).',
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
    cpp: `
class Solution {
    unordered_map<Node*, Node*> oldToNew;                   //@init

public:
    Node* cloneGraph(Node* node) {
        if (!node) return nullptr;
        if (oldToNew.count(node)) return oldToNew[node];    //@hit
        Node* copy = new Node(node->val);                   //@create
        oldToNew[node] = copy;                              //@store
        for (Node* nb : node->neighbors) {                  //@loop
            copy->neighbors.push_back(cloneGraph(nb));      //@loop
        }
        return copy;                                        //@ret
    }
};
`,
    go: `
func cloneGraph(node *Node) *Node {
	if node == nil {
		return nil
	}
	oldToNew := make(map[*Node]*Node)                       //@init
	var clone func(n *Node) *Node
	clone = func(n *Node) *Node {
		if seen, ok := oldToNew[n]; ok {                    //@hit
			return seen                                     //@hit
		}
		copy := &Node{Val: n.Val}                           //@create
		oldToNew[n] = copy                                  //@store
		for _, nb := range n.Neighbors {                    //@loop
			copy.Neighbors = append(copy.Neighbors, clone(nb)) //@loop
		}
		return copy                                         //@ret
	}
	return clone(node)
}
`,
  },
  quiz: [
    { q: 'In clone(n), you create the copy but store it in the map only after cloning all neighbors. What happens on the graph 1–2?',
      options: ['It works, just slower', 'clone(1) → clone(2) → clone(1) → … never ends', 'It returns the original node 1', 'It copies node 2 twice but finishes'],
      answer: 1, why: 'The map is the visited mark. If 1 is not in it yet when 2 looks back, 2 starts cloning 1 again, and the cycle never stops.' },
    { q: 'A graph has 5 nodes and 7 edges. How many Node objects does a correct clone create?',
      options: ['7', '12', '14', '5'],
      answer: 3, why: 'One copy per original node, no matter how many edges point at it. Edges become neighbor-list entries, not new nodes.' },
  ],
  readMore: [{ title: 'Clone Graph', url: 'https://leetcode.com/problems/clone-graph/' }],
});

window.LESSONS.push({
  id: 'pacific-atlantic-water-flow',
  step: 8,
  title: 'Pacific Atlantic Water Flow: climb up from each ocean',
  summary: 'Find the cells whose rain can reach both oceans. Instead of pouring water downhill from every cell, flood uphill from each ocean once and keep the cells both floods reach.',
  height: 430,
  groups: [{ id: 'grid', label: 'heights', x: 50, y: 60, w: 340, h: 330 }],
  nodes: [
    { id: 'a0', label: '1', tag: 'P', kind: 'cell', x: 120, y: 125, w: 60 },
    { id: 'a1', label: '2', tag: 'P', kind: 'cell', x: 220, y: 125, w: 60 },
    { id: 'a2', label: '3', tag: 'P·A', kind: 'cell', x: 320, y: 125, w: 60 },
    { id: 'b0', label: '5', tag: 'P', kind: 'cell', x: 120, y: 225, w: 60 },
    { id: 'b1', label: '6', tag: '', kind: 'cell', x: 220, y: 225, w: 60 },
    { id: 'b2', label: '4', tag: 'A', kind: 'cell', x: 320, y: 225, w: 60 },
    { id: 'c0', label: '2', tag: 'P·A', kind: 'cell', x: 120, y: 325, w: 60 },
    { id: 'c1', label: '1', tag: 'A', kind: 'cell', x: 220, y: 325, w: 60 },
    { id: 'c2', label: '3', tag: 'A', kind: 'cell', x: 320, y: 325, w: 60 },
    { id: 'pac', label: 'pacific', sub: 'reached: 0 cells', kind: 'data', icon: 'wave', x: 690, y: 110, w: 260, appear: 1 },
    { id: 'atl', label: 'atlantic', sub: 'reached: 0 cells', kind: 'data', icon: 'wave', x: 690, y: 230, w: 260, appear: 2 },
    { id: 'res', label: 'both oceans', sub: ' ', kind: 'metric', icon: 'check', x: 690, y: 350, w: 260, appear: 3 },
  ],
  edges: [
    { id: 'p0', from: 'a0', to: 'b0', appear: 1, hide: 2 },
    { id: 'p1', from: 'a1', to: 'b1', appear: 1, hide: 2 },
    { id: 'p2', from: 'a2', to: 'b2', appear: 1, hide: 2 },
    { id: 'px', from: 'c0', to: 'c1', dashed: true, appear: 1, hide: 2 },
    { id: 'q0', from: 'c0', to: 'b0', appear: 2, hide: 3 },
    { id: 'q1', from: 'c1', to: 'b1', appear: 2, hide: 3 },
    { id: 'q2', from: 'c2', to: 'b2', appear: 2, hide: 3 },
    { id: 'qx', from: 'a2', to: 'a1', dashed: true, appear: 2, hide: 3 },
  ],
  steps: [
    { title: 'The question: where can rain reach both oceans?',
      text: ['Each cell holds a height. Water flows to a neighbor that is <b>lower or equal</b>. The Pacific touches the top and left edges (P), the Atlantic the bottom and right (A). Which cells can drain into both?',
        'Pouring water from every cell repeats a whole search per cell: O((m × n)²).'],
      focus: ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'c0', 'c1', 'c2'],
      metrics: [{ label: 'Search per cell', value: 'O((m × n)²)', tone: 'bad' }] },
    { title: 'Reverse it: climb up from the Pacific',
      text: ['Turn the flow around. Start at every P cell and walk to neighbors that are <b>higher or equal</b>: if water can run down that path, you can climb up it.',
        '<code>1 → 5</code>, <code>2 → 6</code>, <code>3 → 4</code> climb. <code>2 → 1</code> on the bottom row goes down, so it stops.'],
      focus: ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'c0', 'c1', 'p0', 'p1', 'p2', 'px', 'pac'],
      states: { a0: 'warn', a1: 'warn', a2: 'warn', b0: 'warn', b1: 'warn', b2: 'warn', c0: 'warn', c1: 'bad' },
      flows: [{ edge: 'p0', label: 'climb', tone: 'warn' }, { edge: 'p1', tone: 'warn' }, { edge: 'p2', tone: 'warn' }, { edge: 'px', tone: 'bad', delay: 1 }],
      subs: { pac: 'reached: 7 cells' }, code: ['pac', 'guard', 'mark', 'up'] },
    { title: 'Same climb from the Atlantic',
      text: ['Run the same <b>DFS</b> from every A cell with its own visited set. <code>2 → 5</code>, <code>1 → 6</code>, <code>3 → 4</code> climb.',
        'On the top row <code>3 → 2</code> goes down, so the Atlantic never reaches the 1 and the 2 in the top-left.'],
      focus: ['c0', 'c1', 'c2', 'b0', 'b1', 'b2', 'a2', 'a1', 'a0', 'q0', 'q1', 'q2', 'qx', 'atl'],
      states: { c0: 'warn', c1: 'warn', c2: 'warn', b0: 'warn', b1: 'warn', b2: 'warn', a2: 'warn', a1: 'bad', a0: 'bad' },
      flows: [{ edge: 'q0', label: 'climb', tone: 'warn' }, { edge: 'q1', tone: 'warn' }, { edge: 'q2', tone: 'warn' }, { edge: 'qx', tone: 'bad', delay: 1 }],
      subs: { atl: 'reached: 7 cells' }, code: ['atl', 'guard', 'mark', 'up'] },
    { title: 'Keep the cells both floods reached',
      text: ['A cell in both visited sets drains into both oceans. That is the <b>intersection</b>: 5 cells.',
        'The two top-left cells are Pacific only; the two bottom cells at heights 1 and 3 are Atlantic only.'],
      focus: ['a2', 'b0', 'b1', 'b2', 'c0', 'pac', 'atl', 'res'],
      states: { a2: 'good', b0: 'good', b1: 'good', b2: 'good', c0: 'good', res: 'good' },
      subs: { res: '(0,2) (1,0) (1,1) (1,2) (2,0)' }, metrics: [{ label: 'Answer', value: '5 cells', tone: 'good' }], code: ['both'] },
    { title: 'Two floods, each cell visited at most twice',
      text: ['Each search marks a cell once, so the two searches together touch every cell at most twice. Time is O(m × n), and the two visited grids take O(m × n) space.',
        'Asking "who can reach X?" is often easier backwards: start a <b>multi-source search</b> from X.',
        'The Python DFS can recurse m × n deep, past Python\'s default limit of about 1,000 calls; it passes because LeetCode raises that limit.'],
      metrics: [{ label: 'Time', value: 'O(m × n)', tone: 'good' }, { label: 'Space', value: 'O(m × n)', tone: 'info' }],
      code: ['pac', 'atl'], takeaway: 'Many sources, one target? Search backwards from the target, once.' },
  ],
  code: {
    py: `
class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        rows, cols = len(heights), len(heights[0])
        pac, atl = set(), set()

        def climb(r: int, c: int, seen: set, prev: int) -> None:
            if (r < 0 or c < 0 or r >= rows or c >= cols
                    or (r, c) in seen or heights[r][c] < prev):  #@guard
                return                                          #@guard
            seen.add((r, c))                                    #@mark
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):   #@up
                climb(r + dr, c + dc, seen, heights[r][c])      #@up

        for c in range(cols):
            climb(0, c, pac, 0)                                 #@pac
            climb(rows - 1, c, atl, 0)                          #@atl
        for r in range(rows):
            climb(r, 0, pac, 0)                                 #@pac
            climb(r, cols - 1, atl, 0)                          #@atl
        return [[r, c] for r in range(rows) for c in range(cols)
                if (r, c) in pac and (r, c) in atl]             #@both
`,
    ts: `
function pacificAtlantic(heights: number[][]): number[][] {
  const rows = heights.length, cols = heights[0].length;
  const pac = heights.map(row => row.map(() => false));
  const atl = heights.map(row => row.map(() => false));
  const climb = (r: number, c: number, seen: boolean[][], prev: number): void => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || seen[r][c] || heights[r][c] < prev) return;  //@guard
    seen[r][c] = true;                                          //@mark
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) //@up
      climb(r + dr, c + dc, seen, heights[r][c]);               //@up
  };
  for (let c = 0; c < cols; c++) {
    climb(0, c, pac, 0);                                        //@pac
    climb(rows - 1, c, atl, 0);                                 //@atl
  }
  for (let r = 0; r < rows; r++) {
    climb(r, 0, pac, 0);                                        //@pac
    climb(r, cols - 1, atl, 0);                                 //@atl
  }
  const res: number[][] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (pac[r][c] && atl[r][c]) res.push([r, c]);  //@both
  return res;
}
`,
    js: `
var pacificAtlantic = function (heights) {
  const rows = heights.length, cols = heights[0].length;
  const pac = heights.map(row => row.map(() => false));
  const atl = heights.map(row => row.map(() => false));
  const climb = (r, c, seen, prev) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols || seen[r][c] || heights[r][c] < prev) return;  //@guard
    seen[r][c] = true;                                          //@mark
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) //@up
      climb(r + dr, c + dc, seen, heights[r][c]);               //@up
  };
  for (let c = 0; c < cols; c++) {
    climb(0, c, pac, 0);                                        //@pac
    climb(rows - 1, c, atl, 0);                                 //@atl
  }
  for (let r = 0; r < rows; r++) {
    climb(r, 0, pac, 0);                                        //@pac
    climb(r, cols - 1, atl, 0);                                 //@atl
  }
  const res = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (pac[r][c] && atl[r][c]) res.push([r, c]);  //@both
  return res;
};
`,
    java: `
class Solution {
    private int[][] h;

    public List<List<Integer>> pacificAtlantic(int[][] heights) {
        h = heights;
        int rows = h.length, cols = h[0].length;
        boolean[][] pac = new boolean[rows][cols], atl = new boolean[rows][cols];
        for (int c = 0; c < cols; c++) {
            climb(0, c, pac, 0);                                //@pac
            climb(rows - 1, c, atl, 0);                         //@atl
        }
        for (int r = 0; r < rows; r++) {
            climb(r, 0, pac, 0);                                //@pac
            climb(r, cols - 1, atl, 0);                         //@atl
        }
        List<List<Integer>> res = new ArrayList<>();
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (pac[r][c] && atl[r][c]) res.add(List.of(r, c));   //@both
        return res;
    }

    private void climb(int r, int c, boolean[][] seen, int prev) {
        if (r < 0 || c < 0 || r >= h.length || c >= h[0].length || seen[r][c] || h[r][c] < prev) return;  //@guard
        seen[r][c] = true;                                      //@mark
        climb(r + 1, c, seen, h[r][c]); climb(r - 1, c, seen, h[r][c]);   //@up
        climb(r, c + 1, seen, h[r][c]); climb(r, c - 1, seen, h[r][c]);   //@up
    }
}
`,
    cpp: `
class Solution {
    void climb(const vector<vector<int>>& h, int r, int c, vector<vector<bool>>& seen, int prev) {
        if (r < 0 || c < 0 || r >= (int)h.size() || c >= (int)h[0].size() || seen[r][c] || h[r][c] < prev) return; //@guard
        seen[r][c] = true;                                              //@mark
        climb(h, r + 1, c, seen, h[r][c]); climb(h, r - 1, c, seen, h[r][c]); //@up
        climb(h, r, c + 1, seen, h[r][c]); climb(h, r, c - 1, seen, h[r][c]); //@up
    }

public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int rows = heights.size(), cols = heights[0].size();
        vector<vector<bool>> pac(rows, vector<bool>(cols)), atl(rows, vector<bool>(cols));
        for (int c = 0; c < cols; c++) {
            climb(heights, 0, c, pac, 0);                               //@pac
            climb(heights, rows - 1, c, atl, 0);                        //@atl
        }
        for (int r = 0; r < rows; r++) {
            climb(heights, r, 0, pac, 0);                               //@pac
            climb(heights, r, cols - 1, atl, 0);                        //@atl
        }
        vector<vector<int>> res;
        for (int r = 0; r < rows; r++)
            for (int c = 0; c < cols; c++)
                if (pac[r][c] && atl[r][c]) res.push_back({r, c});      //@both
        return res;
    }
};
`,
    go: `
func pacificAtlantic(heights [][]int) [][]int {
	rows, cols := len(heights), len(heights[0])
	pac := make([][]bool, rows)
	atl := make([][]bool, rows)
	for r := 0; r < rows; r++ {
		pac[r] = make([]bool, cols)
		atl[r] = make([]bool, cols)
	}
	var climb func(r, c int, seen [][]bool, prev int)
	climb = func(r, c int, seen [][]bool, prev int) {
		if r < 0 || c < 0 || r >= rows || c >= cols || seen[r][c] || heights[r][c] < prev { //@guard
			return                                                                          //@guard
		}
		seen[r][c] = true                                               //@mark
		climb(r+1, c, seen, heights[r][c]); climb(r-1, c, seen, heights[r][c]) //@up
		climb(r, c+1, seen, heights[r][c]); climb(r, c-1, seen, heights[r][c]) //@up
	}
	for c := 0; c < cols; c++ {
		climb(0, c, pac, 0)                                             //@pac
		climb(rows-1, c, atl, 0)                                        //@atl
	}
	for r := 0; r < rows; r++ {
		climb(r, 0, pac, 0)                                             //@pac
		climb(r, cols-1, atl, 0)                                        //@atl
	}
	var res [][]int
	for r := 0; r < rows; r++ {
		for c := 0; c < cols; c++ {
			if pac[r][c] && atl[r][c] {                                 //@both
				res = append(res, []int{r, c})                          //@both
			}
		}
	}
	return res
}
`,
  },
  quiz: [
    { q: 'Heights [[5, 1], [1, 5]]. Which cells reach both oceans?',
      options: ['All four', 'Only (0,0) and (1,1)', 'Only (0,1) and (1,0)', 'None'],
      answer: 0, why: 'In a 2 × 2 grid the two 1s each touch a P edge and an A edge, and the 5s can drain down into either 1. Every cell reaches both oceans.' },
    { q: 'Why climb up from the oceans instead of letting water run down from each cell?',
      options: ['Climbing up visits fewer neighbors per cell', 'Two searches cover every cell, instead of one search per cell', 'Water running down can loop forever', 'Otherwise the heights must be sorted first'],
      answer: 1, why: 'There are only two targets but m × n starting cells. Searching backwards from the two targets shares all the work: O(m × n) in total.' },
  ],
  readMore: [{ title: 'Pacific Atlantic Water Flow', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' }],
});

window.LESSONS.push({
  id: 'course-schedule',
  step: 8,
  title: 'Course Schedule: take what has no prerequisites left',
  summary: 'Decide whether all courses can be finished. Count each course\'s missing prerequisites, keep taking the ones at zero, and a cycle shows up as courses that never get there.',
  height: 440,
  groups: [{ id: 'g', label: 'prerequisite → course', x: 40, y: 50, w: 520, h: 350 }],
  nodes: [
    { id: 'n0', label: '0', sub: ' ', kind: 'cell', x: 120, y: 225, w: 80 },
    { id: 'n1', label: '1', sub: ' ', kind: 'cell', x: 300, y: 120, w: 80 },
    { id: 'n2', label: '2', sub: ' ', kind: 'cell', x: 300, y: 330, w: 80 },
    { id: 'n3', label: '3', sub: ' ', kind: 'cell', x: 480, y: 225, w: 80 },
    { id: 'queue', label: 'queue', sub: '[ ]', kind: 'data', icon: 'queue', x: 760, y: 130, w: 260, appear: 1 },
    { id: 'taken', label: 'taken', sub: '0 of 4', kind: 'metric', icon: 'sum', x: 760, y: 280, w: 260, appear: 1 },
  ],
  edges: [
    { id: 'e01', from: 'n0', to: 'n1' },
    { id: 'e02', from: 'n0', to: 'n2' },
    { id: 'e13', from: 'n1', to: 'n3' },
    { id: 'e23', from: 'n2', to: 'n3' },
    { id: 'e31', from: 'n3', to: 'n1', bend: 50, dashed: true, appear: 4, hide: 5 },
  ],
  steps: [
    { title: 'The question: can you take every course?',
      text: ['There are 4 courses. A pair <code>[a, b]</code> means "take <code>b</code> before <code>a</code>", drawn as an arrow b → a. Here: 0 before 1 and 2, both before 3. Can you finish all of them?',
        'Only a <b>cycle</b> makes it impossible. Trying every order would cost n!.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'e01', 'e02', 'e13', 'e23'],
      metrics: [{ label: 'Try every order', value: 'n!', tone: 'bad' }] },
    { title: 'Count what each course still needs',
      text: ['For each course, count its arrows coming in: its <b>in-degree</b>, the prerequisites not taken yet. Course 3 needs 2, courses 1 and 2 need 1, course 0 needs none.',
        'Every course at 0 can be taken right now, so it goes into a queue.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'queue'], states: { n0: 'pulse' },
      subs: { n0: 'in: 0', n1: 'in: 1', n2: 'in: 1', n3: 'in: 2', queue: '[0]' }, code: ['build', 'seed'] },
    { title: 'Take a course, unlock what follows',
      text: ['Pop 0 and take it: <code>taken = 1</code>. Each arrow out of 0 removes one missing prerequisite, so courses 1 and 2 drop to 0.',
        'A course whose count hits 0 joins the queue. This is <b>Kahn\'s algorithm</b> for a topological order.'],
      focus: ['n0', 'n1', 'n2', 'e01', 'e02', 'queue', 'taken'], states: { n0: 'good', n1: 'pulse', n2: 'pulse' },
      flows: [{ edge: 'e01', label: '−1', tone: 'info' }, { edge: 'e02', label: '−1', tone: 'info' }],
      subs: { n1: 'in: 0', n2: 'in: 0', queue: '[1, 2]', taken: '1 of 4' }, code: ['take', 'relax'] },
    { title: 'Keep going until the queue is empty',
      text: ['Take 1: course 3 drops to 1. Take 2: course 3 drops to 0 and joins the queue. Take 3: nothing left to unlock.',
        '<code>taken = 4</code> equals the number of courses, so the answer is <b>true</b>.'],
      focus: ['n1', 'n2', 'n3', 'e13', 'e23', 'queue', 'taken'], states: { n0: 'good', n1: 'good', n2: 'good', n3: 'good', taken: 'good' },
      flows: [{ edge: 'e13', label: '−1', tone: 'info' }, { edge: 'e23', label: '−1', delay: 0.9, tone: 'info' }],
      subs: { n3: 'in: 0', queue: '[ ]', taken: '4 of 4' }, metrics: [{ label: 'canFinish', value: 'true', tone: 'good' }], code: ['take', 'relax', 'end'] },
    { title: 'A cycle never reaches zero',
      text: ['Now add "take 3 before 1". Course 1 waits for 3 and course 3 waits for 1. After 0 and 2, both still have a count of 1 and the queue is empty.',
        '<code>taken = 2 &lt; 4</code>: the courses left over are stuck in a <b>cycle</b>, so the answer is false.'],
      focus: ['n1', 'n3', 'e13', 'e31', 'taken'], states: { n0: 'good', n2: 'good', n1: 'bad', n3: 'bad', taken: 'bad' },
      flows: [{ edge: 'e31', tone: 'bad' }, { edge: 'e13', tone: 'bad', delay: 0.8 }],
      subs: { n1: 'in: 1', n3: 'in: 1', queue: '[ ]', taken: '2 of 4' },
      metrics: [{ label: 'canFinish', value: 'false', tone: 'bad' }], code: ['end'] },
    { title: 'Every course and arrow handled once',
      text: ['Building the lists and counts reads each prerequisite once. Each course enters the queue at most once and each arrow is crossed once: O(V + E) time, O(V + E) space for the lists.',
        'The same counts give a valid course order: the order courses leave the queue, a <b>topological sort</b>.'],
      metrics: [{ label: 'Time', value: 'O(V + E)', tone: 'good' }, { label: 'Space', value: 'O(V + E)', tone: 'info' }],
      code: ['build', 'relax'], takeaway: 'Dependencies? Count the in-degrees and peel off the zeros; leftovers mean a cycle.' },
  ],
  code: {
    py: `
class Solution:
    def canFinish(self, numCourses: int, prerequisites: List[List[int]]) -> bool:
        after = [[] for _ in range(numCourses)]
        indeg = [0] * numCourses
        for course, pre in prerequisites:                   #@build
            after[pre].append(course)                       #@build
            indeg[course] += 1                              #@build
        queue = deque(c for c in range(numCourses) if indeg[c] == 0)  #@seed
        taken = 0
        while queue:
            c = queue.popleft()                             #@take
            taken += 1                                      #@take
            for nxt in after[c]:                            #@relax
                indeg[nxt] -= 1                             #@relax
                if indeg[nxt] == 0:                         #@relax
                    queue.append(nxt)                       #@relax
        return taken == numCourses                          #@end
`,
    ts: `
function canFinish(numCourses: number, prerequisites: number[][]): boolean {
  const after: number[][] = Array.from({ length: numCourses }, () => []);
  const indeg: number[] = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {      //@build
    after[pre].push(course);                        //@build
    indeg[course]++;                                //@build
  }
  const queue: number[] = [];
  for (let c = 0; c < numCourses; c++) if (indeg[c] === 0) queue.push(c);  //@seed
  let taken = 0;
  while (taken < queue.length) {
    const c = queue[taken++];                       //@take
    for (const nxt of after[c]) {                   //@relax
      if (--indeg[nxt] === 0) queue.push(nxt);      //@relax
    }
  }
  return taken === numCourses;                      //@end
}
`,
    js: `
var canFinish = function (numCourses, prerequisites) {
  const after = Array.from({ length: numCourses }, () => []);
  const indeg = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {      //@build
    after[pre].push(course);                        //@build
    indeg[course]++;                                //@build
  }
  const queue = [];
  for (let c = 0; c < numCourses; c++) if (indeg[c] === 0) queue.push(c);  //@seed
  let taken = 0;
  while (taken < queue.length) {
    const c = queue[taken++];                       //@take
    for (const nxt of after[c]) {                   //@relax
      if (--indeg[nxt] === 0) queue.push(nxt);      //@relax
    }
  }
  return taken === numCourses;                      //@end
};
`,
    java: `
class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) after.add(new ArrayList<>());
        int[] indeg = new int[numCourses];
        for (int[] p : prerequisites) {                     //@build
            after.get(p[1]).add(p[0]);                      //@build
            indeg[p[0]]++;                                  //@build
        }
        Deque<Integer> queue = new ArrayDeque<>();
        for (int c = 0; c < numCourses; c++) if (indeg[c] == 0) queue.add(c);  //@seed
        int taken = 0;
        while (!queue.isEmpty()) {
            int c = queue.poll();                           //@take
            taken++;                                        //@take
            for (int nxt : after.get(c))                    //@relax
                if (--indeg[nxt] == 0) queue.add(nxt);      //@relax
        }
        return taken == numCourses;                         //@end
    }
}
`,
    cpp: `
class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
        vector<vector<int>> after(numCourses);
        vector<int> indeg(numCourses, 0);
        for (const auto& p : prerequisites) {               //@build
            after[p[1]].push_back(p[0]);                    //@build
            indeg[p[0]]++;                                  //@build
        }
        queue<int> q;
        for (int c = 0; c < numCourses; c++) if (indeg[c] == 0) q.push(c); //@seed
        int taken = 0;
        while (!q.empty()) {
            int c = q.front(); q.pop();                     //@take
            taken++;                                        //@take
            for (int nxt : after[c])                        //@relax
                if (--indeg[nxt] == 0) q.push(nxt);         //@relax
        }
        return taken == numCourses;                         //@end
    }
};
`,
    go: `
func canFinish(numCourses int, prerequisites [][]int) bool {
	after := make([][]int, numCourses)
	indeg := make([]int, numCourses)
	for _, p := range prerequisites {                       //@build
		after[p[1]] = append(after[p[1]], p[0])             //@build
		indeg[p[0]]++                                       //@build
	}
	var queue []int
	for c := 0; c < numCourses; c++ {
		if indeg[c] == 0 {                                  //@seed
			queue = append(queue, c)                        //@seed
		}
	}
	taken := 0
	for len(queue) > 0 {
		c := queue[0]                                       //@take
		queue = queue[1:]                                   //@take
		taken++                                             //@take
		for _, nxt := range after[c] {                      //@relax
			indeg[nxt]--                                    //@relax
			if indeg[nxt] == 0 {                            //@relax
				queue = append(queue, nxt)                  //@relax
			}
		}
	}
	return taken == numCourses                              //@end
}
`,
  },
  quiz: [
    { q: '3 courses, prerequisites [[1, 0], [2, 1], [0, 2]]. What does Kahn\'s algorithm return, and why?',
      options: ['true: every course has exactly one prerequisite', 'false: no course starts at in-degree 0, so nothing is ever taken', 'true: the queue starts with course 0', 'false: there are as many pairs as courses'],
      answer: 1, why: '0 → 1 → 2 → 0 is a cycle, so every course waits for another. The queue starts empty and taken stays 0.' },
    { q: 'Course 5 has in-degree 3. When does it join the queue?',
      options: ['Right away, since it has prerequisites', 'After any one of its prerequisites is taken', 'After all 3 of its prerequisites are taken', 'Only at the very end'],
      answer: 2, why: 'Each taken prerequisite lowers the count by one. A course is ready only when its count hits 0.' },
  ],
  readMore: [{ title: 'Course Schedule', url: 'https://leetcode.com/problems/course-schedule/' }],
});

window.LESSONS.push({
  id: 'number-of-connected-components-in-an-undirected-graph',
  step: 8,
  title: 'Number of Connected Components: merge groups with union-find',
  summary: 'Count the separate pieces of an undirected graph. Union-find starts with every node alone and subtracts one each time an edge joins two different groups.',
  height: 440,
  groups: [{ id: 'g', label: 'n = 6, edges', x: 40, y: 60, w: 600, h: 330 }],
  nodes: [
    { id: 'v0', label: '0', sub: ' ', kind: 'cell', x: 120, y: 140, w: 76 },
    { id: 'v1', label: '1', sub: ' ', kind: 'cell', x: 300, y: 140, w: 76 },
    { id: 'v2', label: '2', sub: ' ', kind: 'cell', x: 210, y: 310, w: 76 },
    { id: 'v3', label: '3', sub: ' ', kind: 'cell', x: 430, y: 140, w: 76 },
    { id: 'v4', label: '4', sub: ' ', kind: 'cell', x: 430, y: 310, w: 76 },
    { id: 'v5', label: '5', sub: ' ', kind: 'cell', x: 570, y: 225, w: 76 },
    { id: 'count', label: 'components', sub: 'count = 6', kind: 'metric', icon: 'sum', x: 810, y: 130, w: 220 },
    { id: 'rule', label: 'union(a, b)', sub: 'different roots: link, count − 1; same root: skip', kind: 'note', x: 810, y: 300, w: 230, appear: 1 },
  ],
  edges: [
    { id: 'e01', from: 'v0', to: 'v1', oneway: false },
    { id: 'e12', from: 'v1', to: 'v2', oneway: false },
    { id: 'e34', from: 'v3', to: 'v4', oneway: false },
    { id: 'e20', from: 'v2', to: 'v0', oneway: false },
  ],
  steps: [
    { title: 'The question: how many separate pieces?',
      text: ['6 nodes, undirected edges <code>0–1</code>, <code>1–2</code>, <code>3–4</code>, <code>2–0</code>. A <b>connected component</b> is a group where every node can reach every other. How many are there?',
        'Before reading any edge, each node is its own piece: 6. Each edge can only merge two pieces or change nothing.'],
      focus: ['v0', 'v1', 'v2', 'v3', 'v4', 'v5', 'e01', 'e12', 'e34', 'e20', 'count'],
      metrics: [{ label: 'Components', value: '?' }] },
    { title: 'Every node starts as its own root',
      text: ['<b>Union-find</b> stores one parent per node. A node whose parent is itself is a root, the name of its group. At the start every node is a root and <code>count = 6</code>.',
        '<code>find(x)</code> follows parents up to the root.'],
      focus: ['v0', 'v1', 'v2', 'v3', 'v4', 'v5', 'count', 'rule'],
      subs: { v0: 'p: 0', v1: 'p: 1', v2: 'p: 2', v3: 'p: 3', v4: 'p: 4', v5: 'p: 5' }, code: ['init', 'find'] },
    { title: 'Edge 0–1 joins two groups',
      text: ['<code>find(0) = 0</code>, <code>find(1) = 1</code>: different roots, so these were two groups. Point 1\'s root at 0 and <b>subtract one</b>: <code>count = 5</code>.'],
      focus: ['v0', 'v1', 'e01', 'count', 'rule'], states: { v0: 'good', v1: 'good' },
      flows: [{ edge: 'e01', label: 'union', reverse: true, tone: 'info' }],
      subs: { v1: 'p: 0', count: 'count = 5' }, code: ['union', 'merge'] },
    { title: 'Merge 1–2, then 3–4',
      text: ['<code>find(1)</code> climbs to root 0; <code>find(2) = 2</code>. Different, so 2 now points at 0: <code>count = 4</code>. Then 3–4: 4 points at 3, <code>count = 3</code>.',
        'Each group is a small tree named by its <b>root</b>.'],
      focus: ['v1', 'v2', 'v3', 'v4', 'e12', 'e34', 'count'], states: { v0: 'good', v1: 'good', v2: 'good', v3: 'warn', v4: 'warn' },
      flows: [{ edge: 'e12', label: 'union', reverse: true, tone: 'info' }, { edge: 'e34', label: 'union', reverse: true, delay: 0.9, tone: 'info' }],
      subs: { v2: 'p: 0', v4: 'p: 3', count: 'count = 3' }, code: ['find', 'merge'] },
    { title: 'Edge 2–0 is inside one group',
      text: ['<code>find(2) = 0</code> and <code>find(0) = 0</code>: the <b>same root</b>, so this edge closes a loop and merges nothing. Skip it.',
        'No edges left. Node 5 never joined anyone. The answer is <code>count = 3</code>.'],
      focus: ['v2', 'v0', 'e20', 'v5', 'count'], states: { v0: 'good', v1: 'good', v2: 'good', v3: 'warn', v4: 'warn', v5: 'pulse', count: 'good' },
      flows: [{ edge: 'e20', tone: 'info' }],
      callout: { node: 'v2', text: 'find(2) = find(0) = 0 → skip', below: true },
      metrics: [{ label: 'Components', value: '3', tone: 'good' }], code: ['union', 'end'] },
    { title: 'A few parent hops per edge',
      text: ['Each edge costs two <code>find</code> calls. <b>Path halving</b> (pointing a node at its grandparent while climbing) keeps the trees flat, so a find costs O(log V) amortized, and nearly O(1) if you also link the smaller tree under the bigger one.',
        'Space is the parent array: O(V).'],
      metrics: [{ label: 'Time', value: 'O(V + E log V)', tone: 'good' }, { label: 'Space', value: 'O(V)', tone: 'info' }],
      code: ['find'], takeaway: 'Counting groups as edges arrive: union-find, count − 1 on every real merge.' },
  ],
  code: {
    py: `
class Solution:
    def countComponents(self, n: int, edges: List[List[int]]) -> int:
        parent = list(range(n))                     #@init
        count = n                                   #@init

        def find(x: int) -> int:
            while parent[x] != x:                   #@find
                parent[x] = parent[parent[x]]       #@find
                x = parent[x]                       #@find
            return x                                #@find

        for a, b in edges:
            ra, rb = find(a), find(b)               #@union
            if ra != rb:                            #@merge
                parent[rb] = ra                     #@merge
                count -= 1                          #@merge
        return count                                #@end
`,
    ts: `
function countComponents(n: number, edges: number[][]): number {
  const parent = Array.from({ length: n }, (_, i) => i);   //@init
  let count = n;                                           //@init
  const find = (x: number): number => {
    while (parent[x] !== x) {                              //@find
      parent[x] = parent[parent[x]];                       //@find
      x = parent[x];                                       //@find
    }
    return x;                                              //@find
  };
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);                      //@union
    if (ra !== rb) {                                       //@merge
      parent[rb] = ra;                                     //@merge
      count--;                                             //@merge
    }
  }
  return count;                                            //@end
}
`,
    js: `
var countComponents = function (n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);   //@init
  let count = n;                                           //@init
  const find = (x) => {
    while (parent[x] !== x) {                              //@find
      parent[x] = parent[parent[x]];                       //@find
      x = parent[x];                                       //@find
    }
    return x;                                              //@find
  };
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);                      //@union
    if (ra !== rb) {                                       //@merge
      parent[rb] = ra;                                     //@merge
      count--;                                             //@merge
    }
  }
  return count;                                            //@end
};
`,
    java: `
class Solution {
    private int[] parent;

    public int countComponents(int n, int[][] edges) {
        parent = new int[n];                                //@init
        for (int i = 0; i < n; i++) parent[i] = i;          //@init
        int count = n;                                      //@init
        for (int[] e : edges) {
            int ra = find(e[0]), rb = find(e[1]);           //@union
            if (ra != rb) {                                 //@merge
                parent[rb] = ra;                            //@merge
                count--;                                    //@merge
            }
        }
        return count;                                       //@end
    }

    private int find(int x) {
        while (parent[x] != x) {                            //@find
            parent[x] = parent[parent[x]];                  //@find
            x = parent[x];                                  //@find
        }
        return x;                                           //@find
    }
}
`,
    cpp: `
class Solution {
    vector<int> parent;

    int find(int x) {
        while (parent[x] != x) {                            //@find
            parent[x] = parent[parent[x]];                  //@find
            x = parent[x];                                  //@find
        }
        return x;                                           //@find
    }

public:
    int countComponents(int n, vector<vector<int>>& edges) {
        parent.resize(n);                                   //@init
        iota(parent.begin(), parent.end(), 0);              //@init
        int count = n;                                      //@init
        for (const auto& e : edges) {
            int ra = find(e[0]), rb = find(e[1]);           //@union
            if (ra != rb) {                                 //@merge
                parent[rb] = ra;                            //@merge
                count--;                                    //@merge
            }
        }
        return count;                                       //@end
    }
};
`,
    go: `
func countComponents(n int, edges [][]int) int {
	parent := make([]int, n)                                //@init
	for i := 0; i < n; i++ {                                //@init
		parent[i] = i                                       //@init
	}
	count := n                                              //@init
	find := func(x int) int {
		for parent[x] != x {                                //@find
			parent[x] = parent[parent[x]]                   //@find
			x = parent[x]                                   //@find
		}
		return x                                            //@find
	}
	for _, e := range edges {
		ra, rb := find(e[0]), find(e[1])                    //@union
		if ra != rb {                                       //@merge
			parent[rb] = ra                                 //@merge
			count--                                         //@merge
		}
	}
	return count                                            //@end
}
`,
  },
  quiz: [
    { q: 'n = 5, edges [[0, 1], [2, 3], [1, 0]]. What does the function return?',
      options: ['2', '3', '4', '5'],
      answer: 1, why: 'Start at 5. 0–1 merges (4), 2–3 merges (3), and 1–0 finds the same root, so it is skipped. Groups: {0,1}, {2,3}, {4}.' },
    { q: 'A graph has 10 nodes and 4 edges, and no edge ever lands inside an existing group. How many components?',
      options: ['4', '10', '14', '6'],
      answer: 3, why: 'Every merging edge removes exactly one component: 10 − 4 = 6. Redundant edges would remove nothing.' },
  ],
  readMore: [{ title: 'Number of Connected Components in an Undirected Graph', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' }],
});

window.LESSONS.push({
  id: 'graph-valid-tree',
  step: 8,
  title: 'Graph Valid Tree: n − 1 edges and no cycle',
  summary: 'Decide whether some undirected edges form one tree. Check the edge count first, then let union-find catch any edge that closes a loop.',
  height: 440,
  groups: [{ id: 'g', label: 'n = 5', x: 40, y: 60, w: 600, h: 330 }],
  nodes: [
    { id: 'v0', label: '0', sub: ' ', kind: 'cell', x: 120, y: 140, w: 76 },
    { id: 'v1', label: '1', sub: ' ', kind: 'cell', x: 320, y: 140, w: 76 },
    { id: 'v2', label: '2', sub: ' ', kind: 'cell', x: 220, y: 310, w: 76 },
    { id: 'v3', label: '3', sub: ' ', kind: 'cell', x: 430, y: 310, w: 76 },
    { id: 'v4', label: '4', sub: ' ', kind: 'cell', x: 560, y: 160, w: 76 },
    { id: 'edges', label: 'edge count', sub: '4 edges, n − 1 = 4', kind: 'metric', icon: 'sum', x: 810, y: 130, w: 230, appear: 1 },
    { id: 'groups', label: 'groups', sub: '5 roots', kind: 'data', icon: 'layers', x: 810, y: 290, w: 230, appear: 2 },
  ],
  edges: [
    { id: 'e01', from: 'v0', to: 'v1', oneway: false },
    { id: 'e12', from: 'v1', to: 'v2', oneway: false },
    { id: 'e20', from: 'v2', to: 'v0', oneway: false, hide: 4 },
    { id: 'e23', from: 'v2', to: 'v3', oneway: false, appear: 4 },
    { id: 'e34', from: 'v3', to: 'v4', oneway: false },
  ],
  steps: [
    { title: 'The question: is this one tree?',
      text: ['5 nodes and undirected edges <code>0–1</code>, <code>1–2</code>, <code>2–0</code>, <code>3–4</code>. They form a valid <b>tree</b> only if everything is connected and there is no cycle.',
        'Running a full search and tracking parents works, but there is a shorter check.'],
      focus: ['v0', 'v1', 'v2', 'v3', 'v4', 'e01', 'e12', 'e20', 'e34'],
      metrics: [{ label: 'Valid tree?', value: '?' }] },
    { title: 'A tree on n nodes has exactly n − 1 edges',
      text: ['Any tree with 5 nodes has exactly 4 edges. Fewer cannot connect everything; more must close a loop. So check <b>len(edges) == n − 1</b> first.',
        'Here 4 = 4 and the check passes, yet the picture has a loop and two pieces. Counting alone is not enough.'],
      focus: ['v0', 'v1', 'v2', 'v3', 'v4', 'e01', 'e12', 'e20', 'e34', 'edges'], states: { edges: 'warn' },
      code: ['count'] },
    { title: 'Union-find merges the first edges',
      text: ['Start with 5 roots. Edge 0–1: different roots, merge. Edge 1–2: <code>find(1) = 0</code>, <code>find(2) = 2</code>, merge again.',
        'Each <b>merge</b> joins two pieces: 3 groups left.'],
      focus: ['v0', 'v1', 'v2', 'e01', 'e12', 'groups'], states: { v0: 'good', v1: 'good', v2: 'good' },
      flows: [{ edge: 'e01', label: 'merge', reverse: true, tone: 'info' }, { edge: 'e12', label: 'merge', reverse: true, delay: 0.9, tone: 'info' }],
      subs: { v0: 'p: 0', v1: 'p: 0', v2: 'p: 0', v3: 'p: 3', v4: 'p: 4', groups: '3 roots' }, code: ['init', 'union', 'merge'] },
    { title: 'Same root means a cycle',
      text: ['Edge 2–0: <code>find(2) = 0</code> and <code>find(0) = 0</code>. Both ends are already connected, so this edge closes a <b>cycle</b>. Return false right away.',
        'With exactly n − 1 edges, a wasted edge also means a missing link: 3–4 stays cut off.'],
      focus: ['v2', 'v0', 'e20', 'v3', 'v4', 'groups'], states: { v0: 'bad', v2: 'bad', v3: 'warn', v4: 'warn' },
      flows: [{ edge: 'e20', tone: 'bad' }],
      callout: { node: 'v2', text: 'find(2) = find(0) = 0 → cycle', below: true },
      metrics: [{ label: 'Valid tree?', value: 'false', tone: 'bad' }], code: ['cycle'] },
    { title: 'Swap 2–0 for 2–3: every edge merges',
      text: ['Same count, different edges: <code>0–1</code>, <code>1–2</code>, <code>2–3</code>, <code>3–4</code>. Now 2–3 and 3–4 also join different roots: 4 merges take 5 groups down to 1.',
        'No cycle plus n − 1 edges forces <b>connected</b>. True.'],
      focus: ['v0', 'v1', 'v2', 'v3', 'v4', 'e01', 'e12', 'e23', 'e34', 'groups'],
      states: { v0: 'good', v1: 'good', v2: 'good', v3: 'good', v4: 'good', groups: 'good' },
      flows: [{ edge: 'e23', tone: 'info' }, { edge: 'e34', label: 'merge', delay: 0.9, tone: 'info' }],
      subs: { v3: 'p: 0', v4: 'p: 0', groups: '1 root' },
      metrics: [{ label: 'Valid tree?', value: 'true', tone: 'good' }], code: ['merge', 'end'] },
    { title: 'One pass over the edges',
      text: ['The count check is O(1). Then each edge costs two <code>find</code> calls on flat trees, so the pass is about O(n log n) with path halving, nearly linear in practice.',
        'The parent array is O(n). A <b>DFS</b> that counts visited nodes works too.'],
      metrics: [{ label: 'Time', value: 'O(n log n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['count', 'cycle'], takeaway: 'Tree = n − 1 edges + no cycle. Union-find flags the cycle the moment two ends share a root.' },
  ],
  code: {
    py: `
class Solution:
    def validTree(self, n: int, edges: List[List[int]]) -> bool:
        if len(edges) != n - 1:                     #@count
            return False                            #@count
        parent = list(range(n))                     #@init

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for a, b in edges:
            ra, rb = find(a), find(b)               #@union
            if ra == rb:                            #@cycle
                return False                        #@cycle
            parent[rb] = ra                         #@merge
        return True                                 #@end
`,
    ts: `
function validTree(n: number, edges: number[][]): boolean {
  if (edges.length !== n - 1) return false;                //@count
  const parent = Array.from({ length: n }, (_, i) => i);   //@init
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);                      //@union
    if (ra === rb) return false;                           //@cycle
    parent[rb] = ra;                                       //@merge
  }
  return true;                                             //@end
}
`,
    js: `
var validTree = function (n, edges) {
  if (edges.length !== n - 1) return false;                //@count
  const parent = Array.from({ length: n }, (_, i) => i);   //@init
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [a, b] of edges) {
    const ra = find(a), rb = find(b);                      //@union
    if (ra === rb) return false;                           //@cycle
    parent[rb] = ra;                                       //@merge
  }
  return true;                                             //@end
};
`,
    java: `
class Solution {
    private int[] parent;

    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) return false;            //@count
        parent = new int[n];                                //@init
        for (int i = 0; i < n; i++) parent[i] = i;          //@init
        for (int[] e : edges) {
            int ra = find(e[0]), rb = find(e[1]);           //@union
            if (ra == rb) return false;                     //@cycle
            parent[rb] = ra;                                //@merge
        }
        return true;                                        //@end
    }

    private int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
}
`,
    cpp: `
class Solution {
    vector<int> parent;

    int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

public:
    bool validTree(int n, vector<vector<int>>& edges) {
        if ((int)edges.size() != n - 1) return false;       //@count
        parent.resize(n);                                   //@init
        iota(parent.begin(), parent.end(), 0);              //@init
        for (const auto& e : edges) {
            int ra = find(e[0]), rb = find(e[1]);           //@union
            if (ra == rb) return false;                     //@cycle
            parent[rb] = ra;                                //@merge
        }
        return true;                                        //@end
    }
};
`,
    go: `
func validTree(n int, edges [][]int) bool {
	if len(edges) != n-1 {                                  //@count
		return false                                        //@count
	}
	parent := make([]int, n)                                //@init
	for i := 0; i < n; i++ {                                //@init
		parent[i] = i                                       //@init
	}
	find := func(x int) int {
		for parent[x] != x {
			parent[x] = parent[parent[x]]
			x = parent[x]
		}
		return x
	}
	for _, e := range edges {
		ra, rb := find(e[0]), find(e[1])                    //@union
		if ra == rb {                                       //@cycle
			return false                                    //@cycle
		}
		parent[rb] = ra                                     //@merge
	}
	return true                                             //@end
}
`,
  },
  quiz: [
    { q: 'n = 4, edges [[0, 1], [2, 3]]. What does validTree return, and where does it stop?',
      options: ['true: no edge closes a cycle', 'false: the count check fails, since 2 ≠ n − 1 = 3', 'false: union-find finds a cycle on edge 2–3', 'true: every edge joins different roots'],
      answer: 1, why: 'Two pieces need one more edge to connect. With fewer than n − 1 edges the graph cannot be connected, so the count check alone rejects it.' },
    { q: 'The edges pass the n − 1 check and union-find never sees a shared root. Why is the graph guaranteed to be connected?',
      options: ['Union-find also checks connectivity at the end', 'Undirected graphs without cycles are always connected', 'Every one of the n − 1 edges merged two groups, taking n groups down to 1', 'It is not guaranteed; you still need a DFS'],
      answer: 2, why: 'Each successful merge removes one group. n − 1 merges starting from n groups leave exactly 1.' },
  ],
  readMore: [{ title: 'Graph Valid Tree', url: 'https://leetcode.com/problems/graph-valid-tree/' }],
});

window.LESSONS.push({
  id: 'alien-dictionary',
  step: 8,
  title: 'Alien Dictionary: letter edges from neighboring words',
  summary: 'Recover an unknown alphabet from a sorted word list. Each pair of neighboring words gives at most one "this letter comes first" edge, and a topological sort of those edges is the alphabet.',
  height: 460,
  groups: [
    { id: 'gw', label: 'sorted words', x: 40, y: 50, w: 220, h: 380 },
    { id: 'gl', label: 'letter graph', x: 320, y: 50, w: 360, h: 380 },
  ],
  nodes: [
    { id: 'w0', label: 'cab', sub: ' ', kind: 'cell', x: 150, y: 115, w: 130 },
    { id: 'w1', label: 'cdb', sub: ' ', kind: 'cell', x: 150, y: 205, w: 130 },
    { id: 'w2', label: 'ad', sub: ' ', kind: 'cell', x: 150, y: 295, w: 130 },
    { id: 'w3', label: 'ab', sub: ' ', kind: 'cell', x: 150, y: 385, w: 130 },
    { id: 'c', label: 'c', sub: ' ', kind: 'cell', x: 410, y: 140, w: 70 },
    { id: 'a', label: 'a', sub: ' ', kind: 'cell', x: 590, y: 140, w: 70 },
    { id: 'd', label: 'd', sub: ' ', kind: 'cell', x: 590, y: 340, w: 70 },
    { id: 'b', label: 'b', sub: ' ', kind: 'cell', x: 410, y: 340, w: 70 },
    { id: 'order', label: 'alphabet', sub: '""', kind: 'metric', icon: 'list', x: 830, y: 140, w: 220 },
    { id: 'bad', label: 'return ""', sub: '"abc" before "ab", or a cycle such as a → d → a', kind: 'note', x: 830, y: 330, w: 220, appear: 4 },
  ],
  edges: [
    { id: 'ad', from: 'a', to: 'd', appear: 1 },
    { id: 'ca', from: 'c', to: 'a', appear: 2 },
    { id: 'db', from: 'd', to: 'b', appear: 2 },
  ],
  steps: [
    { title: 'The question: what is the alien alphabet?',
      text: ['An alien language uses the letters a, b, c, d, in an unknown order. You get its words already sorted: <code>cab</code>, <code>cdb</code>, <code>ad</code>, <code>ab</code>. Return one valid <b>letter order</b>, or <code>""</code> if none fits.',
        'Trying every order of up to 26 letters is hopeless.'],
      focus: ['w0', 'w1', 'w2', 'w3', 'c', 'a', 'd', 'b'],
      metrics: [{ label: 'Try every order', value: '26!', tone: 'bad' }] },
    { title: 'Neighboring words: the first difference decides',
      text: ['Compare <code>cab</code> and <code>cdb</code> letter by letter. They agree on <code>c</code>, then differ: <code>a</code> vs <code>d</code>. Since <code>cab</code> comes first, <b>a comes before d</b>: an edge a → d.',
        'Letters after the first difference tell you nothing, so stop there.'],
      focus: ['w0', 'w1', 'a', 'd', 'ad'], states: { w0: 'pulse', w1: 'pulse' },
      flows: [{ edge: 'ad', label: 'a < d', tone: 'info' }],
      subs: { w1: 'a before d' }, code: ['init', 'diff', 'edge'] },
    { title: 'One edge per neighboring pair',
      text: ['<code>cdb</code> vs <code>ad</code> differ at once: c → a. <code>ad</code> vs <code>ab</code> differ at the second letter: d → b.',
        'Only <b>adjacent words</b> are compared: <code>cab</code> vs <code>ab</code> would add nothing the chain does not already say.'],
      focus: ['w1', 'w2', 'w3', 'c', 'a', 'd', 'b', 'ca', 'db'], states: { w2: 'pulse', w3: 'pulse' },
      flows: [{ edge: 'ca', label: 'c < a', tone: 'info' }, { edge: 'db', label: 'd < b', delay: 0.9, tone: 'info' }],
      subs: { w2: 'c before a', w3: 'd before b' }, code: ['diff', 'edge'] },
    { title: 'Topological sort gives the alphabet',
      text: ['Now it is Course Schedule again. Only <code>c</code> has in-degree 0, so it goes first; taking it frees <code>a</code>, then <code>d</code>, then <code>b</code>.',
        'The order letters leave the queue, a <b>topological order</b>, is the answer: <code>"cadb"</code>.'],
      focus: ['c', 'a', 'd', 'b', 'ca', 'ad', 'db', 'order'],
      states: { c: 'good', a: 'good', d: 'good', b: 'good', order: 'good' },
      flows: [{ edge: 'ca', tone: 'good' }, { edge: 'ad', tone: 'good', delay: 0.6 }, { edge: 'db', tone: 'good', delay: 1.2 }],
      subs: { c: 'in: 0', a: 'in: 1', d: 'in: 1', b: 'in: 1', order: '"cadb"' },
      metrics: [{ label: 'Alphabet', value: 'cadb', tone: 'good' }], code: ['seed', 'take', 'relax'] },
    { title: 'Two inputs have no valid alphabet',
      text: ['If <code>abc</code> comes before <code>ab</code>, the words never differ, yet the longer one is first. No alphabet sorts them that way: the <b>prefix trap</b>, return <code>""</code> at once.',
        'If the edges form a cycle, some letters never reach in-degree 0 and the order comes out short: also <code>""</code>.'],
      focus: ['bad', 'order'], states: { bad: 'bad' },
      callout: { node: 'bad', text: 'len(order) < letters → ""', below: true },
      code: ['prefix', 'cycle'] },
    { title: 'Read every letter once, sort a tiny graph',
      text: ['Comparing neighbors reads each character at most twice: O(C) for C characters in total. The graph has at most 26 letters and 26 × 26 edges, so the sort is O(1) on top.',
        'Space is the graph: O(1) for a fixed alphabet. The pattern is <b>build edges, then topological sort</b>.'],
      metrics: [{ label: 'Time', value: 'O(C)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['diff', 'take'], takeaway: 'Ordering hidden in sorted data: one edge per neighboring pair, then topological sort.' },
  ],
  code: {
    py: `
class Solution:
    def alienOrder(self, words: List[str]) -> str:
        after = {ch: set() for w in words for ch in w}          #@init
        indeg = {ch: 0 for ch in after}                         #@init
        for w1, w2 in zip(words, words[1:]):
            for a, b in zip(w1, w2):                            #@diff
                if a != b:                                      #@diff
                    if b not in after[a]:                       #@edge
                        after[a].add(b)                         #@edge
                        indeg[b] += 1                           #@edge
                    break                                       #@diff
            else:
                if len(w1) > len(w2):                           #@prefix
                    return ""                                   #@prefix
        queue = deque(ch for ch in indeg if indeg[ch] == 0)     #@seed
        order = []
        while queue:
            ch = queue.popleft()                                #@take
            order.append(ch)                                    #@take
            for nxt in after[ch]:                               #@relax
                indeg[nxt] -= 1                                 #@relax
                if indeg[nxt] == 0:                             #@relax
                    queue.append(nxt)                           #@relax
        return "".join(order) if len(order) == len(indeg) else ""   #@cycle
`,
    ts: `
function alienOrder(words: string[]): string {
  const after = new Map<string, Set<string>>(), indeg = new Map<string, number>();
  for (const w of words)                                               //@init
    for (const ch of w) if (!after.has(ch)) { after.set(ch, new Set()); indeg.set(ch, 0); }  //@init
  for (let i = 0; i + 1 < words.length; i++) {
    const w1 = words[i], w2 = words[i + 1];
    let j = 0;
    while (j < w1.length && j < w2.length && w1[j] === w2[j]) j++;     //@diff
    if (j < w1.length && j < w2.length) {
      const set = after.get(w1[j])!;                                   //@edge
      if (!set.has(w2[j])) { set.add(w2[j]); indeg.set(w2[j], indeg.get(w2[j])! + 1); }  //@edge
    } else if (w1.length > w2.length) return '';                       //@prefix
  }
  const queue = [...indeg.keys()].filter(ch => indeg.get(ch) === 0);   //@seed
  for (let i = 0; i < queue.length; i++) {
    const ch = queue[i];                                               //@take
    for (const nxt of after.get(ch)!) {                                //@relax
      indeg.set(nxt, indeg.get(nxt)! - 1);                             //@relax
      if (indeg.get(nxt) === 0) queue.push(nxt);                       //@relax
    }
  }
  return queue.length === indeg.size ? queue.join('') : '';            //@cycle
}
`,
    js: `
var alienOrder = function (words) {
  const after = new Map(), indeg = new Map();
  for (const w of words)                                               //@init
    for (const ch of w) if (!after.has(ch)) { after.set(ch, new Set()); indeg.set(ch, 0); }  //@init
  for (let i = 0; i + 1 < words.length; i++) {
    const w1 = words[i], w2 = words[i + 1];
    let j = 0;
    while (j < w1.length && j < w2.length && w1[j] === w2[j]) j++;     //@diff
    if (j < w1.length && j < w2.length) {
      const set = after.get(w1[j]);                                    //@edge
      if (!set.has(w2[j])) { set.add(w2[j]); indeg.set(w2[j], indeg.get(w2[j]) + 1); }  //@edge
    } else if (w1.length > w2.length) return '';                       //@prefix
  }
  const queue = [...indeg.keys()].filter(ch => indeg.get(ch) === 0);   //@seed
  for (let i = 0; i < queue.length; i++) {
    const ch = queue[i];                                               //@take
    for (const nxt of after.get(ch)) {                                 //@relax
      indeg.set(nxt, indeg.get(nxt) - 1);                              //@relax
      if (indeg.get(nxt) === 0) queue.push(nxt);                       //@relax
    }
  }
  return queue.length === indeg.size ? queue.join('') : '';            //@cycle
};
`,
    java: `
class Solution {
    public String alienOrder(String[] words) {
        Map<Character, Set<Character>> after = new HashMap<>();
        Map<Character, Integer> indeg = new HashMap<>();
        for (String w : words)                                          //@init
            for (char ch : w.toCharArray()) {                           //@init
                after.putIfAbsent(ch, new HashSet<>());                 //@init
                indeg.putIfAbsent(ch, 0);                               //@init
            }
        for (int i = 0; i + 1 < words.length; i++) {
            String w1 = words[i], w2 = words[i + 1];
            int j = 0;
            while (j < w1.length() && j < w2.length() && w1.charAt(j) == w2.charAt(j)) j++;   //@diff
            if (j < w1.length() && j < w2.length()) {
                if (after.get(w1.charAt(j)).add(w2.charAt(j)))         //@edge
                    indeg.merge(w2.charAt(j), 1, Integer::sum);         //@edge
            } else if (w1.length() > w2.length()) return "";            //@prefix
        }
        Deque<Character> queue = new ArrayDeque<>();
        for (char ch : indeg.keySet()) if (indeg.get(ch) == 0) queue.add(ch);   //@seed
        StringBuilder order = new StringBuilder();
        while (!queue.isEmpty()) {
            char ch = queue.poll();                                     //@take
            order.append(ch);                                           //@take
            for (char nxt : after.get(ch))                              //@relax
                if (indeg.merge(nxt, -1, Integer::sum) == 0) queue.add(nxt);   //@relax
        }
        return order.length() == indeg.size() ? order.toString() : "";   //@cycle
    }
}
`,
    cpp: `
class Solution {
public:
    string alienOrder(vector<string>& words) {
        unordered_map<char, unordered_set<char>> after;
        unordered_map<char, int> indeg;
        for (const string& w : words)                                   //@init
            for (char ch : w) { after[ch]; indeg.try_emplace(ch, 0); }  //@init
        for (int i = 0; i + 1 < (int)words.size(); i++) {
            const string &w1 = words[i], &w2 = words[i + 1];
            int j = 0;
            while (j < (int)w1.size() && j < (int)w2.size() && w1[j] == w2[j]) j++; //@diff
            if (j < (int)w1.size() && j < (int)w2.size()) {
                if (after[w1[j]].insert(w2[j]).second)                  //@edge
                    indeg[w2[j]]++;                                     //@edge
            } else if (w1.size() > w2.size()) return "";                //@prefix
        }
        queue<char> q;
        for (auto& [ch, deg] : indeg) if (deg == 0) q.push(ch);         //@seed
        string order;
        while (!q.empty()) {
            char ch = q.front(); q.pop();                               //@take
            order.push_back(ch);                                        //@take
            for (char nxt : after[ch])                                  //@relax
                if (--indeg[nxt] == 0) q.push(nxt);                     //@relax
        }
        return order.size() == indeg.size() ? order : "";               //@cycle
    }
};
`,
    go: `
func alienOrder(words []string) string {
	after := make(map[byte]map[byte]bool)
	indeg := make(map[byte]int)
	for _, w := range words {                                           //@init
		for i := 0; i < len(w); i++ {                                   //@init
			if _, ok := after[w[i]]; !ok {                              //@init
				after[w[i]] = make(map[byte]bool)                       //@init
				indeg[w[i]] = 0                                         //@init
			}
		}
	}
	for i := 0; i+1 < len(words); i++ {
		w1, w2 := words[i], words[i+1]
		j := 0
		for j < len(w1) && j < len(w2) && w1[j] == w2[j] {              //@diff
			j++                                                         //@diff
		}
		if j < len(w1) && j < len(w2) {
			if !after[w1[j]][w2[j]] {                                   //@edge
				after[w1[j]][w2[j]] = true                              //@edge
				indeg[w2[j]]++                                          //@edge
			}
		} else if len(w1) > len(w2) {                                   //@prefix
			return ""                                                   //@prefix
		}
	}
	var queue []byte
	for ch, deg := range indeg {
		if deg == 0 {                                                   //@seed
			queue = append(queue, ch)                                   //@seed
		}
	}
	var order []byte
	for len(queue) > 0 {
		ch := queue[0]                                                  //@take
		queue = queue[1:]                                               //@take
		order = append(order, ch)                                       //@take
		for nxt := range after[ch] {                                    //@relax
			indeg[nxt]--                                                //@relax
			if indeg[nxt] == 0 {                                        //@relax
				queue = append(queue, nxt)                              //@relax
			}
		}
	}
	if len(order) != len(indeg) {                                       //@cycle
		return ""                                                       //@cycle
	}
	return string(order)                                                //@cycle
}
`,
  },
  quiz: [
    { q: 'Sorted words ba, bc, ac. Which edges do you get?',
      options: ['c → a and a → b', 'a → c and b → a', 'b → c and a → c', 'a → c only'],
      answer: 1, why: 'ba vs bc first differ at a vs c: a → c. bc vs ac differ at once: b → a. Only the first difference of each neighboring pair counts. Alphabet: "bac".' },
    { q: 'Words xy, x. What should alienOrder return?',
      options: ['"xy"', '"yx"', '""', '"x"'],
      answer: 2, why: 'x is a prefix of xy, so it must come first in any alphabet. A longer word listed before its own prefix means the input is invalid.' },
  ],
  readMore: [{ title: 'Alien Dictionary', url: 'https://leetcode.com/problems/alien-dictionary/' }],
});
