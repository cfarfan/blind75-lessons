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
    cpp: `
class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode *prev = nullptr, *curr = head;  //@init
        while (curr) {                           //@loop
            ListNode* next = curr->next;         //@save
            curr->next = prev;                   //@flip
            prev = curr;                         //@move
            curr = next;                         //@move
        }
        return prev;                             //@ret
    }
};
`,
    go: `
func reverseList(head *ListNode) *ListNode {
    var prev *ListNode           //@init
    curr := head                 //@init
    for curr != nil {            //@loop
        next := curr.Next        //@save
        curr.Next = prev         //@flip
        prev = curr              //@move
        curr = next              //@move
    }
    return prev                  //@ret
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
        'Copying every value, sorting and building new nodes costs O((n + m) log(n + m)) for lists of n and m nodes, plus new memory. Both lists are <b>already sorted</b>, so the smallest remaining value is always one of the two heads.'],
      focus: ['a0', 'a1', 'a2', 'b0', 'b1', 'b2', 'a01', 'a12', 'b01', 'b12', 'g1', 'g2'],
      metrics: [{ label: 'Copy + sort', value: 'O((n + m) log(n + m))', tone: 'bad' }, { label: 'Merge', value: 'O(n + m)', tone: 'good' }] },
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
    cpp: `
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy;                                     //@init
        ListNode* tail = &dummy;                            //@init
        while (list1 && list2) {                            //@loop
            if (list1->val <= list2->val) {                 //@cmp
                tail->next = list1;                         //@take1
                list1 = list1->next;                        //@take1
            } else {
                tail->next = list2;                         //@take2
                list2 = list2->next;                        //@take2
            }
            tail = tail->next;                              //@adv
        }
        tail->next = list1 ? list1 : list2;                 //@rest
        return dummy.next;                                  //@ret
    }
};
`,
    go: `
func mergeTwoLists(list1 *ListNode, list2 *ListNode) *ListNode {
    dummy := &ListNode{}                        //@init
    tail := dummy                               //@init
    for list1 != nil && list2 != nil {          //@loop
        if list1.Val <= list2.Val {             //@cmp
            tail.Next = list1                   //@take1
            list1 = list1.Next                  //@take1
        } else {
            tail.Next = list2                   //@take2
            list2 = list2.Next                  //@take2
        }
        tail = tail.Next                        //@adv
    }
    if list1 != nil {                           //@rest
        tail.Next = list1                       //@rest
    } else {                                    //@rest
        tail.Next = list2                       //@rest
    }
    return dummy.Next                           //@ret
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

window.LESSONS.push({
  id: 'linked-list-cycle',
  step: 4,
  title: 'Linked List Cycle: a fast pointer laps a slow one',
  summary: 'Does a linked list loop back on itself? Move one pointer 1 step and another 2 steps: in a loop they must meet, and you need no extra memory.',
  height: 450,
  nodes: [
    { id: 'n0', label: '3', tag: 'head', kind: 'cell', x: 110, y: 250, w: 56 },
    { id: 'n1', label: '1', kind: 'cell', x: 240, y: 250, w: 56 },
    { id: 'n2', label: '5', kind: 'cell', x: 380, y: 250, w: 56 },
    { id: 'n3', label: '8', kind: 'cell', x: 530, y: 120, w: 56 },
    { id: 'n4', label: '2', kind: 'cell', x: 680, y: 250, w: 56 },
    { id: 'n5', label: '6', kind: 'cell', x: 530, y: 380, w: 56 },
    { id: 'ptr', label: 'pointers', sub: 'slow = 3, fast = 3', kind: 'note', x: 820, y: 90, w: 210 },
    { id: 'seen', label: 'Hash set idea', sub: 'remember every node: O(n) memory', kind: 'note', x: 820, y: 400, w: 210, hide: 1 },
  ],
  edges: [
    { id: 'e01', from: 'n0', to: 'n1' },
    { id: 'e12', from: 'n1', to: 'n2' },
    { id: 'e23', from: 'n2', to: 'n3' },
    { id: 'e34', from: 'n3', to: 'n4' },
    { id: 'e45', from: 'n4', to: 'n5' },
    { id: 'e52', from: 'n5', to: 'n2' },
  ],
  steps: [
    { title: 'Does the list loop back?',
      text: ['Here node 6 points back to 5, so walking <code>3 → 1 → 5 → 8 → 2 → 6 → 5 → …</code> never ends. Return <code>true</code> if a list has such a <b>cycle</b>.',
        'You could remember every node in a hash set and stop at a repeat, but that is O(n) memory. You can do it with two pointers.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'e01', 'e12', 'e23', 'e34', 'e45', 'e52', 'seen'],
      metrics: [{ label: 'Hash set', value: 'O(n) memory', tone: 'bad' }, { label: 'Two pointers', value: 'O(1) memory', tone: 'good' }] },
    { title: 'Slow moves 1, fast moves 2',
      text: ['Both start at the head. Each move, <code>slow</code> takes one step and <code>fast</code> takes two.',
        'After move 1: slow is on 1, fast is on 5. If there were no cycle, <b>fast</b> would hit the end first.'],
      focus: ['n0', 'n1', 'n2', 'e01', 'e12', 'ptr'], states: { n1: 'pulse', n2: 'warn' },
      flows: [{ edge: 'e01', label: 'slow', tone: 'info' }, { edge: 'e01', label: 'fast', tone: 'warn', delay: 0 }, { edge: 'e12', tone: 'warn', delay: 1.6 }],
      subs: { ptr: 'move 1: slow = 1, fast = 5' },
      callout: [{ node: 'n1', text: 'slow' }, { node: 'n2', text: 'fast', below: true }],
      code: ['init', 'loop', 'move'] },
    { title: 'Both are inside the loop',
      text: ['Move 2: slow steps to 5; fast goes 5 → 8 → 2.',
        'Now both are in the cycle, and they never leave it. Every move, fast <b>gains one node</b> on slow.'],
      focus: ['n2', 'n3', 'n4', 'n5', 'e12', 'e23', 'e34', 'e45', 'e52', 'ptr'], states: { n2: 'pulse', n4: 'warn' },
      flows: [{ edge: 'e12', label: 'slow', tone: 'info' }, { edge: 'e23', label: 'fast', tone: 'warn', delay: 0 }, { edge: 'e34', tone: 'warn', delay: 1.6 }],
      subs: { ptr: 'move 2: slow = 5, fast = 2' },
      callout: [{ node: 'n2', text: 'slow' }, { node: 'n4', text: 'fast', below: true }],
      code: ['move', 'check'] },
    { title: 'Fast comes around from behind',
      text: ['Move 3: slow steps to 8; fast goes 2 → 6 → 5, around the loop.',
        'Fast is now one node <b>behind</b> slow. It closes one node per move, so the next move ends the chase.'],
      focus: ['n2', 'n3', 'n4', 'n5', 'e23', 'e34', 'e45', 'e52', 'ptr'], states: { n3: 'pulse', n2: 'warn' },
      flows: [{ edge: 'e23', label: 'slow', tone: 'info' }, { edge: 'e45', label: 'fast', tone: 'warn', delay: 0 }, { edge: 'e52', tone: 'warn', delay: 1.6 }],
      subs: { ptr: 'move 3: slow = 8, fast = 5' },
      callout: [{ node: 'n3', text: 'slow' }, { node: 'n2', text: 'fast', below: true }],
      code: ['move', 'check'] },
    { title: 'They meet: there is a cycle',
      text: ['Move 4: slow steps to 2; fast goes 5 → 8 → 2. Same node.',
        'Two pointers can only <b>meet</b> if the list loops: return <code>true</code>.'],
      focus: ['n2', 'n3', 'n4', 'n5', 'e23', 'e34', 'e45', 'e52', 'ptr'], states: { n4: 'good', ptr: 'good' },
      flows: [{ edge: 'e34', label: 'slow', tone: 'info' }, { edge: 'e23', label: 'fast', tone: 'warn', delay: 0 }, { edge: 'e34', tone: 'warn', delay: 1.6 }],
      subs: { ptr: 'move 4: slow = fast = 2' },
      callout: { node: 'n4', text: 'slow is fast → true', below: true },
      code: ['move', 'check', 'yes'] },
    { title: 'Floyd\'s cycle check',
      text: ['Without a cycle, fast reaches <code>null</code> and you return <code>false</code>. With one, fast catches slow within one lap.',
        'Either way it is O(n) time and O(1) memory: just two pointers. This is <b>Floyd\'s</b> tortoise and hare.'],
      states: { n4: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['loop', 'no'], takeaway: 'Fast moves 2, slow moves 1: they meet if and only if there is a cycle.' },
  ],
  code: {
    py: `
class Solution:
    def hasCycle(self, head: Optional[ListNode]) -> bool:
        slow = fast = head             #@init
        while fast and fast.next:      #@loop
            slow = slow.next           #@move
            fast = fast.next.next      #@move
            if slow is fast:           #@check
                return True            #@yes
        return False                   #@no
`,
    ts: `
function hasCycle(head: ListNode | null): boolean {
  let slow = head, fast = head;      //@init
  while (fast && fast.next) {        //@loop
    slow = slow!.next;               //@move
    fast = fast.next.next;           //@move
    if (slow === fast) {             //@check
      return true;                   //@yes
    }
  }
  return false;                      //@no
}
`,
    js: `
var hasCycle = function (head) {
  let slow = head, fast = head;      //@init
  while (fast && fast.next) {        //@loop
    slow = slow.next;                //@move
    fast = fast.next.next;           //@move
    if (slow === fast) {             //@check
      return true;                   //@yes
    }
  }
  return false;                      //@no
};
`,
    java: `
public class Solution {
    public boolean hasCycle(ListNode head) {
        ListNode slow = head, fast = head;          //@init
        while (fast != null && fast.next != null) { //@loop
            slow = slow.next;                       //@move
            fast = fast.next.next;                  //@move
            if (slow == fast) {                     //@check
                return true;                        //@yes
            }
        }
        return false;                               //@no
    }
}
`,
    cpp: `
class Solution {
public:
    bool hasCycle(ListNode* head) {
        ListNode *slow = head, *fast = head;     //@init
        while (fast && fast->next) {             //@loop
            slow = slow->next;                   //@move
            fast = fast->next->next;             //@move
            if (slow == fast) {                  //@check
                return true;                     //@yes
            }
        }
        return false;                            //@no
    }
};
`,
    go: `
func hasCycle(head *ListNode) bool {
    slow, fast := head, head                     //@init
    for fast != nil && fast.Next != nil {        //@loop
        slow = slow.Next                         //@move
        fast = fast.Next.Next                    //@move
        if slow == fast {                        //@check
            return true                          //@yes
        }
    }
    return false                                 //@no
}
`,
  },
  quiz: [
    { q: 'Inside a cycle, why can fast never jump over slow without landing on it?',
      options: ['It can, so you must also compare fast.next with slow', 'Because every cycle has an even length', 'Because slow stops and waits once it enters the loop', 'Fast gains exactly one node per move, so the gap shrinks 3, 2, 1, 0'],
      answer: 3, why: 'Fast moves 2, slow moves 1, so the distance between them drops by exactly 1 each move. It must hit 0.' },
    { q: 'The list is 4 → 7 → 1 → null. What ends the loop?',
      options: ['slow reaches null', 'fast.next becomes null, so the function returns false', 'A move counter reaches n', 'slow and fast meet at 1'],
      answer: 1, why: 'With no cycle, fast reaches the end first. The loop condition checks fast and fast.next, so it stops safely and returns false.' },
  ],
  readMore: [{ title: 'Linked List Cycle', url: 'https://leetcode.com/problems/linked-list-cycle/' }],
});

window.LESSONS.push({
  id: 'remove-nth-node-from-end-of-list',
  step: 4,
  title: 'Remove Nth Node From End of List: keep a gap of n',
  summary: 'Delete the n-th node from the end in one pass: send a fast pointer n + 1 nodes ahead, then move both until fast falls off; slow stops right before the target.',
  height: 400,
  nodes: [
    { id: 'dummy', label: 'dummy', kind: 'cell', x: 100, y: 150, w: 90, appear: 1 },
    { id: 'c0', label: '4', kind: 'cell', x: 230, y: 150, w: 56 },
    { id: 'c1', label: '9', kind: 'cell', x: 350, y: 150, w: 56 },
    { id: 'c2', label: '2', kind: 'cell', x: 470, y: 150, w: 56 },
    { id: 'c3', label: '7', kind: 'cell', x: 590, y: 150, w: 56 },
    { id: 'c4', label: '5', kind: 'cell', x: 710, y: 150, w: 56 },
    { id: 'nul', label: 'null', kind: 'cell', x: 840, y: 150, w: 70 },
    { id: 'ptr', label: 'pointers', sub: 'n = 2', kind: 'note', x: 470, y: 330, w: 280 },
  ],
  edges: [
    { id: 'ed', from: 'dummy', to: 'c0', appear: 1 },
    { id: 'e01', from: 'c0', to: 'c1' },
    { id: 'e12', from: 'c1', to: 'c2' },
    { id: 'e23', from: 'c2', to: 'c3', hide: 3 },
    { id: 'e34', from: 'c3', to: 'c4' },
    { id: 'e4n', from: 'c4', to: 'nul' },
    { id: 'skip', from: 'c2', to: 'c4', bend: 50, appear: 3 },
  ],
  steps: [
    { title: 'Remove the 2nd node from the end',
      text: ['List <code>4 → 9 → 2 → 7 → 5</code>, <code>n = 2</code>. Counting from the end, node 2 is 7: unlink it and return the head.',
        'The easy way walks twice: once to count 5 nodes, again to stop on the 3rd node, the one before the target. The follow-up asks for <b>one pass</b>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'nul', 'e01', 'e12', 'e23', 'e34', 'e4n', 'ptr'], states: { c3: 'warn' },
      metrics: [{ label: 'Count, then walk', value: '2 passes', tone: 'warn' }, { label: 'Gap of n', value: '1 pass', tone: 'good' }] },
    { title: 'Fast gets a head start of n + 1',
      text: ['Put a <b>dummy</b> before the head, so even the head has a node before it. Both pointers start there.',
        'Move <code>fast</code> 3 steps (<code>n + 1</code>): dummy → 4 → 9 → 2. Now <code>n</code> nodes sit between slow and fast.'],
      focus: ['dummy', 'c0', 'c1', 'c2', 'ed', 'e01', 'e12', 'ptr'], states: { dummy: 'pulse', c2: 'warn' },
      flows: [{ edge: 'ed', label: 'fast', tone: 'warn' }, { edge: 'e01', tone: 'warn', delay: 0.6 }, { edge: 'e12', tone: 'warn', delay: 1.2 }],
      subs: { ptr: 'slow = dummy, fast = 2' },
      callout: [{ node: 'dummy', text: 'slow', below: true }, { node: 'c2', text: 'fast', below: true }],
      code: ['init', 'ahead'] },
    { title: 'Move both until fast falls off',
      text: ['Now step both together. The gap never changes, so when <code>fast</code> reaches <code>null</code>, <code>slow</code> is exactly <b>n + 1 from the end</b>.',
        'Three moves: slow goes to 2, fast goes 7 → 5 → null.'],
      focus: ['dummy', 'c0', 'c1', 'c2', 'c3', 'c4', 'nul', 'ed', 'e01', 'e12', 'e23', 'e34', 'e4n', 'ptr'], states: { c2: 'pulse', nul: 'warn' },
      flows: [{ edge: 'ed', label: 'slow', tone: 'info' }, { edge: 'e01', tone: 'info', delay: 0.6 }, { edge: 'e12', tone: 'info', delay: 1.2 },
        { edge: 'e23', label: 'fast', tone: 'warn' }, { edge: 'e34', tone: 'warn', delay: 0.6 }, { edge: 'e4n', tone: 'warn', delay: 1.2 }],
      subs: { ptr: 'slow = 2, fast = null' },
      callout: [{ node: 'c2', text: 'slow', below: true }, { node: 'nul', text: 'fast', below: true }],
      code: ['walk'] },
    { title: 'Skip the target',
      text: ['<code>slow.next</code> is 7, the target. <b>Unlink</b> it: <code>slow.next = slow.next.next</code>, so 2 now points to 5.',
        'Return <code>dummy.next</code>: <code>4 → 9 → 2 → 5</code>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'nul', 'e01', 'e12', 'skip', 'e4n', 'ptr'], states: { c3: 'bad', c2: 'good', c4: 'good' },
      flows: [{ edge: 'skip', tone: 'good' }],
      subs: { ptr: 'slow.next = slow.next.next' }, code: ['cut', 'ret'] },
    { title: 'One pass, two pointers',
      text: ['Fast walks the list once and slow follows: O(L) time for a list of L nodes, O(1) memory.',
        'The dummy covers the edge case where the head itself is removed. The <b>gap</b> turns "from the end" into "from the start".'],
      states: { c2: 'good', c4: 'good' },
      metrics: [{ label: 'Time', value: 'O(L)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['ahead', 'walk'], takeaway: 'N-th from the end: give fast a head start, move both, and slow stops right before the target.' },
  ],
  code: {
    py: `
class Solution:
    def removeNthFromEnd(self, head: Optional[ListNode], n: int) -> Optional[ListNode]:
        dummy = ListNode(0, head)          #@init
        slow = fast = dummy                #@init
        for _ in range(n + 1):             #@ahead
            fast = fast.next               #@ahead
        while fast:                        #@walk
            slow = slow.next               #@walk
            fast = fast.next               #@walk
        slow.next = slow.next.next         #@cut
        return dummy.next                  #@ret
`,
    ts: `
function removeNthFromEnd(head: ListNode | null, n: number): ListNode | null {
  const dummy = new ListNode(0, head);                //@init
  let slow = dummy, fast: ListNode | null = dummy;    //@init
  for (let i = 0; i <= n; i++) {                      //@ahead
    fast = fast!.next;                                //@ahead
  }
  while (fast) {                                      //@walk
    slow = slow.next!;                                //@walk
    fast = fast.next;                                 //@walk
  }
  slow.next = slow.next!.next;                        //@cut
  return dummy.next;                                  //@ret
}
`,
    js: `
var removeNthFromEnd = function (head, n) {
  const dummy = new ListNode(0, head);   //@init
  let slow = dummy, fast = dummy;        //@init
  for (let i = 0; i <= n; i++) {         //@ahead
    fast = fast.next;                    //@ahead
  }
  while (fast) {                         //@walk
    slow = slow.next;                    //@walk
    fast = fast.next;                    //@walk
  }
  slow.next = slow.next.next;            //@cut
  return dummy.next;                     //@ret
};
`,
    java: `
class Solution {
    public ListNode removeNthFromEnd(ListNode head, int n) {
        ListNode dummy = new ListNode(0, head);   //@init
        ListNode slow = dummy, fast = dummy;      //@init
        for (int i = 0; i <= n; i++) {            //@ahead
            fast = fast.next;                     //@ahead
        }
        while (fast != null) {                    //@walk
            slow = slow.next;                     //@walk
            fast = fast.next;                     //@walk
        }
        slow.next = slow.next.next;               //@cut
        return dummy.next;                        //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode dummy(0, head);                 //@init
        ListNode *slow = &dummy, *fast = &dummy; //@init
        for (int i = 0; i <= n; i++) {           //@ahead
            fast = fast->next;                   //@ahead
        }
        while (fast) {                           //@walk
            slow = slow->next;                   //@walk
            fast = fast->next;                   //@walk
        }
        slow->next = slow->next->next;           //@cut
        return dummy.next;                       //@ret
    }
};
`,
    go: `
func removeNthFromEnd(head *ListNode, n int) *ListNode {
    dummy := &ListNode{Next: head}               //@init
    slow, fast := dummy, dummy                   //@init
    for i := 0; i <= n; i++ {                    //@ahead
        fast = fast.Next                         //@ahead
    }
    for fast != nil {                            //@walk
        slow = slow.Next                         //@walk
        fast = fast.Next                         //@walk
    }
    slow.Next = slow.Next.Next                   //@cut
    return dummy.Next                            //@ret
}
`,
  },
  quiz: [
    { q: 'List 1 → 2 → 3 with n = 3, so the head must go. Where does slow stop?',
      options: ['On node 1', 'On the dummy, so dummy.next becomes 2', 'On node 3', 'Nowhere: fast runs off the list and the code crashes'],
      answer: 1, why: 'Fast takes 4 steps and lands on null, so the while loop never runs. Slow is still on the dummy, the node before the head. That is why the dummy exists.' },
    { q: 'Why does fast go n + 1 steps ahead, not n?',
      options: ['To skip over the dummy node', 'So fast ends on the last node instead of null', 'So slow stops on the node before the target, whose next pointer you must change', 'It makes no difference'],
      answer: 2, why: 'To unlink a node you change the pointer of the node before it. One extra step of gap parks slow there.' },
  ],
  readMore: [{ title: 'Remove Nth Node From End of List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' }],
});

window.LESSONS.push({
  id: 'reorder-list',
  step: 4,
  title: 'Reorder List: find the middle, reverse, weave',
  summary: 'Relink a list as first, last, second, second-to-last… in place: three moves you already know (slow/fast middle, reverse, merge) chained together.',
  height: 440,
  groups: [
    { id: 'gA', label: 'first half', x: 90, y: 50, w: 360, h: 105, appear: 2 },
    { id: 'gB', label: 'second half, reversed', x: 480, y: 50, w: 360, h: 105, appear: 2 },
    { id: 'gR', label: 'result (same nodes)', x: 90, y: 280, w: 750, h: 105, appear: 3 },
  ],
  nodes: [
    { id: 'n0', label: '10', kind: 'cell', x: 150, y: 115, w: 60 },
    { id: 'n1', label: '20', kind: 'cell', x: 270, y: 115, w: 60 },
    { id: 'n2', label: '30', kind: 'cell', x: 390, y: 115, w: 60 },
    { id: 'n3', label: '40', kind: 'cell', x: 540, y: 115, w: 60 },
    { id: 'n4', label: '50', kind: 'cell', x: 660, y: 115, w: 60 },
    { id: 'n5', label: '60', kind: 'cell', x: 780, y: 115, w: 60 },
    { id: 'naive', label: 'Array idea', sub: 'copy nodes to an array, then pick from both ends: O(n) memory', kind: 'note', x: 465, y: 330, w: 300, hide: 1 },
    { id: 'w0', label: '10', kind: 'cell', x: 150, y: 345, w: 60, appear: 3 },
    { id: 'w1', label: '60', kind: 'cell', x: 270, y: 345, w: 60, appear: 3 },
    { id: 'w2', label: '20', kind: 'cell', x: 390, y: 345, w: 60, appear: 3 },
    { id: 'w3', label: '50', kind: 'cell', x: 540, y: 345, w: 60, appear: 4 },
    { id: 'w4', label: '30', kind: 'cell', x: 660, y: 345, w: 60, appear: 4 },
    { id: 'w5', label: '40', kind: 'cell', x: 780, y: 345, w: 60, appear: 4 },
  ],
  edges: [
    { id: 'f01', from: 'n0', to: 'n1' },
    { id: 'f12', from: 'n1', to: 'n2' },
    { id: 'f23', from: 'n2', to: 'n3', hide: 2 },
    { id: 'f34', from: 'n3', to: 'n4', hide: 2 },
    { id: 'f45', from: 'n4', to: 'n5', hide: 2 },
    { id: 'r54', from: 'n5', to: 'n4', appear: 2 },
    { id: 'r43', from: 'n4', to: 'n3', appear: 2 },
    { id: 'x01', from: 'w0', to: 'w1', appear: 3 },
    { id: 'x12', from: 'w1', to: 'w2', appear: 3 },
    { id: 'x23', from: 'w2', to: 'w3', appear: 4 },
    { id: 'x34', from: 'w3', to: 'w4', appear: 4 },
    { id: 'x45', from: 'w4', to: 'w5', appear: 4 },
  ],
  steps: [
    { title: 'First, last, second, second-to-last…',
      text: ['Relink <code>10 → 20 → 30 → 40 → 50 → 60</code> into <code>10 → 60 → 20 → 50 → 30 → 40</code>, in place, without changing values.',
        'Copying the nodes into an array makes it easy, but costs O(n) memory. Instead, chain three list moves: <b>middle, reverse, weave</b>.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'f01', 'f12', 'f23', 'f34', 'f45', 'naive'],
      metrics: [{ label: 'Array copy', value: 'O(n) memory', tone: 'bad' }, { label: 'Goal', value: 'O(1) memory', tone: 'good' }] },
    { title: '1. Find the middle with slow and fast',
      text: ['<code>slow</code> starts on 10 and moves 1; <code>fast</code> starts on 20 and moves 2. When fast cannot take two more steps, slow is the <b>end of the first half</b>.',
        'slow: 10 → 20 → 30. fast: 20 → 40 → 60. Stop: slow is on 30.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'f01', 'f12', 'f23', 'f34', 'f45'], states: { n2: 'pulse', n5: 'warn' },
      flows: [{ edge: 'f01', tone: 'info' }, { edge: 'f12', tone: 'info', delay: 0.8 },
        { edge: 'f12', tone: 'warn', delay: 0 }, { edge: 'f23', tone: 'warn', delay: 0.4 }, { edge: 'f34', tone: 'warn', delay: 0.8 }, { edge: 'f45', tone: 'warn', delay: 1.2 }],
      callout: [{ node: 'n2', text: 'slow', below: true }, { node: 'n5', text: 'fast', below: true }],
      code: ['mid'] },
    { title: '2. Cut, then reverse the second half',
      text: ['Cut after 30 (<code>slow.next = null</code>) so the first half ends there.',
        'Reverse <code>40 → 50 → 60</code> with the prev/curr/next loop from Reverse Linked List. Now <code>60 → 50 → 40</code> gives you the list\'s tail end first: the <b>back half, in pick order</b>.'],
      focus: ['n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'f01', 'f12', 'r54', 'r43', 'gA', 'gB'], states: { n2: 'warn', n5: 'pulse' },
      flows: [{ edge: 'r54', label: 'flip', tone: 'info' }, { edge: 'r43', tone: 'info', delay: 0.8 }],
      code: ['cut', 'rev'] },
    { title: '3. Weave: one from each half',
      text: ['Take <code>first = 10</code> and <code>second = 60</code>. Save both nexts, then link <code>10 → 60 → 20</code>.',
        'Move <code>first</code> to 20 and <code>second</code> to 50. This is a <b>merge</b> that alternates instead of comparing.'],
      focus: ['n0', 'n1', 'n5', 'n4', 'w0', 'w1', 'w2', 'x01', 'x12', 'gR'], states: { w1: 'pulse' },
      flows: [{ edge: 'x01', tone: 'good' }, { edge: 'x12', tone: 'good', delay: 0.8 }],
      code: ['weave'] },
    { title: 'Keep weaving until the second half is empty',
      text: ['Next pair: 20 → 50 → 30. Last pair: 30 → 40. Now <code>second</code> is null and the loop stops.',
        '40 already points to null, so the result <code>10 → 60 → 20 → 50 → 30 → 40</code> is <b>done</b>.'],
      focus: ['w0', 'w1', 'w2', 'w3', 'w4', 'w5', 'x01', 'x12', 'x23', 'x34', 'x45', 'gR'],
      states: { w0: 'good', w1: 'good', w2: 'good', w3: 'good', w4: 'good', w5: 'good' },
      flows: [{ edge: 'x23', tone: 'good' }, { edge: 'x34', tone: 'good', delay: 0.6 }, { edge: 'x45', tone: 'good', delay: 1.2 }],
      code: ['weave'] },
    { title: 'Three linear passes, no extra list',
      text: ['Finding the middle, reversing and weaving each touch at most n nodes: O(n) time. Only a few pointers: O(1) memory.',
        'Hard list problems are often <b>building blocks</b> chained together.'],
      states: { w0: 'good', w5: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['mid', 'cut', 'rev', 'weave'], takeaway: 'Reorder = middle (slow/fast) + reverse the back half + weave the two halves.' },
  ],
  code: {
    py: `
class Solution:
    def reorderList(self, head: Optional[ListNode]) -> None:
        slow, fast = head, head.next                  #@mid
        while fast and fast.next:                     #@mid
            slow, fast = slow.next, fast.next.next    #@mid
        second, slow.next = slow.next, None           #@cut
        prev = None                                   #@rev
        while second:                                 #@rev
            nxt = second.next                         #@rev
            second.next = prev                        #@rev
            prev, second = second, nxt                #@rev
        first, second = head, prev                    #@weave
        while second:                                 #@weave
            n1, n2 = first.next, second.next          #@weave
            first.next = second                       #@weave
            second.next = n1                          #@weave
            first, second = n1, n2                    #@weave
`,
    ts: `
function reorderList(head: ListNode | null): void {
  let slow = head!, fast = head!.next;                  //@mid
  while (fast && fast.next) {                           //@mid
    slow = slow.next!;                                  //@mid
    fast = fast.next.next;                              //@mid
  }
  let second = slow.next, prev: ListNode | null = null; //@cut
  slow.next = null;                                     //@cut
  while (second) {                                      //@rev
    const next = second.next;                           //@rev
    second.next = prev;                                 //@rev
    prev = second;                                      //@rev
    second = next;                                      //@rev
  }
  let first = head!;                                    //@weave
  second = prev;                                        //@weave
  while (second) {                                      //@weave
    const n1 = first.next!, n2 = second.next;           //@weave
    first.next = second;                                //@weave
    second.next = n1;                                   //@weave
    first = n1;                                         //@weave
    second = n2;                                        //@weave
  }
}
`,
    js: `
var reorderList = function (head) {
  let slow = head, fast = head.next;       //@mid
  while (fast && fast.next) {              //@mid
    slow = slow.next;                      //@mid
    fast = fast.next.next;                 //@mid
  }
  let second = slow.next, prev = null;     //@cut
  slow.next = null;                        //@cut
  while (second) {                         //@rev
    const next = second.next;              //@rev
    second.next = prev;                    //@rev
    prev = second;                         //@rev
    second = next;                         //@rev
  }
  let first = head;                        //@weave
  second = prev;                           //@weave
  while (second) {                         //@weave
    const n1 = first.next, n2 = second.next;   //@weave
    first.next = second;                   //@weave
    second.next = n1;                      //@weave
    first = n1;                            //@weave
    second = n2;                           //@weave
  }
};
`,
    java: `
class Solution {
    public void reorderList(ListNode head) {
        ListNode slow = head, fast = head.next;           //@mid
        while (fast != null && fast.next != null) {       //@mid
            slow = slow.next;                             //@mid
            fast = fast.next.next;                        //@mid
        }
        ListNode second = slow.next, prev = null;         //@cut
        slow.next = null;                                 //@cut
        while (second != null) {                          //@rev
            ListNode next = second.next;                  //@rev
            second.next = prev;                           //@rev
            prev = second;                                //@rev
            second = next;                                //@rev
        }
        ListNode first = head;                            //@weave
        second = prev;                                    //@weave
        while (second != null) {                          //@weave
            ListNode n1 = first.next, n2 = second.next;   //@weave
            first.next = second;                          //@weave
            second.next = n1;                             //@weave
            first = n1;                                   //@weave
            second = n2;                                  //@weave
        }
    }
}
`,
    cpp: `
class Solution {
public:
    void reorderList(ListNode* head) {
        ListNode *slow = head, *fast = head->next;      //@mid
        while (fast && fast->next) {                    //@mid
            slow = slow->next;                          //@mid
            fast = fast->next->next;                    //@mid
        }
        ListNode *second = slow->next, *prev = nullptr; //@cut
        slow->next = nullptr;                           //@cut
        while (second) {                                //@rev
            ListNode* next = second->next;              //@rev
            second->next = prev;                        //@rev
            prev = second;                              //@rev
            second = next;                              //@rev
        }
        ListNode* first = head;                         //@weave
        second = prev;                                  //@weave
        while (second) {                                //@weave
            ListNode *n1 = first->next, *n2 = second->next; //@weave
            first->next = second;                       //@weave
            second->next = n1;                          //@weave
            first = n1;                                 //@weave
            second = n2;                                //@weave
        }
    }
};
`,
    go: `
func reorderList(head *ListNode) {
    slow, fast := head, head.Next                //@mid
    for fast != nil && fast.Next != nil {        //@mid
        slow = slow.Next                         //@mid
        fast = fast.Next.Next                    //@mid
    }
    second := slow.Next                          //@cut
    slow.Next = nil                              //@cut
    var prev *ListNode                           //@rev
    for second != nil {                          //@rev
        next := second.Next                      //@rev
        second.Next = prev                       //@rev
        prev = second                            //@rev
        second = next                            //@rev
    }
    first, second := head, prev                  //@weave
    for second != nil {                          //@weave
        n1, n2 := first.Next, second.Next        //@weave
        first.Next = second                      //@weave
        second.Next = n1                         //@weave
        first, second = n1, n2                   //@weave
    }
}
`,
  },
  quiz: [
    { q: 'List 1 → 2 → 3 → 4 → 5. After finding the middle, cutting and reversing, what are the two halves?',
      options: ['1 → 2 and 5 → 4 → 3', '1 → 2 → 3 and 5 → 4', '1 → 2 → 3 and 4 → 5', '1 → 2 and 3 → 4 → 5'],
      answer: 1, why: 'Slow stops on 3 (fast goes 2 → 4 → null). The first half keeps the extra node; 4 → 5 is reversed to 5 → 4.' },
    { q: 'Why reverse the second half instead of reading it from the end?',
      options: ['Reversing sorts the values', 'It is needed to find the middle', 'It is optional; the weave works either way', 'A singly linked list cannot step backwards; reversing lets you walk the tail end forward with O(1) memory'],
      answer: 3, why: 'Nodes only know their next. Reversing the back half turns "last, second-to-last…" into a normal forward walk.' },
  ],
  readMore: [{ title: 'Reorder List', url: 'https://leetcode.com/problems/reorder-list/' }],
});

window.LESSONS.push({
  id: 'merge-k-sorted-lists',
  step: 4,
  title: 'Merge k Sorted Lists: a min-heap of the k heads',
  summary: 'Merge k sorted linked lists into one: keep each list\'s current head in a min-heap, pop the smallest, push its next. O(N log k) for N nodes.',
  height: 480,
  nodes: [
    { id: 'a0', label: '1', tag: 'list 0', kind: 'cell', x: 540, y: 80, w: 60 },
    { id: 'a1', label: '5', kind: 'cell', x: 650, y: 80, w: 56 },
    { id: 'a2', label: '9', kind: 'cell', x: 760, y: 80, w: 56 },
    { id: 'b0', label: '2', tag: 'list 1', kind: 'cell', x: 540, y: 180, w: 60 },
    { id: 'b1', label: '6', kind: 'cell', x: 650, y: 180, w: 56 },
    { id: 'c0', label: '3', tag: 'list 2', kind: 'cell', x: 540, y: 280, w: 60 },
    { id: 'c1', label: '4', kind: 'cell', x: 650, y: 280, w: 56 },
    { id: 'c2', label: '8', kind: 'cell', x: 760, y: 280, w: 56 },
    { id: 'heap', label: 'min-heap', sub: 'empty', kind: 'data', icon: 'layers', x: 160, y: 180, w: 240, appear: 1 },
    { id: 'naive', label: 'Merge one by one', sub: 'list 0 + list 1, then + list 2…: O(k × N)', kind: 'note', x: 160, y: 180, w: 260, hide: 1 },
    { id: 'r0', label: '1', kind: 'cell', x: 110, y: 420, w: 56, appear: 2 },
    { id: 'r1', label: '2', kind: 'cell', x: 210, y: 420, w: 56, appear: 3 },
    { id: 'r2', label: '3', kind: 'cell', x: 310, y: 420, w: 56, appear: 3 },
    { id: 'r3', label: '4', kind: 'cell', x: 410, y: 420, w: 56, appear: 4 },
    { id: 'r4', label: '5', kind: 'cell', x: 510, y: 420, w: 56, appear: 4 },
    { id: 'r5', label: '6', kind: 'cell', x: 610, y: 420, w: 56, appear: 4 },
    { id: 'r6', label: '8', kind: 'cell', x: 710, y: 420, w: 56, appear: 4 },
    { id: 'r7', label: '9', kind: 'cell', x: 810, y: 420, w: 56, appear: 4 },
  ],
  edges: [
    { id: 'a01', from: 'a0', to: 'a1' },
    { id: 'a12', from: 'a1', to: 'a2' },
    { id: 'b01', from: 'b0', to: 'b1' },
    { id: 'c01', from: 'c0', to: 'c1' },
    { id: 'c12', from: 'c1', to: 'c2' },
    { id: 'ha', from: 'a0', to: 'heap', appear: 1 },
    { id: 'hb', from: 'b0', to: 'heap', appear: 1 },
    { id: 'hc', from: 'c0', to: 'heap', appear: 1 },
    { id: 'o0', from: 'heap', to: 'r0', appear: 2, hide: 3 },
    { id: 'o2', from: 'heap', to: 'r2', appear: 3, hide: 4 },
    { id: 'o7', from: 'heap', to: 'r7', appear: 4, hide: 5 },
    { id: 'm01', from: 'r0', to: 'r1', appear: 3 },
    { id: 'm12', from: 'r1', to: 'r2', appear: 3 },
    { id: 'm23', from: 'r2', to: 'r3', appear: 4 },
    { id: 'm34', from: 'r3', to: 'r4', appear: 4 },
    { id: 'm45', from: 'r4', to: 'r5', appear: 4 },
    { id: 'm56', from: 'r5', to: 'r6', appear: 4 },
    { id: 'm67', from: 'r6', to: 'r7', appear: 4 },
  ],
  steps: [
    { title: 'k sorted lists, one sorted result',
      text: ['Three sorted lists: <code>1 → 5 → 9</code>, <code>2 → 6</code>, <code>3 → 4 → 8</code>. Link all their nodes into one sorted list.',
        'Merging them one at a time re-walks the growing result for every list: O(k × N) for k lists and N nodes. The smallest node left is always one of the <b>k heads</b>.'],
      focus: ['a0', 'a1', 'a2', 'b0', 'b1', 'c0', 'c1', 'c2', 'a01', 'a12', 'b01', 'c01', 'c12', 'naive'],
      metrics: [{ label: 'One by one', value: 'O(k × N)', tone: 'bad' }, { label: 'Min-heap', value: 'O(N log k)', tone: 'good' }] },
    { title: 'Put every head in a min-heap',
      text: ['A <b>min-heap</b> hands back its smallest item in O(log size). Push the head of each list: 1, 2 and 3.',
        'The heap never holds more than k = 3 nodes: one current head per list.'],
      focus: ['a0', 'b0', 'c0', 'heap', 'ha', 'hb', 'hc'], states: { a0: 'pulse', b0: 'pulse', c0: 'pulse' },
      flows: [{ edge: 'ha', label: '1', tone: 'info' }, { edge: 'hb', label: '2', tone: 'info' }, { edge: 'hc', label: '3', tone: 'info' }],
      subs: { heap: 'heads: 1, 2, 3' }, code: ['init'] },
    { title: 'Pop the smallest, push its next',
      text: ['Pop 1 and append it after the dummy tail. 1 came from list 0, whose next node is 5: <b>push 5</b>.',
        'The heap again holds one head per list: 2, 3, 5.'],
      focus: ['a1', 'a2', 'b0', 'b1', 'c0', 'c1', 'c2', 'heap', 'ha', 'o0', 'r0'], states: { r0: 'good', a1: 'pulse' },
      flows: [{ edge: 'o0', tone: 'good' }, { edge: 'ha', label: 'push 5', tone: 'info', delay: 1.0 }],
      subs: { heap: 'heads: 2, 3, 5' }, code: ['loop', 'pop', 'push'] },
    { title: 'Same move: 2, then 3',
      text: ['Pop 2, push 6 (list 1). Pop 3, push 4 (list 2).',
        'Each pop is the global <b>minimum</b> of what is left, because every list is sorted and its head is its smallest.'],
      focus: ['a1', 'a2', 'b1', 'c1', 'c2', 'heap', 'hb', 'hc', 'o2', 'r0', 'r1', 'r2', 'm01', 'm12'], states: { r2: 'good', b1: 'pulse', c1: 'pulse' },
      flows: [{ edge: 'o2', tone: 'good' }, { edge: 'hb', label: 'push 6', tone: 'info', delay: 0.8 }, { edge: 'hc', label: 'push 4', tone: 'info', delay: 1.2 }],
      subs: { heap: 'heads: 4, 5, 6' }, code: ['pop', 'push'] },
    { title: 'Repeat until the heap is empty',
      text: ['Pop 4 (push 8), 5 (push 9), 6, 8, 9. Lists that run out push nothing, so the heap <b>shrinks</b> to empty.',
        'Return <code>dummy.next</code>: <code>1 → 2 → 3 → 4 → 5 → 6 → 8 → 9</code>.'],
      focus: ['heap', 'o7', 'r0', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'm01', 'm12', 'm23', 'm34', 'm45', 'm56', 'm67'],
      states: { r0: 'good', r1: 'good', r2: 'good', r3: 'good', r4: 'good', r5: 'good', r6: 'good', r7: 'good' },
      flows: [{ edge: 'o7', tone: 'good' }],
      subs: { heap: 'empty' }, code: ['loop', 'ret'] },
    { title: 'N pops, each O(log k)',
      text: ['Every one of the N nodes is pushed once and popped once, and the heap holds at most k items: O(N log k) time, O(k) extra memory.',
        'The heap is a <b>k-way merge</b>: the two-list merge, with a heap choosing among k heads.'],
      states: { heap: 'good' },
      metrics: [{ label: 'Time', value: 'O(N log k)', tone: 'good' }, { label: 'Space', value: 'O(k)', tone: 'info' }],
      code: ['pop', 'push'], takeaway: 'Smallest of k sorted streams → a min-heap of their heads: pop one, push its successor.' },
  ],
  code: {
    py: `
class Solution:
    def mergeKLists(self, lists: List[Optional[ListNode]]) -> Optional[ListNode]:
        heap = [(h.val, i, h) for i, h in enumerate(lists) if h]   #@init
        heapq.heapify(heap)                                          #@init
        dummy = tail = ListNode()                                    #@init
        while heap:                                                  #@loop
            _, i, node = heapq.heappop(heap)                         #@pop
            tail.next = node                                         #@pop
            tail = node                                              #@pop
            if node.next:                                            #@push
                heapq.heappush(heap, (node.next.val, i, node.next))  #@push
        return dummy.next                                            #@ret
`,
    ts: `
function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  const heap: ListNode[] = [];
  const swap = (i: number, j: number) => { [heap[i], heap[j]] = [heap[j], heap[i]]; };
  const push = (node: ListNode) => {
    heap.push(node);
    for (let i = heap.length - 1, p = (i - 1) >> 1; i > 0 && heap[p].val > heap[i].val; i = p, p = (i - 1) >> 1) swap(i, p);
  };
  const pop = (): ListNode => {
    const top = heap[0], last = heap.pop()!;
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        let m = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c].val < heap[m].val) m = c;
        if (m === i) break;
        swap(i, m);
        i = m;
      }
    }
    return top;
  };
  for (const h of lists) if (h) push(h);    //@init
  const dummy = new ListNode();             //@init
  let tail = dummy;                         //@init
  while (heap.length) {                     //@loop
    const node = pop();                     //@pop
    tail.next = node;                       //@pop
    tail = node;                            //@pop
    if (node.next) push(node.next);         //@push
  }
  return dummy.next;                        //@ret
}
`,
    js: `
var mergeKLists = function (lists) {
  const heap = [];
  const swap = (i, j) => { [heap[i], heap[j]] = [heap[j], heap[i]]; };
  const push = (node) => {
    heap.push(node);
    for (let i = heap.length - 1, p = (i - 1) >> 1; i > 0 && heap[p].val > heap[i].val; i = p, p = (i - 1) >> 1) swap(i, p);
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        let m = i;
        for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c].val < heap[m].val) m = c;
        if (m === i) break;
        swap(i, m);
        i = m;
      }
    }
    return top;
  };
  for (const h of lists) if (h) push(h);    //@init
  const dummy = new ListNode();             //@init
  let tail = dummy;                         //@init
  while (heap.length) {                     //@loop
    const node = pop();                     //@pop
    tail.next = node;                       //@pop
    tail = node;                            //@pop
    if (node.next) push(node.next);         //@push
  }
  return dummy.next;                        //@ret
};
`,
    java: `
class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        PriorityQueue<ListNode> heap = new PriorityQueue<>((a, b) -> Integer.compare(a.val, b.val));  //@init
        for (ListNode h : lists) if (h != null) heap.add(h);   //@init
        ListNode dummy = new ListNode(), tail = dummy;          //@init
        while (!heap.isEmpty()) {                               //@loop
            ListNode node = heap.poll();                        //@pop
            tail.next = node;                                   //@pop
            tail = node;                                        //@pop
            if (node.next != null) heap.add(node.next);         //@push
        }
        return dummy.next;                                      //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
        priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> heap(cmp); //@init
        for (ListNode* h : lists) if (h) heap.push(h);   //@init
        ListNode dummy; ListNode* tail = &dummy;         //@init
        while (!heap.empty()) {                          //@loop
            ListNode* node = heap.top(); heap.pop();     //@pop
            tail->next = node;                           //@pop
            tail = node;                                 //@pop
            if (node->next) heap.push(node->next);       //@push
        }
        return dummy.next;                               //@ret
    }
};
`,
    go: `
type nodeHeap []*ListNode
func (h nodeHeap) Len() int           { return len(h) }
func (h nodeHeap) Less(i, j int) bool { return h[i].Val < h[j].Val }
func (h nodeHeap) Swap(i, j int)      { h[i], h[j] = h[j], h[i] }
func (h *nodeHeap) Push(x any)        { *h = append(*h, x.(*ListNode)) }
func (h *nodeHeap) Pop() any          { old := *h; x := old[len(old)-1]; *h = old[:len(old)-1]; return x }

func mergeKLists(lists []*ListNode) *ListNode {
    h := &nodeHeap{}                             //@init
    for _, node := range lists {                 //@init
        if node != nil { heap.Push(h, node) }    //@init
    }
    dummy := &ListNode{}                         //@init
    tail := dummy                                //@init
    for h.Len() > 0 {                            //@loop
        node := heap.Pop(h).(*ListNode)          //@pop
        tail.Next = node                         //@pop
        tail = node                              //@pop
        if node.Next != nil {                    //@push
            heap.Push(h, node.Next)              //@push
        }
    }
    return dummy.Next                            //@ret
}
`,
  },
  quiz: [
    { q: 'k = 4 lists; the heap holds the heads 7, 2, 9, 4. You pop 2, and its list continues with 3. What does the heap hold next?',
      options: ['7, 9, 4', '3, 4, 7, 9', '2, 3, 4, 7, 9', '3, 4'],
      answer: 1, why: 'Pop one head, push that same list\'s next node: the heap keeps exactly one current head per non-empty list.' },
    { q: 'Why is this O(N log k) and not O(N log N)?',
      options: ['Pops are O(1) because the lists are sorted', 'Because N is always smaller than k', 'The heap never holds more than k nodes, so each push and pop costs O(log k)', 'Heaps always cost log k'],
      answer: 2, why: 'Heap operations cost log of the heap\'s size. Only one node per list is in the heap at a time, so the size is at most k.' },
  ],
  readMore: [{ title: 'Merge k Sorted Lists', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' }],
});
