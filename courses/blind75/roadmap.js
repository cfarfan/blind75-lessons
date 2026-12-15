// The Blind 75 problem list (https://leetcode.com/problem-list/oizxjoit/), grouped by pattern.
// Step titles and intros are original; links point to the problems on LeetCode.
window.ROADMAP = {
 "source": "https://leetcode.com/problem-list/oizxjoit/",
 "steps": [
  {
   "id": "step-0",
   "number": 0,
   "title": "Arrays & Hashing",
   "phase": "Arrays & strings",
   "intro": [
    "Most interview problems start with one question: have I seen this value before? A **hash map** or **hash set** answers it in O(1), which turns many O(n²) double loops into a single pass.",
    "• Reach for a set when you only need \"seen or not\", a map when you need where or how many.",
    "• Counting characters or values in a map is the trick behind anagrams, top-k and grouping.",
    "• Sorting first is the other classic move: O(n log n), but often simpler.",
    "• The Python solutions rely on LeetCode's automatic imports (`List`, `deque`, `heapq`…); add them to run the code elsewhere."
   ],
   "links": [
    {
     "title": "Contains Duplicate",
     "url": "https://leetcode.com/problems/contains-duplicate/",
     "video": false
    },
    {
     "title": "Valid Anagram",
     "url": "https://leetcode.com/problems/valid-anagram/",
     "video": false
    },
    {
     "title": "Two Sum",
     "url": "https://leetcode.com/problems/two-sum/",
     "video": false
    },
    {
     "title": "Group Anagrams",
     "url": "https://leetcode.com/problems/group-anagrams/",
     "video": false
    },
    {
     "title": "Top K Frequent Elements",
     "url": "https://leetcode.com/problems/top-k-frequent-elements/",
     "video": false
    },
    {
     "title": "Encode and Decode Strings (Premium)",
     "url": "https://leetcode.com/problems/encode-and-decode-strings/",
     "video": false
    },
    {
     "title": "Product of Array Except Self",
     "url": "https://leetcode.com/problems/product-of-array-except-self/",
     "video": false
    },
    {
     "title": "Longest Consecutive Sequence",
     "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
     "video": false
    }
   ]
  },
  {
   "id": "step-1",
   "number": 1,
   "title": "Two Pointers & Stack",
   "phase": "Arrays & strings",
   "intro": [
    "Two indexes walking toward each other (or one chasing the other) check pairs without trying every pair. It works when each move can safely rule out a whole group of candidates: the data is **sorted** or **symmetric**, or, as in Container With Most Water, the shorter wall caps every pair it is part of.",
    "A **stack** remembers what is still open, last in first out: the natural shape for brackets and nesting.",
    "• Sorted array + \"find a pair\" → two pointers from both ends.",
    "• Matching open/close pairs → stack."
   ],
   "links": [
    {
     "title": "Valid Palindrome",
     "url": "https://leetcode.com/problems/valid-palindrome/",
     "video": false
    },
    {
     "title": "Valid Parentheses",
     "url": "https://leetcode.com/problems/valid-parentheses/",
     "video": false
    },
    {
     "title": "3Sum",
     "url": "https://leetcode.com/problems/3sum/",
     "video": false
    },
    {
     "title": "Container With Most Water",
     "url": "https://leetcode.com/problems/container-with-most-water/",
     "video": false
    }
   ]
  },
  {
   "id": "step-2",
   "number": 2,
   "title": "Sliding Window",
   "phase": "Arrays & strings",
   "intro": [
    "For \"the best contiguous stretch\" questions, keep a **window** `[left, right]`: grow it on the right, shrink it on the left only when it breaks a rule. Each index enters and leaves once, so the whole scan is O(n).",
    "• Keywords: longest / shortest substring or subarray that satisfies a condition.",
    "• Keep the window's state (counts, last positions) in a map so each move costs O(1)."
   ],
   "links": [
    {
     "title": "Best Time to Buy and Sell Stock",
     "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
     "video": false
    },
    {
     "title": "Longest Substring Without Repeating Characters",
     "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
     "video": false
    },
    {
     "title": "Longest Repeating Character Replacement",
     "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
     "video": false
    },
    {
     "title": "Minimum Window Substring",
     "url": "https://leetcode.com/problems/minimum-window-substring/",
     "video": false
    }
   ]
  },
  {
   "id": "step-3",
   "number": 3,
   "title": "Binary Search",
   "phase": "Arrays & strings",
   "intro": [
    "Binary search halves the search space each step: 1,000,000 items take at most 20 looks. The trick in interviews is deciding **which half is safe to throw away**, even when the array is rotated.",
    "• Sorted (or partly sorted) + O(log n) asked → binary search.",
    "• Write the loop as `while left < right` or `left <= right` and keep one invariant in mind."
   ],
   "links": [
    {
     "title": "Find Minimum in Rotated Sorted Array",
     "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
     "video": false
    },
    {
     "title": "Search in Rotated Sorted Array",
     "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
     "video": false
    }
   ]
  },
  {
   "id": "step-4",
   "number": 4,
   "title": "Linked Lists",
   "phase": "Lists & grids",
   "intro": [
    "A linked list is nodes that each point to the next one. Most problems are pointer surgery: keep a **dummy head**, move `prev`/`curr` carefully, and use a **fast and slow pointer** to find the middle or a cycle.",
    "• Draw the arrows before you change them; save `next` before you overwrite it.",
    "• Fast moves 2, slow moves 1: they meet in a cycle, and slow ends in the middle."
   ],
   "links": [
    {
     "title": "Reverse Linked List",
     "url": "https://leetcode.com/problems/reverse-linked-list/",
     "video": false
    },
    {
     "title": "Merge Two Sorted Lists",
     "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
     "video": false
    },
    {
     "title": "Linked List Cycle",
     "url": "https://leetcode.com/problems/linked-list-cycle/",
     "video": false
    },
    {
     "title": "Remove Nth Node From End of List",
     "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
     "video": false
    },
    {
     "title": "Reorder List",
     "url": "https://leetcode.com/problems/reorder-list/",
     "video": false
    },
    {
     "title": "Merge k Sorted Lists",
     "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
     "video": false
    }
   ]
  },
  {
   "id": "step-5",
   "number": 5,
   "title": "Matrices & Backtracking",
   "phase": "Lists & grids",
   "intro": [
    "A matrix is a grid of rows and columns. Many tricks are about **walking it in a clever order** (layer by layer, transpose then flip) or **reusing it as memory** to save space.",
    "**Backtracking** tries a path, and undoes its last move when the path fails: the core of word search, and later of tries and graphs.",
    "• Mark a cell as visited, recurse to its 4 neighbors, then unmark it."
   ],
   "links": [
    {
     "title": "Set Matrix Zeroes",
     "url": "https://leetcode.com/problems/set-matrix-zeroes/",
     "video": false
    },
    {
     "title": "Spiral Matrix",
     "url": "https://leetcode.com/problems/spiral-matrix/",
     "video": false
    },
    {
     "title": "Rotate Image",
     "url": "https://leetcode.com/problems/rotate-image/",
     "video": false
    },
    {
     "title": "Word Search",
     "url": "https://leetcode.com/problems/word-search/",
     "video": false
    }
   ]
  },
  {
   "id": "step-6",
   "number": 6,
   "title": "Trees",
   "phase": "Trees",
   "intro": [
    "A binary tree is nodes with up to two children. Almost every tree problem is a **recursive DFS**: solve it for the left child, solve it for the right child, combine. Level-by-level questions use a **BFS** with a queue.",
    "• Ask: what does each node need from its children, and what does it return to its parent?",
    "• The base case is usually an empty node."
   ],
   "links": [
    {
     "title": "Invert Binary Tree",
     "url": "https://leetcode.com/problems/invert-binary-tree/",
     "video": false
    },
    {
     "title": "Maximum Depth of Binary Tree",
     "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
     "video": false
    },
    {
     "title": "Same Tree",
     "url": "https://leetcode.com/problems/same-tree/",
     "video": false
    },
    {
     "title": "Subtree of Another Tree",
     "url": "https://leetcode.com/problems/subtree-of-another-tree/",
     "video": false
    },
    {
     "title": "Binary Tree Level Order Traversal",
     "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
     "video": false
    },
    {
     "title": "Construct Binary Tree from Preorder and Inorder Traversal",
     "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
     "video": false
    },
    {
     "title": "Binary Tree Maximum Path Sum",
     "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
     "video": false
    },
    {
     "title": "Serialize and Deserialize Binary Tree",
     "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
     "video": false
    }
   ]
  },
  {
   "id": "step-7",
   "number": 7,
   "title": "BSTs, Tries & Heaps",
   "phase": "Trees",
   "intro": [
    "Some trees carry an order. In a **binary search tree** everything left is smaller and everything right is bigger, so you can skip half the tree. A **trie** shares prefixes between words. A **heap** always keeps the smallest (or biggest) item on top.",
    "• BST: an inorder walk visits values in sorted order.",
    "• Trie: one node per character; a flag marks where a word ends.",
    "• Heap: push and pop in O(log n), peek in O(1)."
   ],
   "links": [
    {
     "title": "Validate Binary Search Tree",
     "url": "https://leetcode.com/problems/validate-binary-search-tree/",
     "video": false
    },
    {
     "title": "Kth Smallest Element in a BST",
     "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
     "video": false
    },
    {
     "title": "Lowest Common Ancestor of a Binary Search Tree",
     "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
     "video": false
    },
    {
     "title": "Implement Trie (Prefix Tree)",
     "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
     "video": false
    },
    {
     "title": "Design Add and Search Words Data Structure",
     "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
     "video": false
    },
    {
     "title": "Word Search II",
     "url": "https://leetcode.com/problems/word-search-ii/",
     "video": false
    },
    {
     "title": "Find Median from Data Stream",
     "url": "https://leetcode.com/problems/find-median-from-data-stream/",
     "video": false
    }
   ]
  },
  {
   "id": "step-8",
   "number": 8,
   "title": "Graphs",
   "phase": "Graphs",
   "intro": [
    "A graph is nodes plus edges, given as a grid, an adjacency list or a list of pairs. Explore it with **DFS** or **BFS** and a visited set; order dependencies with a **topological sort**; group nodes with **union-find**.",
    "• Grid of land and water → DFS from each unvisited cell.",
    "• \"Can all courses be finished?\" → cycle check / topological sort.",
    "• \"How many groups?\" → union-find or DFS count."
   ],
   "links": [
    {
     "title": "Number of Islands",
     "url": "https://leetcode.com/problems/number-of-islands/",
     "video": false
    },
    {
     "title": "Clone Graph",
     "url": "https://leetcode.com/problems/clone-graph/",
     "video": false
    },
    {
     "title": "Pacific Atlantic Water Flow",
     "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
     "video": false
    },
    {
     "title": "Course Schedule",
     "url": "https://leetcode.com/problems/course-schedule/",
     "video": false
    },
    {
     "title": "Number of Connected Components in an Undirected Graph (Premium)",
     "url": "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
     "video": false
    },
    {
     "title": "Graph Valid Tree (Premium)",
     "url": "https://leetcode.com/problems/graph-valid-tree/",
     "video": false
    },
    {
     "title": "Alien Dictionary (Premium)",
     "url": "https://leetcode.com/problems/alien-dictionary/",
     "video": false
    }
   ]
  },
  {
   "id": "step-9",
   "number": 9,
   "title": "Intervals",
   "phase": "Tricks",
   "intro": [
    "Interval problems (meetings, bookings, ranges) almost always start the same way: **sort by start time**. Then one pass compares each interval with the last one you kept.",
    "• Two intervals [a, b] and [c, d] overlap when c ≤ b (after sorting by start).",
    "• Counting rooms at the same time → sort starts and ends separately, or use a min-heap of end times."
   ],
   "links": [
    {
     "title": "Merge Intervals",
     "url": "https://leetcode.com/problems/merge-intervals/",
     "video": false
    },
    {
     "title": "Insert Interval",
     "url": "https://leetcode.com/problems/insert-interval/",
     "video": false
    },
    {
     "title": "Non-overlapping Intervals",
     "url": "https://leetcode.com/problems/non-overlapping-intervals/",
     "video": false
    },
    {
     "title": "Meeting Rooms (Premium)",
     "url": "https://leetcode.com/problems/meeting-rooms/",
     "video": false
    },
    {
     "title": "Meeting Rooms II (Premium)",
     "url": "https://leetcode.com/problems/meeting-rooms-ii/",
     "video": false
    }
   ]
  },
  {
   "id": "step-10",
   "number": 10,
   "title": "Bit Manipulation",
   "phase": "Tricks",
   "intro": [
    "Numbers are bits underneath. A few operators do a lot: `&` (both), `|` (either), `^` (different), `<<` and `>>` (shift). **XOR** cancels equal values, and `n & (n - 1)` drops the lowest 1 bit.",
    "• x ^ x = 0 and x ^ 0 = x: the trick behind \"find the missing one\".",
    "• Python integers never overflow; mask with `0xFFFFFFFF` when the problem assumes 32 bits."
   ],
   "links": [
    {
     "title": "Number of 1 Bits",
     "url": "https://leetcode.com/problems/number-of-1-bits/",
     "video": false
    },
    {
     "title": "Counting Bits",
     "url": "https://leetcode.com/problems/counting-bits/",
     "video": false
    },
    {
     "title": "Missing Number",
     "url": "https://leetcode.com/problems/missing-number/",
     "video": false
    },
    {
     "title": "Reverse Bits",
     "url": "https://leetcode.com/problems/reverse-bits/",
     "video": false
    },
    {
     "title": "Sum of Two Integers",
     "url": "https://leetcode.com/problems/sum-of-two-integers/",
     "video": false
    }
   ]
  },
  {
   "id": "step-11",
   "number": 11,
   "title": "Dynamic Programming I",
   "phase": "Dynamic programming",
   "intro": [
    "**Dynamic programming** solves a problem by reusing answers to smaller versions of it. In 1-D problems, the answer at position `i` depends on one or two earlier answers, so you fill a table left to right, or keep just two variables.",
    "• Write the recurrence first: dp[i] = best of (a few earlier dp values + this item).",
    "• Greedy is the special case where one local choice is always safe (Kadane, Jump Game)."
   ],
   "links": [
    {
     "title": "Climbing Stairs",
     "url": "https://leetcode.com/problems/climbing-stairs/",
     "video": false
    },
    {
     "title": "House Robber",
     "url": "https://leetcode.com/problems/house-robber/",
     "video": false
    },
    {
     "title": "House Robber II",
     "url": "https://leetcode.com/problems/house-robber-ii/",
     "video": false
    },
    {
     "title": "Maximum Subarray",
     "url": "https://leetcode.com/problems/maximum-subarray/",
     "video": false
    },
    {
     "title": "Maximum Product Subarray",
     "url": "https://leetcode.com/problems/maximum-product-subarray/",
     "video": false
    },
    {
     "title": "Jump Game",
     "url": "https://leetcode.com/problems/jump-game/",
     "video": false
    },
    {
     "title": "Decode Ways",
     "url": "https://leetcode.com/problems/decode-ways/",
     "video": false
    }
   ]
  },
  {
   "id": "step-12",
   "number": 12,
   "title": "Dynamic Programming II",
   "phase": "Dynamic programming",
   "intro": [
    "Harder DP: the subproblem has a **choice** (which coin, which word, which earlier element) or **two indexes** (a grid, two strings). Name the state precisely, then each cell is a small max/min/sum over the choices.",
    "• Counting ways vs finding the best: sum vs min/max in the same table.",
    "• Two strings → a 2-D table dp[i][j] over prefixes.",
    "• Palindromes → expand from each center instead of a table."
   ],
   "links": [
    {
     "title": "Coin Change",
     "url": "https://leetcode.com/problems/coin-change/",
     "video": false
    },
    {
     "title": "Combination Sum IV",
     "url": "https://leetcode.com/problems/combination-sum-iv/",
     "video": false
    },
    {
     "title": "Word Break",
     "url": "https://leetcode.com/problems/word-break/",
     "video": false
    },
    {
     "title": "Longest Increasing Subsequence",
     "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
     "video": false
    },
    {
     "title": "Unique Paths",
     "url": "https://leetcode.com/problems/unique-paths/",
     "video": false
    },
    {
     "title": "Longest Common Subsequence",
     "url": "https://leetcode.com/problems/longest-common-subsequence/",
     "video": false
    },
    {
     "title": "Longest Palindromic Substring",
     "url": "https://leetcode.com/problems/longest-palindromic-substring/",
     "video": false
    },
    {
     "title": "Palindromic Substrings",
     "url": "https://leetcode.com/problems/palindromic-substrings/",
     "video": false
    }
   ]
  }
 ]
};
