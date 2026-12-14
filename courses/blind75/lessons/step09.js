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
      metrics: [{ label: 'Time', value: 'O(n log n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'good' }],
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
