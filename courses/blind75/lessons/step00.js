// Step 0: Arrays & Hashing
window.LESSONS.push({
  id: 'contains-duplicate',
  step: 0,
  title: 'Contains Duplicate: remember what you have seen',
  summary: 'Does any value appear twice? One pass with a hash set answers it in O(n) instead of comparing every pair.',
  height: 420,
  groups: [{ id: 'arr', label: 'nums', x: 240, y: 50, w: 360, h: 120 }],
  nodes: [
    { id: 'c0', label: '1', tag: '0', kind: 'cell', x: 300, y: 115, w: 60 },
    { id: 'c1', label: '2', tag: '1', kind: 'cell', x: 380, y: 115, w: 60 },
    { id: 'c2', label: '3', tag: '2', kind: 'cell', x: 460, y: 115, w: 60 },
    { id: 'c3', label: '1', tag: '3', kind: 'cell', x: 540, y: 115, w: 60 },
    { id: 'seen', label: 'seen', sub: 'set: { }', kind: 'data', icon: 'box', x: 420, y: 310, w: 220, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'true', kind: 'metric', icon: 'check', x: 760, y: 310, w: 170, appear: 3 },
    { id: 'pairs', label: 'Brute force', sub: 'check every pair: (0,1) (0,2) (0,3) (1,2) (1,3) (2,3)', kind: 'note', x: 790, y: 110, w: 230, hide: 1 },
  ],
  edges: [
    { id: 'e0', from: 'c0', to: 'seen', appear: 1 },
    { id: 'e1', from: 'c1', to: 'seen', appear: 1 },
    { id: 'e2', from: 'c2', to: 'seen', appear: 1 },
    { id: 'e3', from: 'c3', to: 'seen', appear: 1 },
    { id: 'out', from: 'seen', to: 'ans', label: 'found', appear: 3 },
  ],
  steps: [
    { title: 'The question: is any value repeated?',
      text: ['You get <code>nums = [1, 2, 3, 1]</code>. Return <code>true</code> if some value appears at least twice.',
        'The obvious way compares every pair. For 4 numbers that is 6 checks; for 100,000 numbers it is about <b>5 billion</b>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'pairs'],
      metrics: [{ label: 'Pairs, n = 4', value: '6' }, { label: 'Pairs, n = 100,000', value: '≈ 5 × 10⁹', tone: 'bad' }] },
    { title: 'Keep a set of values you have seen',
      text: ['Walk the array once. Before moving on, drop each value into a <b>hash set</b>. Asking a set "do you contain 1?" takes O(1), however big it gets.',
        'First value: 1. The set is empty, so 1 is new. Add it.'],
      focus: ['c0', 'seen', 'e0'], states: { c0: 'pulse' },
      flows: [{ edge: 'e0', label: 'add 1', tone: 'info' }], subs: { seen: 'set: { 1 }' }, code: ['init', 'loop', 'add'] },
    { title: '2 and 3 are new too',
      text: ['Same move for each value: check the set, then add. 2 is not there, 3 is not there.',
        'The set now holds everything to the left of where you stand.'],
      focus: ['c1', 'c2', 'seen', 'e1', 'e2'],
      flows: [{ edge: 'e1', label: 'add 2', tone: 'info' }, { edge: 'e2', label: 'add 3', tone: 'info', delay: 0.9 }],
      subs: { seen: 'set: { 1, 2, 3 }' }, code: ['check', 'add'] },
    { title: 'The last 1 is already in the set',
      text: ['Index 3 holds 1. The set says "yes, I have 1", so a value repeats. Stop right here and <b>return true</b>: no need to look further.'],
      focus: ['c3', 'seen', 'e3', 'ans', 'out'], states: { c0: 'warn', c3: 'warn', ans: 'good' },
      flows: [{ edge: 'e3', label: '1 again!', tone: 'bad' }, { edge: 'out', tone: 'good', delay: 1.2 }],
      callout: { node: 'seen', text: '1 in seen → true', below: true }, code: ['check', 'found'] },
    { title: 'One pass, one set',
      text: ['If the loop ends without a hit, every value was new: <b>return false</b>.',
        'Time is O(n): one look per value. Memory is O(n) for the set. Sorting first and comparing neighbours also works with O(1) extra memory, but costs O(n log n).'],
      states: { seen: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['end'], takeaway: '"Have I seen this before?" → a hash set, checked before you add.' },
  ],
  code: {
    py: `
class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()              #@init
        for x in nums:            #@loop
            if x in seen:         #@check
                return True       #@found
            seen.add(x)           #@add
        return False              #@end
`,
    ts: `
function containsDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();   //@init
  for (const x of nums) {           //@loop
    if (seen.has(x)) {              //@check
      return true;                  //@found
    }
    seen.add(x);                    //@add
  }
  return false;                     //@end
}
`,
    js: `
var containsDuplicate = function (nums) {
  const seen = new Set();           //@init
  for (const x of nums) {           //@loop
    if (seen.has(x)) {              //@check
      return true;                  //@found
    }
    seen.add(x);                    //@add
  }
  return false;                     //@end
};
`,
    java: `
class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();   //@init
        for (int x : nums) {                   //@loop
            if (seen.contains(x)) {            //@check
                return true;                   //@found
            }
            seen.add(x);                       //@add
        }
        return false;                          //@end
    }
}
`,
  },
  quiz: [
    { q: 'You must find whether any word repeats in a list of 1 million words. What is the best first idea?',
      options: ['Compare every pair of words', 'Put each word in a hash set, checking before you add', 'Count letters in each word', 'Binary search each word in the unsorted list'],
      answer: 1, why: 'A set check is O(1), so one pass is O(n). Every pair would be about 5 × 10¹¹ comparisons, and binary search needs a sorted list.' },
    { q: 'You may not use extra memory beyond a few variables. Which approach still works?',
      options: ['A hash set', 'Sort the array in place, then compare each value with its neighbour', 'A hash map of counts', 'Recursion over all subsets'],
      answer: 1, why: 'After sorting, equal values sit next to each other. That costs O(n log n) time but no set.' },
  ],
  readMore: [{ title: 'Contains Duplicate', url: 'https://leetcode.com/problems/contains-duplicate/' }],
});

window.LESSONS.push({
  id: 'valid-anagram',
  step: 0,
  title: 'Valid Anagram: count up, then count down',
  summary: 'Are two words made of exactly the same letters? Count the letters of one, subtract the other, and check nothing goes below zero: O(n).',
  height: 440,
  groups: [
    { id: 'gs', label: 's', x: 40, y: 40, w: 340, h: 110 },
    { id: 'gt', label: 't', x: 580, y: 40, w: 340, h: 110 },
  ],
  nodes: [
    { id: 's0', label: 'l', tag: '0', kind: 'cell', x: 100, y: 105, w: 60 },
    { id: 's1', label: 'o', tag: '1', kind: 'cell', x: 180, y: 105, w: 60 },
    { id: 's2', label: 'o', tag: '2', kind: 'cell', x: 260, y: 105, w: 60 },
    { id: 's3', label: 'p', tag: '3', kind: 'cell', x: 340, y: 105, w: 60 },
    { id: 't0', label: 'p', tag: '0', kind: 'cell', x: 640, y: 105, w: 60 },
    { id: 't1', label: 'o', tag: '1', kind: 'cell', x: 720, y: 105, w: 60 },
    { id: 't2', label: 'o', tag: '2', kind: 'cell', x: 800, y: 105, w: 60 },
    { id: 't3', label: 'l', tag: '3', kind: 'cell', x: 880, y: 105, w: 60 },
    { id: 'naive', label: 'Naive way', sub: 'for each letter of s, scan t to find and cross it out', kind: 'note', x: 480, y: 300, w: 260, hide: 1 },
    { id: 'count', label: 'count', sub: 'map: { }', kind: 'data', icon: 'table', x: 480, y: 300, w: 250, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'true', kind: 'metric', icon: 'check', x: 830, y: 360, w: 160, appear: 3 },
  ],
  edges: [
    { id: 'es0', from: 's0', to: 'count', appear: 1 },
    { id: 'es1', from: 's1', to: 'count', appear: 1 },
    { id: 'es2', from: 's2', to: 'count', appear: 1 },
    { id: 'es3', from: 's3', to: 'count', appear: 1 },
    { id: 'et0', from: 't0', to: 'count', appear: 2 },
    { id: 'et1', from: 't1', to: 'count', appear: 2 },
    { id: 'et2', from: 't2', to: 'count', appear: 2 },
    { id: 'et3', from: 't3', to: 'count', appear: 2 },
    { id: 'out', from: 'count', to: 'ans', label: 'all 0', appear: 3 },
  ],
  steps: [
    { title: 'The question: same letters, same amounts?',
      text: ['You get <code>s = "loop"</code> and <code>t = "pool"</code>. Return <code>true</code> if <code>t</code> uses exactly the letters of <code>s</code>, each as many times.',
        'Searching <code>t</code> for every letter of <code>s</code> is <b>O(n²)</b>. Sorting both and comparing is O(n log n). Counting does better.'],
      focus: ['s0', 's1', 's2', 's3', 't0', 't1', 't2', 't3', 'naive'],
      metrics: [{ label: 'Scan per letter', value: 'O(n²)', tone: 'bad' }, { label: 'Sort both', value: 'O(n log n)', tone: 'warn' }] },
    { title: 'Count the letters of s',
      text: ['Lengths differ? Then the answer is <code>false</code> at once. Here both are 4.',
        'Walk <code>s</code> and add 1 per letter to a <b>count map</b>. <code>"loop"</code> gives <code>l: 1, o: 2, p: 1</code>.'],
      focus: ['s0', 's1', 's2', 's3', 'count', 'es0', 'es1', 'es2', 'es3'],
      flows: [{ edge: 'es0', label: '+1', tone: 'info' }, { edge: 'es1', tone: 'info' }, { edge: 'es2', tone: 'info' }, { edge: 'es3', tone: 'info' }],
      subs: { count: 'l: 1, o: 2, p: 1' }, code: ['len', 'init', 'adds'] },
    { title: 'Subtract the letters of t',
      text: ['Now walk <code>t</code> and take 1 away per letter. <code>p</code>, <code>o</code>, <code>o</code>, <code>l</code> bring every count back to 0.',
        'If a count ever goes <b>below zero</b>, <code>t</code> has a letter <code>s</code> does not have enough of: return <code>false</code> right there.'],
      focus: ['t0', 't1', 't2', 't3', 'count', 'et0', 'et1', 'et2', 'et3'],
      flows: [{ edge: 'et0', label: '−1', tone: 'warn' }, { edge: 'et1', tone: 'warn' }, { edge: 'et2', tone: 'warn' }, { edge: 'et3', tone: 'warn' }],
      subs: { count: 'l: 0, o: 0, p: 0' }, callout: { node: 'count', text: 'count[c] < 0 → false', below: true }, code: ['subt', 'neg'] },
    { title: 'Nothing went negative: an anagram',
      text: ['Same length and no count below zero means every count is exactly 0. The letters match one for one, so <b>return true</b>.'],
      focus: ['count', 'ans', 'out'], states: { count: 'good', ans: 'good' },
      flows: [{ edge: 'out', tone: 'good' }], code: ['end'] },
    { title: 'Two passes, one small map',
      text: ['Time is O(n): each letter is touched once. The map holds at most 26 keys for lowercase letters, so space is <b>O(1)</b>. An array of 26 ints works the same way.'],
      states: { count: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1), 26 letters', tone: 'good' }],
      takeaway: 'Same items, same amounts? Count one side up, the other side down.' },
  ],
  code: {
    py: `
class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):                    #@len
            return False                        #@len
        count = {}                              #@init
        for c in s:                             #@adds
            count[c] = count.get(c, 0) + 1      #@adds
        for c in t:                             #@subt
            count[c] = count.get(c, 0) - 1      #@subt
            if count[c] < 0:                    #@neg
                return False                    #@neg
        return True                             #@end
`,
    ts: `
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;       //@len
  const count = new Map<string, number>();       //@init
  for (const c of s) {                           //@adds
    count.set(c, (count.get(c) ?? 0) + 1);       //@adds
  }
  for (const c of t) {                           //@subt
    const left = (count.get(c) ?? 0) - 1;        //@subt
    if (left < 0) return false;                  //@neg
    count.set(c, left);                          //@subt
  }
  return true;                                   //@end
}
`,
    js: `
var isAnagram = function (s, t) {
  if (s.length !== t.length) return false;       //@len
  const count = new Map();                       //@init
  for (const c of s) {                           //@adds
    count.set(c, (count.get(c) ?? 0) + 1);       //@adds
  }
  for (const c of t) {                           //@subt
    const left = (count.get(c) ?? 0) - 1;        //@subt
    if (left < 0) return false;                  //@neg
    count.set(c, left);                          //@subt
  }
  return true;                                   //@end
};
`,
    java: `
class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;   //@len
        int[] count = new int[26];                    //@init
        for (char c : s.toCharArray()) {              //@adds
            count[c - 'a']++;                         //@adds
        }
        for (char c : t.toCharArray()) {              //@subt
            if (--count[c - 'a'] < 0) return false;   //@subt,neg
        }
        return true;                                  //@end
    }
}
`,
  },
  quiz: [
    { q: 'You count <code>s = "aab"</code> into a map, then subtract <code>t = "abb"</code>. When do you return?',
      options: ['After the first <code>a</code> of t', 'On the second <code>b</code> of t: its count drops to −1', 'Only after the whole loop, when you check every count', 'Never: lengths are equal, so it is true'],
      answer: 1, why: 'Equal length is necessary but not enough. The moment a count drops below zero, t has one letter too many, so you can stop.' },
    { q: 'Why is the space O(1) when the input is lowercase English letters?',
      options: ['The map is deleted at the end', 'Each letter is visited only once', 'The map never holds more than 26 keys, whatever n is', 'Strings are stored by reference'],
      answer: 2, why: 'Space is O(size of the alphabet), which is fixed. With arbitrary Unicode it would be O(k) for k distinct characters.' },
  ],
  readMore: [{ title: 'Valid Anagram', url: 'https://leetcode.com/problems/valid-anagram/' }],
});

window.LESSONS.push({
  id: 'two-sum',
  step: 0,
  title: 'Two Sum: look up the partner, don\'t search for it',
  summary: 'Find the two positions whose values add up to a target. Store each value\'s index in a hash map and ask for its partner: one pass instead of every pair.',
  height: 440,
  groups: [{ id: 'arr', label: 'nums', x: 260, y: 40, w: 440, h: 110 }],
  nodes: [
    { id: 'c0', label: '7', tag: '0', kind: 'cell', x: 320, y: 105, w: 60 },
    { id: 'c1', label: '2', tag: '1', kind: 'cell', x: 400, y: 105, w: 60 },
    { id: 'c2', label: '9', tag: '2', kind: 'cell', x: 480, y: 105, w: 60 },
    { id: 'c3', label: '5', tag: '3', kind: 'cell', x: 560, y: 105, w: 60 },
    { id: 'c4', label: '1', tag: '4', kind: 'cell', x: 640, y: 105, w: 60 },
    { id: 'tgt', label: 'target = 12', kind: 'cell', x: 840, y: 105, w: 140 },
    { id: 'pairs', label: 'Brute force', sub: 'try every pair (i, j): 7+2, 7+9, 7+5 … 10 sums for 5 values', kind: 'note', x: 480, y: 310, w: 280, hide: 1 },
    { id: 'need', label: 'need', sub: '12 − 7 = 5', kind: 'note', x: 120, y: 310, w: 160, appear: 1 },
    { id: 'seen', label: 'seen', sub: 'map: { }', kind: 'data', icon: 'table', x: 480, y: 310, w: 240, appear: 1 },
    { id: 'ans', label: 'answer', sub: '[0, 3]', kind: 'metric', icon: 'check', x: 820, y: 310, w: 160, appear: 3 },
  ],
  edges: [
    { id: 'e0', from: 'c0', to: 'seen', appear: 1 },
    { id: 'e1', from: 'c1', to: 'seen', appear: 1 },
    { id: 'e2', from: 'c2', to: 'seen', appear: 1 },
    { id: 'look', from: 'need', to: 'seen', appear: 1 },
    { id: 'out', from: 'seen', to: 'ans', label: 'found', appear: 3 },
  ],
  steps: [
    { title: 'The question: which two add up to 12?',
      text: ['You get <code>nums = [7, 2, 9, 5, 1]</code> and <code>target = 12</code>. Return the two indices whose values sum to 12. Exactly one pair works.',
        'Trying every pair is <b>O(n²)</b>: 10 sums here, about 5 billion for 100,000 numbers.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'tgt', 'pairs'],
      metrics: [{ label: 'Pairs, n = 5', value: '10' }, { label: 'Pairs, n = 100,000', value: '≈ 5 × 10⁹', tone: 'bad' }] },
    { title: 'Ask for the partner, then remember yourself',
      text: ['At each value <code>x</code>, the only partner that works is <code>12 − x</code>. For 7 that is 5.',
        'Ask a <b>hash map</b> of values seen so far: is 5 there? Not yet. So store <code>7 → index 0</code> and move on.'],
      focus: ['c0', 'tgt', 'need', 'seen', 'look', 'e0'], states: { c0: 'pulse' },
      flows: [{ edge: 'look', label: '5?', tone: 'info' }, { edge: 'e0', label: '7 → 0', tone: 'info', delay: 1 }],
      subs: { seen: '{ 7: 0 }' }, code: ['init', 'loop', 'need', 'check', 'store'] },
    { title: '2 and 9 find nobody',
      text: ['2 needs 10, 9 needs 3. Neither is in the map, so each is stored with its index.',
        'The map now answers "where did I see value v?" for everything left of the current index.'],
      focus: ['c1', 'c2', 'tgt', 'need', 'seen', 'e1', 'e2', 'look'],
      flows: [{ edge: 'look', label: '10? 3?', tone: 'info' }, { edge: 'e1', label: '2 → 1', tone: 'info', delay: 0.6 }, { edge: 'e2', label: '9 → 2', tone: 'info', delay: 1.4 }],
      subs: { need: '12 − 9 = 3', seen: '{ 7: 0, 2: 1, 9: 2 }' }, code: ['need', 'check', 'store'] },
    { title: '5 needs 7, and 7 is in the map',
      text: ['Index 3 holds 5. Its partner <code>12 − 5 = 7</code> is in the map at index 0. <b>Return [0, 3]</b>: the stored index first, the current one second.'],
      focus: ['c3', 'tgt', 'need', 'seen', 'look', 'ans', 'out'], states: { c0: 'good', c3: 'good', ans: 'good' },
      flows: [{ edge: 'look', label: '7?', tone: 'good' }, { edge: 'out', tone: 'good', delay: 1.2 }],
      subs: { need: '12 − 5 = 7' }, callout: { node: 'seen', text: 'seen[7] = 0 → [0, 3]', below: true }, code: ['check', 'found'] },
    { title: 'One pass, one map',
      text: ['Each value costs one lookup and one insert, both O(1): time is O(n), and the map takes O(n) space.',
        'Check <b>before</b> you store, so a value never pairs with itself (think <code>6 + 6 = 12</code> with a single 6).'],
      states: { seen: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      takeaway: 'Looking for a partner? Compute what it must be, then ask a hash map.' },
  ],
  code: {
    py: `
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        seen = {}                           #@init
        for i, x in enumerate(nums):        #@loop
            need = target - x               #@need
            if need in seen:                #@check
                return [seen[need], i]      #@found
            seen[x] = i                     #@store
        return []
`,
    ts: `
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();   //@init
  for (let i = 0; i < nums.length; i++) {   //@loop
    const need = target - nums[i];          //@need
    if (seen.has(need)) {                   //@check
      return [seen.get(need)!, i];          //@found
    }
    seen.set(nums[i], i);                   //@store
  }
  return [];
}
`,
    js: `
var twoSum = function (nums, target) {
  const seen = new Map();                   //@init
  for (let i = 0; i < nums.length; i++) {   //@loop
    const need = target - nums[i];          //@need
    if (seen.has(need)) {                   //@check
      return [seen.get(need), i];           //@found
    }
    seen.set(nums[i], i);                   //@store
  }
  return [];
};
`,
    java: `
class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();   //@init
        for (int i = 0; i < nums.length; i++) {         //@loop
            int need = target - nums[i];                //@need
            if (seen.containsKey(need)) {               //@check
                return new int[] { seen.get(need), i }; //@found
            }
            seen.put(nums[i], i);                       //@store
        }
        return new int[0];
    }
}
`,
  },
  quiz: [
    { q: '<code>nums = [4, 6, 1, 8]</code>, <code>target = 9</code>. What is in the map when the answer is found?',
      options: ['<code>{ 4: 0 }</code>', '<code>{ 4: 0, 6: 1, 1: 2 }</code>', '<code>{ 4: 0, 6: 1 }</code>', '<code>{ 4: 0, 6: 1, 1: 2, 8: 3 }</code>'],
      answer: 1, why: 'At 1 (index 2) the partner 8 is not stored yet; at 8 (index 3) the partner 1 is. You return before storing 8, so the map holds 4, 6 and 1.' },
    { q: '<code>nums = [6, 3]</code>, <code>target = 12</code>. Why must you check the map before storing 6?',
      options: ['Otherwise 6 would find itself and return [0, 0]', 'Storing first is slower', 'Maps cannot hold the value 6', 'It makes no difference'],
      answer: 0, why: 'Each index may be used once. Checking first means the map only holds earlier indices, never the current one.' },
  ],
  readMore: [{ title: 'Two Sum', url: 'https://leetcode.com/problems/two-sum/' }],
});
