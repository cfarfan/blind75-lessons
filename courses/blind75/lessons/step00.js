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
