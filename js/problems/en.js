// English text for every problem. The Vietnamese text lives in easy/medium/hard/ml.js.
// Fields: desc, hints, explanation, and optional examples[i] ({input, output, explain}), constraints, complexity.
window.PROBLEMS_EN = {
  // ---------------- EASY ----------------
  "two-sum": {
    desc: `<p>Given an integer array <code>nums</code> and an integer <code>target</code>, return the <b>indices</b> of the two numbers that add up to <code>target</code>.</p>
<p>There is exactly one solution and you may not use the same element twice. Return the indices in increasing order.</p>`,
    examples: [{ explain: "nums[0] + nums[1] = 2 + 7 = 9" }],
    hints: ["Brute force is O(n²): try every pair. Can you do better?", "For each x you need to know quickly whether target - x has already appeared.", "Use a hash map from value → index while iterating."],
    explanation: `<p>Iterate once and store every value seen so far in a hash map. For element <code>x</code>, if <code>target - x</code> is already in the map, you have found the pair.</p>
<p><b>Interview tip:</b> always state the O(n²) brute force first, then optimize by "trading memory for time".</p>`,
  },
  "valid-parentheses": {
    desc: `<p>Given a string <code>s</code> containing only the characters <code>()[]{}</code>, determine whether it is valid: every opening bracket must be closed by the same type of bracket, in the correct order.</p>`,
    hints: ["The most recent opening bracket must be closed first — which data structure is LIFO?", "Use a stack; when you see a closing bracket, compare it with the top of the stack."],
    explanation: `<p>The stack stores opening brackets. On a closing bracket, the top of the stack must be the matching opening bracket. At the end the stack must be empty.</p>`,
  },
  "merge-two-sorted-lists": {
    desc: `<p>You are given the heads of two linked lists <code>l1</code> and <code>l2</code>, each sorted in ascending order. Merge them into one sorted list and return its head.</p>
<p>The class <code>ListNode(val, next)</code> is predefined.</p>`,
    constraints: ["0 ≤ number of nodes ≤ 50"],
    hints: ["Use a dummy node to simplify linking.", "Compare the two heads and attach the smaller node to the result."],
    explanation: `<p>The <b>dummy node</b> trick avoids special-casing the head of the list. When one list runs out, attach the rest of the other list.</p>`,
  },
  "best-time-to-buy-and-sell-stock": {
    desc: `<p>Given an array <code>prices</code> where <code>prices[i]</code> is the price on day i, choose one day to buy and a <b>later</b> day to sell to maximize profit. Return 0 if no profit is possible.</p>`,
    examples: [{ explain: "Buy on the day the price is 1, sell when it is 6." }],
    hints: ["If you sell on day i, on which day should you have bought?", "Keep track of the minimum price seen so far."],
    explanation: `<p>One pass, keeping the <code>min</code> price seen so far; the profit if selling today = today's price − min.</p>`,
  },
  "valid-palindrome": {
    desc: `<p>A string is a palindrome if, after converting to lowercase and removing all non-alphanumeric characters, it reads the same forward and backward. Check <code>s</code>.</p>`,
    hints: ["Two pointers moving inward from both ends.", "Skip non-alphanumeric characters with str.isalnum()."],
    explanation: `<p>Two pointers give O(1) extra memory. A shorter approach filters the string and compares it with its reverse, but uses O(n) memory.</p>`,
  },
  "invert-binary-tree": {
    desc: `<p>Invert a binary tree (swap the left and right child of every node) and return its root.</p>
<p>Trees are given in level order, e.g. <code>[4,2,7,1,3,6,9]</code>. The class <code>TreeNode(val, left, right)</code> is predefined.</p>`,
    constraints: ["0 ≤ number of nodes ≤ 100"],
    hints: ["Recursion: invert the left subtree, invert the right subtree, then swap them."],
    explanation: `<p>Recursive DFS. You can also use BFS with a queue to avoid stack overflow on very deep trees.</p>`,
  },
  "valid-anagram": {
    desc: `<p>Given two strings <code>s</code> and <code>t</code>, return True if <code>t</code> is a rearrangement of the letters of <code>s</code>.</p>`,
    hints: ["Count the frequency of each character.", "collections.Counter or a 26-element array."],
    explanation: `<p>Counting frequencies is O(n). Sorting both strings and comparing is O(n log n).</p><p><b>Follow-up:</b> for Unicode input, use a hash map instead of a 26-element array.</p>`,
  },
  "binary-search": {
    desc: `<p>Given a sorted array <code>nums</code> (no duplicates) and a <code>target</code>, return the index of target, or -1 if it is not present. Must run in O(log n).</p>`,
    hints: ["Keep a range [lo, hi] and compare with the middle element to discard half."],
    explanation: `<p>Note the <code>lo &lt;= hi</code> condition and the <code>mid ± 1</code> updates to avoid infinite loops. This is the most important template to memorize.</p>`,
  },
  "linked-list-cycle": {
    desc: `<p>Given the head of a linked list, determine whether it contains a cycle. Try to use O(1) memory.</p>`,
    examples: [{ input: "head = [3,2,0,-4], tail connects to index 1" }],
    constraints: ["0 ≤ number of nodes ≤ 10^4"],
    hints: ["Easy approach: store visited nodes in a set.", "O(1): a slow pointer moves 1 step, a fast pointer moves 2 steps (Floyd)."],
    explanation: `<p>Floyd's algorithm (tortoise and hare): if there is a cycle, the fast pointer eventually catches up with the slow one.</p>`,
  },
  "maximum-depth-of-binary-tree": {
    desc: `<p>Return the maximum depth of a binary tree (the number of nodes on the longest path from the root down to a leaf).</p>`,
    constraints: ["0 ≤ number of nodes ≤ 10^4"],
    hints: ["depth(node) = 1 + max(depth(left), depth(right))."],
    explanation: `<p>Recursive DFS. The BFS alternative counts the number of levels.</p>`,
  },
  "reverse-linked-list": {
    desc: `<p>Reverse a linked list and return the new head.</p>`,
    constraints: ["0 ≤ number of nodes ≤ 5000"],
    hints: ["Keep three pointers: prev, cur, next.", "Be ready to write both the iterative and recursive versions — interviewers often ask for both."],
    explanation: `<p>At each step: save next, point <code>cur.next</code> to <code>prev</code>, and advance both pointers.</p>`,
  },
  "contains-duplicate": {
    desc: `<p>Return True if any value appears at least twice in <code>nums</code>.</p>`,
    hints: ["Use a set."],
    explanation: `<p>A set gives O(1) membership checks. One-liner: <code>len(set(nums)) != len(nums)</code>.</p>`,
  },
  "climbing-stairs": {
    desc: `<p>A staircase has <code>n</code> steps. Each time you can climb 1 or 2 steps. In how many distinct ways can you reach the top?</p>`,
    hints: ["To reach step n, the last move comes from step n-1 or n-2.", "ways(n) = ways(n-1) + ways(n-2) — like Fibonacci."],
    explanation: `<p>An introductory DP problem: define the <b>state</b> (ways to reach step i), the <b>transition</b>, and the <b>base case</b>. Only the previous 2 values are needed, so memory is O(1).</p>`,
  },
  "majority-element": {
    desc: `<p>Find the element that appears more than ⌊n/2⌋ times (it always exists). Try O(1) memory.</p>`,
    hints: ["A counting hash map uses O(n) memory.", "Boyer–Moore voting algorithm."],
    explanation: `<p><b>Boyer–Moore voting:</b> each element different from the candidate "cancels" one vote. The majority element cannot be cancelled out completely.</p>`,
  },
  "move-zeroes": {
    desc: `<p>Move all zeros to the end of the array while keeping the relative order of the other elements. Modify the array <b>in place</b> and return nothing.</p>`,
    hints: ["A write pointer <code>w</code>: whenever you see a non-zero number, put it at position w."],
    explanation: `<p>Two pointers: <code>i</code> reads, <code>w</code> writes. Swapping lets the zeros drift to the end.</p>`,
  },
  "missing-number": {
    desc: `<p>The array <code>nums</code> contains n distinct numbers in the range [0, n]. Find the single missing number.</p>`,
    hints: ["Sum of 0..n = n(n+1)/2.", "Or XOR all indices and values."],
    explanation: `<p>Use the sum formula. XOR variant: <code>x ^ x = 0</code>; XOR every index 0..n with every element and the missing number remains.</p>`,
  },
  "diameter-of-binary-tree": {
    desc: `<p>The diameter is the number of <b>edges</b> on the longest path between any two nodes (it may not pass through the root).</p>`,
    examples: [{ explain: "The path 4→2→1→3 or 5→2→1→3." }],
    constraints: ["1 ≤ number of nodes ≤ 10^4"],
    hints: ["For each node, the longest path through it = height(left) + height(right).", "Have DFS return the height while updating a global answer."],
    explanation: `<p>The "DFS returns one value, updates another answer" pattern appears in many tree problems (path sum, max path…).</p>`,
  },
  "longest-common-prefix": {
    desc: `<p>Find the longest common prefix of a list of strings. Return <code>""</code> if there is none.</p>`,
    hints: ["Compare character by character, column by column.", "Trick: you only need to compare the lexicographically smallest and largest strings."],
    explanation: `<p>The common prefix of the smallest and largest strings (in lexicographic order) is the common prefix of the whole set.</p>`,
  },
  "squares-of-a-sorted-array": {
    desc: `<p>Given an array sorted in ascending order (possibly with negatives), return the squares of each number, also sorted ascending. Must be O(n).</p>`,
    hints: ["The largest square is at one of the two ends.", "Two pointers, fill the result from the back."],
    explanation: `<p>Two pointers at both ends; at each step put the larger absolute value's square at the end of the result.</p>`,
  },
  "single-number": {
    desc: `<p>Every element appears exactly twice except for one that appears once. Find it in O(n) time and O(1) memory.</p>`,
    hints: ["a ^ a = 0 and a ^ 0 = a."],
    explanation: `<p>XOR is commutative and associative; pairs cancel themselves out.</p>`,
  },

  // ---------------- MEDIUM ----------------
  "longest-substring-without-repeating-characters": {
    desc: `<p>Given a string <code>s</code>, find the length of the longest contiguous substring without repeating characters.</p>`,
    hints: ["A sliding window [l, r] that never contains a repeated character.", "Store the last position of each character to jump l quickly."],
    explanation: `<p><b>Sliding window:</b> extend r; when the character is already inside the window, move l to just after its previous occurrence.</p>`,
  },
  "3sum": {
    desc: `<p>Find all <b>unique</b> triplets <code>[a, b, c]</code> in <code>nums</code> such that a + b + c = 0. The order of triplets and of numbers inside a triplet does not matter.</p>`,
    hints: ["Sort the array first.", "Fix a = nums[i] and use two pointers to find b + c = -a.", "Skip duplicate values to avoid repeated triplets."],
    explanation: `<p>Sorting is O(n log n) + a two-pointer scan O(n) for each i → O(n²). Handling duplicates is what interviewers look at closely.</p>`,
    complexity: { time: "O(n²)", space: "O(1) (excluding output)" },
  },
  "group-anagrams": {
    desc: `<p>Group strings that are anagrams of each other. The order of groups and of strings inside a group does not matter.</p>`,
    hints: ["Anagrams share the same 'signature' — e.g. the sorted string.", "Use a dict: signature → list."],
    explanation: `<p>Key = a tuple of 26 letter counts (O(k)) or <code>''.join(sorted(s))</code> (O(k log k)).</p>`,
  },
  "top-k-frequent-elements": {
    desc: `<p>Return the <code>k</code> most frequent elements (in any order). The answer is unique. Aim for better than O(n log n).</p>`,
    hints: ["Count frequencies with Counter.", "A heap of size k: O(n log k).", "Bucket sort by frequency: O(n)."],
    explanation: `<p>Bucket sort: the bucket index is the frequency (≤ n). Walk from high frequency to low. The heap approach (<code>heapq.nlargest</code>) is also accepted and often discussed because it relates to real "top-k" systems (e.g. trending).</p>`,
  },
  "product-of-array-except-self": {
    desc: `<p>Return an array <code>ans</code> where <code>ans[i]</code> is the product of all elements except <code>nums[i]</code>. <b>Do not use division</b>; run in O(n).</p>`,
    hints: ["ans[i] = (product to the left of i) × (product to the right of i).", "Compute prefix products, then multiply by suffix products while iterating backwards."],
    explanation: `<p>Prefix/suffix products. Using the output array itself to store the prefix keeps extra memory at O(1).</p>`,
    complexity: { time: "O(n)", space: "O(1) extra" },
  },
  "container-with-most-water": {
    desc: `<p>Given <code>height[i]</code>, the height of line i, choose two lines that together with the x-axis form a container holding the most water. Return that amount.</p>`,
    hints: ["Start with the two outermost lines (widest container).", "Move the shorter line inward — why?"],
    explanation: `<p>The area is limited by the shorter line. Moving the taller line inward can never increase the area, so only the shorter one should move.</p>`,
  },
  "search-in-rotated-sorted-array": {
    desc: `<p>A sorted array (no duplicates) has been rotated at some pivot, e.g. <code>[4,5,6,7,0,1,2]</code>. Find the index of <code>target</code> in O(log n), or return -1.</p>`,
    hints: ["At mid, at least one half [lo, mid] or [mid, hi] is sorted.", "Check whether target lies inside that sorted half."],
    explanation: `<p>A binary search variant: determine which half is sorted, then decide which half to discard.</p>`,
  },
  "number-of-islands": {
    desc: `<p>Given a grid of '1' (land) and '0' (water), count the islands — groups of land connected horizontally or vertically.</p>`,
    hints: ["When you find an unvisited '1', increment the count and flood fill (DFS/BFS) the whole island."],
    explanation: `<p>Flood fill with BFS (avoids recursion limits on large grids). Mark cells when <b>pushing</b> them, not when popping, so nothing is added twice.</p>`,
    complexity: { time: "O(m·n)", space: "O(min(m,n)) for BFS" },
  },
  "course-schedule": {
    desc: `<p>There are <code>numCourses</code> courses (0..n-1). <code>prerequisites[i] = [a, b]</code> means you must take b before a. Can you finish all courses?</p>`,
    hints: ["The question is: does the directed graph have a cycle?", "Kahn's algorithm: repeatedly take nodes with in-degree 0."],
    explanation: `<p><b>Topological sort (Kahn).</b> If fewer than n nodes are removed, a cycle remains. Alternative: 3-color DFS (white/gray/black). Real-world link: task ordering in a pipeline/DAG (Airflow).</p>`,
  },
  "lru-cache": {
    desc: `<p>Design a class <code>LRUCache(capacity)</code> with:</p>
<ul><li><code>get(key)</code>: return the value or -1.</li>
<li><code>put(key, value)</code>: insert/update; if capacity is exceeded, evict the <b>least recently used</b> key.</li></ul>
<p>Both operations must be O(1).</p>`,
    hints: ["A hash map for O(1) lookup + a doubly linked list for usage order.", "In Python, collections.OrderedDict has move_to_end and popitem(last=False)."],
    explanation: `<p>Hash map (key → node) + doubly linked list (front = most recent, back = oldest). Interviewers usually want you to implement the linked list yourself rather than use OrderedDict. AI link: caching embeddings/LLM responses.</p>`,
    complexity: { time: "O(1) per operation", space: "O(capacity)" },
  },
  "kth-largest-element-in-an-array": {
    desc: `<p>Find the k-th largest element in the array (in sorted order, not the k-th distinct). Can you solve it without sorting?</p>`,
    hints: ["A min-heap of size k: its top is the answer.", "Quickselect is O(n) on average."],
    explanation: `<p>A min-heap holding the k largest elements → O(n log k). Quickselect is O(n) on average but O(n²) in the worst case; mention both and the trade-off.</p>`,
  },
  "merge-intervals": {
    desc: `<p>Merge all overlapping intervals and return a list of non-overlapping intervals (sorted by start).</p>`,
    hints: ["Sort by start point.", "Compare the current interval with the last one in the result."],
    explanation: `<p>After sorting, you only need to compare with the most recently added interval. Note that <code>[1,4],[4,5]</code> count as overlapping.</p>`,
  },
  "coin-change": {
    desc: `<p>Given coin denominations <code>coins</code> (unlimited supply) and an <code>amount</code>, return the fewest coins needed to make exactly that amount, or -1 if impossible.</p>`,
    examples: [{ explain: "5 + 5 + 1" }],
    hints: ["Greedy (take the largest coin) fails for some coin sets — try [1,3,4], amount=6.", "dp[x] = 1 + min(dp[x - c]) over all coins c."],
    explanation: `<p>Bottom-up DP, an "unbounded knapsack". Be ready to explain why greedy fails — a common follow-up.</p>`,
  },
  "longest-increasing-subsequence": {
    desc: `<p>Find the length of the longest <b>strictly</b> increasing subsequence (not necessarily contiguous). Can you do O(n log n)?</p>`,
    hints: ["O(n²) DP: dp[i] = length of the LIS ending at i.", "O(n log n): tails[k] = the smallest tail of an increasing subsequence of length k+1; use bisect."],
    explanation: `<p>Patience sorting: <code>tails</code> is always increasing, so positions can be found with binary search. Note that <code>tails</code> is not the actual LIS — only its length is correct.</p>`,
  },
  "binary-tree-level-order-traversal": {
    desc: `<p>Return the node values level by level, from left to right.</p>`,
    constraints: ["0 ≤ number of nodes ≤ 2000"],
    hints: ["BFS with a queue; process a whole level by taking len(queue) before the inner loop."],
    explanation: `<p>The level-order BFS template — reused for right side view, zigzag, average of levels, min depth…</p>`,
  },
  "validate-binary-search-tree": {
    desc: `<p>Check whether the tree is a valid BST: every node in the left subtree &lt; node &lt; every node in the right subtree (strictly).</p>`,
    examples: [{ explain: "4 is in 5's right subtree but is smaller than 5." }],
    constraints: ["1 ≤ number of nodes ≤ 10^4"],
    hints: ["Comparing a node only with its direct children is WRONG.", "Pass the valid range (lo, hi) down the recursion, or check that the in-order traversal is strictly increasing."],
    explanation: `<p>The most common bug is comparing only with direct children. Pass min/max bounds down to each node.</p>`,
  },
  "lowest-common-ancestor-of-a-binary-tree": {
    desc: `<p>Given a binary tree and two nodes <code>p</code> and <code>q</code> (guaranteed to exist), return the lowest common ancestor <b>node</b> (a node can be an ancestor of itself).</p>`,
    constraints: ["2 ≤ number of nodes ≤ 10^5", "All node values are unique"],
    hints: ["DFS returns p or q if found in the subtree.", "If both the left and right subtrees return non-None → the current node is the LCA."],
    explanation: `<p>A single DFS. For a BST there is an O(h) approach based on value comparisons — a common follow-up.</p>`,
  },
  "subsets": {
    desc: `<p>Given an array of distinct numbers, return all subsets (the power set), in any order.</p>`,
    hints: ["Each element is either taken or not → 2^n subsets.", "Backtracking with a start index."],
    explanation: `<p>Backtracking template: <b>choose → recurse → un-choose</b>. Remember to append a copy <code>path[:]</code>.</p>`,
  },
  "permutations": {
    desc: `<p>Return all permutations of an array of distinct numbers.</p>`,
    hints: ["Mark used elements with a used array, or swap in place."],
    explanation: `<p>In-place swapping: position i takes each of the remaining elements in turn.</p>`,
  },
  "combination-sum": {
    desc: `<p>Given distinct positive <code>candidates</code> and a <code>target</code>, return all combinations (each number may be reused) that sum to target. No duplicate combinations.</p>`,
    hints: ["Backtrack with a start index i (never go backwards, to avoid duplicates).", "Reuse is allowed → recurse with i, not i+1."],
    explanation: `<p>Sort to prune early (<code>break</code> when c &gt; remain).</p>`,
    complexity: { time: "Exponential in target", space: "O(target)" },
  },
  "word-search": {
    desc: `<p>Given a character grid <code>board</code> and a <code>word</code>, check whether the word can be formed from adjacent cells (4 directions), using each cell at most once.</p>`,
    hints: ["DFS from every cell matching the first character.", "Temporarily mark the current cell (e.g. set it to '#') and restore it when backtracking."],
    explanation: `<p>Backtracking on a grid. Optimizations: count characters first to fail fast; reverse the word if its last character is rarer.</p>`,
  },
  "daily-temperatures": {
    desc: `<p>For each day i, how many days must you wait for a <b>warmer</b> temperature? Use 0 if there is none.</p>`,
    hints: ["A stack holds the indices of days still waiting for a warmer day (temperatures decreasing).", "When a warmer day arrives than the top of the stack → pop and record the answer."],
    explanation: `<p><b>Monotonic stack</b> — the "next greater element" pattern. Each index is pushed/popped exactly once → O(n).</p>`,
  },
  "subarray-sum-equals-k": {
    desc: `<p>Count the number of <b>contiguous</b> subarrays whose sum equals <code>k</code>. The array may contain negative numbers.</p>`,
    hints: ["sum(i..j) = prefix[j] - prefix[i-1].", "Count earlier prefixes equal to current_prefix - k with a hash map.", "Because of negatives, a sliding window does NOT work."],
    explanation: `<p>Prefix sum + hash map. Initialize <code>count[0] = 1</code> to count subarrays starting at index 0.</p>`,
  },
  "rotting-oranges": {
    desc: `<p>Grid: 0 = empty, 1 = fresh orange, 2 = rotten orange. Every minute, fresh oranges adjacent (4 directions) to a rotten one become rotten. Return the minimum minutes until no fresh orange remains, or -1 if impossible.</p>`,
    hints: ["Multi-source BFS: push all rotten oranges into the queue at once.", "Each BFS level = 1 minute."],
    explanation: `<p><b>Multi-source BFS</b>: shortest distance from a set of sources. Similar: walls and gates, 01 matrix.</p>`,
  },
  "implement-trie": {
    desc: `<p>Implement a <code>Trie</code> class with <code>insert(word)</code>, <code>search(word)</code> (full-word match) and <code>startsWith(prefix)</code>.</p>`,
    hints: ["Each node: a children dict + an is_end flag."],
    explanation: `<p>Applications: autocomplete, spell checking, tokenizers (find the longest matching token). Each operation is O(L).</p>`,
    complexity: { time: "O(L) per operation", space: "O(total characters)" },
  },
  "maximum-subarray": {
    desc: `<p>Find the contiguous subarray (at least 1 element) with the largest sum and return the sum.</p>`,
    hints: ["At each position: extend the previous subarray or start fresh?", "Kadane's algorithm."],
    explanation: `<p><b>Kadane:</b> <code>cur</code> = the best sum of a subarray ending at i. Watch out for all-negative arrays.</p>`,
  },
  "house-robber": {
    desc: `<p>Each house holds <code>nums[i]</code> money. You cannot rob two adjacent houses. What is the maximum you can rob?</p>`,
    hints: ["dp[i] = max(dp[i-1], dp[i-2] + nums[i])."],
    explanation: `<p>For each house: rob it (plus the best up to i-2) or skip it (keep the best up to i-1). Follow-up: houses in a circle (House Robber II).</p>`,
  },
  "decode-string": {
    desc: `<p>Decode a string using the rule <code>k[string]</code> = string repeated k times. Patterns may be nested.</p>`,
    hints: ["On '[': push (current string, k) onto a stack.", "On ']': pop and combine: prev + cur * k.", "k may have several digits."],
    explanation: `<p>The stack saves the context when entering a new pair of brackets — a general pattern for "nested expressions" (calculators, simple JSON parsing…).</p>`,
    complexity: { time: "O(output length)", space: "O(n)" },
  },
  "koko-eating-bananas": {
    desc: `<p>There are piles of bananas <code>piles</code>. Each hour Koko picks one pile and eats up to <code>k</code> bananas from it (if the pile has fewer, she eats them all and rests for the rest of the hour). Find the smallest k that lets her finish within <code>h</code> hours.</p>`,
    hints: ["If speed k is enough, every speed > k is enough too → monotonic.", "Binary search k in [1, max(piles)]."],
    explanation: `<p><b>Binary search on the answer</b>: works whenever feasibility is monotonic. Same pattern: ship within D days, split array largest sum…</p>`,
  },
  "network-delay-time": {
    desc: `<p>There are n nodes (1..n); <code>times[i] = [u, v, w]</code> is a directed edge from u to v taking time w. A signal is sent from node <code>k</code>. How long until all nodes receive it? Return -1 if impossible.</p>`,
    hints: ["Single-source shortest paths with non-negative weights → Dijkstra.", "Answer = the maximum shortest distance."],
    explanation: `<p>Dijkstra with a min-heap (lazy deletion). Negative weights → Bellman-Ford. Unweighted → BFS.</p>`,
  },
  "number-of-provinces": {
    desc: `<p>Matrix <code>isConnected[i][j] = 1</code> if cities i and j are directly connected. A "province" is a group of connected cities. Count the provinces.</p>`,
    hints: ["Count connected components.", "Union-Find: start with n groups; each successful union decreases the count by 1."],
    explanation: `<p><b>Union-Find (Disjoint Set Union)</b> with path compression (+ union by rank) is nearly O(1) per operation. Used for: cycle detection in undirected graphs, Kruskal's MST, grouping.</p>`,
  },
  "longest-palindromic-substring": {
    desc: `<p>Return the longest palindromic substring of <code>s</code>. If several have the same length, return the <b>first</b> one.</p>`,
    hints: ["Expand around center: there are 2n-1 centers (a character or a gap between two characters)."],
    explanation: `<p>Expand around center is O(n²) with O(1) memory. DP is O(n²) time and memory. Manacher is O(n) — just know its name.</p>`,
  },
  "unique-paths": {
    desc: `<p>A robot at the top-left of an m×n grid can only move right or down. How many paths lead to the bottom-right corner?</p>`,
    hints: ["dp[i][j] = dp[i-1][j] + dp[i][j-1].", "One row is enough → O(n) memory. Or use the combination C(m+n-2, m-1)."],
    explanation: `<p>2D DP optimized to 1D. Variants: obstacles, costs (minimum path sum).</p>`,
  },
  "word-break": {
    desc: `<p>Check whether string <code>s</code> can be segmented into a sequence of words from <code>wordDict</code> (words may be reused).</p>`,
    hints: ["dp[i] = True if s[:i] can be segmented.", "dp[i] = OR(dp[j] and s[j:i] in dict)."],
    explanation: `<p>Limiting j by the longest word length makes it faster. AI link: tokenization / word segmentation (Vietnamese, Chinese).</p>`,
  },
  "meeting-rooms-ii": {
    desc: `<p>Given meetings <code>[start, end)</code>, what is the minimum number of rooms required to hold them all?</p>`,
    hints: ["Sort by start time; a min-heap stores the end times of rooms in use.", "Or: split starts/ends and do a sweep line."],
    explanation: `<p>The heap holds end times; if the room that frees up earliest is already free, reuse it. A resource-scheduling problem — similar to allocating GPUs to jobs.</p>`,
  },

  // ---------------- HARD ----------------
  "trapping-rain-water": {
    desc: `<p>Given an elevation map <code>height</code> (each bar has width 1), compute how much water is trapped after raining.</p>`,
    hints: ["Water at i = min(maxLeft[i], maxRight[i]) - height[i].", "Two pointers: whichever side has the smaller max already determines its water level."],
    explanation: `<p>Suggested progression: O(n²) brute force → prefix-max/suffix-max arrays with O(n) memory → two pointers with O(1) memory. A monotonic stack also works.</p>`,
  },
  "median-of-two-sorted-arrays": {
    desc: `<p>Given two sorted arrays <code>nums1</code> and <code>nums2</code>, find the median of the merged array in O(log(min(m, n))).</p>`,
    hints: ["Binary search the cut position i in the shorter array; j = (m+n+1)/2 - i in the other.", "The cut is correct when maxLeft1 ≤ minRight2 and maxLeft2 ≤ minRight1."],
    explanation: `<p>The "partition" idea: split both arrays into equal left and right halves such that every left element ≤ every right element. Use ±∞ to handle boundaries.</p>`,
  },
  "merge-k-sorted-lists": {
    desc: `<p>Given an array <code>lists</code> of k sorted linked lists, merge them into one sorted list.</p>`,
    constraints: ["0 ≤ k ≤ 10^4", "total number of nodes ≤ 10^4"],
    hints: ["A min-heap holding the head of each list.", "Python's heapq cannot compare ListNode objects → push tuples (val, index, node)."],
    explanation: `<p>Heap: O(N log k). Alternative: divide and conquer, merging pairs, also O(N log k). This is also the "merge" step of external sorting / merging results from many search shards.</p>`,
  },
  "sliding-window-maximum": {
    desc: `<p>A window of size <code>k</code> slides from left to right. Return the maximum value of each window.</p>`,
    hints: ["A deque of indices with decreasing values.", "Drop the front when it leaves the window; drop from the back while smaller than the new element."],
    explanation: `<p><b>Monotonic deque</b>: each element enters/leaves once → O(n). A heap gives O(n log n).</p>`,
  },
  "minimum-window-substring": {
    desc: `<p>Find the shortest substring of <code>s</code> containing every character of <code>t</code> (including multiplicities). Return <code>""</code> if none exists. The answer is unique.</p>`,
    hints: ["Expand r until the window has everything, then shrink l as far as possible.", "Track the number of 'missing' characters so the validity check is O(1)."],
    explanation: `<p>The sliding window template for "smallest window satisfying a condition": expand right until valid, then shrink left while still valid.</p>`,
  },
  "largest-rectangle-in-histogram": {
    desc: `<p>Given bar heights (width 1), find the area of the largest rectangle inside the histogram.</p>`,
    hints: ["For each bar, the rectangle with its height extends to the nearest shorter bar on each side.", "Increasing monotonic stack; when a bar is popped you know both its left and right boundaries."],
    explanation: `<p>Append a 0-height bar at the end to flush the whole stack. This is the building block for Maximal Rectangle (0/1 matrix).</p>`,
  },
  "word-ladder": {
    desc: `<p>Transform <code>beginWord</code> into <code>endWord</code>, changing exactly one letter at a time, with every intermediate word in <code>wordList</code>. Return the number of words in the shortest transformation sequence (including both ends), or 0.</p>`,
    examples: [{ explain: "hit → hot → dot → dog → cog" }],
    hints: ["Shortest path on an unweighted graph → BFS.", "Generate neighbors by trying 26 letters at each position, or with patterns like 'h*t'."],
    explanation: `<p>BFS for the shortest path. Optimization: bidirectional BFS greatly reduces the number of states.</p>`,
  },
  "edit-distance": {
    desc: `<p>The minimum number of operations (insert, delete, replace a character) to turn <code>word1</code> into <code>word2</code>.</p>`,
    hints: ["dp[i][j] = distance between word1[:i] and word2[:j].", "Equal characters: dp[i-1][j-1]; otherwise: 1 + min(delete, insert, replace)."],
    explanation: `<p>The classic two-string DP. AI/NLP applications: WER (word error rate) for speech recognition, fuzzy matching, spelling correction.</p>`,
  },
  "n-queens": {
    desc: `<p>Count the ways to place n queens on an n×n board so that no two queens attack each other.</p>`,
    hints: ["Place one row at a time.", "Use sets for columns, diagonals (r - c) and anti-diagonals (r + c)."],
    explanation: `<p>Backtracking with O(1) checks. Can be optimized with bitmasks.</p>`,
  },
  "serialize-and-deserialize-binary-tree": {
    desc: `<p>Design a <code>Codec</code> class with <code>serialize(root) → str</code> and <code>deserialize(data) → root</code>. The format is up to you, as long as deserialize(serialize(tree)) returns the same tree.</p>`,
    constraints: ["0 ≤ number of nodes ≤ 10^4", "-1000 ≤ val ≤ 1000"],
    hints: ["Preorder DFS, writing '#' for empty nodes.", "When reading back, use an iterator to consume tokens in order."],
    explanation: `<p>Preorder with None markers is enough to rebuild a unique tree. Further discussion: output size, very deep trees (recursion), binary formats.</p>`,
  },
  "find-median-from-data-stream": {
    desc: `<p>Design a <code>MedianFinder</code> with <code>addNum(num)</code> and <code>findMedian()</code> (returns a float).</p>`,
    constraints: ["At most 5·10^4 calls"],
    hints: ["A max-heap for the smaller half, a min-heap for the larger half.", "Keep their sizes within 1 of each other."],
    explanation: `<p>Two heaps: addNum O(log n), findMedian O(1). Follow-ups: numbers only in [0,100] → counting array; p99 latency over a stream → t-digest / reservoir sampling.</p>`,
  },
  "regular-expression-matching": {
    desc: `<p>Implement regex matching supporting <code>.</code> (any single character) and <code>*</code> (zero or more of the preceding character). The match must cover the <b>entire</b> string.</p>`,
    hints: ["Recursive match(i, j) + memoization.", "If p[j+1] == '*': skip 'x*' (j+2), or if the first character matches, consume s[i] (i+1, j)."],
    explanation: `<p>Top-down DP with memoization, O(m·n) states. Explain the <code>*</code> cases clearly.</p>`,
  },
  "longest-increasing-path-in-a-matrix": {
    desc: `<p>Find the length of the longest strictly increasing path in a matrix, moving in 4 directions.</p>`,
    examples: [{ explain: "1 → 2 → 6 → 9" }],
    hints: ["A strictly increasing path cannot contain a cycle → it is a DAG.", "DFS + memo: best(i,j) = 1 + max(best(larger neighbors))."],
    explanation: `<p>Memoized DFS on an implicit DAG. Non-recursive alternative: topological sort by out-degree (peeling layer by layer).</p>`,
  },

  // ---------------- AI / ML ----------------
  "ml-softmax": {
    desc: `<p>Implement <code>softmax(x)</code> for a vector (list of floats): <code>softmax(x)_i = e^{x_i} / Σ_j e^{x_j}</code>.</p>
<p>It must work correctly for large values such as <code>[1000, 1001, 1002]</code> (no overflow).</p>`,
    hints: ["e^1000 overflows.", "softmax(x) = softmax(x - c) for any constant c. Choose c = max(x)."],
    explanation: `<p>Subtract the max before exponentiating: the largest exponent is 0 → no overflow. Interviewers often follow up with <b>log-softmax</b> and why cross-entropy should be computed from logits (the log-sum-exp trick).</p>`,
  },
  "ml-cross-entropy": {
    desc: `<p>Given <code>probs</code> (N×C, each row a probability distribution) and <code>labels</code> (N true labels), return the mean cross-entropy: <code>-1/N Σ log(probs[i][labels[i]])</code>.</p>
<p>Clip probabilities to at least <code>1e-12</code> to avoid log(0).</p>`,
    hints: ["You only need the probability of the true class in each row."],
    explanation: `<p>Common follow-ups: the gradient of softmax + cross-entropy w.r.t. the logits is <code>p - onehot(y)</code>; label smoothing; why CE instead of MSE for classification.</p>`,
  },
  "ml-chunk-text": {
    desc: `<p>In RAG, documents are split into overlapping chunks. Implement <code>chunk_tokens(tokens, size, overlap)</code>:</p>
<ul><li>The first chunk starts at 0; subsequent chunks start <code>size - overlap</code> apart.</li>
<li>Each chunk is <code>tokens[start:start+size]</code>.</li>
<li>Stop right after the first chunk that reaches the end of the list (do not emit an extra chunk made only of overlap).</li></ul>
<p>Assume <code>0 ≤ overlap &lt; size</code>.</p>`,
    hints: ["Loop with step size - overlap; check start + size ≥ len(tokens) to stop."],
    explanation: `<p>Discussion points: choosing the chunk size (in tokens, not characters), structure-aware chunking (headings, paragraphs), semantic chunking; overlap preserves context at boundaries but increases storage/embedding cost.</p>`,
  },
  "ml-retrieval-metrics": {
    desc: `<p>Evaluate a retrieval system. Given <code>retrieved[i]</code> (document ids returned for query i, in rank order) and <code>relevant[i]</code> (the correct ids), return <code>[recall@k, mrr@k]</code> averaged over all queries:</p>
<ul><li><b>recall@k</b> = |top-k ∩ relevant| / |relevant|</li>
<li><b>mrr@k</b> = 1 / (rank, starting from 1, of the first relevant document in the top-k), or 0 if none</li></ul>`,
    constraints: ["relevant[i] is not empty"],
    hints: ["Convert relevant to a set for O(1) checks."],
    explanation: `<p>According to 2026 interview round-ups, <b>evaluation</b> is the strongest differentiator in AI rounds. Also know: precision@k, nDCG, hit rate, and generation metrics (faithfulness, answer relevance — RAGAS, LLM-as-judge and its weaknesses).</p>`,
  },
  "ml-cosine-top-k": {
    desc: `<p>Implement the search step of a vector database (brute force). Given a query vector <code>query</code> (d dimensions), a matrix <code>docs</code> (N×d) and <code>k</code>, return the indices of the k documents with the highest cosine similarity, sorted descending; ties go to the smaller index.</p>
<p>An all-zero vector has similarity 0. <code>numpy</code> is available.</p>`,
    hints: ["L2-normalize the vectors; cosine = dot product.", "Vectorize with numpy: docs @ query.", "np.argsort with kind='stable' on -scores keeps index order on ties."],
    explanation: `<p>Brute force O(N·d) is the baseline. For large N: <code>np.argpartition</code> in O(N) then sort the k items; in production use an ANN index (HNSW, IVF-PQ) — be ready to discuss the recall vs latency vs memory trade-off.</p>`,
  },
  "ml-kmeans": {
    desc: `<p>Implement <code>kmeans(X, init_centroids, max_iter=100)</code> (Lloyd's algorithm) with given initial centroids. Each iteration:</p>
<ol><li>Assign each point to the nearest centroid (Euclidean distance; ties go to the smaller index).</li>
<li>Update each centroid to the mean of its assigned points. Empty clusters keep their old centroid.</li>
<li>Stop when the assignment does not change or max_iter is reached.</li></ol>
<p>Return the final centroids (a list of lists).</p>`,
    hints: ["Compute the N×k distance matrix with broadcasting: ((X[:,None,:] - C[None,:,:])**2).sum(-1).", "np.argmin returns the smallest index on ties."],
    explanation: `<p>Common follow-ups: k-means++ initialization, choosing k (elbow, silhouette), convergence to local optima, complexity O(N·k·d·iter), mini-batch k-means for data that does not fit in memory, k-means inside IVF indexes of vector DBs.</p>`,
  },
  "ml-scaled-dot-product-attention": {
    desc: `<p>Implement <code>attention(Q, K, V, causal=False)</code> with Q (n×d), K (m×d), V (m×d_v):</p>
<p><code>Attention(Q,K,V) = softmax(Q·Kᵀ / √d) · V</code></p>
<p>If <code>causal=True</code> (n = m), position i may only attend to positions j ≤ i. Return an n×d_v list.</p>`,
    hints: ["Set masked scores to -inf before the softmax.", "Row-wise softmax; remember to subtract each row's max."],
    explanation: `<p>Why divide by √d: it keeps the variance of the dot products stable and prevents softmax saturation. Follow-ups: multi-head, O(n²·d) complexity in sequence length, KV cache during generation, FlashAttention, GQA/MQA to shrink the KV cache.</p>`,
  },
  "ml-nms": {
    desc: `<p>Given bounding boxes <code>[x1, y1, x2, y2]</code>, <code>scores</code> and an <code>iou_threshold</code>, implement NMS: repeatedly pick the highest-scoring remaining box and remove every box whose IoU with it is <b>&gt;</b> the threshold. Return the indices of the kept boxes in the order they were selected.</p>`,
    hints: ["IoU = intersection area / union area.", "Intersection: max(0, min(x2) - max(x1)) × max(0, min(y2) - max(y1))."],
    explanation: `<p>A simple O(N²) approach; can be vectorized with numpy. Link: de-duplicating near-identical retrieval results (MMR) uses the same "pick the best, penalize similar ones" idea.</p>`,
  },
  "ml-bpe-merges": {
    desc: `<p>Implement BPE tokenizer training. Given a word list <code>corpus</code> (may repeat) and a number of merges <code>num_merges</code>. Initially every word is split into characters.</p>
<ol><li>Count the frequency of every adjacent token pair across the corpus.</li>
<li>Pick the most frequent pair; break ties by the lexicographically smallest tuple <code>(a, b)</code>.</li>
<li>Merge every occurrence of that pair (scan left → right, non-overlapping).</li>
<li>Repeat; stop early if no pairs remain.</li></ol>
<p>Return the list of merged pairs in order, each as <code>(a, b)</code>.</p>`,
    hints: ["Group identical words with a Counter to count faster.", "Represent each word as a tuple of tokens."],
    explanation: `<p>Modern LLMs use byte-level BPE. Discussion: why tokenization affects cost (Vietnamese uses more tokens than English), character-counting mistakes, handling numbers; BPE vs WordPiece vs SentencePiece/Unigram.</p>`,
    complexity: { time: "O(num_merges · total length)", space: "O(total length)" },
  },
  "ml-token-bucket": {
    desc: `<p>Implement <code>TokenBucket(capacity, refill_rate)</code> to limit LLM token usage:</p>
<ul><li>The bucket starts full (<code>capacity</code>), with last time = 0.</li>
<li><code>allow(t, cost)</code>: first refill <code>(t - last) · refill_rate</code> tokens (never above capacity) and set last = t. If at least <code>cost</code> tokens are available, subtract them and return True; otherwise return False (subtract nothing).</li></ul>
<p>Timestamps <code>t</code> never decrease.</p>`,
    constraints: ["At most 10^5 calls"],
    hints: ["No background timer needed — refill lazily when a request arrives."],
    explanation: `<p>Related system design questions: per-user/tenant rate limiting in a distributed setting (Redis + Lua script), limiting both RPM and TPM, handling 429s with retry + exponential backoff + jitter, priority queues.</p>`,
    complexity: { time: "O(1) per call", space: "O(1)" },
  },
  "ml-linear-regression-gd": {
    desc: `<p>Implement <code>fit_linear(X, y, lr, epochs)</code> training <code>ŷ = X·w + b</code> with MSE loss <code>L = mean((ŷ - y)²)</code> using batch gradient descent.</p>
<p>Initialize w = 0, b = 0. Each epoch updates simultaneously: <code>w -= lr·∂L/∂w</code>, <code>b -= lr·∂L/∂b</code>. Return <code>[w_1, ..., w_d, b]</code>.</p>`,
    hints: ["err = X·w + b - y", "∂L/∂w = (2/N)·Xᵀ·err, ∂L/∂b = (2/N)·Σerr"],
    explanation: `<p>Follow-ups: too large a learning rate diverges, feature scaling speeds up convergence, SGD/mini-batch, the closed-form normal equation and when not to use it, adding L2 regularization (ridge).</p>`,
  },
  "ml-beam-search": {
    desc: `<p>Implement <code>beam_search(next_probs, beam_width, max_len)</code>. <code>next_probs(prefix)</code> takes a tuple of generated tokens and returns a dict <code>token → probability</code>. The token <code>"&lt;eos&gt;"</code> ends a sequence.</p>
<ol><li>Start with one empty beam with score 0 (sum of log-probabilities).</li>
<li>At each step: expand every <b>alive</b> beam with every token and keep the <code>beam_width</code> highest-scoring candidates. Candidates ending with &lt;eos&gt; move to the finished list; the rest stay alive.</li>
<li>Stop when no beams are alive or after <code>max_len</code> steps.</li></ol>
<p>Return the highest-scoring sequence among (finished ∪ alive), as a list of tokens <b>without</b> &lt;eos&gt;.</p>`,
    examples: [{ input: "P(A)=.5, P(B)=.4; after A: P(eos)=.4, P(C)=.3; after B: P(C)=.9; beam_width = 2", explain: "Greedy picks A then eos (0.2); beam search finds B C eos (0.36)." }],
    hints: ["Use logs so you add instead of multiply (avoids underflow).", "Sort candidates by score and cut to beam_width, or use heapq.nlargest."],
    explanation: `<p>Beam width = 1 is exactly greedy decoding. Discussion: length normalization (beam search favors short sequences), comparison with sampling (temperature, top-k, top-p), why modern chatbots usually sample instead of using beam search.</p>`,
  },
};
