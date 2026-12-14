// Step 3: Binary Search
window.LESSONS.push({
  id: 'find-minimum-in-rotated-sorted-array',
  step: 3,
  title: 'Find Minimum in Rotated Sorted Array: compare the middle with the right end',
  summary: 'A sorted array was rotated; find its smallest value. Comparing the middle with the right end tells you which half holds the drop, so you halve the range each time: O(log n).',
  height: 420,
  groups: [{ id: 'arr', label: 'nums', x: 180, y: 50, w: 640, h: 120 }],
  nodes: [
    { id: 'c0', label: '5', tag: '0', kind: 'cell', x: 230, y: 115, w: 60 },
    { id: 'c1', label: '6', tag: '1', kind: 'cell', x: 320, y: 115, w: 60 },
    { id: 'c2', label: '7', tag: '2', kind: 'cell', x: 410, y: 115, w: 60 },
    { id: 'c3', label: '1', tag: '3', kind: 'cell', x: 500, y: 115, w: 60 },
    { id: 'c4', label: '2', tag: '4', kind: 'cell', x: 590, y: 115, w: 60 },
    { id: 'c5', label: '3', tag: '5', kind: 'cell', x: 680, y: 115, w: 60 },
    { id: 'c6', label: '4', tag: '6', kind: 'cell', x: 770, y: 115, w: 60 },
    { id: 'ptr', label: 'pointers', sub: 'l = 0, r = 6', kind: 'note', x: 320, y: 320, w: 220 },
    { id: 'scan', label: 'Linear scan', sub: 'look at all 7 values, keep the smallest', kind: 'note', x: 680, y: 320, w: 230, hide: 1 },
    { id: 'ans', label: 'minimum', sub: 'nums[3] = 1', kind: 'metric', icon: 'check', x: 680, y: 320, w: 190, appear: 3 },
  ],
  edges: [],
  steps: [
    { title: 'A sorted array, rotated',
      text: ['<code>nums = [5, 6, 7, 1, 2, 3, 4]</code> was sorted, then rotated: its tail moved to the front. Return the smallest value.',
        'A scan finds it in O(n), but the problem asks for <b>O(log n)</b>. For a million values that is 20 looks instead of 1,000,000.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'scan'],
      metrics: [{ label: 'Scan, n = 10⁶', value: '1,000,000 looks', tone: 'bad' }, { label: 'Binary search', value: '20 looks', tone: 'good' }] },
    { title: 'Middle ≤ right end: the right side is sorted',
      text: ['Start with <code>l = 0</code>, <code>r = 6</code>. The middle is <code>m = 3</code>, value 1.',
        '1 ≤ <code>nums[r]</code> = 4, so <code>m..r</code> climbs with no <b>drop</b> in it. The minimum is at <code>m</code> or to its left. Keep <code>m</code>: <code>r = 3</code>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'ptr'], states: { c3: 'pulse', c6: 'warn' },
      subs: { ptr: 'l = 0, r = 6 → m = 3' }, callout: { node: 'c3', text: '1 ≤ 4 → r = m = 3', below: true },
      code: ['init', 'loop', 'mid', 'cmp', 'right'] },
    { title: 'Middle > right end: the drop is to the right',
      text: ['Now <code>l = 0</code>, <code>r = 3</code>, so <code>m = 1</code>, value 6.',
        '6 > <code>nums[r]</code> = 1: the values fall somewhere after <code>m</code>, so <code>m</code> is not the minimum and nothing to its left is either. <b>Discard</b> them: <code>l = m + 1 = 2</code>.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'ptr'], states: { c1: 'pulse', c3: 'warn' },
      subs: { ptr: 'l = 0, r = 3 → m = 1' }, callout: { node: 'c1', text: '6 > 1 → l = m + 1 = 2', below: true },
      code: ['mid', 'cmp', 'left'] },
    { title: 'One value left: that is the minimum',
      text: ['<code>l = 2</code>, <code>r = 3</code>, <code>m = 2</code>, value 7 > 1, so <code>l = 3</code>.',
        'Now <code>l == r</code>: the range holds one value and the loop stops. <b>Return</b> <code>nums[3] = 1</code>.'],
      focus: ['c2', 'c3', 'ptr', 'ans'], states: { c2: 'pulse', c3: 'good', ans: 'good' },
      subs: { ptr: 'l = r = 3' }, callout: { node: 'c2', text: '7 > 1 → l = 3', below: true },
      code: ['left', 'ret'] },
    { title: 'Half the range per look',
      text: ['The range went 7 → 4 → 2 → 1. Each look throws away half, so the time is O(log n), with three integers of memory.',
        'Comparing with the right end is the safe choice: it also works when the array was not rotated at all, and <b>r</b> just slides down to index 0.'],
      states: { c3: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(log n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['loop', 'cmp'], takeaway: 'Rotated sorted array: compare the middle with the right end to see which half holds the drop.' },
  ],
  code: {
    py: `
class Solution:
    def findMin(self, nums: List[int]) -> int:
        l, r = 0, len(nums) - 1        #@init
        while l < r:                   #@loop
            m = (l + r) // 2           #@mid
            if nums[m] > nums[r]:      #@cmp
                l = m + 1              #@left
            else:
                r = m                  #@right
        return nums[l]                 #@ret
`,
    ts: `
function findMin(nums: number[]): number {
  let l = 0, r = nums.length - 1;   //@init
  while (l < r) {                   //@loop
    const m = (l + r) >> 1;         //@mid
    if (nums[m] > nums[r]) {        //@cmp
      l = m + 1;                    //@left
    } else {
      r = m;                        //@right
    }
  }
  return nums[l];                   //@ret
}
`,
    js: `
var findMin = function (nums) {
  let l = 0, r = nums.length - 1;   //@init
  while (l < r) {                   //@loop
    const m = (l + r) >> 1;         //@mid
    if (nums[m] > nums[r]) {        //@cmp
      l = m + 1;                    //@left
    } else {
      r = m;                        //@right
    }
  }
  return nums[l];                   //@ret
};
`,
    java: `
class Solution {
    public int findMin(int[] nums) {
        int l = 0, r = nums.length - 1;   //@init
        while (l < r) {                   //@loop
            int m = (l + r) / 2;          //@mid
            if (nums[m] > nums[r]) {      //@cmp
                l = m + 1;                //@left
            } else {
                r = m;                    //@right
            }
        }
        return nums[l];                   //@ret
    }
}
`,
  },
  quiz: [
    { q: 'nums = [8, 9, 2, 4, 6], l = 0, r = 4, so m = 2. What happens next?',
      options: ['l = 3', 'r = 2', 'r = 1', 'Return 9, the largest value seen'],
      answer: 1, why: 'nums[2] = 2 ≤ nums[4] = 6, so m..r is sorted and the minimum is at m or to its left. Keep m: r = m.' },
    { q: 'The array was never rotated: [1, 2, 3, 4, 5]. What does the algorithm do?',
      options: ['Every middle is ≤ the right end, so r shrinks to 0 and it returns 1', 'It needs a special check before the loop', 'It returns 5', 'It loops forever'],
      answer: 0, why: 'A sorted array has no drop, so the "middle > right" branch never fires and r walks down to the first index.' },
  ],
  readMore: [{ title: 'Find Minimum in Rotated Sorted Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' }],
});
