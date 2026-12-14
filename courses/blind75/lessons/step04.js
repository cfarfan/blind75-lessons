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
