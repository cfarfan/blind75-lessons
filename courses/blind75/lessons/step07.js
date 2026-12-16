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
        'An <b>inorder walk</b> that checks values come out strictly increasing works too; it is the same idea from the other side.'],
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
    cpp: `
class Solution {
public:
    bool isValidBST(TreeNode* root) {
        return ok(root, LLONG_MIN, LLONG_MAX);                    //@start
    }

private:
    bool ok(TreeNode* node, long long low, long long high) {
        if (!node) return true;                                   //@base
        if (node->val <= low || node->val >= high) return false;  //@check,fail
        return ok(node->left, low, node->val)                     //@recurse
            && ok(node->right, node->val, high);                  //@recurse
    }
};
`,
    go: `
func isValidBST(root *TreeNode) bool {
	var ok func(node *TreeNode, low, high int) bool
	ok = func(node *TreeNode, low, high int) bool {
		if node == nil {                                          //@base
			return true                                           //@base
		}
		if node.Val <= low || node.Val >= high {                  //@check
			return false                                          //@fail
		}
		return ok(node.Left, low, node.Val) &&                    //@recurse
			ok(node.Right, node.Val, high)                        //@recurse
	}
	return ok(root, math.MinInt, math.MaxInt)                     //@start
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
  summary: 'Find the k-th smallest value in a BST. An inorder walk visits values in sorted order, so stop after k of them.',
  height: 480,
  nodes: [
    { id: 'n5', label: '5', kind: 'cell', x: 330, y: 80, w: 70 },
    { id: 'n3', label: '3', kind: 'cell', x: 190, y: 200, w: 70 },
    { id: 'n8', label: '8', kind: 'cell', x: 470, y: 200, w: 70 },
    { id: 'n2', label: '2', kind: 'cell', x: 100, y: 320, w: 70 },
    { id: 'n4', label: '4', kind: 'cell', x: 270, y: 320, w: 70 },
    { id: 'n7', label: '7', kind: 'cell', x: 400, y: 320, w: 70 },
    { id: 'n9', label: '9', kind: 'cell', x: 540, y: 320, w: 70 },
    { id: 'order', label: 'Inorder = sorted', sub: 'left, node, right → 2, 3, 4, 5, 7, 8, 9', kind: 'note', x: 320, y: 430, w: 400 },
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
      code: ['left', 'pop', 'right'], takeaway: '"k-th in sorted order" in a BST → inorder walk with a stack, stop early.' },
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
    cpp: `
class Solution {
public:
    int kthSmallest(TreeNode* root, int k) {
        stack<TreeNode*> st;
        TreeNode* node = root;
        while (true) {
            while (node) {                   //@left
                st.push(node);               //@left
                node = node->left;           //@left
            }
            node = st.top(); st.pop();       //@pop
            k--;                             //@count
            if (k == 0) return node->val;    //@found
            node = node->right;              //@right
        }
    }
};
`,
    go: `
func kthSmallest(root *TreeNode, k int) int {
	var stack []*TreeNode
	node := root
	for {
		for node != nil {                //@left
			stack = append(stack, node)  //@left
			node = node.Left             //@left
		}
		node = stack[len(stack)-1]       //@pop
		stack = stack[:len(stack)-1]     //@pop
		k--                              //@count
		if k == 0 {                      //@found
			return node.Val              //@found
		}
		node = node.Right                //@right
	}
}
`,
  },
  quiz: [
    { q: 'BST with root 10, left child 6 (children 4 and 8), right child 15. You want k = 2. Which nodes get popped?',
      options: ['10, then 6', '4, then 6', '4, then 8', '15, then 10'],
      answer: 1, why: 'Dive left to 4 (pushing 10, 6, 4), pop 4 (1st), then pop 6 (2nd). Inorder visits values smallest first.' },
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
      text: ['Given two nodes <code>p = 12</code> and <code>q = 17</code>, return their <b>lowest common ancestor</b>: the deepest node with both in its subtree (a node counts as its own ancestor).',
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
      text: ['You walked one root-to-node path and never looked at <code>30</code>, <code>5</code> or their children. Time is <b>O(h)</b>, the height of the tree. The loop keeps one pointer: O(1) space.'],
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
    cpp: `
class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
        TreeNode* node = root;
        while (node) {                                            //@loop
            if (p->val < node->val && q->val < node->val) {       //@left
                node = node->left;                                //@left
            } else if (p->val > node->val && q->val > node->val) { //@right
                node = node->right;                               //@right
            } else {
                return node;                                      //@split
            }
        }
        return nullptr;
    }
};
`,
    go: `
func lowestCommonAncestor(root, p, q *TreeNode) *TreeNode {
	node := root
	for node != nil {                                       //@loop
		if p.Val < node.Val && q.Val < node.Val {           //@left
			node = node.Left                                //@left
		} else if p.Val > node.Val && q.Val > node.Val {    //@right
			node = node.Right                               //@right
		} else {
			return node                                     //@split
		}
	}
	return nil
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
    { id: 'naive', label: 'Plain list of words', sub: 'startsWith scans every word: O(N × L)', kind: 'note', x: 760, y: 300, w: 280, hide: 1 },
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
      metrics: [{ label: 'List, startsWith', value: 'O(N × L)', tone: 'bad' }] },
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
    cpp: `
class Trie {
    struct Node {
        Node* next[26]{};
        bool end = false;
    };
    Node* root = new Node();

    Node* find(const string& s) {
        Node* node = root;
        for (char ch : s) {                                       //@find
            node = node->next[ch - 'a'];                          //@find
            if (!node) return nullptr;                            //@find
        }
        return node;
    }

public:
    void insert(string word) {
        Node* node = root;
        for (char ch : word) {                                    //@walk
            int i = ch - 'a';                                     //@walk
            if (!node->next[i]) node->next[i] = new Node();       //@walk
            node = node->next[i];                                 //@walk
        }
        node->end = true;                                         //@mark
    }

    bool search(string word) {
        Node* node = find(word);                                  //@search
        return node && node->end;                                 //@search
    }

    bool startsWith(string prefix) {
        return find(prefix) != nullptr;                           //@prefix
    }
};
`,
    go: `
type trieNode struct {
	next [26]*trieNode
	end  bool
}

type Trie struct {
	root *trieNode
}

func Constructor() Trie {
	return Trie{root: &trieNode{}}
}

func (t *Trie) Insert(word string) {
	node := t.root
	for i := 0; i < len(word); i++ {                          //@walk
		idx := word[i] - 'a'                                  //@walk
		if node.next[idx] == nil {                            //@walk
			node.next[idx] = &trieNode{}                      //@walk
		}
		node = node.next[idx]                                 //@walk
	}
	node.end = true                                           //@mark
}

func (t *Trie) Search(word string) bool {
	node := t.find(word)                                      //@search
	return node != nil && node.end                            //@search
}

func (t *Trie) StartsWith(prefix string) bool {
	return t.find(prefix) != nil                              //@prefix
}

func (t *Trie) find(s string) *trieNode {
	node := t.root
	for i := 0; i < len(s); i++ {                             //@find
		node = node.next[s[i]-'a']                            //@find
		if node == nil {                                      //@find
			return nil                                        //@find
		}
	}
	return node
}
`,
  },
  quiz: [
    { q: 'You insert "tea" and "ten" into an empty trie. How many letter nodes does it hold (not counting the root)?',
      options: ['6', '3', '4', '5'],
      answer: 2, why: '"te" is shared: t, e, then a and n as two children of e. Shared prefixes are stored once.' },
    { q: 'The trie holds only "apple". What do search("app") and startsWith("app") return?',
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
    { id: 'naive', label: 'Plain list of words', sub: 'compare ".ad" with every word: O(N × L)', kind: 'note', x: 780, y: 300, w: 260, hide: 1 },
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
        'Comparing against every stored word costs O(N × L) per search. A <b>trie</b> lets a normal letter jump straight to one child.'],
      focus: ['root', 'calls', 'naive'],
      metrics: [{ label: 'List scan', value: 'O(N × L)', tone: 'bad' }] },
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
    cpp: `
class WordDictionary {
    struct Node {
        Node* kids[26]{};
        bool end = false;
    };
    Node* root = new Node();

    bool dfs(Node* node, const string& word, int i) {
        if (i == (int)word.size()) return node->end;                 //@end
        char ch = word[i];
        if (ch == '.') {                                             //@dot
            for (Node* kid : node->kids) {                           //@dot
                if (kid && dfs(kid, word, i + 1)) return true;       //@dot
            }
            return false;                                            //@dot
        }
        Node* kid = node->kids[ch - 'a'];                            //@match
        return kid && dfs(kid, word, i + 1);                         //@match
    }

public:
    void addWord(string word) {
        Node* node = root;
        for (char ch : word) {                                       //@add
            if (!node->kids[ch - 'a']) node->kids[ch - 'a'] = new Node(); //@add
            node = node->kids[ch - 'a'];                             //@add
        }
        node->end = true;                                            //@add
    }

    bool search(string word) {
        return dfs(root, word, 0);
    }
};
`,
    go: `
type wdNode struct {
	kids [26]*wdNode
	end  bool
}

type WordDictionary struct {
	root *wdNode
}

func Constructor() WordDictionary {
	return WordDictionary{root: &wdNode{}}
}

func (d *WordDictionary) AddWord(word string) {
	node := d.root
	for i := 0; i < len(word); i++ {                          //@add
		idx := word[i] - 'a'                                  //@add
		if node.kids[idx] == nil {                            //@add
			node.kids[idx] = &wdNode{}                        //@add
		}
		node = node.kids[idx]                                 //@add
	}
	node.end = true                                           //@add
}

func (d *WordDictionary) Search(word string) bool {
	var dfs func(node *wdNode, i int) bool
	dfs = func(node *wdNode, i int) bool {
		if i == len(word) {                                   //@end
			return node.end                                   //@end
		}
		ch := word[i]
		if ch == '.' {                                        //@dot
			for _, kid := range node.kids {                   //@dot
				if kid != nil && dfs(kid, i+1) {              //@dot
					return true                               //@dot
				}
			}
			return false                                      //@dot
		}
		kid := node.kids[ch-'a']                              //@match
		return kid != nil && dfs(kid, i+1)                    //@match
	}
	return dfs(d.root, 0)
}
`,
  },
  quiz: [
    { q: 'Same trie (bed, mad, may). What does search("m..") return, and which end node does it reach first?',
      options: ['true, at d of "mad"', 'false: two dots in a row are not allowed', 'true, at d of "bed"', 'false: "m.." matches two words'],
      answer: 0, why: 'm is fixed, then each dot tries the children in turn: a, then d (end flag set). The first success returns true at once.' },
    { q: 'Same trie. Why does search("ma") return false?',
      options: ['m has no child a', 'The search needs a dot', 'The walk reaches a, but a has no end flag', 'Searches must be three letters long'],
      answer: 2, why: 'Running out of letters only counts if a word ends at that node. "ma" is a prefix here, not a stored word.' },
  ],
  readMore: [{ title: 'Design Add and Search Words Data Structure', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' }],
});

window.LESSONS.push({
  id: 'word-search-ii',
  step: 7,
  title: 'Word Search II: walk the grid and the trie together',
  summary: 'Find which words from a list can be traced through adjacent cells of a letter grid. Put the words in a trie and run one DFS per cell that follows the grid and the trie at the same time.',
  height: 500,
  groups: [{ id: 'g', label: 'board', x: 30, y: 70, w: 320, h: 230 }],
  nodes: [
    { id: 'b00', label: 'c', tag: '0,0', kind: 'cell', x: 90, y: 140, w: 60 },
    { id: 'b01', label: 'a', tag: '0,1', kind: 'cell', x: 190, y: 140, w: 60 },
    { id: 'b02', label: 't', tag: '0,2', kind: 'cell', x: 290, y: 140, w: 60 },
    { id: 'b10', label: 'x', tag: '1,0', kind: 'cell', x: 90, y: 245, w: 60 },
    { id: 'b11', label: 'a', tag: '1,1', kind: 'cell', x: 190, y: 245, w: 60 },
    { id: 'b12', label: 'r', tag: '1,2', kind: 'cell', x: 290, y: 245, w: 60 },
    { id: 'naive', label: 'One search per word', sub: 'words cat, car, art: 3 full grid searches', kind: 'note', x: 190, y: 410, w: 280, hide: 1 },
    { id: 'found', label: 'found', sub: '[ ]', kind: 'metric', icon: 'list', x: 190, y: 410, w: 220, appear: 1 },
    { id: 'root', label: 'root', kind: 'cell', x: 640, y: 60, w: 90, appear: 1 },
    { id: 'tc', label: 'c', kind: 'cell', x: 540, y: 165, w: 60, appear: 1 },
    { id: 'ta', label: 'a', kind: 'cell', x: 760, y: 165, w: 60, appear: 1, hide: 5 },
    { id: 'tca', label: 'a', kind: 'cell', x: 540, y: 280, w: 60, appear: 1 },
    { id: 'tar', label: 'r', kind: 'cell', x: 760, y: 280, w: 60, appear: 1, hide: 5 },
    { id: 'tcat', label: 't', sub: 'cat', kind: 'cell', x: 470, y: 400, w: 70, appear: 1, hide: 5 },
    { id: 'tcar', label: 'r', sub: 'car', kind: 'cell', x: 610, y: 400, w: 70, appear: 1 },
    { id: 'tart', label: 't', sub: 'art', kind: 'cell', x: 760, y: 400, w: 70, appear: 1, hide: 5 },
  ],
  edges: [
    { id: 'gca', from: 'b00', to: 'b01', appear: 2 },
    { id: 'gat', from: 'b01', to: 'b02', appear: 2 },
    { id: 'gar', from: 'b11', to: 'b12', appear: 4 },
    { id: 'grt', from: 'b12', to: 'b02', appear: 4 },
    { id: 'rc', from: 'root', to: 'tc', appear: 1 },
    { id: 'ra', from: 'root', to: 'ta', appear: 1 },
    { id: 'ca', from: 'tc', to: 'tca', appear: 1 },
    { id: 'ar', from: 'ta', to: 'tar', appear: 1 },
    { id: 'cat', from: 'tca', to: 'tcat', appear: 1 },
    { id: 'car', from: 'tca', to: 'tcar', appear: 1 },
    { id: 'art', from: 'tar', to: 'tart', appear: 1 },
  ],
  steps: [
    { title: 'The question: which words are in the grid?',
      text: ['Given a letter grid and the words <code>cat</code>, <code>car</code>, <code>art</code>, return those you can spell by stepping between up/down/left/right neighbors, using each cell at most once per word.',
        'Running a separate <b>grid search</b> per word repeats the same walks: a list of 10,000 words means 10,000 full searches.'],
      focus: ['b00', 'b01', 'b02', 'b10', 'b11', 'b12', 'naive'],
      metrics: [{ label: 'Searches, 10,000 words', value: '10,000 × grid', tone: 'bad' }] },
    { title: 'Put all the words in one trie',
      text: ['Insert every word into a <b>trie</b> and store the whole word on its last node. "cat" and "car" share <code>c → a</code>.',
        'Now one walk through the grid can check all words at once: at each cell, ask the trie "does any word continue with this letter?"'],
      focus: ['root', 'tc', 'ta', 'tca', 'tar', 'tcat', 'tcar', 'tart', 'rc', 'ra', 'ca', 'ar', 'cat', 'car', 'art'],
      states: { tcat: 'good', tcar: 'good', tart: 'good' }, code: 'build' },
    { title: 'DFS from c: c → a → t spells "cat"',
      text: ['Start a DFS at <code>(0,0)</code>. <code>c</code> is a child of the root, so step into the trie. Neighbor <code>a</code> is a child of <code>c</code>, neighbor <code>t</code> a child of <code>a</code>.',
        'That trie node holds a word: add <code>"cat"</code> to the result. Mark cells as <b>visited</b> while on the path, unmark them when backing out.'],
      focus: ['b00', 'b01', 'b02', 'gca', 'gat', 'root', 'tc', 'tca', 'tcat', 'rc', 'ca', 'cat', 'found'],
      states: { b00: 'good', b01: 'good', b02: 'good', tcat: 'good' },
      flows: [{ edge: 'gca', tone: 'info' }, { edge: 'ca', tone: 'info' }, { edge: 'gat', tone: 'good', delay: 0.8 }, { edge: 'cat', tone: 'good', delay: 0.8 }],
      subs: { found: '["cat"]' }, code: ['dfs', 'found'] },
    { title: '"car" is pruned: no neighbor r',
      text: ['Still at <code>a (0,1)</code>, the trie also allows <code>r</code> next. But no unvisited neighbor of <code>(0,1)</code> holds <code>r</code>: the only <code>r</code> is diagonal.',
        'A cell whose letter is not a trie child ends the branch at once. That <b>pruning</b> is why the trie is fast: dead prefixes are dropped after one letter.'],
      focus: ['b01', 'b11', 'b12', 'tca', 'tcar', 'car'], states: { b01: 'pulse', tcar: 'bad' },
      callout: { node: 'b11', text: 'a(1,1) is not a child of "ca" → stop', below: true }, code: 'prune' },
    { title: 'DFS from a (1,1): a → r → t spells "art"',
      text: ['Later the outer loop starts at <code>(1,1)</code>. <code>a</code> is a root child, <code>r</code> is to its right, <code>t</code> is above that, and the trie node holds <code>"art"</code>.',
        'The same cell <code>t (0,2)</code> was used for "cat" too: visited marks only last for <b>one path</b>.'],
      focus: ['b11', 'b12', 'b02', 'gar', 'grt', 'root', 'ta', 'tar', 'tart', 'ra', 'ar', 'art', 'found'],
      states: { b11: 'good', b12: 'good', b02: 'good', tart: 'good', found: 'good' },
      flows: [{ edge: 'gar', tone: 'info' }, { edge: 'ar', tone: 'info' }, { edge: 'grt', tone: 'good', delay: 0.8 }, { edge: 'art', tone: 'good', delay: 0.8 }],
      subs: { found: '["cat", "art"]' }, code: ['start', 'dfs', 'found'] },
    { title: 'Trim found words; cost',
      text: ['Each found word is cleared from its node, and a leaf left with no word and no children is deleted. "cat" and "art" are gone, so later DFS runs never chase them again; only the unfound "car" path remains.',
        'Worst case is <b>O(m × n × 3<sup>L</sup>)</b> for an m×n grid and longest word L; space is the trie.'],
      focus: ['root', 'tc', 'tca', 'tcar', 'rc', 'ca', 'car', 'found'], states: { found: 'good' },
      metrics: [{ label: 'Time, worst', value: 'O(m × n × 3ᴸ)', tone: 'warn' }, { label: 'Space', value: 'O(total letters)', tone: 'info' }],
      code: 'trim', takeaway: 'Many words in one grid → a trie of the words, one DFS that walks grid and trie together.' },
  ],
  code: {
    py: `
class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        root = {}
        for w in words:                                      #@build
            node = root                                      #@build
            for ch in w:                                     #@build
                node = node.setdefault(ch, {})               #@build
            node['$'] = w                                    #@build
        rows, cols, found = len(board), len(board[0]), []

        def dfs(r: int, c: int, parent: dict) -> None:
            ch = board[r][c]
            node = parent.get(ch)                            #@prune
            if node is None:                                 #@prune
                return                                       #@prune
            if '$' in node:                                  #@found
                found.append(node.pop('$'))                  #@found
            board[r][c] = '#'                                #@dfs
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):  #@dfs
                if 0 <= nr < rows and 0 <= nc < cols:        #@dfs
                    dfs(nr, nc, node)                        #@dfs
            board[r][c] = ch                                 #@dfs
            if not node:                                     #@trim
                del parent[ch]                               #@trim

        for r in range(rows):                                #@start
            for c in range(cols):                            #@start
                dfs(r, c, root)                              #@start
        return found
`,
    ts: `
type TrieNode = { kids: Map<string, TrieNode>; word: string | null };

function findWords(board: string[][], words: string[]): string[] {
  const root: TrieNode = { kids: new Map(), word: null };
  for (const w of words) {                                                 //@build
    let node = root;                                                       //@build
    for (const ch of w) {                                                  //@build
      if (!node.kids.has(ch)) node.kids.set(ch, { kids: new Map(), word: null }); //@build
      node = node.kids.get(ch)!;                                           //@build
    }
    node.word = w;                                                         //@build
  }
  const rows = board.length, cols = board[0].length, found: string[] = [];
  const dfs = (r: number, c: number, parent: TrieNode): void => {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return;                  //@dfs
    const ch = board[r][c];
    const node = parent.kids.get(ch);                                      //@prune
    if (!node) return;                                                     //@prune
    if (node.word) { found.push(node.word); node.word = null; }            //@found
    board[r][c] = '#';                                                     //@dfs
    dfs(r + 1, c, node); dfs(r - 1, c, node);                              //@dfs
    dfs(r, c + 1, node); dfs(r, c - 1, node);                              //@dfs
    board[r][c] = ch;                                                      //@dfs
    if (node.kids.size === 0) parent.kids.delete(ch);                      //@trim
  };
  for (let r = 0; r < rows; r++) {                                         //@start
    for (let c = 0; c < cols; c++) dfs(r, c, root);                        //@start
  }
  return found;
}
`,
    js: `
var findWords = function (board, words) {
  const root = { kids: new Map(), word: null };
  for (const w of words) {                                                 //@build
    let node = root;                                                       //@build
    for (const ch of w) {                                                  //@build
      if (!node.kids.has(ch)) node.kids.set(ch, { kids: new Map(), word: null }); //@build
      node = node.kids.get(ch);                                            //@build
    }
    node.word = w;                                                         //@build
  }
  const rows = board.length, cols = board[0].length, found = [];
  const dfs = (r, c, parent) => {
    if (r < 0 || c < 0 || r >= rows || c >= cols) return;                  //@dfs
    const ch = board[r][c];
    const node = parent.kids.get(ch);                                      //@prune
    if (!node) return;                                                     //@prune
    if (node.word) { found.push(node.word); node.word = null; }            //@found
    board[r][c] = '#';                                                     //@dfs
    dfs(r + 1, c, node); dfs(r - 1, c, node);                              //@dfs
    dfs(r, c + 1, node); dfs(r, c - 1, node);                              //@dfs
    board[r][c] = ch;                                                      //@dfs
    if (node.kids.size === 0) parent.kids.delete(ch);                      //@trim
  };
  for (let r = 0; r < rows; r++) {                                         //@start
    for (let c = 0; c < cols; c++) dfs(r, c, root);                        //@start
  }
  return found;
};
`,
    java: `
class Solution {
    private static class Node {
        Node[] kids = new Node[26];
        int size;
        String word;
    }

    public List<String> findWords(char[][] board, String[] words) {
        Node root = new Node();
        for (String w : words) {                                               //@build
            Node node = root;                                                  //@build
            for (char ch : w.toCharArray()) {                                  //@build
                if (node.kids[ch - 'a'] == null) { node.kids[ch - 'a'] = new Node(); node.size++; } //@build
                node = node.kids[ch - 'a'];                                    //@build
            }
            node.word = w;                                                     //@build
        }
        List<String> found = new ArrayList<>();
        for (int r = 0; r < board.length; r++) {                               //@start
            for (int c = 0; c < board[0].length; c++) dfs(board, r, c, root, found); //@start
        }
        return found;
    }

    private void dfs(char[][] board, int r, int c, Node parent, List<String> found) {
        if (r < 0 || c < 0 || r >= board.length || c >= board[0].length) return; //@dfs
        char ch = board[r][c];
        if (ch == '#' || parent.kids[ch - 'a'] == null) return;               //@prune
        Node node = parent.kids[ch - 'a'];                                     //@prune
        if (node.word != null) { found.add(node.word); node.word = null; }     //@found
        board[r][c] = '#';                                                     //@dfs
        dfs(board, r + 1, c, node, found); dfs(board, r - 1, c, node, found);  //@dfs
        dfs(board, r, c + 1, node, found); dfs(board, r, c - 1, node, found);  //@dfs
        board[r][c] = ch;                                                      //@dfs
        if (node.size == 0) { parent.kids[ch - 'a'] = null; parent.size--; }   //@trim
    }
}
`,
    cpp: `
class Solution {
    struct Node {
        Node* kids[26]{};
        int size = 0;
        string word;
    };

    void dfs(vector<vector<char>>& board, int r, int c, Node* parent, vector<string>& found) {
        if (r < 0 || c < 0 || r >= (int)board.size() || c >= (int)board[0].size()) return; //@dfs
        char ch = board[r][c];
        if (ch == '#' || !parent->kids[ch - 'a']) return;                      //@prune
        Node* node = parent->kids[ch - 'a'];                                   //@prune
        if (!node->word.empty()) { found.push_back(node->word); node->word.clear(); } //@found
        board[r][c] = '#';                                                     //@dfs
        dfs(board, r + 1, c, node, found); dfs(board, r - 1, c, node, found);  //@dfs
        dfs(board, r, c + 1, node, found); dfs(board, r, c - 1, node, found);  //@dfs
        board[r][c] = ch;                                                      //@dfs
        if (node->size == 0) { parent->kids[ch - 'a'] = nullptr; parent->size--; } //@trim
    }

public:
    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {
        Node* root = new Node();
        for (const string& w : words) {                                        //@build
            Node* node = root;                                                 //@build
            for (char ch : w) {                                                //@build
                if (!node->kids[ch - 'a']) { node->kids[ch - 'a'] = new Node(); node->size++; } //@build
                node = node->kids[ch - 'a'];                                   //@build
            }
            node->word = w;                                                    //@build
        }
        vector<string> found;
        for (int r = 0; r < (int)board.size(); r++) {                          //@start
            for (int c = 0; c < (int)board[0].size(); c++) dfs(board, r, c, root, found); //@start
        }
        return found;
    }
};
`,
    go: `
func findWords(board [][]byte, words []string) []string {
	type node struct {
		kids [26]*node
		size int
		word string
	}
	root := &node{}
	for _, w := range words {                                        //@build
		cur := root                                                  //@build
		for i := 0; i < len(w); i++ {                                //@build
			idx := w[i] - 'a'                                        //@build
			if cur.kids[idx] == nil {                                //@build
				cur.kids[idx] = &node{}                              //@build
				cur.size++                                           //@build
			}
			cur = cur.kids[idx]                                      //@build
		}
		cur.word = w                                                 //@build
	}
	rows, cols := len(board), len(board[0])
	var found []string
	var dfs func(r, c int, parent *node)
	dfs = func(r, c int, parent *node) {
		if r < 0 || c < 0 || r >= rows || c >= cols {                //@dfs
			return                                                   //@dfs
		}
		ch := board[r][c]
		if ch == '#' || parent.kids[ch-'a'] == nil {                 //@prune
			return                                                   //@prune
		}
		cur := parent.kids[ch-'a']                                   //@prune
		if cur.word != "" {                                          //@found
			found = append(found, cur.word)                          //@found
			cur.word = ""                                            //@found
		}
		board[r][c] = '#'                                            //@dfs
		dfs(r+1, c, cur); dfs(r-1, c, cur)                           //@dfs
		dfs(r, c+1, cur); dfs(r, c-1, cur)                           //@dfs
		board[r][c] = ch                                             //@dfs
		if cur.size == 0 {                                           //@trim
			parent.kids[ch-'a'] = nil                                //@trim
			parent.size--                                            //@trim
		}
	}
	for r := 0; r < rows; r++ {                                      //@start
		for c := 0; c < cols; c++ {                                  //@start
			dfs(r, c, root)                                          //@start
		}
	}
	return found
}
`,
  },
  quiz: [
    { q: 'Grid row [d, o, g], words "dog" and "dot". The DFS from d reaches o. What happens next?',
      options: ['It restarts the DFS once per word', 'It finds "dog" from g; "dot" stops because no neighbor holds t', 'It finds both words', 'It stops at o because two words share it'],
      answer: 1, why: 'At o the trie offers g and t. Only g is a neighbor, so one branch completes "dog" and the t branch never starts.' },
    { q: 'Why mark a cell (e.g. with #) before recursing and restore it after?',
      options: ['To make the trie smaller', 'To sort the found words', 'So a cell is not reused in the same word, yet is free for other paths', 'To stop the DFS after the first word'],
      answer: 2, why: 'The mark lives only while that cell is on the current path. Restoring it on the way back lets other words, like "art" after "cat", use the cell again.' },
  ],
  readMore: [{ title: 'Word Search II', url: 'https://leetcode.com/problems/word-search-ii/' }],
});

window.LESSONS.push({
  id: 'find-median-from-data-stream',
  step: 7,
  title: 'Find Median from Data Stream: two heaps meet in the middle',
  summary: 'Numbers arrive one by one and you must report the median at any time. Keep the smaller half in a max-heap and the larger half in a min-heap; their tops are the middle.',
  height: 480,
  groups: [{ id: 'g', label: 'stream', x: 290, y: 40, w: 380, h: 110 }],
  nodes: [
    { id: 's0', label: '5', tag: '1st', kind: 'cell', x: 350, y: 100, w: 60 },
    { id: 's1', label: '2', tag: '2nd', kind: 'cell', x: 437, y: 100, w: 60 },
    { id: 's2', label: '8', tag: '3rd', kind: 'cell', x: 523, y: 100, w: 60 },
    { id: 's3', label: '3', tag: '4th', kind: 'cell', x: 610, y: 100, w: 60 },
    { id: 'naive', label: 'Sorted list', sub: 'insert = shift up to n items: O(n) per number', kind: 'note', x: 480, y: 290, w: 250, hide: 1 },
    { id: 'low', label: 'low: max-heap', sub: 'smaller half: [ ]', kind: 'data', icon: 'layers', x: 190, y: 290, w: 240, appear: 1 },
    { id: 'high', label: 'high: min-heap', sub: 'larger half: [ ]', kind: 'data', icon: 'layers', x: 770, y: 290, w: 240, appear: 1 },
    { id: 'med', label: 'median', sub: '–', kind: 'metric', icon: 'scale', x: 480, y: 420, w: 190, appear: 1 },
  ],
  edges: [
    { id: 'i0', from: 's0', to: 'low', appear: 1 },
    { id: 'i1', from: 's1', to: 'low', appear: 2 },
    { id: 'i2', from: 's2', to: 'low', appear: 3 },
    { id: 'i3', from: 's3', to: 'low', appear: 4 },
    { id: 'up', from: 'low', to: 'high', label: 'max', bend: -40, appear: 1 },
    { id: 'down', from: 'high', to: 'low', label: 'min', bend: -40, appear: 1 },
    { id: 'lm', from: 'low', to: 'med', appear: 1 },
    { id: 'hm', from: 'high', to: 'med', appear: 1 },
  ],
  steps: [
    { title: 'The question: the median, at any moment',
      text: ['Design <code>addNum(num)</code> and <code>findMedian()</code>. The median is the middle value, or the average of the two middle values when the count is even.',
        'A <b>sorted list</b> finds the middle instantly, but each insert shifts items: O(n) per number, O(n²) for the stream.'],
      focus: ['s0', 's1', 's2', 's3', 'naive'],
      metrics: [{ label: 'Sorted list, per add', value: 'O(n)', tone: 'bad' }] },
    { title: 'Two halves; add 5',
      text: ['Split the numbers into a smaller half in a <b>max-heap</b> (<code>low</code>) and a larger half in a min-heap (<code>high</code>). Each heap shows its top in O(1).',
        'Every new number goes into <code>low</code>, its max hops to <code>high</code>, and if <code>high</code> is now bigger its min comes back. For 5 it ends in <code>low</code>: median <code>5</code>.'],
      focus: ['s0', 'i0', 'low', 'high', 'up', 'down', 'med', 'lm'], states: { low: 'pulse' },
      flows: [{ edge: 'i0', label: '5', tone: 'info' }, { edge: 'up', label: '5', tone: 'info', delay: 0.8 }, { edge: 'down', label: '5', tone: 'info', delay: 1.6 }],
      subs: { low: 'smaller half: [5]', med: '5' }, code: ['push', 'move', 'balance'] },
    { title: 'Add 2: the max of low moves up',
      text: ['Push 2 into <code>low</code>, which now holds 5 and 2. Its max, 5, moves to <code>high</code>. The halves are equal, so no move back.',
        'Even count: the median is the <b>average of the two tops</b>, (2 + 5) / 2 = <code>3.5</code>.'],
      focus: ['s1', 'i1', 'low', 'high', 'up', 'med', 'lm', 'hm'],
      flows: [{ edge: 'i1', label: '2', tone: 'info' }, { edge: 'up', label: '5', tone: 'info', delay: 0.8 }],
      subs: { low: 'smaller half: [2]', high: 'larger half: [5]', med: '3.5' }, code: ['push', 'move', 'median'] },
    { title: 'Add 8: up, then rebalance',
      text: ['8 goes into <code>low</code>, and as its max it moves straight up. Now <code>high</code> holds 5 and 8, one more than <code>low</code>, so its min, 5, comes back down.',
        'This <b>rebalance</b> keeps <code>low</code> equal to <code>high</code> or one bigger. Odd count: the median is the top of <code>low</code>, <code>5</code>.'],
      focus: ['s2', 'i2', 'low', 'high', 'up', 'down', 'med', 'lm'],
      flows: [{ edge: 'i2', label: '8', tone: 'info' }, { edge: 'up', label: '8', tone: 'info', delay: 0.8 }, { edge: 'down', label: '5', tone: 'warn', delay: 1.6 }],
      subs: { low: 'smaller half: [5, 2]', high: 'larger half: [8]', med: '5' }, code: ['push', 'move', 'balance'] },
    { title: 'Add 3: the halves stay ordered',
      text: ['3 enters <code>low</code>; its max is still 5, which moves up. Now <code>low</code> = {2, 3} and <code>high</code> = {5, 8}: everything in <code>low</code> is ≤ everything in <code>high</code>.',
        'The two middle values are the two <b>tops</b>, 3 and 5: median <code>4</code>.'],
      focus: ['s3', 'i3', 'low', 'high', 'up', 'med', 'lm', 'hm'], states: { med: 'good' },
      flows: [{ edge: 'i3', label: '3', tone: 'info' }, { edge: 'up', label: '5', tone: 'info', delay: 0.8 }, { edge: 'lm', label: '3', tone: 'good', delay: 1.6 }, { edge: 'hm', label: '5', tone: 'good', delay: 1.6 }],
      subs: { low: 'smaller half: [3, 2]', high: 'larger half: [5, 8]', med: '4' },
      callout: { node: 'med', text: '(3 + 5) / 2 = 4', below: false }, code: 'median' },
    { title: 'Log time in, constant time out',
      text: ['Each <code>addNum</code> does at most three heap pushes or pops: <b>O(log n)</b>. <code>findMedian</code> only reads the tops: O(1). Both heaps together hold every number once: O(n) space.'],
      states: { low: 'good', high: 'good', med: 'good' },
      metrics: [{ label: 'addNum', value: 'O(log n)', tone: 'good' }, { label: 'findMedian', value: 'O(1)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      takeaway: 'Running median → max-heap of the low half, min-heap of the high half, sizes kept within one.' },
  ],
  code: {
    py: `
class MedianFinder:
    def __init__(self):
        self.low = []    # smaller half, max-heap (negated)
        self.high = []   # larger half, min-heap

    def addNum(self, num: int) -> None:
        heapq.heappush(self.low, -num)                            #@push
        heapq.heappush(self.high, -heapq.heappop(self.low))       #@move
        if len(self.high) > len(self.low):                        #@balance
            heapq.heappush(self.low, -heapq.heappop(self.high))   #@balance

    def findMedian(self) -> float:
        if len(self.low) > len(self.high):                        #@median
            return -self.low[0]                                   #@median
        return (-self.low[0] + self.high[0]) / 2                  #@median
`,
    ts: `
class MinHeap {
  a: number[] = [];
  size(): number { return this.a.length; }
  top(): number { return this.a[0]; }
  push(x: number): void {
    const a = this.a;
    let i = a.push(x) - 1;
    while (i > 0 && a[(i - 1) >> 1] > a[i]) {
      const p = (i - 1) >> 1;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop(): number {
    const a = this.a, top = a[0], last = a.pop()!;
    if (a.length) {
      a[0] = last;
      for (let i = 0, m = 0; ; i = m) {
        const l = 2 * i + 1, r = l + 1;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
      }
    }
    return top;
  }
}

class MedianFinder {
  low = new MinHeap();   // smaller half, max-heap (negated)
  high = new MinHeap();  // larger half, min-heap

  addNum(num: number): void {
    this.low.push(-num);                                              //@push
    this.high.push(-this.low.pop());                                  //@move
    if (this.high.size() > this.low.size()) {                         //@balance
      this.low.push(-this.high.pop());                                //@balance
    }
  }

  findMedian(): number {
    if (this.low.size() > this.high.size()) return -this.low.top();   //@median
    return (-this.low.top() + this.high.top()) / 2;                   //@median
  }
}
`,
    js: `
class MinHeap {
  a = [];
  size() { return this.a.length; }
  top() { return this.a[0]; }
  push(x) {
    const a = this.a;
    let i = a.push(x) - 1;
    while (i > 0 && a[(i - 1) >> 1] > a[i]) {
      const p = (i - 1) >> 1;
      [a[i], a[p]] = [a[p], a[i]];
      i = p;
    }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      for (let i = 0, m = 0; ; i = m) {
        const l = 2 * i + 1, r = l + 1;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]];
      }
    }
    return top;
  }
}

class MedianFinder {
  low = new MinHeap();   // smaller half, max-heap (negated)
  high = new MinHeap();  // larger half, min-heap

  addNum(num) {
    this.low.push(-num);                                              //@push
    this.high.push(-this.low.pop());                                  //@move
    if (this.high.size() > this.low.size()) {                         //@balance
      this.low.push(-this.high.pop());                                //@balance
    }
  }

  findMedian() {
    if (this.low.size() > this.high.size()) return -this.low.top();   //@median
    return (-this.low.top() + this.high.top()) / 2;                   //@median
  }
}
`,
    java: `
class MedianFinder {
    private final PriorityQueue<Integer> low = new PriorityQueue<>(Collections.reverseOrder());
    private final PriorityQueue<Integer> high = new PriorityQueue<>();

    public void addNum(int num) {
        low.offer(num);                                            //@push
        high.offer(low.poll());                                    //@move
        if (high.size() > low.size()) {                            //@balance
            low.offer(high.poll());                                //@balance
        }
    }

    public double findMedian() {
        if (low.size() > high.size()) return low.peek();           //@median
        return (low.peek() + high.peek()) / 2.0;                   //@median
    }
}
`,
    cpp: `
class MedianFinder {
    priority_queue<int> low;                             // max-heap
    priority_queue<int, vector<int>, greater<int>> high; // min-heap

public:
    void addNum(int num) {
        low.push(num);                                   //@push
        high.push(low.top()); low.pop();                 //@move
        if (high.size() > low.size()) {                  //@balance
            low.push(high.top()); high.pop();            //@balance
        }
    }

    double findMedian() {
        if (low.size() > high.size()) return low.top();  //@median
        return (low.top() + high.top()) / 2.0;           //@median
    }
};
`,
    go: `
type intHeap []int

func (h intHeap) Len() int           { return len(h) }
func (h intHeap) Less(i, j int) bool { return h[i] < h[j] }
func (h intHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *intHeap) Push(x any)        { *h = append(*h, x.(int)) }
func (h *intHeap) Pop() any {
	old := *h
	x := old[len(old)-1]
	*h = old[:len(old)-1]
	return x
}

type MedianFinder struct {
	low  intHeap // smaller half, max-heap (negated)
	high intHeap // larger half, min-heap
}

func Constructor() MedianFinder {
	return MedianFinder{}
}

func (mf *MedianFinder) AddNum(num int) {
	heap.Push(&mf.low, -num)                                      //@push
	heap.Push(&mf.high, -heap.Pop(&mf.low).(int))                 //@move
	if mf.high.Len() > mf.low.Len() {                             //@balance
		heap.Push(&mf.low, -heap.Pop(&mf.high).(int))             //@balance
	}
}

func (mf *MedianFinder) FindMedian() float64 {
	if mf.low.Len() > mf.high.Len() {                             //@median
		return float64(-mf.low[0])                                //@median
	}
	return float64(-mf.low[0]+mf.high[0]) / 2.0                   //@median
}
`,
  },
  quiz: [
    { q: 'After adding 1, 9, 4 the heaps are low = {1, 4} and high = {9}. You add 6. Where does each number end up?',
      options: ['low = {1, 4}, high = {6, 9}', 'low = {1, 4, 6}, high = {9}', 'low = {1}, high = {4, 6, 9}', 'low = {4, 6}, high = {1, 9}'],
      answer: 0, why: '6 enters low, low\'s max (6) moves up, and the sizes are 2 and 2, so nothing comes back. Median = (4 + 6) / 2 = 5.' },
    { q: 'Why must low be a max-heap and not a min-heap?',
      options: ['Max-heaps are faster to build', 'So the smallest number is easy to remove', 'Python only has max-heaps', 'The middle of the smaller half is its largest value, so you need its max on top'],
      answer: 3, why: 'The median sits where the two halves meet: the biggest of the small half and the smallest of the big half. Each heap keeps exactly that value on top.' },
  ],
  readMore: [{ title: 'Find Median from Data Stream', url: 'https://leetcode.com/problems/find-median-from-data-stream/' }],
});
