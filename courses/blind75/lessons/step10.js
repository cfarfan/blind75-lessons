// Step 10: Bit Manipulation
(() => {
// A number drawn as a row of 8 bit cells (most significant first). Cell ids are prefix + 0..7.
const BX = 270, BS = 68;
const bits = (p, v, y, more = {}, weights = false) => Array.from({ length: 8 }, (_, i) => ({
  id: p + i, label: String((v >> (7 - i)) & 1), kind: 'cell', x: BX + i * BS, y, w: 56,
  ...(weights ? { tag: String(1 << (7 - i)) } : {}), ...more }));
const row = p => Array.from({ length: 8 }, (_, i) => p + i);

window.LESSONS.push({
  id: 'number-of-1-bits',
  step: 10,
  title: 'Number of 1 Bits: n & (n − 1) drops the lowest 1',
  summary: 'Count the 1 bits of a number. Instead of testing all 32 positions, erase one 1 bit per loop turn.',
  height: 500,
  groups: [{ id: 'trail', label: 'n after each turn', x: 220, y: 370, w: 560, h: 110, appear: 2 }],
  nodes: [
    { id: 'la', label: 'n', sub: '= 44', kind: 'note', x: 120, y: 85, w: 150 },
    ...bits('a', 44, 85, {}, true),
    { id: 'lb', label: 'n − 1', sub: '= 43', kind: 'note', x: 120, y: 180, w: 150, appear: 1 },
    ...bits('b', 43, 180, { appear: 1 }),
    { id: 'lc', label: 'n & (n − 1)', sub: '= 40', kind: 'note', x: 120, y: 270, w: 150, appear: 2 },
    ...bits('c', 40, 270, { appear: 2 }),
    { id: 't0', label: '44', kind: 'cell', x: 290, y: 435, w: 80, appear: 2 },
    { id: 't1', label: '40', kind: 'cell', x: 430, y: 435, w: 80, appear: 2 },
    { id: 't2', label: '32', kind: 'cell', x: 570, y: 435, w: 80, appear: 3 },
    { id: 't3', label: '0', kind: 'cell', x: 710, y: 435, w: 80, appear: 3 },
    { id: 'count', label: 'count', sub: '0', kind: 'metric', icon: 'check', x: 875, y: 270, w: 130, appear: 2 },
  ],
  edges: [
    { id: 'e01', from: 't0', to: 't1', appear: 2 },
    { id: 'e12', from: 't1', to: 't2', appear: 3 },
    { id: 'e23', from: 't2', to: 't3', appear: 3 },
  ],
  steps: [
    { title: 'The question: how many bits are 1?',
      text: ['You get <code>n = 44</code>, which is <code>00101100</code> in binary. Return how many bits are 1: here, 3.',
        'The plain way checks every position with <code>n & 1</code> and shifts. That is always <b>32 turns</b>, even when only one bit is set.'],
      focus: [...row('a'), 'la'], states: { a2: 'good', a4: 'good', a5: 'good' },
      metrics: [{ label: 'Turns, bit by bit', value: '32', tone: 'warn' }, { label: '1 bits in 44', value: '3' }] },
    { title: 'Subtracting 1 flips the lowest 1',
      text: ['Look at <code>n − 1 = 43</code>. The <b>lowest 1 bit</b> of <code>n</code> became 0, and every 0 below it became 1. Bits above it did not move.',
        'So <code>n</code> and <code>n − 1</code> agree everywhere except that tail.'],
      focus: [...row('a'), ...row('b'), 'la', 'lb'],
      states: { a5: 'warn', a6: 'warn', a7: 'warn', b5: 'warn', b6: 'warn', b7: 'warn' } },
    { title: 'AND them: the lowest 1 is gone',
      text: ['<code>n & (n − 1)</code> keeps a bit only where both rows have a 1. The tail cancels out, so the result is <code>n</code> with its lowest 1 erased: <code>40</code>.',
        'One erased bit, one <b>count += 1</b>. Then repeat with the new <code>n</code>.'],
      focus: [...row('c'), 'lc', 'count', 't0', 't1', 'e01'],
      states: { c5: 'good', count: 'pulse' }, subs: { count: '1' },
      flows: [{ edge: 'e01', label: '& (n−1)', tone: 'info' }], code: ['drop', 'count'] },
    { title: 'Repeat until n is 0',
      text: ['<code>40 & 39 = 32</code> erases the next 1, and <code>32 & 31 = 0</code> erases the last one. The loop stops when <code>n</code> is 0.',
        'It ran <b>3 turns</b>, one per 1 bit, not 32.'],
      focus: ['t1', 't2', 't3', 'e12', 'e23', 'count'], states: { t3: 'good', count: 'good' }, subs: { count: '3' },
      flows: [{ edge: 'e12', tone: 'info' }, { edge: 'e23', tone: 'info', delay: 0.9 }],
      callout: { node: 't3', text: 'n == 0 → return 3', below: true }, code: ['loop', 'ret'] },
    { title: 'One turn per 1 bit',
      text: ['Time is O(k), where k is the number of 1 bits: at most 32, so O(1) for a fixed width. Memory is O(1).',
        'Remember the move: <code>n & (n − 1)</code> clears the lowest set bit. It also answers "is n a power of two?": only if the result is 0.'],
      states: { count: 'good' },
      metrics: [{ label: 'Time', value: 'O(k), k ≤ 32', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'info' }],
      code: ['init', 'loop', 'drop', 'count', 'ret'], takeaway: '<code>n & (n − 1)</code> erases the lowest 1 bit: loop it to count, test it once for powers of two.' },
  ],
  code: {
    py: `
class Solution:
    def hammingWeight(self, n: int) -> int:
        count = 0            #@init
        while n:             #@loop
            n &= n - 1       #@drop
            count += 1       #@count
        return count         #@ret
`,
    ts: `
function hammingWeight(n: number): number {
  let count = 0;            //@init
  while (n !== 0) {         //@loop
    n &= n - 1;             //@drop
    count++;                //@count
  }
  return count;             //@ret
}
`,
    js: `
var hammingWeight = function (n) {
  let count = 0;            //@init
  while (n !== 0) {         //@loop
    n &= n - 1;             //@drop
    count++;                //@count
  }
  return count;             //@ret
};
`,
    java: `
class Solution {
    public int hammingWeight(int n) {
        int count = 0;          //@init
        while (n != 0) {        //@loop
            n &= n - 1;         //@drop
            count++;            //@count
        }
        return count;           //@ret
    }
}
`,
  },
  quiz: [
    { q: 'n = 12 (binary 1100). What is n & (n − 1)?',
      options: ['11 (1011)', '8 (1000)', '4 (0100)', '0'],
      answer: 1, why: '12 − 1 = 11 = 1011. ANDing 1100 with 1011 keeps only the top bit: 1000 = 8. The lowest 1 (worth 4) was erased.' },
    { q: 'How many loop turns does the n & (n − 1) loop take for n = 64?',
      options: ['64', '7', '32', '1'],
      answer: 3, why: '64 is a single 1 bit (1000000). One turn erases it and n becomes 0: the loop runs once per 1 bit.' },
  ],
  readMore: [{ title: 'Number of 1 Bits', url: 'https://leetcode.com/problems/number-of-1-bits/' }],
});

const BIN = ['0', '1', '10', '11', '100', '101', '110', '111'], DP = [0, 1, 1, 2, 1, 2, 2, 3];
const dpAppear = i => (i < 2 ? 1 : i < 4 ? 2 : 3);
window.LESSONS.push({
  id: 'counting-bits',
  step: 10,
  title: 'Counting Bits: reuse the answer for i >> 1',
  summary: 'Count the 1 bits of every number from 0 to n. Each answer is a smaller answer you already have, plus one bit.',
  height: 500,
  groups: [{ id: 'gdp', label: 'dp', x: 230, y: 245, w: 560, h: 155, appear: 1 }],
  nodes: [
    { id: 'li', label: 'i', sub: 'in binary', kind: 'note', x: 120, y: 120, w: 150 },
    ...BIN.map((b, i) => ({ id: 'b' + i, label: b, tag: String(i), kind: 'cell', x: BX + i * BS, y: 120, w: 56 })),
    { id: 'ld', label: 'dp[i]', sub: '1 bits in i', kind: 'note', x: 120, y: 305, w: 150, appear: 1 },
    ...DP.map((d, i) => ({ id: 'd' + i, label: String(d), kind: 'cell', x: BX + i * BS, y: 305, w: 56, appear: dpAppear(i) })),
    { id: 'rule', label: 'dp[i] = dp[i >> 1] + (i & 1)', sub: 'drop the last bit, add it back', kind: 'note', x: 510, y: 450, w: 300, appear: 2 },
  ],
  edges: [
    { id: 'e12', from: 'd1', to: 'd2', label: '+0', bend: 60, appear: 2, hide: 3 },
    { id: 'e13', from: 'd1', to: 'd3', label: '+1', bend: 80, appear: 2, hide: 3 },
    { id: 'e36', from: 'd3', to: 'd6', label: '+0', bend: 90, appear: 3 },
    { id: 'e37', from: 'd3', to: 'd7', label: '+1', bend: 110, appear: 3 },
  ],
  steps: [
    { title: 'The question: bit counts for 0..n',
      text: ['You get <code>n = 7</code>. Return a list whose entry <code>i</code> is the number of 1 bits in <code>i</code>, for every <code>i</code> from 0 to 7: <code>[0, 1, 1, 2, 1, 2, 2, 3]</code>.',
        'Counting each number from scratch costs up to <b>32 checks per number</b>. Can each answer come from an earlier one?'],
      focus: [...row('b'), 'li'],
      metrics: [{ label: 'From scratch', value: 'O(n log n)', tone: 'warn' }, { label: 'Goal', value: 'O(n)', tone: 'good' }] },
    { title: 'Start with dp[0] = 0',
      text: ['Make a <b>dp</b> list of size <code>n + 1</code>. <code>0</code> has no 1 bits, so <code>dp[0] = 0</code>.',
        '<code>1</code> is just one 1 bit: <code>dp[1] = 1</code>.'],
      focus: ['ld', 'd0', 'd1', 'b0', 'b1'], states: { d0: 'good', d1: 'good' }, code: ['init', 'loop', 'rec'] },
    { title: 'Shift right: a smaller number you already solved',
      text: ['<code>i >> 1</code> drops the last bit: <code>3 = 11</code> becomes <code>1</code>. The bits that are left are already counted in <code>dp[1]</code>.',
        'Add back the dropped bit, <b>i & 1</b>: <code>dp[2] = dp[1] + 0 = 1</code>, <code>dp[3] = dp[1] + 1 = 2</code>.'],
      focus: ['d1', 'd2', 'd3', 'b2', 'b3', 'e12', 'e13', 'rule'], states: { d1: 'pulse', d2: 'good', d3: 'good' },
      flows: [{ edge: 'e12', tone: 'info' }, { edge: 'e13', tone: 'info', delay: 0.8 }], code: 'rec' },
    { title: 'Every entry looks back to its half',
      text: ['The same rule fills the rest, left to right. <code>6 = 110</code>: drop the last 0, look up <code>dp[3] = 2</code>, add 0. <code>7 = 111</code>: <code>dp[3] + 1 = 3</code>.',
        'The half <code>i >> 1</code> is always smaller than <code>i</code>, so its answer is <b>already filled</b>.'],
      focus: ['d3', 'd6', 'd7', 'b6', 'b7', 'e36', 'e37', 'rule'], states: { d3: 'pulse', d6: 'good', d7: 'good' },
      flows: [{ edge: 'e36', tone: 'info' }, { edge: 'e37', tone: 'info', delay: 0.8 }],
      callout: { node: 'd7', text: 'dp[7] = dp[3] + 1 = 3', below: false }, code: ['loop', 'rec'] },
    { title: 'One O(1) step per number',
      text: ['Each entry is one shift, one AND and one lookup, so the whole list takes O(n) time. The output list is the only memory.',
        'This is <b>dynamic programming on bits</b>: the answer for <code>i</code> is built from the answer for a smaller number.'],
      states: Object.fromEntries(row('d').map(k => [k, 'good'])),
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1) besides output', tone: 'info' }],
      code: ['init', 'loop', 'rec', 'ret'], takeaway: '<code>dp[i] = dp[i >> 1] + (i & 1)</code>: a number has its half\'s 1 bits, plus its last bit.' },
  ],
  code: {
    py: `
class Solution:
    def countBits(self, n: int) -> List[int]:
        dp = [0] * (n + 1)                   #@init
        for i in range(1, n + 1):            #@loop
            dp[i] = dp[i >> 1] + (i & 1)     #@rec
        return dp                            #@ret
`,
    ts: `
function countBits(n: number): number[] {
  const dp: number[] = new Array(n + 1).fill(0);  //@init
  for (let i = 1; i <= n; i++) {                  //@loop
    dp[i] = dp[i >> 1] + (i & 1);                 //@rec
  }
  return dp;                                      //@ret
}
`,
    js: `
var countBits = function (n) {
  const dp = new Array(n + 1).fill(0);   //@init
  for (let i = 1; i <= n; i++) {         //@loop
    dp[i] = dp[i >> 1] + (i & 1);        //@rec
  }
  return dp;                             //@ret
};
`,
    java: `
class Solution {
    public int[] countBits(int n) {
        int[] dp = new int[n + 1];             //@init
        for (int i = 1; i <= n; i++) {         //@loop
            dp[i] = dp[i >> 1] + (i & 1);      //@rec
        }
        return dp;                             //@ret
    }
}
`,
  },
  quiz: [
    { q: 'dp[5] = 2. What is dp[10]? (10 is 1010 in binary.)',
      options: ['3', '2', '1', '4'],
      answer: 1, why: '10 >> 1 = 5, and the dropped bit (10 & 1) is 0. So dp[10] = dp[5] + 0 = 2: doubling a number never adds a 1 bit.' },
    { q: 'Why can the loop fill dp left to right?',
      options: ['Because dp[i] only depends on dp[i − 1]', 'Because bit counts never decrease', 'Because i >> 1 is always smaller than i, so that entry is already filled', 'Because n is at most 32'],
      answer: 2, why: 'For i ≥ 1, i >> 1 < i. A recurrence that only reads smaller indices can be filled in increasing order.' },
  ],
  readMore: [{ title: 'Counting Bits', url: 'https://leetcode.com/problems/counting-bits/' }],
});

})();
