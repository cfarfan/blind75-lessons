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
    { id: 'naive', label: 'Brute force', sub: 'clean → "evaave", reverse it, compare: two extra strings', kind: 'note', x: 480, y: 280, w: 260, hide: 1 },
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
        'The brute-force way builds a cleaned copy, reverses it and compares. It works, but it spends O(n) extra memory on two new strings.'],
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
      text: ['<code>l</code> lands on <code>,</code> and skips to index 4, where <code>r</code> already stands, so the skip loops stop. The code still compares <code>s[4]</code> with itself (always a match) and moves both pointers past each other.',
        'Now <code>l</code> is no longer left of <code>r</code>, the loop ends, and every pair has matched: <b>return true</b>.'],
      focus: ['c3', 'c4', 'l', 'r', 'cmp', 'ans', 'out'],
      states: { c0: 'good', c7: 'good', c1: 'good', c6: 'good', c2: 'good', c5: 'good', c3: 'warn', ans: 'good' },
      flows: [{ edge: 'out', tone: 'good' }],
      subs: { l: 'index 3 → 4', cmp: 'l meets r' }, code: ['skip', 'cmp', 'move', 'end'] },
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
    cpp: `
class Solution {
public:
    bool isPalindrome(string s) {
        int l = 0, r = (int)s.size() - 1;                                 //@init
        while (l < r) {                                                   //@loop
            while (l < r && !isalnum(s[l])) l++;                          //@skip
            while (l < r && !isalnum(s[r])) r--;                          //@skip
            if (tolower(s[l]) != tolower(s[r])) {                         //@cmp
                return false;                                             //@false
            }
            l++;                                                          //@move
            r--;                                                          //@move
        }
        return true;                                                      //@end
    }
};
`,
    go: `
func isPalindrome(s string) bool {
    rs := []rune(s)
    ok := func(r rune) bool { return unicode.IsLetter(r) || unicode.IsDigit(r) }
    l, r := 0, len(rs)-1                                                  //@init
    for l < r {                                                           //@loop
        for l < r && !ok(rs[l]) {                                         //@skip
            l++                                                           //@skip
        }
        for l < r && !ok(rs[r]) {                                         //@skip
            r--                                                           //@skip
        }
        if unicode.ToLower(rs[l]) != unicode.ToLower(rs[r]) {             //@cmp
            return false                                                  //@false
        }
        l++                                                               //@move
        r--                                                               //@move
    }
    return true                                                           //@end
}
`,
  },
  quiz: [
    { q: 'For s = "No, on", what do the first two comparisons check?',
      options: ['N with the comma, then o with o', 'N with n, then o with o', 'N with o, then o with n', 'Nothing: the comma makes it false'],
      answer: 1, why: 'Pointers start at both ends and compare lowercased characters; punctuation and spaces are skipped, never compared.' },
    { q: 'Why is the two-pointer version better than cleaning and reversing the string?',
      options: ['It is O(log n) instead of O(n)', 'It needs O(1) extra memory instead of O(n)', 'It handles uppercase letters, the copy cannot', 'It reads each character once, the copy reads each one n times'],
      answer: 1, why: 'Both are O(n) time. The pointers compare in place, so they need only two indexes instead of new strings.' },
  ],
  readMore: [{ title: 'Valid Palindrome', url: 'https://leetcode.com/problems/valid-palindrome/' }],
});

window.LESSONS.push({
  id: 'valid-parentheses',
  step: 1,
  title: 'Valid Parentheses: the last one opened closes first',
  summary: 'Is every bracket closed by the right kind, in the right order? A stack checks it in one pass.',
  height: 440,
  groups: [{ id: 'str', label: 's', x: 110, y: 40, w: 470, h: 120 }],
  nodes: [
    { id: 'c0', label: '(', tag: '0', kind: 'cell', x: 170, y: 105, w: 56 },
    { id: 'c1', label: '[', tag: '1', kind: 'cell', x: 240, y: 105, w: 56 },
    { id: 'c2', label: ']', tag: '2', kind: 'cell', x: 310, y: 105, w: 56 },
    { id: 'c3', label: '{', tag: '3', kind: 'cell', x: 380, y: 105, w: 56 },
    { id: 'c4', label: '}', tag: '4', kind: 'cell', x: 450, y: 105, w: 56 },
    { id: 'c5', label: ')', tag: '5', kind: 'cell', x: 520, y: 105, w: 56 },
    { id: 'naive', label: 'Brute force', sub: 'delete "()", "[]", "{}" pairs and rescan until nothing changes', kind: 'note', x: 345, y: 330, w: 270, hide: 1 },
    { id: 'stack', label: 'stack', sub: 'bottom → top: empty', kind: 'data', icon: 'layers', x: 345, y: 330, w: 240, appear: 1 },
    { id: 'pairs', label: 'closer → opener', sub: ') → (,  ] → [,  } → {', kind: 'note', x: 790, y: 105, w: 220, appear: 1 },
    { id: 'ans', label: 'answer', sub: 'true', kind: 'metric', icon: 'check', x: 760, y: 330, w: 170, appear: 4 },
  ],
  edges: [
    { id: 'e0', from: 'c0', to: 'stack', appear: 1 },
    { id: 'e1', from: 'c1', to: 'stack', appear: 1 },
    { id: 'e2', from: 'c2', to: 'stack', appear: 1 },
    { id: 'e3', from: 'c3', to: 'stack', appear: 1 },
    { id: 'e4', from: 'c4', to: 'stack', appear: 1 },
    { id: 'e5', from: 'c5', to: 'stack', appear: 1 },
    { id: 'out', from: 'stack', to: 'ans', label: 'empty', appear: 4 },
  ],
  steps: [
    { title: 'The question: are the brackets balanced?',
      text: ['You get <code>s = "([]{})"</code>. It is valid when every opener is closed by the <b>same kind</b> of bracket, and inner pairs close before outer ones.',
        'A brute-force fix deletes matched pairs like <code>[]</code> and rescans, over and over: up to n/2 passes of n characters.'],
      focus: ['c0', 'c1', 'c2', 'c3', 'c4', 'c5', 'naive'],
      metrics: [{ label: 'Rescans, brute force', value: 'up to n/2' }, { label: 'Time, brute force', value: 'O(n²)', tone: 'bad' }] },
    { title: 'Openers go on a stack',
      text: ['Walk left to right. An opener cannot be checked yet, so push it on a <b>stack</b>: the top is always the most recent bracket still open.',
        '<code>(</code> then <code>[</code> go on.'],
      focus: ['c0', 'c1', 'stack', 'e0', 'e1'], states: { c0: 'pulse', c1: 'pulse' },
      flows: [{ edge: 'e0', label: 'push (', tone: 'info' }, { edge: 'e1', label: 'push [', tone: 'info', delay: 0.9 }],
      subs: { stack: 'bottom → top: ( [' }, code: ['map', 'init', 'loop', 'push'] },
    { title: 'A closer must match the top',
      text: ['<code>]</code> is a closer. Its opener is <code>[</code>, and <code>[</code> is on top: a match, so <b>pop</b> it. That pair is done.',
        'Had the top been <code>(</code>, the order would be wrong: return <code>false</code> at once.'],
      focus: ['c2', 'stack', 'pairs', 'e2'], states: { c1: 'good', c2: 'good' },
      flows: [{ edge: 'e2', label: '] pops [', tone: 'good' }],
      callout: { node: 'stack', text: 'top [ == opener of ] → pop', below: true },
      subs: { stack: 'bottom → top: (' }, code: ['close', 'pop', 'false'] },
    { title: '{ goes on, } takes it off',
      text: ['Same two moves: push <code>{</code>, then <code>}</code> finds <code>{</code> on top and pops it.',
        'The stack is back to <code>(</code>: only the <b>outer bracket</b> is still open.'],
      focus: ['c3', 'c4', 'stack', 'e3', 'e4'], states: { c1: 'good', c2: 'good', c3: 'good', c4: 'good' },
      flows: [{ edge: 'e3', label: 'push {', tone: 'info' }, { edge: 'e4', label: '} pops {', tone: 'good', delay: 0.9 }],
      subs: { stack: 'bottom → top: (' }, code: ['push', 'pop'] },
    { title: 'Last closer, empty stack: valid',
      text: ['<code>)</code> pops <code>(</code>. The string is over and the stack is <b>empty</b>, so nothing was left open: return <code>true</code>.',
        'A leftover opener, like in <code>"(("</code>, would make it <code>false</code>.'],
      focus: ['c5', 'stack', 'e5', 'ans', 'out'],
      states: { c0: 'good', c1: 'good', c2: 'good', c3: 'good', c4: 'good', c5: 'good', ans: 'good' },
      flows: [{ edge: 'e5', label: ') pops (', tone: 'good' }, { edge: 'out', tone: 'good', delay: 1.2 }],
      subs: { stack: 'bottom → top: empty' }, code: ['pop', 'end'] },
    { title: 'One pass, one stack',
      text: ['Each bracket is pushed and popped at most once: O(n) time, and the stack holds up to n openers: O(n) space.',
        '<b>Three ways to fail</b>: a closer with an empty stack, a closer that does not match the top, or openers left at the end.'],
      states: { stack: 'good', ans: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(n)', tone: 'info' }],
      code: ['false', 'end'], takeaway: 'Nested open/close pairs → a stack: push openers, pop on closers.' },
  ],
  code: {
    py: `
class Solution:
    def isValid(self, s: str) -> bool:
        pairs = {')': '(', ']': '[', '}': '{'}                 #@map
        stack = []                                             #@init
        for ch in s:                                           #@loop
            if ch in pairs:                                    #@close
                if not stack or stack.pop() != pairs[ch]:      #@pop
                    return False                               #@false
            else:
                stack.append(ch)                               #@push
        return not stack                                       #@end
`,
    ts: `
function isValid(s: string): boolean {
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' }; //@map
  const stack: string[] = [];                         //@init
  for (const ch of s) {                               //@loop
    if (ch in pairs) {                                //@close
      if (stack.pop() !== pairs[ch]) return false;    //@pop,false
    } else {
      stack.push(ch);                                 //@push
    }
  }
  return stack.length === 0;                          //@end
}
`,
    js: `
var isValid = function (s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };     //@map
  const stack = [];                                   //@init
  for (const ch of s) {                               //@loop
    if (ch in pairs) {                                //@close
      if (stack.pop() !== pairs[ch]) return false;    //@pop,false
    } else {
      stack.push(ch);                                 //@push
    }
  }
  return stack.length === 0;                          //@end
};
`,
    java: `
class Solution {
    public boolean isValid(String s) {
        Map<Character, Character> pairs = Map.of(')', '(', ']', '[', '}', '{'); //@map
        Deque<Character> stack = new ArrayDeque<>();                          //@init
        for (char ch : s.toCharArray()) {                                     //@loop
            if (pairs.containsKey(ch)) {                                      //@close
                if (stack.isEmpty() || !stack.pop().equals(pairs.get(ch))) {  //@pop
                    return false;                                             //@false
                }
            } else {
                stack.push(ch);                                               //@push
            }
        }
        return stack.isEmpty();                                               //@end
    }
}
`,
    cpp: `
class Solution {
public:
    bool isValid(string s) {
        unordered_map<char, char> pairs = {{')', '('}, {']', '['}, {'}', '{'}}; //@map
        stack<char> st;                                                       //@init
        for (char ch : s) {                                                   //@loop
            if (pairs.count(ch)) {                                            //@close
                if (st.empty() || st.top() != pairs[ch]) {                    //@pop
                    return false;                                             //@false
                }
                st.pop();                                                     //@pop
            } else {
                st.push(ch);                                                  //@push
            }
        }
        return st.empty();                                                    //@end
    }
};
`,
    go: `
func isValid(s string) bool {
    pairs := map[byte]byte{')': '(', ']': '[', '}': '{'}                      //@map
    var stack []byte                                                          //@init
    for i := 0; i < len(s); i++ {                                             //@loop
        ch := s[i]                                                            //@loop
        if want, ok := pairs[ch]; ok {                                        //@close
            if len(stack) == 0 || stack[len(stack)-1] != want {               //@pop
                return false                                                  //@false
            }
            stack = stack[:len(stack)-1]                                      //@pop
        } else {
            stack = append(stack, ch)                                         //@push
        }
    }
    return len(stack) == 0                                                    //@end
}
`,
  },
  quiz: [
    { q: 'Scanning "([)]", where does the stack method fail?',
      options: ['At index 2: ) finds [ on top', 'At the end: the stack is not empty', 'It does not fail; every opener has a closer', 'At index 3: ] has nothing to match'],
      answer: 0, why: 'The counts are balanced, but the order is not. A closer must match the most recent open bracket, which is [, not (.' },
    { q: 'An HTML checker must verify that tags like <b><i>…</i></b> are properly nested. What fits best?',
      options: ['A counter per tag name', 'A queue: first opened, first closed', 'A stack of open tag names', 'Sort the tags and compare neighbors'],
      answer: 2, why: 'Nesting means the last thing opened is the first thing closed: last in, first out. A counter misses order problems like <b><i></b></i>.' },
  ],
  readMore: [{ title: 'Valid Parentheses', url: 'https://leetcode.com/problems/valid-parentheses/' }],
});

window.LESSONS.push({
  id: '3sum',
  step: 1,
  title: '3Sum: fix one number, squeeze the other two',
  summary: 'Find every distinct triple that sums to zero. Sorting, then two pointers per fixed number, turns O(n³) into O(n²).',
  height: 460,
  groups: [
    { id: 'orig', label: 'nums', x: 110, y: 40, w: 450, h: 120, hide: 1 },
    { id: 'srt', label: 'nums, sorted', x: 110, y: 40, w: 450, h: 120, appear: 1 },
  ],
  nodes: [
    { id: 'o0', label: '2', tag: '0', kind: 'cell', x: 160, y: 105, w: 56, hide: 1 },
    { id: 'o1', label: '-1', tag: '1', kind: 'cell', x: 230, y: 105, w: 56, hide: 1 },
    { id: 'o2', label: '0', tag: '2', kind: 'cell', x: 300, y: 105, w: 56, hide: 1 },
    { id: 'o3', label: '-2', tag: '3', kind: 'cell', x: 370, y: 105, w: 56, hide: 1 },
    { id: 'o4', label: '-1', tag: '4', kind: 'cell', x: 440, y: 105, w: 56, hide: 1 },
    { id: 'o5', label: '1', tag: '5', kind: 'cell', x: 510, y: 105, w: 56, hide: 1 },
    { id: 'c0', label: '-2', tag: '0', kind: 'cell', x: 160, y: 105, w: 56, appear: 1 },
    { id: 'c1', label: '-1', tag: '1', kind: 'cell', x: 230, y: 105, w: 56, appear: 1 },
    { id: 'c2', label: '-1', tag: '2', kind: 'cell', x: 300, y: 105, w: 56, appear: 1 },
    { id: 'c3', label: '0', tag: '3', kind: 'cell', x: 370, y: 105, w: 56, appear: 1 },
    { id: 'c4', label: '1', tag: '4', kind: 'cell', x: 440, y: 105, w: 56, appear: 1 },
    { id: 'c5', label: '2', tag: '5', kind: 'cell', x: 510, y: 105, w: 56, appear: 1 },
    { id: 'naive', label: 'Brute force', sub: 'try every triple (i, j, k), then remove repeated answers', kind: 'note', x: 790, y: 105, w: 240, hide: 1 },
    { id: 'i', label: 'i', sub: 'i = 0 → -2', kind: 'cell', x: 160, y: 260, w: 120, appear: 1 },
    { id: 'l', label: 'l', sub: 'l = 1 → -1', kind: 'cell', x: 335, y: 260, w: 120, appear: 1 },
    { id: 'r', label: 'r', sub: 'r = 5 → 2', kind: 'cell', x: 510, y: 260, w: 120, appear: 1 },
    { id: 'sum', label: 'sum', sub: '-2 + -1 + 2 = -1 → l++', kind: 'note', x: 335, y: 395, w: 260, appear: 1 },
    { id: 'res', label: 'result', sub: '[ ]', kind: 'data', icon: 'table', x: 790, y: 260, w: 250, appear: 1 },
  ],
  edges: [
    { id: 'i-s', from: 'i', to: 'sum', appear: 1 },
    { id: 'l-s', from: 'l', to: 'sum', appear: 1 },
    { id: 'r-s', from: 'r', to: 'sum', appear: 1 },
    { id: 'hit', from: 'sum', to: 'res', appear: 2 },
  ],
  steps: [
    { title: 'The question: which triples sum to 0?',
      text: ['You get <code>nums = [2, -1, 0, -2, -1, 1]</code>. Return every triple of values that adds up to 0, with <b>no repeated triple</b> in the answer.',
        'Trying every triple is O(n³): 20 triples here, but about 4.5 billion for 3,000 numbers.'],
      focus: ['o0', 'o1', 'o2', 'o3', 'o4', 'o5', 'naive'],
      metrics: [{ label: 'Triples, n = 6', value: '20' }, { label: 'Triples, n = 3,000', value: '≈ 4.5 × 10⁹', tone: 'bad' }] },
    { title: 'Sort, fix one, squeeze two',
      text: ['Sort first. Fix <code>i</code>; now you need a pair to the right summing to <code>-nums[i]</code>. Start <code>l</code> just after <code>i</code>, <code>r</code> at the end.',
        'Because the array is <b>sorted</b>: sum too small → move <code>l</code> right; too big → move <code>r</code> left.'],
      focus: ['c0', 'c1', 'c5', 'i', 'l', 'r', 'sum', 'i-s', 'l-s', 'r-s'], states: { c0: 'pulse', c1: 'pulse', c5: 'pulse' },
      flows: [{ edge: 'i-s', label: '-2', tone: 'info' }, { edge: 'l-s', label: '-1', tone: 'info', delay: 0 }, { edge: 'r-s', label: '2', tone: 'info', delay: 0 }],
      code: ['sort', 'fix', 'ptrs', 'sum', 'move'] },
    { title: 'First hit: [-2, 0, 2]',
      text: ['<code>l</code> steps right twice: index 2 gives -1 again, index 3 gives 0. Now <code>-2 + 0 + 2 = 0</code>: a <b>hit</b>. Record it and move both pointers inward.',
        '<code>l</code> and <code>r</code> cross, so <code>i = 0</code> is done.'],
      focus: ['c0', 'c3', 'c5', 'l', 'sum', 'res', 'hit'], states: { c0: 'good', c3: 'good', c5: 'good' },
      flows: [{ edge: 'hit', label: '[-2,0,2]', tone: 'good' }],
      subs: { l: 'l = 3 → 0', sum: '-2 + 0 + 2 = 0 ✓', res: '[-2,0,2]' }, code: ['found'] },
    { title: 'i = 1: two hits in one sweep',
      text: ['Fix <code>-1</code> at index 1; the pair must sum to 1. <code>-1 + 2</code> works, then after moving both inward, <code>0 + 1</code> works too.',
        'One pass of <code>l</code> and <code>r</code> finds <b>every pair</b> for this <code>i</code>, not just the first.'],
      focus: ['c1', 'c2', 'c3', 'c4', 'c5', 'i', 'l', 'r', 'sum', 'res', 'hit'], states: { c1: 'good', c2: 'good', c3: 'good', c4: 'good', c5: 'good' },
      flows: [{ edge: 'hit', label: '[-1,-1,2]', tone: 'good' }, { edge: 'hit', label: '[-1,0,1]', tone: 'good', delay: 1 }],
      subs: { i: 'i = 1 → -1', l: 'l = 2, then 3', r: 'r = 5, then 4', sum: '-1 + -1 + 2 = 0, -1 + 0 + 1 = 0', res: '[-2,0,2] [-1,-1,2] [-1,0,1]' },
      code: ['fix', 'sum', 'found'] },
    { title: 'Skip a repeated i',
      text: ['Index 2 holds -1 again. Fixing it would find the same triples, so <b>skip duplicates</b>: if <code>nums[i] == nums[i-1]</code>, continue. After a hit, <code>l</code> skips repeats too.',
        'Last, <code>i = 3</code> (0): <code>0 + 1 + 2 = 3</code> is too big, <code>r</code> steps left, and the pointers meet.'],
      focus: ['c1', 'c2', 'c3', 'c4', 'c5', 'i', 'l', 'r', 'sum'], states: { c2: 'warn', c1: 'warn' },
      callout: { node: 'i', text: 'nums[2] == nums[1] → skip', below: true },
      subs: { i: 'i = 2 skip, i = 3', l: 'l = 4', r: 'r = 5 → 4', sum: '0 + 1 + 2 = 3 → r--' }, code: ['dup', 'skipl'] },
    { title: 'n sweeps of O(n): O(n²)',
      text: ['Sorting costs O(n log n). Each fixed <code>i</code> runs one O(n) two-pointer sweep, so the total is O(n²). Apart from the output, memory is O(1) (or the sort\'s own space).',
        'This is <b>Two Sum on a sorted array</b>, run once per number.'],
      states: { res: 'good' },
      metrics: [{ label: 'Time', value: 'O(n²)', tone: 'good' }, { label: 'Space', value: 'O(1) extra', tone: 'good' }],
      code: ['sort', 'end'], takeaway: 'k-sum → sort, fix k−2 numbers, two pointers for the last pair; skip equal neighbors.' },
  ],
  code: {
    py: `
class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()                                         #@sort
        res = []
        for i in range(len(nums) - 2):                      #@fix
            if i > 0 and nums[i] == nums[i - 1]:            #@dup
                continue                                    #@dup
            l, r = i + 1, len(nums) - 1                     #@ptrs
            while l < r:                                    #@ptrs
                s = nums[i] + nums[l] + nums[r]             #@sum
                if s < 0:                                   #@move
                    l += 1                                  #@move
                elif s > 0:                                 #@move
                    r -= 1                                  #@move
                else:
                    res.append([nums[i], nums[l], nums[r]]) #@found
                    l += 1                                  #@found
                    r -= 1                                  #@found
                    while l < r and nums[l] == nums[l - 1]: #@skipl
                        l += 1                              #@skipl
        return res                                          #@end
`,
    ts: `
function threeSum(nums: number[]): number[][] {
  nums.sort((a, b) => a - b);                         //@sort
  const res: number[][] = [];
  for (let i = 0; i < nums.length - 2; i++) {         //@fix
    if (i > 0 && nums[i] === nums[i - 1]) continue;   //@dup
    let l = i + 1, r = nums.length - 1;               //@ptrs
    while (l < r) {                                   //@ptrs
      const s = nums[i] + nums[l] + nums[r];          //@sum
      if (s < 0) l++;                                 //@move
      else if (s > 0) r--;                            //@move
      else {
        res.push([nums[i], nums[l], nums[r]]);        //@found
        l++;                                          //@found
        r--;                                          //@found
        while (l < r && nums[l] === nums[l - 1]) l++; //@skipl
      }
    }
  }
  return res;                                         //@end
}
`,
    js: `
var threeSum = function (nums) {
  nums.sort((a, b) => a - b);                         //@sort
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {         //@fix
    if (i > 0 && nums[i] === nums[i - 1]) continue;   //@dup
    let l = i + 1, r = nums.length - 1;               //@ptrs
    while (l < r) {                                   //@ptrs
      const s = nums[i] + nums[l] + nums[r];          //@sum
      if (s < 0) l++;                                 //@move
      else if (s > 0) r--;                            //@move
      else {
        res.push([nums[i], nums[l], nums[r]]);        //@found
        l++;                                          //@found
        r--;                                          //@found
        while (l < r && nums[l] === nums[l - 1]) l++; //@skipl
      }
    }
  }
  return res;                                         //@end
};
`,
    java: `
class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);                                       //@sort
        List<List<Integer>> res = new ArrayList<>();
        for (int i = 0; i < nums.length - 2; i++) {              //@fix
            if (i > 0 && nums[i] == nums[i - 1]) continue;       //@dup
            int l = i + 1, r = nums.length - 1;                  //@ptrs
            while (l < r) {                                      //@ptrs
                int s = nums[i] + nums[l] + nums[r];             //@sum
                if (s < 0) l++;                                  //@move
                else if (s > 0) r--;                             //@move
                else {
                    res.add(Arrays.asList(nums[i], nums[l], nums[r])); //@found
                    l++;                                         //@found
                    r--;                                         //@found
                    while (l < r && nums[l] == nums[l - 1]) l++; //@skipl
                }
            }
        }
        return res;                                              //@end
    }
}
`,
    cpp: `
class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());                          //@sort
        vector<vector<int>> res;
        int n = nums.size();
        for (int i = 0; i < n - 2; i++) {                        //@fix
            if (i > 0 && nums[i] == nums[i - 1]) continue;       //@dup
            int l = i + 1, r = n - 1;                            //@ptrs
            while (l < r) {                                      //@ptrs
                int s = nums[i] + nums[l] + nums[r];             //@sum
                if (s < 0) l++;                                  //@move
                else if (s > 0) r--;                             //@move
                else {
                    res.push_back({nums[i], nums[l], nums[r]});  //@found
                    l++;                                         //@found
                    r--;                                         //@found
                    while (l < r && nums[l] == nums[l - 1]) l++; //@skipl
                }
            }
        }
        return res;                                              //@end
    }
};
`,
    go: `
func threeSum(nums []int) [][]int {
    sort.Ints(nums)                                              //@sort
    var res [][]int
    for i := 0; i < len(nums)-2; i++ {                           //@fix
        if i > 0 && nums[i] == nums[i-1] {                       //@dup
            continue                                             //@dup
        }
        l, r := i+1, len(nums)-1                                 //@ptrs
        for l < r {                                              //@ptrs
            s := nums[i] + nums[l] + nums[r]                     //@sum
            if s < 0 {                                           //@move
                l++                                              //@move
            } else if s > 0 {                                    //@move
                r--                                              //@move
            } else {
                res = append(res, []int{nums[i], nums[l], nums[r]}) //@found
                l++                                              //@found
                r--                                              //@found
                for l < r && nums[l] == nums[l-1] {              //@skipl
                    l++                                          //@skipl
                }
            }
        }
    }
    return res                                                   //@end
}
`,
  },
  quiz: [
    { q: 'Sorted [-4, -1, 1, 3, 5], i on -4, l on -1, r on 5: -4 + -1 + 5 = 0. What happens next?',
      options: ['Stop: one triple per array is enough', 'Record it, then move both l and r inward', 'Record it, then move only l right', 'Record it, then move on to the next i'],
      answer: 1, why: 'More pairs for the same i can sit further in: here -4 + 1 + 3 = 0 is found next. Keep squeezing until the pointers meet.' },
    { q: 'Sorted [-3, -3, 1, 2]. Why does the code skip i = 1?',
      options: ['Because -3 is negative', 'Because l would start out of range', 'Because it is the same value as i = 0, so it would produce the same triples', 'It does not; it checks every i'],
      answer: 2, why: 'The answer must not repeat a triple. An equal fixed value only re-finds triples already found with the earlier copy.' },
  ],
  readMore: [{ title: '3Sum', url: 'https://leetcode.com/problems/3sum/' }],
});

window.LESSONS.push({
  id: 'container-with-most-water',
  step: 1,
  title: 'Container With Most Water: always move the shorter wall',
  summary: 'Pick two walls that hold the most water. Start wide and move the shorter wall inward: O(n) instead of trying every pair.',
  height: 480,
  groups: [{ id: 'hg', label: 'height', x: 110, y: 150, w: 500, h: 220 }],
  nodes: [
    { id: 'b0', label: '3', tag: '0', kind: 'cell', x: 160, y: 302, w: 60, h: 76 },
    { id: 'b1', label: '7', tag: '1', kind: 'cell', x: 240, y: 258, w: 60, h: 164 },
    { id: 'b2', label: '2', tag: '2', kind: 'cell', x: 320, y: 313, w: 60, h: 54 },
    { id: 'b3', label: '6', tag: '3', kind: 'cell', x: 400, y: 269, w: 60, h: 142 },
    { id: 'b4', label: '4', tag: '4', kind: 'cell', x: 480, y: 291, w: 60, h: 98 },
    { id: 'b5', label: '5', tag: '5', kind: 'cell', x: 560, y: 280, w: 60, h: 120 },
    { id: 'naive', label: 'Brute force', sub: 'try every pair of walls: 15 pairs for 6 walls', kind: 'note', x: 800, y: 130, w: 230, hide: 1 },
    { id: 'l', label: 'l', sub: 'index 0', kind: 'cell', x: 250, y: 430, w: 120, appear: 1 },
    { id: 'r', label: 'r', sub: 'index 5', kind: 'cell', x: 470, y: 430, w: 120, appear: 1 },
    { id: 'area', label: 'area', sub: 'min(3, 5) × 5 = 15', kind: 'note', x: 800, y: 130, w: 230, appear: 1 },
    { id: 'best', label: 'best', sub: '15', kind: 'metric', icon: 'chart', x: 800, y: 360, w: 180, appear: 1 },
  ],
  edges: [
    { id: 'a-b', from: 'area', to: 'best', label: 'max', appear: 1 },
  ],
  steps: [
    { title: 'The question: which two walls hold the most?',
      text: ['You get wall heights <code>[3, 7, 2, 6, 4, 5]</code>. Two walls hold water up to the <b>shorter wall</b>, across the distance between them. Find the biggest area.',
        'Trying every pair is O(n²): 15 pairs here, about 5 billion for 100,000 walls.'],
      focus: ['b0', 'b1', 'b2', 'b3', 'b4', 'b5', 'naive'],
      metrics: [{ label: 'Pairs, n = 6', value: '15' }, { label: 'Pairs, n = 100,000', value: '≈ 5 × 10⁹', tone: 'bad' }] },
    { title: 'Start with the widest container',
      text: ['Put <code>l</code> on the first wall and <code>r</code> on the last. Width 5, height <code>min(3, 5) = 3</code>: area <b>15</b>. Remember it as the best so far.'],
      focus: ['b0', 'b5', 'l', 'r', 'area', 'best', 'a-b'], states: { b0: 'pulse', b5: 'pulse' },
      flows: [{ edge: 'a-b', label: '15', tone: 'info' }], code: ['init', 'loop', 'area'] },
    { title: 'Move the shorter wall, never the taller',
      text: ['Wall 0 (height 3) is the limit. Any container that keeps it is narrower and still capped at 3, so it can never beat 15: <b>drop the shorter wall</b>.',
        '<code>l</code> moves to 1: <code>min(7, 5) × 4 = 20</code>. New best.'],
      focus: ['b0', 'b1', 'b5', 'l', 'r', 'area', 'best', 'a-b'], states: { b0: 'bad', b1: 'pulse', b5: 'pulse', best: 'good' },
      flows: [{ edge: 'a-b', label: '20', tone: 'good' }],
      subs: { l: 'index 0 → 1', area: 'min(7, 5) × 4 = 20', best: '20' }, code: ['move', 'area'] },
    { title: 'Now r is shorter, so r moves',
      text: ['5 &lt; 7, so <code>r</code> steps left: <code>min(7, 4) × 3 = 12</code>, then <code>min(7, 6) × 2 = 12</code>, then <code>min(7, 2) × 1 = 2</code>. None beats 20.',
        'When <code>l</code> and <code>r</code> meet, every pair that <b>could</b> win has been seen.'],
      focus: ['b1', 'b2', 'b3', 'b4', 'b5', 'l', 'r', 'area', 'best'], states: { b0: 'bad', b5: 'bad', b4: 'bad', b3: 'bad', b1: 'good', best: 'good' },
      callout: { node: 'area', text: '12, 12, 2: all below 20', below: true },
      subs: { r: 'index 5 → 2', area: 'min(7, 2) × 1 = 2' }, code: ['loop', 'move'] },
    { title: 'One pass: O(n)',
      text: ['Each step moves one pointer inward, so there are at most n − 1 steps: O(n) time, O(1) memory. The answer is <code>20</code>, walls 1 and 5.',
        'The trick is a <b>safe discard</b>: each move throws away only pairs that provably cannot win.'],
      states: { b1: 'good', b5: 'good', best: 'good' },
      metrics: [{ label: 'Time', value: 'O(n)', tone: 'good' }, { label: 'Space', value: 'O(1)', tone: 'good' }],
      code: ['end'], takeaway: 'Two pointers work when each move can safely rule out a whole group of pairs.' },
  ],
  code: {
    py: `
class Solution:
    def maxArea(self, height: List[int]) -> int:
        l, r = 0, len(height) - 1                          #@init
        best = 0                                           #@init
        while l < r:                                       #@loop
            area = min(height[l], height[r]) * (r - l)     #@area
            best = max(best, area)                         #@area
            if height[l] < height[r]:                      #@move
                l += 1                                     #@move
            else:
                r -= 1                                     #@move
        return best                                        #@end
`,
    ts: `
function maxArea(height: number[]): number {
  let l = 0, r = height.length - 1;                        //@init
  let best = 0;                                            //@init
  while (l < r) {                                          //@loop
    const area = Math.min(height[l], height[r]) * (r - l); //@area
    best = Math.max(best, area);                           //@area
    if (height[l] < height[r]) l++;                        //@move
    else r--;                                              //@move
  }
  return best;                                             //@end
}
`,
    js: `
var maxArea = function (height) {
  let l = 0, r = height.length - 1;                        //@init
  let best = 0;                                            //@init
  while (l < r) {                                          //@loop
    const area = Math.min(height[l], height[r]) * (r - l); //@area
    best = Math.max(best, area);                           //@area
    if (height[l] < height[r]) l++;                        //@move
    else r--;                                              //@move
  }
  return best;                                             //@end
};
`,
    java: `
class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1;                           //@init
        int best = 0;                                               //@init
        while (l < r) {                                             //@loop
            int area = Math.min(height[l], height[r]) * (r - l);    //@area
            best = Math.max(best, area);                            //@area
            if (height[l] < height[r]) l++;                         //@move
            else r--;                                               //@move
        }
        return best;                                                //@end
    }
}
`,
    cpp: `
class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = (int)height.size() - 1;                      //@init
        int best = 0;                                               //@init
        while (l < r) {                                             //@loop
            int area = min(height[l], height[r]) * (r - l);         //@area
            best = max(best, area);                                 //@area
            if (height[l] < height[r]) l++;                         //@move
            else r--;                                               //@move
        }
        return best;                                                //@end
    }
};
`,
    go: `
func maxArea(height []int) int {
    l, r := 0, len(height)-1                                        //@init
    best := 0                                                       //@init
    for l < r {                                                     //@loop
        area := min(height[l], height[r]) * (r - l)                 //@area
        best = max(best, area)                                      //@area
        if height[l] < height[r] {                                  //@move
            l++                                                     //@move
        } else {
            r--                                                     //@move
        }
    }
    return best                                                     //@end
}
`,
  },
  quiz: [
    { q: 'Heights [2, 9, 4, 8]: l on 2, r on 8, area 2 × 3 = 6. Which pointer moves next?',
      options: ['r, because 8 is at the end', 'Both, to save a step', 'l, because 2 is the shorter wall', 'Neither: the first area is always the best'],
      answer: 2, why: 'The shorter wall caps the water. Keeping it while the width shrinks can only lose, so the shorter side is the one to give up.' },
    { q: 'Why is it safe to never test the pair (wall 0, wall 4) in the lesson\'s example?',
      options: ['Wall 0 has height 3, so any pair using it holds at most 3 × width, and 3 × 5 = 15 was already the widest one', 'Wall 4 is shorter than wall 5', 'Pairs with an even index are skipped', 'It is not safe; the algorithm can miss the answer'],
      answer: 0, why: 'Every pair that keeps the shorter wall is narrower and no taller than the one just measured, so discarding them loses nothing.' },
  ],
  readMore: [{ title: 'Container With Most Water', url: 'https://leetcode.com/problems/container-with-most-water/' }],
});
