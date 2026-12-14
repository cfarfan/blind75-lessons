// Step 12: Dynamic Programming II
window.LESSONS.push({
  id: 'coin-change',
  step: 12,
  title: 'Coin Change: build every amount from smaller ones',
  summary: 'Fewest coins that make an amount? Greedy can be wrong; a table over all amounts 0..n gets it right in O(n × coins).',
  height: 420,
  groups: [{ id: 'g-dp', label: 'dp[a]: fewest coins for amount a', x: 170, y: 40, w: 620, h: 120, appear: 1 }],
  nodes: [
    { id: 'v0', label: '0', tag: '0', kind: 'cell', x: 220, y: 110, w: 56, appear: 1 },
    { id: 'p1', label: '∞', tag: '1', kind: 'cell', x: 306, y: 110, w: 56, appear: 1, hide: 2 },
    { id: 'p2', label: '∞', tag: '2', kind: 'cell', x: 392, y: 110, w: 56, appear: 1, hide: 2 },
    { id: 'p3', label: '∞', tag: '3', kind: 'cell', x: 478, y: 110, w: 56, appear: 1, hide: 2 },
    { id: 'p4', label: '∞', tag: '4', kind: 'cell', x: 564, y: 110, w: 56, appear: 1, hide: 3 },
    { id: 'p5', label: '∞', tag: '5', kind: 'cell', x: 650, y: 110, w: 56, appear: 1, hide: 3 },
    { id: 'p6', label: '∞', tag: '6', kind: 'cell', x: 736, y: 110, w: 56, appear: 1, hide: 4 },
    { id: 'v1', label: '1', tag: '1', kind: 'cell', x: 306, y: 110, w: 56, appear: 2 },
    { id: 'v2', label: '2', tag: '2', kind: 'cell', x: 392, y: 110, w: 56, appear: 2 },
    { id: 'v3', label: '1', tag: '3', kind: 'cell', x: 478, y: 110, w: 56, appear: 2 },
    { id: 'v4', label: '1', tag: '4', kind: 'cell', x: 564, y: 110, w: 56, appear: 3 },
    { id: 'v5', label: '2', tag: '5', kind: 'cell', x: 650, y: 110, w: 56, appear: 3 },
    { id: 'v6', label: '2', tag: '6', kind: 'cell', x: 736, y: 110, w: 56, appear: 4 },
    { id: 'coins', label: 'coins', sub: '[1, 3, 4]', kind: 'data', icon: 'box', x: 180, y: 330, w: 170 },
    { id: 'greedy', label: 'Greedy: biggest first', sub: '6 = 4 + 1 + 1 → 3 coins', kind: 'note', x: 480, y: 330, w: 230, hide: 2 },
    { id: 'ans', label: 'answer', sub: 'dp[6] = 2', kind: 'metric', icon: 'check', x: 790, y: 330, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'e5', from: 'v5', to: 'v6', bend: 75, appear: 4, hide: 5 },
    { id: 'e3', from: 'v3', to: 'v6', bend: 125, appear: 4, hide: 5 },
    { id: 'e2', from: 'v2', to: 'v6', bend: 175, appear: 4, hide: 5 },
    { id: 'out', from: 'v6', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: fewest coins for 6',
      text: ['Coins <code>[1, 3, 4]</code>, any number of each. What is the fewest coins that add up to <code>6</code>? Return <code>-1</code> if no mix works.',
        'Taking the biggest coin first gives <code>4 + 1 + 1</code>: 3 coins. But <code>3 + 3</code> needs only 2. <b>Greedy fails</b>, and trying every mix grows exponentially.'],
      focus: ['coins', 'greedy'], states: { greedy: 'bad' },
      metrics: [{ label: 'Greedy', value: '3 coins', tone: 'bad' }, { label: 'Best', value: '2 coins', tone: 'good' }] },
    { title: 'A table over every amount',
      text: ['Solve the smaller amounts first. Let <b>dp[a]</b> be the fewest coins for amount <code>a</code>.',
        '<code>dp[0] = 0</code>: zero coins make zero. Every other cell starts at <code>∞</code>, meaning "not reachable yet".'],
      focus: ['g-dp', 'v0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6'], states: { v0: 'good' }, code: 'init' },
    { title: 'Each amount picks its last coin',
      text: ['For amount <code>a</code>, try each coin <code>c</code> as the last one: <code>dp[a − c] + 1</code>. Keep the minimum.',
        '<code>dp[1] = 1</code>, <code>dp[2] = 2</code>. For 3, coin 3 gives <code>dp[0] + 1 = 1</code>, beating <code>dp[2] + 1 = 3</code>.'],
      focus: ['v1', 'v2', 'v3'], states: { v3: 'pulse' }, code: ['loop', 'coin', 'relax'],
      callout: { node: 'v3', text: 'min(dp[2]+1, dp[0]+1) = 1', below: true } },
    { title: 'Amounts 4 and 5',
      text: ['Coin 4 makes 4 in one go: <code>dp[4] = 1</code>.',
        'For 5: <code>dp[4] + 1 = 2</code>, <code>dp[2] + 1 = 3</code>, <code>dp[1] + 1 = 2</code>. The minimum is <code>dp[5] = 2</code>. Each cell only reads cells to its left, which are already <b>final</b>.'],
      focus: ['v4', 'v5'], states: { v4: 'good', v5: 'pulse' }, code: ['coin', 'relax'] },
    { title: 'Amount 6 looks back three ways',
      text: ['Last coin 1 → <code>dp[5] + 1 = 3</code>. Last coin 3 → <code>dp[3] + 1 = 2</code>. Last coin 4 → <code>dp[2] + 1 = 3</code>.',
        'The <b>minimum</b> is 2, through amount 3: exactly <code>3 + 3</code>, the mix greedy missed.'],
      focus: ['v6', 'v5', 'v3', 'v2', 'e5', 'e3', 'e2'], states: { v6: 'good', v3: 'good' },
      flows: [{ edge: 'e5', label: '3', tone: 'warn' }, { edge: 'e3', label: '2', tone: 'good' }, { edge: 'e2', label: '3', tone: 'warn' }],
      callout: { node: 'v6', text: 'min(3, 2, 3) = 2', below: false }, code: 'relax' },
    { title: 'Read the last cell',
      text: ['The answer is <code>dp[6] = 2</code>. If the last cell were still <code>∞</code>, no mix works: return <code>-1</code>.',
        'Time is O(amount × coins): every cell tries every coin. Space is O(amount) for the <b>table</b>.'],
      focus: ['v6', 'ans', 'out'], states: { ans: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n × k)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: 'ret', takeaway: '"Best way to reach a total" → dp over every total, each cell = min over the last choice.' },
  ],
  code: {
    py: `
class Solution:
    def coinChange(self, coins: List[int], amount: int) -> int:
        dp = [0] + [math.inf] * amount                   #@init
        for a in range(1, amount + 1):                   #@loop
            for c in coins:                              #@coin
                if c <= a:                               #@coin
                    dp[a] = min(dp[a], dp[a - c] + 1)    #@relax
        return -1 if dp[amount] == math.inf else dp[amount]   #@ret
`,
    ts: `
function coinChange(coins: number[], amount: number): number {
  const dp: number[] = new Array(amount + 1).fill(Infinity);   //@init
  dp[0] = 0;                                                   //@init
  for (let a = 1; a <= amount; a++) {                          //@loop
    for (const c of coins) {                                   //@coin
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);      //@relax
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];            //@ret
}
`,
    js: `
var coinChange = function (coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);             //@init
  dp[0] = 0;                                                   //@init
  for (let a = 1; a <= amount; a++) {                          //@loop
    for (const c of coins) {                                   //@coin
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);      //@relax
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];            //@ret
};
`,
    java: `
class Solution {
    public int coinChange(int[] coins, int amount) {
        int[] dp = new int[amount + 1];                        //@init
        Arrays.fill(dp, amount + 1);                           //@init
        dp[0] = 0;                                             //@init
        for (int a = 1; a <= amount; a++) {                    //@loop
            for (int c : coins) {                              //@coin
                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);   //@relax
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];          //@ret
    }
}
`,
  },
  quiz: [
    { q: 'Coins [1, 5, 6], amount 10. Greedy takes 6 + 1 + 1 + 1 + 1. What does the dp table return?',
      options: ['5', '2', '3', '-1'],
      answer: 1, why: 'dp[10] = dp[5] + 1 = 2 (5 + 5). The table tries every coin as the last one, so it never commits to the big coin too early.' },
    { q: 'Coins [4, 6], amount 7. What is dp[7] after the loops?',
      options: ['2', '1', 'Still ∞, so the answer is -1', '0'],
      answer: 2, why: 'Only even amounts are reachable with 4 and 6. A cell that stays at ∞ means "impossible", which you report as -1.' },
  ],
  readMore: [{ title: 'Coin Change', url: 'https://leetcode.com/problems/coin-change/' }],
});
