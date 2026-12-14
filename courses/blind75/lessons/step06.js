// Step 6: Trees
window.LESSONS.push({
  id: 'invert-binary-tree',
  step: 6,
  title: 'Invert Binary Tree: fix the children, then swap them',
  summary: 'Mirror a tree left to right. One recursive call per node swaps its two subtrees, so the whole tree flips in O(n).',
  height: 420,
  nodes: [
    { id: 'r', label: '5', kind: 'cell', x: 480, y: 70, w: 60 },
    { id: 'a3', label: '3', kind: 'cell', x: 280, y: 190, w: 60, hide: 4 },
    { id: 'a8', label: '8', kind: 'cell', x: 680, y: 190, w: 60, hide: 4 },
    { id: 'a1', label: '1', kind: 'cell', x: 180, y: 320, w: 60, hide: 2 },
    { id: 'a4', label: '4', kind: 'cell', x: 380, y: 320, w: 60, hide: 2 },
    { id: 'a7', label: '7', kind: 'cell', x: 580, y: 320, w: 60, hide: 3 },
    { id: 'a9', label: '9', kind: 'cell', x: 780, y: 320, w: 60, hide: 3 },
    { id: 'b4', label: '4', kind: 'cell', x: 180, y: 320, w: 60, appear: 2, hide: 4 },
    { id: 'b1', label: '1', kind: 'cell', x: 380, y: 320, w: 60, appear: 2, hide: 4 },
    { id: 'b9', label: '9', kind: 'cell', x: 580, y: 320, w: 60, appear: 3, hide: 4 },
    { id: 'b7', label: '7', kind: 'cell', x: 780, y: 320, w: 60, appear: 3, hide: 4 },
    { id: 'c8', label: '8', kind: 'cell', x: 280, y: 190, w: 60, appear: 4 },
    { id: 'c3', label: '3', kind: 'cell', x: 680, y: 190, w: 60, appear: 4 },
    { id: 'c9', label: '9', kind: 'cell', x: 180, y: 320, w: 60, appear: 4 },
    { id: 'c7', label: '7', kind: 'cell', x: 380, y: 320, w: 60, appear: 4 },
    { id: 'c4', label: '4', kind: 'cell', x: 580, y: 320, w: 60, appear: 4 },
    { id: 'c1', label: '1', kind: 'cell', x: 780, y: 320, w: 60, appear: 4 },
  ],
  edges: [
    { id: 'r-a3', from: 'r', to: 'a3' }, { id: 'r-a8', from: 'r', to: 'a8' },
    { id: 'a3-a1', from: 'a3', to: 'a1' }, { id: 'a3-a4', from: 'a3', to: 'a4' },
    { id: 'a8-a7', from: 'a8', to: 'a7' }, { id: 'a8-a9', from: 'a8', to: 'a9' },
    { id: 'a3-b4', from: 'a3', to: 'b4', appear: 2 }, { id: 'a3-b1', from: 'a3', to: 'b1', appear: 2 },
    { id: 'a8-b9', from: 'a8', to: 'b9', appear: 3 }, { id: 'a8-b7', from: 'a8', to: 'b7', appear: 3 },
    { id: 'r-c8', from: 'r', to: 'c8', appear: 4 }, { id: 'r-c3', from: 'r', to: 'c3', appear: 4 },
    { id: 'c8-c9', from: 'c8', to: 'c9', appear: 4 }, { id: 'c8-c7', from: 'c8', to: 'c7', appear: 4 },
    { id: 'c3-c4', from: 'c3', to: 'c4', appear: 4 }, { id: 'c3-c1', from: 'c3', to: 'c1', appear: 4 },
  ],
  steps: [
    { title: 'The question: mirror the tree',
      text: ['Flip this tree left to right, as if you held it up to a mirror. Every node must end up with its children swapped, not only the root.',
        'Swapping <code>3</code> and <code>8</code> alone leaves <code>1, 4</code> and <code>7, 9</code> in the old order. The <b>trap</b> is fixing one level and stopping.'],
      metrics: [{ label: 'Nodes', value: '7' }, { label: 'Nodes to swap', value: 'all 7', tone: 'warn' }] },
    { title: 'Go down first; empty nodes return at once',
      text: ['Call the function on the root. It recurses into the left child <code>3</code>, then into <code>1</code> and <code>4</code>.',
        'A leaf\'s children are empty, the <b>base case</b>: return <code>null</code> right away. Swapping two nulls changes nothing, so each leaf returns itself to <code>3</code>.'],
      focus: ['a3', 'a1', 'a4', 'a3-a1', 'a3-a4'], states: { a1: 'pulse', a4: 'pulse' },
      flows: [{ edge: 'a3-a1', label: 'returns 1', reverse: true, tone: 'info' }, { edge: 'a3-a4', label: 'returns 4', reverse: true, tone: 'info', delay: 0.8 }],
      code: ['base', 'rec'] },
    { title: 'Swap at 3 once both children are done',
      text: ['With both answers back, node <code>3</code> puts the right result on its left and the left result on its right: <code>4, 1</code>.',
        'Then it <b>returns itself</b>, already mirrored, to its parent.'],
      focus: ['a3', 'b4', 'b1', 'a3-b4', 'a3-b1', 'r-a3'], states: { a3: 'good' },
      flows: [{ edge: 'r-a3', label: 'returns 3', reverse: true, tone: 'good', delay: 0.4 }],
      code: ['swap', 'ret'] },
    { title: 'The same moves on the right side',
      text: ['The root\'s second call goes to <code>8</code>. Its leaves <code>7</code> and <code>9</code> return themselves, then <code>8</code> swaps them to <code>9, 7</code> and returns.',
        'No new idea here: the <b>same function</b> handles every subtree.'],
      focus: ['a8', 'b9', 'b7', 'a8-b9', 'a8-b7', 'r-a8'], states: { a8: 'good', a3: 'good' },
      flows: [{ edge: 'r-a8', label: 'returns 8', reverse: true, tone: 'good' }],
      code: ['rec', 'swap', 'ret'] },
    { title: 'Swap at the root: the whole tree is mirrored',
      text: ['The root swaps its two finished subtrees: <code>8</code> moves left, <code>3</code> moves right, and each carries its already flipped children.',
        'Reading the bottom row now gives <code>9 7 4 1</code>, the old row <code>1 4 7 9</code> <b>reversed</b>.'],
      focus: ['r', 'c8', 'c3', 'r-c8', 'r-c3'], states: { r: 'good', c8: 'good', c3: 'good' },
      flows: [{ edge: 'r-c8', label: '8 goes left', reverse: true, tone: 'good' }, { edge: 'r-c3', label: '3 goes right', reverse: true, tone: 'good', delay: 0.6 }],
      code: ['swap', 'ret'] },
    { title: 'One visit per node',
      text: ['Each node is called once and does O(1) work: two calls, one swap. The call stack is as deep as the tree is tall: <code>h</code>, which is <code>log n</code> when balanced and <code>n</code> for a chain.'],
      states: { r: 'good', c8: 'good', c3: 'good', c9: 'good', c7: 'good', c4: 'good', c1: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      code: ['base', 'rec', 'swap', 'ret'], takeaway: 'Tree DFS: solve both children, combine at the node, return it to the parent.' },
  ],
  code: {
    py: `
class Solution:
    def invertTree(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        if root is None:                       #@base
            return None                        #@base
        left = self.invertTree(root.left)      #@rec
        right = self.invertTree(root.right)    #@rec
        root.left, root.right = right, left    #@swap
        return root                            #@ret
`,
    ts: `
function invertTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null;             //@base
  const left = invertTree(root.left);         //@rec
  const right = invertTree(root.right);       //@rec
  root.left = right;                          //@swap
  root.right = left;                          //@swap
  return root;                                //@ret
}
`,
    js: `
var invertTree = function (root) {
  if (root === null) return null;             //@base
  const left = invertTree(root.left);         //@rec
  const right = invertTree(root.right);       //@rec
  root.left = right;                          //@swap
  root.right = left;                          //@swap
  return root;                                //@ret
};
`,
    java: `
class Solution {
    public TreeNode invertTree(TreeNode root) {
        if (root == null) return null;              //@base
        TreeNode left = invertTree(root.left);      //@rec
        TreeNode right = invertTree(root.right);    //@rec
        root.left = right;                          //@swap
        root.right = left;                          //@swap
        return root;                                //@ret
    }
}
`,
  },
  quiz: [
    { q: 'Root 6 has a left child 2 (whose left child is 1) and a right child 9. After inverting, where is 1?',
      options: ['Still the left child of 2, now on the root\'s right', 'The right child of 2, which is now the root\'s right child', 'The right child of 9', 'The root\'s left child'],
      answer: 1, why: 'Every node swaps its children: 2 moves to the right of 6, and inside 2 the child 1 moves from left to right.' },
    { q: 'You swap root.left and root.right but never recurse. What do you get?',
      options: ['The correct mirror', 'An error on leaves', 'Only the top level is mirrored; deeper nodes keep their order', 'An empty tree'],
      answer: 2, why: 'A mirror needs the swap at every node. The recursion is what carries the swap down to each subtree.' },
  ],
  readMore: [{ title: 'Invert Binary Tree', url: 'https://leetcode.com/problems/invert-binary-tree/' }],
});

window.LESSONS.push({
  id: 'maximum-depth-of-binary-tree',
  step: 6,
  title: 'Maximum Depth of Binary Tree: one plus the deeper child',
  summary: 'How many nodes sit on the longest path from the root down to a leaf? Each node asks its children and adds 1, in one O(n) pass.',
  height: 440,
  nodes: [
    { id: 'n2', label: '2', kind: 'cell', x: 480, y: 70, w: 80 },
    { id: 'n7', label: '7', kind: 'cell', x: 300, y: 180, w: 80 },
    { id: 'n5', label: '5', kind: 'cell', x: 660, y: 180, w: 80 },
    { id: 'n1', label: '1', kind: 'cell', x: 180, y: 290, w: 80 },
    { id: 'n6', label: '6', kind: 'cell', x: 420, y: 290, w: 80 },
    { id: 'n9', label: '9', kind: 'cell', x: 780, y: 290, w: 80 },
    { id: 'n4', label: '4', kind: 'cell', x: 330, y: 390, w: 80 },
    { id: 'rule', label: 'Depth', sub: 'nodes on the longest root-to-leaf path', kind: 'note', x: 800, y: 70, w: 230, hide: 1 },
    { id: 'ans', label: 'answer', sub: '4', kind: 'metric', icon: 'check', x: 820, y: 70, w: 150, appear: 4 },
  ],
  edges: [
    { id: 'e27', from: 'n2', to: 'n7' }, { id: 'e25', from: 'n2', to: 'n5' },
    { id: 'e71', from: 'n7', to: 'n1' }, { id: 'e76', from: 'n7', to: 'n6' },
    { id: 'e59', from: 'n5', to: 'n9' }, { id: 'e64', from: 'n6', to: 'n4' },
    { id: 'out', from: 'n2', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: how deep is the tree?',
      text: ['Count the nodes on the longest path from the root down to a leaf. Here that path is <code>2 → 7 → 6 → 4</code>, so the answer is <code>4</code>.',
        'Listing every path and measuring each one walks the top nodes again and again. A node only needs <b>one number</b> from each child.'],
      focus: ['n2', 'n7', 'n6', 'n4', 'e27', 'e76', 'e64', 'rule'],
      metrics: [{ label: 'Nodes', value: '7' }, { label: 'Root-to-leaf paths', value: '3', tone: 'warn' }] },
    { title: 'Empty is 0, a leaf is 1',
      text: ['The <b>base case</b>: an empty child has depth <code>0</code>. A leaf has two empty children, so it returns <code>1 + max(0, 0) = 1</code>.',
        'Leaves <code>1</code>, <code>4</code> and <code>9</code> all report 1 to their parents.'],
      focus: ['n1', 'n4', 'n9', 'e64'], states: { n1: 'pulse', n4: 'pulse', n9: 'pulse' },
      subs: { n1: 'depth 1', n4: 'depth 1', n9: 'depth 1' },
      flows: [{ edge: 'e64', label: '1', reverse: true, tone: 'info' }],
      code: ['base', 'ret'] },
    { title: 'Each parent takes the deeper side, plus itself',
      text: ['Node <code>6</code> hears <code>1</code> from the left and <code>0</code> from the empty right: <code>1 + max(1, 0) = 2</code>.',
        'Node <code>5</code> does the same with its one child <code>9</code>: depth <code>2</code>. Only the deeper side matters; the other is <b>discarded</b>.'],
      focus: ['n6', 'n5', 'n4', 'n9', 'e64', 'e59'], states: { n6: 'good', n5: 'good' },
      subs: { n6: 'depth 2', n5: 'depth 2' },
      flows: [{ edge: 'e64', label: '1', reverse: true, tone: 'info' }, { edge: 'e59', label: '1', reverse: true, tone: 'info', delay: 0.5 }],
      code: ['rec', 'ret'] },
    { title: '7 compares 1 and 2',
      text: ['Node <code>7</code> gets <code>1</code> from leaf <code>1</code> and <code>2</code> from <code>6</code>. It keeps the larger and adds itself: <code>1 + max(1, 2) = 3</code>.',
        'Values only ever <b>flow up</b>: a node never needs to know how deep it sits.'],
      focus: ['n7', 'n1', 'n6', 'e71', 'e76'], states: { n7: 'good' },
      subs: { n7: 'depth 3' },
      flows: [{ edge: 'e71', label: '1', reverse: true, tone: 'info' }, { edge: 'e76', label: '2', reverse: true, tone: 'good', delay: 0.5 }],
      code: ['rec', 'ret'] },
    { title: 'The root answers 4',
      text: ['The root hears <code>3</code> from <code>7</code> and <code>2</code> from <code>5</code>: <code>1 + max(3, 2) = 4</code>. That is the <b>maximum depth</b>, and the path it followed is the one we spotted at the start.'],
      focus: ['n2', 'n7', 'n5', 'e27', 'e25', 'ans', 'out'], states: { n2: 'good', ans: 'good' },
      subs: { n2: 'depth 4' },
      flows: [{ edge: 'e27', label: '3', reverse: true, tone: 'good' }, { edge: 'e25', label: '2', reverse: true, tone: 'info', delay: 0.4 }, { edge: 'out', tone: 'good', delay: 1.4 }],
      code: ['ret'] },
    { title: 'Every node once',
      text: ['Each node is visited once and does O(1) work. The call stack holds one frame per level, so memory is the height <code>h</code>: about <code>log n</code> if balanced, <code>n</code> for a chain.',
        'A BFS that counts levels gives the same answer with a queue.'],
      states: { n2: 'good', n7: 'good', n6: 'good', n4: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      code: ['base', 'rec', 'ret'], takeaway: 'Bottom-up DFS: each node returns one number built from its children\'s numbers.' },
  ],
  code: {
    py: `
class Solution:
    def maxDepth(self, root: Optional[TreeNode]) -> int:
        if root is None:                     #@base
            return 0                         #@base
        left = self.maxDepth(root.left)      #@rec
        right = self.maxDepth(root.right)    #@rec
        return 1 + max(left, right)          #@ret
`,
    ts: `
function maxDepth(root: TreeNode | null): number {
  if (root === null) return 0;               //@base
  const left = maxDepth(root.left);          //@rec
  const right = maxDepth(root.right);        //@rec
  return 1 + Math.max(left, right);          //@ret
}
`,
    js: `
var maxDepth = function (root) {
  if (root === null) return 0;               //@base
  const left = maxDepth(root.left);          //@rec
  const right = maxDepth(root.right);        //@rec
  return 1 + Math.max(left, right);          //@ret
};
`,
    java: `
class Solution {
    public int maxDepth(TreeNode root) {
        if (root == null) return 0;               //@base
        int left = maxDepth(root.left);           //@rec
        int right = maxDepth(root.right);         //@rec
        return 1 + Math.max(left, right);         //@ret
    }
}
`,
  },
  quiz: [
    { q: 'A tree is a chain 1 → 2 → 3 → 4 → 5 (each node has only a right child). What does maxDepth return, and how many calls are on the stack at the deepest point (not counting empty children)?',
      options: ['3 and 3', '5 and 5', '5 and 1', '1 and 5'],
      answer: 1, why: 'Depth counts the nodes on the longest path: all 5. The stack holds one frame per level, so a chain is the O(n) worst case.' },
    { q: 'You write return max(left, right) and forget the + 1. What does the function return?',
      options: ['Always 0', 'The number of leaves', 'The depth minus 1', 'Always 1'],
      answer: 0, why: 'Every value starts from the base case 0. If no node adds itself, max of zeros stays 0 all the way up.' },
  ],
  readMore: [{ title: 'Maximum Depth of Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' }],
});

window.LESSONS.push({
  id: 'same-tree',
  step: 6,
  title: 'Same Tree: walk both trees in lockstep',
  summary: 'Are two trees identical in shape and values? Recurse on matching pairs of nodes and stop at the first difference.',
  height: 530,
  groups: [
    { id: 'gp', label: 'p', x: 40, y: 20, w: 400, h: 390 },
    { id: 'gq', label: 'q', x: 520, y: 20, w: 400, h: 390 },
  ],
  nodes: [
    { id: 'p4', label: '4', kind: 'cell', x: 240, y: 110, w: 60 },
    { id: 'p2', label: '2', kind: 'cell', x: 150, y: 220, w: 60 },
    { id: 'p6', label: '6', kind: 'cell', x: 330, y: 220, w: 60 },
    { id: 'p1', label: '1', kind: 'cell', x: 100, y: 330, w: 60 },
    { id: 'p3', label: '3', kind: 'cell', x: 200, y: 330, w: 60 },
    { id: 'q4', label: '4', kind: 'cell', x: 720, y: 110, w: 60 },
    { id: 'q2', label: '2', kind: 'cell', x: 630, y: 220, w: 60 },
    { id: 'q6', label: '6', kind: 'cell', x: 810, y: 220, w: 60 },
    { id: 'q1', label: '1', kind: 'cell', x: 580, y: 330, w: 60 },
    { id: 'q5', label: '5', kind: 'cell', x: 680, y: 330, w: 60 },
    { id: 'call', label: 'current call', sub: 'isSameTree(4, 4)', kind: 'data', icon: 'layers', x: 360, y: 470, w: 260, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'false', kind: 'metric', icon: 'check', x: 700, y: 470, w: 160, appear: 4 },
  ],
  edges: [
    { id: 'p42', from: 'p4', to: 'p2' }, { id: 'p46', from: 'p4', to: 'p6' },
    { id: 'p21', from: 'p2', to: 'p1' }, { id: 'p23', from: 'p2', to: 'p3' },
    { id: 'q42', from: 'q4', to: 'q2' }, { id: 'q46', from: 'q4', to: 'q6' },
    { id: 'q21', from: 'q2', to: 'q1' }, { id: 'q25', from: 'q2', to: 'q5' },
    { id: 'out', from: 'call', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: are p and q the same tree?',
      text: ['Two trees are the same when they have the <b>same shape</b> and equal values at every position. Here they match everywhere except one leaf.',
        'Comparing the sets of values is not enough: the same values in a different shape is a different tree.'],
      focus: ['gp', 'gq', 'p3', 'q5'],
      metrics: [{ label: 'Nodes per tree', value: '5' }, { label: 'Pairs to compare', value: 'up to 5', tone: 'info' }] },
    { title: 'Compare the roots, then recurse on pairs',
      text: ['Look at one <b>pair</b> at a time: the node of <code>p</code> and the node at the same spot in <code>q</code>.',
        'Both roots exist and both hold <code>4</code>. They agree, so the answer now depends on the left pair and the right pair.'],
      focus: ['p4', 'q4', 'call'], states: { p4: 'pulse', q4: 'pulse' },
      callout: { node: 'q4', text: '4 = 4, go to the children' }, code: ['diff', 'rec'] },
    { title: 'Two empty children are equal',
      text: ['Down the left: <code>2 = 2</code>, then <code>1 = 1</code>. Leaf <code>1</code> has no children in either tree.',
        'The <b>base case</b>: both empty means equal, return <code>true</code>. So the pair <code>(1, 1)</code> returns true to <code>(2, 2)</code>.'],
      focus: ['p2', 'q2', 'p1', 'q1', 'p21', 'q21', 'call'], states: { p1: 'good', q1: 'good', p2: 'pulse', q2: 'pulse' },
      subs: { call: 'isSameTree(1, 1) → true' },
      flows: [{ edge: 'p21', label: 'true', reverse: true, tone: 'good' }, { edge: 'q21', label: 'true', reverse: true, tone: 'good' }],
      code: ['both', 'rec'] },
    { title: 'A different value ends it',
      text: ['Next pair: <code>3</code> in p, <code>5</code> in q. Both exist but the values differ, so this pair returns <code>false</code>.',
        'The same check also catches a <b>shape mismatch</b>: if only one side were empty, that is false too.'],
      focus: ['p3', 'q5', 'p23', 'q25', 'call'], states: { p3: 'bad', q5: 'bad' },
      subs: { call: 'isSameTree(3, 5) → false' },
      flows: [{ edge: 'p23', label: 'false', reverse: true, tone: 'bad' }, { edge: 'q25', label: 'false', reverse: true, tone: 'bad' }],
      callout: { node: 'q5', text: '3 ≠ 5 → false', below: true }, code: ['diff'] },
    { title: 'False travels up; the right side is skipped',
      text: ['<code>(2, 2)</code> needs both children true, so it returns false. The root does the same.',
        'Because <code>and</code> <b>short-circuits</b>, the pair <code>(6, 6)</code> is never even visited.'],
      focus: ['p4', 'q4', 'p2', 'q2', 'p42', 'q42', 'call', 'ans', 'out'], states: { p2: 'bad', q2: 'bad', p4: 'bad', q4: 'bad', ans: 'bad' },
      subs: { call: 'isSameTree(4, 4) → false' },
      flows: [{ edge: 'p42', label: 'false', reverse: true, tone: 'bad' }, { edge: 'q42', label: 'false', reverse: true, tone: 'bad' }, { edge: 'out', tone: 'bad', delay: 1.2 }],
      code: ['rec'] },
    { title: 'At most one visit per pair',
      text: ['Each pair of nodes is checked once, and the walk stops at the first difference. Time is O(n) for trees of n nodes; the call stack is the height <code>h</code>.'],
      states: { ans: 'bad' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      code: ['both', 'diff', 'rec'], takeaway: 'Two trees at once: recurse on pairs; both empty is true, one empty or unequal values is false.' },
  ],
  code: {
    py: `
class Solution:
    def isSameTree(self, p: Optional[TreeNode], q: Optional[TreeNode]) -> bool:
        if p is None and q is None:                      #@both
            return True                                  #@both
        if p is None or q is None or p.val != q.val:     #@diff
            return False                                 #@diff
        return (self.isSameTree(p.left, q.left) and      #@rec
                self.isSameTree(p.right, q.right))       #@rec
`,
    ts: `
function isSameTree(p: TreeNode | null, q: TreeNode | null): boolean {
  if (p === null && q === null) return true;                       //@both
  if (p === null || q === null || p.val !== q.val) return false;   //@diff
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right); //@rec
}
`,
    js: `
var isSameTree = function (p, q) {
  if (p === null && q === null) return true;                       //@both
  if (p === null || q === null || p.val !== q.val) return false;   //@diff
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right); //@rec
};
`,
    java: `
class Solution {
    public boolean isSameTree(TreeNode p, TreeNode q) {
        if (p == null && q == null) return true;                     //@both
        if (p == null || q == null || p.val != q.val) return false;  //@diff
        return isSameTree(p.left, q.left) && isSameTree(p.right, q.right); //@rec
    }
}
`,
  },
  quiz: [
    { q: 'p is 1 with a left child 2. q is 1 with a right child 2. Are they the same tree?',
      options: ['Yes: same values', 'No: at p\'s left there is 2, at q\'s left there is nothing', 'Yes: same number of nodes', 'Only if you sort the values first'],
      answer: 1, why: 'Same tree means same shape too. The pair (2, empty) hits the "one side empty" check and returns false.' },
    { q: 'Two trees of 1,000 nodes differ only at the rightmost, deepest leaf. Roughly how many pairs does the DFS compare?',
      options: ['1', 'About 10 (the height)', 'About 500', 'All 1,000'],
      answer: 3, why: 'The walk stops at the first difference, but a left-first DFS reaches the rightmost leaf last, so every pair before it gets checked.' },
  ],
  readMore: [{ title: 'Same Tree', url: 'https://leetcode.com/problems/same-tree/' }],
});

window.LESSONS.push({
  id: 'subtree-of-another-tree',
  step: 6,
  title: 'Subtree of Another Tree: run Same Tree at every node',
  summary: 'Does the big tree contain an exact copy of the small one, down to the leaves? Try Same Tree from each node until one call says yes.',
  height: 530,
  groups: [
    { id: 'groot', label: 'root', x: 40, y: 20, w: 600, h: 400 },
    { id: 'gsub', label: 'subRoot', x: 680, y: 20, w: 240, h: 260 },
  ],
  nodes: [
    { id: 'r3', label: '3', kind: 'cell', x: 290, y: 80, w: 60 },
    { id: 'a4', label: '4', kind: 'cell', x: 180, y: 180, w: 60 },
    { id: 'b5', label: '5', kind: 'cell', x: 400, y: 180, w: 60 },
    { id: 'a1', label: '1', kind: 'cell', x: 110, y: 280, w: 60 },
    { id: 'a6', label: '6', kind: 'cell', x: 250, y: 280, w: 60 },
    { id: 'b4', label: '4', kind: 'cell', x: 510, y: 280, w: 60 },
    { id: 'b1', label: '1', kind: 'cell', x: 440, y: 375, w: 60 },
    { id: 'b2', label: '2', kind: 'cell', x: 580, y: 375, w: 60 },
    { id: 's4', label: '4', kind: 'cell', x: 800, y: 100, w: 60 },
    { id: 's1', label: '1', kind: 'cell', x: 740, y: 210, w: 60 },
    { id: 's2', label: '2', kind: 'cell', x: 860, y: 210, w: 60 },
    { id: 'chk', label: 'same tree?', sub: 'same(3, 4) → false', kind: 'data', icon: 'layers', x: 800, y: 360, w: 240, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'true', kind: 'metric', icon: 'check', x: 800, y: 470, w: 160, appear: 4 },
  ],
  edges: [
    { id: 'r-a4', from: 'r3', to: 'a4' }, { id: 'r-b5', from: 'r3', to: 'b5' },
    { id: 'a4-a1', from: 'a4', to: 'a1' }, { id: 'a4-a6', from: 'a4', to: 'a6' },
    { id: 'b5-b4', from: 'b5', to: 'b4' },
    { id: 'b4-b1', from: 'b4', to: 'b1' }, { id: 'b4-b2', from: 'b4', to: 'b2' },
    { id: 's4-s1', from: 's4', to: 's1' }, { id: 's4-s2', from: 's4', to: 's2' },
    { id: 'out', from: 'chk', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: is subRoot inside root?',
      text: ['Return <code>true</code> if some node of <code>root</code>, together with <b>all</b> of its descendants, is an exact copy of <code>subRoot</code>.',
        'The trap: <code>root</code> has two nodes holding <code>4</code>. Finding a matching value is not enough; the whole shape below it must match too.'],
      focus: ['groot', 'gsub', 'a4', 'b4', 's4'], states: { a4: 'warn', b4: 'warn' },
      metrics: [{ label: 'Nodes in root', value: '8' }, { label: 'Nodes holding 4', value: '2', tone: 'warn' }] },
    { title: 'At each node, ask Same Tree',
      text: ['Walk <code>root</code> from the top. At every node, run the <b>Same Tree</b> check against <code>subRoot</code>.',
        'At <code>3</code> it fails on the first comparison: <code>3 ≠ 4</code>. Cheap.'],
      focus: ['r3', 's4', 'chk'], states: { r3: 'bad', s4: 'pulse' },
      code: ['check', 'same'] },
    { title: 'A false match: 4 looks right, then 6 ≠ 2',
      text: ['Next is the left <code>4</code>. The roots agree and the left children <code>1 = 1</code> agree too.',
        'But the right children differ, <code>6</code> against <code>2</code>, so this call returns false. A <b>false match</b>: same value on top, different tree below.'],
      focus: ['a4', 'a1', 'a6', 'a4-a1', 'a4-a6', 's4', 's1', 's2', 's4-s1', 's4-s2', 'chk'],
      states: { a4: 'warn', a1: 'good', s1: 'good', a6: 'bad', s2: 'bad' },
      subs: { chk: 'same(4, 4) → false' },
      callout: { node: 'a6', text: '6 ≠ 2: not a copy', below: true }, code: ['same'] },
    { title: 'Keep searching: left, then right',
      text: ['A failed check is not the end. The search moves on with <code>isSubtree(left) or isSubtree(right)</code>.',
        'Nodes <code>1</code>, <code>6</code> and <code>5</code> all fail at once because their values are not <code>4</code>. The <b>outer walk</b> continues to the right side.'],
      focus: ['a1', 'a6', 'b5', 'r-b5', 'chk'], states: { a1: 'bad', a6: 'bad', b5: 'bad' },
      subs: { chk: 'same(5, 4) → false' },
      flows: [{ edge: 'r-b5', label: 'try right', tone: 'info' }],
      code: ['rec'] },
    { title: 'The second 4 is a real copy',
      text: ['At the right <code>4</code>, every pair matches: <code>4 = 4</code>, <code>1 = 1</code>, <code>2 = 2</code>, and all their children are empty on both sides.',
        'Same Tree returns true, and the <code>or</code> carries <b>true</b> up to the root without visiting anything else.'],
      focus: ['b4', 'b1', 'b2', 'b4-b1', 'b4-b2', 'b5-b4', 'r-b5', 's4', 's1', 's2', 'chk', 'ans', 'out'],
      states: { b4: 'good', b1: 'good', b2: 'good', s4: 'good', s1: 'good', s2: 'good', ans: 'good' },
      subs: { chk: 'same(4, 4) → true' },
      flows: [{ edge: 'b5-b4', label: 'true', reverse: true, tone: 'good' }, { edge: 'r-b5', label: 'true', reverse: true, tone: 'good', delay: 0.6 }, { edge: 'out', tone: 'good', delay: 1.2 }],
      code: ['check', 'same'] },
    { title: 'Up to m checks at each of n nodes',
      text: ['The outer walk visits up to <code>n</code> nodes of <code>root</code>; each Same Tree check costs up to <code>m</code>, the size of <code>subRoot</code>. Most checks stop at the first pair.',
        'The call stack holds one walk plus one check, so space is the height.'],
      states: { b4: 'good', b1: 'good', b2: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n · m)', tone: 'warn' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      code: ['base', 'check', 'rec', 'same'], takeaway: 'A matching value is only a candidate: confirm it with a full Same Tree check, else keep walking.' },
  ],
  code: {
    py: `
class Solution:
    def isSubtree(self, root: Optional[TreeNode], subRoot: Optional[TreeNode]) -> bool:
        if root is None:                                   #@base
            return False                                   #@base
        if self.same(root, subRoot):                       #@check
            return True                                    #@check
        return (self.isSubtree(root.left, subRoot) or      #@rec
                self.isSubtree(root.right, subRoot))       #@rec

    def same(self, a: Optional[TreeNode], b: Optional[TreeNode]) -> bool:
        if a is None and b is None:                        #@same
            return True                                    #@same
        if a is None or b is None or a.val != b.val:       #@same
            return False                                   #@same
        return self.same(a.left, b.left) and self.same(a.right, b.right) #@same
`,
    ts: `
function isSubtree(root: TreeNode | null, subRoot: TreeNode | null): boolean {
  if (root === null) return false;                                  //@base
  if (same(root, subRoot)) return true;                             //@check
  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot); //@rec
}

function same(a: TreeNode | null, b: TreeNode | null): boolean {
  if (a === null && b === null) return true;                        //@same
  if (a === null || b === null || a.val !== b.val) return false;    //@same
  return same(a.left, b.left) && same(a.right, b.right);            //@same
}
`,
    js: `
var isSubtree = function (root, subRoot) {
  if (root === null) return false;                                  //@base
  if (same(root, subRoot)) return true;                             //@check
  return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot); //@rec
};

function same(a, b) {
  if (a === null && b === null) return true;                        //@same
  if (a === null || b === null || a.val !== b.val) return false;    //@same
  return same(a.left, b.left) && same(a.right, b.right);            //@same
}
`,
    java: `
class Solution {
    public boolean isSubtree(TreeNode root, TreeNode subRoot) {
        if (root == null) return false;                                 //@base
        if (same(root, subRoot)) return true;                           //@check
        return isSubtree(root.left, subRoot) || isSubtree(root.right, subRoot); //@rec
    }

    private boolean same(TreeNode a, TreeNode b) {
        if (a == null && b == null) return true;                        //@same
        if (a == null || b == null || a.val != b.val) return false;     //@same
        return same(a.left, b.left) && same(a.right, b.right);          //@same
    }
}
`,
  },
  quiz: [
    { q: 'root is 1 with a left child 2, and that 2 has a left child 3. subRoot is a single node 2. Is subRoot a subtree of root?',
      options: ['Yes: root contains a 2', 'Yes: every value of subRoot appears in root', 'No: the 2 in root has a child 3, and a subtree must include all descendants', 'No: subRoot must be at least 2 nodes'],
      answer: 2, why: 'A subtree is a node plus everything below it. Same(2 with child 3, lone 2) fails on the pair (3, empty).' },
    { q: 'root has 1,000 nodes and subRoot has 10. What bounds the worst-case number of node comparisons?',
      options: ['About 1,010 (n + m)', 'About 10,000 (n × m)', 'About 1,000,000 (n²)', 'About 10 (m)'],
      answer: 1, why: 'Each of the n starting nodes may run a Same Tree check that walks up to m pairs before failing.' },
  ],
  readMore: [{ title: 'Subtree of Another Tree', url: 'https://leetcode.com/problems/subtree-of-another-tree/' }],
});
