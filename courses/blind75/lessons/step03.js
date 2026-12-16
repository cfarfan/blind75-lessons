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
    cpp: `
class Solution {
public:
    int findMin(vector<int>& nums) {
        int l = 0, r = (int)nums.size() - 1;  //@init
        while (l < r) {                       //@loop
            int m = l + (r - l) / 2;          //@mid
            if (nums[m] > nums[r]) {          //@cmp
                l = m + 1;                    //@left
            } else {
                r = m;                        //@right
            }
        }
        return nums[l];                       //@ret
    }
};
`,
    go: `
func findMin(nums []int) int {
    l, r := 0, len(nums)-1                    //@init
    for l < r {                               //@loop
        m := l + (r-l)/2                      //@mid
        if nums[m] > nums[r] {                //@cmp
            l = m + 1                         //@left
        } else {
            r = m                             //@right
        }
    }
    return nums[l]                            //@ret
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

window.LESSONS.push({
  id: 'search-in-rotated-sorted-array',
  step: 3,
  title: 'Search in Rotated Sorted Array: one half is always sorted',
  summary: 'Find a target in a rotated sorted array in O(log n): at every middle, one half is sorted, and a range check on that half tells you which side to keep.',
  height: 420,
  groups: [{ id: 'arr', label: 'nums', x: 136, y: 50, w: 688, h: 120 }],
  nodes: [
    { id: 'c0', label: '6', tag: '0', kind: 'cell', x: 186, y: 115, w: 60 },
    { id: 'c1', label: '7', tag: '1', kind: 'cell', x: 270, y: 115, w: 60 },
    { id: 'c2', label: '8', tag: '2', kind: 'cell', x: 354, y: 115, w: 60 },
    { id: 'c3', label: '1', tag: '3', kind: 'cell', x: 438, y: 115, w: 60 },
    { id: 'c4', label: '2', tag: '4', kind: 'cell', x: 522, y: 115, w: 60 },
    { id: 'c5', label: '3', tag: '5', kind: 'cell', x: 606, y: 115, w: 60 },
    { id: 'c6', label: '4', tag: '6', kind: 'cell', x: 690, y: 115, w: 60 },
    { id: 'c7', label: '5', tag: '7', kind: 'cell', x: 774, y: 115, w: 60 },
    { id: 'tgt', label: 'target', sub: '8', kind: 'note', x: 160, y: 320, w: 140 },
    { id: 'ptr', label: 'pointers', sub: 'l = 0, r = 7', kind: 'note', x: 420, y: 320, w: 230 },
    { id: 'scan', label: 'Linear scan', sub: 'check all 8 values one by one', kind: 'note', x: 750, y: 320, w: 220, hide: 1 },
    { id: 'ans', label: 'answer', sub: 'index 2', kind: 'metric', icon: 'check', x: 750, y: 320, w: 180, appear: 4 },
  ],
  edges: [],
  steps: [
    { title: 'Find 8 in a rotated array',
      text: ['<code>nums = [6, 7, 8, 1, 2, 3, 4, 5]</code> is a sorted array that was rotated. Return the index of <code>target = 8</code>, or -1 if it is missing.',
        'A scan is O(n). Plain binary search fails because the order breaks at the <b>rotation point</b>. You need O(log n) anyway.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'tgt', 'scan'],
      metrics: [{ label: 'Scan, n = 10⁶', value: '1,000,000 looks', tone: 'bad' }, { label: 'Goal', value: 'O(log n)', tone: 'good' }] },
    { title: 'At the middle, find the sorted half',
      text: ['<code>l = 0</code>, <code>r = 7</code>, <code>m = 3</code>: value 1, not 8.',
        'Is the left half sorted? <code>nums[l] = 6</code> > 1, so no: the break is on the left. Then the <b>right half</b> <code>1..5</code> must be sorted.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'tgt', 'ptr'], states: { c3: 'pulse', c0: 'warn' },
      subs: { ptr: 'l = 0, r = 7 → m = 3' }, callout: { node: 'c3', text: '6 > 1 → right half 1..5 is sorted', below: true },
      code: ['init', 'loop', 'mid', 'check', 'lsorted', 'rsorted'] },
    { title: 'Is 8 inside the sorted half?',
      text: ['A sorted half is easy to test: 8 would have to lie between 1 and 5. It does not, so the <b>range check</b> rules out the whole right side.',
        'Keep the other half: <code>r = m - 1 = 2</code>.'],
      focus: ['c0', 'c1', 'c2', 'tgt', 'ptr'], states: { c3: 'bad', c7: 'bad' },
      subs: { ptr: 'l = 0, r = 2' }, callout: { node: 'c3', text: '8 not in (1, 5] → r = 2', below: true },
      code: ['rin', 'rout'] },
    { title: 'Same move: now the left half is sorted',
      text: ['<code>m = 1</code>: value 7. <code>nums[l] = 6</code> ≤ 7, so the <b>left half</b> <code>6..7</code> is sorted.',
        '8 is not between 6 and 7, so drop it: <code>l = m + 1 = 2</code>.'],
      focus: ['c0', 'c1', 'c2', 'tgt', 'ptr'], states: { c1: 'pulse', c0: 'warn' },
      subs: { ptr: 'l = 0, r = 2 → m = 1' }, callout: { node: 'c1', text: '8 not in [6, 7) → l = 2', below: true },
      code: ['mid', 'lsorted', 'lin', 'lout'] },
    { title: 'Found it',
      text: ['<code>l = r = 2</code>, so <code>m = 2</code>: value 8, the target. <b>Return</b> index 2.',
        'If the range had become empty (<code>l > r</code>), the answer would be -1.'],
      focus: ['c2', 'tgt', 'ptr', 'ans'], states: { c2: 'good', ans: 'good' },
      subs: { ptr: 'l = r = m = 2' }, callout: { node: 'c2', text: 'nums[2] == 8', below: true },
      code: ['mid', 'check', 'hit'] },
    { title: 'Still halving, still O(log n)',
      text: ['Three looks for 8 values: each look kept one half. Time is O(log n), memory O(1).',
        'The rotation never hurts, because cutting a rotated array in two always leaves at least one <b>sorted half</b>, and that half can be range-checked.'],
      states: { c2: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(log n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['lsorted', 'rsorted'], takeaway: 'Find the sorted half, test whether the target fits in it, and keep that half or the other one.' },
  ],
  code: {
    py: `
class Solution:
    def search(self, nums: List[int], target: int) -> int:
        l, r = 0, len(nums) - 1                  #@init
        while l <= r:                            #@loop
            m = (l + r) // 2                     #@mid
            if nums[m] == target:                #@check
                return m                         #@hit
            if nums[l] <= nums[m]:               #@lsorted
                if nums[l] <= target < nums[m]:  #@lin
                    r = m - 1
                else:
                    l = m + 1                    #@lout
            else:                                #@rsorted
                if nums[m] < target <= nums[r]:  #@rin
                    l = m + 1
                else:
                    r = m - 1                    #@rout
        return -1
`,
    ts: `
function search(nums: number[], target: number): number {
  let l = 0, r = nums.length - 1;                    //@init
  while (l <= r) {                                   //@loop
    const m = (l + r) >> 1;                          //@mid
    if (nums[m] === target) {                        //@check
      return m;                                      //@hit
    }
    if (nums[l] <= nums[m]) {                        //@lsorted
      if (nums[l] <= target && target < nums[m]) {  //@lin
        r = m - 1;
      } else {
        l = m + 1;                                   //@lout
      }
    } else {                                         //@rsorted
      if (nums[m] < target && target <= nums[r]) {   //@rin
        l = m + 1;
      } else {
        r = m - 1;                                   //@rout
      }
    }
  }
  return -1;
}
`,
    js: `
var search = function (nums, target) {
  let l = 0, r = nums.length - 1;                    //@init
  while (l <= r) {                                   //@loop
    const m = (l + r) >> 1;                          //@mid
    if (nums[m] === target) {                        //@check
      return m;                                      //@hit
    }
    if (nums[l] <= nums[m]) {                        //@lsorted
      if (nums[l] <= target && target < nums[m]) {  //@lin
        r = m - 1;
      } else {
        l = m + 1;                                   //@lout
      }
    } else {                                         //@rsorted
      if (nums[m] < target && target <= nums[r]) {   //@rin
        l = m + 1;
      } else {
        r = m - 1;                                   //@rout
      }
    }
  }
  return -1;
};
`,
    java: `
class Solution {
    public int search(int[] nums, int target) {
        int l = 0, r = nums.length - 1;                   //@init
        while (l <= r) {                                  //@loop
            int m = (l + r) / 2;                          //@mid
            if (nums[m] == target) {                      //@check
                return m;                                 //@hit
            }
            if (nums[l] <= nums[m]) {                     //@lsorted
                if (nums[l] <= target && target < nums[m]) {  //@lin
                    r = m - 1;
                } else {
                    l = m + 1;                            //@lout
                }
            } else {                                      //@rsorted
                if (nums[m] < target && target <= nums[r]) {  //@rin
                    l = m + 1;
                } else {
                    r = m - 1;                            //@rout
                }
            }
        }
        return -1;
    }
}
`,
    cpp: `
class Solution {
public:
    int search(vector<int>& nums, int target) {
        int l = 0, r = (int)nums.size() - 1;                  //@init
        while (l <= r) {                                      //@loop
            int m = l + (r - l) / 2;                          //@mid
            if (nums[m] == target) {                          //@check
                return m;                                     //@hit
            }
            if (nums[l] <= nums[m]) {                         //@lsorted
                if (nums[l] <= target && target < nums[m]) {  //@lin
                    r = m - 1;
                } else {
                    l = m + 1;                                //@lout
                }
            } else {                                          //@rsorted
                if (nums[m] < target && target <= nums[r]) {  //@rin
                    l = m + 1;
                } else {
                    r = m - 1;                                //@rout
                }
            }
        }
        return -1;
    }
};
`,
    go: `
func search(nums []int, target int) int {
    l, r := 0, len(nums)-1                                    //@init
    for l <= r {                                              //@loop
        m := l + (r-l)/2                                      //@mid
        if nums[m] == target {                                //@check
            return m                                          //@hit
        }
        if nums[l] <= nums[m] {                               //@lsorted
            if nums[l] <= target && target < nums[m] {        //@lin
                r = m - 1
            } else {
                l = m + 1                                     //@lout
            }
        } else {                                              //@rsorted
            if nums[m] < target && target <= nums[r] {        //@rin
                l = m + 1
            } else {
                r = m - 1                                     //@rout
            }
        }
    }
    return -1
}
`,
  },
  quiz: [
    { q: 'nums = [7, 9, 1, 3, 5], target = 9. With l = 0, r = 4, m = 2 (value 1), what is the next move?',
      options: ['The left half is sorted, so search it', 'The right half 1..5 is sorted and 9 is not in it, so r = 1', 'The right half is sorted and 9 is in it, so l = 3', 'Neither half is sorted, so scan'],
      answer: 1, why: 'nums[l] = 7 > 1, so the right half is the sorted one. 9 is outside 1..5, so the target can only be on the left.' },
    { q: 'nums = [3, 1], target = 1. First l = m = 0. Why is the test nums[l] <= nums[m] and not nums[l] < nums[m]?',
      options: ['It makes no difference here', 'With <, the loop would never end', 'With <, the code would treat [3] as unsorted, wrongly rule out 1 on the right and return -1', 'With <=, index 1 would be skipped'],
      answer: 2, why: 'When l == m the left half is one value, which is sorted. Using < sends it to the else branch, whose range check (3, 1] is empty, so 1 is never found.' },
  ],
  readMore: [{ title: 'Search in Rotated Sorted Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' }],
});
