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

window.LESSONS.push({
  id: 'longest-substring-without-repeating-characters',
  step: 2,
  title: 'Longest Substring Without Repeating Characters: jump left past the repeat',
  summary: 'Find the longest stretch with no repeated character. A window plus a map of last positions does it in one pass.',
  height: 420,
  groups: [{ id: 'str', label: 's', x: 160, y: 40, w: 500, h: 120 }],
  nodes: [
    { id: 'c0', label: 'a', tag: '0', kind: 'cell', x: 210, y: 105, w: 60 },
    { id: 'c1', label: 'b', tag: '1', kind: 'cell', x: 290, y: 105, w: 60 },
    { id: 'c2', label: 'c', tag: '2', kind: 'cell', x: 370, y: 105, w: 60 },
    { id: 'c3', label: 'b', tag: '3', kind: 'cell', x: 450, y: 105, w: 60 },
    { id: 'c4', label: 'a', tag: '4', kind: 'cell', x: 530, y: 105, w: 60 },
    { id: 'c5', label: 'd', tag: '5', kind: 'cell', x: 610, y: 105, w: 60 },
    { id: 'naive', label: 'Brute force', sub: 'check every substring for repeats: O(n²) substrings, O(n) each', kind: 'note', x: 410, y: 305, w: 280, hide: 1 },
    { id: 'last', label: 'last seen at', sub: '{ }', kind: 'data', icon: 'table', x: 200, y: 310, w: 240, appear: 1 },
    { id: 'win', label: 'window', sub: 'left = 0', kind: 'note', x: 500, y: 310, w: 200, appear: 1 },
    { id: 'best', label: 'best', sub: '0', kind: 'metric', icon: 'chart', x: 790, y: 310, w: 170, appear: 1 },
  ],
  edges: [
    { id: 'm-w', from: 'last', to: 'win', appear: 1 },
    { id: 'w-b', from: 'win', to: 'best', label: 'max', appear: 1 },
  ],
  steps: [
    { title: 'The question: longest run with no repeats',
      text: ['You get <code>s = "abcbad"</code>. Find the length of the longest <b>substring</b> (contiguous) in which no character appears twice.',
        'Checking every substring is O(n²) substrings, each checked in up to O(n): far too slow for 50,000 characters.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'naive'],
      metrics: [{ label: 'Substrings, n = 6', value: '21' }, { label: 'Brute force', value: 'O(n³)', tone: 'bad' }] },
    { title: 'Grow the window on the right',
      text: ['Keep a window <code>[left, right]</code> with no repeats. Move <code>right</code> one step at a time and record where each character was <b>last seen</b>.',
        '<code>a</code>, <code>b</code>, <code>c</code> are all new: window <code>"abc"</code>, length 3.'],
      focus: ['c0', 'c1', 'c2', 'last', 'win', 'best', 'm-w', 'w-b'], states: { c0: 'good', c1: 'good', c2: 'good' },
      flows: [{ edge: 'w-b', label: '3', tone: 'good' }],
      subs: { last: '{a:0, b:1, c:2}', win: '"abc", left = 0', best: '3' }, code: ['init', 'loop', 'save', 'best'] },
    { title: 'A repeat inside the window: jump left',
      text: ['<code>right = 3</code> is <code>b</code>, last seen at 1, which is inside the window. Move <code>left</code> straight to <b>1 + 1 = 2</b>: no need to step one character at a time.',
        'Window <code>"cb"</code>, length 2.'],
      focus: ['c1', 'c2', 'c3', 'last', 'win', 'm-w'], states: { c1: 'bad', c2: 'good', c3: 'good', c0: 'warn' },
      flows: [{ edge: 'm-w', label: 'b at 1', tone: 'bad' }],
      callout: { node: 'win', text: 'last[b] = 1 ≥ left → left = 2', below: true },
      subs: { last: '{a:0, b:3, c:2}', win: '"cb", left = 2' }, code: ['dup', 'save'] },
    { title: 'An old position does not count',
      text: ['<code>right = 4</code> is <code>a</code>, last seen at 0. But 0 is left of the window, so that <code>a</code> is already gone: it is a <b>stale entry</b>. <code>left</code> stays at 2.',
        'Window <code>"cba"</code>, length 3.'],
      focus: ['c2', 'c3', 'c4', 'last', 'win', 'm-w'], states: { c2: 'good', c3: 'good', c4: 'good', c0: 'warn' },
      flows: [{ edge: 'm-w', label: 'a at 0', tone: 'warn' }],
      callout: { node: 'win', text: 'last[a] = 0 < left → ignore', below: true },
      subs: { last: '{a:4, b:3, c:2}', win: '"cba", left = 2' }, code: ['dup', 'save', 'best'] },
    { title: 'd is new: best is 4',
      text: ['<code>d</code> has never been seen, so the window grows to <code>"cbad"</code>. Length <code>5 − 2 + 1 = 4</code> beats 3: <b>best = 4</b>.',
        'The string ends. Return 4.'],
      focus: ['c2', 'c3', 'c4', 'c5', 'win', 'best', 'w-b'], states: { c2: 'good', c3: 'good', c4: 'good', c5: 'good', best: 'good' },
      flows: [{ edge: 'w-b', label: '4', tone: 'good' }],
      subs: { last: '{a:4, b:3, c:2, d:5}', win: '"cbad", left = 2', best: '4' }, code: ['best', 'end'] },
    { title: 'Each index enters once',
      text: ['<code>right</code> visits each character once and <code>left</code> only moves forward: O(n) time. The map holds at most one entry per distinct character: O(k) space.',
        'This is the core <b>sliding window</b>: grow right, shrink left only when a rule breaks.'],
      states: { best: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(k) distinct', tone: 'info' }],
      code: ['loop'], takeaway: 'Longest stretch with no repeats → window + last-seen map; jump left past the old copy.' },
  ],
  code: {
    py: `
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last = {}                                    #@init
        left = best = 0                              #@init
        for right, ch in enumerate(s):               #@loop
            if last.get(ch, -1) >= left:             #@dup
                left = last[ch] + 1                  #@dup
            last[ch] = right                         #@save
            best = max(best, right - left + 1)       #@best
        return best                                  #@end
`,
    ts: `
function lengthOfLongestSubstring(s: string): number {
  const last = new Map<string, number>();            //@init
  let left = 0, best = 0;                            //@init
  for (let right = 0; right < s.length; right++) {   //@loop
    const ch = s[right];                             //@loop
    if ((last.get(ch) ?? -1) >= left) {              //@dup
      left = last.get(ch)! + 1;                      //@dup
    }
    last.set(ch, right);                             //@save
    best = Math.max(best, right - left + 1);         //@best
  }
  return best;                                       //@end
}
`,
    js: `
var lengthOfLongestSubstring = function (s) {
  const last = new Map();                            //@init
  let left = 0, best = 0;                            //@init
  for (let right = 0; right < s.length; right++) {   //@loop
    const ch = s[right];                             //@loop
    if ((last.get(ch) ?? -1) >= left) {              //@dup
      left = last.get(ch) + 1;                       //@dup
    }
    last.set(ch, right);                             //@save
    best = Math.max(best, right - left + 1);         //@best
  }
  return best;                                       //@end
};
`,
    java: `
class Solution {
    public int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> last = new HashMap<>();      //@init
        int left = 0, best = 0;                              //@init
        for (int right = 0; right < s.length(); right++) {   //@loop
            char ch = s.charAt(right);                       //@loop
            if (last.getOrDefault(ch, -1) >= left) {         //@dup
                left = last.get(ch) + 1;                     //@dup
            }
            last.put(ch, right);                             //@save
            best = Math.max(best, right - left + 1);         //@best
        }
        return best;                                         //@end
    }
}
`,
  },
  quiz: [
    { q: 'In <code>"abba"</code>, at <code>right = 3</code> (the last <code>a</code>), <code>left</code> is 2. The map says <code>a</code> was last at 0. What happens?',
      options: ['<code>left</code> jumps to 1', '<code>left</code> stays at 2, because 0 is outside the window', '<code>left</code> resets to 0', 'The answer becomes 4'],
      answer: 1, why: 'Only a last position at or after <code>left</code> is a real repeat. Jumping back to 1 would let the window include <code>bb</code> again.' },
    { q: 'Why is this O(n) even though <code>left</code> can move?',
      options: ['<code>left</code> only ever moves forward, so both pointers make at most n moves in total', 'The map makes every step O(log n)', 'The window never holds more than 26 characters', 'It is actually O(n²) in the worst case'],
      answer: 0, why: 'Neither pointer goes backwards, so the total work is bounded by 2n moves, each O(1) with a hash map.' },
  ],
  readMore: [{ title: 'Longest Substring Without Repeating Characters', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' }],
});

window.LESSONS.push({
  id: 'longest-repeating-character-replacement',
  step: 2,
  title: 'Longest Repeating Character Replacement: length minus the majority',
  summary: 'Change up to k letters to get the longest run of one letter. A window is fine while its length minus its most common count is at most k.',
  height: 420,
  groups: [{ id: 'str', label: 's   (k = 1)', x: 160, y: 40, w: 500, h: 120 }],
  nodes: [
    { id: 'c0', label: 'B', tag: '0', kind: 'cell', x: 210, y: 105, w: 60 },
    { id: 'c1', label: 'A', tag: '1', kind: 'cell', x: 290, y: 105, w: 60 },
    { id: 'c2', label: 'A', tag: '2', kind: 'cell', x: 370, y: 105, w: 60 },
    { id: 'c3', label: 'B', tag: '3', kind: 'cell', x: 450, y: 105, w: 60 },
    { id: 'c4', label: 'A', tag: '4', kind: 'cell', x: 530, y: 105, w: 60 },
    { id: 'c5', label: 'B', tag: '5', kind: 'cell', x: 610, y: 105, w: 60 },
    { id: 'naive', label: 'Brute force', sub: 'count letters in every substring and test it: O(n²) windows', kind: 'note', x: 410, y: 305, w: 280, hide: 1 },
    { id: 'cnt', label: 'counts', sub: 'B:1, A:2 · top 2', kind: 'data', icon: 'table', x: 190, y: 310, w: 220, appear: 1 },
    { id: 'rule', label: 'len − top ≤ k ?', sub: '3 − 2 = 1 ✓', kind: 'note', x: 490, y: 310, w: 200, appear: 1 },
    { id: 'best', label: 'best', sub: '3', kind: 'metric', icon: 'chart', x: 790, y: 310, w: 170, appear: 1 },
  ],
  edges: [
    { id: 'c-r', from: 'cnt', to: 'rule', appear: 1 },
    { id: 'r-b', from: 'rule', to: 'best', appear: 1 },
  ],
  steps: [
    { title: 'The question: longest run after k changes',
      text: ['You get <code>s = "BAABAB"</code> and <code>k = 1</code>. You may replace up to k letters. How long can a run of <b>one repeated letter</b> get?',
        'Testing every substring is O(n²) windows: about 5 billion for 100,000 letters.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'naive'],
      metrics: [{ label: 'Substrings, n = 6', value: '21' }, { label: 'Brute force', value: 'O(n²)', tone: 'bad' }] },
    { title: 'Keep the most common letter, replace the rest',
      text: ['In a window, keep its most common letter and replace every other one. So a window works when <b>length − top count ≤ k</b>.',
        '<code>"BAA"</code>: length 3, top count 2 (A), one replacement. Valid: best is 3.'],
      focus: ['c0', 'c1', 'c2', 'cnt', 'rule', 'best', 'c-r', 'r-b'], states: { c0: 'warn', c1: 'good', c2: 'good' },
      flows: [{ edge: 'c-r', label: 'top 2', tone: 'info' }, { edge: 'r-b', label: '3', tone: 'good', delay: 0.8 }],
      code: ['init', 'loop', 'add', 'check', 'best'] },
    { title: 'Too many changes: slide, do not shrink',
      text: ['Add <code>B</code>: <code>"BAAB"</code> needs <code>4 − 2 = 2</code> changes, more than k. Drop the leftmost letter and move <code>left</code> one step.',
        'The window <b>slides</b> at length 3: it never needs to get smaller than the best found so far.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'cnt', 'rule', 'c-r'], states: { c0: 'bad', c1: 'good', c2: 'good', c3: 'warn' },
      flows: [{ edge: 'c-r', label: '4 − 2 = 2', tone: 'bad' }],
      callout: { node: 'rule', text: '2 > k → drop s[0], left = 1', below: true },
      subs: { cnt: 'A:2, B:1 · top 2', rule: '"AAB": 3 − 2 = 1 ✓' }, code: ['check', 'slide'] },
    { title: 'Add A: a window of 4',
      text: ['<code>"AABA"</code> has three A\'s, so <b>top count = 3</b>, and <code>4 − 3 = 1</code> change is allowed.',
        'Best grows to 4: turn that B into A and get <code>"AAAA"</code>.'],
      focus: ['c1', 'c2', 'c3', 'c4', 'cnt', 'rule', 'best', 'c-r', 'r-b'], states: { c1: 'good', c2: 'good', c3: 'warn', c4: 'good', best: 'good' },
      flows: [{ edge: 'c-r', label: 'top 3', tone: 'info' }, { edge: 'r-b', label: '4', tone: 'good', delay: 0.8 }],
      subs: { cnt: 'A:3, B:1 · top 3', rule: '4 − 3 = 1 ✓', best: '4' }, code: ['add', 'best'] },
    { title: 'Last B: slide again, answer 4',
      text: ['<code>"AABAB"</code> would need 2 changes, so the window slides to <code>"ABAB"</code>. Length stays 4, best stays 4.',
        'The string ends: return <b>4</b>.'],
      focus: ['c2', 'c3', 'c4', 'c5', 'c1', 'cnt', 'rule', 'best'], states: { c1: 'bad', c2: 'good', c3: 'good', c4: 'good', c5: 'good', best: 'good' },
      subs: { cnt: 'A:2, B:2 · top 3', rule: 'slide: left = 2' }, code: ['slide', 'end'] },
    { title: 'One pass with 26 counters',
      text: ['Each letter enters the window once and leaves at most once: O(n) time, and the counts take O(26) = O(1) space.',
        '<code>top</code> is never lowered. That is safe: only a <b>bigger top count</b> can make a longer window valid, so a stale top never inflates the answer.'],
      states: { best: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['add', 'check'], takeaway: 'Window rule "at most k bad items" → length − count of the good ones ≤ k.' },
  ],
  code: {
    py: `
class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}                                   #@init
        left = top = best = 0                        #@init
        for right, ch in enumerate(s):               #@loop
            count[ch] = count.get(ch, 0) + 1         #@add
            top = max(top, count[ch])                #@add
            if right - left + 1 - top > k:           #@check
                count[s[left]] -= 1                  #@slide
                left += 1                            #@slide
            best = max(best, right - left + 1)       #@best
        return best                                  #@end
`,
    ts: `
function characterReplacement(s: string, k: number): number {
  const count = new Map<string, number>();              //@init
  let left = 0, top = 0, best = 0;                      //@init
  for (let right = 0; right < s.length; right++) {      //@loop
    const ch = s[right];                                //@loop
    count.set(ch, (count.get(ch) ?? 0) + 1);            //@add
    top = Math.max(top, count.get(ch)!);                //@add
    if (right - left + 1 - top > k) {                   //@check
      count.set(s[left], count.get(s[left])! - 1);      //@slide
      left++;                                           //@slide
    }
    best = Math.max(best, right - left + 1);            //@best
  }
  return best;                                          //@end
}
`,
    js: `
var characterReplacement = function (s, k) {
  const count = new Map();                              //@init
  let left = 0, top = 0, best = 0;                      //@init
  for (let right = 0; right < s.length; right++) {      //@loop
    const ch = s[right];                                //@loop
    count.set(ch, (count.get(ch) ?? 0) + 1);            //@add
    top = Math.max(top, count.get(ch));                 //@add
    if (right - left + 1 - top > k) {                   //@check
      count.set(s[left], count.get(s[left]) - 1);       //@slide
      left++;                                           //@slide
    }
    best = Math.max(best, right - left + 1);            //@best
  }
  return best;                                          //@end
};
`,
    java: `
class Solution {
    public int characterReplacement(String s, int k) {
        int[] count = new int[26];                               //@init
        int left = 0, top = 0, best = 0;                         //@init
        for (int right = 0; right < s.length(); right++) {       //@loop
            int c = s.charAt(right) - 'A';                       //@add
            top = Math.max(top, ++count[c]);                     //@add
            if (right - left + 1 - top > k) {                    //@check
                count[s.charAt(left) - 'A']--;                   //@slide
                left++;                                          //@slide
            }
            best = Math.max(best, right - left + 1);             //@best
        }
        return best;                                             //@end
    }
}
`,
  },
  quiz: [
    { q: 'Window <code>"XXYXZ"</code> with <code>k = 1</code>. Is it valid?',
      options: ['Yes: X appears 3 times', 'No: <code>5 − 3 = 2</code> letters must change, more than k', 'Yes: only Y and Z differ, and they are different letters', 'No: windows must have odd length'],
      answer: 1, why: 'Keep the most common letter (X, 3 times) and replace the rest: 5 − 3 = 2 changes, but only 1 is allowed.' },
    { q: 'With <code>k = 0</code>, what does this problem become?',
      options: ['Longest substring without repeating characters', 'The length of the whole string', 'The longest run of one identical letter', 'The number of distinct letters'],
      answer: 2, why: 'No replacements allowed means length − top count must be 0: every letter in the window is the same.' },
  ],
  readMore: [{ title: 'Longest Repeating Character Replacement', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' }],
});
