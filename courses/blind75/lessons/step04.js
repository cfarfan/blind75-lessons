// Step 4: Linked Lists
window.LESSONS.push({
  id: 'reverse-linked-list',
  step: 4,
  title: 'Reverse Linked List: save next, flip, step',
  summary: 'Turn every arrow of a linked list around in one pass, with three pointers (prev, curr, next) and no extra memory.',
  height: 420,
  nodes: [
    { id: 'nl', label: 'null', kind: 'cell', x: 110, y: 140, w: 70, appear: 1 },
    { id: 'n0', label: '7', kind: 'cell', x: 260, y: 140, w: 60 },
    { id: 'n1', label: '3', kind: 'cell', x: 400, y: 140, w: 60 },
    { id: 'n2', label: '9', kind: 'cell', x: 540, y: 140, w: 60 },
    { id: 'n3', label: '4', kind: 'cell', x: 680, y: 140, w: 60 },
    { id: 'nr', label: 'null', kind: 'cell', x: 830, y: 140, w: 70, hide: 3 },
    { id: 'prev', label: 'prev', sub: 'null', kind: 'cell', x: 290, y: 320, w: 120, appear: 1 },
    { id: 'curr', label: 'curr', sub: '7', kind: 'cell', x: 480, y: 320, w: 120, appear: 1 },
    { id: 'next', label: 'next', sub: '–', kind: 'cell', x: 670, y: 320, w: 120, appear: 1 },
  ],
  edges: [
    { id: 'f0', from: 'n0', to: 'n1', hide: 1 },
    { id: 'f1', from: 'n1', to: 'n2', hide: 2 },
    { id: 'f2', from: 'n2', to: 'n3', hide: 3 },
    { id: 'f3', from: 'n3', to: 'nr', hide: 3 },
    { id: 'r0', from: 'n0', to: 'nl', appear: 1 },
    { id: 'r1', from: 'n1', to: 'n0', appear: 2 },
    { id: 'r2', from: 'n2', to: 'n1', appear: 3 },
    { id: 'r3', from: 'n3', to: 'n2', appear: 3 },
  ],
  steps: [
    { title: 'Turn every arrow around',
      text: ['You get the head of <code>7 → 3 → 9 → 4</code>. Return the head of <code>4 → 9 → 3 → 7</code>.',
        'You could copy the values into a <b>stack</b> and rebuild the list, but that costs O(n) extra memory. The nodes are already there: you only need to point each one at the node before it.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'nr', 'f0', 'f1', 'f2', 'f3'],
      metrics: [{ label: 'Copy to a stack', value: 'O(n) memory', tone: 'bad' }, { label: 'Goal', value: 'O(1) memory', tone: 'good' }] },
    { title: 'Save next, then flip 7',
      text: ['Start with <code>prev = null</code>, <code>curr = 7</code>. First <b>save</b> <code>next = 3</code>: once 7 points elsewhere, it is the only way to reach the rest.',
        'Point 7 at <code>prev</code> (null). Then step both: <code>prev = 7</code>, <code>curr = 3</code>.'],
      focus: ['n0', 'nl', 'r0', 'n1', 'prev', 'curr', 'next'], states: { n0: 'pulse' },
      flows: [{ edge: 'r0', label: '7 → null', tone: 'info' }],
      subs: { prev: '7', curr: '3', next: '3' }, code: ['init', 'loop', 'save', 'flip', 'move'] },
    { title: 'Flip 3 back to 7',
      text: ['Same three moves. Save <code>next = 9</code>, point 3 at <code>prev</code> (7), step: <code>prev = 3</code>, <code>curr = 9</code>.',
        'Left of <code>curr</code> is a finished <b>reversed part</b>: <code>3 → 7 → null</code>.'],
      focus: ['n1', 'n0', 'nl', 'r1', 'r0', 'n2', 'prev', 'curr', 'next'], states: { n1: 'pulse' },
      flows: [{ edge: 'r1', label: '3 → 7', tone: 'info' }],
      subs: { prev: '3', curr: '9', next: '9' }, code: ['save', 'flip', 'move'] },
    { title: '9 and 4 flip; curr falls off the end',
      text: ['Two more turns: 9 points at 3, then 4 points at 9. Now <code>curr = null</code> and the loop stops.',
        '<code>prev</code> holds 4, the old tail: it is the <b>new head</b>. Return it.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'nl', 'r0', 'r1', 'r2', 'r3', 'prev', 'curr', 'next'],
      states: { n3: 'good', prev: 'good' },
      flows: [{ edge: 'r2', label: '9 → 3', tone: 'info' }, { edge: 'r3', label: '4 → 9', tone: 'info', delay: 0.9 }],
      subs: { prev: '4', curr: 'null', next: 'null' }, callout: { node: 'n3', text: 'return prev = 4', below: true },
      code: ['loop', 'ret'] },
    { title: 'One pass, three pointers',
      text: ['Each node is visited once and its arrow changed once: O(n) time. Only three pointers: O(1) memory.',
        'The order inside the loop is the whole trick: <b>save</b> next, flip, then step.'],
      states: { n3: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['save', 'flip', 'move'], takeaway: 'Reversing pointers: save next before you overwrite it, then move prev and curr forward together.' },
  ],
  code: {
    py: `
class Solution:
    def reverseList(self, head: Optional[ListNode]) -> Optional[ListNode]:
        prev, curr = None, head   #@init
        while curr:               #@loop
            nxt = curr.next       #@save
            curr.next = prev      #@flip
            prev = curr           #@move
            curr = nxt            #@move
        return prev               #@ret
`,
    ts: `
function reverseList(head: ListNode | null): ListNode | null {
  let prev: ListNode | null = null, curr = head;   //@init
  while (curr) {                                   //@loop
    const next = curr.next;                        //@save
    curr.next = prev;                              //@flip
    prev = curr;                                   //@move
    curr = next;                                   //@move
  }
  return prev;                                     //@ret
}
`,
    js: `
var reverseList = function (head) {
  let prev = null, curr = head;   //@init
  while (curr) {                  //@loop
    const next = curr.next;       //@save
    curr.next = prev;             //@flip
    prev = curr;                  //@move
    curr = next;                  //@move
  }
  return prev;                    //@ret
};
`,
    java: `
class Solution {
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;   //@init
        while (curr != null) {               //@loop
            ListNode next = curr.next;       //@save
            curr.next = prev;                //@flip
            prev = curr;                     //@move
            curr = next;                     //@move
        }
        return prev;                         //@ret
    }
}
`,
  },
  quiz: [
    { q: 'Inside the loop you write curr.next = prev first, and only then next = curr.next. What happens?',
      options: ['Nothing: the order does not matter', 'You lose the rest of the list: next now points back to prev', 'prev becomes null forever', 'The list is reversed twice'],
      answer: 1, why: 'After the flip, curr.next is the old prev. Read curr.next before you overwrite it, or the rest of the list is unreachable.' },
    { q: 'List 5 → 6 → null. After the first full loop iteration, where are prev and curr?',
      options: ['prev = null, curr = 5', 'prev = 6, curr = null', 'prev = 5, curr = 6', 'prev = 5, curr = null'],
      answer: 2, why: 'One iteration flips one node (5 now points at null) and moves both pointers one node forward.' },
  ],
  readMore: [{ title: 'Reverse Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' }],
});

window.LESSONS.push({
  id: 'merge-two-sorted-lists',
  step: 4,
  title: 'Merge Two Sorted Lists: a dummy head and a tail pointer',
  summary: 'Splice two sorted linked lists into one sorted list by always taking the smaller head, starting from a dummy node so the first append needs no special case.',
  height: 470,
  groups: [
    { id: 'g1', label: 'list1', x: 140, y: 40, w: 360, h: 100 },
    { id: 'g2', label: 'list2', x: 140, y: 170, w: 360, h: 100 },
  ],
  nodes: [
    { id: 'a0', label: '1', kind: 'cell', x: 210, y: 100, w: 56 },
    { id: 'a1', label: '4', kind: 'cell', x: 320, y: 100, w: 56 },
    { id: 'a2', label: '6', kind: 'cell', x: 430, y: 100, w: 56 },
    { id: 'b0', label: '2', kind: 'cell', x: 210, y: 230, w: 56 },
    { id: 'b1', label: '3', kind: 'cell', x: 320, y: 230, w: 56 },
    { id: 'b2', label: '7', kind: 'cell', x: 430, y: 230, w: 56 },
    { id: 'cmp', label: 'compare heads', sub: 'list1: 1 vs list2: 2', kind: 'note', x: 730, y: 165, w: 250 },
    { id: 'dummy', label: 'dummy', kind: 'cell', x: 110, y: 400, w: 90, appear: 1 },
    { id: 'r0', label: '1', kind: 'cell', x: 230, y: 400, w: 56, appear: 1 },
    { id: 'r1', label: '2', kind: 'cell', x: 340, y: 400, w: 56, appear: 2 },
    { id: 'r2', label: '3', kind: 'cell', x: 450, y: 400, w: 56, appear: 2 },
    { id: 'r3', label: '4', kind: 'cell', x: 560, y: 400, w: 56, appear: 3 },
    { id: 'r4', label: '6', kind: 'cell', x: 670, y: 400, w: 56, appear: 3 },
    { id: 'r5', label: '7', kind: 'cell', x: 780, y: 400, w: 56, appear: 4 },
  ],
  edges: [
    { id: 'a01', from: 'a0', to: 'a1' },
    { id: 'a12', from: 'a1', to: 'a2' },
    { id: 'b01', from: 'b0', to: 'b1' },
    { id: 'b12', from: 'b1', to: 'b2' },
    { id: 'm0', from: 'dummy', to: 'r0', appear: 1 },
    { id: 'm1', from: 'r0', to: 'r1', appear: 2 },
    { id: 'm2', from: 'r1', to: 'r2', appear: 2 },
    { id: 'm3', from: 'r2', to: 'r3', appear: 3 },
    { id: 'm4', from: 'r3', to: 'r4', appear: 3 },
    { id: 'm5', from: 'r4', to: 'r5', appear: 4 },
  ],
  steps: [
    { title: 'Two sorted lists, one sorted result',
      text: ['<code>list1 = 1 → 4 → 6</code> and <code>list2 = 2 → 3 → 7</code> are sorted. Link their nodes into one sorted list and return its head.',
        'Copying every value, sorting and building new nodes costs O(N log N) for N nodes, plus new memory. Both lists are <b>already sorted</b>, so the smallest remaining value is always one of the two heads.'],
      focus: ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'a01', 'a12', 'b01', 'b12', 'g1', 'g2'],
      metrics: [{ label: 'Copy + sort', value: 'O(N log N)', tone: 'bad' }, { label: 'Merge', value: 'O(N)', tone: 'good' }] },
    { title: 'Start from a dummy, take the smaller head',
      text: ['Make a <b>dummy</b> node and a <code>tail</code> pointer on it. The first append is then like every other one.',
        'Compare heads: 1 vs 2. Take 1: <code>tail.next = list1</code>, move <code>list1</code> to 4, move <code>tail</code> to 1.'],
      focus: ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'cmp', 'dummy', 'r0', 'm0'], states: { a0: 'pulse', r0: 'pulse' },
      flows: [{ edge: 'm0', label: '1', tone: 'info' }],
      subs: { cmp: '1 vs 2 → take 1' }, code: ['init', 'loop', 'cmp', 'take1', 'adv'] },
    { title: 'list2 wins twice',
      text: ['4 vs 2: take 2. 4 vs 3: take 3. Each time <code>tail.next</code> points at the taken node and <code>tail</code> moves onto it.',
        'Nothing is copied: you only <b>relink</b> existing nodes.'],
      focus: ['a1', 'a2', 'b2', 'cmp', 'dummy', 'r0', 'r1', 'r2', 'm0', 'm1', 'm2'], states: { r2: 'pulse' },
      flows: [{ edge: 'm1', label: '2', tone: 'info' }, { edge: 'm2', label: '3', tone: 'info', delay: 0.9 }],
      subs: { cmp: '4 vs 3 → take 3' }, code: ['cmp', 'take2', 'adv'] },
    { title: 'list1 wins twice and runs out',
      text: ['4 vs 7: take 4. 6 vs 7: take 6. Now <code>list1</code> is null, so the loop <b>stops</b>.',
        '7 is still waiting in <code>list2</code>.'],
      focus: ['b2', 'cmp', 'dummy', 'r0', 'r1', 'r2', 'r3', 'r4', 'm0', 'm1', 'm2', 'm3', 'm4'], states: { r4: 'pulse' },
      flows: [{ edge: 'm3', label: '4', tone: 'info' }, { edge: 'm4', label: '6', tone: 'info', delay: 0.9 }],
      subs: { cmp: '6 vs 7 → take 6; list1 empty' }, code: ['loop', 'cmp', 'take1', 'adv'] },
    { title: 'Attach the rest, skip the dummy',
      text: ['Whatever is left is sorted and larger than everything taken, so attach it in one move: <code>tail.next = list2</code>.',
        'Return <code>dummy.next</code>, the real head: 1. The <b>dummy</b> was scaffolding.'],
      focus: ['dummy', 'r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'm0', 'm1', 'm2', 'm3', 'm4', 'm5'],
      states: { r0: 'good', r1: 'good', r2: 'good', r3: 'good', r4: 'good', r5: 'good' },
      flows: [{ edge: 'm5', tone: 'good' }],
      callout: { node: 'r0', text: 'return dummy.next', below: true }, code: ['rest', 'ret'] },
    { title: 'Linear, in place',
      text: ['Every node is taken once: O(n + m) time. Only the dummy and a few pointers are new: O(1) extra memory.',
        'The same merge step is the heart of <b>merge sort</b> and of Merge k Sorted Lists.'],
      states: { dummy: 'good' },
      metrics: [{ label: 'Time', value: 'O(n + m)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['init', 'ret'], takeaway: 'Building a list node by node? Start from a dummy and keep a tail pointer; return dummy.next.' },
  ],
  code: {
    py: `
class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = tail = ListNode()          #@init
        while list1 and list2:             #@loop
            if list1.val <= list2.val:     #@cmp
                tail.next = list1          #@take1
                list1 = list1.next         #@take1
            else:
                tail.next = list2          #@take2
                list2 = list2.next         #@take2
            tail = tail.next               #@adv
        tail.next = list1 or list2         #@rest
        return dummy.next                  #@ret
`,
    ts: `
function mergeTwoLists(list1: ListNode | null, list2: ListNode | null): ListNode | null {
  const dummy = new ListNode();      //@init
  let tail = dummy;                  //@init
  while (list1 && list2) {           //@loop
    if (list1.val <= list2.val) {    //@cmp
      tail.next = list1;             //@take1
      list1 = list1.next;            //@take1
    } else {
      tail.next = list2;             //@take2
      list2 = list2.next;            //@take2
    }
    tail = tail.next!;               //@adv
  }
  tail.next = list1 ?? list2;        //@rest
  return dummy.next;                 //@ret
}
`,
    js: `
var mergeTwoLists = function (list1, list2) {
  const dummy = new ListNode();      //@init
  let tail = dummy;                  //@init
  while (list1 && list2) {           //@loop
    if (list1.val <= list2.val) {    //@cmp
      tail.next = list1;             //@take1
      list1 = list1.next;            //@take1
    } else {
      tail.next = list2;             //@take2
      list2 = list2.next;            //@take2
    }
    tail = tail.next;                //@adv
  }
  tail.next = list1 ?? list2;        //@rest
  return dummy.next;                 //@ret
};
`,
    java: `
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        ListNode dummy = new ListNode(), tail = dummy;      //@init
        while (list1 != null && list2 != null) {            //@loop
            if (list1.val <= list2.val) {                   //@cmp
                tail.next = list1;                          //@take1
                list1 = list1.next;                         //@take1
            } else {
                tail.next = list2;                          //@take2
                list2 = list2.next;                         //@take2
            }
            tail = tail.next;                               //@adv
        }
        tail.next = list1 != null ? list1 : list2;          //@rest
        return dummy.next;                                  //@ret
    }
}
`,
  },
  quiz: [
    { q: 'What does the dummy node buy you?',
      options: ['It makes each comparison faster', 'It stores the length of the result', 'The first append works like every other one, with no "is the result empty?" check', 'It keeps the input lists unchanged'],
      answer: 2, why: 'Without a dummy, the first node needs special handling to set the head. A dummy gives tail a place to start; the answer is dummy.next.' },
    { q: 'list1 = 2 → 9, list2 = 3 → 4 → 5. When the loop ends, what does tail.next = list1 or list2 attach?',
      options: ['Nothing: both lists are empty', '9', '4 → 5', '5'],
      answer: 1, why: 'The loop takes 2, 3, 4, 5 and stops when list2 runs out. 9 is left in list1 and is attached in one move.' },
  ],
  readMore: [{ title: 'Merge Two Sorted Lists', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' }],
});
