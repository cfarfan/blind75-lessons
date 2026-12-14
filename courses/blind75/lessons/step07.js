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
