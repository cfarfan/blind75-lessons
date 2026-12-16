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
        'Brute force compares every pair. For 4 numbers that is 6 checks; for 100,000 numbers it is about <b>5 billion</b>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'pairs'],
      metrics: [{ label: 'Pairs, n = 4', value: '6' }, { label: 'Pairs, n = 100,000', value: '≈ 5 × 10⁹', tone: 'bad' }] },
    { title: 'Keep a set of values you have seen',
      text: ['Walk the array once. Before moving on, drop each value into a <b>hash set</b>. Asking a set "do you contain 1?" takes O(1), however big it gets.',
        'First value: 1. The set is empty, so 1 is new. Add it.'],
      focus: ['c0', 'seen', 'e0'], states: { c0: 'pulse' },
      flows: [{ edge: 'e0', label: 'add 1', tone: 'info' }], subs: { seen: 'set: { 1 }' }, code: ['init', 'loop', 'check', 'add'] },
    { title: '2 and 3 are new too',
      text: ['Same move for each value: check the set, then add. 2 is not there, 3 is not there.',
        'The set now holds <b>everything to the left</b> of where you stand.'],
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
        'Time is O(n): one look per value. Memory is O(n) for the set. Sorting first and comparing neighbors also works with O(1) extra memory, but costs O(n log n).'],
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
    cpp: `
class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;               //@init
        for (int x : nums) {                   //@loop
            if (seen.count(x)) {               //@check
                return true;                   //@found
            }
            seen.insert(x);                    //@add
        }
        return false;                          //@end
    }
};
`,
    go: `
func containsDuplicate(nums []int) bool {
    seen := make(map[int]bool)                 //@init
    for _, x := range nums {                   //@loop
        if seen[x] {                           //@check
            return true                        //@found
        }
        seen[x] = true                         //@add
    }
    return false                               //@end
}
`,
  },
  quiz: [
    { q: 'You must find whether any word repeats in a list of 1 million words. What is the best first idea?',
      options: ['Compare every pair of words', 'Put each word in a hash set, checking before you add', 'Count letters in each word', 'Binary search each word in the unsorted list'],
      answer: 1, why: 'A set check is O(1), so one pass is O(n). Every pair would be about 5 × 10¹¹ comparisons, and binary search needs a sorted list.' },
    { q: 'You may not use extra memory beyond a few variables. Which approach still works?',
      options: ['A hash set', 'Sort the array in place, then compare each value with its neighbor', 'A hash map of counts', 'Recursion over all subsets'],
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
    { id: 'naive', label: 'Brute force', sub: 'for each letter of s, scan t to find and cross it out', kind: 'note', x: 480, y: 300, w: 260, hide: 1 },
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
        if (s.length() != t.length()) return false;      //@len
        Map<Character, Integer> count = new HashMap<>(); //@init
        for (char c : s.toCharArray()) {                 //@adds
            count.merge(c, 1, Integer::sum);             //@adds
        }
        for (char c : t.toCharArray()) {                 //@subt
            int left = count.getOrDefault(c, 0) - 1;     //@subt
            if (left < 0) return false;                  //@neg
            count.put(c, left);                          //@subt
        }
        return true;                                     //@end
    }
}
`,
    cpp: `
class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;          //@len
        unordered_map<char, int> count;                  //@init
        for (char c : s) {                               //@adds
            count[c]++;                                  //@adds
        }
        for (char c : t) {                               //@subt
            if (--count[c] < 0) return false;            //@subt,neg
        }
        return true;                                     //@end
    }
};
`,
    go: `
func isAnagram(s string, t string) bool {
    if len(s) != len(t) {                                //@len
        return false                                     //@len
    }
    count := make(map[rune]int)                          //@init
    for _, c := range s {                                //@adds
        count[c]++                                       //@adds
    }
    for _, c := range t {                                //@subt
        count[c]--                                       //@subt
        if count[c] < 0 {                                //@neg
            return false                                 //@neg
        }
    }
    return true                                          //@end
}
`,
  },
  quiz: [
    { q: 'You count s = "aab" into a map, then subtract t = "abb". When do you return?',
      options: ['After the first a of t', 'On the second b of t: its count drops to −1', 'Only after the whole loop, when you check every count', 'Never: lengths are equal, so it is true'],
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
      text: ['You get <code>nums = [7, 2, 9, 5, 1]</code> and <code>target = 12</code>. Return the two indexes whose values sum to 12. Exactly one pair works.',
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
      text: ['2 needs 10, 9 needs 3. Neither is in the map, so each is <b>stored with its index</b>.',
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
    cpp: `
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;                   //@init
        for (int i = 0; i < (int)nums.size(); i++) {    //@loop
            int need = target - nums[i];                //@need
            if (seen.count(need)) {                     //@check
                return { seen[need], i };               //@found
            }
            seen[nums[i]] = i;                          //@store
        }
        return {};
    }
};
`,
    go: `
func twoSum(nums []int, target int) []int {
    seen := make(map[int]int)                           //@init
    for i, x := range nums {                            //@loop
        need := target - x                              //@need
        if j, ok := seen[need]; ok {                    //@check
            return []int{j, i}                          //@found
        }
        seen[x] = i                                     //@store
    }
    return nil
}
`,
  },
  quiz: [
    { q: 'nums = [4, 6, 1, 8], target = 9. What is in the map when the answer is found?',
      options: ['{ 4: 0 }', '{ 4: 0, 6: 1, 1: 2 }', '{ 4: 0, 6: 1 }', '{ 4: 0, 6: 1, 1: 2, 8: 3 }'],
      answer: 1, why: 'At 1 (index 2) the partner 8 is not stored yet; at 8 (index 3) the partner 1 is. You return before storing 8, so the map holds 4, 6 and 1.' },
    { q: 'nums = [6, 3], target = 12. Why must you check the map before storing 6?',
      options: ['Otherwise 6 would find itself and return [0, 0]', 'Storing first is slower', 'Maps cannot hold the value 6', 'It makes no difference'],
      answer: 0, why: 'Each index may be used once. Checking first means the map only holds earlier indexes, never the current one.' },
  ],
  readMore: [{ title: 'Two Sum', url: 'https://leetcode.com/problems/two-sum/' }],
});

window.LESSONS.push({
  id: 'group-anagrams',
  step: 0,
  title: 'Group Anagrams: same key, same bucket',
  summary: 'Put words made of the same letters together. Give each word a key (its letters sorted) and group by that key in a hash map: one pass, no pairwise comparisons.',
  height: 440,
  groups: [{ id: 'arr', label: 'strs', x: 170, y: 40, w: 620, h: 110 }],
  nodes: [
    { id: 'c0', label: 'arc', tag: '0', kind: 'cell', x: 240, y: 105, w: 80 },
    { id: 'c1', label: 'dog', tag: '1', kind: 'cell', x: 360, y: 105, w: 80 },
    { id: 'c2', label: 'car', tag: '2', kind: 'cell', x: 480, y: 105, w: 80 },
    { id: 'c3', label: 'god', tag: '3', kind: 'cell', x: 600, y: 105, w: 80 },
    { id: 'c4', label: 'cat', tag: '4', kind: 'cell', x: 720, y: 105, w: 80 },
    { id: 'naive', label: 'Brute force', sub: 'compare every pair of words with an anagram check: 10 pairs for 5 words', kind: 'note', x: 480, y: 320, w: 300, hide: 1 },
    { id: 'kA', label: 'key "acr"', sub: '[arc]', kind: 'data', icon: 'box', x: 230, y: 330, w: 190, appear: 1 },
    { id: 'kD', label: 'key "dgo"', sub: '[dog]', kind: 'data', icon: 'box', x: 480, y: 330, w: 190, appear: 2 },
    { id: 'kC', label: 'key "act"', sub: '[cat]', kind: 'data', icon: 'box', x: 730, y: 330, w: 190, appear: 4 },
  ],
  edges: [
    { id: 'e0', from: 'c0', to: 'kA', appear: 1 },
    { id: 'e1', from: 'c1', to: 'kD', appear: 2 },
    { id: 'e2', from: 'c2', to: 'kA', appear: 3 },
    { id: 'e3', from: 'c3', to: 'kD', appear: 3 },
    { id: 'e4', from: 'c4', to: 'kC', appear: 4 },
  ],
  steps: [
    { title: 'The question: which words share their letters?',
      text: ['You get <code>strs = ["arc", "dog", "car", "god", "cat"]</code>. Return the words in groups, where each group holds anagrams of each other.',
        'Comparing every pair of words is <b>O(n²)</b> anagram checks, and you would still have to merge the matches into groups.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'naive'],
      metrics: [{ label: 'Pairs, n = 5', value: '10' }, { label: 'Pairs, n = 10,000', value: '≈ 5 × 10⁷', tone: 'bad' }] },
    { title: 'Give every word a key',
      text: ['Anagrams look identical once their letters are sorted: <code>"arc"</code> and <code>"car"</code> both become <code>"acr"</code>. That sorted string is a <b>canonical key</b>.',
        'Use a hash map from key to list. <code>"arc"</code> has key <code>"acr"</code>, which is new: start a list.'],
      focus: ['c0', 'kA', 'e0'], states: { c0: 'pulse' },
      flows: [{ edge: 'e0', label: '"acr"', tone: 'info' }], code: ['init', 'loop', 'key', 'add'] },
    { title: '"dog" gets its own bucket',
      text: ['<code>"dog"</code> sorts to <code>"dgo"</code>. No list has that key yet, so the map gets a <b>second key</b> with <code>[dog]</code>.'],
      focus: ['c1', 'kD', 'e1'], states: { c1: 'pulse' },
      flows: [{ edge: 'e1', label: '"dgo"', tone: 'info' }], code: ['key', 'add'] },
    { title: 'Matching keys land together',
      text: ['<code>"car"</code> sorts to <code>"acr"</code>: that key exists, so <code>car</code> joins <code>arc</code>. <code>"god"</code> sorts to <code>"dgo"</code> and joins <code>dog</code>.',
        'No word is ever compared with another word. The <b>map lookup</b> does the matching.'],
      focus: ['c2', 'c3', 'kA', 'kD', 'e2', 'e3'], states: { kA: 'good', kD: 'good' },
      flows: [{ edge: 'e2', label: '"acr"', tone: 'good' }, { edge: 'e3', label: '"dgo"', tone: 'good', delay: 0.9 }],
      subs: { kA: '[arc, car]', kD: '[dog, god]' }, code: ['key', 'add'] },
    { title: '"cat" is alone, and you are done',
      text: ['<code>"cat"</code> sorts to <code>"act"</code>, a new key. The loop ends; <b>return the map\'s values</b>: <code>[[arc, car], [dog, god], [cat]]</code>. Any order of groups is fine.'],
      focus: ['c4', 'kA', 'kD', 'kC', 'e4'], states: { kA: 'good', kD: 'good', kC: 'good' },
      flows: [{ edge: 'e4', label: '"act"', tone: 'info' }], code: ['add', 'ret'] },
    { title: 'Cost: sorting each word',
      text: ['For <code>n</code> words of length up to <code>k</code>, each key costs O(k log k), so time is <b>O(n × k log k)</b>. The map stores every word once: O(n × k).',
        'A key of 26 letter counts (like <code>"1#0#1#…"</code>) avoids the sort and gives O(n × k).'],
      states: { kA: 'good', kD: 'good', kC: 'good' },
      metrics: [{ label: 'Time', value: 'O(n × k log k)', tone: 'good' }, { label: 'Space', value: 'O(n × k)', tone: 'info' }],
      takeaway: 'To group things that are "the same", map each to a canonical key and bucket by it.' },
  ],
  code: {
    py: `
class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        groups = defaultdict(list)          #@init
        for s in strs:                      #@loop
            key = "".join(sorted(s))        #@key
            groups[key].append(s)           #@add
        return list(groups.values())        #@ret
`,
    ts: `
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();      //@init
  for (const s of strs) {                          //@loop
    const key = [...s].sort().join("");            //@key
    if (!groups.has(key)) groups.set(key, []);     //@add
    groups.get(key)!.push(s);                      //@add
  }
  return [...groups.values()];                     //@ret
}
`,
    js: `
var groupAnagrams = function (strs) {
  const groups = new Map();                        //@init
  for (const s of strs) {                          //@loop
    const key = [...s].sort().join("");            //@key
    if (!groups.has(key)) groups.set(key, []);     //@add
    groups.get(key).push(s);                       //@add
  }
  return [...groups.values()];                     //@ret
};
`,
    java: `
class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        Map<String, List<String>> groups = new HashMap<>();             //@init
        for (String s : strs) {                                         //@loop
            char[] cs = s.toCharArray();                                //@key
            Arrays.sort(cs);                                            //@key
            String key = new String(cs);                                //@key
            groups.computeIfAbsent(key, x -> new ArrayList<>()).add(s); //@add
        }
        return new ArrayList<>(groups.values());                        //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;                   //@init
        for (const string& s : strs) {                                  //@loop
            string key = s;                                             //@key
            sort(key.begin(), key.end());                               //@key
            groups[key].push_back(s);                                   //@add
        }
        vector<vector<string>> res;                                     //@ret
        for (auto& [_, g] : groups) res.push_back(move(g));             //@ret
        return res;                                                     //@ret
    }
};
`,
    go: `
func groupAnagrams(strs []string) [][]string {
    groups := make(map[string][]string)                                 //@init
    for _, s := range strs {                                            //@loop
        b := []byte(s)                                                  //@key
        slices.Sort(b)                                                  //@key
        key := string(b)                                                //@key
        groups[key] = append(groups[key], s)                            //@add
    }
    res := make([][]string, 0, len(groups))                             //@ret
    for _, g := range groups {                                          //@ret
        res = append(res, g)                                            //@ret
    }
    return res                                                          //@ret
}
`,
  },
  quiz: [
    { q: 'Which two words end up in the same group?',
      options: ['"note" and "tone"', '"note" and "notes"', '"loop" and "lop"', '"tea" and "tee"'],
      answer: 0, why: 'Both sort to "enot". Words of different length, or with different letter counts, always get different keys.' },
    { q: 'Why can\'t you use the set of letters, like {a, b}, as the key?',
      options: ['Sets are slower than strings', 'Sets cannot be map keys in any language', '"aab" and "abb" would share a key but are not anagrams', 'It would group too few words'],
      answer: 2, why: 'A key must capture how many of each letter, not only which letters. Sorted letters or a 26-count tuple both do.' },
  ],
  readMore: [{ title: 'Group Anagrams', url: 'https://leetcode.com/problems/group-anagrams/' }],
});

window.LESSONS.push({
  id: 'top-k-frequent-elements',
  step: 0,
  title: 'Top K Frequent Elements: buckets indexed by count',
  summary: 'Return the k values that appear most often. Count them, then drop each value into a bucket numbered by its count and read the buckets from the top: O(n), no sorting.',
  height: 500,
  groups: [
    { id: 'arr', label: 'nums', x: 190, y: 40, w: 560, h: 110 },
    { id: 'bk', label: 'buckets', x: 190, y: 360, w: 560, h: 115, appear: 2 },
  ],
  nodes: [
    { id: 'c0', label: '4', tag: '0', kind: 'cell', x: 230, y: 105, w: 56 },
    { id: 'c1', label: '1', tag: '1', kind: 'cell', x: 310, y: 105, w: 56 },
    { id: 'c2', label: '4', tag: '2', kind: 'cell', x: 390, y: 105, w: 56 },
    { id: 'c3', label: '2', tag: '3', kind: 'cell', x: 470, y: 105, w: 56 },
    { id: 'c4', label: '1', tag: '4', kind: 'cell', x: 550, y: 105, w: 56 },
    { id: 'c5', label: '4', tag: '5', kind: 'cell', x: 630, y: 105, w: 56 },
    { id: 'c6', label: '3', tag: '6', kind: 'cell', x: 710, y: 105, w: 56 },
    { id: 'naive', label: 'Brute force', sub: 'count, then sort the values by count', kind: 'note', x: 470, y: 260, w: 260, hide: 1 },
    { id: 'count', label: 'count', sub: '{ 4: 3, 1: 2, 2: 1, 3: 1 }', kind: 'data', icon: 'table', x: 470, y: 260, w: 280, appear: 1 },
    { id: 'b1', label: '2, 3', tag: '1', kind: 'cell', x: 230, y: 425, w: 62, appear: 2 },
    { id: 'b2', label: '1', tag: '2', kind: 'cell', x: 310, y: 425, w: 62, appear: 2 },
    { id: 'b3', label: '4', tag: '3', kind: 'cell', x: 390, y: 425, w: 62, appear: 2 },
    { id: 'b4', label: '·', tag: '4', kind: 'cell', x: 470, y: 425, w: 62, appear: 2 },
    { id: 'b5', label: '·', tag: '5', kind: 'cell', x: 550, y: 425, w: 62, appear: 2 },
    { id: 'b6', label: '·', tag: '6', kind: 'cell', x: 630, y: 425, w: 62, appear: 2 },
    { id: 'b7', label: '·', tag: '7', kind: 'cell', x: 710, y: 425, w: 62, appear: 2 },
    { id: 'ans', label: 'answer', sub: '[4, 1]', kind: 'metric', icon: 'rank', x: 150, y: 260, w: 150, appear: 3 },
  ],
  edges: [
    { id: 'n0', from: 'c0', to: 'count', appear: 1 },
    { id: 'n3', from: 'c3', to: 'count', appear: 1 },
    { id: 'n6', from: 'c6', to: 'count', appear: 1 },
    { id: 'f1', from: 'count', to: 'b1', appear: 2 },
    { id: 'f2', from: 'count', to: 'b2', appear: 2 },
    { id: 'f3', from: 'count', to: 'b3', appear: 2 },
    { id: 'r3', from: 'b3', to: 'ans', appear: 3 },
    { id: 'r2', from: 'b2', to: 'ans', appear: 3 },
  ],
  steps: [
    { title: 'The question: the k most common values',
      text: ['You get <code>nums = [4, 1, 4, 2, 1, 4, 3]</code> and <code>k = 2</code>. Return the 2 values that appear most often, in any order.',
        'Counting is easy. The obvious next move is to <b>sort</b> the values by count: O(n log n). You can skip the sort.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'naive'],
      metrics: [{ label: 'Count + sort', value: 'O(n log n)', tone: 'warn' }, { label: 'k', value: '2' }] },
    { title: 'Count every value',
      text: ['One pass with a <b>hash map</b>: <code>4</code> appears 3 times, <code>1</code> twice, <code>2</code> and <code>3</code> once each.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'count', 'n0', 'n3', 'n6'],
      flows: [{ edge: 'n0', label: '+1', tone: 'info' }, { edge: 'n3', tone: 'info' }, { edge: 'n6', tone: 'info' }], code: 'count' },
    { title: 'Bucket each value by its count',
      text: ['A count is between 1 and <code>n = 7</code>. So make an array of <code>n + 1</code> lists and put each value in the list at its count: <code>4</code> in bucket 3, <code>1</code> in bucket 2, <code>2</code> and <code>3</code> in bucket 1.',
        'That is <b>bucket sort</b>: the count is the index, so nothing is compared.'],
      focus: ['count', 'bk', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'f1', 'f2', 'f3'],
      flows: [{ edge: 'f3', label: '4', tone: 'info' }, { edge: 'f2', label: '1', tone: 'info', delay: 0.5 }, { edge: 'f1', label: '2, 3', tone: 'info', delay: 1 }],
      code: ['buckets', 'fill'] },
    { title: 'Read from the top bucket down',
      text: ['Walk from bucket 7 down. 7 to 4 are empty. Bucket 3 gives <code>4</code>, bucket 2 gives <code>1</code>. You have <code>k = 2</code> values: <b>stop</b> and return <code>[4, 1]</code>.'],
      focus: ['bk', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'ans', 'r2', 'r3'], states: { b3: 'good', b2: 'good', ans: 'good' },
      flows: [{ edge: 'r3', label: '4', tone: 'good' }, { edge: 'r2', label: '1', tone: 'good', delay: 0.8 }],
      callout: { node: 'ans', text: 'len(res) == k → done' }, code: ['walk', 'take', 'stop'] },
    { title: 'Why buckets and not a heap',
      text: ['A <b>min-heap</b> of size k also works: O(n log k), and it shines when values stream in. Here the whole array is known and counts never exceed n, so buckets give a plain O(n) with simpler code.'],
      states: { b3: 'good', b2: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }, { label: 'Heap instead', value: 'O(n log k)', tone: 'info' }],
      takeaway: 'When the sort key is a small whole number (≤ n), use it as an array index: bucket sort.' },
  ],
  code: {
    py: `
class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        count = Counter(nums)                           #@count
        buckets = [[] for _ in range(len(nums) + 1)]    #@buckets
        for x, c in count.items():                      #@fill
            buckets[c].append(x)                        #@fill
        res = []                                        #@walk
        for c in range(len(nums), 0, -1):               #@walk
            for x in buckets[c]:                        #@take
                res.append(x)                           #@take
                if len(res) == k:                       #@stop
                    return res                          #@stop
        return res
`,
    ts: `
function topKFrequent(nums: number[], k: number): number[] {
  const count = new Map<number, number>();                            //@count
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);        //@count
  const buckets: number[][] = Array.from({ length: nums.length + 1 }, () => []); //@buckets
  for (const [x, c] of count) buckets[c].push(x);                     //@fill
  const res: number[] = [];                                           //@walk
  for (let c = nums.length; c > 0; c--) {                             //@walk
    for (const x of buckets[c]) {                                     //@take
      res.push(x);                                                    //@take
      if (res.length === k) return res;                               //@stop
    }
  }
  return res;
}
`,
    js: `
var topKFrequent = function (nums, k) {
  const count = new Map();                                            //@count
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);        //@count
  const buckets = Array.from({ length: nums.length + 1 }, () => []);  //@buckets
  for (const [x, c] of count) buckets[c].push(x);                     //@fill
  const res = [];                                                     //@walk
  for (let c = nums.length; c > 0; c--) {                             //@walk
    for (const x of buckets[c]) {                                     //@take
      res.push(x);                                                    //@take
      if (res.length === k) return res;                               //@stop
    }
  }
  return res;
};
`,
    java: `
class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();                  //@count
        for (int x : nums) count.merge(x, 1, Integer::sum);             //@count
        List<List<Integer>> buckets = new ArrayList<>();                //@buckets
        for (int i = 0; i <= nums.length; i++) buckets.add(new ArrayList<>()); //@buckets
        for (var e : count.entrySet()) buckets.get(e.getValue()).add(e.getKey()); //@fill
        int[] res = new int[k];                                         //@walk
        int i = 0;                                                      //@walk
        for (int c = nums.length; c > 0; c--) {                         //@walk
            for (int x : buckets.get(c)) {                              //@take
                res[i++] = x;                                           //@take
                if (i == k) return res;                                 //@stop
            }
        }
        return res;
    }
}
`,
    cpp: `
class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;                                  //@count
        for (int x : nums) count[x]++;                                  //@count
        vector<vector<int>> buckets(nums.size() + 1);                   //@buckets
        for (auto& [x, c] : count) buckets[c].push_back(x);             //@fill
        vector<int> res;                                                //@walk
        for (int c = (int)nums.size(); c > 0; c--) {                    //@walk
            for (int x : buckets[c]) {                                  //@take
                res.push_back(x);                                       //@take
                if ((int)res.size() == k) return res;                   //@stop
            }
        }
        return res;
    }
};
`,
    go: `
func topKFrequent(nums []int, k int) []int {
    count := make(map[int]int)                                          //@count
    for _, x := range nums {                                            //@count
        count[x]++                                                      //@count
    }
    buckets := make([][]int, len(nums)+1)                               //@buckets
    for x, c := range count {                                           //@fill
        buckets[c] = append(buckets[c], x)                              //@fill
    }
    res := make([]int, 0, k)                                            //@walk
    for c := len(nums); c > 0; c-- {                                    //@walk
        for _, x := range buckets[c] {                                  //@take
            res = append(res, x)                                        //@take
            if len(res) == k {                                          //@stop
                return res                                              //@stop
            }
        }
    }
    return res
}
`,
  },
  quiz: [
    { q: 'nums = [5, 5, 6, 7, 7, 7]. Which bucket holds 7, and how many buckets does the array have?',
      options: ['Bucket 7; 7 buckets', 'Bucket 3; 7 buckets (0 to 6)', 'Bucket 1; 3 buckets', 'Bucket 3; 4 buckets (one per count seen)'],
      answer: 1, why: 'The bucket index is the count (7 appears 3 times). The array has n + 1 = 7 slots because no count can exceed n = 6.' },
    { q: 'You get a map of 1,000 pages to view counts of up to 2 billion, and want the top 3 pages. Which fits better?',
      options: ['A bucket array indexed by view count', 'A hash set of the counts', 'A min-heap of size 3, fed with every page', 'Comparing every pair of pages'],
      answer: 2, why: 'Buckets only work when the count is a small index (at most n). With huge counts, a size-k heap does it in O(m log k) for m pages.' },
  ],
  readMore: [{ title: 'Top K Frequent Elements', url: 'https://leetcode.com/problems/top-k-frequent-elements/' }],
});

window.LESSONS.push({
  id: 'encode-and-decode-strings',
  step: 0,
  title: 'Encode and Decode Strings: say the length first',
  summary: 'Pack a list of strings into one string and unpack it exactly, whatever characters they contain. Write each string\'s length before it, so the decoder never has to guess where a string ends.',
  height: 500,
  groups: [
    { id: 'gin', label: 'strs', x: 200, y: 40, w: 560, h: 110 },
    { id: 'gout', label: 'decode(s)', x: 200, y: 360, w: 560, h: 110, appear: 3 },
  ],
  nodes: [
    { id: 'c0', label: 'hi', tag: '0', kind: 'cell', x: 280, y: 105, w: 90 },
    { id: 'c1', label: 'a,b', tag: '1', kind: 'cell', x: 410, y: 105, w: 90 },
    { id: 'c2', label: '""', tag: '2', kind: 'cell', x: 550, y: 105, w: 90 },
    { id: 'c3', label: 'cat', tag: '3', kind: 'cell', x: 680, y: 105, w: 90 },
    { id: 'naive', label: 'Join with ","', sub: '"hi,a,b,,cat" splits back into 5 pieces', kind: 'note', x: 480, y: 260, w: 300, hide: 1 },
    { id: 'enc', label: 'encoded s', sub: '"2#hi"', kind: 'data', icon: 'letter', x: 480, y: 260, w: 300, appear: 1 },
    { id: 'o0', label: 'hi', tag: '0', kind: 'cell', x: 280, y: 425, w: 90, appear: 3 },
    { id: 'o1', label: 'a,b', tag: '1', kind: 'cell', x: 410, y: 425, w: 90, appear: 4 },
    { id: 'o2', label: '""', tag: '2', kind: 'cell', x: 550, y: 425, w: 90, appear: 4 },
    { id: 'o3', label: 'cat', tag: '3', kind: 'cell', x: 680, y: 425, w: 90, appear: 4 },
  ],
  edges: [
    { id: 'e0', from: 'c0', to: 'enc', appear: 1 },
    { id: 'e1', from: 'c1', to: 'enc', appear: 2 },
    { id: 'e2', from: 'c2', to: 'enc', appear: 2 },
    { id: 'e3', from: 'c3', to: 'enc', appear: 2 },
    { id: 'd0', from: 'enc', to: 'o0', appear: 3 },
    { id: 'd1', from: 'enc', to: 'o1', appear: 4 },
    { id: 'd2', from: 'enc', to: 'o2', appear: 4 },
    { id: 'd3', from: 'enc', to: 'o3', appear: 4 },
  ],
  steps: [
    { title: 'The question: one string there, the same list back',
      text: ['Write <code>encode(strs)</code> that turns <code>["hi", "a,b", "", "cat"]</code> into one string, and <code>decode</code> that rebuilds the exact list. Strings may hold any character.',
        'Joining with a <b>delimiter</b> breaks as soon as a string contains it: <code>"a,b"</code> splits in two and you get 5 strings back.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'naive'], states: { c1: 'bad' },
      metrics: [{ label: 'Strings in', value: '4' }, { label: 'Strings out', value: '5', tone: 'bad' }] },
    { title: 'Write the length, a #, then the string',
      text: ['Before each string, write its <b>length</b> and a <code>#</code>. <code>"hi"</code> becomes <code>2#hi</code>.',
        'The <code>#</code> only marks where the number ends. The decoder will never search the text itself for it.'],
      focus: ['c0', 'enc', 'e0'], states: { c0: 'pulse' },
      flows: [{ edge: 'e0', label: '2#hi', tone: 'info' }], code: 'enc' },
    { title: 'Commas and empty strings are just data',
      text: ['<code>"a,b"</code> becomes <code>3#a,b</code>, the empty string <code>0#</code>, and <code>"cat"</code> <code>3#cat</code>.',
        'The whole list is <code>2#hi3#a,b0#3#cat</code>: one pass, one <b>length-prefixed</b> string.'],
      focus: ['c1', 'c2', 'c3', 'enc', 'e1', 'e2', 'e3'],
      flows: [{ edge: 'e1', label: '3#a,b', tone: 'info' }, { edge: 'e2', label: '0#', tone: 'info', delay: 0.6 }, { edge: 'e3', label: '3#cat', tone: 'info', delay: 1.2 }],
      subs: { enc: '"2#hi3#a,b0#3#cat"' }, code: 'enc' },
    { title: 'Decode: read the number, take that many',
      text: ['Start at <code>i = 0</code>. Read digits up to the first <code>#</code>: the length is 2. Take the next 2 characters, <code>"hi"</code>, and <b>jump</b> <code>i</code> past them.'],
      focus: ['enc', 'gout', 'o0', 'd0'], states: { o0: 'good' },
      flows: [{ edge: 'd0', label: 'hi', tone: 'good' }],
      callout: { node: 'enc', text: '"2#" → take 2 chars → "hi"' }, code: ['dinit', 'dloop', 'len', 'take', 'jump'] },
    { title: 'Repeat until the end',
      text: ['Next, <code>3#</code> takes <code>"a,b"</code>: the comma is copied, never parsed. <code>0#</code> takes nothing, so the empty string survives. <code>3#</code> takes <code>"cat"</code>.',
        'Four strings out, <b>exactly</b> as they went in.'],
      focus: ['enc', 'gout', 'o1', 'o2', 'o3', 'd1', 'd2', 'd3'], states: { o0: 'good', o1: 'good', o2: 'good', o3: 'good' },
      flows: [{ edge: 'd1', label: 'a,b', tone: 'good' }, { edge: 'd2', label: '""', tone: 'good', delay: 0.6 }, { edge: 'd3', label: 'cat', tone: 'good', delay: 1.2 }],
      metrics: [{ label: 'Strings in', value: '4' }, { label: 'Strings out', value: '4', tone: 'good' }], code: ['len', 'take', 'jump', 'dret'] },
    { title: 'Linear both ways',
      text: ['Encode and decode each touch every character once: O(N) time for N total characters, plus a few digits per string.',
        'This is <b>length-prefix framing</b>, the same idea as HTTP\'s <code>Content-Length</code> or a network packet header.'],
      states: { enc: 'good' },
      metrics: [{ label: 'Time', value: 'O(N)', tone: 'good' }, { label: 'Space', value: 'O(N)', tone: 'info' }],
      takeaway: 'Can\'t trust a delimiter? Send the length first, then the bytes.' },
  ],
  code: {
    py: `
class Codec:
    def encode(self, strs: List[str]) -> str:
        return "".join(f"{len(s)}#{s}" for s in strs)   #@enc

    def decode(self, s: str) -> List[str]:
        res, i = [], 0                      #@dinit
        while i < len(s):                   #@dloop
            j = s.index("#", i)             #@len
            n = int(s[i:j])                 #@len
            res.append(s[j + 1:j + 1 + n])  #@take
            i = j + 1 + n                   #@jump
        return res                          #@dret
`,
    ts: `
function encode(strs: string[]): string {
  return strs.map((s) => s.length + "#" + s).join("");   //@enc
}

function decode(s: string): string[] {
  const res: string[] = [];               //@dinit
  let i = 0;                              //@dinit
  while (i < s.length) {                  //@dloop
    const j = s.indexOf("#", i);          //@len
    const n = Number(s.slice(i, j));      //@len
    res.push(s.slice(j + 1, j + 1 + n));  //@take
    i = j + 1 + n;                        //@jump
  }
  return res;                             //@dret
}
`,
    js: `
var encode = function (strs) {
  return strs.map((s) => s.length + "#" + s).join("");   //@enc
};

var decode = function (s) {
  const res = [];                         //@dinit
  let i = 0;                              //@dinit
  while (i < s.length) {                  //@dloop
    const j = s.indexOf("#", i);          //@len
    const n = Number(s.slice(i, j));      //@len
    res.push(s.slice(j + 1, j + 1 + n));  //@take
    i = j + 1 + n;                        //@jump
  }
  return res;                             //@dret
};
`,
    java: `
public class Codec {
    public String encode(List<String> strs) {
        StringBuilder sb = new StringBuilder();                               //@enc
        for (String s : strs) sb.append(s.length()).append('#').append(s);    //@enc
        return sb.toString();                                                 //@enc
    }

    public List<String> decode(String s) {
        List<String> res = new ArrayList<>();           //@dinit
        int i = 0;                                      //@dinit
        while (i < s.length()) {                        //@dloop
            int j = s.indexOf('#', i);                  //@len
            int n = Integer.parseInt(s.substring(i, j)); //@len
            res.add(s.substring(j + 1, j + 1 + n));     //@take
            i = j + 1 + n;                              //@jump
        }
        return res;                                     //@dret
    }
}
`,
    cpp: `
class Codec {
public:
    string encode(vector<string>& strs) {
        string out;                                     //@enc
        for (const string& s : strs) {                  //@enc
            out += to_string(s.size()) + '#' + s;       //@enc
        }
        return out;                                     //@enc
    }

    vector<string> decode(string s) {
        vector<string> res;                             //@dinit
        int i = 0;                                      //@dinit
        while (i < (int)s.size()) {                     //@dloop
            int j = s.find('#', i);                     //@len
            int n = stoi(s.substr(i, j - i));           //@len
            res.push_back(s.substr(j + 1, n));          //@take
            i = j + 1 + n;                              //@jump
        }
        return res;                                     //@dret
    }
};
`,
    go: `
type Codec struct{}

func (c *Codec) Encode(strs []string) string {
    var sb strings.Builder                              //@enc
    for _, s := range strs {                            //@enc
        sb.WriteString(strconv.Itoa(len(s)))            //@enc
        sb.WriteByte('#')                               //@enc
        sb.WriteString(s)                               //@enc
    }
    return sb.String()                                  //@enc
}

func (c *Codec) Decode(s string) []string {
    var res []string                                    //@dinit
    i := 0                                              //@dinit
    for i < len(s) {                                    //@dloop
        j := i + strings.IndexByte(s[i:], '#')          //@len
        n, _ := strconv.Atoi(s[i:j])                    //@len
        res = append(res, s[j+1:j+1+n])                 //@take
        i = j + 1 + n                                   //@jump
    }
    return res                                          //@dret
}
`,
  },
  quiz: [
    { q: 'What does encode(["#1", "22"]) produce?',
      options: ['"#1#22"', '"2##12#22"', '"2#1#2#22"', '"#12#22"'],
      answer: 1, why: 'Each string gets its length and a # first: 2# + #1, then 2# + 22. The decoder reads 2, then copies #1 blindly.' },
    { q: 'Decoding "2##12#22", why is it safe to stop at the first # after i?',
      options: ['Strings can never contain #', 'Because the list has two strings', 'The length is written in digits only, so the first # after i must end it', 'It is not safe; you must escape #'],
      answer: 2, why: 'At position i you are always at the start of a length, never inside a string, because the previous jump skipped exactly the string\'s characters.' },
  ],
  readMore: [{ title: 'Encode and Decode Strings', url: 'https://leetcode.com/problems/encode-and-decode-strings/' }],
});

window.LESSONS.push({
  id: 'product-of-array-except-self',
  step: 0,
  title: 'Product of Array Except Self: left part times right part',
  summary: 'For each position, multiply every other value, without division. Everything except i is the product to its left times the product to its right: two passes, O(n).',
  height: 550,
  groups: [
    { id: 'gn', label: 'nums', x: 270, y: 170, w: 420, h: 100 },
    { id: 'gp', label: 'prefix', x: 270, y: 40, w: 420, h: 100, appear: 1 },
    { id: 'gs', label: 'suffix', x: 270, y: 300, w: 420, h: 100, appear: 2 },
    { id: 'ga', label: 'answer', x: 270, y: 430, w: 420, h: 100, appear: 3 },
  ],
  nodes: [
    { id: 'c0', label: '2', tag: '0', kind: 'cell', x: 330, y: 230, w: 60 },
    { id: 'c1', label: '3', tag: '1', kind: 'cell', x: 430, y: 230, w: 60 },
    { id: 'c2', label: '1', tag: '2', kind: 'cell', x: 530, y: 230, w: 60 },
    { id: 'c3', label: '4', tag: '3', kind: 'cell', x: 630, y: 230, w: 60 },
    { id: 'p0', label: '1', tag: '0', kind: 'cell', x: 330, y: 100, w: 60, appear: 1 },
    { id: 'p1', label: '2', tag: '1', kind: 'cell', x: 430, y: 100, w: 60, appear: 1 },
    { id: 'p2', label: '6', tag: '2', kind: 'cell', x: 530, y: 100, w: 60, appear: 1 },
    { id: 'p3', label: '6', tag: '3', kind: 'cell', x: 630, y: 100, w: 60, appear: 1 },
    { id: 's0', label: '12', tag: '0', kind: 'cell', x: 330, y: 360, w: 60, appear: 2 },
    { id: 's1', label: '4', tag: '1', kind: 'cell', x: 430, y: 360, w: 60, appear: 2 },
    { id: 's2', label: '4', tag: '2', kind: 'cell', x: 530, y: 360, w: 60, appear: 2 },
    { id: 's3', label: '1', tag: '3', kind: 'cell', x: 630, y: 360, w: 60, appear: 2 },
    { id: 'a0', label: '12', tag: '0', kind: 'cell', x: 330, y: 490, w: 60, appear: 3 },
    { id: 'a1', label: '8', tag: '1', kind: 'cell', x: 430, y: 490, w: 60, appear: 3 },
    { id: 'a2', label: '24', tag: '2', kind: 'cell', x: 530, y: 490, w: 60, appear: 3 },
    { id: 'a3', label: '6', tag: '3', kind: 'cell', x: 630, y: 490, w: 60, appear: 3 },
    { id: 'naive', label: 'Trap', sub: 'total ÷ nums[i] is banned, and fails on a 0', kind: 'note', x: 840, y: 230, w: 200, hide: 1 },
    { id: 'pre', label: 'pre', sub: '1 → 2 → 6 → 6 → 24', kind: 'note', x: 840, y: 100, w: 180, appear: 1 },
    { id: 'suf', label: 'suf', sub: '1 → 4 → 4 → 12 → 24', kind: 'note', x: 840, y: 360, w: 180, appear: 2 },
  ],
  edges: [
    { id: 'x0', from: 'c0', to: 'p1', appear: 1 },
    { id: 'x1', from: 'c1', to: 'p2', appear: 1 },
    { id: 'x2', from: 'c2', to: 'p3', appear: 1 },
    { id: 'y3', from: 'c3', to: 's2', appear: 2 },
    { id: 'y2', from: 'c2', to: 's1', appear: 2 },
    { id: 'y1', from: 'c1', to: 's0', appear: 2 },
    { id: 'm0', from: 's0', to: 'a0', appear: 3 },
    { id: 'm1', from: 's1', to: 'a1', appear: 3 },
    { id: 'm2', from: 's2', to: 'a2', appear: 3 },
    { id: 'm3', from: 's3', to: 'a3', appear: 3 },
  ],
  steps: [
    { title: 'The question: multiply everything but me',
      text: ['You get <code>nums = [2, 3, 1, 4]</code>. Return an array where slot <code>i</code> holds the product of every value except <code>nums[i]</code>: <code>[12, 8, 24, 6]</code>.',
        'Division is not allowed (and a 0 would break it anyway). Multiplying the others for each slot is <b>O(n²)</b>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'naive'], states: { naive: 'bad' },
      metrics: [{ label: 'Recompute per slot', value: 'O(n²)', tone: 'bad' }, { label: 'Division', value: 'not allowed', tone: 'warn' }] },
    { title: 'Pass 1: the product to the left',
      text: ['Everything except <code>i</code> = (everything left of <code>i</code>) × (everything right of <code>i</code>).',
        'Walk left to right with a running <code>pre</code>, starting at 1. Write it down, then multiply in <code>nums[i]</code>. That gives the <b>prefix products</b> <code>[1, 2, 6, 6]</code>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'gp', 'p0', 'p1', 'p2', 'p3', 'pre', 'x0', 'x1', 'x2'],
      flows: [{ edge: 'x0', label: '×2', tone: 'info' }, { edge: 'x1', label: '×3', tone: 'info', delay: 0.6 }, { edge: 'x2', label: '×1', tone: 'info', delay: 1.2 }],
      code: ['init', 'pre'] },
    { title: 'Pass 2: the product to the right',
      text: ['Now walk right to left with a running <code>suf</code>, starting at 1. Same move, mirrored: the <b>suffix products</b> are <code>[12, 4, 4, 1]</code>.',
        'Slot 3 has nothing to its right, so its suffix is 1; slot 0 has nothing to its left, so its prefix is 1.'],
      focus: ['c1', 'c2', 'c3', 'gs', 's0', 's1', 's2', 's3', 'suf', 'y1', 'y2', 'y3'],
      flows: [{ edge: 'y3', label: '×4', tone: 'info' }, { edge: 'y2', label: '×1', tone: 'info', delay: 0.6 }, { edge: 'y1', label: '×3', tone: 'info', delay: 1.2 }],
      code: 'suf' },
    { title: 'Multiply the two, slot by slot',
      text: ['<code>answer[i] = prefix[i] × suffix[i]</code>. Slot 2: left of it is <code>2 × 3 = 6</code>, right of it is <code>4</code>, so <code>24</code>.',
        'In code there is no separate suffix array: pass 2 <b>multiplies into</b> the result as it goes.'],
      focus: ['p2', 's0', 's1', 's2', 's3', 'ga', 'a0', 'a1', 'a2', 'a3', 'm0', 'm1', 'm2', 'm3'],
      states: { p2: 'pulse', s2: 'pulse', a0: 'good', a1: 'good', a2: 'good', a3: 'good' },
      flows: [{ edge: 'm2', label: '6 × 4', tone: 'good' }],
      metrics: [{ label: 'answer', value: '[12, 8, 24, 6]', tone: 'good' }], code: ['mul', 'ret'] },
    { title: 'Two passes, no division',
      text: ['Two linear passes: O(n) time. Besides the output array, you keep only <code>pre</code> and <code>suf</code>: <b>O(1) extra space</b>. Zeros need no special case.'],
      states: { a0: 'good', a1: 'good', a2: 'good', a3: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      takeaway: '"Everything except i" = what is left of i combined with what is right of i: prefix and suffix passes.' },
  ],
  code: {
    py: `
class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)                       #@init
        res = [1] * n                       #@init
        pre = 1                             #@pre
        for i in range(n):                  #@pre
            res[i] = pre                    #@pre
            pre *= nums[i]                  #@pre
        suf = 1                             #@suf
        for i in range(n - 1, -1, -1):      #@suf
            res[i] *= suf                   #@suf,mul
            suf *= nums[i]                  #@suf
        return res                          #@ret
`,
    ts: `
function productExceptSelf(nums: number[]): number[] {
  const n = nums.length;                  //@init
  const res: number[] = new Array(n);     //@init
  let pre = 1;                            //@pre
  for (let i = 0; i < n; i++) {           //@pre
    res[i] = pre;                         //@pre
    pre *= nums[i];                       //@pre
  }
  let suf = 1;                            //@suf
  for (let i = n - 1; i >= 0; i--) {      //@suf
    res[i] *= suf;                        //@suf,mul
    suf *= nums[i];                       //@suf
  }
  return res;                             //@ret
}
`,
    js: `
var productExceptSelf = function (nums) {
  const n = nums.length;                  //@init
  const res = new Array(n);               //@init
  let pre = 1;                            //@pre
  for (let i = 0; i < n; i++) {           //@pre
    res[i] = pre;                         //@pre
    pre *= nums[i];                       //@pre
  }
  let suf = 1;                            //@suf
  for (let i = n - 1; i >= 0; i--) {      //@suf
    res[i] *= suf;                        //@suf,mul
    suf *= nums[i];                       //@suf
  }
  return res;                             //@ret
};
`,
    java: `
class Solution {
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;                  //@init
        int[] res = new int[n];               //@init
        int pre = 1;                          //@pre
        for (int i = 0; i < n; i++) {         //@pre
            res[i] = pre;                     //@pre
            pre *= nums[i];                   //@pre
        }
        int suf = 1;                          //@suf
        for (int i = n - 1; i >= 0; i--) {    //@suf
            res[i] *= suf;                    //@suf,mul
            suf *= nums[i];                   //@suf
        }
        return res;                           //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    vector<int> productExceptSelf(vector<int>& nums) {
        int n = nums.size();                  //@init
        vector<int> res(n, 1);                //@init
        int pre = 1;                          //@pre
        for (int i = 0; i < n; i++) {         //@pre
            res[i] = pre;                     //@pre
            pre *= nums[i];                   //@pre
        }
        int suf = 1;                          //@suf
        for (int i = n - 1; i >= 0; i--) {    //@suf
            res[i] *= suf;                    //@suf,mul
            suf *= nums[i];                   //@suf
        }
        return res;                           //@ret
    }
};
`,
    go: `
func productExceptSelf(nums []int) []int {
    n := len(nums)                            //@init
    res := make([]int, n)                     //@init
    pre := 1                                  //@pre
    for i := 0; i < n; i++ {                  //@pre
        res[i] = pre                          //@pre
        pre *= nums[i]                        //@pre
    }
    suf := 1                                  //@suf
    for i := n - 1; i >= 0; i-- {             //@suf
        res[i] *= suf                         //@suf,mul
        suf *= nums[i]                        //@suf
    }
    return res                                //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [5, 0, 2]. What are the prefix products, and the answer?',
      options: ['Prefix [5, 0, 0]; answer [0, 0, 0]', 'Prefix [1, 5, 0]; answer [0, 10, 0]', 'Prefix [1, 5, 0]; answer [0, 0, 10]', 'Division by 0: no answer'],
      answer: 1, why: 'Prefix[i] is the product strictly left of i: 1, 5, 5×0. Suffixes are [0, 2, 1]. Multiply: [0, 10, 0]. Only the slot of the 0 is non-zero.' },
    { q: 'Why does pass 2 multiply into res instead of filling a second array?',
      options: ['To keep extra space at O(1)', 'Because suffix products are always smaller', 'It is required for correctness', 'To make it O(n) instead of O(n²)'],
      answer: 0, why: 'A separate suffix array is also O(n) time and correct, but folding it into the running suf leaves only two scalar variables besides the output.' },
  ],
  readMore: [{ title: 'Product of Array Except Self', url: 'https://leetcode.com/problems/product-of-array-except-self/' }],
});

window.LESSONS.push({
  id: 'longest-consecutive-sequence',
  step: 0,
  title: 'Longest Consecutive Sequence: only count from the start',
  summary: 'Find the longest run of consecutive integers hidden in an unsorted array. Put everything in a set and only start counting at numbers with no left neighbor: O(n), no sort.',
  height: 470,
  groups: [{ id: 'arr', label: 'nums', x: 170, y: 40, w: 560, h: 110 }],
  nodes: [
    { id: 'c0', label: '10', tag: '0', kind: 'cell', x: 210, y: 105, w: 60 },
    { id: 'c1', label: '4', tag: '1', kind: 'cell', x: 290, y: 105, w: 60 },
    { id: 'c2', label: '20', tag: '2', kind: 'cell', x: 370, y: 105, w: 60 },
    { id: 'c3', label: '1', tag: '3', kind: 'cell', x: 450, y: 105, w: 60 },
    { id: 'c4', label: '3', tag: '4', kind: 'cell', x: 530, y: 105, w: 60 },
    { id: 'c5', label: '2', tag: '5', kind: 'cell', x: 610, y: 105, w: 60 },
    { id: 'c6', label: '11', tag: '6', kind: 'cell', x: 690, y: 105, w: 60 },
    { id: 'naive', label: 'Brute force', sub: 'sort, then scan for runs: O(n log n)', kind: 'note', x: 450, y: 260, w: 280, hide: 1 },
    { id: 'set', label: 'set', sub: '{ 10, 4, 20, 1, 3, 2, 11 }', kind: 'data', icon: 'box', x: 450, y: 260, w: 300, appear: 1 },
    { id: 'best', label: 'longest', sub: '0', kind: 'metric', icon: 'chart', x: 830, y: 260, w: 150, appear: 3 },
    { id: 'r1', label: '1', kind: 'cell', x: 110, y: 410, w: 56, appear: 2 },
    { id: 'r2', label: '2', kind: 'cell', x: 210, y: 410, w: 56, appear: 3 },
    { id: 'r3', label: '3', kind: 'cell', x: 310, y: 410, w: 56, appear: 3 },
    { id: 'r4', label: '4', kind: 'cell', x: 410, y: 410, w: 56, appear: 3 },
    { id: 'r10', label: '10', kind: 'cell', x: 560, y: 410, w: 56, appear: 2 },
    { id: 'r11', label: '11', kind: 'cell', x: 660, y: 410, w: 56, appear: 4 },
    { id: 'r20', label: '20', kind: 'cell', x: 820, y: 410, w: 56, appear: 2 },
  ],
  edges: [
    { id: 'i0', from: 'c0', to: 'set', appear: 1 },
    { id: 'i3', from: 'c3', to: 'set', appear: 1 },
    { id: 'i6', from: 'c6', to: 'set', appear: 1 },
    { id: 'w1', from: 'r1', to: 'r2', appear: 3 },
    { id: 'w2', from: 'r2', to: 'r3', appear: 3 },
    { id: 'w3', from: 'r3', to: 'r4', appear: 3 },
    { id: 'w10', from: 'r10', to: 'r11', appear: 4 },
  ],
  steps: [
    { title: 'The question: the longest run of +1 steps',
      text: ['You get <code>nums = [10, 4, 20, 1, 3, 2, 11]</code>. Return the length of the longest run of consecutive integers, in any order in the array. Here <code>1, 2, 3, 4</code> gives <code>4</code>.',
        'Sorting first works but costs <b>O(n log n)</b>. The task asks for O(n).'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'naive'],
      metrics: [{ label: 'Sort first', value: 'O(n log n)', tone: 'warn' }, { label: 'Goal', value: 'O(n)', tone: 'info' }] },
    { title: 'Put every number in a set',
      text: ['A <b>hash set</b> answers "is 5 here?" in O(1). Load all 7 numbers into it; duplicates collapse into one.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'set', 'i0', 'i3', 'i6'],
      flows: [{ edge: 'i0', label: 'add', tone: 'info' }, { edge: 'i3', tone: 'info', delay: 0.3 }, { edge: 'i6', tone: 'info', delay: 0.6 }], code: 'set' },
    { title: 'Start only where x − 1 is missing',
      text: ['Walking up from every number would redo work: from 2, from 3, from 4 again. So start a walk only at a <b>sequence start</b>, a number whose <code>x − 1</code> is not in the set.',
        'Starts: <code>1</code>, <code>10</code>, <code>20</code>. <code>4</code>, <code>3</code>, <code>2</code> and <code>11</code> are skipped at once.'],
      focus: ['set', 'r1', 'r10', 'r20', 'c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6'],
      states: { c0: 'good', c2: 'good', c3: 'good', c1: 'warn', c4: 'warn', c5: 'warn', c6: 'warn', r1: 'good', r10: 'good', r20: 'good' },
      callout: { node: 'set', text: '3: is 2 in set? yes → skip', below: true }, code: ['loop', 'start'] },
    { title: 'Walk up from 1',
      text: ['From 1, ask the set for 2, 3, 4: all there. 5 is not, so the run ends. Length <code>4 − 1 + 1 = 4</code>. <b>best</b> becomes 4.'],
      focus: ['set', 'r1', 'r2', 'r3', 'r4', 'w1', 'w2', 'w3', 'best'], states: { r1: 'good', r2: 'good', r3: 'good', r4: 'good', best: 'good' },
      flows: [{ edge: 'w1', label: '2?', tone: 'info' }, { edge: 'w2', label: '3?', tone: 'info', delay: 0.6 }, { edge: 'w3', label: '4?', tone: 'info', delay: 1.2 }],
      subs: { best: '4' }, code: ['walk', 'best'] },
    { title: 'The other starts are shorter',
      text: ['From 10: 11 is there, 12 is not, length 2. From 20: 21 is missing, length 1. Neither beats 4, so <b>return 4</b>.'],
      focus: ['r10', 'r11', 'r20', 'w10', 'best'], states: { r10: 'warn', r11: 'warn', r20: 'warn', best: 'good' },
      flows: [{ edge: 'w10', label: '11?', tone: 'info' }], code: ['walk', 'best', 'ret'] },
    { title: 'Why it is O(n)',
      text: ['A walk only starts at a sequence start, so every number is stepped on by at most one walk. Loop plus walks: about <b>2n</b> set lookups. Space is O(n) for the set.'],
      states: { best: 'good', r1: 'good', r2: 'good', r3: 'good', r4: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      takeaway: 'Count each run once: only begin where nothing comes before you.' },
  ],
  code: {
    py: `
class Solution:
    def longestConsecutive(self, nums: List[int]) -> int:
        s = set(nums)                           #@set
        best = 0                                #@set
        for x in s:                             #@loop
            if x - 1 not in s:                  #@start
                y = x                           #@walk
                while y + 1 in s:               #@walk
                    y += 1                      #@walk
                best = max(best, y - x + 1)     #@best
        return best                             #@ret
`,
    ts: `
function longestConsecutive(nums: number[]): number {
  const s = new Set(nums);                      //@set
  let best = 0;                                 //@set
  for (const x of s) {                          //@loop
    if (!s.has(x - 1)) {                        //@start
      let y = x;                                //@walk
      while (s.has(y + 1)) y++;                 //@walk
      best = Math.max(best, y - x + 1);         //@best
    }
  }
  return best;                                  //@ret
}
`,
    js: `
var longestConsecutive = function (nums) {
  const s = new Set(nums);                      //@set
  let best = 0;                                 //@set
  for (const x of s) {                          //@loop
    if (!s.has(x - 1)) {                        //@start
      let y = x;                                //@walk
      while (s.has(y + 1)) y++;                 //@walk
      best = Math.max(best, y - x + 1);         //@best
    }
  }
  return best;                                  //@ret
};
`,
    java: `
class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> s = new HashSet<>();               //@set
        for (int x : nums) s.add(x);                    //@set
        int best = 0;                                   //@set
        for (int x : s) {                               //@loop
            if (!s.contains(x - 1)) {                   //@start
                int y = x;                              //@walk
                while (s.contains(y + 1)) y++;          //@walk
                best = Math.max(best, y - x + 1);       //@best
            }
        }
        return best;                                    //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> s(nums.begin(), nums.end()); //@set
        int best = 0;                                   //@set
        for (int x : s) {                               //@loop
            if (!s.count(x - 1)) {                      //@start
                int y = x;                              //@walk
                while (s.count(y + 1)) y++;             //@walk
                best = max(best, y - x + 1);            //@best
            }
        }
        return best;                                    //@ret
    }
};
`,
    go: `
func longestConsecutive(nums []int) int {
    s := make(map[int]bool, len(nums))                  //@set
    for _, x := range nums {                            //@set
        s[x] = true                                     //@set
    }
    best := 0                                           //@set
    for x := range s {                                  //@loop
        if !s[x-1] {                                    //@start
            y := x                                      //@walk
            for s[y+1] {                                //@walk
                y++                                     //@walk
            }
            best = max(best, y-x+1)                     //@best
        }
    }
    return best                                         //@ret
}
`,
  },
  quiz: [
    { q: 'nums = [7, 5, 6, 9, 8, 1]. Which numbers start a walk?',
      options: ['Only 7, the first value', '5 and 1', 'All six', '9 and 1'],
      answer: 1, why: 'A start has no x − 1 in the set. 4 and 0 are missing, so 5 and 1 start walks; 6, 7, 8, 9 all have a left neighbor.' },
    { q: 'What goes wrong if you drop the x − 1 not in set check?',
      options: ['The answer becomes wrong', 'The set grows too large', 'Duplicates are counted twice', 'It still works, but a run of length n is walked from every member: O(n²)'],
      answer: 3, why: 'Every walk is still correct, so the answer is right, but 1, 2, 3, … , n would be walked n + (n − 1) + … times.' },
  ],
  readMore: [{ title: 'Longest Consecutive Sequence', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' }],
});
