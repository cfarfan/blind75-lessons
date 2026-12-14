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
