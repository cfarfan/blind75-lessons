// Step 11: Dynamic Programming I
window.LESSONS.push({
  id: 'climbing-stairs',
  step: 11,
  title: 'Climbing Stairs: each stair adds up the two below it',
  summary: 'How many ways up n stairs taking 1 or 2 at a time? Each stair is reached from one or two below, so the counts add up in O(n).',
  height: 420,
  groups: [{ id: 'g-dp', label: 'dp[i]: ways to reach stair i', x: 190, y: 40, w: 620, h: 120, appear: 1 }],
  nodes: [
    { id: 'v0', label: '1', tag: '0', kind: 'cell', x: 250, y: 110, w: 60, appear: 1 },
    { id: 'v1', label: '1', tag: '1', kind: 'cell', x: 350, y: 110, w: 60, appear: 1 },
    { id: 'p2', label: '?', tag: '2', kind: 'cell', x: 450, y: 110, w: 60, appear: 1, hide: 2 },
    { id: 'p3', label: '?', tag: '3', kind: 'cell', x: 550, y: 110, w: 60, appear: 1, hide: 2 },
    { id: 'p4', label: '?', tag: '4', kind: 'cell', x: 650, y: 110, w: 60, appear: 1, hide: 3 },
    { id: 'p5', label: '?', tag: '5', kind: 'cell', x: 750, y: 110, w: 60, appear: 1, hide: 3 },
    { id: 'v2', label: '2', tag: '2', kind: 'cell', x: 450, y: 110, w: 60, appear: 2 },
    { id: 'v3', label: '3', tag: '3', kind: 'cell', x: 550, y: 110, w: 60, appear: 2 },
    { id: 'v4', label: '5', tag: '4', kind: 'cell', x: 650, y: 110, w: 60, appear: 3 },
    { id: 'v5', label: '8', tag: '5', kind: 'cell', x: 750, y: 110, w: 60, appear: 3 },
    { id: 'naive', label: 'Plain recursion', sub: 'ways(5) calls ways(4) and ways(3), which call ways(3), ways(2), ways(2)…', kind: 'note', x: 480, y: 330, w: 280, hide: 1 },
    { id: 'vars', label: 'a, b', sub: 'a = 1, b = 1', kind: 'data', icon: 'box', x: 250, y: 330, w: 190, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'ways(5) = 8', kind: 'metric', icon: 'check', x: 750, y: 330, w: 180, appear: 5 },
  ],
  edges: [
    { id: 'e2', from: 'v2', to: 'v3', bend: 60, appear: 2, hide: 3 },
    { id: 'e1', from: 'v1', to: 'v3', bend: 120, appear: 2, hide: 3 },
    { id: 'e4', from: 'v4', to: 'v5', bend: 60, appear: 3, hide: 4 },
    { id: 'e3', from: 'v3', to: 'v5', bend: 120, appear: 3, hide: 4 },
    { id: 'out', from: 'v5', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: how many ways up 5 stairs?',
      text: ['You climb <code>n = 5</code> stairs, one or two at a time. How many different sequences of moves get you to the top?',
        'Plain recursion asks the same questions again and again: <code>ways(3)</code> is solved twice, <code>ways(2)</code> three times. The calls grow <b>exponentially</b>.'],
      focus: ['naive'],
      metrics: [{ label: 'Calls, n = 5', value: '15' }, { label: 'Calls, n = 40', value: '≈ 3 × 10⁸', tone: 'bad' }] },
    { title: 'Look at the last move',
      text: ['You reach stair <code>i</code> either from <code>i − 1</code> (one step) or from <code>i − 2</code> (two steps). So <b>dp[i] = dp[i − 1] + dp[i − 2]</b>.',
        'Start with <code>dp[0] = 1</code> (stand still) and <code>dp[1] = 1</code>. Two variables <code>a, b</code> hold the last two cells.'],
      focus: ['g-dp', 'v0', 'v1', 'p2', 'p3', 'p4', 'p5', 'vars'], states: { v0: 'good', v1: 'good' }, code: 'init' },
    { title: 'Fill stairs 2 and 3',
      text: ['<code>dp[2] = 1 + 1 = 2</code>. <code>dp[3] = dp[2] + dp[1] = 2 + 1 = 3</code>.',
        'Each cell reads only the two cells to its left, already final. Every <b>subproblem</b> is solved once.'],
      focus: ['v1', 'v2', 'v3', 'e1', 'e2', 'vars'], states: { v3: 'pulse' },
      flows: [{ edge: 'e2', label: '2', tone: 'info' }, { edge: 'e1', label: '1', tone: 'info' }],
      subs: { vars: 'a = 2, b = 3' }, callout: { node: 'v3', text: '2 + 1 = 3', below: false }, code: ['loop', 'step'] },
    { title: 'Stairs 4 and 5',
      text: ['<code>dp[4] = 3 + 2 = 5</code>. <code>dp[5] = 5 + 3 = 8</code>.',
        'The numbers are the <b>Fibonacci</b> sequence: 1, 1, 2, 3, 5, 8.'],
      focus: ['v3', 'v4', 'v5', 'e3', 'e4', 'vars'], states: { v5: 'good' },
      flows: [{ edge: 'e4', label: '5', tone: 'info' }, { edge: 'e3', label: '3', tone: 'info' }],
      subs: { vars: 'a = 5, b = 8' }, callout: { node: 'v5', text: '5 + 3 = 8', below: false }, code: ['loop', 'step'] },
    { title: 'Only the last two cells matter',
      text: ['Once <code>dp[4]</code> exists, <code>dp[0..2]</code> are never read again. So the code keeps no table: <code>a, b = b, a + b</code> slides the <b>window of two</b> one stair forward.',
        'Same answer, O(1) memory.'],
      focus: ['v4', 'v5', 'vars'], states: { vars: 'pulse' },
      callout: { node: 'vars', text: 'a = dp[4], b = dp[5]', below: false }, code: 'step' },
    { title: 'Read the top stair',
      text: ['Return <code>b = 8</code>. Time is O(n): one addition per stair. Space is O(1) with two variables.',
        'This is the shape of most 1-D DP: write the <b>recurrence</b> from the last choice, fill left to right, keep only what the next cell reads.'],
      focus: ['v5', 'ans', 'out'], states: { ans: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: '"How many ways to reach i?" → sum the ways to reach the places you can come from.' },
  ],
  code: {
    py: `
class Solution:
    def climbStairs(self, n: int) -> int:
        a, b = 1, 1                    #@init
        for _ in range(2, n + 1):      #@loop
            a, b = b, a + b            #@step
        return b                       #@ret
`,
    ts: `
function climbStairs(n: number): number {
  let a = 1, b = 1;                    //@init
  for (let i = 2; i <= n; i++) {       //@loop
    [a, b] = [b, a + b];               //@step
  }
  return b;                            //@ret
}
`,
    js: `
var climbStairs = function (n) {
  let a = 1, b = 1;                    //@init
  for (let i = 2; i <= n; i++) {       //@loop
    [a, b] = [b, a + b];               //@step
  }
  return b;                            //@ret
};
`,
    java: `
class Solution {
    public int climbStairs(int n) {
        int a = 1, b = 1;                  //@init
        for (int i = 2; i <= n; i++) {     //@loop
            int c = a + b;                 //@step
            a = b;                         //@step
            b = c;                         //@step
        }
        return b;                          //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int climbStairs(int n) {
        int a = 1, b = 1;                  //@init
        for (int i = 2; i <= n; i++) {     //@loop
            int c = a + b;                 //@step
            a = b;                         //@step
            b = c;                         //@step
        }
        return b;                          //@ret
    }
};
`,
    go: `
func climbStairs(n int) int {
    a, b := 1, 1                //@init
    for i := 2; i <= n; i++ {   //@loop
        a, b = b, a+b           //@step
    }
    return b                    //@ret
}
`,
  },
  quiz: [
    { q: 'Same stairs, but you may climb 1, 2 or 3 at a time. What is the recurrence?',
      options: ['dp[i] = dp[i − 1] + dp[i − 2]', 'dp[i] = dp[i − 1] × 3', 'dp[i] = dp[i − 1] + dp[i − 2] + dp[i − 3]', 'dp[i] = max(dp[i − 1], dp[i − 2], dp[i − 3])'],
      answer: 2, why: 'The last move can be 1, 2 or 3 stairs, so add the ways to reach each of those three starting points. Counting ways means sum, not max.' },
    { q: 'With 1 or 2 steps at a time, how many ways up 6 stairs?',
      options: ['13', '12', '8', '21'],
      answer: 0, why: 'dp[6] = dp[5] + dp[4] = 8 + 5 = 13.' },
  ],
  readMore: [{ title: 'Climbing Stairs', url: 'https://leetcode.com/problems/climbing-stairs/' }],
});

window.LESSONS.push({
  id: 'house-robber',
  step: 11,
  title: 'House Robber: rob this house, or keep the best so far',
  summary: 'Most cash from a row of houses without taking two neighbors? Each house either adds to the best from two back or is skipped: O(n).',
  height: 500,
  groups: [
    { id: 'g-n', label: 'nums: cash per house', x: 220, y: 30, w: 520, h: 110 },
    { id: 'g-dp', label: 'dp[i]: best from houses 0..i', x: 220, y: 180, w: 520, h: 110, appear: 1 },
  ],
  nodes: [
    { id: 'n0', label: '2', tag: '0', kind: 'cell', x: 280, y: 95, w: 60 },
    { id: 'n1', label: '1', tag: '1', kind: 'cell', x: 380, y: 95, w: 60 },
    { id: 'n2', label: '1', tag: '2', kind: 'cell', x: 480, y: 95, w: 60 },
    { id: 'n3', label: '9', tag: '3', kind: 'cell', x: 580, y: 95, w: 60 },
    { id: 'n4', label: '4', tag: '4', kind: 'cell', x: 680, y: 95, w: 60 },
    { id: 'd0', label: '2', tag: '0', kind: 'cell', x: 280, y: 245, w: 60, appear: 1 },
    { id: 'd1', label: '2', tag: '1', kind: 'cell', x: 380, y: 245, w: 60, appear: 1 },
    { id: 'q2', label: '?', tag: '2', kind: 'cell', x: 480, y: 245, w: 60, appear: 1, hide: 2 },
    { id: 'q3', label: '?', tag: '3', kind: 'cell', x: 580, y: 245, w: 60, appear: 1, hide: 3 },
    { id: 'q4', label: '?', tag: '4', kind: 'cell', x: 680, y: 245, w: 60, appear: 1, hide: 4 },
    { id: 'd2', label: '3', tag: '2', kind: 'cell', x: 480, y: 245, w: 60, appear: 2 },
    { id: 'd3', label: '11', tag: '3', kind: 'cell', x: 580, y: 245, w: 60, appear: 3 },
    { id: 'd4', label: '11', tag: '4', kind: 'cell', x: 680, y: 245, w: 60, appear: 4 },
    { id: 'trap', label: 'Every other house?', sub: '2 + 1 + 4 = 7, or 1 + 9 = 10', kind: 'note', x: 480, y: 420, w: 260, hide: 1 },
    { id: 'vars', label: 'prev, cur', sub: 'prev = 2, cur = 2', kind: 'data', icon: 'box', x: 230, y: 420, w: 200, appear: 1 },
    { id: 'ans', label: 'answer', sub: '11 = 2 + 9', kind: 'metric', icon: 'check', x: 730, y: 420, w: 180, appear: 5 },
  ],
  edges: [
    { id: 's2', from: 'd1', to: 'd2', bend: 60, appear: 2, hide: 3 },
    { id: 'r2', from: 'd0', to: 'd2', bend: 120, appear: 2, hide: 3 },
    { id: 's3', from: 'd2', to: 'd3', bend: 60, appear: 3, hide: 4 },
    { id: 'r3', from: 'd1', to: 'd3', bend: 120, appear: 3, hide: 4 },
    { id: 's4', from: 'd3', to: 'd4', bend: 60, appear: 4, hide: 5 },
    { id: 'r4', from: 'd2', to: 'd4', bend: 120, appear: 4, hide: 5 },
    { id: 'out', from: 'd4', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: most cash, no two neighbors',
      text: ['Houses hold <code>[2, 1, 1, 9, 4]</code>. Robbing two adjacent houses sets off the alarm. What is the most you can take?',
        'Taking every other house gives 7 or 10, but the best is 11 (<code>2 + 9</code>): sometimes you skip two in a row. Trying all subsets is <b>2ⁿ</b>.'],
      focus: ['g-n', 'n0', 'n1', 'n2', 'n3', 'n4', 'trap'], states: { trap: 'bad' },
      metrics: [{ label: 'Every other', value: '10', tone: 'bad' }, { label: 'Best', value: '11', tone: 'good' }] },
    { title: 'Rob it or skip it',
      text: ['At house <code>i</code>: rob it and add the best from two back, or skip it and keep the best so far. <b>dp[i] = max(dp[i − 1], dp[i − 2] + nums[i])</b>.',
        '<code>dp[0] = 2</code>. <code>dp[1] = max(2, 1) = 2</code>. Two variables <code>prev, cur</code> hold the last two cells.'],
      focus: ['g-dp', 'd0', 'd1', 'q2', 'q3', 'q4', 'n0', 'n1', 'vars'], states: { d0: 'good', d1: 'good' },
      code: ['init', 'loop', 'pick'] },
    { title: 'House 2: robbing wins, barely',
      text: ['Skip: <code>dp[1] = 2</code>. Rob: <code>dp[0] + 1 = 3</code>. Take the <b>max</b>: <code>dp[2] = 3</code> (houses 0 and 2).'],
      focus: ['n2', 'd0', 'd1', 'd2', 's2', 'r2', 'vars'], states: { n2: 'pulse', d2: 'good' },
      flows: [{ edge: 's2', label: 'skip: 2', tone: 'warn' }, { edge: 'r2', label: 'rob: 3', tone: 'good' }],
      subs: { vars: 'prev = 2, cur = 3' }, code: 'pick' },
    { title: 'House 3: the 9 reaches back two cells',
      text: ['Skip: <code>dp[2] = 3</code>. Rob: <code>dp[1] + 9 = 11</code>. So <code>dp[3] = 11</code>.',
        '<code>dp[1] = 2</code> came from house 0, so this is <code>2 + 9</code>: houses 1 and 2 both skipped. The table <b>remembers</b> that choice for you.'],
      focus: ['n3', 'd1', 'd2', 'd3', 's3', 'r3', 'vars'], states: { n3: 'pulse', d3: 'good' },
      flows: [{ edge: 's3', label: 'skip: 3', tone: 'warn' }, { edge: 'r3', label: 'rob: 11', tone: 'good' }],
      subs: { vars: 'prev = 3, cur = 11' }, callout: { node: 'n3', text: 'rob: 2 + 9 = 11', below: false }, code: 'pick' },
    { title: 'House 4: skipping wins',
      text: ['Skip: <code>dp[3] = 11</code>. Rob: <code>dp[2] + 4 = 7</code>. Robbing house 4 would cost you the 9, so <b>skip</b>: <code>dp[4] = 11</code>.'],
      focus: ['n4', 'd2', 'd3', 'd4', 's4', 'r4', 'vars'], states: { n4: 'pulse', d4: 'good' },
      flows: [{ edge: 's4', label: 'skip: 11', tone: 'good' }, { edge: 'r4', label: 'rob: 7', tone: 'warn' }],
      subs: { vars: 'prev = 11, cur = 11' }, code: 'pick' },
    { title: 'The last cell is the answer',
      text: ['Return <code>cur = 11</code>. Time O(n), one max per house. Space O(1): like Climbing Stairs, each cell reads only the <b>two before it</b>, so two variables replace the table.'],
      focus: ['d4', 'ans', 'out', 'vars', 'n0', 'n3'], states: { ans: 'good', n0: 'good', n3: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: 'Take-or-skip choices → dp[i] = max(skip: dp[i − 1], take: dp[i − 2] + value).' },
  ],
  code: {
    py: `
class Solution:
    def rob(self, nums: List[int]) -> int:
        prev, cur = 0, 0                             #@init
        for x in nums:                               #@loop
            prev, cur = cur, max(cur, prev + x)      #@pick
        return cur                                   #@ret
`,
    ts: `
function rob(nums: number[]): number {
  let prev = 0, cur = 0;                             //@init
  for (const x of nums) {                            //@loop
    [prev, cur] = [cur, Math.max(cur, prev + x)];    //@pick
  }
  return cur;                                        //@ret
}
`,
    js: `
var rob = function (nums) {
  let prev = 0, cur = 0;                             //@init
  for (const x of nums) {                            //@loop
    [prev, cur] = [cur, Math.max(cur, prev + x)];    //@pick
  }
  return cur;                                        //@ret
};
`,
    java: `
class Solution {
    public int rob(int[] nums) {
        int prev = 0, cur = 0;                       //@init
        for (int x : nums) {                         //@loop
            int next = Math.max(cur, prev + x);      //@pick
            prev = cur;                              //@pick
            cur = next;                              //@pick
        }
        return cur;                                  //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int rob(vector<int>& nums) {
        int prev = 0, cur = 0;                       //@init
        for (int x : nums) {                         //@loop
            int next = max(cur, prev + x);           //@pick
            prev = cur;                              //@pick
            cur = next;                              //@pick
        }
        return cur;                                  //@ret
    }
};
`,
    go: `
func rob(nums []int) int {
    prev, cur := 0, 0                       //@init
    for _, x := range nums {                //@loop
        prev, cur = cur, max(cur, prev+x)   //@pick
    }
    return cur                              //@ret
}
`,
  },
  quiz: [
    { q: 'Houses [5, 1, 1, 5]. What does the dp return?',
      options: ['6', '10', '11', '7'],
      answer: 1, why: 'dp = [5, 5, 6, 10]: rob houses 0 and 3. Skipping two in a row beats strict alternation (5 + 1 = 6).' },
    { q: 'At house i, why is "rob" dp[i − 2] + nums[i] and not dp[i − 1] + nums[i]?',
      options: ['dp[i − 1] might include house i − 1, a neighbor', 'dp[i − 1] is always smaller', 'To save memory', 'dp[i − 2] is always the maximum'],
      answer: 0, why: 'Robbing house i forbids house i − 1, and dp[i − 2] is the best that surely leaves it out.' },
  ],
  readMore: [{ title: 'House Robber', url: 'https://leetcode.com/problems/house-robber/' }],
});

window.LESSONS.push({
  id: 'house-robber-ii',
  step: 11,
  title: 'House Robber II: break the circle into two lines',
  summary: 'Houses in a circle, so the first and last are neighbors. Run plain House Robber twice, once without the last house and once without the first, and take the better: O(n).',
  height: 520,
  groups: [
    { id: 'g-n', label: 'nums (a circle)', x: 220, y: 60, w: 520, h: 100 },
    { id: 'g-a', label: 'run A: houses 0..3', x: 220, y: 200, w: 420, h: 100, appear: 1 },
    { id: 'g-b', label: 'run B: houses 1..4', x: 320, y: 340, w: 420, h: 100, appear: 1 },
  ],
  nodes: [
    { id: 'n0', label: '6', tag: '0', kind: 'cell', x: 280, y: 120, w: 60 },
    { id: 'n1', label: '1', tag: '1', kind: 'cell', x: 380, y: 120, w: 60 },
    { id: 'n2', label: '2', tag: '2', kind: 'cell', x: 480, y: 120, w: 60 },
    { id: 'n3', label: '3', tag: '3', kind: 'cell', x: 580, y: 120, w: 60 },
    { id: 'n4', label: '8', tag: '4', kind: 'cell', x: 680, y: 120, w: 60 },
    { id: 'trap', label: 'Plain House Robber', sub: '6 + 2 + 8 = 16, but houses 0 and 4 touch', kind: 'note', x: 480, y: 330, w: 280, hide: 1 },
    { id: 'qa0', label: '?', tag: '0', kind: 'cell', x: 280, y: 260, w: 60, appear: 1, hide: 2 },
    { id: 'qa1', label: '?', tag: '1', kind: 'cell', x: 380, y: 260, w: 60, appear: 1, hide: 2 },
    { id: 'qa2', label: '?', tag: '2', kind: 'cell', x: 480, y: 260, w: 60, appear: 1, hide: 2 },
    { id: 'qa3', label: '?', tag: '3', kind: 'cell', x: 580, y: 260, w: 60, appear: 1, hide: 2 },
    { id: 'a0', label: '6', tag: '0', kind: 'cell', x: 280, y: 260, w: 60, appear: 2 },
    { id: 'a1', label: '6', tag: '1', kind: 'cell', x: 380, y: 260, w: 60, appear: 2 },
    { id: 'a2', label: '8', tag: '2', kind: 'cell', x: 480, y: 260, w: 60, appear: 2 },
    { id: 'a3', label: '9', tag: '3', kind: 'cell', x: 580, y: 260, w: 60, appear: 2 },
    { id: 'qb1', label: '?', tag: '1', kind: 'cell', x: 380, y: 400, w: 60, appear: 1, hide: 3 },
    { id: 'qb2', label: '?', tag: '2', kind: 'cell', x: 480, y: 400, w: 60, appear: 1, hide: 3 },
    { id: 'qb3', label: '?', tag: '3', kind: 'cell', x: 580, y: 400, w: 60, appear: 1, hide: 3 },
    { id: 'qb4', label: '?', tag: '4', kind: 'cell', x: 680, y: 400, w: 60, appear: 1, hide: 3 },
    { id: 'b1', label: '1', tag: '1', kind: 'cell', x: 380, y: 400, w: 60, appear: 3 },
    { id: 'b2', label: '2', tag: '2', kind: 'cell', x: 480, y: 400, w: 60, appear: 3 },
    { id: 'b3', label: '4', tag: '3', kind: 'cell', x: 580, y: 400, w: 60, appear: 3 },
    { id: 'b4', label: '10', tag: '4', kind: 'cell', x: 680, y: 400, w: 60, appear: 3 },
    { id: 'ans', label: 'answer', sub: 'max(9, 10) = 10', kind: 'metric', icon: 'check', x: 840, y: 260, w: 180, appear: 4 },
  ],
  edges: [
    { id: 'wrap', from: 'n4', to: 'n0', bend: 110, dashed: true, both: true, label: 'touching' },
    { id: 'oa', from: 'a3', to: 'ans', appear: 4 },
    { id: 'ob', from: 'b4', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: the street is a circle',
      text: ['Same rule as House Robber, no two neighbors, but houses <code>[6, 1, 2, 3, 8]</code> stand in a <b>circle</b>: house 4 is next to house 0.',
        'Plain House Robber would take <code>6 + 2 + 8 = 16</code>, which robs both ends. Not allowed.'],
      focus: ['g-n', 'n0', 'n1', 'n2', 'n3', 'n4', 'wrap', 'trap'], states: { n0: 'warn', n4: 'warn', trap: 'bad' },
      metrics: [{ label: 'Plain robber', value: '16 (invalid)', tone: 'bad' }] },
    { title: 'One end must stay out',
      text: ['Houses 0 and 4 can never both be robbed. So the best plan skips house 4, or skips house 0 (or both).',
        'Each case is a plain <b>line</b> of houses: run A on houses 0..3, run B on houses 1..4. The better of the two is the answer.'],
      focus: ['g-a', 'g-b', 'qa0', 'qa1', 'qa2', 'qa3', 'qb1', 'qb2', 'qb3', 'qb4'], code: 'ret' },
    { title: 'Run A: skip the last house',
      text: ['House Robber on <code>[6, 1, 2, 3]</code>: <code>6, 6, 8, 9</code>. Each cell is <code>max(skip, two back + house)</code>, the same <b>recurrence</b> as before.',
        'Best without house 4: <code>9</code> (<code>6 + 3</code>).'],
      focus: ['g-a', 'a0', 'a1', 'a2', 'a3', 'n0', 'n1', 'n2', 'n3'], states: { a3: 'good' },
      callout: { node: 'a3', text: 'max(8, 6 + 3) = 9', below: false }, code: 'helper' },
    { title: 'Run B: skip the first house',
      text: ['House Robber on <code>[1, 2, 3, 8]</code>: <code>1, 2, 4, 10</code>.',
        'Best without house 0: <code>10</code> (<code>2 + 8</code>). House 0 is out, so taking house 4 is <b>safe</b> here.'],
      focus: ['g-b', 'b1', 'b2', 'b3', 'b4', 'n1', 'n2', 'n3', 'n4'], states: { b4: 'good' },
      callout: { node: 'b4', text: 'max(4, 2 + 8) = 10', below: false }, code: 'helper' },
    { title: 'Take the better run',
      text: ['<code>max(9, 10) = 10</code>. One special case: a single house has no neighbor, so return it as is.',
        'Two linear passes: O(n) time, O(1) space. Breaking a circle into two lines is a reusable <b>reduction</b>.'],
      focus: ['a3', 'b4', 'ans', 'oa', 'ob'], states: { ans: 'good', b4: 'good' },
      flows: [{ edge: 'oa', label: '9', tone: 'warn' }, { edge: 'ob', label: '10', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['one', 'ret'], takeaway: 'Circle where both ends conflict → solve the line without the first and without the last, keep the best.' },
  ],
  code: {
    py: `
class Solution:
    def rob(self, nums: List[int]) -> int:
        def line(houses: List[int]) -> int:              #@helper
            prev, cur = 0, 0                             #@helper
            for x in houses:                             #@helper
                prev, cur = cur, max(cur, prev + x)      #@helper
            return cur                                   #@helper
        if len(nums) == 1:                               #@one
            return nums[0]                               #@one
        return max(line(nums[:-1]), line(nums[1:]))      #@ret
`,
    ts: `
function rob(nums: number[]): number {
  if (nums.length === 1) return nums[0];                 //@one
  const line = (lo: number, hi: number): number => {     //@helper
    let prev = 0, cur = 0;                               //@helper
    for (let i = lo; i <= hi; i++) {                     //@helper
      [prev, cur] = [cur, Math.max(cur, prev + nums[i])];  //@helper
    }
    return cur;                                          //@helper
  };
  return Math.max(line(0, nums.length - 2), line(1, nums.length - 1));   //@ret
}
`,
    js: `
var rob = function (nums) {
  if (nums.length === 1) return nums[0];                 //@one
  const line = (lo, hi) => {                             //@helper
    let prev = 0, cur = 0;                               //@helper
    for (let i = lo; i <= hi; i++) {                     //@helper
      [prev, cur] = [cur, Math.max(cur, prev + nums[i])];  //@helper
    }
    return cur;                                          //@helper
  };
  return Math.max(line(0, nums.length - 2), line(1, nums.length - 1));   //@ret
};
`,
    java: `
class Solution {
    public int rob(int[] nums) {
        int n = nums.length;
        if (n == 1) return nums[0];                              //@one
        return Math.max(line(nums, 0, n - 2), line(nums, 1, n - 1));   //@ret
    }

    private int line(int[] nums, int lo, int hi) {               //@helper
        int prev = 0, cur = 0;                                   //@helper
        for (int i = lo; i <= hi; i++) {                         //@helper
            int next = Math.max(cur, prev + nums[i]);            //@helper
            prev = cur;                                          //@helper
            cur = next;                                          //@helper
        }
        return cur;                                              //@helper
    }
}
`,
    cpp: `
class Solution {
public:
    int rob(vector<int>& nums) {
        int n = nums.size();
        if (n == 1) return nums[0];                              //@one
        return max(line(nums, 0, n - 2), line(nums, 1, n - 1));  //@ret
    }

private:
    int line(const vector<int>& nums, int lo, int hi) {          //@helper
        int prev = 0, cur = 0;                                   //@helper
        for (int i = lo; i <= hi; i++) {                         //@helper
            int next = max(cur, prev + nums[i]);                 //@helper
            prev = cur;                                          //@helper
            cur = next;                                          //@helper
        }
        return cur;                                              //@helper
    }
};
`,
    go: `
func rob(nums []int) int {
    if len(nums) == 1 {                                     //@one
        return nums[0]                                      //@one
    }
    line := func(houses []int) int {                        //@helper
        prev, cur := 0, 0                                   //@helper
        for _, x := range houses {                          //@helper
            prev, cur = cur, max(cur, prev+x)               //@helper
        }
        return cur                                          //@helper
    }
    return max(line(nums[:len(nums)-1]), line(nums[1:]))    //@ret
}
`,
  },
  quiz: [
    { q: 'Circle of houses [2, 3, 2]. What is the most you can rob?',
      options: ['4', '5', '3', '7'],
      answer: 2, why: 'Every pair of houses touches in a circle of 3, so you take one house: 3. Run A on [2, 3] gives 3, run B on [3, 2] gives 3.' },
    { q: 'Why is it enough to run House Robber on houses 0..n−2 and on 1..n−1?',
      options: ['Every valid plan leaves out house 0 or house n−1, so it lives inside one of the two lines', 'The two runs together visit every house twice', 'The answer is always in the longer run', 'It is not enough; you also need a run on 1..n−2'],
      answer: 0, why: 'The two ends can\'t both be robbed, so any legal plan fits one of the lines. A plan skipping both ends fits either one.' },
  ],
  readMore: [{ title: 'House Robber II', url: 'https://leetcode.com/problems/house-robber-ii/' }],
});

window.LESSONS.push({
  id: 'maximum-subarray',
  step: 11,
  title: 'Maximum Subarray: extend the run or start over',
  summary: 'Largest sum of a contiguous slice? At each value, either extend the best run ending just before it or restart there (Kadane\'s algorithm): O(n).',
  height: 480,
  groups: [
    { id: 'g-n', label: 'nums', x: 180, y: 30, w: 600, h: 110 },
    { id: 'g-c', label: 'cur[i]: best sum ending at i', x: 180, y: 190, w: 600, h: 110, appear: 1 },
  ],
  nodes: [
    { id: 'n0', label: '-2', tag: '0', kind: 'cell', x: 230, y: 95, w: 60 },
    { id: 'n1', label: '3', tag: '1', kind: 'cell', x: 330, y: 95, w: 60 },
    { id: 'n2', label: '-1', tag: '2', kind: 'cell', x: 430, y: 95, w: 60 },
    { id: 'n3', label: '4', tag: '3', kind: 'cell', x: 530, y: 95, w: 60 },
    { id: 'n4', label: '-7', tag: '4', kind: 'cell', x: 630, y: 95, w: 60 },
    { id: 'n5', label: '5', tag: '5', kind: 'cell', x: 730, y: 95, w: 60 },
    { id: 'c0', label: '-2', tag: '0', kind: 'cell', x: 230, y: 255, w: 60, appear: 1 },
    { id: 'c1', label: '3', tag: '1', kind: 'cell', x: 330, y: 255, w: 60, appear: 1 },
    { id: 'q2', label: '?', tag: '2', kind: 'cell', x: 430, y: 255, w: 60, appear: 1, hide: 2 },
    { id: 'q3', label: '?', tag: '3', kind: 'cell', x: 530, y: 255, w: 60, appear: 1, hide: 2 },
    { id: 'q4', label: '?', tag: '4', kind: 'cell', x: 630, y: 255, w: 60, appear: 1, hide: 3 },
    { id: 'q5', label: '?', tag: '5', kind: 'cell', x: 730, y: 255, w: 60, appear: 1, hide: 4 },
    { id: 'c2', label: '2', tag: '2', kind: 'cell', x: 430, y: 255, w: 60, appear: 2 },
    { id: 'c3', label: '6', tag: '3', kind: 'cell', x: 530, y: 255, w: 60, appear: 2 },
    { id: 'c4', label: '-1', tag: '4', kind: 'cell', x: 630, y: 255, w: 60, appear: 3 },
    { id: 'c5', label: '5', tag: '5', kind: 'cell', x: 730, y: 255, w: 60, appear: 4 },
    { id: 'naive', label: 'Brute force', sub: 'sum every slice [i..j]: 21 slices for 6 values', kind: 'note', x: 480, y: 410, w: 280, hide: 1 },
    { id: 'best', label: 'best', sub: 'best = 3', kind: 'metric', icon: 'chart', x: 280, y: 410, w: 180, appear: 1 },
    { id: 'ans', label: 'answer', sub: '6 = 3 − 1 + 4', kind: 'metric', icon: 'check', x: 700, y: 410, w: 180, appear: 5 },
  ],
  edges: [
    { id: 'v1', from: 'n1', to: 'c1', appear: 1, hide: 2 },
    { id: 'x1', from: 'c0', to: 'c1', bend: 60, appear: 1, hide: 2 },
    { id: 'x2', from: 'c1', to: 'c2', bend: 60, appear: 2, hide: 3 },
    { id: 'x3', from: 'c2', to: 'c3', bend: 60, appear: 2, hide: 3 },
    { id: 'x4', from: 'c3', to: 'c4', bend: 60, appear: 3, hide: 4 },
    { id: 'v5', from: 'n5', to: 'c5', appear: 4, hide: 5 },
    { id: 'x5', from: 'c4', to: 'c5', bend: 60, appear: 4, hide: 5 },
    { id: 'out', from: 'best', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: the best slice',
      text: ['Given <code>[-2, 3, -1, 4, -7, 5]</code>, find the contiguous slice with the largest sum. Here it is <code>[3, -1, 4] = 6</code>.',
        'Summing every slice is O(n²): 21 slices here, 5 × 10⁹ for 100,000 values. The <b>negatives</b> make it tricky: sometimes you keep one to reach a big value behind it.'],
      focus: ['g-n', 'n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'naive'],
      metrics: [{ label: 'Slices, n = 6', value: '21' }, { label: 'Slices, n = 10⁵', value: '≈ 5 × 10⁹', tone: 'bad' }] },
    { title: 'Extend or restart',
      text: ['Let <code>cur</code> be the best sum of a slice that <em>ends</em> at <code>i</code>. Either you extend the slice that ended at <code>i − 1</code>, or you start fresh at <code>i</code>: <b>cur = max(x, cur + x)</b>.',
        'At 3: extending gives <code>-2 + 3 = 1</code>, restarting gives 3. Restart.'],
      focus: ['c0', 'c1', 'n1', 'v1', 'x1', 'best'], states: { c1: 'pulse' },
      flows: [{ edge: 'x1', label: '1', tone: 'warn' }, { edge: 'v1', label: '3', tone: 'good' }],
      callout: { node: 'n1', text: 'cur = max(3, −2 + 3) = 3', below: false }, code: ['init', 'loop', 'ext'] },
    { title: 'A small dip is worth keeping',
      text: ['At -1: extending gives <code>3 − 1 = 2</code>, better than -1 alone. At 4: <code>2 + 4 = 6</code>.',
        'Keeping the -1 paid off because the run before it was still <b>positive</b>. <code>best</code> records the highest <code>cur</code> seen: 6.'],
      focus: ['c1', 'c2', 'c3', 'x2', 'x3', 'best'], states: { c3: 'good', best: 'pulse' },
      flows: [{ edge: 'x2', label: '2', tone: 'good' }, { edge: 'x3', label: '6', tone: 'good', delay: 0.9 }],
      subs: { best: 'best = 6' }, code: ['ext', 'best'] },
    { title: 'The -7 drags the run down',
      text: ['At -7: <code>6 − 7 = -1</code>, still better than -7 alone, so <code>cur = -1</code>.',
        '<code>best</code> stays 6: the <b>running best</b> remembers the peak even after cur falls.'],
      focus: ['c3', 'c4', 'x4', 'best'], states: { c4: 'warn' },
      flows: [{ edge: 'x4', label: '−1', tone: 'warn' }], code: ['ext', 'best'] },
    { title: 'A negative run is dead weight',
      text: ['At 5: extending gives <code>-1 + 5 = 4</code>, restarting gives 5. When <code>cur</code> is negative, it only hurts: <b>drop it</b> and start over.',
        '<code>cur = 5</code>, still less than <code>best = 6</code>.'],
      focus: ['c4', 'c5', 'n5', 'v5', 'x5', 'best'], states: { c5: 'pulse' },
      flows: [{ edge: 'x5', label: '4', tone: 'warn' }, { edge: 'v5', label: '5', tone: 'good' }],
      callout: { node: 'n5', text: 'cur = max(5, −1 + 5) = 5', below: false }, code: ['ext', 'best'] },
    { title: 'One pass, two numbers',
      text: ['Return <code>best = 6</code>, from the slice <code>[3, -1, 4]</code>. Time O(n), space O(1).',
        'This is <b>Kadane\'s algorithm</b>: a DP where each cell only needs the one before it, so the table shrinks to a single variable.'],
      focus: ['best', 'ans', 'out', 'n1', 'n2', 'n3'], states: { ans: 'good', n1: 'good', n2: 'good', n3: 'good' },
      flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: 'Best contiguous run → track the best run ending here: extend it, or restart when it goes negative.' },
  ],
  code: {
    py: `
class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        best = cur = nums[0]               #@init
        for x in nums[1:]:                 #@loop
            cur = max(x, cur + x)          #@ext
            best = max(best, cur)          #@best
        return best                        #@ret
`,
    ts: `
function maxSubArray(nums: number[]): number {
  let best = nums[0], cur = nums[0];       //@init
  for (let i = 1; i < nums.length; i++) {  //@loop
    cur = Math.max(nums[i], cur + nums[i]);  //@ext
    best = Math.max(best, cur);            //@best
  }
  return best;                             //@ret
}
`,
    js: `
var maxSubArray = function (nums) {
  let best = nums[0], cur = nums[0];       //@init
  for (let i = 1; i < nums.length; i++) {  //@loop
    cur = Math.max(nums[i], cur + nums[i]);  //@ext
    best = Math.max(best, cur);            //@best
  }
  return best;                             //@ret
};
`,
    java: `
class Solution {
    public int maxSubArray(int[] nums) {
        int best = nums[0], cur = nums[0];         //@init
        for (int i = 1; i < nums.length; i++) {    //@loop
            cur = Math.max(nums[i], cur + nums[i]);  //@ext
            best = Math.max(best, cur);            //@best
        }
        return best;                               //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int best = nums[0], cur = nums[0];         //@init
        for (int i = 1; i < nums.size(); i++) {    //@loop
            cur = max(nums[i], cur + nums[i]);     //@ext
            best = max(best, cur);                 //@best
        }
        return best;                               //@ret
    }
};
`,
    go: `
func maxSubArray(nums []int) int {
    best, cur := nums[0], nums[0]   //@init
    for _, x := range nums[1:] {    //@loop
        cur = max(x, cur+x)         //@ext
        best = max(best, cur)       //@best
    }
    return best                     //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [-3, -1, -2]. What does Kadane return?',
      options: ['0', '-6', '-1', '-3'],
      answer: 2, why: 'The slice must be non-empty, so the answer is the largest single value, -1. Starting best at nums[0] (not 0) handles all-negative input.' },
    { q: 'cur is -4 and the next value is 10. What is the new cur?',
      options: ['6', '10', '-4', '14'],
      answer: 1, why: 'max(10, -4 + 10) = 10. A negative running sum only lowers whatever comes next, so you restart.' },
  ],
  readMore: [{ title: 'Maximum Subarray', url: 'https://leetcode.com/problems/maximum-subarray/' }],
});

window.LESSONS.push({
  id: 'maximum-product-subarray',
  step: 11,
  title: 'Maximum Product Subarray: a negative flips min into max',
  summary: 'Largest product of a contiguous slice? Track both the biggest and the smallest product ending at each value, because multiplying by a negative swaps them: O(n).',
  height: 470,
  groups: [
    { id: 'g-n', label: 'nums', x: 240, y: 30, w: 480, h: 110 },
    { id: 'g-h', label: 'hi[i] = biggest', x: 240, y: 180, w: 480, h: 110, appear: 1 },
    { id: 'g-l', label: 'lo[i] = smallest', x: 240, y: 330, w: 480, h: 110, appear: 1 },
  ],
  nodes: [
    { id: 'n0', label: '2', tag: '0', kind: 'cell', x: 300, y: 95, w: 60 },
    { id: 'n1', label: '-3', tag: '1', kind: 'cell', x: 420, y: 95, w: 60 },
    { id: 'n2', label: '-2', tag: '2', kind: 'cell', x: 540, y: 95, w: 60 },
    { id: 'n3', label: '4', tag: '3', kind: 'cell', x: 660, y: 95, w: 60 },
    { id: 'h0', label: '2', tag: '0', kind: 'cell', x: 300, y: 245, w: 60, appear: 1 },
    { id: 'qh1', label: '?', tag: '1', kind: 'cell', x: 420, y: 245, w: 60, appear: 1, hide: 2 },
    { id: 'qh2', label: '?', tag: '2', kind: 'cell', x: 540, y: 245, w: 60, appear: 1, hide: 3 },
    { id: 'qh3', label: '?', tag: '3', kind: 'cell', x: 660, y: 245, w: 60, appear: 1, hide: 4 },
    { id: 'h1', label: '-3', tag: '1', kind: 'cell', x: 420, y: 245, w: 60, appear: 2 },
    { id: 'h2', label: '12', tag: '2', kind: 'cell', x: 540, y: 245, w: 60, appear: 3 },
    { id: 'h3', label: '48', tag: '3', kind: 'cell', x: 660, y: 245, w: 60, appear: 4 },
    { id: 'l0', label: '2', tag: '0', kind: 'cell', x: 300, y: 395, w: 60, appear: 1 },
    { id: 'ql1', label: '?', tag: '1', kind: 'cell', x: 420, y: 395, w: 60, appear: 1, hide: 2 },
    { id: 'ql2', label: '?', tag: '2', kind: 'cell', x: 540, y: 395, w: 60, appear: 1, hide: 3 },
    { id: 'ql3', label: '?', tag: '3', kind: 'cell', x: 660, y: 395, w: 60, appear: 1, hide: 4 },
    { id: 'l1', label: '-6', tag: '1', kind: 'cell', x: 420, y: 395, w: 60, appear: 2 },
    { id: 'l2', label: '-2', tag: '2', kind: 'cell', x: 540, y: 395, w: 60, appear: 3 },
    { id: 'l3', label: '-8', tag: '3', kind: 'cell', x: 660, y: 395, w: 60, appear: 4 },
    { id: 'trap', label: 'Kadane with max only', sub: 'hi: 2, -3, 6, 24 → says 24', kind: 'note', x: 480, y: 300, w: 260, hide: 1 },
    { id: 'best', label: 'best', sub: 'best = 2', kind: 'metric', icon: 'chart', x: 850, y: 245, w: 160, appear: 1 },
    { id: 'ans', label: 'answer', sub: '48 = 2·(-3)·(-2)·4', kind: 'metric', icon: 'check', x: 850, y: 395, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'd1', from: 'h0', to: 'l1', appear: 2, hide: 3 },
    { id: 'd2', from: 'l1', to: 'h2', appear: 3, hide: 4 },
    { id: 's3', from: 'h2', to: 'h3', appear: 4, hide: 5 },
    { id: 't3', from: 'l2', to: 'l3', appear: 4, hide: 5 },
    { id: 'out', from: 'best', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: the biggest product',
      text: ['Find the contiguous slice of <code>[2, -3, -2, 4]</code> with the largest product. Here it is the whole array: <code>48</code>.',
        'Kadane\'s trick, keeping only the biggest product so far, says 24. At <code>-3</code> it threw away <code>-6</code>, which the next <code>-2</code> would have turned into <b>12</b>.'],
      focus: ['g-n', 'n0', 'n1', 'n2', 'n3', 'trap'], states: { trap: 'bad' },
      metrics: [{ label: 'Max only', value: '24', tone: 'bad' }, { label: 'Best', value: '48', tone: 'good' }] },
    { title: 'Track both ends',
      text: ['Keep two values per position: <code>hi</code>, the biggest product of a slice ending here, and <code>lo</code>, the <b>smallest</b> (most negative).',
        'At the first value both are <code>2</code>, and so is <code>best</code>.'],
      focus: ['g-h', 'g-l', 'h0', 'l0', 'n0', 'best'], states: { h0: 'good', l0: 'good' }, code: 'init' },
    { title: 'At -3: three candidates',
      text: ['A slice ending at <code>x</code> is <code>x</code> alone, or extends the old <code>hi</code> or the old <code>lo</code>. Candidates: <code>-3</code>, <code>hi × -3 = -6</code>, <code>lo × -3 = -6</code>.',
        'New <code>hi = max = -3</code>, new <code>lo = min = -6</code>. Keep that <b>-6</b>: it is not useless.'],
      focus: ['n1', 'h0', 'h1', 'l1', 'd1', 'best'], states: { n1: 'pulse', l1: 'warn' },
      flows: [{ edge: 'd1', label: '× -3 = -6', tone: 'warn' }], code: ['loop', 'cand', 'upd'] },
    { title: 'At -2: the smallest becomes the biggest',
      text: ['Candidates: <code>-2</code>, <code>hi × -2 = 6</code>, <code>lo × -2 = 12</code>. A negative times a negative: the old <code>lo</code> <b>flips</b> into the new <code>hi = 12</code>.',
        'New <code>lo = -2</code>. <code>best = 12</code>.'],
      focus: ['n2', 'l1', 'h2', 'l2', 'd2', 'best'], states: { n2: 'pulse', h2: 'good' },
      flows: [{ edge: 'd2', label: '× -2 = 12', tone: 'good' }], subs: { best: 'best = 12' },
      callout: { node: 'h2', text: 'max(-2, 6, 12) = 12', below: false }, code: ['cand', 'upd', 'best'] },
    { title: 'At 4: both keep growing',
      text: ['Candidates: <code>4</code>, <code>12 × 4 = 48</code>, <code>-2 × 4 = -8</code>. <code>hi = 48</code>, <code>lo = -8</code>.',
        'A positive keeps the order; only a negative <b>swaps</b> the roles. <code>best = 48</code>.'],
      focus: ['n3', 'h2', 'h3', 'l2', 'l3', 's3', 't3', 'best'], states: { n3: 'pulse', h3: 'good' },
      flows: [{ edge: 's3', label: '48', tone: 'good' }, { edge: 't3', label: '-8', tone: 'info' }],
      subs: { best: 'best = 48' }, code: ['cand', 'upd', 'best'] },
    { title: 'Kadane with two trackers',
      text: ['Return <code>best = 48</code>. A zero resets both <code>hi</code> and <code>lo</code> to 0, since <code>x</code> alone is a candidate.',
        'Time O(n), space O(1). When a sign can flip the order, carry the <b>min and the max</b>.'],
      focus: ['best', 'ans', 'out', 'n0', 'n1', 'n2', 'n3'], states: { ans: 'good', n0: 'good', n1: 'good', n2: 'good', n3: 'good' },
      flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: 'Products flip sign → keep both the max and the min ending here; the min may be tomorrow\'s max.' },
  ],
  code: {
    py: `
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        hi = lo = best = nums[0]                   #@init
        for x in nums[1:]:                         #@loop
            cands = (x, hi * x, lo * x)            #@cand
            hi, lo = max(cands), min(cands)        #@upd
            best = max(best, hi)                   #@best
        return best                                #@ret
`,
    ts: `
function maxProduct(nums: number[]): number {
  let hi = nums[0], lo = nums[0], best = nums[0];  //@init
  for (let i = 1; i < nums.length; i++) {          //@loop
    const x = nums[i], a = hi * x, b = lo * x;     //@cand
    hi = Math.max(x, a, b);                        //@upd
    lo = Math.min(x, a, b);                        //@upd
    best = Math.max(best, hi);                     //@best
  }
  return best;                                     //@ret
}
`,
    js: `
var maxProduct = function (nums) {
  let hi = nums[0], lo = nums[0], best = nums[0];  //@init
  for (let i = 1; i < nums.length; i++) {          //@loop
    const x = nums[i], a = hi * x, b = lo * x;     //@cand
    hi = Math.max(x, a, b);                        //@upd
    lo = Math.min(x, a, b);                        //@upd
    best = Math.max(best, hi);                     //@best
  }
  return best;                                     //@ret
};
`,
    java: `
class Solution {
    public int maxProduct(int[] nums) {
        int hi = nums[0], lo = nums[0], best = nums[0];    //@init
        for (int i = 1; i < nums.length; i++) {            //@loop
            int x = nums[i], a = hi * x, b = lo * x;       //@cand
            hi = Math.max(x, Math.max(a, b));              //@upd
            lo = Math.min(x, Math.min(a, b));              //@upd
            best = Math.max(best, hi);                     //@best
        }
        return best;                                       //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int hi = nums[0], lo = nums[0], best = nums[0];    //@init
        for (int i = 1; i < nums.size(); i++) {            //@loop
            int x = nums[i], a = hi * x, b = lo * x;       //@cand
            hi = max({x, a, b});                           //@upd
            lo = min({x, a, b});                           //@upd
            best = max(best, hi);                          //@best
        }
        return best;                                       //@ret
    }
};
`,
    go: `
func maxProduct(nums []int) int {
    hi, lo, best := nums[0], nums[0], nums[0]   //@init
    for _, x := range nums[1:] {                //@loop
        a, b := hi*x, lo*x                      //@cand
        hi = max(x, a, b)                       //@upd
        lo = min(x, a, b)                       //@upd
        best = max(best, hi)                    //@best
    }
    return best                                 //@ret
}
`,
  },
  quiz: [
    { q: 'Before the next value, hi = 5 and lo = -10. The next value is -3. What is the new hi?',
      options: ['-3', '30', '-15', '5'],
      answer: 1, why: 'Candidates are -3, 5 × -3 = -15 and -10 × -3 = 30. The old minimum times a negative becomes the new maximum.' },
    { q: 'nums = [-2, 0, -1]. What is the maximum product?',
      options: ['2', '-1', '0', '-2'],
      answer: 2, why: 'No slice without the 0 has a positive product (-2 or -1), and any slice with the 0 has product 0. So the answer is 0.' },
  ],
  readMore: [{ title: 'Maximum Product Subarray', url: 'https://leetcode.com/problems/maximum-product-subarray/' }],
});

window.LESSONS.push({
  id: 'jump-game',
  step: 11,
  title: 'Jump Game: only the farthest reach matters',
  summary: 'Can you hop from the first index to the last, each value being your longest jump? Track the farthest index you can reach in one pass: O(n).',
  height: 460,
  groups: [{ id: 'g-n', label: 'nums: longest jump from i', x: 180, y: 50, w: 600, h: 110 }],
  nodes: [
    { id: 'c0', label: '2', tag: '0', kind: 'cell', x: 230, y: 115, w: 60 },
    { id: 'c1', label: '1', tag: '1', kind: 'cell', x: 330, y: 115, w: 60 },
    { id: 'c2', label: '3', tag: '2', kind: 'cell', x: 430, y: 115, w: 60 },
    { id: 'c3', label: '0', tag: '3', kind: 'cell', x: 530, y: 115, w: 60 },
    { id: 'c4', label: '0', tag: '4', kind: 'cell', x: 630, y: 115, w: 60 },
    { id: 'c5', label: '1', tag: '5', kind: 'cell', x: 730, y: 115, w: 60 },
    { id: 'naive', label: 'Try every path', sub: 'from each index, try every jump length: exponential', kind: 'note', x: 480, y: 380, w: 280, hide: 1 },
    { id: 'reach', label: 'reach', sub: 'reach = 0', kind: 'data', icon: 'box', x: 280, y: 380, w: 180, appear: 1 },
    { id: 'stuck', label: 'If i > reach', sub: '[3, 2, 1, 0, 4]: reach stops at 3, index 4 is out → false', kind: 'note', x: 590, y: 380, w: 280, appear: 4, hide: 5 },
    { id: 'ans', label: 'answer', sub: 'true', kind: 'metric', icon: 'check', x: 720, y: 380, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'j0', from: 'c0', to: 'c2', bend: 90, appear: 1, hide: 2 },
    { id: 'j1', from: 'c1', to: 'c2', bend: 60, appear: 2, hide: 3 },
    { id: 'j2', from: 'c2', to: 'c5', bend: 150, appear: 3, hide: 4 },
    { id: 'out', from: 'reach', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: can you reach the end?',
      text: ['You start at index 0 of <code>[2, 1, 3, 0, 0, 1]</code>. Each value is the longest jump you may take from there. Can you land on the last index?',
        'The zeros are traps: stand on one and you are stuck. Trying every path <b>branches</b> at each index.'],
      focus: ['g-n', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'naive'], states: { c3: 'warn', c4: 'warn' },
      metrics: [{ label: 'All paths', value: 'exponential', tone: 'bad' }, { label: 'Goal', value: 'index 5' }] },
    { title: 'Track the farthest reachable index',
      text: ['You never need the exact path. Keep one number, <b>reach</b>: the farthest index any jump so far can land on. Every index up to it is reachable too, because jumps can be shorter.',
        'From index 0: <code>0 + 2 = 2</code>. Now <code>reach = 2</code>.'],
      focus: ['c0', 'c1', 'c2', 'j0', 'reach'], states: { c0: 'pulse', c1: 'good', c2: 'good' },
      flows: [{ edge: 'j0', label: '+2', tone: 'good' }], subs: { reach: 'reach = 2' }, code: ['init', 'loop', 'reach'] },
    { title: 'Index 1 adds nothing',
      text: ['Index 1 is within reach, so you could stand there. <code>1 + 1 = 2</code> does not beat 2: <code>reach</code> stays <code>2</code>.',
        'Each index only asks: is it <b>inside</b> the reach, and does it push the reach further?'],
      focus: ['c1', 'c2', 'j1', 'reach'], states: { c1: 'pulse', c2: 'good' },
      flows: [{ edge: 'j1', label: '+1', tone: 'info' }], code: ['stuck', 'reach'] },
    { title: 'Index 2 jumps over the zeros',
      text: ['<code>2 + 3 = 5</code>: <code>reach = 5</code>, the last index. The zeros at 3 and 4 never stop you, because some earlier index <b>jumps past</b> them.',
        'The loop runs on through 3, 4 and 5, all within reach.'],
      focus: ['c2', 'c3', 'c4', 'c5', 'j2', 'reach'], states: { c2: 'pulse', c3: 'good', c4: 'good', c5: 'good' },
      flows: [{ edge: 'j2', label: '+3', tone: 'good' }], subs: { reach: 'reach = 5' },
      callout: { node: 'c5', text: 'reach 5 ≥ last index', below: false }, code: 'reach' },
    { title: 'When the reach runs out',
      text: ['If the loop meets an index <code>i</code> greater than <code>reach</code>, nothing can land there, or anywhere after it. <b>Return false</b>.',
        'In <code>[3, 2, 1, 0, 4]</code> every jump ends by index 3, a zero, so index 4 is out of reach.'],
      focus: ['stuck', 'reach'], states: { stuck: 'bad' }, code: 'stuck' },
    { title: 'Greedy, one pass',
      text: ['The loop finished without getting stuck: <code>true</code>. Time O(n), space O(1).',
        'A DP table of "can I reach i?" would cost O(n²). This is the <b>greedy</b> special case: one number summarizes every earlier choice.'],
      focus: ['reach', 'ans', 'out'], states: { ans: 'good', c0: 'good', c1: 'good', c2: 'good', c3: 'good', c4: 'good', c5: 'good' },
      flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: '"Can I reach the end?" → carry the farthest reach; fail only when an index lies beyond it.' },
  ],
  code: {
    py: `
class Solution:
    def canJump(self, nums: List[int]) -> bool:
        reach = 0                            #@init
        for i, x in enumerate(nums):         #@loop
            if i > reach:                    #@stuck
                return False                 #@stuck
            reach = max(reach, i + x)        #@reach
        return True                          #@ret
`,
    ts: `
function canJump(nums: number[]): boolean {
  let reach = 0;                             //@init
  for (let i = 0; i < nums.length; i++) {    //@loop
    if (i > reach) return false;             //@stuck
    reach = Math.max(reach, i + nums[i]);    //@reach
  }
  return true;                               //@ret
}
`,
    js: `
var canJump = function (nums) {
  let reach = 0;                             //@init
  for (let i = 0; i < nums.length; i++) {    //@loop
    if (i > reach) return false;             //@stuck
    reach = Math.max(reach, i + nums[i]);    //@reach
  }
  return true;                               //@ret
};
`,
    java: `
class Solution {
    public boolean canJump(int[] nums) {
        int reach = 0;                               //@init
        for (int i = 0; i < nums.length; i++) {      //@loop
            if (i > reach) return false;             //@stuck
            reach = Math.max(reach, i + nums[i]);    //@reach
        }
        return true;                                 //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    bool canJump(vector<int>& nums) {
        int reach = 0;                               //@init
        for (int i = 0; i < nums.size(); i++) {      //@loop
            if (i > reach) return false;             //@stuck
            reach = max(reach, i + nums[i]);         //@reach
        }
        return true;                                 //@ret
    }
};
`,
    go: `
func canJump(nums []int) bool {
    reach := 0                  //@init
    for i, x := range nums {    //@loop
        if i > reach {          //@stuck
            return false        //@stuck
        }
        reach = max(reach, i+x) //@reach
    }
    return true                 //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [1, 0, 2]. What happens?',
      options: ['true: 2 is a big jump', 'false: at index 2, i = 2 > reach = 1', 'true: index 1 is within reach', 'false: the array contains a zero'],
      answer: 1, why: 'reach becomes 1 at index 0, stays 1 at index 1 (a zero), and index 2 lies beyond it. A zero only hurts if nothing jumps past it.' },
    { q: 'Why is it safe to forget which exact jumps got you to reach?',
      options: ['Because every index up to reach is reachable, so only the boundary matters', 'Because jumps are always of maximum length', 'Because the array is sorted', 'It is not safe; you need backtracking'],
      answer: 0, why: 'You may jump shorter than the value, so the reachable set is always a prefix [0..reach]. One number describes it.' },
  ],
  readMore: [{ title: 'Jump Game', url: 'https://leetcode.com/problems/jump-game/' }],
});

window.LESSONS.push({
  id: 'decode-ways',
  step: 11,
  title: 'Decode Ways: the last piece is one digit or two',
  summary: 'How many ways can a digit string be read as letters (1 = A … 26 = Z)? Count by the last piece, like Climbing Stairs with rules: O(n).',
  height: 440,
  groups: [
    { id: 'g-s', label: 's', x: 240, y: 30, w: 480, h: 110 },
    { id: 'g-dp', label: 'dp[i]: ways to decode the first i digits', x: 180, y: 190, w: 600, h: 110, appear: 1 },
  ],
  nodes: [
    { id: 's0', label: '2', tag: '0', kind: 'cell', x: 290, y: 95, w: 60 },
    { id: 's1', label: '2', tag: '1', kind: 'cell', x: 410, y: 95, w: 60 },
    { id: 's2', label: '6', tag: '2', kind: 'cell', x: 530, y: 95, w: 60 },
    { id: 's3', label: '1', tag: '3', kind: 'cell', x: 650, y: 95, w: 60 },
    { id: 'd0', label: '1', tag: '0', kind: 'cell', x: 230, y: 255, w: 60, appear: 1 },
    { id: 'd1', label: '1', tag: '1', kind: 'cell', x: 350, y: 255, w: 60, appear: 1 },
    { id: 'q2', label: '?', tag: '2', kind: 'cell', x: 470, y: 255, w: 60, appear: 1, hide: 2 },
    { id: 'q3', label: '?', tag: '3', kind: 'cell', x: 590, y: 255, w: 60, appear: 1, hide: 3 },
    { id: 'q4', label: '?', tag: '4', kind: 'cell', x: 710, y: 255, w: 60, appear: 1, hide: 4 },
    { id: 'd2', label: '2', tag: '2', kind: 'cell', x: 470, y: 255, w: 60, appear: 2 },
    { id: 'd3', label: '3', tag: '3', kind: 'cell', x: 590, y: 255, w: 60, appear: 3 },
    { id: 'd4', label: '3', tag: '4', kind: 'cell', x: 710, y: 255, w: 60, appear: 4 },
    { id: 'reads', label: 'Readings of 2261', sub: 'B B F A · V F A · B Z A', kind: 'note', x: 480, y: 380, w: 260, hide: 1 },
    { id: 'ans', label: 'answer', sub: 'dp[4] = 3', kind: 'metric', icon: 'check', x: 710, y: 385, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'o2', from: 'd1', to: 'd2', bend: 60, appear: 2, hide: 3 },
    { id: 't2', from: 'd0', to: 'd2', bend: 120, appear: 2, hide: 3 },
    { id: 'o3', from: 'd2', to: 'd3', bend: 60, appear: 3, hide: 4 },
    { id: 't3', from: 'd1', to: 'd3', bend: 120, appear: 3, hide: 4 },
    { id: 'o4', from: 'd3', to: 'd4', bend: 60, appear: 4, hide: 5 },
    { id: 't4', from: 'd2', to: 'd4', bend: 120, dashed: true, appear: 4, hide: 5 },
    { id: 'out', from: 'd4', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: how many readings?',
      text: ['Letters are coded <code>A = 1</code> … <code>Z = 26</code>. The message <code>"2261"</code> can be read as <code>2 2 6 1</code>, <code>22 6 1</code> or <code>2 26 1</code>: 3 ways.',
        'Trying every split <b>branches</b> twice at almost every digit, so it grows exponentially.'],
      focus: ['g-s', 's0', 's1', 's2', 's3', 'reads'],
      metrics: [{ label: 'Readings', value: '3' }, { label: 'Brute force', value: 'exponential', tone: 'bad' }] },
    { title: 'Count by the last piece',
      text: ['Let <b>dp[i]</b> be the ways to decode the first <code>i</code> digits. The last piece is one digit (any but <code>0</code>), adding <code>dp[i − 1]</code>, or two digits from <code>10</code> to <code>26</code>, adding <code>dp[i − 2]</code>.',
        '<code>dp[0] = 1</code> (empty string), <code>dp[1] = 1</code>.'],
      focus: ['g-dp', 'd0', 'd1', 'q2', 'q3', 'q4', 's0'], states: { d0: 'good', d1: 'good' }, code: ['init', 'loop', 'one'] },
    { title: 'dp[2]: "2" and "22" both work',
      text: ['Last piece <code>2</code> → <code>dp[1] = 1</code>. Last piece <code>22</code> (V) → <code>dp[0] = 1</code>.',
        '<code>dp[2] = 1 + 1 = 2</code>. Exactly Climbing Stairs, as long as both <b>pieces are valid</b>.'],
      focus: ['s1', 'd0', 'd1', 'd2', 'o2', 't2'], states: { s1: 'pulse', d2: 'good' },
      flows: [{ edge: 'o2', label: '"2": 1', tone: 'info' }, { edge: 't2', label: '"22": 1', tone: 'info' }],
      code: ['one', 'two'] },
    { title: 'dp[3]: "6" and "26"',
      text: ['Last piece <code>6</code> → <code>dp[2] = 2</code>. Last piece <code>26</code> (Z) → <code>dp[1] = 1</code>.',
        '<code>dp[3] = 2 + 1 = 3</code>. <code>26</code> is the largest <b>two-digit</b> code that counts.'],
      focus: ['s2', 'd1', 'd2', 'd3', 'o3', 't3'], states: { s2: 'pulse', d3: 'good' },
      flows: [{ edge: 'o3', label: '"6": 2', tone: 'info' }, { edge: 't3', label: '"26": 1', tone: 'info' }],
      code: ['one', 'two'] },
    { title: 'dp[4]: "61" is not a letter',
      text: ['Last piece <code>1</code> → <code>dp[3] = 3</code>. Last piece <code>61</code> is above 26, so that path adds <b>nothing</b>.',
        '<code>dp[4] = 3</code>. A <code>0</code> works the same way: it can never stand alone, only as the end of <code>10</code> or <code>20</code>.'],
      focus: ['s3', 'd2', 'd3', 'd4', 'o4', 't4'], states: { s3: 'pulse', d4: 'good' },
      flows: [{ edge: 'o4', label: '"1": 3', tone: 'good' }, { edge: 't4', label: '"61": ✗', tone: 'bad' }],
      callout: { node: 's3', text: '61 > 26: no letter', below: false }, code: ['one', 'two'] },
    { title: 'Read the last cell',
      text: ['Return <code>dp[4] = 3</code>. Time O(n), one or two checks per digit. Space O(n) for the table, or O(1) keeping just the last two cells.',
        'Same <b>recurrence</b> as Climbing Stairs; each step is allowed only if its piece is a valid code.'],
      focus: ['d4', 'ans', 'out'], states: { ans: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n) → O(1)', tone: 'info' }],
      code: 'ret', takeaway: 'Counting splits of a string → dp[i] adds dp[i − len] for every valid last piece.' },
  ],
  code: {
    py: `
class Solution:
    def numDecodings(self, s: str) -> int:
        n = len(s)
        dp = [1] + [0] * n                               #@init
        for i in range(1, n + 1):                        #@loop
            if s[i - 1] != '0':                          #@one
                dp[i] += dp[i - 1]                       #@one
            if i > 1 and '10' <= s[i - 2:i] <= '26':     #@two
                dp[i] += dp[i - 2]                       #@two
        return dp[n]                                     #@ret
`,
    ts: `
function numDecodings(s: string): number {
  const n = s.length;
  const dp: number[] = new Array(n + 1).fill(0);   //@init
  dp[0] = 1;                                       //@init
  for (let i = 1; i <= n; i++) {                   //@loop
    if (s[i - 1] !== '0') dp[i] += dp[i - 1];      //@one
    const two = Number(s.slice(i - 2, i));         //@two
    if (i > 1 && two >= 10 && two <= 26) dp[i] += dp[i - 2];   //@two
  }
  return dp[n];                                    //@ret
}
`,
    js: `
var numDecodings = function (s) {
  const n = s.length;
  const dp = new Array(n + 1).fill(0);             //@init
  dp[0] = 1;                                       //@init
  for (let i = 1; i <= n; i++) {                   //@loop
    if (s[i - 1] !== '0') dp[i] += dp[i - 1];      //@one
    const two = Number(s.slice(i - 2, i));         //@two
    if (i > 1 && two >= 10 && two <= 26) dp[i] += dp[i - 2];   //@two
  }
  return dp[n];                                    //@ret
};
`,
    java: `
class Solution {
    public int numDecodings(String s) {
        int n = s.length();
        int[] dp = new int[n + 1];                         //@init
        dp[0] = 1;                                         //@init
        for (int i = 1; i <= n; i++) {                     //@loop
            if (s.charAt(i - 1) != '0') dp[i] += dp[i - 1];   //@one
            if (i > 1) {                                   //@two
                int two = Integer.parseInt(s.substring(i - 2, i));   //@two
                if (two >= 10 && two <= 26) dp[i] += dp[i - 2];      //@two
            }
        }
        return dp[n];                                      //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int numDecodings(string s) {
        int n = s.size();
        vector<int> dp(n + 1, 0);                          //@init
        dp[0] = 1;                                         //@init
        for (int i = 1; i <= n; i++) {                     //@loop
            if (s[i - 1] != '0') dp[i] += dp[i - 1];       //@one
            if (i > 1) {                                   //@two
                int two = stoi(s.substr(i - 2, 2));        //@two
                if (two >= 10 && two <= 26) dp[i] += dp[i - 2];   //@two
            }
        }
        return dp[n];                                      //@ret
    }
};
`,
    go: `
func numDecodings(s string) int {
    n := len(s)
    dp := make([]int, n+1)                                      //@init
    dp[0] = 1                                                   //@init
    for i := 1; i <= n; i++ {                                   //@loop
        if s[i-1] != '0' { dp[i] += dp[i-1] }                   //@one
        if i > 1 && s[i-2:i] >= "10" && s[i-2:i] <= "26" {      //@two
            dp[i] += dp[i-2]                                    //@two
        }
    }
    return dp[n]                                                //@ret
}
`,
  },
  quiz: [
    { q: 's = "106". How many ways?',
      options: ['2', '0', '1', '3'],
      answer: 2, why: 'The 0 cannot stand alone, so it must pair as "10"; then "6". Only 10 6 (J F) works. "1 06" fails: 06 is not a code.' },
    { q: 's = "1111". How many ways?',
      options: ['4', '5', '8', '3'],
      answer: 1, why: 'Every one- and two-digit piece is valid, so it is exactly Climbing Stairs: 1, 1, 2, 3, 5.' },
  ],
  readMore: [{ title: 'Decode Ways', url: 'https://leetcode.com/problems/decode-ways/' }],
});
