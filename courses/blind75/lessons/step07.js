// Step 7: BSTs, Tries & Heaps
window.LESSONS.push({
  id: 'validate-binary-search-tree',
  step: 7,
  title: 'Validate Binary Search Tree: pass the allowed range down',
  summary: 'Is this tree a real BST? Hand every node the range its value must fall in, and one walk answers it in O(n).',
  height: 480,
  nodes: [
    { id: 'n8', label: '8', sub: ' ', kind: 'cell', x: 480, y: 80, w: 100 },
    { id: 'n4', label: '4', sub: ' ', kind: 'cell', x: 280, y: 200, w: 100 },
    { id: 'n12', label: '12', sub: ' ', kind: 'cell', x: 680, y: 200, w: 100 },
    { id: 'n2', label: '2', sub: ' ', kind: 'cell', x: 170, y: 330, w: 100 },
    { id: 'n6', label: '6', sub: ' ', kind: 'cell', x: 390, y: 330, w: 100 },
    { id: 'n7', label: '7', sub: ' ', kind: 'cell', x: 570, y: 330, w: 100 },
    { id: 'n14', label: '14', sub: ' ', kind: 'cell', x: 790, y: 330, w: 100 },
    { id: 'naive', label: 'Parent vs child only', sub: '4<8, 12>8, 2<4, 6>4, 7<12, 14>12: all pass', kind: 'note', x: 300, y: 435, w: 380, hide: 1 },
    { id: 'ans', label: 'answer', sub: 'false', kind: 'metric', icon: 'cross', x: 800, y: 435, w: 170, appear: 3 },
  ],
  edges: [
    { id: 'e4', from: 'n8', to: 'n4' },
    { id: 'e12', from: 'n8', to: 'n12' },
    { id: 'e2', from: 'n4', to: 'n2' },
    { id: 'e6', from: 'n4', to: 'n6' },
    { id: 'e7', from: 'n12', to: 'n7' },
    { id: 'e14', from: 'n12', to: 'n14' },
  ],
  steps: [
    { title: 'The question: is this a real BST?',
      text: ['In a binary search tree, <em>everything</em> in a node\'s left subtree is smaller than it and everything in its right subtree is bigger.',
        'Checking each child against its parent is the <b>trap</b>: every pair here passes, yet <code>7</code> sits right of <code>8</code>. Scanning whole subtrees per node fixes it but costs O(n²).'],
      focus: ['n8', 'n4', 'n12', 'n2', 'n6', 'n7', 'n14', 'naive'], states: { n7: 'warn' },
      metrics: [{ label: 'Parent-child check', value: 'says valid', tone: 'bad' }, { label: 'Scan subtrees', value: 'O(n²)', tone: 'warn' }] },
    { title: 'Give every node a range',
      text: ['Walk down from the root carrying <b>bounds</b> <code>(low, high)</code>. The root may be anything: <code>(-∞, ∞)</code>.',
        'Going left, the parent\'s value becomes the new <code>high</code>; going right, it becomes the new <code>low</code>. So <code>4</code> must lie in <code>(-∞, 8)</code>. It does.'],
      focus: ['n8', 'n4', 'e4'], states: { n8: 'good', n4: 'pulse' },
      flows: [{ edge: 'e4', label: 'high = 8', tone: 'info' }],
      subs: { n8: '(-∞, ∞)', n4: '(-∞, 8)' }, code: ['start', 'check', 'recurse'] },
    { title: 'The left side fits',
      text: ['<code>2</code> inherits <code>(-∞, 4)</code>. <code>6</code> gets <code>(4, 8)</code>: bigger than its parent, but still smaller than the root. Both are inside their ranges.',
        'An empty child is the <b>base case</b>: nothing there can break the rule, so it returns true.'],
      focus: ['n4', 'n2', 'n6', 'e2', 'e6'], states: { n4: 'good', n2: 'good', n6: 'good' },
      flows: [{ edge: 'e2', label: 'high = 4', tone: 'info' }, { edge: 'e6', label: 'low = 4', tone: 'info', delay: 0.9 }],
      subs: { n2: '(-∞, 4)', n6: '(4, 8)' }, code: ['base', 'check'] },
    { title: '7 is outside its range',
      text: ['<code>12</code> gets <code>(8, ∞)</code> and fits. Its left child <code>7</code> gets <code>(8, 12)</code>.',
        '<code>7</code> is not greater than <code>8</code>, so it breaks the rule from two levels up. <b>Return false</b> at once.'],
      focus: ['n12', 'n7', 'e12', 'e7', 'ans'], states: { n12: 'good', n7: 'bad', ans: 'bad' },
      flows: [{ edge: 'e12', label: 'low = 8', tone: 'info' }, { edge: 'e7', label: 'high = 12', tone: 'bad', delay: 0.9 }],
      subs: { n12: '(8, ∞)', n7: '(8, 12)' },
      callout: { node: 'n7', text: '7 ≤ low 8 → false', below: true }, code: ['check', 'fail'] },
    { title: 'One visit per node',
      text: ['Each node is checked once against two numbers, so time is O(n). The recursion stack is as deep as the tree: O(h).',
        'An in-order walk that checks values come out strictly increasing works too; it is the same idea from the other side.'],
      focus: ['n8', 'n4', 'n12', 'n2', 'n6', 'n7', 'n14', 'ans'], states: { n7: 'bad', ans: 'bad' }, code: 'recurse',
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      takeaway: 'A rule about whole subtrees → push bounds down instead of looking back up.' },
  ],
  code: {
    py: `
class Solution:
    def isValidBST(self, root: Optional[TreeNode]) -> bool:
        def ok(node, low, high):
            if not node:                               #@base
                return True                            #@base
            if not (low < node.val < high):            #@check
                return False                           #@fail
            return (ok(node.left, low, node.val) and   #@recurse
                    ok(node.right, node.val, high))    #@recurse
        return ok(root, float('-inf'), float('inf'))   #@start
`,
    ts: `
function isValidBST(root: TreeNode | null): boolean {
  const ok = (node: TreeNode | null, low: number, high: number): boolean => {
    if (!node) return true;                               //@base
    if (node.val <= low || node.val >= high) return false; //@check,fail
    return ok(node.left, low, node.val) &&                 //@recurse
           ok(node.right, node.val, high);                 //@recurse
  };
  return ok(root, -Infinity, Infinity);                    //@start
}
`,
    js: `
var isValidBST = function (root) {
  const ok = (node, low, high) => {
    if (!node) return true;                                //@base
    if (node.val <= low || node.val >= high) return false; //@check,fail
    return ok(node.left, low, node.val) &&                 //@recurse
           ok(node.right, node.val, high);                 //@recurse
  };
  return ok(root, -Infinity, Infinity);                    //@start
};
`,
    java: `
class Solution {
    public boolean isValidBST(TreeNode root) {
        return ok(root, Long.MIN_VALUE, Long.MAX_VALUE);          //@start
    }

    private boolean ok(TreeNode node, long low, long high) {
        if (node == null) return true;                            //@base
        if (node.val <= low || node.val >= high) return false;    //@check,fail
        return ok(node.left, low, node.val)                       //@recurse
            && ok(node.right, node.val, high);                    //@recurse
    }
}
`,
  },
  quiz: [
    { q: 'Tree: root 10, left child 5, and 5 has a right child 12. Is it a valid BST?',
      options: ['Yes: 12 is bigger than its parent 5', 'No: 12 must stay in (5, 10)', 'Yes: only the root\'s children matter', 'It depends on the right subtree'],
      answer: 1, why: 'Being in the left subtree of 10 caps every value below 10. The bound comes from an ancestor, not just the parent.' },
    { q: 'Walking down, you go right from 20, then left from 30. What range must the next node fall in?',
      options: ['(-∞, 30)', '(20, ∞)', '(20, 30)', '(30, ∞)'],
      answer: 2, why: 'Going right from 20 sets low = 20; going left from 30 sets high = 30. Each turn tightens one side.' },
  ],
  readMore: [{ title: 'Validate Binary Search Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' }],
});

window.LESSONS.push({
  id: 'kth-smallest-element-in-a-bst',
  step: 7,
  title: 'Kth Smallest Element in a BST: walk in order, stop at k',
  summary: 'Find the k-th smallest value in a BST. An in-order walk visits values in sorted order, so stop after k of them.',
  height: 480,
  nodes: [
    { id: 'n5', label: '5', kind: 'cell', x: 330, y: 80, w: 70 },
    { id: 'n3', label: '3', kind: 'cell', x: 190, y: 200, w: 70 },
    { id: 'n8', label: '8', kind: 'cell', x: 470, y: 200, w: 70 },
    { id: 'n2', label: '2', kind: 'cell', x: 100, y: 320, w: 70 },
    { id: 'n4', label: '4', kind: 'cell', x: 270, y: 320, w: 70 },
    { id: 'n7', label: '7', kind: 'cell', x: 400, y: 320, w: 70 },
    { id: 'n9', label: '9', kind: 'cell', x: 540, y: 320, w: 70 },
    { id: 'order', label: 'In-order = sorted', sub: 'left, node, right → 2, 3, 4, 5, 7, 8, 9', kind: 'note', x: 320, y: 430, w: 400 },
    { id: 'stack', label: 'stack', sub: 'bottom → top: [ ]', kind: 'data', icon: 'layers', x: 790, y: 90, w: 220, appear: 1 },
    { id: 'k', label: 'k', sub: '3 still to pop', kind: 'data', icon: 'sum', x: 790, y: 275, w: 220, appear: 1 },
    { id: 'ans', label: 'answer', sub: '4', kind: 'metric', icon: 'check', x: 790, y: 420, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'e3', from: 'n5', to: 'n3' },
    { id: 'e8', from: 'n5', to: 'n8' },
    { id: 'e2', from: 'n3', to: 'n2' },
    { id: 'e4', from: 'n3', to: 'n4' },
    { id: 'e7', from: 'n8', to: 'n7' },
    { id: 'e9', from: 'n8', to: 'n9' },
    { id: 'pop', from: 'stack', to: 'k', appear: 1 },
    { id: 'out', from: 'k', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: the 3rd smallest value',
      text: ['Given a BST and <code>k = 3</code>, return the 3rd smallest value. Here that is <code>4</code>.',
        'You could copy all values and sort them, but that touches every node and costs O(n log n). A BST is already sorted if you read it <b>in order</b>: left subtree, node, right subtree.'],
      focus: ['n5', 'n3', 'n8', 'n2', 'n4', 'n7', 'n9', 'order'],
      metrics: [{ label: 'k', value: '3' }, { label: 'Copy + sort', value: 'O(n log n)', tone: 'bad' }] },
    { title: 'Dive left, pushing as you go',
      text: ['The smallest value is the leftmost node. Walk left from the root and push each node on a <b>stack</b>, so you can come back to it later.',
        '<code>5</code>, then <code>3</code>, then <code>2</code>. <code>2</code> has no left child: stop.'],
      focus: ['n5', 'n3', 'n2', 'e3', 'e2', 'stack'], states: { n2: 'pulse' },
      flows: [{ edge: 'e3', label: 'left', tone: 'info' }, { edge: 'e2', label: 'left', tone: 'info', delay: 0.9 }],
      subs: { stack: 'bottom → top: [5, 3, 2]' }, code: 'left' },
    { title: 'Pop 2: the 1st smallest',
      text: ['Pop the top: <code>2</code>. Nothing smaller is left anywhere, so it is the 1st smallest. <b>Count</b> it: <code>k</code> drops to 2.',
        '<code>2</code> has no right child, so there is nothing to dive into. Pop again next.'],
      focus: ['n2', 'stack', 'k', 'pop'], states: { n2: 'good' },
      flows: [{ edge: 'pop', label: 'pop 2', tone: 'good' }],
      subs: { stack: 'bottom → top: [5, 3]', k: '2 still to pop' }, code: ['pop', 'count', 'right'] },
    { title: 'Pop 3, then dive into its right side',
      text: ['Pop <code>3</code>: the 2nd smallest, <code>k</code> drops to 1.',
        'Values between 3 and 5 live in 3\'s <b>right subtree</b>, so move to <code>4</code> and dive left from there again, pushing as you go. <code>4</code> has no left child: the stack is <code>[5, 4]</code>.'],
      focus: ['n3', 'n4', 'e4', 'stack', 'k', 'pop'], states: { n2: 'good', n3: 'good', n4: 'pulse' },
      flows: [{ edge: 'pop', label: 'pop 3', tone: 'good' }, { edge: 'e4', label: 'right', tone: 'info', delay: 0.9 }],
      subs: { stack: 'bottom → top: [5, 4]', k: '1 still to pop' }, code: ['pop', 'count', 'right', 'left'] },
    { title: 'Pop 4: k hits 0',
      text: ['Pop <code>4</code>. <code>k</code> drops to 0, so this is the 3rd smallest: <b>return 4</b>.',
        'The nodes <code>5</code>, <code>7</code>, <code>8</code>, <code>9</code> were never popped. The walk stops as soon as it has the answer.'],
      focus: ['n4', 'stack', 'k', 'pop', 'ans', 'out'], states: { n2: 'good', n3: 'good', n4: 'good', ans: 'good' },
      flows: [{ edge: 'pop', label: 'pop 4', tone: 'good' }, { edge: 'out', tone: 'good', delay: 1.0 }],
      subs: { stack: 'bottom → top: [5]', k: '0: found it' },
      callout: { node: 'n4', text: 'k == 0 → return 4', below: true }, code: ['pop', 'count', 'found'] },
    { title: 'Only the path down plus k pops',
      text: ['The walk pushes the path to the leftmost node (height <code>h</code>) and then pops <code>k</code> times, so time is <b>O(h + k)</b>, not O(n). The stack never holds more than one path: O(h) space.'],
      focus: ['n2', 'n3', 'n4', 'stack', 'ans'], states: { n2: 'good', n3: 'good', n4: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(h + k)', tone: 'good' }, { label: 'Space', value: 'O(h)', tone: 'info' }],
      code: ['left', 'pop', 'right'], takeaway: '"k-th in sorted order" in a BST → in-order walk with a stack, stop early.' },
  ],
  code: {
    py: `
class Solution:
    def kthSmallest(self, root: Optional[TreeNode], k: int) -> int:
        stack, node = [], root
        while True:
            while node:                  #@left
                stack.append(node)       #@left
                node = node.left         #@left
            node = stack.pop()           #@pop
            k -= 1                       #@count
            if k == 0:                   #@found
                return node.val          #@found
            node = node.right            #@right
`,
    ts: `
function kthSmallest(root: TreeNode | null, k: number): number {
  const stack: TreeNode[] = [];
  let node = root;
  while (true) {
    while (node) {                  //@left
      stack.push(node);             //@left
      node = node.left;             //@left
    }
    node = stack.pop()!;            //@pop
    k--;                            //@count
    if (k === 0) return node.val;   //@found
    node = node.right;              //@right
  }
}
`,
    js: `
var kthSmallest = function (root, k) {
  const stack = [];
  let node = root;
  while (true) {
    while (node) {                  //@left
      stack.push(node);             //@left
      node = node.left;             //@left
    }
    node = stack.pop();             //@pop
    k--;                            //@count
    if (k === 0) return node.val;   //@found
    node = node.right;              //@right
  }
};
`,
    java: `
class Solution {
    public int kthSmallest(TreeNode root, int k) {
        Deque<TreeNode> stack = new ArrayDeque<>();
        TreeNode node = root;
        while (true) {
            while (node != null) {           //@left
                stack.push(node);            //@left
                node = node.left;            //@left
            }
            node = stack.pop();              //@pop
            k--;                             //@count
            if (k == 0) return node.val;     //@found
            node = node.right;               //@right
        }
    }
}
`,
  },
  quiz: [
    { q: 'BST with root 10, left child 6 (children 4 and 8), right child 15. You want k = 2. Which nodes get popped?',
      options: ['10, then 6', '4, then 6', '4, then 8', '15, then 10'],
      answer: 1, why: 'Dive left to 4 (pushing 10, 6, 4), pop 4 (1st), then pop 6 (2nd). In-order visits values smallest first.' },
    { q: 'After popping a node, why move to its right child before popping again?',
      options: ['Right children are always smaller', 'To keep the stack empty', 'It is only needed for the root', 'The next larger values may sit in its right subtree, before its parent'],
      answer: 3, why: 'Values in a node\'s right subtree are bigger than it but smaller than the ancestor waiting on the stack, so they come next in order.' },
  ],
  readMore: [{ title: 'Kth Smallest Element in a BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' }],
});

window.LESSONS.push({
  id: 'lowest-common-ancestor-of-a-binary-search-tree',
  step: 7,
  title: 'Lowest Common Ancestor of a BST: find where the paths split',
  summary: 'Find the deepest node that has both p and q below it. In a BST you just walk down until p and q fall on different sides.',
  height: 480,
  nodes: [
    { id: 'n20', label: '20', kind: 'cell', x: 480, y: 70, w: 70 },
    { id: 'n10', label: '10', kind: 'cell', x: 300, y: 180, w: 70 },
    { id: 'n30', label: '30', kind: 'cell', x: 680, y: 180, w: 70 },
    { id: 'n5', label: '5', kind: 'cell', x: 190, y: 290, w: 70 },
    { id: 'n15', label: '15', kind: 'cell', x: 410, y: 290, w: 70 },
    { id: 'n25', label: '25', kind: 'cell', x: 600, y: 290, w: 70 },
    { id: 'n35', label: '35', kind: 'cell', x: 780, y: 290, w: 70 },
    { id: 'n12', label: '12', tag: 'p', kind: 'cell', x: 330, y: 400, w: 70 },
    { id: 'n17', label: '17', tag: 'q', kind: 'cell', x: 490, y: 400, w: 70 },
    { id: 'pq', label: 'p = 12, q = 17', sub: 'deepest node above both?', kind: 'note', x: 130, y: 70, w: 200 },
    { id: 'ans', label: 'answer', sub: 'node 15', kind: 'metric', icon: 'check', x: 760, y: 410, w: 170, appear: 3 },
  ],
  edges: [
    { id: 'e10', from: 'n20', to: 'n10' },
    { id: 'e30', from: 'n20', to: 'n30' },
    { id: 'e5', from: 'n10', to: 'n5' },
    { id: 'e15', from: 'n10', to: 'n15' },
    { id: 'e25', from: 'n30', to: 'n25' },
    { id: 'e35', from: 'n30', to: 'n35' },
    { id: 'e12', from: 'n15', to: 'n12' },
    { id: 'e17', from: 'n15', to: 'n17' },
  ],
  steps: [
    { title: 'The question: the lowest shared ancestor',
      text: ['Given two nodes <code>p = 12</code> and <code>q = 17</code>, return the deepest node that has both in its subtree (a node counts as its own ancestor).',
        'The general binary-tree method searches both subtrees everywhere: O(n). A BST tells you which way each value lies, so you can skip most of the tree.'],
      focus: ['n12', 'n17', 'pq'], states: { n12: 'pulse', n17: 'pulse' },
      metrics: [{ label: 'Search whole tree', value: 'O(n)', tone: 'bad' }, { label: 'Nodes', value: '9' }] },
    { title: 'At 20: both are smaller, go left',
      text: ['Start at the root. <code>12</code> and <code>17</code> are both less than <code>20</code>, so both live in the <b>left subtree</b>. Everything on the right can be ignored.'],
      focus: ['n20', 'n10', 'e10'], states: { n20: 'pulse' },
      flows: [{ edge: 'e10', label: 'both < 20', tone: 'info' }],
      callout: { node: 'n20', text: '12 < 20 and 17 < 20', below: false }, code: ['loop', 'left'] },
    { title: 'At 10: both are bigger, go right',
      text: ['Now <code>12</code> and <code>17</code> are both greater than <code>10</code>. They sit together in the <b>right subtree</b> of 10, so step right.'],
      focus: ['n10', 'n15', 'e15'], states: { n10: 'pulse' },
      flows: [{ edge: 'e15', label: 'both > 10', tone: 'info' }],
      callout: { node: 'n10', text: '12 > 10 and 17 > 10', below: false }, code: ['loop', 'right'] },
    { title: 'At 15: they split, so this is it',
      text: ['<code>12 &lt; 15 &lt; 17</code>: one goes left, the other right. This is the <b>split point</b>, the last node on both paths. Return <code>15</code>.',
        'The same holds if the current node equals p or q: it is then the ancestor of the other.'],
      focus: ['n15', 'n12', 'n17', 'e12', 'e17', 'ans'], states: { n15: 'good', ans: 'good' },
      flows: [{ edge: 'e12', label: '12', tone: 'good' }, { edge: 'e17', label: '17', tone: 'good' }],
      callout: { node: 'ans', text: '12 < 15 < 17 → split at 15', below: false }, code: 'split' },
    { title: 'One path from the root',
      text: ['You walked one root-to-node path and never looked at <code>30</code>, <code>5</code> or their children. Time is O(h), the height of the tree. The loop keeps one pointer: O(1) space.'],
      focus: ['n20', 'n10', 'n15', 'e10', 'e15', 'ans'], states: { n20: 'good', n10: 'good', n15: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(h)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['loop', 'split'], takeaway: 'BST + "where do two values part ways?" → walk down while both go the same side.' },
  ],
  code: {
    py: `
class Solution:
    def lowestCommonAncestor(self, root: 'TreeNode', p: 'TreeNode', q: 'TreeNode') -> 'TreeNode':
        node = root
        while node:                                        #@loop
            if p.val < node.val and q.val < node.val:      #@left
                node = node.left                           #@left
            elif p.val > node.val and q.val > node.val:    #@right
                node = node.right                          #@right
            else:
                return node                                #@split
`,
    ts: `
function lowestCommonAncestor(root: TreeNode | null, p: TreeNode | null, q: TreeNode | null): TreeNode | null {
  let node = root;
  while (node) {                                          //@loop
    if (p!.val < node.val && q!.val < node.val) {         //@left
      node = node.left;                                   //@left
    } else if (p!.val > node.val && q!.val > node.val) {  //@right
      node = node.right;                                  //@right
    } else {
      return node;                                        //@split
    }
  }
  return null;
}
`,
    js: `
var lowestCommonAncestor = function (root, p, q) {
  let node = root;
  while (node) {                                          //@loop
    if (p.val < node.val && q.val < node.val) {           //@left
      node = node.left;                                   //@left
    } else if (p.val > node.val && q.val > node.val) {    //@right
      node = node.right;                                  //@right
    } else {
      return node;                                        //@split
    }
  }
  return null;
};
`,
    java: `
class Solution {
    public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
        TreeNode node = root;
        while (node != null) {                                    //@loop
            if (p.val < node.val && q.val < node.val) {           //@left
                node = node.left;                                 //@left
            } else if (p.val > node.val && q.val > node.val) {    //@right
                node = node.right;                                //@right
            } else {
                return node;                                      //@split
            }
        }
        return null;
    }
}
`,
  },
  quiz: [
    { q: 'Same tree. What is the lowest common ancestor of p = 5 and q = 17?',
      options: ['20', '15', '10', '5'],
      answer: 2, why: 'At 20 both are smaller, so go left. At 10, 5 is smaller and 17 is bigger: they split, so 10 is the answer.' },
    { q: 'Same tree, p = 10 and q = 12. What does the walk return?',
      options: ['10, because the walk stops when the node equals p', '15', '20', '12'],
      answer: 0, why: 'At 10 the "both smaller" and "both bigger" tests both fail, so it returns 10. A node is its own ancestor, and 12 is below it.' },
  ],
  readMore: [{ title: 'Lowest Common Ancestor of a Binary Search Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' }],
});

window.LESSONS.push({
  id: 'implement-trie-prefix-tree',
  step: 7,
  title: 'Implement Trie: one letter per edge, shared prefixes stored once',
  summary: 'Build a structure that inserts words and answers "is this word here?" and "does any word start with this?" in time set by the word\'s length, not by how many words you stored.',
  height: 480,
  nodes: [
    { id: 'root', label: 'root', kind: 'cell', x: 300, y: 60, w: 90 },
    { id: 'c', label: 'c', sub: ' ', kind: 'cell', x: 300, y: 160, w: 70, appear: 1 },
    { id: 'a', label: 'a', sub: ' ', kind: 'cell', x: 190, y: 265, w: 70, appear: 1 },
    { id: 'u', label: 'u', sub: ' ', kind: 'cell', x: 410, y: 265, w: 70, appear: 2 },
    { id: 'r', label: 'r', sub: ' ', kind: 'cell', x: 110, y: 380, w: 70, appear: 1 },
    { id: 't', label: 't', sub: ' ', kind: 'cell', x: 270, y: 380, w: 70, appear: 2 },
    { id: 'p', label: 'p', sub: ' ', kind: 'cell', x: 410, y: 380, w: 70, appear: 2 },
    { id: 'calls', label: 'Calls', sub: 'insert car, cat, cup · search("ca") · startsWith("ca")', kind: 'note', x: 760, y: 90, w: 280 },
    { id: 'naive', label: 'Plain list of words', sub: 'startsWith scans every word: O(N · L)', kind: 'note', x: 760, y: 300, w: 280, hide: 1 },
    { id: 'ans', label: 'result', sub: 'search("ca") → false', kind: 'metric', icon: 'search', x: 760, y: 300, w: 240, appear: 3 },
  ],
  edges: [
    { id: 'ec', from: 'root', to: 'c', appear: 1 },
    { id: 'ea', from: 'c', to: 'a', appear: 1 },
    { id: 'eu', from: 'c', to: 'u', appear: 2 },
    { id: 'er', from: 'a', to: 'r', appear: 1 },
    { id: 'et', from: 'a', to: 't', appear: 2 },
    { id: 'ep', from: 'u', to: 'p', appear: 2 },
  ],
  steps: [
    { title: 'The question: words and prefixes, fast',
      text: ['Build a class with <code>insert(word)</code>, <code>search(word)</code> (was this exact word inserted?) and <code>startsWith(prefix)</code> (does any inserted word begin with it?).',
        'A plain list makes every prefix query scan all <code>N</code> words. A <b>trie</b> stores words as paths of letters from a shared root.'],
      focus: ['root', 'calls', 'naive'],
      metrics: [{ label: 'List, startsWith', value: 'O(N · L)', tone: 'bad' }] },
    { title: 'insert("car"): one node per letter',
      text: ['Start at the root. For each letter, follow the child for that letter, creating it if it is missing: <code>c</code>, <code>a</code>, <code>r</code>.',
        'At the last letter, set an <b>end flag</b>: a word stops here. That flag is what separates "car" from a mere prefix.'],
      focus: ['root', 'c', 'a', 'r', 'ec', 'ea', 'er'], states: { r: 'good' },
      flows: [{ edge: 'ec', label: 'c', tone: 'info' }, { edge: 'ea', label: 'a', tone: 'info', delay: 0.6 }, { edge: 'er', label: 'r', tone: 'info', delay: 1.2 }],
      subs: { r: 'end' }, code: ['walk', 'mark'] },
    { title: 'insert "cat" and "cup": prefixes are shared',
      text: ['"cat" walks <code>c → a</code>, which already exist, and only adds <code>t</code>. "cup" reuses <code>c</code> and adds <code>u → p</code>.',
        'Words with a common <b>prefix</b> share its nodes, so the prefix is stored once however many words use it.'],
      focus: ['c', 'a', 'u', 't', 'p', 'et', 'eu', 'ep'], states: { r: 'good', t: 'good', p: 'good' },
      flows: [{ edge: 'et', label: 't', tone: 'info' }, { edge: 'eu', label: 'u', tone: 'info', delay: 0.6 }, { edge: 'ep', label: 'p', tone: 'info', delay: 1.2 }],
      subs: { t: 'end', p: 'end' }, code: ['walk', 'mark'] },
    { title: 'search("ca"): the path exists, but no word ends there',
      text: ['Walk <code>c → a</code>: both letters are found. But node <code>a</code> has no end flag, because nobody inserted "ca".',
        'So <code>search</code> returns <code>false</code>. A <b>missing letter</b> on the way would also mean <code>false</code>.'],
      focus: ['root', 'c', 'a', 'ec', 'ea', 'ans'], states: { a: 'warn', ans: 'bad' },
      flows: [{ edge: 'ec', label: 'c', tone: 'info' }, { edge: 'ea', label: 'a', tone: 'info', delay: 0.6 }],
      callout: { node: 'a', text: 'found, but end flag not set', below: true }, code: ['find', 'search'] },
    { title: 'startsWith("ca"): reaching the node is enough',
      text: ['Same walk, <code>c → a</code>. For a <b>prefix query</b> the end flag does not matter: if the node exists, some word passes through it ("car", "cat").',
        'Return <code>true</code>.'],
      focus: ['root', 'c', 'a', 'r', 't', 'ec', 'ea', 'ans'], states: { a: 'good', ans: 'good' },
      flows: [{ edge: 'ec', label: 'c', tone: 'good' }, { edge: 'ea', label: 'a', tone: 'good', delay: 0.6 }],
      subs: { ans: 'startsWith("ca") → true' }, code: ['find', 'prefix'] },
    { title: 'Cost depends on the word, not the dictionary',
      text: ['Each call walks one node per letter: <b>O(L)</b> for a word of length <code>L</code>, whether you stored 3 words or 3 million. Space is at most one node per inserted letter, less when prefixes are shared.'],
      states: { r: 'good', t: 'good', p: 'good' },
      metrics: [{ label: 'Time per call', value: 'O(L)', tone: 'good' }, { label: 'Space', value: 'O(total letters)', tone: 'info' }],
      takeaway: 'Many words, prefix questions → a trie: one letter per edge, an end flag per word.' },
  ],
  code: {
    py: `
class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:                                          #@walk
            node = node.children.setdefault(ch, TrieNode())      #@walk
        node.end = True                                          #@mark

    def search(self, word: str) -> bool:
        node = self._find(word)                                  #@search
        return node is not None and node.end                     #@search

    def startsWith(self, prefix: str) -> bool:
        return self._find(prefix) is not None                    #@prefix

    def _find(self, s: str) -> Optional[TrieNode]:
        node = self.root
        for ch in s:                                             #@find
            if ch not in node.children:                          #@find
                return None                                      #@find
            node = node.children[ch]                             #@find
        return node
`,
    ts: `
class TrieNode {
  children = new Map<string, TrieNode>();
  end = false;
}

class Trie {
  root = new TrieNode();

  insert(word: string): void {
    let node = this.root;
    for (const ch of word) {                                             //@walk
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode()); //@walk
      node = node.children.get(ch)!;                                     //@walk
    }
    node.end = true;                                                     //@mark
  }

  search(word: string): boolean {
    const node = this.find(word);                                        //@search
    return node !== null && node.end;                                    //@search
  }

  startsWith(prefix: string): boolean {
    return this.find(prefix) !== null;                                   //@prefix
  }

  private find(s: string): TrieNode | null {
    let node = this.root;
    for (const ch of s) {                                                //@find
      const next = node.children.get(ch);                                //@find
      if (!next) return null;                                            //@find
      node = next;                                                       //@find
    }
    return node;
  }
}
`,
    js: `
class TrieNode {
  children = new Map();
  end = false;
}

class Trie {
  root = new TrieNode();

  insert(word) {
    let node = this.root;
    for (const ch of word) {                                             //@walk
      if (!node.children.has(ch)) node.children.set(ch, new TrieNode()); //@walk
      node = node.children.get(ch);                                      //@walk
    }
    node.end = true;                                                     //@mark
  }

  search(word) {
    const node = this.find(word);                                        //@search
    return node !== null && node.end;                                    //@search
  }

  startsWith(prefix) {
    return this.find(prefix) !== null;                                   //@prefix
  }

  find(s) {
    let node = this.root;
    for (const ch of s) {                                                //@find
      const next = node.children.get(ch);                                //@find
      if (!next) return null;                                            //@find
      node = next;                                                       //@find
    }
    return node;
  }
}
`,
    java: `
class Trie {
    private static class Node {
        Node[] next = new Node[26];
        boolean end;
    }

    private final Node root = new Node();

    public void insert(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {                      //@walk
            int i = ch - 'a';                                     //@walk
            if (node.next[i] == null) node.next[i] = new Node();  //@walk
            node = node.next[i];                                  //@walk
        }
        node.end = true;                                          //@mark
    }

    public boolean search(String word) {
        Node node = find(word);                                   //@search
        return node != null && node.end;                          //@search
    }

    public boolean startsWith(String prefix) {
        return find(prefix) != null;                              //@prefix
    }

    private Node find(String s) {
        Node node = root;
        for (char ch : s.toCharArray()) {                         //@find
            node = node.next[ch - 'a'];                           //@find
            if (node == null) return null;                        //@find
        }
        return node;
    }
}
`,
  },
  quiz: [
    { q: 'You insert "tea" and "ten" into an empty trie. How many letter nodes does it hold (not counting the root)?',
      options: ['6', '3', '4', '5'],
      answer: 2, why: '"te" is shared: t, e, then a and n as two children of e. Shared prefixes are stored once.' },
    { q: 'The trie holds only "apple". What do <code>search("app")</code> and <code>startsWith("app")</code> return?',
      options: ['true, true', 'false, false', 'true, false', 'false, true'],
      answer: 3, why: 'The path a-p-p exists, so the prefix query is true. No end flag sits on the second p, so the exact-word search is false.' },
  ],
  readMore: [{ title: 'Implement Trie (Prefix Tree)', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' }],
});

window.LESSONS.push({
  id: 'design-add-and-search-words-data-structure',
  step: 7,
  title: 'Add and Search Words: a trie, plus "try every child" on a dot',
  summary: 'Store words and search with "." as a wildcard letter. Keep a trie; a normal letter follows one child, a dot tries them all with DFS.',
  height: 480,
  nodes: [
    { id: 'root', label: 'root', kind: 'cell', x: 330, y: 60, w: 90 },
    { id: 'b', label: 'b', sub: ' ', kind: 'cell', x: 200, y: 160, w: 70, appear: 1 },
    { id: 'm', label: 'm', sub: ' ', kind: 'cell', x: 460, y: 160, w: 70, appear: 1 },
    { id: 'e', label: 'e', kind: 'cell', x: 200, y: 270, w: 70, appear: 1 },
    { id: 'a', label: 'a', kind: 'cell', x: 460, y: 270, w: 70, appear: 1 },
    { id: 'd1', label: 'd', sub: 'end', kind: 'cell', x: 200, y: 385, w: 70, appear: 1 },
    { id: 'd2', label: 'd', sub: 'end', kind: 'cell', x: 390, y: 385, w: 70, appear: 1 },
    { id: 'y', label: 'y', sub: 'end', kind: 'cell', x: 530, y: 385, w: 70, appear: 1 },
    { id: 'calls', label: 'Calls', sub: 'addWord bed, mad, may · search(".ad")', kind: 'note', x: 780, y: 90, w: 260 },
    { id: 'naive', label: 'Plain list of words', sub: 'compare ".ad" with every word: O(N · L)', kind: 'note', x: 780, y: 300, w: 260, hide: 1 },
    { id: 'ans', label: 'search(".ad")', sub: 'trying…', kind: 'metric', icon: 'search', x: 780, y: 300, w: 220, appear: 2 },
  ],
  edges: [
    { id: 'eb', from: 'root', to: 'b', appear: 1 },
    { id: 'em', from: 'root', to: 'm', appear: 1 },
    { id: 'ee', from: 'b', to: 'e', appear: 1 },
    { id: 'ea', from: 'm', to: 'a', appear: 1 },
    { id: 'ed1', from: 'e', to: 'd1', appear: 1 },
    { id: 'ed2', from: 'a', to: 'd2', appear: 1 },
    { id: 'ey', from: 'a', to: 'y', appear: 1 },
  ],
  steps: [
    { title: 'The question: search with wildcards',
      text: ['Design <code>addWord(word)</code> and <code>search(word)</code>, where a <code>.</code> in the search matches any one letter. So <code>".ad"</code> matches "mad" or "bad".',
        'Comparing against every stored word costs O(N · L) per search. A <b>trie</b> lets a normal letter jump straight to one child.'],
      focus: ['root', 'calls', 'naive'],
      metrics: [{ label: 'List scan', value: 'O(N · L)', tone: 'bad' }] },
    { title: 'addWord builds a normal trie',
      text: ['Adding is exactly the trie insert: one node per letter, shared prefixes reused, an <b>end flag</b> on the last letter.',
        '"bed", "mad" and "may" give two branches under the root; "ma" is shared.'],
      focus: ['root', 'b', 'm', 'e', 'a', 'd1', 'd2', 'y', 'eb', 'em', 'ee', 'ea', 'ed1', 'ed2', 'ey'], states: { d1: 'good', d2: 'good', y: 'good' },
      flows: [{ edge: 'em', label: 'm', tone: 'info' }, { edge: 'ea', label: 'a', tone: 'info', delay: 0.6 }, { edge: 'ed2', label: 'd', tone: 'info', delay: 1.2 }],
      code: 'add' },
    { title: 'A dot tries every child: b first, a dead end',
      text: ['<code>search(".ad")</code> starts at the root with <code>.</code>, which could be any letter. So go into <b>every child</b>, one at a time, with DFS.',
        'First <code>b</code>: the next letter must be <code>a</code>, but <code>b</code> only has <code>e</code>. That branch returns <code>false</code>.'],
      focus: ['root', 'b', 'e', 'eb', 'ans'], states: { b: 'bad' },
      flows: [{ edge: 'eb', label: '. = b', tone: 'warn' }],
      subs: { b: 'no a' }, code: ['dot', 'match'] },
    { title: 'Backtrack to m: a, d, end',
      text: ['Back at the root, the next child is <code>m</code>. Now <code>a</code> exists, then <code>d</code>, and <code>d</code> carries the end flag.',
        'All letters used and a word ends here, so the search returns <code>true</code>. <b>Any</b> branch succeeding is enough; the loop stops.'],
      focus: ['root', 'm', 'a', 'd2', 'em', 'ea', 'ed2', 'ans'], states: { b: 'bad', m: 'good', a: 'good', d2: 'good', ans: 'good' },
      flows: [{ edge: 'em', label: '. = m', tone: 'good' }, { edge: 'ea', label: 'a', tone: 'good', delay: 0.6 }, { edge: 'ed2', label: 'd', tone: 'good', delay: 1.2 }],
      subs: { m: 'match', ans: 'true: "mad"' },
      callout: { node: 'd2', text: 'i == len and end → true', below: true }, code: ['match', 'end'] },
    { title: 'Letters are cheap, dots branch',
      text: ['Without dots a search is O(L), like a plain trie. Each dot multiplies the branches, up to 26, so the worst case visits every node of the trie: <b>O(total letters)</b>. Space is the trie plus a recursion stack of depth L.'],
      states: { d1: 'good', d2: 'good', y: 'good', ans: 'good' },
      metrics: [{ label: 'No dots', value: 'O(L)', tone: 'good' }, { label: 'With dots, worst', value: 'O(trie size)', tone: 'warn' }, { label: 'Space', value: 'O(total letters)', tone: 'info' }],
      takeaway: 'Wildcard in a trie → a letter follows one child, a wildcard runs DFS over all children.' },
  ],
  code: {
    py: `
class TrieNode:
    def __init__(self):
        self.kids = {}
        self.end = False

class WordDictionary:
    def __init__(self):
        self.root = TrieNode()

    def addWord(self, word: str) -> None:
        node = self.root
        for ch in word:                                          #@add
            node = node.kids.setdefault(ch, TrieNode())          #@add
        node.end = True                                          #@add

    def search(self, word: str) -> bool:
        def dfs(node: TrieNode, i: int) -> bool:
            if i == len(word):                                   #@end
                return node.end                                  #@end
            ch = word[i]
            if ch == '.':                                        #@dot
                return any(dfs(kid, i + 1) for kid in node.kids.values())  #@dot
            kid = node.kids.get(ch)                              #@match
            return kid is not None and dfs(kid, i + 1)           #@match
        return dfs(self.root, 0)
`,
    ts: `
class TrieNode {
  kids = new Map<string, TrieNode>();
  end = false;
}

class WordDictionary {
  root = new TrieNode();

  addWord(word: string): void {
    let node = this.root;
    for (const ch of word) {                                      //@add
      if (!node.kids.has(ch)) node.kids.set(ch, new TrieNode());  //@add
      node = node.kids.get(ch)!;                                  //@add
    }
    node.end = true;                                              //@add
  }

  search(word: string): boolean {
    const dfs = (node: TrieNode, i: number): boolean => {
      if (i === word.length) return node.end;                     //@end
      const ch = word[i];
      if (ch === '.') {                                           //@dot
        for (const kid of node.kids.values()) {                   //@dot
          if (dfs(kid, i + 1)) return true;                       //@dot
        }
        return false;                                             //@dot
      }
      const kid = node.kids.get(ch);                              //@match
      return kid !== undefined && dfs(kid, i + 1);                //@match
    };
    return dfs(this.root, 0);
  }
}
`,
    js: `
class TrieNode {
  kids = new Map();
  end = false;
}

class WordDictionary {
  root = new TrieNode();

  addWord(word) {
    let node = this.root;
    for (const ch of word) {                                      //@add
      if (!node.kids.has(ch)) node.kids.set(ch, new TrieNode());  //@add
      node = node.kids.get(ch);                                   //@add
    }
    node.end = true;                                              //@add
  }

  search(word) {
    const dfs = (node, i) => {
      if (i === word.length) return node.end;                     //@end
      const ch = word[i];
      if (ch === '.') {                                           //@dot
        for (const kid of node.kids.values()) {                   //@dot
          if (dfs(kid, i + 1)) return true;                       //@dot
        }
        return false;                                             //@dot
      }
      const kid = node.kids.get(ch);                              //@match
      return kid !== undefined && dfs(kid, i + 1);                //@match
    };
    return dfs(this.root, 0);
  }
}
`,
    java: `
class WordDictionary {
    private static class Node {
        Node[] kids = new Node[26];
        boolean end;
    }

    private final Node root = new Node();

    public void addWord(String word) {
        Node node = root;
        for (char ch : word.toCharArray()) {                                   //@add
            if (node.kids[ch - 'a'] == null) node.kids[ch - 'a'] = new Node(); //@add
            node = node.kids[ch - 'a'];                                        //@add
        }
        node.end = true;                                                       //@add
    }

    public boolean search(String word) {
        return dfs(root, word, 0);
    }

    private boolean dfs(Node node, String word, int i) {
        if (i == word.length()) return node.end;                     //@end
        char ch = word.charAt(i);
        if (ch == '.') {                                             //@dot
            for (Node kid : node.kids) {                             //@dot
                if (kid != null && dfs(kid, word, i + 1)) return true; //@dot
            }
            return false;                                            //@dot
        }
        Node kid = node.kids[ch - 'a'];                              //@match
        return kid != null && dfs(kid, word, i + 1);                 //@match
    }
}
`,
  },
  quiz: [
    { q: 'Same trie (bed, mad, may). What does <code>search("m..")</code> return, and which end node does it reach first?',
      options: ['true, at d of "mad"', 'false: two dots in a row are not allowed', 'true, at d of "bed"', 'false: "m.." matches two words'],
      answer: 0, why: 'm is fixed, then each dot tries the children in turn: a, then d (end flag set). The first success returns true at once.' },
    { q: 'Same trie. Why does <code>search("ma")</code> return false?',
      options: ['m has no child a', 'The search needs a dot', 'The walk reaches a, but a has no end flag', 'Searches must be three letters long'],
      answer: 2, why: 'Running out of letters only counts if a word ends at that node. "ma" is a prefix here, not a stored word.' },
  ],
  readMore: [{ title: 'Design Add and Search Words Data Structure', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' }],
});
