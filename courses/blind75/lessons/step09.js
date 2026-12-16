// Step 9: Intervals
window.LESSONS.push({
  id: 'merge-intervals',
  step: 9,
  title: 'Merge Intervals: sort by start, then extend or append',
  summary: 'Collapse overlapping time ranges into one list. After sorting by start, each interval only has to be compared with the last merged one.',
  height: 540,
  groups: [
    { id: 'gin', label: 'intervals, sorted by start', x: 30, y: 60, w: 900, h: 350 },
    { id: 'gout', label: 'res', x: 30, y: 425, w: 900, h: 100, appear: 1 },
  ],
  nodes: [
    { id: 'b1', label: '1–4', kind: 'cell', x: 190, y: 115, w: 150 },
    { id: 'b2', label: '3–6', kind: 'cell', x: 294, y: 177, w: 150 },
    { id: 'b3', label: '8–10', kind: 'cell', x: 528, y: 239, w: 98 },
    { id: 'b4', label: '9–12', kind: 'cell', x: 606, y: 301, w: 150 },
    { id: 'b5', label: '14–16', kind: 'cell', x: 840, y: 363, w: 98 },
    { id: 'r1', label: '1–4', kind: 'cell', x: 190, y: 480, w: 150, appear: 1, hide: 2 },
    { id: 'r1b', label: '1–6', kind: 'cell', x: 242, y: 480, w: 254, appear: 2 },
    { id: 'r2', label: '8–10', kind: 'cell', x: 528, y: 480, w: 98, appear: 3, hide: 4 },
    { id: 'r2b', label: '8–12', kind: 'cell', x: 580, y: 480, w: 202, appear: 4 },
    { id: 'r3', label: '14–16', kind: 'cell', x: 840, y: 480, w: 98, appear: 4 },
  ],
  steps: [
    { title: 'The question: collapse the overlaps',
      text: ['You get <code>[[8,10],[1,4],[14,16],[3,6],[9,12]]</code> and must return the same time covered, with <b>no overlaps</b>: <code>[[1,6],[8,12],[14,16]]</code>.',
        'Checking every pair against every other is <code>O(n²)</code> and still leaves chains like A–B–C to stitch together.'],
      focus: ['gin'],
      metrics: [{ label: 'Every pair', value: 'O(n²)', tone: 'bad' }, { label: 'Sort first', value: 'O(n log n)', tone: 'good' }] },
    { title: 'Sort by start, seed the result',
      text: ['<b>Sort by start</b>. Now any interval that overlaps something earlier must overlap the most recent merged one, because everything before it starts even earlier.',
        'Put the first interval, <code>[1,4]</code>, into <code>res</code>.'],
      focus: ['gin', 'gout'], states: { b1: 'pulse', r1: 'good' }, code: ['sort', 'first'] },
    { title: '[3,6] overlaps: extend the end',
      text: ['<code>3 ≤ 4</code>: it starts before the last merged interval ends, so they <b>overlap</b>. Stretch the end to <code>max(4, 6) = 6</code>.',
        'The <code>max</code> matters: after <code>[1,10]</code>, a <code>[2,3]</code> must not shrink the end to 3.'],
      focus: ['b2', 'r1b'], states: { b2: 'warn', r1b: 'good' },
      callout: { node: 'b2', text: '3 ≤ 4 → overlap, end = max(4, 6)', below: true }, code: 'merge' },
    { title: '[8,10] starts after 6: append',
      text: ['<code>8 &gt; 6</code>: there is a <b>gap</b> between the last merged interval and this one. Nothing later can bridge it, since later intervals start even further right.',
        'So <code>[1,6]</code> is final, and <code>[8,10]</code> opens a new entry.'],
      focus: ['b3', 'r1b', 'r2'], states: { b3: 'pulse', r1b: 'good', r2: 'good' }, code: 'push' },
    { title: 'Same two moves to the end',
      text: ['<code>[9,12]</code>: <code>9 ≤ 10</code>, so extend to <code>[8,12]</code>. <code>[14,16]</code>: <code>14 &gt; 12</code>, so append it.',
        'One <b>pass</b>, two cases: extend the last one or start a new one.'],
      focus: ['b4', 'b5', 'r2b', 'r3'], states: { b4: 'warn', b5: 'pulse', r2b: 'good', r3: 'good' }, code: ['merge', 'push'] },
    { title: 'Sort dominates',
      text: ['The scan is <code>O(n)</code>; the <b>sort</b> is <code>O(n log n)</code>, so that is the total. The output can hold up to n intervals.',
        'Result: <code>[[1,6],[8,12],[14,16]]</code>.'],
      focus: ['gout'], states: { r1b: 'good', r2b: 'good', r3: 'good' },
      metrics: [{ label: 'Time', value: 'O(n log n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['sort', 'ret'], takeaway: 'Interval problems: sort by start, then compare each one only with the last interval you kept.' },
  ],
  code: {
    py: `
class Solution:
    def merge(self, intervals: List[List[int]]) -> List[List[int]]:
        intervals.sort(key=lambda x: x[0])          #@sort
        res = [intervals[0]]                        #@first
        for s, e in intervals[1:]:
            if s <= res[-1][1]:                     #@merge
                res[-1][1] = max(res[-1][1], e)     #@merge
            else:                                   #@push
                res.append([s, e])                  #@push
        return res                                  #@ret
`,
    ts: `
function merge(intervals: number[][]): number[][] {
  intervals.sort((a, b) => a[0] - b[0]);                 //@sort
  const res: number[][] = [intervals[0]];                //@first
  for (const [s, e] of intervals.slice(1)) {
    const last = res[res.length - 1];
    if (s <= last[1]) last[1] = Math.max(last[1], e);    //@merge
    else res.push([s, e]);                               //@push
  }
  return res;                                            //@ret
}
`,
    js: `
var merge = function (intervals) {
  intervals.sort((a, b) => a[0] - b[0]);                 //@sort
  const res = [intervals[0]];                            //@first
  for (const [s, e] of intervals.slice(1)) {
    const last = res[res.length - 1];
    if (s <= last[1]) last[1] = Math.max(last[1], e);    //@merge
    else res.push([s, e]);                               //@push
  }
  return res;                                            //@ret
};
`,
    java: `
class Solution {
    public int[][] merge(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));   //@sort
        List<int[]> res = new ArrayList<>();
        res.add(intervals[0]);                                           //@first
        for (int i = 1; i < intervals.length; i++) {
            int[] last = res.get(res.size() - 1), cur = intervals[i];
            if (cur[0] <= last[1]) last[1] = Math.max(last[1], cur[1]);  //@merge
            else res.add(cur);                                           //@push
        }
        return res.toArray(new int[0][]);                                //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    vector<vector<int>> merge(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());                        //@sort
        vector<vector<int>> res = {intervals[0]};                        //@first
        for (int i = 1; i < (int)intervals.size(); i++) {
            if (intervals[i][0] <= res.back()[1])                        //@merge
                res.back()[1] = max(res.back()[1], intervals[i][1]);     //@merge
            else res.push_back(intervals[i]);                            //@push
        }
        return res;                                                      //@ret
    }
};
`,
    go: `
func merge(intervals [][]int) [][]int {
    sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] }) //@sort
    res := [][]int{intervals[0]}                                         //@first
    for _, cur := range intervals[1:] {
        last := res[len(res)-1]
        if cur[0] <= last[1] {                                           //@merge
            last[1] = max(last[1], cur[1])                               //@merge
        } else {                                                         //@push
            res = append(res, cur)                                       //@push
        }
    }
    return res                                                           //@ret
}
`,
  },
  quiz: [
    { q: 'Merge [[1,5],[2,3],[6,7]].',
      options: ['[[1,3],[6,7]]', '[[1,5],[6,7]]', '[[1,7]]', '[[1,5],[2,3],[6,7]]'],
      answer: 1, why: '[2,3] sits inside [1,5]: the end stays max(5, 3) = 5. Then 6 > 5 starts a new interval.' },
    { q: 'With the check s ≤ last end, what happens to [1,4] and [4,6]?',
      options: ['They merge into [1,6], because 4 ≤ 4', 'They stay apart, because they only touch', 'They merge into [4,4]', 'It depends on the input order, even after sorting'],
      answer: 0, why: 'Touching counts as overlapping here. Use s < last end instead if the problem says touching ranges stay separate.' },
  ],
  readMore: [{ title: 'Merge Intervals', url: 'https://leetcode.com/problems/merge-intervals/' }],
});

window.LESSONS.push({
  id: 'insert-interval',
  step: 9,
  title: 'Insert Interval: copy the left, absorb the middle, copy the right',
  summary: 'Slot a new range into a sorted list of non-overlapping ranges in one pass, merging only the ones it touches.',
  height: 520,
  groups: [
    { id: 'gin', label: 'intervals (sorted, no overlaps)', x: 30, y: 20, w: 900, h: 276 },
    { id: 'gnew', label: 'newInterval', x: 30, y: 310, w: 900, h: 90 },
    { id: 'gout', label: 'res', x: 30, y: 415, w: 900, h: 90, appear: 1 },
  ],
  nodes: [
    { id: 'b1', label: '1–3', kind: 'cell', x: 164, y: 70, w: 98 },
    { id: 'b2', label: '5–7', kind: 'cell', x: 372, y: 132, w: 98 },
    { id: 'b3', label: '8–10', kind: 'cell', x: 528, y: 194, w: 98 },
    { id: 'b4', label: '12–15', kind: 'cell', x: 762, y: 256, w: 150 },
    { id: 'n0', label: '6–9', kind: 'cell', x: 450, y: 360, w: 150, hide: 2 },
    { id: 'n1', label: '5–9', kind: 'cell', x: 424, y: 360, w: 202, appear: 2, hide: 3 },
    { id: 'n2', label: '5–10', kind: 'cell', x: 450, y: 360, w: 254, appear: 3 },
    { id: 'r1', label: '1–3', kind: 'cell', x: 164, y: 465, w: 98, appear: 1 },
    { id: 'r2', label: '5–10', kind: 'cell', x: 450, y: 465, w: 254, appear: 4 },
    { id: 'r3', label: '12–15', kind: 'cell', x: 762, y: 465, w: 150, appear: 4 },
  ],
  steps: [
    { title: 'The question: slot [6,9] in',
      text: ['<code>[[1,3],[5,7],[8,10],[12,15]]</code> is sorted and has no overlaps. Add <code>[6,9]</code> and return a list that is <b>still sorted and merged</b>: <code>[[1,3],[5,10],[12,15]]</code>.',
        'You could append it, re-sort and run Merge Intervals, but the list is already sorted: one pass is enough.'],
      focus: ['gin', 'gnew'], states: { n0: 'pulse' },
      metrics: [{ label: 'Append + re-sort', value: 'O(n log n)', tone: 'bad' }, { label: 'One pass', value: 'O(n)', tone: 'good' }] },
    { title: 'Left part: ends before 6',
      text: ['<code>[1,3]</code> ends at 3, before the new one starts at 6. It cannot touch it, so copy it to <code>res</code> unchanged.',
        'Phase one: copy every interval whose <b>end</b> is less than the new start.'],
      focus: ['b1', 'n0', 'r1'], states: { b1: 'pulse', r1: 'good' }, code: 'before' },
    { title: 'Middle part: absorb [5,7]',
      text: ['<code>[5,7]</code> starts at 5, which is ≤ the new end 9: they overlap. <b>Absorb</b> it: the new interval becomes <code>[min(5,6), max(7,9)] = [5,9]</code>.',
        'Nothing goes to <code>res</code> yet; the new interval may keep growing.'],
      focus: ['b2', 'n1'], states: { b2: 'warn', n1: 'warn' },
      callout: { node: 'b2', text: '5 ≤ 9 → overlap → [5, 9]', below: true }, code: 'overlap' },
    { title: 'Absorb [8,10] too',
      text: ['<code>[8,10]</code> starts at 8 ≤ 9, so it overlaps as well. The new interval grows to <code>[5,10]</code>.',
        'Each absorbed interval can only push the end right, so the <b>end</b> check keeps working.'],
      focus: ['b3', 'n2'], states: { b3: 'warn', n2: 'warn' }, code: 'overlap' },
    { title: 'Right part: push, then copy the rest',
      text: ['<code>[12,15]</code> starts at 12 &gt; 10: no overlap, and none after it can overlap either. Push the merged <code>[5,10]</code>, then copy the <b>rest</b> as is.',
        '<code>res = [[1,3],[5,10],[12,15]]</code>.'],
      focus: ['b4', 'n2', 'r2', 'r3'], states: { b4: 'pulse', n2: 'good', r2: 'good', r3: 'good' }, code: ['push', 'after'] },
    { title: 'One pass, three phases',
      text: ['Every interval is looked at once, so it is <code>O(n)</code>; the output list is <code>O(n)</code> space.',
        'The three phases map to the picture: left of the new range, <b>overlapping</b> it, right of it.'],
      focus: ['gout'], states: { r1: 'good', r2: 'good', r3: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['before', 'overlap', 'push', 'after'], takeaway: 'Already sorted? Split the scan into before, overlapping, after, and never sort again.' },
  ],
  code: {
    py: `
class Solution:
    def insert(self, intervals: List[List[int]], newInterval: List[int]) -> List[List[int]]:
        res, i, n = [], 0, len(intervals)
        s, e = newInterval
        while i < n and intervals[i][1] < s:          #@before
            res.append(intervals[i])                  #@before
            i += 1                                    #@before
        while i < n and intervals[i][0] <= e:         #@overlap
            s = min(s, intervals[i][0])               #@overlap
            e = max(e, intervals[i][1])               #@overlap
            i += 1                                    #@overlap
        res.append([s, e])                            #@push
        res.extend(intervals[i:])                     #@after
        return res
`,
    ts: `
function insert(intervals: number[][], newInterval: number[]): number[][] {
  const res: number[][] = [], n = intervals.length;
  let [s, e] = newInterval, i = 0;
  while (i < n && intervals[i][1] < s) res.push(intervals[i++]);   //@before
  while (i < n && intervals[i][0] <= e) {                          //@overlap
    s = Math.min(s, intervals[i][0]);                              //@overlap
    e = Math.max(e, intervals[i][1]);                              //@overlap
    i++;                                                           //@overlap
  }
  res.push([s, e]);                                                //@push
  while (i < n) res.push(intervals[i++]);                          //@after
  return res;
}
`,
    js: `
var insert = function (intervals, newInterval) {
  const res = [], n = intervals.length;
  let [s, e] = newInterval, i = 0;
  while (i < n && intervals[i][1] < s) res.push(intervals[i++]);   //@before
  while (i < n && intervals[i][0] <= e) {                          //@overlap
    s = Math.min(s, intervals[i][0]);                              //@overlap
    e = Math.max(e, intervals[i][1]);                              //@overlap
    i++;                                                           //@overlap
  }
  res.push([s, e]);                                                //@push
  while (i < n) res.push(intervals[i++]);                          //@after
  return res;
};
`,
    java: `
class Solution {
    public int[][] insert(int[][] intervals, int[] newInterval) {
        List<int[]> res = new ArrayList<>();
        int s = newInterval[0], e = newInterval[1], i = 0, n = intervals.length;
        while (i < n && intervals[i][1] < s) res.add(intervals[i++]);    //@before
        while (i < n && intervals[i][0] <= e) {                          //@overlap
            s = Math.min(s, intervals[i][0]);                            //@overlap
            e = Math.max(e, intervals[i][1]);                            //@overlap
            i++;                                                         //@overlap
        }
        res.add(new int[] { s, e });                                     //@push
        while (i < n) res.add(intervals[i++]);                           //@after
        return res.toArray(new int[0][]);
    }
}
`,
    cpp: `
class Solution {
public:
    vector<vector<int>> insert(vector<vector<int>>& intervals, vector<int>& newInterval) {
        vector<vector<int>> res;
        int s = newInterval[0], e = newInterval[1], i = 0, n = intervals.size();
        while (i < n && intervals[i][1] < s) res.push_back(intervals[i++]); //@before
        while (i < n && intervals[i][0] <= e) {                             //@overlap
            s = min(s, intervals[i][0]);                                    //@overlap
            e = max(e, intervals[i][1]);                                    //@overlap
            i++;                                                            //@overlap
        }
        res.push_back({s, e});                                              //@push
        while (i < n) res.push_back(intervals[i++]);                        //@after
        return res;
    }
};
`,
    go: `
func insert(intervals [][]int, newInterval []int) [][]int {
    res := [][]int{}
    s, e, i, n := newInterval[0], newInterval[1], 0, len(intervals)
    for i < n && intervals[i][1] < s {                                   //@before
        res = append(res, intervals[i])                                  //@before
        i++                                                              //@before
    }
    for i < n && intervals[i][0] <= e {                                  //@overlap
        s = min(s, intervals[i][0])                                      //@overlap
        e = max(e, intervals[i][1])                                      //@overlap
        i++                                                              //@overlap
    }
    res = append(res, []int{s, e})                                       //@push
    res = append(res, intervals[i:]...)                                  //@after
    return res
}
`,
  },
  quiz: [
    { q: 'Insert [4,6] into [[2,4],[6,8]].',
      options: ['[[2,4],[4,6],[6,8]]', '[[2,6],[6,8]]', '[[4,8]]', '[[2,8]]'],
      answer: 3, why: '[2,4] ends at 4, which is not < 4, so it is absorbed; [6,8] starts at 6 ≤ 6, absorbed too. All three become [2,8].' },
    { q: 'Why does the first loop test the old interval\'s end (< new start) rather than its start?',
      options: ['Only its end proves it lies entirely to the left; one that starts earlier can still reach into the new range', 'Because the list is sorted by end', 'Comparing starts would be slower', 'It makes no difference'],
      answer: 0, why: '[5,7] starts before 6 but still overlaps [6,9]. An interval is safe to copy only if it ends before the new one starts.' },
  ],
  readMore: [{ title: 'Insert Interval', url: 'https://leetcode.com/problems/insert-interval/' }],
});

window.LESSONS.push({
  id: 'non-overlapping-intervals',
  step: 9,
  title: 'Non-overlapping Intervals: keep whatever ends first',
  summary: 'Remove as few ranges as possible so the rest never overlap. Sorting by end and greedily keeping the earliest finisher is provably optimal.',
  height: 530,
  groups: [{ id: 'gin', label: 'intervals, sorted by end', x: 30, y: 20, w: 900, h: 348 }],
  nodes: [
    { id: 'b1', label: '2–3', kind: 'cell', x: 260, y: 70, w: 74 },
    { id: 'b2', label: '1–4', kind: 'cell', x: 260, y: 132, w: 234 },
    { id: 'b3', label: '3–6', kind: 'cell', x: 420, y: 194, w: 234 },
    { id: 'b4', label: '5–8', kind: 'cell', x: 580, y: 256, w: 234 },
    { id: 'b5', label: '7–9', kind: 'cell', x: 700, y: 318, w: 154 },
    { id: 'st', label: 'state', sub: 'end –, removed 0', kind: 'data', icon: 'gauge', x: 300, y: 440, w: 260, appear: 1 },
    { id: 'rule', label: 'Keep rule', sub: 'start ≥ end → keep; else remove', kind: 'note', x: 700, y: 440, w: 260, appear: 2 },
  ],
  steps: [
    { title: 'The question: fewest removals',
      text: ['Given <code>[[1,4],[2,3],[3,6],[5,8],[7,9]]</code>, remove as few intervals as possible so the rest do not overlap (touching ends are fine). The answer is <b>2</b>.',
        'Trying every subset to keep is <code>O(2ⁿ)</code>. Flip it: keep as many as possible, and the removals are what is left.'],
      focus: ['gin'],
      metrics: [{ label: 'Every subset', value: 'O(2ⁿ)', tone: 'bad' }, { label: 'Greedy', value: 'O(n log n)', tone: 'good' }] },
    { title: 'Sort by end, keep the first finisher',
      text: ['Sort by <b>end</b>. The interval that ends first, <code>[2,3]</code>, is always safe to keep: any other choice ends later and leaves less room for the rest.',
        'Remember <code>end = 3</code>.'],
      focus: ['b1', 'st'], states: { b1: 'good' }, subs: { st: 'end 3, removed 0' }, code: ['sort', 'init'] },
    { title: '[1,4] starts at 1 < 3: remove it',
      text: ['<code>[1,4]</code> starts before the last kept one ends, so they overlap. One must go, and it is the newcomer: it <b>ends later</b>, so keeping it could only block more.',
        '<code>removed = 1</code>; <code>end</code> stays 3.'],
      focus: ['b1', 'b2', 'st', 'rule'], states: { b1: 'good', b2: 'bad' }, subs: { st: 'end 3, removed 1' },
      callout: { node: 'st', text: '[1,4]: 1 < 3 → overlap → remove', below: true }, code: 'drop' },
    { title: '[3,6] starts at 3 ≥ 3: keep it',
      text: ['<code>[3,6]</code> starts exactly where <code>[2,3]</code> ends. Touching is not <b>overlapping</b>, so keep it and move <code>end</code> to 6.'],
      focus: ['b3', 'b1', 'st', 'rule'], states: { b1: 'good', b2: 'bad', b3: 'good' }, subs: { st: 'end 6, removed 1' }, code: 'keep' },
    { title: 'Same rule to the end',
      text: ['<code>[5,8]</code>: 5 &lt; 6, remove it (<code>removed = 2</code>). <code>[7,9]</code>: 7 ≥ 6, keep it, <code>end = 9</code>.',
        'Kept: <code>[2,3] [3,6] [7,9]</code>, a <b>chain</b> with no overlaps.'],
      focus: ['b4', 'b5', 'b3', 'st', 'rule'], states: { b1: 'good', b2: 'bad', b3: 'good', b4: 'bad', b5: 'good' },
      subs: { st: 'end 9, removed 2' }, code: ['drop', 'keep'] },
    { title: 'One sort, one pass',
      text: ['The <b>sort</b> is <code>O(n log n)</code>, the scan <code>O(n)</code>, and only two numbers are tracked. Return <code>removed = 2</code>.'],
      focus: ['gin', 'st'], states: { b1: 'good', b2: 'bad', b3: 'good', b4: 'bad', b5: 'good', st: 'good' },
      metrics: [{ label: 'Time', value: 'O(n log n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['sort', 'ret'], takeaway: 'To fit the most intervals, sort by end and keep each one that starts at or after the last kept end.' },
  ],
  code: {
    py: `
class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])            #@sort
        end, removed = intervals[0][1], 0             #@init
        for s, e in intervals[1:]:
            if s < end:                               #@drop
                removed += 1                          #@drop
            else:                                     #@keep
                end = e                               #@keep
        return removed                                #@ret
`,
    ts: `
function eraseOverlapIntervals(intervals: number[][]): number {
  intervals.sort((a, b) => a[1] - b[1]);                //@sort
  let end = intervals[0][1], removed = 0;               //@init
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < end) removed++;               //@drop
    else end = intervals[i][1];                         //@keep
  }
  return removed;                                       //@ret
}
`,
    js: `
var eraseOverlapIntervals = function (intervals) {
  intervals.sort((a, b) => a[1] - b[1]);                //@sort
  let end = intervals[0][1], removed = 0;               //@init
  for (let i = 1; i < intervals.length; i++) {
    if (intervals[i][0] < end) removed++;               //@drop
    else end = intervals[i][1];                         //@keep
  }
  return removed;                                       //@ret
};
`,
    java: `
class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));   //@sort
        int end = intervals[0][1], removed = 0;                          //@init
        for (int i = 1; i < intervals.length; i++) {
            if (intervals[i][0] < end) removed++;                        //@drop
            else end = intervals[i][1];                                  //@keep
        }
        return removed;                                                  //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int eraseOverlapIntervals(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end(),
             [](const auto& a, const auto& b) { return a[1] < b[1]; });  //@sort
        int end = intervals[0][1], removed = 0;                          //@init
        for (int i = 1; i < (int)intervals.size(); i++) {
            if (intervals[i][0] < end) removed++;                        //@drop
            else end = intervals[i][1];                                  //@keep
        }
        return removed;                                                  //@ret
    }
};
`,
    go: `
func eraseOverlapIntervals(intervals [][]int) int {
    sort.Slice(intervals, func(i, j int) bool { return intervals[i][1] < intervals[j][1] }) //@sort
    end, removed := intervals[0][1], 0                                   //@init
    for _, cur := range intervals[1:] {
        if cur[0] < end {                                                //@drop
            removed++                                                    //@drop
        } else {                                                         //@keep
            end = cur[1]                                                 //@keep
        }
    }
    return removed                                                       //@ret
}
`,
  },
  quiz: [
    { q: 'For [[1,10],[2,3],[4,5]], how many removals does the same greedy give when sorted by start, versus sorted by end?',
      options: ['1 vs 1', '2 vs 2', '2 vs 1', '0 vs 1'],
      answer: 2, why: 'By start, [1,10] is kept first and blocks both others. By end, [2,3] and [4,5] are kept and only [1,10] goes. Sort by end.' },
    { q: 'How many removals for [[1,2],[2,3],[3,4]]?',
      options: ['0', '1', '2', '3'],
      answer: 0, why: 'Each one starts exactly where the previous ends. Touching does not count as overlapping, so all three stay.' },
  ],
  readMore: [{ title: 'Non-overlapping Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' }],
});

window.LESSONS.push({
  id: 'meeting-rooms',
  step: 9,
  title: 'Meeting Rooms: after sorting, only neighbors can clash',
  summary: 'Can one person attend every meeting? Sort by start time and compare each meeting with the one just before it.',
  height: 440,
  groups: [{ id: 'gin', label: 'meetings, sorted by start', x: 30, y: 20, w: 900, h: 276 }],
  nodes: [
    { id: 'b1', label: '1–3', kind: 'cell', x: 210, y: 70, w: 144 },
    { id: 'b2', label: '4–7', kind: 'cell', x: 472, y: 132, w: 219 },
    { id: 'b3', label: '6–8', kind: 'cell', x: 585, y: 194, w: 144 },
    { id: 'b4', label: '9–10', kind: 'cell', x: 772, y: 256, w: 69 },
    { id: 'prev', label: 'previous end', sub: '–', kind: 'data', icon: 'clock', x: 300, y: 380, w: 240, appear: 1 },
    { id: 'naive', label: 'Compare every pair?', sub: 'n² / 2 checks', kind: 'note', x: 700, y: 380, w: 240, hide: 1 },
    { id: 'rule', label: 'Clash rule', sub: 'start < previous end → false', kind: 'note', x: 700, y: 380, w: 240, appear: 2 },
  ],
  steps: [
    { title: 'The question: can you attend them all?',
      text: ['Meetings <code>[[9,10],[1,3],[4,7],[6,8]]</code>. One person, no double booking: is there any <b>overlap</b>? Here, yes: <code>[4,7]</code> and <code>[6,8]</code>.',
        'Comparing every pair finds it, but costs <code>O(n²)</code>.'],
      focus: ['gin', 'naive'],
      metrics: [{ label: 'Every pair', value: 'O(n²)', tone: 'bad' }, { label: 'Sort first', value: 'O(n log n)', tone: 'good' }] },
    { title: 'Sort by start',
      text: ['<b>Sort by start</b>. If any two meetings overlap, then some meeting overlaps the one right before it in this order, so checking neighbors is enough.',
        'Start with <code>[1,3]</code>: the previous end is 3.'],
      focus: ['gin', 'prev'], states: { b1: 'pulse' }, subs: { prev: '3' }, code: 'sort' },
    { title: '[4,7]: starts at 4 ≥ 3, fine',
      text: ['<code>[4,7]</code> starts after the last meeting ended at 3. <b>No clash</b>, so move on; the previous end becomes 7.'],
      focus: ['b1', 'b2', 'prev', 'rule'], states: { b1: 'good', b2: 'good' }, subs: { prev: '7' }, code: 'check' },
    { title: '[6,8]: starts at 6 < 7, clash',
      text: ['<code>[6,8]</code> starts at 6, while <code>[4,7]</code> runs until 7. That is a <b>clash</b>: return <code>false</code> right away; <code>[9,10]</code> is never looked at.'],
      focus: ['b2', 'b3', 'prev', 'rule'], states: { b1: 'good', b2: 'bad', b3: 'bad' },
      callout: { node: 'prev', text: '6 < 7 → overlap → return false', below: true }, code: ['check', 'clash'] },
    { title: 'Sort, then one pass',
      text: ['Sorting is <code>O(n log n)</code>; the scan is <code>O(n)</code> and needs <b>no extra memory</b>. If the scan finishes, return <code>true</code>.'],
      focus: ['gin'], states: { b1: 'good', b2: 'bad', b3: 'bad' },
      metrics: [{ label: 'Time', value: 'O(n log n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['sort', 'ok'], takeaway: 'Sorted by start, an overlap anywhere shows up between neighbors. Check adjacent pairs only.' },
  ],
  code: {
    py: `
class Solution:
    def canAttendMeetings(self, intervals: List[List[int]]) -> bool:
        intervals.sort()                                     #@sort
        for i in range(1, len(intervals)):                   #@check
            if intervals[i][0] < intervals[i - 1][1]:        #@check
                return False                                 #@clash
        return True                                          #@ok
`,
    ts: `
function canAttendMeetings(intervals: number[][]): boolean {
  intervals.sort((a, b) => a[0] - b[0]);                     //@sort
  for (let i = 1; i < intervals.length; i++)                 //@check
    if (intervals[i][0] < intervals[i - 1][1])               //@check
      return false;                                          //@clash
  return true;                                               //@ok
}
`,
    js: `
var canAttendMeetings = function (intervals) {
  intervals.sort((a, b) => a[0] - b[0]);                     //@sort
  for (let i = 1; i < intervals.length; i++)                 //@check
    if (intervals[i][0] < intervals[i - 1][1])               //@check
      return false;                                          //@clash
  return true;                                               //@ok
};
`,
    java: `
class Solution {
    public boolean canAttendMeetings(int[][] intervals) {
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));   //@sort
        for (int i = 1; i < intervals.length; i++)                       //@check
            if (intervals[i][0] < intervals[i - 1][1])                   //@check
                return false;                                            //@clash
        return true;                                                     //@ok
    }
}
`,
    cpp: `
class Solution {
public:
    bool canAttendMeetings(vector<vector<int>>& intervals) {
        sort(intervals.begin(), intervals.end());                        //@sort
        for (int i = 1; i < (int)intervals.size(); i++)                  //@check
            if (intervals[i][0] < intervals[i - 1][1])                   //@check
                return false;                                            //@clash
        return true;                                                     //@ok
    }
};
`,
    go: `
func canAttendMeetings(intervals [][]int) bool {
    sort.Slice(intervals, func(i, j int) bool { return intervals[i][0] < intervals[j][0] }) //@sort
    for i := 1; i < len(intervals); i++ {                                //@check
        if intervals[i][0] < intervals[i-1][1] {                         //@check
            return false                                                 //@clash
        }
    }
    return true                                                          //@ok
}
`,
  },
  quiz: [
    { q: 'Meetings [[5,9],[1,5]]. Can one person attend both?',
      options: ['No: both use minute 5', 'Yes: one ends exactly when the other starts', 'Only if they are given in sorted order', 'No: [5,9] comes first in the input'],
      answer: 1, why: 'After sorting, 5 < 5 is false, so there is no clash. Ending at 5 and starting at 5 is back-to-back, not overlapping.' },
    { q: 'Sorted meetings [1,10], [2,3], [4,5]. Checking neighbors, which pair reports the clash?',
      options: ['[2,3] and [4,5]', 'None: they never clash', '[1,10] and [4,5] only', '[1,10] and [2,3]'],
      answer: 3, why: 'The first adjacent check already fails: 2 < 10. A long meeting always clashes with its next neighbor if it clashes with anything later.' },
  ],
  readMore: [{ title: 'Meeting Rooms (Premium)', url: 'https://leetcode.com/problems/meeting-rooms/' }],
});

window.LESSONS.push({
  id: 'meeting-rooms-ii',
  step: 9,
  title: 'Meeting Rooms II: count starts against the earliest end',
  summary: 'How many rooms do the meetings need? Walk the sorted start times; each start either reuses a room freed by the earliest end or opens a new one.',
  height: 530,
  groups: [{ id: 'gin', label: 'meetings', x: 30, y: 15, w: 900, h: 345 }],
  nodes: [
    { id: 'b1', label: '0–5', kind: 'cell', x: 292, y: 70, w: 419 },
    { id: 'b2', label: '1–3', kind: 'cell', x: 250, y: 132, w: 164 },
    { id: 'b3', label: '2–6', kind: 'cell', x: 420, y: 194, w: 334 },
    { id: 'b4', label: '4–8', kind: 'cell', x: 590, y: 256, w: 334 },
    { id: 'b5', label: '7–9', kind: 'cell', x: 760, y: 318, w: 164 },
    { id: 'sl', label: 'starts', kind: 'cell', x: 95, y: 410, w: 100, tag: '', appear: 1 },
    { id: 's0', label: '0', tag: '0', kind: 'cell', x: 200, y: 410, w: 56, appear: 1 },
    { id: 's1', label: '1', tag: '1', kind: 'cell', x: 270, y: 410, w: 56, appear: 1 },
    { id: 's2', label: '2', tag: '2', kind: 'cell', x: 340, y: 410, w: 56, appear: 1 },
    { id: 's3', label: '4', tag: '3', kind: 'cell', x: 410, y: 410, w: 56, appear: 1 },
    { id: 's4', label: '7', tag: '4', kind: 'cell', x: 480, y: 410, w: 56, appear: 1 },
    { id: 'el', label: 'ends', kind: 'cell', x: 95, y: 485, w: 100, tag: '', appear: 1 },
    { id: 'e0', label: '3', tag: '0', kind: 'cell', x: 200, y: 485, w: 56, appear: 1 },
    { id: 'e1', label: '5', tag: '1', kind: 'cell', x: 270, y: 485, w: 56, appear: 1 },
    { id: 'e2', label: '6', tag: '2', kind: 'cell', x: 340, y: 485, w: 56, appear: 1 },
    { id: 'e3', label: '8', tag: '3', kind: 'cell', x: 410, y: 485, w: 56, appear: 1 },
    { id: 'e4', label: '9', tag: '4', kind: 'cell', x: 480, y: 485, w: 56, appear: 1 },
    { id: 'rooms', label: 'rooms', sub: '0 rooms, j = 0', kind: 'metric', icon: 'building', x: 760, y: 447, w: 220, appear: 1 },
  ],
  steps: [
    { title: 'The question: how many rooms?',
      text: ['Meetings <code>[[0,5],[1,3],[2,6],[4,8],[7,9]]</code>. What is the fewest rooms so no two meetings share one at the same time? Between 2 and 3, three run at once, so the answer is <b>3</b>.',
        'Checking every moment or every pair gets slow fast.'],
      focus: ['gin'],
      metrics: [{ label: 'Every pair', value: 'O(n²)', tone: 'bad' }, { label: 'Sort + scan', value: 'O(n log n)', tone: 'good' }] },
    { title: 'Split starts and ends, sort both',
      text: ['Which meeting ends does not matter, only <em>when</em> a room frees up. So sort the start times and the end times <b>separately</b>.',
        'Pointer <code>j</code> marks the earliest end not yet used to free a room.'],
      focus: ['sl', 's0', 's1', 's2', 's3', 's4', 'el', 'e0', 'e1', 'e2', 'e3', 'e4', 'rooms'], states: { e0: 'pulse' }, code: 'split' },
    { title: 'Starts 0, 1, 2 come before the first end',
      text: ['Each of <code>0</code>, <code>1</code>, <code>2</code> is &lt; <code>ends[0] = 3</code>: no room has freed up yet, so each one needs a <b>new room</b>.',
        '<code>rooms = 3</code>.'],
      focus: ['s0', 's1', 's2', 'e0', 'b1', 'b2', 'b3', 'rooms'], states: { s0: 'warn', s1: 'warn', s2: 'warn', e0: 'pulse', b1: 'warn', b2: 'warn', b3: 'warn' },
      subs: { rooms: '3 rooms, j = 0' }, code: 'new' },
    { title: 'Start 4 ≥ end 3: reuse a room',
      text: ['Start <code>4</code> is not before <code>ends[0] = 3</code>: a meeting (<code>[1,3]</code>) has finished, so the new one takes its room. <b>Reuse</b> it: <code>j</code> moves to 1, <code>rooms</code> stays 3.'],
      focus: ['s3', 'e0', 'e1', 'b2', 'b4', 'rooms'], states: { s3: 'good', e0: 'good', e1: 'pulse', b2: 'good', b4: 'good' },
      subs: { rooms: '3 rooms, j = 1' }, callout: { node: 'rooms', text: '4 ≥ 3 → takes the room [1,3] left', below: true }, code: 'reuse' },
    { title: 'Start 7 ≥ end 5: reuse again',
      text: ['Start <code>7</code> is not before <code>ends[1] = 5</code>: <code>[0,5]</code> is over, so <code>[7,9]</code> takes its room. <code>j</code> moves to 2.',
        'All starts are done: the <b>peak</b> was 3 rooms.'],
      focus: ['s4', 'e1', 'b1', 'b5', 'rooms'], states: { s4: 'good', e1: 'good', b1: 'good', b5: 'good', rooms: 'good' },
      subs: { rooms: '3 rooms, j = 2' }, code: ['reuse', 'ret'] },
    { title: 'Two sorts, one scan',
      text: ['Sorting both lists is <code>O(n log n)</code>; the scan is <code>O(n)</code>. A <b>min-heap</b> of end times does the same job: pop the smallest end when it is ≤ the next start, push the new end, return the heap size.'],
      focus: ['rooms', 'gin'], states: { rooms: 'good' },
      metrics: [{ label: 'Time', value: 'O(n log n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['split', 'ret'], takeaway: 'Peak overlap = rooms needed. Sweep the start times and let the earliest end free a room.' },
  ],
  code: {
    py: `
class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        starts = sorted(s for s, _ in intervals)      #@split
        ends = sorted(e for _, e in intervals)        #@split
        rooms = j = 0
        for s in starts:
            if s < ends[j]:                           #@new
                rooms += 1                            #@new
            else:                                     #@reuse
                j += 1                                #@reuse
        return rooms                                  #@ret
`,
    ts: `
function minMeetingRooms(intervals: number[][]): number {
  const starts = intervals.map(x => x[0]).sort((a, b) => a - b);   //@split
  const ends = intervals.map(x => x[1]).sort((a, b) => a - b);     //@split
  let rooms = 0, j = 0;
  for (const s of starts) {
    if (s < ends[j]) rooms++;                                      //@new
    else j++;                                                      //@reuse
  }
  return rooms;                                                    //@ret
}
`,
    js: `
var minMeetingRooms = function (intervals) {
  const starts = intervals.map(x => x[0]).sort((a, b) => a - b);   //@split
  const ends = intervals.map(x => x[1]).sort((a, b) => a - b);     //@split
  let rooms = 0, j = 0;
  for (const s of starts) {
    if (s < ends[j]) rooms++;                                      //@new
    else j++;                                                      //@reuse
  }
  return rooms;                                                    //@ret
};
`,
    java: `
class Solution {
    public int minMeetingRooms(int[][] intervals) {
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {                       //@split
            starts[i] = intervals[i][0];                    //@split
            ends[i] = intervals[i][1];                      //@split
        }
        Arrays.sort(starts);                                //@split
        Arrays.sort(ends);                                  //@split
        int rooms = 0, j = 0;
        for (int s : starts) {
            if (s < ends[j]) rooms++;                       //@new
            else j++;                                       //@reuse
        }
        return rooms;                                       //@ret
    }
}
`,
    cpp: `
class Solution {
public:
    int minMeetingRooms(vector<vector<int>>& intervals) {
        vector<int> starts, ends;
        for (const auto& iv : intervals) {                  //@split
            starts.push_back(iv[0]);                        //@split
            ends.push_back(iv[1]);                          //@split
        }
        sort(starts.begin(), starts.end());                 //@split
        sort(ends.begin(), ends.end());                     //@split
        int rooms = 0, j = 0;
        for (int s : starts) {
            if (s < ends[j]) rooms++;                       //@new
            else j++;                                       //@reuse
        }
        return rooms;                                       //@ret
    }
};
`,
    go: `
func minMeetingRooms(intervals [][]int) int {
    n := len(intervals)
    starts, ends := make([]int, n), make([]int, n)
    for i, iv := range intervals {                          //@split
        starts[i], ends[i] = iv[0], iv[1]                   //@split
    }
    sort.Ints(starts)                                       //@split
    sort.Ints(ends)                                         //@split
    rooms, j := 0, 0
    for _, s := range starts {
        if s < ends[j] {                                    //@new
            rooms++                                         //@new
        } else {                                            //@reuse
            j++                                             //@reuse
        }
    }
    return rooms                                            //@ret
}
`,
  },
  quiz: [
    { q: 'How many rooms for [[1,4],[4,6],[6,8]]?',
      options: ['3', '2', '1', '0'],
      answer: 2, why: 'Each meeting starts exactly when the previous one ends: 4 is not < 4, so the room is reused every time.' },
    { q: 'Why is it safe to sort the start and end times separately, losing which end belongs to which meeting?',
      options: ['Because the input is already sorted', 'Only the count of running meetings matters: any room freed by any meeting can host the next start', 'Because every meeting has the same length', 'It is not safe; it only works by luck'],
      answer: 1, why: 'Rooms are interchangeable. At each start you only need to know whether some meeting has ended, and the earliest unused end answers that.' },
  ],
  readMore: [{ title: 'Meeting Rooms II (Premium)', url: 'https://leetcode.com/problems/meeting-rooms-ii/' }],
});
