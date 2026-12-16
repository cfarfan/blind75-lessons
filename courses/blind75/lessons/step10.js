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
        'Remember the move: <code>n & (n − 1)</code> clears the lowest set bit. It also answers "is n a <b>power of two</b>?": only if the result is 0.'],
      states: { count: 'good' },
      metrics: [{ label: 'Time', value: 'O(k), k ≤ 32', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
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
    cpp: `
class Solution {
public:
    int hammingWeight(int n) {
        int count = 0;          //@init
        while (n != 0) {        //@loop
            n &= n - 1;         //@drop
            count++;            //@count
        }
        return count;           //@ret
    }
};
`,
    go: `
func hammingWeight(n int) int {
    count := 0          //@init
    for n != 0 {        //@loop
        n &= n - 1      //@drop
        count++         //@count
    }
    return count        //@ret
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
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1) besides output', tone: 'good' }],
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
    cpp: `
class Solution {
public:
    vector<int> countBits(int n) {
        vector<int> dp(n + 1, 0);              //@init
        for (int i = 1; i <= n; i++) {         //@loop
            dp[i] = dp[i >> 1] + (i & 1);      //@rec
        }
        return dp;                             //@ret
    }
};
`,
    go: `
func countBits(n int) []int {
    dp := make([]int, n+1)          //@init
    for i := 1; i <= n; i++ {       //@loop
        dp[i] = dp[i>>1] + (i & 1)  //@rec
    }
    return dp                       //@ret
}
`,
  },
  quiz: [
    { q: 'dp[5] = 2. What is dp[10]? (10 is 1010 in binary.)',
      options: ['3', '2', '1', '4'],
      answer: 1, why: '10 >> 1 = 5, and the dropped bit (10 & 1) is 0. So dp[10] = dp[5] + 0 = 2: doubling a number never adds a 1 bit.' },
    { q: 'Why can the loop fill dp left to right?',
      options: ['Because dp[i] only depends on dp[i − 1]', 'Because bit counts never decrease', 'Because i >> 1 is always smaller than i, so that entry is already filled', 'Because n is at most 32'],
      answer: 2, why: 'For i ≥ 1, i >> 1 < i. A recurrence that only reads smaller indexes can be filled in increasing order.' },
  ],
  readMore: [{ title: 'Counting Bits', url: 'https://leetcode.com/problems/counting-bits/' }],
});

const MN = [3, 0, 5, 1, 4];
window.LESSONS.push({
  id: 'missing-number',
  step: 10,
  title: 'Missing Number: XOR makes every pair cancel',
  summary: 'One number from 0 to n is missing. XOR all indexes and all values together: every pair cancels and only the missing one is left.',
  height: 480,
  groups: [
    { id: 'gi', label: 'every number 0..n', x: 190, y: 60, w: 480, h: 100 },
    { id: 'gn', label: 'nums', x: 230, y: 250, w: 400, h: 100 },
  ],
  nodes: [
    ...[0, 1, 2, 3, 4, 5].map(k => ({ id: 'i' + k, label: String(k), kind: 'cell', x: 230 + k * 80, y: 115, w: 56 })),
    ...MN.map((v, j) => ({ id: 'n' + j, label: String(v), tag: String(j), kind: 'cell', x: 270 + j * 80, y: 305, w: 56 })),
    { id: 'res', label: 'res', sub: '= 5 (n)', kind: 'metric', icon: 'check', x: 840, y: 400, w: 150, appear: 1 },
    { id: 'rules', label: 'XOR rules', sub: 'x ^ x = 0 · x ^ 0 = x · any order', kind: 'note', x: 840, y: 190, w: 200, appear: 1 },
  ],
  edges: [
    ...MN.map((v, j) => ({ id: 'p' + v, from: 'i' + v, to: 'n' + j, oneway: false, dashed: true, appear: 2 })),
    { id: 'left', from: 'i2', to: 'res', appear: 3 },
  ],
  steps: [
    { title: 'The question: which number is missing?',
      text: ['<code>nums = [3, 0, 5, 1, 4]</code> holds 5 distinct numbers from the range 0..5. Exactly one is missing; return it (here, <code>2</code>).',
        'Sorting finds the gap in O(n log n). A <b>hash set</b> of the values finds it in O(n) but uses O(n) memory. You can do it with one variable.'],
      focus: [...MN.map((_, j) => 'n' + j), ...[0, 1, 2, 3, 4, 5].map(k => 'i' + k)],
      metrics: [{ label: 'Sort', value: 'O(n log n)', tone: 'warn' }, { label: 'Hash set memory', value: 'O(n)', tone: 'warn' }] },
    { title: 'Two facts about XOR',
      text: ['<b>XOR</b> (<code>^</code>) sets a bit where the two inputs differ. So <code>x ^ x = 0</code>, <code>x ^ 0 = x</code>, and the order of the XORs does not matter.',
        'Start <code>res</code> at <code>n = 5</code>: the one index the loop below never visits.'],
      focus: ['rules', 'res', 'i5'], states: { res: 'pulse' }, code: 'init' },
    { title: 'XOR each index with its value',
      text: ['Walk the array and do <code>res ^= i ^ nums[i]</code>. Together with the starting <code>5</code>, that XORs every number 0..5 once and every value of <code>nums</code> once.',
        'Each number that appears in both rows shows up <b>twice</b>, so it cancels to 0.'],
      focus: [...MN.map(v => 'p' + v), ...MN.map((_, j) => 'n' + j), ...MN.map(v => 'i' + v), 'rules'],
      states: Object.fromEntries([...MN.map(v => ['i' + v, 'good']), ...MN.map((_, j) => ['n' + j, 'good'])]),
      callout: { node: 'n2', text: '5 ^ 5 = 0', below: true }, code: ['loop', 'xor'] },
    { title: 'Only the missing number is left',
      text: ['<code>2</code> appears in the range but not in <code>nums</code>, so it is XORed only once. Nothing cancels it: <b>res = 2</b>.',
        'You never needed to know where the gap was; the canceling found it.'],
      focus: ['i2', 'left', 'res'], states: { i2: 'warn', res: 'good' }, subs: { res: '= 2' },
      flows: [{ edge: 'left', label: '2', tone: 'good' }], code: 'ret' },
    { title: 'One pass, one variable',
      text: ['Time is O(n): one XOR per element. Memory is O(1). The sum formula <code>n(n+1)/2 − sum(nums)</code> also works; XOR never overflows.',
        'The pattern: when everything comes in pairs except one, <b>XOR it all</b> and the odd one out remains.'],
      states: { res: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['init', 'loop', 'xor', 'ret'], takeaway: 'Everything paired but one? XOR it all: pairs cancel, the loner stays.' },
  ],
  code: {
    py: `
class Solution:
    def missingNumber(self, nums: List[int]) -> int:
        res = len(nums)                  #@init
        for i, x in enumerate(nums):     #@loop
            res ^= i ^ x                 #@xor
        return res                       #@ret
`,
    ts: `
function missingNumber(nums: number[]): number {
  let res = nums.length;                    //@init
  for (let i = 0; i < nums.length; i++) {   //@loop
    res ^= i ^ nums[i];                     //@xor
  }
  return res;                               //@ret
}
`,
    js: `
var missingNumber = function (nums) {
  let res = nums.length;                    //@init
  for (let i = 0; i < nums.length; i++) {   //@loop
    res ^= i ^ nums[i];                     //@xor
  }
  return res;                               //@ret
};
`,
    java: `
class Solution {
    public int missingNumber(int[] nums) {
        int res = nums.length;                    //@init
        for (int i = 0; i < nums.length; i++) {   //@loop
            res ^= i ^ nums[i];                   //@xor
        }
        return res;                               //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int missingNumber(vector<int>& nums) {
        int res = nums.size();                    //@init
        for (int i = 0; i < nums.size(); i++) {   //@loop
            res ^= i ^ nums[i];                   //@xor
        }
        return res;                               //@ret
    }
};
`,
    go: `
func missingNumber(nums []int) int {
    res := len(nums)              //@init
    for i, x := range nums {      //@loop
        res ^= i ^ x              //@xor
    }
    return res                    //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [1, 0, 3] (range 0..3). What does 3 ^ (0 ^ 1) ^ (1 ^ 0) ^ (2 ^ 3) give?',
      options: ['3', '0', '1', '2'],
      answer: 3, why: 'Each of 0, 1 and 3 appears twice and cancels. 2 appears once (as an index only), so the result is 2.' },
    { q: 'Every value in a list appears exactly twice, except one that appears once. What finds it in O(1) memory?',
      options: ['XOR all the values together', 'Sum all the values', 'Sort, then binary search', 'AND all the values together'],
      answer: 0, why: 'Pairs cancel under XOR (x ^ x = 0), so only the single value survives. A sum or AND does not cancel pairs.' },
  ],
  readMore: [{ title: 'Missing Number', url: 'https://leetcode.com/problems/missing-number/' }],
});

const rAppear = i => (i === 0 ? 1 : i < 3 ? 2 : 3);
window.LESSONS.push({
  id: 'reverse-bits',
  step: 10,
  title: 'Reverse Bits: pop from n\'s end, push onto res\'s end',
  summary: 'Mirror the bits of a 32-bit number. Take n\'s last bit, append it to res, shift, and repeat 32 times.',
  height: 470,
  nodes: [
    { id: 'ln', label: 'n', sub: '= 45', kind: 'note', x: 120, y: 110, w: 150 },
    ...bits('a', 45, 110),
    { id: 'lr', label: 'res', sub: '= 0', kind: 'note', x: 120, y: 340, w: 150, appear: 1 },
    ...bits('r', 180, 340).map((c, i) => ({ ...c, appear: rAppear(i) })),
    { id: 'rule', label: 'each turn', sub: 'res = (res << 1) | (n & 1); n >>= 1', kind: 'note', x: 500, y: 430, w: 380, appear: 1 },
  ],
  edges: [
    { id: 'm0', from: 'a7', to: 'r0', appear: 1, hide: 2 },
    { id: 'm1', from: 'a6', to: 'r1', appear: 2, hide: 3 },
    { id: 'm2', from: 'a5', to: 'r2', appear: 2, hide: 3 },
    ...[3, 4, 5, 6, 7].map(i => ({ id: 'm' + i, from: 'a' + (7 - i), to: 'r' + i, appear: 3, hide: 4 })),
  ],
  steps: [
    { title: 'The question: mirror the bits',
      text: ['Reverse the bits of a 32-bit unsigned number: bit 0 swaps with bit 31, bit 1 with bit 30, and so on. To keep it readable we draw only 8 bits: <code>45 = 00101101</code> must become <code>10110100</code>.',
        'You could build a string and reverse it, but <b>shifts</b> do it with no extra memory.'],
      focus: [...row('a'), 'ln'],
      metrics: [{ label: 'Bits', value: '32 (8 drawn)' }, { label: 'Loop turns', value: '32', tone: 'info' }] },
    { title: 'Take n\'s last bit, append it to res',
      text: ['<code>n & 1</code> reads the last bit of <code>n</code>: here 1. <code>res << 1</code> makes room at the end of <code>res</code>, and <code>|</code> drops the bit in.',
        'That first bit will be pushed left on every later turn, so it ends up at the <b>front</b>.'],
      focus: ['a7', 'r0', 'm0', 'lr', 'rule'], states: { a7: 'pulse', r0: 'good' }, subs: { lr: '= 1' },
      flows: [{ edge: 'm0', label: 'n & 1', tone: 'info' }], code: ['init', 'loop', 'take'] },
    { title: 'Shift n right, repeat',
      text: ['<code>n >>= 1</code> drops the bit you just used, so the next one is now last. Two more turns read 0, then 1: <code>res</code> grows to <code>101</code>.',
        'Bits leave <code>n</code> from the right and enter <code>res</code> from the right: a <b>stack</b> of bits, so the order flips.'],
      focus: ['a6', 'a5', 'r1', 'r2', 'm1', 'm2', 'lr', 'rule'], states: { a6: 'pulse', a5: 'pulse', r1: 'good', r2: 'good' }, subs: { lr: '= 101' },
      flows: [{ edge: 'm1', tone: 'info' }, { edge: 'm2', tone: 'info', delay: 0.8 }], code: ['shift', 'take'] },
    { title: 'After all turns, the mirror is done',
      text: ['Five more turns read <code>1, 0, 1, 0, 0</code>: the rest of <code>n</code>, right to left. Now <code>res = 10110100 = 180</code>, the mirror of <code>00101101</code>.',
        'With all 32 bits, the loop must run exactly <b>32 times</b>, even when <code>n</code> becomes 0 early: the shifts move the bits into place.'],
      focus: [...row('r'), ...[3, 4, 5, 6, 7].map(i => 'm' + i), 'lr'], states: Object.fromEntries(row('r').map(k => [k, 'good'])), subs: { lr: '= 180' },
      flows: [3, 4, 5, 6, 7].map((i, k) => ({ edge: 'm' + i, tone: 'info', delay: k * 0.3 })), code: ['loop', 'ret'] },
    { title: '32 turns, no extra memory',
      text: ['Time is O(32) = O(1) and memory is O(1). In Java and JavaScript use the unsigned shift <code>>>></code> so the sign bit does not copy itself in.',
        'Pattern: <b>read with n & 1, write with res << 1 | bit</b>. It reverses digits the same way: <code>res * 10 + n % 10</code>.'],
      states: Object.fromEntries(row('r').map(k => [k, 'good'])),
      metrics: [{ label: 'Time', value: 'O(1) (32 turns)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['init', 'loop', 'take', 'shift', 'ret'], takeaway: 'Pop the low bit of n, push it onto the low end of res: the order reverses itself.' },
  ],
  code: {
    py: `
class Solution:
    def reverseBits(self, n: int) -> int:
        res = 0                            #@init
        for _ in range(32):                #@loop
            res = (res << 1) | (n & 1)     #@take
            n >>= 1                        #@shift
        return res                         #@ret
`,
    ts: `
function reverseBits(n: number): number {
  let res = 0;                        //@init
  for (let i = 0; i < 32; i++) {      //@loop
    res = (res << 1) | (n & 1);       //@take
    n >>>= 1;                         //@shift
  }
  return res >>> 0;                   //@ret
}
`,
    js: `
var reverseBits = function (n) {
  let res = 0;                        //@init
  for (let i = 0; i < 32; i++) {      //@loop
    res = (res << 1) | (n & 1);       //@take
    n >>>= 1;                         //@shift
  }
  return res >>> 0;                   //@ret
};
`,
    java: `
public class Solution {
    public int reverseBits(int n) {
        int res = 0;                        //@init
        for (int i = 0; i < 32; i++) {      //@loop
            res = (res << 1) | (n & 1);     //@take
            n >>>= 1;                       //@shift
        }
        return res;                         //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    uint32_t reverseBits(uint32_t n) {
        uint32_t res = 0;                   //@init
        for (int i = 0; i < 32; i++) {      //@loop
            res = (res << 1) | (n & 1);     //@take
            n >>= 1;                        //@shift
        }
        return res;                         //@ret
    }
};
`,
    go: `
func reverseBits(n uint32) uint32 {
    var res uint32 = 0              //@init
    for i := 0; i < 32; i++ {       //@loop
        res = (res << 1) | (n & 1)  //@take
        n >>= 1                     //@shift
    }
    return res                      //@ret
}
`,
  },
  quiz: [
    { q: 'Reverse the 4-bit number 0011 with the same loop (4 turns). What is res?',
      options: ['0011', '1001', '1100', '0110'],
      answer: 2, why: 'The turns read 1, 1, 0, 0 from the right of n and append each to res: 1, 11, 110, 1100. The low bits of n become the high bits of res.' },
    { q: 'n becomes 0 after 6 turns. Why not stop the loop there?',
      options: ['The remaining turns still shift res left, moving its bits to their mirrored positions', 'It would be fine to stop; the answer is the same', 'n can become non-zero again', 'Python needs 32 turns to avoid overflow'],
      answer: 0, why: 'Each turn also shifts res left. Stop early and res\'s bits sit too far right, as if the number had only 6 bits instead of 32.' },
  ],
  readMore: [{ title: 'Reverse Bits', url: 'https://leetcode.com/problems/reverse-bits/' }],
});

window.LESSONS.push({
  id: 'sum-of-two-integers',
  step: 10,
  title: 'Sum of Two Integers: XOR adds, AND finds the carry',
  summary: 'Add two integers without + or −. XOR adds each column, AND shifted left is the carry; repeat until no carry is left.',
  height: 540,
  nodes: [
    { id: 'la', label: 'a', sub: '= 5', kind: 'note', x: 120, y: 85, w: 150 },
    ...bits('a', 5, 85),
    { id: 'lb', label: 'b', sub: '= 3', kind: 'note', x: 120, y: 175, w: 150 },
    ...bits('b', 3, 175),
    { id: 'lx', label: 'a ^ b', sub: '= 6', kind: 'note', x: 120, y: 275, w: 150, appear: 1 },
    ...bits('x', 6, 275, { appear: 1 }),
    { id: 'lc', label: '(a & b) << 1', sub: '= 2', kind: 'note', x: 120, y: 365, w: 150, appear: 2 },
    ...bits('c', 2, 365, { appear: 2 }),
    { id: 'sum', label: 'sum', sub: '8', kind: 'metric', icon: 'check', x: 875, y: 275, w: 130, appear: 3 },
    { id: 'trace', label: 'a + b, round by round', sub: '5+3 → 6+2 → 4+4 → 0+8 → 8+0', kind: 'note', x: 500, y: 470, w: 380, appear: 3, hide: 4 },
    { id: 'mask', label: 'Python: mask = 0xFFFFFFFF', sub: 'keep 32 bits; above 0x7FFFFFFF means negative', kind: 'note', x: 500, y: 470, w: 380, appear: 4 },
  ],
  edges: [],
  steps: [
    { title: 'The question: add without + or −',
      text: ['Return <code>a + b</code> without using <code>+</code> or <code>−</code>. Take <code>a = 5</code> (<code>0101</code>) and <code>b = 3</code> (<code>0011</code>); the answer is <code>8</code>.',
        'You only have <b>bit operators</b>: <code>^</code>, <code>&</code>, <code>|</code>, <code>&lt;&lt;</code>. Think of how you add on paper: column sums and carries.'],
      focus: [...row('a'), ...row('b'), 'la', 'lb'],
      metrics: [{ label: 'Allowed', value: '^  &  <<', tone: 'info' }, { label: 'a + b', value: '8' }] },
    { title: 'XOR is addition without carries',
      text: ['In one column, <code>0+0=0</code>, <code>0+1=1</code>, <code>1+1=0</code> carry 1. Ignoring the carry, that is exactly <b>XOR</b>.',
        '<code>5 ^ 3 = 0110 = 6</code>. The last column had 1 and 1, so it became 0 and lost a carry.'],
      focus: [...row('a'), ...row('b'), ...row('x'), 'lx'], states: { a7: 'warn', b7: 'warn', x7: 'warn', x5: 'good', x6: 'good' },
      code: 'xor' },
    { title: 'AND finds the carries, << moves them left',
      text: ['A carry appears where both bits are 1: <code>a & b = 0001</code>. It belongs one column to the left, so shift: <code>(a & b) &lt;&lt; 1 = 0010 = 2</code>.',
        'Now <code>5 + 3 = 6 + 2</code>: the same sum, split into <b>partial sum + carry</b>.'],
      focus: [...row('a'), ...row('b'), ...row('c'), 'lc'], states: { a7: 'warn', b7: 'warn', c6: 'warn' },
      callout: { node: 'c6', text: 'carry moved one column left', below: true }, code: 'carry' },
    { title: 'Repeat until the carry is 0',
      text: ['Set <code>a = 6</code>, <code>b = 2</code> and do it again. The carry ripples left: <code>4 + 4</code>, then <code>0 + 8</code>, then <code>8 + 0</code>.',
        'When <code>b</code> is 0 there is nothing left to add, so <b>a is the sum</b>: 8. Each round pushes the carry at least one column left, so it ends within 32 rounds.'],
      focus: ['trace', 'sum', ...row('x'), ...row('c')], states: { sum: 'good' },
      metrics: [{ label: 'Rounds for 5 + 3', value: '4' }], code: ['loop', 'xor', 'carry', 'next', 'ret'] },
    { title: 'Python needs a 32-bit mask',
      text: ['Java and JavaScript ints are 32 bits, so a carry past bit 31 just falls off. Python ints never overflow: with a negative number the carry runs left forever.',
        'So mask every step with <code>0xFFFFFFFF</code>. At the end, a result above <code>0x7FFFFFFF</code> has its sign bit set: <code>~(a ^ mask)</code> turns it back into a <b>negative Python int</b>.'],
      focus: ['mask'], states: { mask: 'pulse' }, code: 'mask' },
    { title: 'At most 32 rounds',
      text: ['Each round is a few bit operations and the carry moves left every time, so time is O(32) = O(1). Memory is O(1).',
        'The pattern: <b>sum = XOR, carry = AND shifted left</b>. It is how an adder circuit works in hardware.'],
      states: { sum: 'good' },
      metrics: [{ label: 'Time', value: 'O(1) (≤ 32 rounds)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['loop', 'xor', 'carry', 'next', 'ret'], takeaway: 'a + b = (a ^ b) + ((a & b) << 1): repeat until the carry is 0.' },
  ],
  code: {
    py: `
class Solution:
    def getSum(self, a: int, b: int) -> int:
        mask = 0xFFFFFFFF                           #@mask
        a, b = a & mask, b & mask                   #@mask
        while b:                                    #@loop
            carry = ((a & b) << 1) & mask           #@carry,mask
            a = (a ^ b) & mask                      #@xor,mask
            b = carry                               #@next
        return a if a <= 0x7FFFFFFF else ~(a ^ mask)  #@ret,mask
`,
    ts: `
function getSum(a: number, b: number): number {
  while (b !== 0) {                 //@loop
    const carry = (a & b) << 1;     //@carry,mask
    a = a ^ b;                      //@xor
    b = carry;                      //@next
  }
  return a;                         //@ret
}
`,
    js: `
var getSum = function (a, b) {
  while (b !== 0) {                 //@loop
    const carry = (a & b) << 1;     //@carry,mask
    a = a ^ b;                      //@xor
    b = carry;                      //@next
  }
  return a;                         //@ret
};
`,
    java: `
class Solution {
    public int getSum(int a, int b) {
        while (b != 0) {                //@loop
            int carry = (a & b) << 1;   //@carry,mask
            a = a ^ b;                  //@xor
            b = carry;                  //@next
        }
        return a;                       //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int getSum(int a, int b) {
        while (b != 0) {                                //@loop
            int carry = (unsigned int)(a & b) << 1;     //@carry,mask
            a = a ^ b;                                  //@xor
            b = carry;                                  //@next
        }
        return a;                                       //@ret
    }
};
`,
    go: `
func getSum(a int, b int) int {
    for b != 0 {                //@loop
        carry := (a & b) << 1   //@carry,mask
        a = a ^ b               //@xor
        b = carry               //@next
    }
    return a                    //@ret
}
`,
  },
  quiz: [
    { q: 'a = 6 (0110), b = 3 (0011). What are a ^ b and (a & b) << 1 after one round?',
      options: ['9 and 0', '5 and 4', '7 and 2', '3 and 6'],
      answer: 1, why: 'a ^ b = 0101 = 5 (columns without carry). a & b = 0010, shifted left = 0100 = 4. And 5 + 4 = 9 = 6 + 3, as it should.' },
    { q: 'Why does the Python version mask with 0xFFFFFFFF but the Java version does not?',
      options: ['Python has no & operator for negatives', 'Java ints are 32 bits, so carries past bit 31 drop off; Python ints grow forever', 'Java has a built-in carry flag', 'Python shifts the other way'],
      answer: 1, why: 'Without a fixed width, adding a negative number makes the carry move left forever. The mask imitates a 32-bit int.' },
  ],
  readMore: [{ title: 'Sum of Two Integers', url: 'https://leetcode.com/problems/sum-of-two-integers/' }],
});

})();
