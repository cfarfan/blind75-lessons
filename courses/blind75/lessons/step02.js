// Step 2: Sliding Window
window.LESSONS.push({
  id: 'best-time-to-buy-and-sell-stock',
  step: 2,
  title: 'Best Time to Buy and Sell Stock: carry the lowest price so far',
  summary: 'Buy one day, sell a later day, maximize the gain. Tracking the cheapest day seen so far makes it one pass.',
  height: 420,
  groups: [{ id: 'arr', label: 'prices', x: 160, y: 40, w: 500, h: 120 }],
  nodes: [
    { id: 'c0', label: '5', tag: '0', kind: 'cell', x: 210, y: 105, w: 60 },
    { id: 'c1', label: '3', tag: '1', kind: 'cell', x: 290, y: 105, w: 60 },
    { id: 'c2', label: '6', tag: '2', kind: 'cell', x: 370, y: 105, w: 60 },
    { id: 'c3', label: '1', tag: '3', kind: 'cell', x: 450, y: 105, w: 60 },
    { id: 'c4', label: '7', tag: '4', kind: 'cell', x: 530, y: 105, w: 60 },
    { id: 'c5', label: '2', tag: '5', kind: 'cell', x: 610, y: 105, w: 60 },
    { id: 'naive', label: 'Brute force', sub: 'for each buy day, try every later sell day', kind: 'note', x: 410, y: 300, w: 260, hide: 1 },
    { id: 'low', label: 'lowest', sub: '5', kind: 'data', icon: 'box', x: 170, y: 310, w: 170, appear: 1 },
    { id: 'gain', label: 'sell today', sub: 'price − lowest', kind: 'note', x: 470, y: 310, w: 200, appear: 1 },
    { id: 'best', label: 'best', sub: '0', kind: 'metric', icon: 'chart', x: 790, y: 310, w: 170, appear: 1 },
  ],
  edges: [
    { id: 'l-g', from: 'low', to: 'gain', appear: 1 },
    { id: 'g-b', from: 'gain', to: 'best', label: 'max', appear: 1 },
  ],
  steps: [
    { title: 'The question: best single buy and sell',
      text: ['You get <code>prices = [5, 3, 6, 1, 7, 2]</code>, one per day. Buy once, sell on a <b>later</b> day, and return the biggest profit (0 if every trade loses).',
        'Trying every buy/sell pair is O(n²): about 5 billion pairs for 100,000 days.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'naive'],
      metrics: [{ label: 'Pairs, n = 6', value: '15' }, { label: 'Pairs, n = 100,000', value: '≈ 5 × 10⁹', tone: 'bad' }] },
    { title: 'Remember the cheapest day so far',
      text: ['Walk the days once. If you sell today, the best buy is simply the <b>lowest price before today</b>. Keep that one number.',
        'Day 0: lowest is 5. Day 1: 3 is cheaper, so lowest becomes 3.'],
      focus: ['c0', 'c1', 'low'], states: { c1: 'pulse' },
      subs: { low: '5 → 3' }, code: ['init', 'loop', 'low'] },
    { title: 'Day 2: sell for a profit of 3',
      text: ['Price 6, lowest so far 3: selling today earns <code>6 − 3 = 3</code>. That beats 0, so <b>best</b> becomes 3.'],
      focus: ['c2', 'low', 'gain', 'best', 'l-g', 'g-b'], states: { c2: 'pulse', c1: 'good' },
      flows: [{ edge: 'l-g', label: '3', tone: 'info' }, { edge: 'g-b', label: '+3', tone: 'good', delay: 0.8 }],
      subs: { low: '3', gain: '6 − 3 = 3', best: '3' }, code: ['sell'] },
    { title: 'Day 3: an even cheaper day',
      text: ['Price 1 is a new low. You do not have to sell first: the walk just updates <code>lowest</code> to 1 and keeps <code>best = 3</code>.',
        'Any later sell day now pairs with this <b>new low</b>.'],
      focus: ['c3', 'low', 'best'], states: { c3: 'pulse' },
      subs: { low: '3 → 1', gain: '1 − 1 = 0' }, code: ['low'] },
    { title: 'Day 4: profit 6, the answer',
      text: ['Price 7: <code>7 − 1 = 6</code>, the new best. Day 5 (price 2) only earns 1, so nothing changes.',
        'Return <b>6</b>: buy on day 3, sell on day 4.'],
      focus: ['c3', 'c4', 'c5', 'low', 'gain', 'best', 'l-g', 'g-b'], states: { c3: 'good', c4: 'good', best: 'good' },
      flows: [{ edge: 'l-g', label: '1', tone: 'info' }, { edge: 'g-b', label: '+6', tone: 'good', delay: 0.8 }],
      subs: { low: '1', gain: '7 − 1 = 6', best: '6' }, code: ['sell', 'end'] },
    { title: 'One pass, two numbers',
      text: ['Each day costs O(1): one <code>min</code>, one <code>max</code>. Time O(n), memory O(1).',
        'It is a window whose left edge jumps to each <b>new minimum</b>: the same "carry the best so far" idea behind Kadane\'s maximum subarray.'],
      states: { best: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['loop'], takeaway: 'Best pair with i < j → carry the best left side so far while you walk j.' },
  ],
  code: {
    py: `
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        lowest = prices[0]                       #@init
        best = 0                                 #@init
        for p in prices:                         #@loop
            lowest = min(lowest, p)              #@low
            best = max(best, p - lowest)         #@sell
        return best                              #@end
`,
    ts: `
function maxProfit(prices: number[]): number {
  let lowest = prices[0];                        //@init
  let best = 0;                                  //@init
  for (const p of prices) {                      //@loop
    lowest = Math.min(lowest, p);                //@low
    best = Math.max(best, p - lowest);           //@sell
  }
  return best;                                   //@end
}
`,
    js: `
var maxProfit = function (prices) {
  let lowest = prices[0];                        //@init
  let best = 0;                                  //@init
  for (const p of prices) {                      //@loop
    lowest = Math.min(lowest, p);                //@low
    best = Math.max(best, p - lowest);           //@sell
  }
  return best;                                   //@end
};
`,
    java: `
class Solution {
    public int maxProfit(int[] prices) {
        int lowest = prices[0];                  //@init
        int best = 0;                            //@init
        for (int p : prices) {                   //@loop
            lowest = Math.min(lowest, p);        //@low
            best = Math.max(best, p - lowest);   //@sell
        }
        return best;                             //@end
    }
}
`,
  },
  quiz: [
    { q: 'Prices <code>[8, 6, 4, 3]</code> only fall. What does the one-pass method return?',
      options: ['-1, the smallest loss', '0: no trade is better than a losing one', '5, from 8 − 3', '3, the lowest price'],
      answer: 1, why: '<code>best</code> starts at 0 and each day\'s <code>price − lowest</code> is never positive here, so it stays 0.' },
    { q: 'Prices <code>[4, 9, 1, 5]</code>. Which pair gives the answer?',
      options: ['Buy 1, sell 9', 'Buy 1, sell 5', 'Buy 4, sell 9', 'Buy 4, sell 5'],
      answer: 2, why: 'You must sell after you buy. 1 comes after 9, so the best is 9 − 4 = 5, found on day 1 with lowest = 4.' },
  ],
  readMore: [{ title: 'Best Time to Buy and Sell Stock', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' }],
});
