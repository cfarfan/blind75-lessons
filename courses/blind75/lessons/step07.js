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
