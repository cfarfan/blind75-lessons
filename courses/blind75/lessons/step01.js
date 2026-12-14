// Step 1: Two Pointers & Stack
window.LESSONS.push({
  id: 'valid-palindrome',
  step: 1,
  title: 'Valid Palindrome: walk in from both ends',
  summary: 'Does a sentence read the same both ways, ignoring case and punctuation? Two pointers answer it in one pass with no copy.',
  height: 440,
  groups: [{ id: 'str', label: 's', x: 150, y: 40, w: 660, h: 120 }],
  nodes: [
    { id: 'c0', label: 'E', tag: '0', kind: 'cell', x: 200, y: 105, w: 56 },
    { id: 'c1', label: 'v', tag: '1', kind: 'cell', x: 270, y: 105, w: 56 },
    { id: 'c2', label: 'a', tag: '2', kind: 'cell', x: 340, y: 105, w: 56 },
    { id: 'c3', label: ',', tag: '3', kind: 'cell', x: 410, y: 105, w: 56 },
    { id: 'c4', label: '␣', tag: '4', kind: 'cell', x: 480, y: 105, w: 56 },
    { id: 'c5', label: 'a', tag: '5', kind: 'cell', x: 550, y: 105, w: 56 },
    { id: 'c6', label: 'v', tag: '6', kind: 'cell', x: 620, y: 105, w: 56 },
    { id: 'c7', label: 'e', tag: '7', kind: 'cell', x: 690, y: 105, w: 56 },
    { id: 'c8', label: '!', tag: '8', kind: 'cell', x: 760, y: 105, w: 56 },
    { id: 'naive', label: 'Naive way', sub: 'clean → "evaave", reverse it, compare: two extra strings', kind: 'note', x: 480, y: 280, w: 260, hide: 1 },
    { id: 'l', label: 'l', sub: 'index 0', kind: 'cell', x: 240, y: 270, w: 110, appear: 1 },
    { id: 'r', label: 'r', sub: 'index 8', kind: 'cell', x: 720, y: 270, w: 110, appear: 1 },
    { id: 'cmp', label: 'compare', sub: 'skip "!"', kind: 'note', x: 480, y: 270, w: 180, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'true', kind: 'metric', icon: 'check', x: 480, y: 385, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'l-c', from: 'l', to: 'cmp', appear: 1 },
    { id: 'r-c', from: 'r', to: 'cmp', appear: 1 },
    { id: 'out', from: 'cmp', to: 'ans', appear: 4 },
  ],
  steps: [
    { title: 'The question: same forwards and backwards?',
      text: ['You get <code>s = "Eva, ave!"</code>. Ignore case and anything that is not a letter or digit: is what is left a <b>palindrome</b>?',
        'The naive way builds a cleaned copy, reverses it and compares. It works, but it spends O(n) extra memory on two new strings.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8', 'naive'],
      metrics: [{ label: 'Extra strings', value: '2' }, { label: 'Extra memory', value: 'O(n)', tone: 'bad' }] },
    { title: 'Start at both ends, skip the junk',
      text: ['Put <code>l</code> on the first character and <code>r</code> on the last. A pointer standing on a non-alphanumeric character just <b>skips</b> it.',
        '<code>r</code> starts on <code>!</code>, so it steps left to index 7.'],
      focus: ['c0', 'c8', 'c7', 'l', 'r', 'cmp'], states: { c8: 'warn', c0: 'pulse', c7: 'pulse' },
      subs: { r: 'index 8 → 7', cmp: 'skip "!"' }, code: ['init', 'loop', 'skip'] },
    { title: 'Compare, then move both inward',
      text: ['Lowercase both sides: <code>E</code> becomes <code>e</code>, and <code>e == e</code>. A match means this pair is fine, so <b>both pointers step inward</b>.',
        'One mismatch would end it right away with <code>false</code>.'],
      focus: ['c0', 'c7', 'l', 'r', 'cmp', 'l-c', 'r-c'], states: { c0: 'good', c7: 'good' },
      flows: [{ edge: 'l-c', label: 'E', tone: 'info' }, { edge: 'r-c', label: 'e', tone: 'info', delay: 0 }],
      subs: { l: 'index 0 → 1', r: 'index 7 → 6', cmp: 'e == e ✓' }, code: ['cmp', 'false', 'move'] },
    { title: 'v = v, a = a',
      text: ['Same move twice more: <code>v</code> at 1 against <code>v</code> at 6, then <code>a</code> at 2 against <code>a</code> at 5. Both pairs match.',
        'Each comparison rules out <b>two characters</b> at once.'],
      focus: ['c1', 'c2', 'c5', 'c6', 'l', 'r', 'cmp', 'l-c', 'r-c'], states: { c0: 'good', c7: 'good', c1: 'good', c6: 'good', c2: 'good', c5: 'good' },
      flows: [{ edge: 'l-c', label: 'v, a', tone: 'info' }, { edge: 'r-c', label: 'v, a', tone: 'info', delay: 0 }],
      subs: { l: 'index 3', r: 'index 4', cmp: 'v == v, a == a ✓' }, code: ['cmp', 'move'] },
    { title: 'The pointers meet: it is a palindrome',
      text: ['<code>l</code> lands on <code>,</code> and skips to index 4, where <code>r</code> already stands. With <code>l</code> no longer left of <code>r</code>, every pair has matched: <b>return true</b>.'],
      focus: ['c3', 'c4', 'l', 'r', 'cmp', 'ans', 'out'],
      states: { c0: 'good', c7: 'good', c1: 'good', c6: 'good', c2: 'good', c5: 'good', c3: 'warn', ans: 'good' },
      flows: [{ edge: 'out', tone: 'good' }],
      subs: { l: 'index 3 → 4', cmp: 'l meets r' }, code: ['skip', 'end'] },
    { title: 'One pass, two indexes',
      text: ['Each character is visited at most once by one of the pointers, so time is O(n). The only memory is two integers: O(1).',
        'The same <b>two pointers from both ends</b> shape solves anything symmetric: reversing in place, pair sums in a sorted array.'],
      states: { ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['loop'], takeaway: 'Symmetric question → one pointer at each end, moving inward.' },
  ],
  code: {
    py: `
class Solution:
    def isPalindrome(self, s: str) -> bool:
        l, r = 0, len(s) - 1                        #@init
        while l < r:                                #@loop
            while l < r and not s[l].isalnum():     #@skip
                l += 1                              #@skip
            while l < r and not s[r].isalnum():     #@skip
                r -= 1                              #@skip
            if s[l].lower() != s[r].lower():        #@cmp
                return False                        #@false
            l += 1                                  #@move
            r -= 1                                  #@move
        return True                                 #@end
`,
    ts: `
function isPalindrome(s: string): boolean {
  const ok = (c: string) => /[a-z0-9]/i.test(c);
  let l = 0, r = s.length - 1;                       //@init
  while (l < r) {                                    //@loop
    while (l < r && !ok(s[l])) l++;                  //@skip
    while (l < r && !ok(s[r])) r--;                  //@skip
    if (s[l].toLowerCase() !== s[r].toLowerCase()) { //@cmp
      return false;                                  //@false
    }
    l++;                                             //@move
    r--;                                             //@move
  }
  return true;                                       //@end
}
`,
    js: `
var isPalindrome = function (s) {
  const ok = (c) => /[a-z0-9]/i.test(c);
  let l = 0, r = s.length - 1;                       //@init
  while (l < r) {                                    //@loop
    while (l < r && !ok(s[l])) l++;                  //@skip
    while (l < r && !ok(s[r])) r--;                  //@skip
    if (s[l].toLowerCase() !== s[r].toLowerCase()) { //@cmp
      return false;                                  //@false
    }
    l++;                                             //@move
    r--;                                             //@move
  }
  return true;                                       //@end
};
`,
    java: `
class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;                                    //@init
        while (l < r) {                                                   //@loop
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++; //@skip
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--; //@skip
            char a = Character.toLowerCase(s.charAt(l));                  //@cmp
            char b = Character.toLowerCase(s.charAt(r));                  //@cmp
            if (a != b) {                                                 //@cmp
                return false;                                             //@false
            }
            l++;                                                          //@move
            r--;                                                          //@move
        }
        return true;                                                      //@end
    }
}
`,
  },
  quiz: [
    { q: 'For <code>s = "No, on"</code>, what do the first two comparisons check?',
      options: ['<code>N</code> with <code>,</code>, then <code>o</code> with <code>o</code>', '<code>N</code> with <code>n</code>, then <code>o</code> with <code>o</code>', '<code>N</code> with <code>o</code>, then <code>o</code> with <code>n</code>', 'Nothing: the comma makes it false'],
      answer: 1, why: 'Pointers start at both ends and compare lowercased characters; punctuation and spaces are skipped, never compared.' },
    { q: 'Why is the two-pointer version better than cleaning and reversing the string?',
      options: ['It is O(log n) instead of O(n)', 'It needs O(1) extra memory instead of O(n)', 'It handles uppercase letters, the copy cannot', 'It reads each character once, the copy reads each one n times'],
      answer: 1, why: 'Both are O(n) time. The pointers compare in place, so they need only two indexes instead of new strings.' },
  ],
  readMore: [{ title: 'Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' }],
});
