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
      text: ['For amount <code>a</code>, try each coin <code>c</code> as the <b>last coin</b>: <code>dp[a − c] + 1</code>. Keep the minimum.',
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
    cpp: `
class Solution {
public:
    int coinChange(vector<int>& coins, int amount) {
        vector<int> dp(amount + 1, amount + 1);                //@init
        dp[0] = 0;                                             //@init
        for (int a = 1; a <= amount; a++) {                    //@loop
            for (int c : coins) {                              //@coin
                if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1); //@relax
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];          //@ret
    }
};
`,
    go: `
func coinChange(coins []int, amount int) int {
    dp := make([]int, amount+1)                            //@init
    for i := 1; i <= amount; i++ { dp[i] = amount + 1 }    //@init
    for a := 1; a <= amount; a++ {                         //@loop
        for _, c := range coins {                          //@coin
            if c <= a { dp[a] = min(dp[a], dp[a-c]+1) }    //@relax
        }
    }
    if dp[amount] > amount { return -1 }                   //@ret
    return dp[amount]                                      //@ret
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

window.LESSONS.push({
  id: 'combination-sum-iv',
  step: 12,
  title: 'Combination Sum IV: count ordered ways by the last number',
  summary: 'How many ordered sequences of numbers add up to a target? Sum the ways to reach each smaller total, in O(target × n).',
  height: 420,
  groups: [{ id: 'g-dp', label: 'dp[t]: ordered ways to make t', x: 230, y: 40, w: 500, h: 120, appear: 1 }],
  nodes: [
    { id: 'v0', label: '1', tag: '0', kind: 'cell', x: 280, y: 110, w: 60, appear: 1 },
    { id: 'p1', label: '0', tag: '1', kind: 'cell', x: 380, y: 110, w: 60, appear: 1, hide: 2 },
    { id: 'p2', label: '0', tag: '2', kind: 'cell', x: 480, y: 110, w: 60, appear: 1, hide: 2 },
    { id: 'p3', label: '0', tag: '3', kind: 'cell', x: 580, y: 110, w: 60, appear: 1, hide: 2 },
    { id: 'p4', label: '0', tag: '4', kind: 'cell', x: 680, y: 110, w: 60, appear: 1, hide: 3 },
    { id: 'v1', label: '1', tag: '1', kind: 'cell', x: 380, y: 110, w: 60, appear: 2 },
    { id: 'v2', label: '2', tag: '2', kind: 'cell', x: 480, y: 110, w: 60, appear: 2 },
    { id: 'v3', label: '3', tag: '3', kind: 'cell', x: 580, y: 110, w: 60, appear: 2 },
    { id: 'v4', label: '6', tag: '4', kind: 'cell', x: 680, y: 110, w: 60, appear: 3 },
    { id: 'nums', label: 'nums', sub: '[1, 2, 4]', kind: 'data', icon: 'box', x: 160, y: 340, w: 170 },
    { id: 'seqs', label: 'Sequences that make 4', sub: '1+1+1+1 · 1+1+2 · 1+2+1 · 2+1+1 · 2+2 · 4', kind: 'note', x: 470, y: 340, w: 250, hide: 1 },
    { id: 'cc2', label: 'Coin Change II', sub: 'numbers outer, totals inner: {1,1,2} once → 4', kind: 'note', x: 470, y: 340, w: 250, appear: 4 },
    { id: 'ans', label: 'answer', sub: 'dp[4] = 6', kind: 'metric', icon: 'check', x: 800, y: 340, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'e3', from: 'v3', to: 'v4', bend: 70, appear: 3, hide: 4 },
    { id: 'e2', from: 'v2', to: 'v4', bend: 115, appear: 3, hide: 4 },
    { id: 'e0', from: 'v0', to: 'v4', bend: 190, appear: 3, hide: 4 },
    { id: 'out', from: 'v4', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: how many orders make 4?',
      text: ['Numbers <code>[1, 2, 4]</code>, each usable any number of times. How many sequences add up to <code>4</code>? Order counts: <code>1+1+2</code> and <code>2+1+1</code> are different.',
        'Listing every sequence works for 4, but the list grows <b>exponentially</b> with the target.'],
      focus: ['nums', 'seqs'], metrics: [{ label: 'Listing all', value: 'exponential', tone: 'bad' }] },
    { title: 'A table of ways per total',
      text: ['Let <b>dp[t]</b> be the number of ordered ways to make <code>t</code>.',
        '<code>dp[0] = 1</code>: the empty sequence is the one way to make 0. Every other total starts at <code>0</code> ways.'],
      focus: ['g-dp', 'v0', 'p1', 'p2', 'p3', 'p4'], states: { v0: 'good' }, code: 'init' },
    { title: 'Add the ways, one per last number',
      text: ['Any sequence for <code>t</code> ends in some <code>x</code>; before it comes a sequence for <code>t − x</code>. So <code>dp[t] = Σ dp[t − x]</code>: a <b>sum</b>, not a min.',
        '<code>dp[1] = 1</code>, <code>dp[2] = dp[1] + dp[0] = 2</code>, <code>dp[3] = dp[2] + dp[1] = 3</code>.'],
      focus: ['v1', 'v2', 'v3'], states: { v3: 'pulse' }, code: ['loop', 'num', 'add'],
      callout: { node: 'v3', text: 'ends in 1: dp[2] · ends in 2: dp[1]', below: true } },
    { title: 'Total 4 sums three cells',
      text: ['Ends in 1 → <code>dp[3] = 3</code> ways. Ends in 2 → <code>dp[2] = 2</code>. Ends in 4 → <code>dp[0] = 1</code>.',
        '<code>3 + 2 + 1 = 6</code>, matching the six sequences listed before. No sequence is counted twice: each has exactly one <b>last number</b>.'],
      focus: ['v4', 'v3', 'v2', 'v0', 'e3', 'e2', 'e0'], states: { v4: 'good' },
      flows: [{ edge: 'e3', label: '3', tone: 'info' }, { edge: 'e2', label: '2', tone: 'info' }, { edge: 'e0', label: '1', tone: 'info' }],
      callout: { node: 'v4', text: '3 + 2 + 1 = 6', below: false }, code: 'add' },
    { title: 'Loop order decides what you count',
      text: ['Totals outside, numbers inside: every total tries every last number, so <code>1+1+2</code> and <code>2+1+1</code> both count. That is <b>ordered</b> counting.',
        'Swap the loops (numbers outside, as in Coin Change II) and each mix is built in one fixed order: 4 combinations instead of 6.'],
      focus: ['ans', 'out', 'cc2', 'v4'], states: { ans: 'good', cc2: 'warn' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Ordered', value: '6', tone: 'good' }, { label: 'Unordered', value: '4', tone: 'warn' }], code: ['loop', 'num'] },
    { title: 'Same table as Coin Change, sum instead of min',
      text: ['Return <code>dp[target]</code>. Time is O(target × n): each total tries each number. Space is O(target).',
        'Coin Change asks for the <b>best</b> way and takes a min; this asks for <em>how many</em> and takes a sum.'],
      focus: ['v4', 'ans'], states: { ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(target × n)', tone: 'good' }, { label: 'Space', value: 'O(target)', tone: 'info' }],
      code: 'ret', takeaway: 'Count ways → dp[t] = Σ dp[t − choice]. Totals outer = ordered; choices outer = unordered.' },
  ],
  code: {
    py: `
class Solution:
    def combinationSum4(self, nums: List[int], target: int) -> int:
        dp = [1] + [0] * target              #@init
        for t in range(1, target + 1):       #@loop
            for x in nums:                   #@num
                if x <= t:                   #@num
                    dp[t] += dp[t - x]       #@add
        return dp[target]                    #@ret
`,
    ts: `
function combinationSum4(nums: number[], target: number): number {
  const dp: number[] = new Array(target + 1).fill(0);   //@init
  dp[0] = 1;                                            //@init
  for (let t = 1; t <= target; t++) {                   //@loop
    for (const x of nums) {                             //@num
      if (x <= t) dp[t] += dp[t - x];                   //@num,add
    }
  }
  return dp[target];                                    //@ret
}
`,
    js: `
var combinationSum4 = function (nums, target) {
  const dp = new Array(target + 1).fill(0);             //@init
  dp[0] = 1;                                            //@init
  for (let t = 1; t <= target; t++) {                   //@loop
    for (const x of nums) {                             //@num
      if (x <= t) dp[t] += dp[t - x];                   //@num,add
    }
  }
  return dp[target];                                    //@ret
};
`,
    java: `
class Solution {
    public int combinationSum4(int[] nums, int target) {
        int[] dp = new int[target + 1];                 //@init
        dp[0] = 1;                                      //@init
        for (int t = 1; t <= target; t++) {             //@loop
            for (int x : nums) {                        //@num
                if (x <= t) dp[t] += dp[t - x];         //@num,add
            }
        }
        return dp[target];                              //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int combinationSum4(vector<int>& nums, int target) {
        vector<unsigned int> dp(target + 1, 0);         //@init
        dp[0] = 1;                                      //@init
        for (int t = 1; t <= target; t++) {             //@loop
            for (int x : nums) {                        //@num
                if (x <= t) dp[t] += dp[t - x];         //@num,add
            }
        }
        return dp[target];                              //@ret
    }
};
`,
    go: `
func combinationSum4(nums []int, target int) int {
    dp := make([]int, target+1)                 //@init
    dp[0] = 1                                   //@init
    for t := 1; t <= target; t++ {              //@loop
        for _, x := range nums {                //@num
            if x <= t { dp[t] += dp[t-x] }      //@num,add
        }
    }
    return dp[target]                           //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [1, 2], target = 3. How many ordered sequences does this lesson\'s table return?',
      options: ['2', '4', '3', '1'],
      answer: 2, why: '1+1+1, 1+2 and 2+1. dp[3] = dp[2] + dp[1] = 2 + 1 = 3. An unordered count (Coin Change II) would give 2.' },
    { q: 'You want {1, 2} and {2, 1} to count as the same way. What do you change?',
      options: ['Use min instead of sum', 'Loop over the numbers outside and the totals inside', 'Start dp[0] at 0', 'Sort the numbers descending'],
      answer: 1, why: 'With numbers outer, each mix is built in one fixed number order, so every combination is counted once.' },
  ],
  readMore: [{ title: 'Combination Sum IV', url: 'https://leetcode.com/problems/combination-sum-iv/' }],
});

window.LESSONS.push({
  id: 'word-break',
  step: 12,
  title: 'Word Break: can each prefix be split into words?',
  summary: 'Can a string be cut into dictionary words? Mark which prefixes can, left to right; each cut checks one earlier cell and one set lookup.',
  height: 470,
  groups: [
    { id: 'g-s', label: 's', x: 220, y: 40, w: 520, h: 110 },
    { id: 'g-dp', label: 'dp[i]: prefix i splits', x: 170, y: 180, w: 620, h: 120, appear: 1 },
  ],
  nodes: [
    { id: 'c0', label: 'c', tag: '0', kind: 'cell', x: 263, y: 100, w: 56 },
    { id: 'c1', label: 'a', tag: '1', kind: 'cell', x: 349, y: 100, w: 56 },
    { id: 'c2', label: 't', tag: '2', kind: 'cell', x: 435, y: 100, w: 56 },
    { id: 'c3', label: 'd', tag: '3', kind: 'cell', x: 521, y: 100, w: 56 },
    { id: 'c4', label: 'o', tag: '4', kind: 'cell', x: 607, y: 100, w: 56 },
    { id: 'c5', label: 'g', tag: '5', kind: 'cell', x: 693, y: 100, w: 56 },
    { id: 'v0', label: 'T', tag: '0', kind: 'cell', x: 220, y: 250, w: 56, appear: 1 },
    { id: 'p1', label: 'F', tag: '1', kind: 'cell', x: 306, y: 250, w: 56, appear: 1 },
    { id: 'p2', label: 'F', tag: '2', kind: 'cell', x: 392, y: 250, w: 56, appear: 1 },
    { id: 'p3', label: 'F', tag: '3', kind: 'cell', x: 478, y: 250, w: 56, appear: 1, hide: 2 },
    { id: 'p4', label: 'F', tag: '4', kind: 'cell', x: 564, y: 250, w: 56, appear: 1 },
    { id: 'p5', label: 'F', tag: '5', kind: 'cell', x: 650, y: 250, w: 56, appear: 1, hide: 3 },
    { id: 'p6', label: 'F', tag: '6', kind: 'cell', x: 736, y: 250, w: 56, appear: 1, hide: 4 },
    { id: 'v3', label: 'T', tag: '3', kind: 'cell', x: 478, y: 250, w: 56, appear: 2 },
    { id: 'v5', label: 'T', tag: '5', kind: 'cell', x: 650, y: 250, w: 56, appear: 3 },
    { id: 'v6', label: 'T', tag: '6', kind: 'cell', x: 736, y: 250, w: 56, appear: 4 },
    { id: 'words', label: 'words', sub: '{at, cat, do, dog}', kind: 'data', icon: 'box', x: 170, y: 400, w: 190 },
    { id: 'naive', label: 'Try every cut', sub: '5 gaps → 2⁵ = 32 ways to cut', kind: 'note', x: 480, y: 400, w: 230, hide: 1 },
    { id: 'ans', label: 'answer', sub: 'dp[6] = true', kind: 'metric', icon: 'check', x: 790, y: 400, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'e03', from: 'v0', to: 'v3', bend: 110, appear: 2, hide: 3 },
    { id: 'e35', from: 'v3', to: 'v5', bend: 90, appear: 3, hide: 4 },
    { id: 'e36', from: 'v3', to: 'v6', bend: 120, appear: 4, hide: 5 },
    { id: 'out', from: 'v6', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: can "catdog" be cut into words?',
      text: ['Given a string and a list of words, can you cut the string into pieces that are all words? Words may repeat. Here: <code>"catdog"</code> with <code>{at, cat, do, dog}</code>.',
        'Trying every way to cut explodes: each of the 5 gaps is cut or not, so <code>2⁵</code> ways, <b>exponential</b> in general.'],
      focus: ['g-s', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'words', 'naive'], states: { naive: 'bad' },
      metrics: [{ label: 'Every cut', value: 'O(2ⁿ)', tone: 'bad' }] },
    { title: 'A table over prefixes',
      text: ['Let <b>dp[i]</b> say whether the first <code>i</code> letters can be split into words. Cuts sit between letters, so <code>dp</code> has <code>n + 1</code> cells.',
        '<code>dp[0] = true</code>: the empty prefix needs no words. Put the words in a set for O(1) lookups.'],
      focus: ['g-dp', 'v0', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'words'], states: { v0: 'good' }, code: ['set', 'init'] },
    { title: 'dp[3]: "cat" after an empty prefix',
      text: ['For each <code>i</code>, try every last cut <code>j</code>: <code>dp[i]</code> is true if <code>dp[j]</code> is true <b>and</b> <code>s[j:i]</code> is a word.',
        '<code>dp[1]</code>, <code>dp[2]</code> stay false ("c", "ca"). For 3, <code>dp[0]</code> + <code>"cat"</code> works. "at" is a word too, but <code>dp[1]</code> is false, so it does not count.'],
      focus: ['v0', 'p1', 'p2', 'v3', 'c0', 'c1', 'c2', 'e03', 'words'], states: { v3: 'good', p1: 'bad', p2: 'bad' },
      flows: [{ edge: 'e03', label: 'cat', tone: 'good' }], code: ['loop', 'split', 'check', 'mark'],
      callout: { node: 'v3', text: 'dp[0] and "cat" in words', below: false } },
    { title: 'dp[4] fails, dp[5] uses "do"',
      text: ['<code>dp[4]</code>: none of "catd", "atd", "td", "d" is a word, so it stays false.',
        '<code>dp[5]</code>: cut at 3, <code>dp[3]</code> is true and <code>"do"</code> is a word. True. Each check reads one earlier cell that is already <b>final</b>.'],
      focus: ['v3', 'p4', 'v5', 'c3', 'c4', 'e35'], states: { p4: 'bad', v5: 'good' },
      flows: [{ edge: 'e35', label: 'do', tone: 'good' }], code: ['split', 'check', 'mark'],
      callout: { node: 'v5', text: 'dp[3] and "do" in words', below: false } },
    { title: 'dp[6]: "dog" after "cat"',
      text: ['Cut at 0 gives "catdog": not a word. Cuts 1 and 2 start at false cells. Cut at 3 gives <code>"dog"</code>, and <code>dp[3]</code> is true. So <code>dp[6]</code> is true.',
        'Once one cut works the cell is true, so the inner loop can <b>break</b> early.'],
      focus: ['v3', 'v6', 'c3', 'c4', 'c5', 'e36'], states: { v6: 'good' },
      flows: [{ edge: 'e36', label: 'dog', tone: 'good' }], code: ['check', 'mark'],
      callout: { node: 'v6', text: 'dp[3] and "dog" in words', below: false } },
    { title: 'Read the last cell',
      text: ['The answer is <code>dp[n]</code>: "cat" + "dog". Time is O(n³): n² pairs <code>(j, i)</code>, each slicing and hashing up to n letters. Space is O(n) plus the <b>word set</b>.'],
      focus: ['v0', 'v3', 'v6', 'ans', 'out'], states: { ans: 'good', v0: 'good', v3: 'good', v6: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n³)', tone: 'good' }, { label: 'Space', value: 'O(n + words)', tone: 'info' }],
      code: 'ret', takeaway: 'Split a sequence into valid pieces → dp over prefixes: dp[i] = any(dp[j] and piece j..i is valid).' },
  ],
  code: {
    py: `
class Solution:
    def wordBreak(self, s: str, wordDict: List[str]) -> bool:
        words = set(wordDict)                        #@set
        dp = [True] + [False] * len(s)               #@init
        for i in range(1, len(s) + 1):               #@loop
            for j in range(i):                       #@split
                if dp[j] and s[j:i] in words:        #@check
                    dp[i] = True                     #@mark
                    break                            #@mark
        return dp[len(s)]                            #@ret
`,
    ts: `
function wordBreak(s: string, wordDict: string[]): boolean {
  const words = new Set(wordDict);                           //@set
  const dp: boolean[] = new Array(s.length + 1).fill(false); //@init
  dp[0] = true;                                              //@init
  for (let i = 1; i <= s.length; i++) {                      //@loop
    for (let j = 0; j < i; j++) {                            //@split
      if (dp[j] && words.has(s.slice(j, i))) {               //@check
        dp[i] = true;                                        //@mark
        break;                                               //@mark
      }
    }
  }
  return dp[s.length];                                       //@ret
}
`,
    js: `
var wordBreak = function (s, wordDict) {
  const words = new Set(wordDict);                           //@set
  const dp = new Array(s.length + 1).fill(false);            //@init
  dp[0] = true;                                              //@init
  for (let i = 1; i <= s.length; i++) {                      //@loop
    for (let j = 0; j < i; j++) {                            //@split
      if (dp[j] && words.has(s.slice(j, i))) {               //@check
        dp[i] = true;                                        //@mark
        break;                                               //@mark
      }
    }
  }
  return dp[s.length];                                       //@ret
};
`,
    java: `
class Solution {
    public boolean wordBreak(String s, List<String> wordDict) {
        Set<String> words = new HashSet<>(wordDict);         //@set
        int n = s.length();
        boolean[] dp = new boolean[n + 1];                   //@init
        dp[0] = true;                                        //@init
        for (int i = 1; i <= n; i++) {                       //@loop
            for (int j = 0; j < i; j++) {                    //@split
                if (dp[j] && words.contains(s.substring(j, i))) {   //@check
                    dp[i] = true;                            //@mark
                    break;                                   //@mark
                }
            }
        }
        return dp[n];                                        //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    bool wordBreak(string s, vector<string>& wordDict) {
        unordered_set<string> words(wordDict.begin(), wordDict.end());  //@set
        int n = s.size();
        vector<bool> dp(n + 1, false);                                  //@init
        dp[0] = true;                                                   //@init
        for (int i = 1; i <= n; i++) {                                  //@loop
            for (int j = 0; j < i; j++) {                               //@split
                if (dp[j] && words.count(s.substr(j, i - j))) {         //@check
                    dp[i] = true;                                       //@mark
                    break;                                              //@mark
                }
            }
        }
        return dp[n];                                                   //@ret
    }
};
`,
    go: `
func wordBreak(s string, wordDict []string) bool {
    words := make(map[string]bool, len(wordDict))   //@set
    for _, w := range wordDict { words[w] = true }  //@set
    dp := make([]bool, len(s)+1)                    //@init
    dp[0] = true                                    //@init
    for i := 1; i <= len(s); i++ {                  //@loop
        for j := 0; j < i; j++ {                    //@split
            if dp[j] && words[s[j:i]] {             //@check
                dp[i] = true                        //@mark
                break                               //@mark
            }
        }
    }
    return dp[len(s)]                               //@ret
}
`,
  },
  quiz: [
    { q: 's = "sunset", words = {sun, set, sunse}. Which dp cells end up true?',
      options: ['dp[0], dp[3], dp[6]', 'dp[0], dp[3], dp[5], dp[6]', 'dp[0], dp[5], dp[6]', 'Only dp[0]'],
      answer: 1, why: 'dp[3] (sun) and dp[5] (sunse) are true; dp[6] is true via dp[3] + "set". A true cell only needs one working last cut.' },
    { q: 's = "abc", words = {bc, c}. Why is dp[3] false even though "bc" and "c" are words?',
      options: ['The set lookup is case-sensitive', 'Words cannot be reused', 'Both cuts start at a false cell: dp[1] and dp[2] are false', 'dp[0] starts false'],
      answer: 2, why: 'A piece only counts if the prefix before it can be split too. "a" and "ab" are not splittable, so no cut reaches the end.' },
  ],
  readMore: [{ title: 'Word Break', url: 'https://leetcode.com/problems/word-break/' }],
});

window.LESSONS.push({
  id: 'longest-increasing-subsequence',
  step: 12,
  title: 'Longest Increasing Subsequence: the best run ending here',
  summary: 'Longest strictly increasing subsequence? For each element, extend the best run that ends at a smaller earlier element: O(n²), or O(n log n) with patience piles.',
  height: 470,
  groups: [
    { id: 'g-nums', label: 'nums', x: 180, y: 40, w: 600, h: 110 },
    { id: 'g-dp', label: 'dp[i]: longest run ending at i', x: 180, y: 180, w: 600, h: 120, appear: 1 },
  ],
  nodes: [
    { id: 'n0', label: '2', tag: '0', kind: 'cell', x: 230, y: 100, w: 60 },
    { id: 'n1', label: '6', tag: '1', kind: 'cell', x: 330, y: 100, w: 60 },
    { id: 'n2', label: '3', tag: '2', kind: 'cell', x: 430, y: 100, w: 60 },
    { id: 'n3', label: '4', tag: '3', kind: 'cell', x: 530, y: 100, w: 60 },
    { id: 'n4', label: '1', tag: '4', kind: 'cell', x: 630, y: 100, w: 60 },
    { id: 'n5', label: '5', tag: '5', kind: 'cell', x: 730, y: 100, w: 60 },
    { id: 'd0', label: '1', tag: '0', kind: 'cell', x: 230, y: 250, w: 60, appear: 1 },
    { id: 'p1', label: '1', tag: '1', kind: 'cell', x: 330, y: 250, w: 60, appear: 1, hide: 2 },
    { id: 'p2', label: '1', tag: '2', kind: 'cell', x: 430, y: 250, w: 60, appear: 1, hide: 2 },
    { id: 'p3', label: '1', tag: '3', kind: 'cell', x: 530, y: 250, w: 60, appear: 1, hide: 2 },
    { id: 'd4', label: '1', tag: '4', kind: 'cell', x: 630, y: 250, w: 60, appear: 1 },
    { id: 'p5', label: '1', tag: '5', kind: 'cell', x: 730, y: 250, w: 60, appear: 1, hide: 3 },
    { id: 'v1', label: '2', tag: '1', kind: 'cell', x: 330, y: 250, w: 60, appear: 2 },
    { id: 'v2', label: '2', tag: '2', kind: 'cell', x: 430, y: 250, w: 60, appear: 2 },
    { id: 'v3', label: '3', tag: '3', kind: 'cell', x: 530, y: 250, w: 60, appear: 2 },
    { id: 'v5', label: '4', tag: '5', kind: 'cell', x: 730, y: 250, w: 60, appear: 3 },
    { id: 'naive', label: 'Try every subsequence', sub: '2⁶ = 64 to check', kind: 'note', x: 480, y: 400, w: 240, hide: 1 },
    { id: 'pat', label: 'Patience: tails', sub: '[2] [2,6] [2,3] [2,3,4] [1,3,4] [1,3,4,5]', kind: 'note', x: 400, y: 400, w: 300, appear: 5 },
    { id: 'ans', label: 'answer', sub: 'max(dp) = 4', kind: 'metric', icon: 'check', x: 790, y: 400, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'e23', from: 'v2', to: 'v3', bend: 120, appear: 2, hide: 3 },
    { id: 'e35', from: 'v3', to: 'v5', bend: 90, appear: 3, hide: 4 },
    { id: 'out', from: 'v5', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: longest rising subsequence',
      text: ['Pick elements of <code>[2, 6, 3, 4, 1, 5]</code> in order, skipping any you like, so each is bigger than the last. How long can that be? Here <code>2, 3, 4, 5</code>: 4.',
        'Checking every <b>subsequence</b> means 2ⁿ choices of keep or skip.'],
      focus: ['g-nums', 'n0', 'n1', 'n2', 'n3', 'n4', 'n5', 'naive'], states: { naive: 'bad', n0: 'good', n2: 'good', n3: 'good', n5: 'good' },
      metrics: [{ label: 'Every subsequence', value: 'O(2ⁿ)', tone: 'bad' }] },
    { title: 'Ask a smaller question per element',
      text: ['Let <b>dp[i]</b> be the length of the longest increasing subsequence that <em>ends at</em> <code>nums[i]</code>.',
        'Every element alone is a run of length 1, so every cell starts at <code>1</code>.'],
      focus: ['g-dp', 'd0', 'p1', 'p2', 'p3', 'd4', 'p5'], code: 'init' },
    { title: 'Extend the best smaller one before you',
      text: ['For <code>i</code>, look at every earlier <code>j</code> with <code>nums[j] &lt; nums[i]</code>: you can append <code>nums[i]</code> to that run. Take the best, <code>dp[j] + 1</code>.',
        '6 extends 2 → 2. 3 extends 2 → 2 (6 is too big). 4 extends 2 or 3; <b>the best</b> is 3\'s run: <code>2 + 1 = 3</code>.'],
      focus: ['v1', 'v2', 'v3', 'n0', 'n1', 'n2', 'n3', 'e23'], states: { v3: 'good', n3: 'pulse' },
      flows: [{ edge: 'e23', label: '2+1', tone: 'good' }], code: ['loop', 'prev', 'extend'],
      callout: { node: 'v3', text: 'max(dp[0], dp[2]) + 1 = 3', below: false } },
    { title: '1 starts over, 5 extends 4',
      text: ['1 is smaller than everything before it, so <code>dp[4]</code> stays 1.',
        '5 is bigger than 2, 3, 4 and 1. The best of those runs is <code>dp[3] = 3</code> (2, 3, 4), so <code>dp[5] = 4</code>. Each cell only reads cells to its left, already <b>final</b>.'],
      focus: ['d4', 'v3', 'v5', 'n4', 'n5', 'e35'], states: { v5: 'good', n5: 'pulse' },
      flows: [{ edge: 'e35', label: '3+1', tone: 'good' }], code: ['prev', 'extend'],
      callout: { node: 'v5', text: 'dp[3] + 1 = 4', below: false } },
    { title: 'The answer is the max of the table',
      text: ['The longest run can end anywhere, not only at the last element. So the answer is <code>max(dp) = 4</code>, not <code>dp[n − 1]</code>.',
        'With <code>[1, 2, 3, 0]</code> the last cell is 1 but the answer is 3. That is the <b>ending-here</b> trap.'],
      focus: ['g-dp', 'd0', 'v1', 'v2', 'v3', 'd4', 'v5', 'ans', 'out'], states: { ans: 'good', v5: 'good' },
      flows: [{ edge: 'out', tone: 'good' }], code: 'ret' },
    { title: 'O(n²), and a faster trick',
      text: ['Two nested loops: O(n²) time, O(n) space. For big inputs, <b>patience sorting</b> keeps <code>tails[k]</code> = smallest end of a run of length <code>k + 1</code>; each number replaces the first tail ≥ it (binary search) or is appended. Length of tails = answer: O(n log n).'],
      focus: ['pat', 'ans'], states: { pat: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n²)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }, { label: 'Patience', value: 'O(n log n)', tone: 'info' }],
      takeaway: '"Longest/best subsequence" → dp[i] = best answer that ENDS at i; the result is the max over all i.' },
  ],
  code: {
    py: `
class Solution:
    def lengthOfLIS(self, nums: List[int]) -> int:
        dp = [1] * len(nums)                           #@init
        for i in range(len(nums)):                     #@loop
            for j in range(i):                         #@prev
                if nums[j] < nums[i]:                  #@prev
                    dp[i] = max(dp[i], dp[j] + 1)      #@extend
        return max(dp)                                 #@ret
`,
    ts: `
function lengthOfLIS(nums: number[]): number {
  const dp: number[] = new Array(nums.length).fill(1);   //@init
  for (let i = 0; i < nums.length; i++) {                //@loop
    for (let j = 0; j < i; j++) {                        //@prev
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);   //@prev,extend
    }
  }
  return Math.max(...dp);                                //@ret
}
`,
    js: `
var lengthOfLIS = function (nums) {
  const dp = new Array(nums.length).fill(1);             //@init
  for (let i = 0; i < nums.length; i++) {                //@loop
    for (let j = 0; j < i; j++) {                        //@prev
      if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);   //@prev,extend
    }
  }
  return Math.max(...dp);                                //@ret
};
`,
    java: `
class Solution {
    public int lengthOfLIS(int[] nums) {
        int[] dp = new int[nums.length];                 //@init
        Arrays.fill(dp, 1);                              //@init
        for (int i = 0; i < nums.length; i++) {          //@loop
            for (int j = 0; j < i; j++) {                //@prev
                if (nums[j] < nums[i]) dp[i] = Math.max(dp[i], dp[j] + 1);   //@prev,extend
            }
        }
        return Arrays.stream(dp).max().getAsInt();       //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int lengthOfLIS(vector<int>& nums) {
        vector<int> dp(nums.size(), 1);                  //@init
        for (int i = 0; i < nums.size(); i++) {          //@loop
            for (int j = 0; j < i; j++) {                //@prev
                if (nums[j] < nums[i]) dp[i] = max(dp[i], dp[j] + 1);   //@prev,extend
            }
        }
        return *max_element(dp.begin(), dp.end());       //@ret
    }
};
`,
    go: `
func lengthOfLIS(nums []int) int {
    dp := make([]int, len(nums))                    //@init
    for i := range dp { dp[i] = 1 }                 //@init
    for i := 0; i < len(nums); i++ {                //@loop
        for j := 0; j < i; j++ {                    //@prev
            if nums[j] < nums[i] {                  //@prev
                dp[i] = max(dp[i], dp[j]+1)         //@extend
            }
        }
    }
    best := 0                                       //@ret
    for _, v := range dp { best = max(best, v) }    //@ret
    return best                                     //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [5, 1, 6, 2, 3]. What is the dp table, and the answer?',
      options: ['[1, 1, 2, 2, 3] → 3', '[1, 1, 2, 2, 2] → 2', '[1, 2, 3, 4, 5] → 5', '[1, 1, 2, 1, 2] → 2'],
      answer: 0, why: '6 extends 5 or 1 → 2; 2 extends 1 → 2; 3 extends 2 (run 1, 2) → 3. The answer is the max cell.' },
    { q: 'nums = [3, 4, 5, 1]. Why is returning dp[n − 1] wrong?',
      options: ['dp[3] is 4, too big', 'Ties must be counted', 'dp is filled right to left', 'dp[3] = 1, but the longest run (3, 4, 5) ends earlier, at index 2'],
      answer: 3, why: 'dp[i] only describes runs that END at i. The best run can end anywhere, so take the max over the table.' },
  ],
  readMore: [{ title: 'Longest Increasing Subsequence', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' }],
});

window.LESSONS.push({
  id: 'unique-paths',
  step: 12,
  title: 'Unique Paths: every cell = paths from above + paths from the left',
  summary: 'How many right/down paths cross an m × n grid? Each cell is reached only from above or from the left, so a 2-D table adds them up in O(m × n).',
  height: 460,
  groups: [{ id: 'g-dp', label: 'dp[r][c]: paths to cell (r, c)', x: 210, y: 40, w: 480, h: 330 }],
  nodes: [
    { id: 'q00', label: '·', tag: '0,0', kind: 'cell', x: 270, y: 110, w: 64, hide: 1 },
    { id: 'q01', label: '·', tag: '0,1', kind: 'cell', x: 390, y: 110, w: 64, hide: 1 },
    { id: 'q02', label: '·', tag: '0,2', kind: 'cell', x: 510, y: 110, w: 64, hide: 1 },
    { id: 'q03', label: '·', tag: '0,3', kind: 'cell', x: 630, y: 110, w: 64, hide: 1 },
    { id: 'q10', label: '·', tag: '1,0', kind: 'cell', x: 270, y: 210, w: 64, hide: 1 },
    { id: 'q11', label: '·', tag: '1,1', kind: 'cell', x: 390, y: 210, w: 64, hide: 2 },
    { id: 'q12', label: '·', tag: '1,2', kind: 'cell', x: 510, y: 210, w: 64, hide: 2 },
    { id: 'q13', label: '·', tag: '1,3', kind: 'cell', x: 630, y: 210, w: 64, hide: 2 },
    { id: 'q20', label: '·', tag: '2,0', kind: 'cell', x: 270, y: 310, w: 64, hide: 1 },
    { id: 'q21', label: '·', tag: '2,1', kind: 'cell', x: 390, y: 310, w: 64, hide: 3 },
    { id: 'q22', label: '·', tag: '2,2', kind: 'cell', x: 510, y: 310, w: 64, hide: 3 },
    { id: 'q23', label: '·', tag: '2,3', kind: 'cell', x: 630, y: 310, w: 64, hide: 3 },
    { id: 'r00', label: '1', tag: '0,0', kind: 'cell', x: 270, y: 110, w: 64, appear: 1 },
    { id: 'r01', label: '1', tag: '0,1', kind: 'cell', x: 390, y: 110, w: 64, appear: 1 },
    { id: 'r02', label: '1', tag: '0,2', kind: 'cell', x: 510, y: 110, w: 64, appear: 1 },
    { id: 'r03', label: '1', tag: '0,3', kind: 'cell', x: 630, y: 110, w: 64, appear: 1 },
    { id: 'r10', label: '1', tag: '1,0', kind: 'cell', x: 270, y: 210, w: 64, appear: 1 },
    { id: 'r20', label: '1', tag: '2,0', kind: 'cell', x: 270, y: 310, w: 64, appear: 1 },
    { id: 'r11', label: '2', tag: '1,1', kind: 'cell', x: 390, y: 210, w: 64, appear: 2 },
    { id: 'r12', label: '3', tag: '1,2', kind: 'cell', x: 510, y: 210, w: 64, appear: 2 },
    { id: 'r13', label: '4', tag: '1,3', kind: 'cell', x: 630, y: 210, w: 64, appear: 2 },
    { id: 'r21', label: '3', tag: '2,1', kind: 'cell', x: 390, y: 310, w: 64, appear: 3 },
    { id: 'r22', label: '6', tag: '2,2', kind: 'cell', x: 510, y: 310, w: 64, appear: 3 },
    { id: 'r23', label: '10', tag: '2,3', kind: 'cell', x: 630, y: 310, w: 64, appear: 3 },
    { id: 'rule', label: 'Moves', sub: 'only → or ↓', kind: 'note', x: 105, y: 210, w: 160 },
    { id: 'ans', label: 'answer', sub: 'dp[2][3] = 10', kind: 'metric', icon: 'check', x: 835, y: 310, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'a11', from: 'r01', to: 'r11', appear: 2, hide: 3 },
    { id: 'b11', from: 'r10', to: 'r11', appear: 2, hide: 3 },
    { id: 'a23', from: 'r13', to: 'r23', appear: 3, hide: 4 },
    { id: 'b23', from: 'r22', to: 'r23', appear: 3, hide: 4 },
    { id: 'out', from: 'r23', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: how many routes across a 3 × 4 grid?',
      text: ['A robot starts at the top-left cell of a grid with <code>m = 3</code> rows and <code>n = 4</code> columns. It moves only right or down. How many different routes reach the bottom-right cell?',
        'Walking every route by <b>recursion</b> branches twice per move: exponential without remembering results.'],
      focus: ['g-dp', 'q00', 'q23', 'rule'], states: { q00: 'pulse', q23: 'good' },
      metrics: [{ label: 'Try every route', value: 'O(2^(m+n))', tone: 'bad' }] },
    { title: 'The edges have exactly one route',
      text: ['Let <b>dp[r][c]</b> be the number of routes to cell <code>(r, c)</code>.',
        'Cells in the top row can only be reached by going right all the way; cells in the left column by going down all the way. So they all start at <code>1</code>.'],
      focus: ['r00', 'r01', 'r02', 'r03', 'r10', 'r20'], states: { r00: 'good', r01: 'good', r02: 'good', r03: 'good', r10: 'good', r20: 'good' }, code: 'init' },
    { title: 'Add the cell above and the cell to the left',
      text: ['Every route into <code>(r, c)</code> arrives from above or from the left, never both. So <code>dp[r][c] = dp[r−1][c] + dp[r][c−1]</code>.',
        '<code>(1, 1)</code>: <code>1 + 1 = 2</code>. Then <code>(1, 2) = 1 + 2 = 3</code> and <code>(1, 3) = 1 + 3 = 4</code>. Filling <b>row by row</b> means both inputs are ready.'],
      focus: ['r01', 'r10', 'r11', 'r12', 'r13', 'a11', 'b11'], states: { r11: 'pulse' },
      flows: [{ edge: 'a11', label: '1', tone: 'info' }, { edge: 'b11', label: '1', tone: 'info' }], code: ['loop', 'add'],
      callout: { node: 'r13', text: '2 → 3 → 4 along row 1', below: false } },
    { title: 'The last row reaches 10',
      text: ['Row 2: <code>(2, 1) = 2 + 1 = 3</code>, <code>(2, 2) = 3 + 3 = 6</code>.',
        'The corner <code>(2, 3)</code> adds <code>4</code> from above and <code>6</code> from the left: <b>10 routes</b>.'],
      focus: ['r13', 'r21', 'r22', 'r23', 'a23', 'b23'], states: { r23: 'good' },
      flows: [{ edge: 'a23', label: '4', tone: 'info' }, { edge: 'b23', label: '6', tone: 'info', delay: 0.3 }], code: 'add',
      callout: { node: 'r23', text: '4 + 6 = 10', below: true } },
    { title: 'Read the corner',
      text: ['Return <code>dp[m−1][n−1] = 10</code>. Time is O(m × n): one addition per cell. Space is O(m × n), or O(n) if you keep a single <b>rolling row</b>.'],
      focus: ['r23', 'ans', 'out'], states: { ans: 'good', r23: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(m × n)', tone: 'good' }, { label: 'Space', value: 'O(m × n)', tone: 'info' }],
      code: 'ret', takeaway: 'Grid path counting → dp[r][c] = sum of the cells you can arrive from; fill in an order that has them ready.' },
  ],
  code: {
    py: `
class Solution:
    def uniquePaths(self, m: int, n: int) -> int:
        dp = [[1] * n for _ in range(m)]                     #@init
        for r in range(1, m):                                #@loop
            for c in range(1, n):                            #@loop
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1]       #@add
        return dp[m - 1][n - 1]                              #@ret
`,
    ts: `
function uniquePaths(m: number, n: number): number {
  const dp: number[][] = Array.from({ length: m }, () => new Array(n).fill(1));   //@init
  for (let r = 1; r < m; r++) {                              //@loop
    for (let c = 1; c < n; c++) {                            //@loop
      dp[r][c] = dp[r - 1][c] + dp[r][c - 1];                //@add
    }
  }
  return dp[m - 1][n - 1];                                   //@ret
}
`,
    js: `
var uniquePaths = function (m, n) {
  const dp = Array.from({ length: m }, () => new Array(n).fill(1));   //@init
  for (let r = 1; r < m; r++) {                              //@loop
    for (let c = 1; c < n; c++) {                            //@loop
      dp[r][c] = dp[r - 1][c] + dp[r][c - 1];                //@add
    }
  }
  return dp[m - 1][n - 1];                                   //@ret
};
`,
    java: `
class Solution {
    public int uniquePaths(int m, int n) {
        int[][] dp = new int[m][n];                          //@init
        for (int[] row : dp) Arrays.fill(row, 1);            //@init
        for (int r = 1; r < m; r++) {                        //@loop
            for (int c = 1; c < n; c++) {                    //@loop
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1];      //@add
            }
        }
        return dp[m - 1][n - 1];                             //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int uniquePaths(int m, int n) {
        vector<vector<int>> dp(m, vector<int>(n, 1));        //@init
        for (int r = 1; r < m; r++) {                        //@loop
            for (int c = 1; c < n; c++) {                    //@loop
                dp[r][c] = dp[r - 1][c] + dp[r][c - 1];      //@add
            }
        }
        return dp[m - 1][n - 1];                             //@ret
    }
};
`,
    go: `
func uniquePaths(m int, n int) int {
    dp := make([][]int, m)                               //@init
    for r := range dp {                                  //@init
        dp[r] = make([]int, n)                           //@init
        for c := range dp[r] { dp[r][c] = 1 }            //@init
    }
    for r := 1; r < m; r++ {                             //@loop
        for c := 1; c < n; c++ {                         //@loop
            dp[r][c] = dp[r-1][c] + dp[r][c-1]           //@add
        }
    }
    return dp[m-1][n-1]                                  //@ret
}
`,
  },
  quiz: [
    { q: 'A 3 × 3 grid. How many right/down routes from corner to corner?',
      options: ['4', '9', '6', '8'],
      answer: 2, why: 'Rows fill as 1 1 1 / 1 2 3 / 1 3 6. Each cell adds the one above and the one to the left.' },
    { q: 'Now one cell in the grid is a rock the robot cannot enter. What should the table hold for that cell?',
      options: ['0, so it adds nothing to its neighbors', '1, like an edge cell', 'The sum as usual', '-1 to mark it'],
      answer: 0, why: 'No route ends on a blocked cell, so its count is 0 and the cells after it simply add 0 from that side.' },
  ],
  readMore: [{ title: 'Unique Paths', url: 'https://leetcode.com/problems/unique-paths/' }],
});

window.LESSONS.push({
  id: 'longest-common-subsequence',
  step: 12,
  title: 'Longest Common Subsequence: a 2-D table over both prefixes',
  summary: 'Longest sequence of letters two strings share, in order? Fill dp[i][j] for every pair of prefixes: a match extends the diagonal, a mismatch keeps the better neighbor. O(m × n).',
  height: 480,
  groups: [{ id: 'g-dp', label: 'dp[i][j]: LCS of the two prefixes', x: 290, y: 100, w: 380, h: 340, appear: 1 }],
  nodes: [
    { id: 'tb', label: 'a', tag: 'text2', kind: 'cell', x: 430, y: 50, w: 56 },
    { id: 'tc', label: 'b', tag: 'text2', kind: 'cell', x: 530, y: 50, w: 56 },
    { id: 'td', label: 'd', tag: 'text2', kind: 'cell', x: 630, y: 50, w: 56 },
    { id: 'sb', label: 'b', tag: 'text1', kind: 'cell', x: 230, y: 240, w: 56 },
    { id: 'sa', label: 'a', tag: 'text1', kind: 'cell', x: 230, y: 320, w: 56 },
    { id: 'sd', label: 'd', tag: 'text1', kind: 'cell', x: 230, y: 400, w: 56 },
    { id: 'c00', label: '0', kind: 'cell', x: 330, y: 160, w: 56, appear: 1 },
    { id: 'c01', label: '0', kind: 'cell', x: 430, y: 160, w: 56, appear: 1 },
    { id: 'c02', label: '0', kind: 'cell', x: 530, y: 160, w: 56, appear: 1 },
    { id: 'c03', label: '0', kind: 'cell', x: 630, y: 160, w: 56, appear: 1 },
    { id: 'c10', label: '0', kind: 'cell', x: 330, y: 240, w: 56, appear: 1 },
    { id: 'c20', label: '0', kind: 'cell', x: 330, y: 320, w: 56, appear: 1 },
    { id: 'c30', label: '0', kind: 'cell', x: 330, y: 400, w: 56, appear: 1 },
    { id: 'c11', label: '0', kind: 'cell', x: 430, y: 240, w: 56, appear: 2 },
    { id: 'c12', label: '1', kind: 'cell', x: 530, y: 240, w: 56, appear: 2 },
    { id: 'c13', label: '1', kind: 'cell', x: 630, y: 240, w: 56, appear: 2 },
    { id: 'c21', label: '1', kind: 'cell', x: 430, y: 320, w: 56, appear: 3 },
    { id: 'c22', label: '1', kind: 'cell', x: 530, y: 320, w: 56, appear: 3 },
    { id: 'c23', label: '1', kind: 'cell', x: 630, y: 320, w: 56, appear: 3 },
    { id: 'c31', label: '1', kind: 'cell', x: 430, y: 400, w: 56, appear: 4 },
    { id: 'c32', label: '1', kind: 'cell', x: 530, y: 400, w: 56, appear: 4 },
    { id: 'c33', label: '2', kind: 'cell', x: 630, y: 400, w: 56, appear: 4 },
    { id: 'naive', label: 'Every subsequence', sub: '2³ of "bad", each checked in "abd"', kind: 'note', x: 830, y: 220, w: 200, hide: 1 },
    { id: 'rule', label: 'Rule', sub: 'match: ↖ + 1 · else: max(↑, ←)', kind: 'note', x: 830, y: 220, w: 200, appear: 2 },
    { id: 'ans', label: 'answer', sub: 'dp[3][3] = 2', kind: 'metric', icon: 'check', x: 830, y: 400, w: 170, appear: 5 },
  ],
  edges: [
    { id: 'd12', from: 'c01', to: 'c12', appear: 2, hide: 3 },
    { id: 'u22', from: 'c12', to: 'c22', appear: 3, hide: 4 },
    { id: 'l22', from: 'c21', to: 'c22', appear: 3, hide: 4 },
    { id: 'd33', from: 'c22', to: 'c33', appear: 4, hide: 5 },
    { id: 'out', from: 'c33', to: 'ans', appear: 5 },
  ],
  steps: [
    { title: 'The question: longest shared subsequence',
      text: ['Two strings, <code>"bad"</code> and <code>"abd"</code>. What is the longest sequence of letters found in both, in the same order (gaps allowed)? Here <code>"ad"</code> or <code>"bd"</code>: length 2.',
        'Listing every <b>subsequence</b> of one string and checking it in the other is exponential.'],
      focus: ['tb', 'tc', 'td', 'sb', 'sa', 'sd', 'naive'], states: { naive: 'bad', sa: 'good', sd: 'good', tb: 'good', td: 'good' },
      metrics: [{ label: 'Every subsequence', value: 'O(2ᵐ × n)', tone: 'bad' }] },
    { title: 'Two strings → two indexes',
      text: ['Let <b>dp[i][j]</b> be the LCS of the first <code>i</code> letters of <code>text1</code> and the first <code>j</code> letters of <code>text2</code>.',
        'Row 0 and column 0 are empty prefixes: nothing in common, so <code>0</code>. The table is <code>(m + 1) × (n + 1)</code>.'],
      focus: ['g-dp', 'c00', 'c01', 'c02', 'c03', 'c10', 'c20', 'c30'], code: 'init' },
    { title: 'Letters match: extend the diagonal',
      text: ['Row "b". At column "b" the last letters are equal, so that letter ends a common subsequence: take the LCS without both letters, <code>dp[i−1][j−1]</code>, and add <b>1</b>.',
        '<code>dp[1][2] = dp[0][1] + 1 = 1</code>. Column "d" then keeps that 1.'],
      focus: ['c01', 'c11', 'c12', 'c13', 'sb', 'tc', 'd12', 'rule'], states: { c12: 'good', sb: 'pulse', tc: 'pulse' },
      flows: [{ edge: 'd12', label: '+1', tone: 'good' }], code: ['loop', 'match'] },
    { title: 'No match: keep the better neighbor',
      text: ['Row "a". Column "a" matches: <code>dp[1][0] + 1 = 1</code>.',
        'At column "b", "a" ≠ "b": one of the two letters is not in the answer, so drop either one and take the <b>max</b> of the cell above and the cell to the left: <code>max(1, 1) = 1</code>.'],
      focus: ['c12', 'c21', 'c22', 'c23', 'sa', 'tc', 'u22', 'l22', 'rule'], states: { c22: 'pulse', sa: 'warn', tc: 'warn' },
      flows: [{ edge: 'u22', label: '1', tone: 'info' }, { edge: 'l22', label: '1', tone: 'info' }], code: 'skip',
      callout: { node: 'c22', text: '"a" ≠ "b" → max(↑, ←)', below: true } },
    { title: 'The last "d" matches',
      text: ['Row "d". Columns "a" and "b" mismatch and carry 1 forward.',
        'At column "d" both strings end in <code>d</code>: <code>dp[2][2] + 1 = 2</code>. The diagonal is the <b>shared letter</b> joining the answer.'],
      focus: ['c22', 'c31', 'c32', 'c33', 'sd', 'td', 'd33'], states: { c33: 'good', sd: 'pulse', td: 'pulse' },
      flows: [{ edge: 'd33', label: '+1', tone: 'good' }], code: 'match' },
    { title: 'Read the bottom-right cell',
      text: ['<code>dp[m][n] = 2</code> covers both full strings. Time is O(m × n), one cell each. Space is O(m × n), or O(n) with two <b>rolling rows</b>.'],
      focus: ['c33', 'ans', 'out'], states: { ans: 'good', c33: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(m × n)', tone: 'good' }, { label: 'Space', value: 'O(m × n)', tone: 'info' }],
      code: 'ret', takeaway: 'Two sequences → dp[i][j] over both prefixes; look at the last letters: match = diagonal + 1, else best of dropping one.' },
  ],
  code: {
    py: `
class Solution:
    def longestCommonSubsequence(self, text1: str, text2: str) -> int:
        m, n = len(text1), len(text2)
        dp = [[0] * (n + 1) for _ in range(m + 1)]              #@init
        for i in range(1, m + 1):                               #@loop
            for j in range(1, n + 1):                           #@loop
                if text1[i - 1] == text2[j - 1]:                #@match
                    dp[i][j] = dp[i - 1][j - 1] + 1             #@match
                else:                                           #@skip
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])  #@skip
        return dp[m][n]                                         #@ret
`,
    ts: `
function longestCommonSubsequence(text1: string, text2: string): number {
  const m = text1.length, n = text2.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));   //@init
  for (let i = 1; i <= m; i++) {                                //@loop
    for (let j = 1; j <= n; j++) {                              //@loop
      if (text1[i - 1] === text2[j - 1]) {                      //@match
        dp[i][j] = dp[i - 1][j - 1] + 1;                        //@match
      } else {                                                  //@skip
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);        //@skip
      }
    }
  }
  return dp[m][n];                                              //@ret
}
`,
    js: `
var longestCommonSubsequence = function (text1, text2) {
  const m = text1.length, n = text2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));   //@init
  for (let i = 1; i <= m; i++) {                                //@loop
    for (let j = 1; j <= n; j++) {                              //@loop
      if (text1[i - 1] === text2[j - 1]) {                      //@match
        dp[i][j] = dp[i - 1][j - 1] + 1;                        //@match
      } else {                                                  //@skip
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);        //@skip
      }
    }
  }
  return dp[m][n];                                              //@ret
};
`,
    java: `
class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1];                     //@init
        for (int i = 1; i <= m; i++) {                          //@loop
            for (int j = 1; j <= n; j++) {                      //@loop
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {   //@match
                    dp[i][j] = dp[i - 1][j - 1] + 1;            //@match
                } else {                                        //@skip
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);   //@skip
                }
            }
        }
        return dp[m][n];                                        //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int longestCommonSubsequence(string text1, string text2) {
        int m = text1.size(), n = text2.size();
        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));   //@init
        for (int i = 1; i <= m; i++) {                          //@loop
            for (int j = 1; j <= n; j++) {                      //@loop
                if (text1[i - 1] == text2[j - 1]) {             //@match
                    dp[i][j] = dp[i - 1][j - 1] + 1;            //@match
                } else {                                        //@skip
                    dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]); //@skip
                }
            }
        }
        return dp[m][n];                                        //@ret
    }
};
`,
    go: `
func longestCommonSubsequence(text1 string, text2 string) int {
    m, n := len(text1), len(text2)
    dp := make([][]int, m+1)                                    //@init
    for i := range dp { dp[i] = make([]int, n+1) }              //@init
    for i := 1; i <= m; i++ {                                   //@loop
        for j := 1; j <= n; j++ {                               //@loop
            if text1[i-1] == text2[j-1] {                       //@match
                dp[i][j] = dp[i-1][j-1] + 1                     //@match
            } else {                                            //@skip
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])          //@skip
            }
        }
    }
    return dp[m][n]                                             //@ret
}
`,
  },
  quiz: [
    { q: 'text1 = "xay", text2 = "axy". What does dp[3][3] hold?',
      options: ['1', '3', '0', '2'],
      answer: 3, why: '"ay" or "xy" are shared in order; "xay" vs "axy" cannot keep all three. Each match adds 1 along a diagonal.' },
    { q: 'At dp[i][j] the last letters differ. Why is max(dp[i−1][j], dp[i][j−1]) safe?',
      options: ['Both letters can never be in any common subsequence', 'At least one of the two letters is not the last letter of the LCS, so dropping it loses nothing', 'Because the diagonal is always smaller', 'Because the strings are sorted'],
      answer: 1, why: 'Different last letters cannot both end the same common subsequence. Try dropping each one and keep the better result.' },
  ],
  readMore: [{ title: 'Longest Common Subsequence', url: 'https://leetcode.com/problems/longest-common-subsequence/' }],
});

window.LESSONS.push({
  id: 'longest-palindromic-substring',
  step: 12,
  title: 'Longest Palindromic Substring: grow outward from every center',
  summary: 'Longest substring that reads the same both ways? Every palindrome mirrors around a center; expand from all 2n − 1 centers for O(n²) time and O(1) space.',
  height: 470,
  groups: [{ id: 'g-s', label: 's', x: 120, y: 40, w: 720, h: 120 }],
  nodes: [
    { id: 'c0', label: 'c', tag: '0', kind: 'cell', x: 165, y: 105, w: 56 },
    { id: 'c1', label: 'a', tag: '1', kind: 'cell', x: 255, y: 105, w: 56 },
    { id: 'c2', label: 'c', tag: '2', kind: 'cell', x: 345, y: 105, w: 56 },
    { id: 'c3', label: 'a', tag: '3', kind: 'cell', x: 435, y: 105, w: 56 },
    { id: 'c4', label: 'b', tag: '4', kind: 'cell', x: 525, y: 105, w: 56 },
    { id: 'c5', label: 'b', tag: '5', kind: 'cell', x: 615, y: 105, w: 56 },
    { id: 'c6', label: 'a', tag: '6', kind: 'cell', x: 705, y: 105, w: 56 },
    { id: 'c7', label: 'd', tag: '7', kind: 'cell', x: 795, y: 105, w: 56 },
    { id: 'naive', label: 'Check every substring', sub: '~n² substrings × n to check each', kind: 'note', x: 480, y: 390, w: 260, hide: 1 },
    { id: 'ctr', label: 'Center', sub: 'letter 1 (odd)', kind: 'note', x: 480, y: 390, w: 200, appear: 1, hide: 4 },
    { id: 'best', label: 'best', sub: '"cac" · length 3', kind: 'metric', icon: 'chart', x: 170, y: 390, w: 190, appear: 1 },
    { id: 'ans', label: 'answer', sub: '"abba"', kind: 'metric', icon: 'check', x: 790, y: 390, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'p02', from: 'c0', to: 'c2', bend: 110, both: true, appear: 1, hide: 2 },
    { id: 'p45', from: 'c4', to: 'c5', bend: 80, both: true, appear: 2, hide: 4 },
    { id: 'p36', from: 'c3', to: 'c6', bend: 150, both: true, appear: 2, hide: 4 },
    { id: 'p27', from: 'c2', to: 'c7', bend: 200, dashed: true, both: true, appear: 3, hide: 4 },
    { id: 'out', from: 'best', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: longest mirror inside "cacabbad"',
      text: ['Find the longest substring (contiguous) of <code>"cacabbad"</code> that reads the same forwards and backwards. Here it is <code>"abba"</code>.',
        'Checking every substring is about n² substrings, each taking up to n steps to test: <b>O(n³)</b>.'],
      focus: ['g-s', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'naive'], states: { naive: 'bad', c3: 'good', c4: 'good', c5: 'good', c6: 'good' },
      metrics: [{ label: 'Every substring', value: 'O(n³)', tone: 'bad' }] },
    { title: 'A palindrome mirrors around its center',
      text: ['Pick a <b>center</b> and grow outward while the two ends match. Centered on letter 1 (<code>a</code>): <code>s[0] = s[2] = c</code>, so <code>"cac"</code> is a palindrome. Next, index −1 is off the string: stop.',
        'Record it as the best so far: length 3.'],
      focus: ['c0', 'c1', 'c2', 'p02', 'ctr', 'best'], states: { c1: 'pulse', c0: 'good', c2: 'good', best: 'good' },
      flows: [{ edge: 'p02', label: 'c = c', tone: 'good' }], code: ['centers', 'odd', 'expand', 'best'] },
    { title: 'Even palindromes center on a gap',
      text: ['"abba" has no middle letter: its center is the <b>gap</b> between the two b\'s. So try both centers at each <code>i</code>: <code>(i, i)</code> and <code>(i, i + 1)</code>, 2n − 1 in all.',
        'Gap 4|5: <code>b = b</code>, then <code>s[3] = s[6] = a</code>. Length 4 so far.'],
      focus: ['c3', 'c4', 'c5', 'c6', 'p45', 'p36', 'ctr'], states: { c4: 'pulse', c5: 'pulse', c3: 'good', c6: 'good' },
      subs: { ctr: 'gap 4|5 (even)' },
      flows: [{ edge: 'p45', label: 'b = b', tone: 'good' }, { edge: 'p36', label: 'a = a', tone: 'good', delay: 0.8 }], code: ['even', 'expand'] },
    { title: 'Stop at the first mismatch',
      text: ['Next pair: <code>s[2] = c</code>, <code>s[7] = d</code>. Different, so the palindrome ends here: <code>s[3..6] = "abba"</code>, length 4.',
        'That beats 3, so <b>best</b> becomes "abba". No other center grows longer.'],
      focus: ['c2', 'c7', 'c3', 'c4', 'c5', 'c6', 'p27', 'best'], states: { c2: 'bad', c7: 'bad', c3: 'good', c4: 'good', c5: 'good', c6: 'good', best: 'good' },
      subs: { best: '"abba" · length 4' },
      flows: [{ edge: 'p27', label: 'c ≠ d', tone: 'bad' }], code: ['expand', 'best'],
      callout: { node: 'c7', text: 'mismatch → stop', below: false } },
    { title: 'n centers × n expansion, no table',
      text: ['There are 2n − 1 centers and each expands at most n/2 times: O(n²) time. Only two indexes are kept: O(1) space.',
        'A 2-D DP table also gives O(n²), but costs O(n²) memory. <b>Expand around center</b> is simpler and lighter.'],
      focus: ['best', 'ans', 'out'], states: { ans: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n²)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: 'Palindromes → expand from each of the 2n − 1 centers (letters and gaps) while the ends match.' },
  ],
  code: {
    py: `
class Solution:
    def longestPalindrome(self, s: str) -> str:
        start, best = 0, 0

        def expand(l: int, r: int) -> None:
            nonlocal start, best
            while l >= 0 and r < len(s) and s[l] == s[r]:   #@expand
                l, r = l - 1, r + 1                         #@expand
            if r - l - 1 > best:                            #@best
                start, best = l + 1, r - l - 1              #@best

        for i in range(len(s)):                             #@centers
            expand(i, i)                                    #@odd
            expand(i, i + 1)                                #@even
        return s[start:start + best]                        #@ret
`,
    ts: `
function longestPalindrome(s: string): string {
  let start = 0, best = 0;
  const expand = (l: number, r: number): void => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }   //@expand
    if (r - l - 1 > best) { start = l + 1; best = r - l - 1; }      //@best
  };
  for (let i = 0; i < s.length; i++) {                              //@centers
    expand(i, i);                                                   //@odd
    expand(i, i + 1);                                               //@even
  }
  return s.slice(start, start + best);                              //@ret
}
`,
    js: `
var longestPalindrome = function (s) {
  let start = 0, best = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }   //@expand
    if (r - l - 1 > best) { start = l + 1; best = r - l - 1; }      //@best
  };
  for (let i = 0; i < s.length; i++) {                              //@centers
    expand(i, i);                                                   //@odd
    expand(i, i + 1);                                               //@even
  }
  return s.slice(start, start + best);                              //@ret
};
`,
    java: `
class Solution {
    private int start = 0, best = 0;

    public String longestPalindrome(String s) {
        start = 0; best = 0;
        for (int i = 0; i < s.length(); i++) {                      //@centers
            expand(s, i, i);                                        //@odd
            expand(s, i, i + 1);                                    //@even
        }
        return s.substring(start, start + best);                    //@ret
    }

    private void expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }   //@expand
        if (r - l - 1 > best) { start = l + 1; best = r - l - 1; }  //@best
    }
}
`,
    cpp: `
class Solution {
public:
    string longestPalindrome(string s) {
        int start = 0, best = 0;
        auto expand = [&](int l, int r) {
            while (l >= 0 && r < (int)s.size() && s[l] == s[r]) { l--; r++; }   //@expand
            if (r - l - 1 > best) { start = l + 1; best = r - l - 1; }          //@best
        };
        for (int i = 0; i < (int)s.size(); i++) {                               //@centers
            expand(i, i);                                                       //@odd
            expand(i, i + 1);                                                   //@even
        }
        return s.substr(start, best);                                           //@ret
    }
};
`,
    go: `
func longestPalindrome(s string) string {
    start, best := 0, 0
    expand := func(l, r int) {
        for l >= 0 && r < len(s) && s[l] == s[r] { l--; r++ }   //@expand
        if r-l-1 > best { start, best = l+1, r-l-1 }            //@best
    }
    for i := 0; i < len(s); i++ {                               //@centers
        expand(i, i)                                            //@odd
        expand(i, i+1)                                          //@even
    }
    return s[start : start+best]                                //@ret
}
`,
  },
  quiz: [
    { q: 'If you only expand from letters (odd centers), what does "xyyz" return?',
      options: ['"yy"', '"xyyz"', '"x" (length 1)', '""'],
      answer: 2, why: '"yy" is centered on the gap between the y\'s, so odd centers never see it. You need both (i, i) and (i, i + 1).' },
    { q: 'Expanding from the center of "level" (the v), how many matching pairs are found before stopping?',
      options: ['1', '2', '3', '5'],
      answer: 1, why: 'e = e, then l = l, then the string ends. Two pairs plus the center letter give length 5.' },
  ],
  readMore: [{ title: 'Longest Palindromic Substring', url: 'https://leetcode.com/problems/longest-palindromic-substring/' }],
});

window.LESSONS.push({
  id: 'palindromic-substrings',
  step: 12,
  title: 'Palindromic Substrings: count every step of every expansion',
  summary: 'How many substrings are palindromes? Expand from all 2n − 1 centers and add 1 for every matching step: O(n²) time, O(1) space.',
  height: 470,
  groups: [{ id: 'g-s', label: 's', x: 190, y: 40, w: 580, h: 120 }],
  nodes: [
    { id: 'c0', label: 'a', tag: '0', kind: 'cell', x: 240, y: 105, w: 60 },
    { id: 'c1', label: 'b', tag: '1', kind: 'cell', x: 360, y: 105, w: 60 },
    { id: 'c2', label: 'a', tag: '2', kind: 'cell', x: 480, y: 105, w: 60 },
    { id: 'c3', label: 'a', tag: '3', kind: 'cell', x: 600, y: 105, w: 60 },
    { id: 'c4', label: 'b', tag: '4', kind: 'cell', x: 720, y: 105, w: 60 },
    { id: 'naive', label: 'Check every substring', sub: '15 substrings × up to 5 checks', kind: 'note', x: 480, y: 390, w: 260, hide: 1 },
    { id: 'ctr', label: 'Center', sub: 'each letter (odd)', kind: 'note', x: 480, y: 390, w: 200, appear: 1, hide: 4 },
    { id: 'count', label: 'count', sub: '5 · a b a a b', kind: 'data', icon: 'box', x: 180, y: 390, w: 220, appear: 1 },
    { id: 'ans', label: 'answer', sub: '8 palindromes', kind: 'metric', icon: 'check', x: 790, y: 390, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'p02', from: 'c0', to: 'c2', bend: 110, both: true, appear: 2, hide: 3 },
    { id: 'p23', from: 'c2', to: 'c3', bend: 80, both: true, appear: 3, hide: 4 },
    { id: 'p14', from: 'c1', to: 'c4', bend: 160, both: true, appear: 3, hide: 4 },
    { id: 'out', from: 'count', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: how many palindromes hide in "abaab"?',
      text: ['Count the substrings of <code>"abaab"</code> that read the same both ways. Equal text at different positions counts separately, so each single letter counts.',
        'Testing all n(n + 1)/2 substrings one by one costs <b>O(n³)</b>.'],
      focus: ['g-s', 'c0', 'c1', 'c2', 'c3', 'c4', 'naive'], states: { naive: 'bad' },
      metrics: [{ label: 'Every substring', value: 'O(n³)', tone: 'bad' }] },
    { title: 'Every letter is a center, and a palindrome',
      text: ['Same idea as the longest palindrome: expand from each <b>center</b> while the ends match. But now every successful step is one more palindrome, so add 1 each time.',
        'The first step from a letter center always matches (the letter itself): 5 already.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'ctr', 'count'], states: { c0: 'good', c1: 'good', c2: 'good', c3: 'good', c4: 'good', count: 'good' },
      code: ['centers', 'odd', 'expand', 'count'] },
    { title: 'Center "b" grows once more',
      text: ['From letter 1: after "b" itself, <code>s[0] = s[2] = a</code>, so <code>"aba"</code> counts too: 6.',
        'Next, index −1 is off the string: stop. Centers at letters 2 and 3 stop right away (<code>b ≠ a</code>, <code>a ≠ b</code>): the <b>first mismatch</b> ends a center.'],
      focus: ['c0', 'c1', 'c2', 'p02', 'ctr', 'count'], states: { c1: 'pulse', c0: 'good', c2: 'good', count: 'good' },
      subs: { count: '6 · + aba', ctr: 'letter 1 (odd)' },
      flows: [{ edge: 'p02', label: 'a = a', tone: 'good' }], code: ['expand', 'count'] },
    { title: 'A gap center counts twice',
      text: ['Gap 2|3: <code>a = a</code> → <code>"aa"</code> (7). Then <code>s[1] = s[4] = b</code> → <code>"baab"</code> (8). Then off the string.',
        'One expansion found two palindromes, <b>nested</b> inside each other. The other gaps ("ab", "ba", "ab") fail at once.'],
      focus: ['c1', 'c2', 'c3', 'c4', 'p23', 'p14', 'ctr', 'count'], states: { c2: 'pulse', c3: 'pulse', c1: 'good', c4: 'good', count: 'good' },
      subs: { count: '8 · + aa, baab', ctr: 'gap 2|3 (even)' },
      flows: [{ edge: 'p23', label: 'a = a', tone: 'good' }, { edge: 'p14', label: 'b = b', tone: 'good', delay: 0.8 }], code: ['even', 'expand', 'count'] },
    { title: 'Total: 8, in O(n²)',
      text: ['5 letters + "aba" + "aa" + "baab" = <code>8</code>. 2n − 1 centers, each expanding at most n/2 steps: O(n²) time, O(1) space.',
        'Each step of an expansion is exactly one palindrome, so <b>counting steps</b> counts palindromes.'],
      focus: ['count', 'ans', 'out'], states: { ans: 'good' }, flows: [{ edge: 'out', tone: 'good' }],
      metrics: [{ label: 'Time', value: 'O(n²)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: 'ret', takeaway: 'Expand around centers solves both palindrome problems: keep the longest, or add 1 per matching step.' },
  ],
  code: {
    py: `
class Solution:
    def countSubstrings(self, s: str) -> int:
        count = 0

        def expand(l: int, r: int) -> None:
            nonlocal count
            while l >= 0 and r < len(s) and s[l] == s[r]:   #@expand
                count += 1                                  #@count
                l, r = l - 1, r + 1                         #@expand

        for i in range(len(s)):                             #@centers
            expand(i, i)                                    #@odd
            expand(i, i + 1)                                #@even
        return count                                        #@ret
`,
    ts: `
function countSubstrings(s: string): number {
  let count = 0;
  const expand = (l: number, r: number): void => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {   //@expand
      count++;                                          //@count
      l--; r++;                                         //@expand
    }
  };
  for (let i = 0; i < s.length; i++) {                  //@centers
    expand(i, i);                                       //@odd
    expand(i, i + 1);                                   //@even
  }
  return count;                                         //@ret
}
`,
    js: `
var countSubstrings = function (s) {
  let count = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {   //@expand
      count++;                                          //@count
      l--; r++;                                         //@expand
    }
  };
  for (let i = 0; i < s.length; i++) {                  //@centers
    expand(i, i);                                       //@odd
    expand(i, i + 1);                                   //@even
  }
  return count;                                         //@ret
};
`,
    java: `
class Solution {
    private int count = 0;

    public int countSubstrings(String s) {
        count = 0;
        for (int i = 0; i < s.length(); i++) {          //@centers
            expand(s, i, i);                            //@odd
            expand(s, i, i + 1);                        //@even
        }
        return count;                                   //@ret
    }

    private void expand(String s, int l, int r) {
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {   //@expand
            count++;                                    //@count
            l--; r++;                                   //@expand
        }
    }
}
`,
    cpp: `
class Solution {
public:
    int countSubstrings(string s) {
        int count = 0;
        auto expand = [&](int l, int r) {
            while (l >= 0 && r < (int)s.size() && s[l] == s[r]) {   //@expand
                count++;                                            //@count
                l--; r++;                                           //@expand
            }
        };
        for (int i = 0; i < (int)s.size(); i++) {                   //@centers
            expand(i, i);                                           //@odd
            expand(i, i + 1);                                       //@even
        }
        return count;                                               //@ret
    }
};
`,
    go: `
func countSubstrings(s string) int {
    count := 0
    expand := func(l, r int) {
        for l >= 0 && r < len(s) && s[l] == s[r] {      //@expand
            count++                                     //@count
            l--; r++                                    //@expand
        }
    }
    for i := 0; i < len(s); i++ {                       //@centers
        expand(i, i)                                    //@odd
        expand(i, i+1)                                  //@even
    }
    return count                                        //@ret
}
`,
  },
  quiz: [
    { q: 'How many palindromic substrings does "aaa" have?',
      options: ['3', '4', '6', '5'],
      answer: 2, why: 'Three single a\'s, two "aa" (positions 0–1 and 1–2) and one "aaa". Positions count separately: 3 + 2 + 1 = 6.' },
    { q: 'Expanding from one center finds "c", then "aca", then stops at a mismatch. How much does that center add to the count?',
      options: ['1, only the longest', '2, one per matching step', '3, including the mismatch', '0, because it stopped'],
      answer: 1, why: 'Every matching step is a distinct palindrome around that center: "c" and "aca". The mismatch ends the expansion and adds nothing.' },
  ],
  readMore: [{ title: 'Palindromic Substrings', url: 'https://leetcode.com/problems/palindromic-substrings/' }],
});
