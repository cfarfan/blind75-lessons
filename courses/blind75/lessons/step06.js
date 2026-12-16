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
      text: ['Each node is called once and does O(1) work: two calls, one swap. The <b>call stack</b> is as deep as the tree is tall: <code>h</code>, which is <code>log n</code> when balanced and <code>n</code> for a chain.'],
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
    cpp: `
class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (!root) return nullptr;                  //@base
        TreeNode* left = invertTree(root->left);    //@rec
        TreeNode* right = invertTree(root->right);  //@rec
        root->left = right;                         //@swap
        root->right = left;                         //@swap
        return root;                                //@ret
    }
};
`,
    go: `
func invertTree(root *TreeNode) *TreeNode {
    if root == nil { return nil }                   //@base
    left := invertTree(root.Left)                   //@rec
    right := invertTree(root.Right)                 //@rec
    root.Left = right                               //@swap
    root.Right = left                               //@swap
    return root                                     //@ret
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
        'A <b>BFS</b> that counts levels gives the same answer with a queue.'],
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
    cpp: `
class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (!root) return 0;                      //@base
        int left = maxDepth(root->left);          //@rec
        int right = maxDepth(root->right);        //@rec
        return 1 + max(left, right);              //@ret
    }
};
`,
    go: `
func maxDepth(root *TreeNode) int {
    if root == nil { return 0 }                   //@base
    left := maxDepth(root.Left)                   //@rec
    right := maxDepth(root.Right)                 //@rec
    return 1 + max(left, right)                   //@ret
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
      text: ['Each pair of nodes is checked once, and the walk stops at the <b>first difference</b>. Time is O(n) for trees of n nodes; the call stack is the height <code>h</code>.'],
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
    cpp: `
class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        if (!p && !q) return true;                                    //@both
        if (!p || !q || p->val != q->val) return false;               //@diff
        return isSameTree(p->left, q->left) && isSameTree(p->right, q->right); //@rec
    }
};
`,
    go: `
func isSameTree(p *TreeNode, q *TreeNode) bool {
    if p == nil && q == nil { return true }                           //@both
    if p == nil || q == nil || p.Val != q.Val { return false }        //@diff
    return isSameTree(p.Left, q.Left) && isSameTree(p.Right, q.Right) //@rec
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
        'The call stack holds <b>one walk plus one check</b>, so space is the height.'],
      states: { b4: 'good', b1: 'good', b2: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n × m)', tone: 'warn' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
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
    cpp: `
class Solution {
public:
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (!root) return false;                                        //@base
        if (same(root, subRoot)) return true;                           //@check
        return isSubtree(root->left, subRoot) || isSubtree(root->right, subRoot); //@rec
    }

private:
    bool same(TreeNode* a, TreeNode* b) {
        if (!a && !b) return true;                                      //@same
        if (!a || !b || a->val != b->val) return false;                 //@same
        return same(a->left, b->left) && same(a->right, b->right);      //@same
    }
};
`,
    go: `
func isSubtree(root *TreeNode, subRoot *TreeNode) bool {
    if root == nil { return false }                                     //@base
    if same(root, subRoot) { return true }                              //@check
    return isSubtree(root.Left, subRoot) || isSubtree(root.Right, subRoot) //@rec
}

func same(a, b *TreeNode) bool {
    if a == nil && b == nil { return true }                             //@same
    if a == nil || b == nil || a.Val != b.Val { return false }          //@same
    return same(a.Left, b.Left) && same(a.Right, b.Right)               //@same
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

window.LESSONS.push({
  id: 'binary-tree-level-order-traversal',
  step: 6,
  title: 'Binary Tree Level Order Traversal: a queue, one level per round',
  summary: 'List the values row by row, top to bottom. A BFS queue holds exactly one level at the start of each round, so each round outputs one row in O(n) total.',
  height: 500,
  nodes: [
    { id: 'n8', label: '8', kind: 'cell', x: 260, y: 90, w: 60 },
    { id: 'n3', label: '3', kind: 'cell', x: 150, y: 210, w: 60 },
    { id: 'n10', label: '10', kind: 'cell', x: 370, y: 210, w: 60 },
    { id: 'n1', label: '1', kind: 'cell', x: 80, y: 330, w: 60 },
    { id: 'n6', label: '6', kind: 'cell', x: 220, y: 330, w: 60 },
    { id: 'n14', label: '14', kind: 'cell', x: 440, y: 330, w: 60 },
    { id: 'dfs', label: 'DFS order', sub: '8, 3, 1, 6, 10, 14: rows mixed up', kind: 'note', x: 720, y: 210, w: 260, hide: 1 },
    { id: 'q', label: 'queue', sub: '[8]', kind: 'data', icon: 'queue', x: 720, y: 80, w: 300, appear: 1 },
    { id: 'lvl', label: 'level', sub: 'size 1: [ ]', kind: 'data', icon: 'list', x: 720, y: 250, w: 300, appear: 1 },
    { id: 'res', label: 'result', sub: '[ ]', kind: 'metric', icon: 'check', x: 720, y: 420, w: 300, appear: 1 },
  ],
  edges: [
    { id: 'e83', from: 'n8', to: 'n3' }, { id: 'e810', from: 'n8', to: 'n10' },
    { id: 'e31', from: 'n3', to: 'n1' }, { id: 'e36', from: 'n3', to: 'n6' },
    { id: 'e1014', from: 'n10', to: 'n14' },
    { id: 'pop', from: 'q', to: 'lvl', label: 'pop', appear: 1 },
    { id: 'add', from: 'lvl', to: 'res', label: 'append', appear: 1 },
  ],
  steps: [
    { title: 'The question: the values, row by row',
      text: ['Return the values grouped by depth, each row left to right: <code>[[8], [3, 10], [1, 6, 14]]</code>.',
        'A recursive DFS dives down first, so it meets <code>1</code> and <code>6</code> before <code>10</code>. Rows come out <b>mixed up</b>; we want to finish one row before starting the next.'],
      focus: ['n8', 'n3', 'n10', 'n1', 'n6', 'n14', 'dfs'],
      metrics: [{ label: 'Nodes', value: '6' }, { label: 'Rows', value: '3', tone: 'info' }] },
    { title: 'Start with the root in a queue',
      text: ['A <b>queue</b> is first in, first out: nodes leave in the order they arrived. Put the root in it.',
        'The trick: at the start of each round, the queue holds exactly one row. Read its size, <code>1</code>, and pop that many nodes.'],
      focus: ['n8', 'q', 'lvl'], states: { n8: 'pulse' },
      code: ['init', 'size'] },
    { title: 'Row 0: pop 8, queue its children',
      text: ['Pop <code>8</code> and add it to the current row. Push its children <code>3</code> and <code>10</code> to the back of the queue.',
        'One node popped, the round is over: append <code>[8]</code> to the result. The queue now holds the <b>next row</b>, and nothing else.'],
      focus: ['n8', 'n3', 'n10', 'e83', 'e810', 'q', 'lvl', 'res', 'pop', 'add'], states: { n8: 'good', n3: 'pulse', n10: 'pulse' },
      subs: { q: '[3, 10]', lvl: 'size 1: [8]', res: '[[8]]' },
      flows: [{ edge: 'pop', label: '8', tone: 'info' }, { edge: 'add', label: '[8]', tone: 'good', delay: 0.9 }],
      code: ['pop', 'push', 'add'] },
    { title: 'Row 1: size 2, pop 3 and 10',
      text: ['The size is now <code>2</code>. Pop <code>3</code> (push <code>1</code>, <code>6</code>), then pop <code>10</code> (push <code>14</code>).',
        'Children join the back, behind the rest of their row, so <b>left to right</b> order holds on every row.'],
      focus: ['n3', 'n10', 'n1', 'n6', 'n14', 'e31', 'e36', 'e1014', 'q', 'lvl', 'res', 'pop', 'add'],
      states: { n8: 'good', n3: 'good', n10: 'good', n1: 'pulse', n6: 'pulse', n14: 'pulse' },
      subs: { q: '[1, 6, 14]', lvl: 'size 2: [3, 10]', res: '[[8], [3, 10]]' },
      flows: [{ edge: 'pop', label: '3, 10', tone: 'info' }, { edge: 'add', label: '[3, 10]', tone: 'good', delay: 0.9 }],
      code: ['size', 'pop', 'push', 'add'] },
    { title: 'Row 2: three leaves, then the queue is empty',
      text: ['Size <code>3</code>: pop <code>1</code>, <code>6</code>, <code>14</code>. They are leaves, so nothing new is pushed.',
        'The queue is <b>empty</b>, the loop ends, and the result holds all three rows.'],
      focus: ['n1', 'n6', 'n14', 'q', 'lvl', 'res', 'pop', 'add'],
      states: { n8: 'good', n3: 'good', n10: 'good', n1: 'good', n6: 'good', n14: 'good', res: 'good' },
      subs: { q: '[ ]', lvl: 'size 3: [1, 6, 14]', res: '[[8], [3, 10], [1, 6, 14]]' },
      flows: [{ edge: 'pop', label: '1, 6, 14', tone: 'info' }, { edge: 'add', label: '[1, 6, 14]', tone: 'good', delay: 0.9 }],
      code: ['pop', 'add'] },
    { title: 'Each node in and out once',
      text: ['Every node is pushed once and popped once: O(n) time. The queue holds at most one row plus its children, so space is the <b>widest row</b> <code>w</code>, up to about <code>n / 2</code> at the bottom of a full tree.'],
      states: { res: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(w)', tone: 'info' }],
      code: ['init', 'size', 'pop', 'push', 'add'], takeaway: 'Row by row → BFS with a queue; its size at the start of a round is one row.' },
  ],
  code: {
    py: `
class Solution:
    def levelOrder(self, root: Optional[TreeNode]) -> List[List[int]]:
        if root is None:                          #@init
            return []                             #@init
        res, q = [], deque([root])                #@init
        while q:                                  #@size
            level = []                            #@size
            for _ in range(len(q)):               #@size
                node = q.popleft()                #@pop
                level.append(node.val)            #@pop
                if node.left: q.append(node.left)     #@push
                if node.right: q.append(node.right)   #@push
            res.append(level)                     #@add
        return res                                #@add
`,
    ts: `
function levelOrder(root: TreeNode | null): number[][] {
  const res: number[][] = [];                     //@init
  if (root === null) return res;                  //@init
  const q: TreeNode[] = [root];                   //@init
  let head = 0;                                   //@init
  while (head < q.length) {                       //@size
    const level: number[] = [];                   //@size
    const end = q.length;                         //@size
    while (head < end) {                          //@size
      const node = q[head++];                     //@pop
      level.push(node.val);                       //@pop
      if (node.left) q.push(node.left);           //@push
      if (node.right) q.push(node.right);         //@push
    }
    res.push(level);                              //@add
  }
  return res;                                     //@add
}
`,
    js: `
var levelOrder = function (root) {
  const res = [];                                 //@init
  if (root === null) return res;                  //@init
  const q = [root];                               //@init
  let head = 0;                                   //@init
  while (head < q.length) {                       //@size
    const level = [];                             //@size
    const end = q.length;                         //@size
    while (head < end) {                          //@size
      const node = q[head++];                     //@pop
      level.push(node.val);                       //@pop
      if (node.left) q.push(node.left);           //@push
      if (node.right) q.push(node.right);         //@push
    }
    res.push(level);                              //@add
  }
  return res;                                     //@add
};
`,
    java: `
class Solution {
    public List<List<Integer>> levelOrder(TreeNode root) {
        List<List<Integer>> res = new ArrayList<>();          //@init
        if (root == null) return res;                         //@init
        Deque<TreeNode> q = new ArrayDeque<>();               //@init
        q.offer(root);                                        //@init
        while (!q.isEmpty()) {                                //@size
            List<Integer> level = new ArrayList<>();          //@size
            for (int n = q.size(); n > 0; n--) {              //@size
                TreeNode node = q.poll();                     //@pop
                level.add(node.val);                          //@pop
                if (node.left != null) q.offer(node.left);    //@push
                if (node.right != null) q.offer(node.right);  //@push
            }
            res.add(level);                                   //@add
        }
        return res;                                           //@add
    }
}
`,
    cpp: `
class Solution {
public:
    vector<vector<int>> levelOrder(TreeNode* root) {
        vector<vector<int>> res;                              //@init
        if (!root) return res;                                //@init
        queue<TreeNode*> q;                                   //@init
        q.push(root);                                         //@init
        while (!q.empty()) {                                  //@size
            vector<int> level;                                //@size
            for (int n = q.size(); n > 0; n--) {              //@size
                TreeNode* node = q.front(); q.pop();          //@pop
                level.push_back(node->val);                   //@pop
                if (node->left) q.push(node->left);           //@push
                if (node->right) q.push(node->right);         //@push
            }
            res.push_back(level);                             //@add
        }
        return res;                                           //@add
    }
};
`,
    go: `
func levelOrder(root *TreeNode) [][]int {
    res := [][]int{}                                          //@init
    if root == nil { return res }                             //@init
    q := []*TreeNode{root}                                    //@init
    for len(q) > 0 {                                          //@size
        n := len(q)                                           //@size
        level := make([]int, 0, n)                            //@size
        for i := 0; i < n; i++ {                              //@size
            node := q[0]; q = q[1:]                           //@pop
            level = append(level, node.Val)                   //@pop
            if node.Left != nil { q = append(q, node.Left) }   //@push
            if node.Right != nil { q = append(q, node.Right) } //@push
        }
        res = append(res, level)                              //@add
    }
    return res                                                //@add
}
`,
  },
  quiz: [
    { q: 'Root 5 has children 2 and 9; 2 has a right child 4; 9 has a left child 7. What does level order return?',
      options: ['[[5], [2, 9], [4, 7]]', '[[5], [2, 9], [7, 4]]', '[[5, 2, 9], [4, 7]]', '[[5], [2, 4], [9, 7]]'],
      answer: 0, why: 'Each row is read left to right: 4 sits under 2, which is left of 9, so 4 comes before 7.' },
    { q: 'You drop the inner loop and just pop one node per round, appending a row each time. What goes wrong?',
      options: ['Nodes come out in DFS order', 'Every row holds a single value, so rows are no longer grouped by depth', 'Some nodes are skipped', 'It never stops'],
      answer: 1, why: 'The order is still BFS, but the size snapshot is what marks where one row ends and the next begins.' },
  ],
  readMore: [{ title: 'Binary Tree Level Order Traversal', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' }],
});

window.LESSONS.push({
  id: 'construct-binary-tree-from-preorder-and-inorder-traversal',
  step: 6,
  title: 'Construct Binary Tree from Preorder and Inorder Traversal: preorder picks the root, inorder splits',
  summary: 'Rebuild a tree from two traversals. Preorder gives each subtree\'s root in turn; a map from value to index finds it in inorder in O(1), which splits left from right, so the whole build is O(n).',
  height: 500,
  groups: [
    { id: 'gpre', label: 'preorder', x: 40, y: 20, w: 400, h: 110 },
    { id: 'gin', label: 'inorder', x: 520, y: 20, w: 400, h: 110 },
  ],
  nodes: [
    { id: 'p0', label: '6', tag: '0', kind: 'cell', x: 100, y: 85, w: 56 },
    { id: 'p1', label: '2', tag: '1', kind: 'cell', x: 170, y: 85, w: 56 },
    { id: 'p2', label: '1', tag: '2', kind: 'cell', x: 240, y: 85, w: 56 },
    { id: 'p3', label: '4', tag: '3', kind: 'cell', x: 310, y: 85, w: 56 },
    { id: 'p4', label: '8', tag: '4', kind: 'cell', x: 380, y: 85, w: 56 },
    { id: 'i0', label: '1', tag: '0', kind: 'cell', x: 580, y: 85, w: 56 },
    { id: 'i1', label: '2', tag: '1', kind: 'cell', x: 650, y: 85, w: 56 },
    { id: 'i2', label: '4', tag: '2', kind: 'cell', x: 720, y: 85, w: 56 },
    { id: 'i3', label: '6', tag: '3', kind: 'cell', x: 790, y: 85, w: 56 },
    { id: 'i4', label: '8', tag: '4', kind: 'cell', x: 860, y: 85, w: 56 },
    { id: 't6', label: '6', kind: 'cell', x: 400, y: 220, w: 60, appear: 1 },
    { id: 't2', label: '2', kind: 'cell', x: 260, y: 330, w: 60, appear: 2 },
    { id: 't8', label: '8', kind: 'cell', x: 540, y: 330, w: 60, appear: 4 },
    { id: 't1', label: '1', kind: 'cell', x: 180, y: 440, w: 60, appear: 3 },
    { id: 't4', label: '4', kind: 'cell', x: 340, y: 440, w: 60, appear: 3 },
    { id: 'idx', label: 'idx', sub: '{1:0, 2:1, 4:2, 6:3, 8:4}', kind: 'data', icon: 'table', x: 790, y: 250, w: 260, appear: 1 },
    { id: 'call', label: 'current call', sub: 'build(0, 4) → 6', kind: 'data', icon: 'layers', x: 790, y: 400, w: 260, appear: 1 },
  ],
  edges: [
    { id: 'e62', from: 't6', to: 't2', appear: 2 }, { id: 'e68', from: 't6', to: 't8', appear: 4 },
    { id: 'e21', from: 't2', to: 't1', appear: 3 }, { id: 'e24', from: 't2', to: 't4', appear: 3 },
  ],
  steps: [
    { title: 'The question: rebuild the tree from two lists',
      text: ['You get the <b>preorder</b> (node, left, right) and inorder (left, node, right) walks of a tree with distinct values. Rebuild the tree.',
        'Searching inorder for each root costs a scan per node: <code>O(n²)</code> on a long chain. We can do it in one pass.'],
      focus: ['gpre', 'gin'],
      metrics: [{ label: 'Nodes', value: '5' }, { label: 'Scan for each root', value: 'O(n²)', tone: 'bad' }] },
    { title: 'Preorder\'s first value is the root',
      text: ['Preorder always starts with the root: <code>6</code>. An <b>index map</b> built once from inorder says <code>6</code> sits at index <code>3</code>.',
        'Everything left of it in inorder, <code>1, 2, 4</code>, is the left subtree; <code>8</code> is the right subtree.'],
      focus: ['p0', 'i0', 'i1', 'i2', 'i3', 'i4', 't6', 'idx', 'call'],
      states: { p0: 'pulse', i3: 'good', i0: 'warn', i1: 'warn', i2: 'warn', t6: 'good' },
      callout: { node: 'idx', text: 'idx[6] = 3: left 0..2, right 4..4', below: true }, code: ['map', 'root', 'split'] },
    { title: 'The next preorder value roots the left part',
      text: ['Recurse on the left range <code>0..2</code> first. The next preorder value, <code>2</code>, is its root.',
        'The map puts <code>2</code> at index <code>1</code>: <code>1</code> goes left, <code>4</code> goes right. Each call only needs a <b>range</b> of inorder, never a copy.'],
      focus: ['p1', 'i0', 'i1', 'i2', 't6', 't2', 'e62', 'idx', 'call'],
      states: { p1: 'pulse', i1: 'good', i0: 'warn', t2: 'good' },
      subs: { call: 'build(0, 2) → 2' }, code: ['root', 'split', 'rec'] },
    { title: 'Leaves: one-value ranges, empty children',
      text: ['Range <code>0..0</code> takes the next value <code>1</code>; its child ranges <code>0..-1</code> and <code>1..0</code> are empty, the <b>base case</b>, so both children are null.',
        'Range <code>2..2</code> then takes <code>4</code> the same way.'],
      focus: ['p2', 'p3', 'i0', 'i2', 't2', 't1', 't4', 'e21', 'e24', 'call'],
      states: { p2: 'pulse', p3: 'pulse', i0: 'good', i2: 'good', t1: 'good', t4: 'good' },
      subs: { call: 'build(0, 0) → 1, build(2, 2) → 4' }, code: ['base', 'root'] },
    { title: 'Back at 6, the right range takes 8',
      text: ['The left subtree used exactly the next three preorder values. That is why the left side must be built <b>first</b>: preorder lists the whole left subtree before the right.',
        'Range <code>4..4</code> takes <code>8</code>. Every value is placed.'],
      focus: ['p4', 'i4', 't6', 't8', 'e68', 'call'],
      states: { p4: 'pulse', i4: 'good', t6: 'good', t2: 'good', t8: 'good', t1: 'good', t4: 'good' },
      subs: { call: 'build(4, 4) → 8' }, code: ['rec'] },
    { title: 'O(1) per node thanks to the map',
      text: ['Each node is created once, and the map turns "where is the root in inorder?" into <b>one lookup</b>. Time O(n); the map and the call stack take O(n) space.'],
      states: { t6: 'good', t2: 'good', t8: 'good', t1: 'good', t4: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['map', 'base', 'root', 'split', 'rec'], takeaway: 'Preorder gives the next root; its inorder position splits left from right. Map values to indexes first.' },
  ],
  code: {
    py: `
class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        idx = {v: i for i, v in enumerate(inorder)}     #@map
        pre = 0                                         #@map

        def build(lo: int, hi: int) -> Optional[TreeNode]:
            nonlocal pre
            if lo > hi:                                 #@base
                return None                             #@base
            root = TreeNode(preorder[pre])              #@root
            pre += 1                                    #@root
            mid = idx[root.val]                         #@split
            root.left = build(lo, mid - 1)              #@rec
            root.right = build(mid + 1, hi)             #@rec
            return root                                 #@rec

        return build(0, len(inorder) - 1)
`,
    ts: `
function buildTree(preorder: number[], inorder: number[]): TreeNode | null {
  const idx = new Map<number, number>();                //@map
  inorder.forEach((v, i) => idx.set(v, i));             //@map
  let pre = 0;                                          //@map
  const build = (lo: number, hi: number): TreeNode | null => {
    if (lo > hi) return null;                           //@base
    const root = new TreeNode(preorder[pre++]);         //@root
    const mid = idx.get(root.val)!;                     //@split
    root.left = build(lo, mid - 1);                     //@rec
    root.right = build(mid + 1, hi);                    //@rec
    return root;                                        //@rec
  };
  return build(0, inorder.length - 1);
}
`,
    js: `
var buildTree = function (preorder, inorder) {
  const idx = new Map();                                //@map
  inorder.forEach((v, i) => idx.set(v, i));             //@map
  let pre = 0;                                          //@map
  const build = (lo, hi) => {
    if (lo > hi) return null;                           //@base
    const root = new TreeNode(preorder[pre++]);         //@root
    const mid = idx.get(root.val);                      //@split
    root.left = build(lo, mid - 1);                     //@rec
    root.right = build(mid + 1, hi);                    //@rec
    return root;                                        //@rec
  };
  return build(0, inorder.length - 1);
};
`,
    java: `
class Solution {
    private Map<Integer, Integer> idx = new HashMap<>();
    private int[] preorder;
    private int pre = 0;

    public TreeNode buildTree(int[] preorder, int[] inorder) {
        this.preorder = preorder;
        for (int i = 0; i < inorder.length; i++) idx.put(inorder[i], i);  //@map
        return build(0, inorder.length - 1);
    }

    private TreeNode build(int lo, int hi) {
        if (lo > hi) return null;                       //@base
        TreeNode root = new TreeNode(preorder[pre++]);  //@root
        int mid = idx.get(root.val);                    //@split
        root.left = build(lo, mid - 1);                 //@rec
        root.right = build(mid + 1, hi);                //@rec
        return root;                                    //@rec
    }
}
`,
    cpp: `
class Solution {
    unordered_map<int, int> idx;
    int pre = 0;

    TreeNode* build(vector<int>& preorder, int lo, int hi) {
        if (lo > hi) return nullptr;                    //@base
        TreeNode* root = new TreeNode(preorder[pre++]); //@root
        int mid = idx[root->val];                       //@split
        root->left = build(preorder, lo, mid - 1);      //@rec
        root->right = build(preorder, mid + 1, hi);     //@rec
        return root;                                    //@rec
    }

public:
    TreeNode* buildTree(vector<int>& preorder, vector<int>& inorder) {
        for (int i = 0; i < (int)inorder.size(); i++) idx[inorder[i]] = i; //@map
        return build(preorder, 0, (int)inorder.size() - 1);
    }
};
`,
    go: `
func buildTree(preorder []int, inorder []int) *TreeNode {
    idx := make(map[int]int, len(inorder))              //@map
    for i, v := range inorder { idx[v] = i }            //@map
    pre := 0                                            //@map
    var build func(lo, hi int) *TreeNode
    build = func(lo, hi int) *TreeNode {
        if lo > hi { return nil }                       //@base
        root := &TreeNode{Val: preorder[pre]}           //@root
        pre++                                           //@root
        mid := idx[root.Val]                            //@split
        root.Left = build(lo, mid-1)                    //@rec
        root.Right = build(mid+1, hi)                   //@rec
        return root                                     //@rec
    }
    return build(0, len(inorder)-1)
}
`,
  },
  quiz: [
    { q: 'preorder = [4, 7, 9], inorder = [7, 4, 9]. What tree do you get?',
      options: ['4 with left child 7 and right child 9', '7 with right child 4, which has right child 9', '4 with left child 9 and right child 7', 'A chain 4 → 7 → 9'],
      answer: 0, why: 'Preorder says 4 is the root. In inorder, 7 is left of 4 and 9 is right of it, so each is a one-node subtree on that side.' },
    { q: 'You build root.right before root.left, keeping the same preorder pointer. What happens?',
      options: ['Same tree, just built in another order', 'The right subtree grabs the left subtree\'s values from preorder, so the tree comes out wrong', 'It is faster', 'Only the leaves change'],
      answer: 1, why: 'Preorder lists the root, then the entire left subtree, then the right. The pointer only works if the calls consume values in that same order.' },
  ],
  readMore: [{ title: 'Construct Binary Tree from Preorder and Inorder Traversal', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' }],
});

window.LESSONS.push({
  id: 'binary-tree-maximum-path-sum',
  step: 6,
  title: 'Binary Tree Maximum Path Sum: return one branch, score both',
  summary: 'Find the connected path with the largest sum, anywhere in the tree. Each node scores the path that bends through it, but hands its parent only its best single branch, all in O(n).',
  height: 460,
  nodes: [
    { id: 'r', label: '-4', sub: ' ', kind: 'cell', x: 300, y: 80, w: 84 },
    { id: 'n5', label: '5', sub: ' ', kind: 'cell', x: 170, y: 210, w: 84 },
    { id: 'n7', label: '7', sub: ' ', kind: 'cell', x: 430, y: 210, w: 84 },
    { id: 'm1', label: '-1', sub: ' ', kind: 'cell', x: 100, y: 340, w: 84 },
    { id: 'n6', label: '6', sub: ' ', kind: 'cell', x: 350, y: 340, w: 84 },
    { id: 'n3', label: '3', sub: ' ', kind: 'cell', x: 510, y: 340, w: 84 },
    { id: 'rule', label: 'Two numbers per node', sub: 'here: val + L + R · up: val + max(L, R)', kind: 'note', x: 770, y: 250, w: 300, appear: 3 },
    { id: 'best', label: 'best', sub: '-∞', kind: 'metric', icon: 'chart', x: 780, y: 90, w: 200, appear: 1 },
  ],
  edges: [
    { id: 'r5', from: 'r', to: 'n5' }, { id: 'r7', from: 'r', to: 'n7' },
    { id: 'e5m', from: 'n5', to: 'm1' },
    { id: 'e76', from: 'n7', to: 'n6' }, { id: 'e73', from: 'n7', to: 'n3' },
  ],
  steps: [
    { title: 'The question: the largest path sum',
      text: ['A path is a chain of connected nodes, each used once. It can start and end anywhere and need not touch the root. Find the largest sum.',
        'Values can be negative, so longer is not always better. Trying every pair of endpoints is <b>O(n²)</b> paths.'],
      focus: ['r', 'n5', 'n7', 'm1', 'n6', 'n3'],
      metrics: [{ label: 'Nodes', value: '6' }, { label: 'Endpoint pairs', value: 'O(n²)', tone: 'bad' }] },
    { title: 'Bottom up: a negative branch counts as 0',
      text: ['Leaf <code>-1</code> offers its parent a gain of <code>-1</code>. Taking it would only lower any sum, so <code>5</code> <b>clamps</b> it: <code>max(-1, 0) = 0</code>, as if the branch were not there.',
        'The path through <code>5</code> is just <code>5</code>; the best so far is 5.'],
      focus: ['m1', 'n5', 'e5m', 'best'], states: { m1: 'bad', n5: 'pulse' },
      subs: { m1: 'up -1', n5: 'up 5', best: '5' },
      flows: [{ edge: 'e5m', label: '-1 → 0', reverse: true, tone: 'bad' }],
      code: ['base', 'clamp'] },
    { title: 'At 7 the path bends through both children',
      text: ['Leaves <code>6</code> and <code>3</code> return 6 and 3. At <code>7</code>, the best path that has 7 as its top node uses <b>both</b> sides: <code>6 + 7 + 3 = 16</code>.',
        'That beats 5, so <code>best = 16</code>.'],
      focus: ['n7', 'n6', 'n3', 'e76', 'e73', 'best'], states: { n6: 'good', n7: 'good', n3: 'good', best: 'good' },
      subs: { n6: 'up 6', n3: 'up 3', best: '16' },
      flows: [{ edge: 'e76', label: '6', reverse: true, tone: 'info' }, { edge: 'e73', label: '3', reverse: true, tone: 'info', delay: 0.4 }],
      callout: { node: 'n7', text: 'path here: 6 + 7 + 3 = 16' }, code: ['clamp', 'path'] },
    { title: 'But 7 hands up only one branch',
      text: ['A path that continues to the parent cannot fork, so it can use only one of 7\'s sides. Node 7 returns its <b>gain</b>: <code>7 + max(6, 3) = 13</code>.',
        'Score both branches at the node; return one branch to the parent.'],
      focus: ['n7', 'r', 'r7', 'rule'], states: { n7: 'pulse' },
      subs: { n7: 'up 13' },
      flows: [{ edge: 'r7', label: '13', reverse: true, tone: 'good' }],
      code: ['up'] },
    { title: 'The root cannot beat 16',
      text: ['At the root: <code>5 + (-4) + 13 = 14</code>. Less than 16, so the best stays.',
        'The answer is <code>16</code>, the path <code>6 → 7 → 3</code>. It never touches the root: the <b>running max</b> caught it at 7.'],
      focus: ['r', 'n5', 'n7', 'r5', 'r7', 'best'], states: { r: 'warn', n6: 'good', n7: 'good', n3: 'good', best: 'good' },
      subs: { r: 'path 14' },
      flows: [{ edge: 'r5', label: '5', reverse: true, tone: 'info' }, { edge: 'r7', label: '13', reverse: true, tone: 'info', delay: 0.4 }],
      callout: { node: 'best', text: 'root: 5 - 4 + 13 = 14 < 16', below: true }, code: ['path', 'ret'] },
    { title: 'One pass, two roles per node',
      text: ['Each node is visited once with O(1) work, so time is O(n). The stack is the tree height.',
        'Start <code>best</code> at <b>minus infinity</b>, not 0: a tree of only negative values still has a best path, its largest single node.'],
      states: { n6: 'good', n7: 'good', n3: 'good', best: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      code: ['init', 'base', 'clamp', 'path', 'up', 'ret'], takeaway: 'Return to the parent what it can extend (one branch); record at the node what it can complete (both).' },
  ],
  code: {
    py: `
class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        best = -math.inf                                 #@init

        def gain(node: Optional[TreeNode]) -> int:
            nonlocal best
            if node is None:                             #@base
                return 0                                 #@base
            left = max(gain(node.left), 0)               #@clamp
            right = max(gain(node.right), 0)             #@clamp
            best = max(best, node.val + left + right)    #@path
            return node.val + max(left, right)           #@up

        gain(root)                                       #@ret
        return best                                      #@ret
`,
    ts: `
function maxPathSum(root: TreeNode | null): number {
  let best = -Infinity;                                  //@init
  const gain = (node: TreeNode | null): number => {
    if (node === null) return 0;                         //@base
    const left = Math.max(gain(node.left), 0);           //@clamp
    const right = Math.max(gain(node.right), 0);         //@clamp
    best = Math.max(best, node.val + left + right);      //@path
    return node.val + Math.max(left, right);             //@up
  };
  gain(root);                                            //@ret
  return best;                                           //@ret
}
`,
    js: `
var maxPathSum = function (root) {
  let best = -Infinity;                                  //@init
  const gain = (node) => {
    if (node === null) return 0;                         //@base
    const left = Math.max(gain(node.left), 0);           //@clamp
    const right = Math.max(gain(node.right), 0);         //@clamp
    best = Math.max(best, node.val + left + right);      //@path
    return node.val + Math.max(left, right);             //@up
  };
  gain(root);                                            //@ret
  return best;                                           //@ret
};
`,
    java: `
class Solution {
    private int best = Integer.MIN_VALUE;                //@init

    public int maxPathSum(TreeNode root) {
        gain(root);                                      //@ret
        return best;                                     //@ret
    }

    private int gain(TreeNode node) {
        if (node == null) return 0;                      //@base
        int left = Math.max(gain(node.left), 0);         //@clamp
        int right = Math.max(gain(node.right), 0);       //@clamp
        best = Math.max(best, node.val + left + right);  //@path
        return node.val + Math.max(left, right);         //@up
    }
}
`,
    cpp: `
class Solution {
    int best = INT_MIN;                                  //@init

    int gain(TreeNode* node) {
        if (!node) return 0;                             //@base
        int left = max(gain(node->left), 0);             //@clamp
        int right = max(gain(node->right), 0);           //@clamp
        best = max(best, node->val + left + right);      //@path
        return node->val + max(left, right);             //@up
    }

public:
    int maxPathSum(TreeNode* root) {
        gain(root);                                      //@ret
        return best;                                     //@ret
    }
};
`,
    go: `
func maxPathSum(root *TreeNode) int {
    best := math.MinInt                                  //@init
    var gain func(node *TreeNode) int
    gain = func(node *TreeNode) int {
        if node == nil { return 0 }                      //@base
        left := max(gain(node.Left), 0)                  //@clamp
        right := max(gain(node.Right), 0)                //@clamp
        best = max(best, node.Val+left+right)            //@path
        return node.Val + max(left, right)               //@up
    }
    gain(root)                                           //@ret
    return best                                          //@ret
}
`,
  },
  quiz: [
    { q: 'Node 10 has a left leaf 20 and a right leaf -30. What gain does 10 return to its parent?',
      options: ['30', '0', '20', '-10'],
      answer: 0, why: 'The -30 branch is clamped to 0, and the parent may extend only one branch: 10 + max(20, 0) = 30.' },
    { q: 'The whole tree is a single node with value -7. What should maxPathSum return?',
      options: ['0', '-∞', '-7', '7'],
      answer: 2, why: 'A path has at least one node. best starts at minus infinity, and the clamp to 0 applies only to child gains, so the root alone gives -7.' },
  ],
  readMore: [{ title: 'Binary Tree Maximum Path Sum', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' }],
});

window.LESSONS.push({
  id: 'serialize-and-deserialize-binary-tree',
  step: 6,
  title: 'Serialize and Deserialize Binary Tree: preorder with null markers',
  summary: 'Turn a tree into a string and back. Writing a marker for every empty child makes a plain preorder list unambiguous, and reading it back in the same order rebuilds the tree in O(n).',
  height: 520,
  groups: [
    { id: 'gorig', label: 'root', x: 40, y: 20, w: 400, h: 330 },
    { id: 'gnew', label: 'deserialize(data)', x: 520, y: 20, w: 400, h: 330, appear: 3 },
    { id: 'gdata', label: 'data', x: 150, y: 385, w: 660, h: 115, appear: 1 },
  ],
  nodes: [
    { id: 'o7', label: '7', kind: 'cell', x: 240, y: 90, w: 60 },
    { id: 'o2', label: '2', kind: 'cell', x: 150, y: 200, w: 60 },
    { id: 'o5', label: '5', kind: 'cell', x: 330, y: 200, w: 60 },
    { id: 'o9', label: '9', kind: 'cell', x: 210, y: 305, w: 60 },
    { id: 'd7', label: '7', kind: 'cell', x: 720, y: 90, w: 60, appear: 3 },
    { id: 'd2', label: '2', kind: 'cell', x: 630, y: 200, w: 60, appear: 3 },
    { id: 'd5', label: '5', kind: 'cell', x: 810, y: 200, w: 60, appear: 4 },
    { id: 'd9', label: '9', kind: 'cell', x: 690, y: 305, w: 60, appear: 4 },
    { id: 's0', label: '7', tag: '0', kind: 'cell', x: 200, y: 450, w: 56, appear: 1 },
    { id: 's1', label: '2', tag: '1', kind: 'cell', x: 270, y: 450, w: 56, appear: 1 },
    { id: 's2', label: '#', tag: '2', kind: 'cell', x: 340, y: 450, w: 56, appear: 1 },
    { id: 's3', label: '9', tag: '3', kind: 'cell', x: 410, y: 450, w: 56, appear: 2 },
    { id: 's4', label: '#', tag: '4', kind: 'cell', x: 480, y: 450, w: 56, appear: 2 },
    { id: 's5', label: '#', tag: '5', kind: 'cell', x: 550, y: 450, w: 56, appear: 2 },
    { id: 's6', label: '5', tag: '6', kind: 'cell', x: 620, y: 450, w: 56, appear: 2 },
    { id: 's7', label: '#', tag: '7', kind: 'cell', x: 690, y: 450, w: 56, appear: 2 },
    { id: 's8', label: '#', tag: '8', kind: 'cell', x: 760, y: 450, w: 56, appear: 2 },
    { id: 'amb', label: 'Values only', sub: '7, 2, 9, 5: is 9 left or right of 2? 14 shapes fit', kind: 'note', x: 720, y: 190, w: 280, hide: 1 },
  ],
  edges: [
    { id: 'o72', from: 'o7', to: 'o2' }, { id: 'o75', from: 'o7', to: 'o5' }, { id: 'o29', from: 'o2', to: 'o9' },
    { id: 'd72', from: 'd7', to: 'd2', appear: 3 }, { id: 'd75', from: 'd7', to: 'd5', appear: 4 }, { id: 'd29', from: 'd2', to: 'd9', appear: 4 },
  ],
  steps: [
    { title: 'The question: a string that keeps the shape',
      text: ['Write <code>serialize</code> to turn a tree into a string and <code>deserialize</code> to rebuild the exact same tree from it.',
        'Values alone are not enough. The preorder <code>7, 2, 9, 5</code> does not say whether <code>9</code> is the left or the right child of <code>2</code>: <b>14</b> different trees share it.'],
      focus: ['gorig', 'o7', 'o2', 'o5', 'o9', 'amb'],
      metrics: [{ label: 'Nodes', value: '4' }, { label: 'Trees with preorder 7 2 9 5', value: '14', tone: 'bad' }] },
    { title: 'Serialize: preorder, plus # for every empty child',
      text: ['Walk in <b>preorder</b>: write the node, then its left subtree, then its right.',
        'Write <code>7</code>, then <code>2</code>. Node 2 has no left child, so write <code>#</code>. That marker is what pins <code>9</code> to the right side later.'],
      focus: ['o7', 'o2', 'o72', 's0', 's1', 's2', 'gdata'], states: { o7: 'good', o2: 'good', s2: 'warn' },
      code: ['sval', 'snull'] },
    { title: 'The whole tree in 9 tokens',
      text: ['Then <code>9</code> and its two empty children <code>#, #</code>, then <code>5, #, #</code>.',
        'The string is <code>"7,2,#,9,#,#,5,#,#"</code>. A tree with <code>n</code> nodes always has <code>n + 1</code> <b>null markers</b>: 4 nodes, 5 markers.'],
      focus: ['o9', 'o5', 'o29', 'o75', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 'gdata'],
      states: { o7: 'good', o2: 'good', o9: 'good', o5: 'good', s2: 'warn', s4: 'warn', s5: 'warn', s7: 'warn', s8: 'warn' },
      code: ['sval', 'snull', 'join'] },
    { title: 'Deserialize: read in the same order',
      text: ['Split the string and read the tokens one by one with the <b>same recursion</b>: a value makes a node, then builds its left child, then its right.',
        '<code>7</code> is the root, <code>2</code> its left child, and <code>#</code> tells us 2\'s left is empty: return null right away.'],
      focus: ['s0', 's1', 's2', 'd7', 'd2', 'd72', 'gnew'], states: { s0: 'pulse', s1: 'pulse', s2: 'warn', d7: 'good', d2: 'good' },
      callout: { node: 'd2', text: '# → null: 2 has no left child', below: true },
      code: ['split', 'read', 'dnull', 'dval'] },
    { title: '9 lands on the right, then 5',
      text: ['The next token, <code>9</code>, is now 2\'s right child; two <code>#</code> close it. Back at 7, <code>5</code> becomes the right child and two more <code>#</code> close it.',
        'Every token is used exactly once, and the rebuilt tree <b>matches</b> the original.'],
      focus: ['s3', 's4', 's5', 's6', 's7', 's8', 'd9', 'd5', 'd29', 'd75', 'gnew'],
      states: { d7: 'good', d2: 'good', d9: 'good', d5: 'good', s3: 'pulse', s6: 'pulse' },
      code: ['read', 'dnull', 'dval'] },
    { title: 'Linear both ways',
      text: ['Each node and each marker is written once and read once: <b>linear time</b> both ways. The string holds <code>2n + 1</code> tokens, and the recursion uses the tree height.'],
      states: { o7: 'good', o2: 'good', o9: 'good', o5: 'good', d7: 'good', d2: 'good', d9: 'good', d5: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['sval', 'snull', 'read', 'dnull', 'dval'], takeaway: 'Record the empty children too, and read back in the order you wrote.' },
  ],
  code: {
    py: `
class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        out = []
        def walk(node: Optional[TreeNode]) -> None:
            if node is None:                 #@snull
                out.append('#')              #@snull
                return                       #@snull
            out.append(str(node.val))        #@sval
            walk(node.left)                  #@sval
            walk(node.right)                 #@sval
        walk(root)
        return ','.join(out)                 #@join

    def deserialize(self, data: str) -> Optional[TreeNode]:
        tokens = iter(data.split(','))       #@split
        def build() -> Optional[TreeNode]:
            t = next(tokens)                 #@read
            if t == '#':                     #@dnull
                return None                  #@dnull
            node = TreeNode(int(t))          #@dval
            node.left = build()              #@dval
            node.right = build()             #@dval
            return node                      #@dval
        return build()
`,
    ts: `
function serialize(root: TreeNode | null): string {
  const out: string[] = [];
  const walk = (node: TreeNode | null): void => {
    if (node === null) { out.push('#'); return; }  //@snull
    out.push(String(node.val));                     //@sval
    walk(node.left);                                //@sval
    walk(node.right);                               //@sval
  };
  walk(root);
  return out.join(',');                             //@join
}

function deserialize(data: string): TreeNode | null {
  const tokens = data.split(',');                   //@split
  let i = 0;                                        //@split
  const build = (): TreeNode | null => {
    const t = tokens[i++];                          //@read
    if (t === '#') return null;                     //@dnull
    const node = new TreeNode(Number(t));           //@dval
    node.left = build();                            //@dval
    node.right = build();                           //@dval
    return node;                                    //@dval
  };
  return build();
}
`,
    js: `
var serialize = function (root) {
  const out = [];
  const walk = (node) => {
    if (node === null) { out.push('#'); return; }  //@snull
    out.push(String(node.val));                     //@sval
    walk(node.left);                                //@sval
    walk(node.right);                               //@sval
  };
  walk(root);
  return out.join(',');                             //@join
};

var deserialize = function (data) {
  const tokens = data.split(',');                   //@split
  let i = 0;                                        //@split
  const build = () => {
    const t = tokens[i++];                          //@read
    if (t === '#') return null;                     //@dnull
    const node = new TreeNode(Number(t));           //@dval
    node.left = build();                            //@dval
    node.right = build();                           //@dval
    return node;                                    //@dval
  };
  return build();
};
`,
    java: `
public class Codec {
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        walk(root, sb);
        return sb.substring(0, sb.length() - 1);           //@join
    }

    private void walk(TreeNode node, StringBuilder sb) {
        if (node == null) { sb.append("#,"); return; }     //@snull
        sb.append(node.val).append(',');                    //@sval
        walk(node.left, sb);                                //@sval
        walk(node.right, sb);                               //@sval
    }

    public TreeNode deserialize(String data) {
        Deque<String> tokens = new ArrayDeque<>(Arrays.asList(data.split(","))); //@split
        return build(tokens);
    }

    private TreeNode build(Deque<String> tokens) {
        String t = tokens.poll();                           //@read
        if (t.equals("#")) return null;                     //@dnull
        TreeNode node = new TreeNode(Integer.parseInt(t));  //@dval
        node.left = build(tokens);                          //@dval
        node.right = build(tokens);                         //@dval
        return node;                                        //@dval
    }
}
`,
    cpp: `
class Codec {
    void walk(TreeNode* node, string& out) {
        if (!node) { out += "#,"; return; }                 //@snull
        out += to_string(node->val) + ',';                  //@sval
        walk(node->left, out);                              //@sval
        walk(node->right, out);                             //@sval
    }

    TreeNode* build(istringstream& in) {
        string t;
        getline(in, t, ',');                                //@read
        if (t == "#") return nullptr;                       //@dnull
        TreeNode* node = new TreeNode(stoi(t));             //@dval
        node->left = build(in);                             //@dval
        node->right = build(in);                            //@dval
        return node;                                        //@dval
    }

public:
    string serialize(TreeNode* root) {
        string out;
        walk(root, out);
        out.pop_back();                                     //@join
        return out;                                         //@join
    }

    TreeNode* deserialize(string data) {
        istringstream in(data);                             //@split
        return build(in);
    }
};
`,
    go: `
type Codec struct{}

func Constructor() Codec { return Codec{} }

func (c *Codec) serialize(root *TreeNode) string {
    var out []string
    var walk func(node *TreeNode)
    walk = func(node *TreeNode) {
        if node == nil { out = append(out, "#"); return }   //@snull
        out = append(out, strconv.Itoa(node.Val))           //@sval
        walk(node.Left)                                     //@sval
        walk(node.Right)                                    //@sval
    }
    walk(root)
    return strings.Join(out, ",")                           //@join
}

func (c *Codec) deserialize(data string) *TreeNode {
    tokens := strings.Split(data, ",")                      //@split
    i := 0                                                  //@split
    var build func() *TreeNode
    build = func() *TreeNode {
        t := tokens[i]; i++                                 //@read
        if t == "#" { return nil }                          //@dnull
        v, _ := strconv.Atoi(t)                             //@dval
        node := &TreeNode{Val: v}                           //@dval
        node.Left = build()                                 //@dval
        node.Right = build()                                //@dval
        return node                                         //@dval
    }
    return build()
}
`,
  },
  quiz: [
    { q: 'Deserialize "3,#,8,#,#" with this scheme. What tree do you get?',
      options: ['3 with left child 8', '3 with right child 8', '8 with left child 3', 'Just 3; the rest is ignored'],
      answer: 1, why: 'After 3, the next token is 3\'s left child: # means empty. The following 8 is therefore its right child, closed by two #.' },
    { q: 'A tree has 10 nodes. How many # markers does its serialized string contain?',
      options: ['10', '20', 'It depends on the shape', '11'],
      answer: 3, why: 'Ten nodes have 20 child slots. Nine are filled (every node but the root is someone\'s child), so 11 are empty, whatever the shape.' },
  ],
  readMore: [{ title: 'Serialize and Deserialize Binary Tree', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' }],
});
