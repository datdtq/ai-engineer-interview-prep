// Ngân hàng bài tập — mức KHÓ
window.PROBLEMS = window.PROBLEMS || [];
(function () {
  const P = (p) => window.PROBLEMS.push(Object.assign({ difficulty: "hard", category: "dsa" }, p));

  P({
    id: "trapping-rain-water", title: "Trapping Rain Water", vi: "Hứng nước mưa",
    tags: ["two-pointers", "stack", "array"],
    desc: `<p>Cho bản đồ độ cao <code>height</code> (mỗi cột rộng 1). Tính lượng nước đọng lại sau mưa.</p>`,
    examples: [{ input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" }],
    constraints: ["1 ≤ n ≤ 2·10^4"],
    hints: ["Nước tại i = min(maxLeft[i], maxRight[i]) - height[i].", "Hai con trỏ: phía nào có max nhỏ hơn thì phía đó đã xác định được lượng nước."],
    starter: String.raw`def trap(height):
    pass`,
    solution: String.raw`def trap(height):
    l, r = 0, len(height) - 1
    lmax = rmax = water = 0
    while l < r:
        if height[l] < height[r]:
            lmax = max(lmax, height[l])
            water += lmax - height[l]
            l += 1
        else:
            rmax = max(rmax, height[r])
            water += rmax - height[r]
            r -= 1
    return water`,
    explanation: `<p>Tiến trình nên trình bày: brute-force O(n²) → mảng prefix max/suffix max O(n) bộ nhớ → hai con trỏ O(1) bộ nhớ. Cách monotonic stack cũng được.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "trap([0,1,0,2,1,0,1,3,2,1,2,1])", expected: "6" },
      { call: "trap([4,2,0,3,2,5])", expected: "9" },
      { call: "trap([1])", expected: "0" },
      { call: "trap([5,4,1,2])", expected: "1" },
    ],
  });

  P({
    id: "median-of-two-sorted-arrays", title: "Median of Two Sorted Arrays", vi: "Trung vị của hai mảng đã sắp xếp",
    tags: ["binary-search", "array"],
    desc: `<p>Cho hai mảng tăng dần <code>nums1</code>, <code>nums2</code>. Tìm trung vị của mảng hợp nhất trong O(log(min(m, n))).</p>`,
    examples: [{ input: "nums1 = [1,3], nums2 = [2]", output: "2.0" }, { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.5" }],
    constraints: ["0 ≤ m, n ≤ 1000", "m + n ≥ 1"],
    hints: ["Binary search vị trí cắt i trên mảng ngắn hơn, j = (m+n+1)/2 - i trên mảng kia.", "Cắt đúng khi maxLeft1 ≤ minRight2 và maxLeft2 ≤ minRight1."],
    starter: String.raw`def findMedianSortedArrays(nums1, nums2):
    pass`,
    solution: String.raw`def findMedianSortedArrays(nums1, nums2):
    A, B = nums1, nums2
    if len(A) > len(B):
        A, B = B, A
    m, n = len(A), len(B)
    half = (m + n + 1) // 2
    lo, hi = 0, m
    INF = float('inf')
    while lo <= hi:
        i = (lo + hi) // 2
        j = half - i
        a_left = A[i - 1] if i > 0 else -INF
        a_right = A[i] if i < m else INF
        b_left = B[j - 1] if j > 0 else -INF
        b_right = B[j] if j < n else INF
        if a_left <= b_right and b_left <= a_right:
            if (m + n) % 2:
                return float(max(a_left, b_left))
            return (max(a_left, b_left) + min(a_right, b_right)) / 2
        if a_left > b_right:
            hi = i - 1
        else:
            lo = i + 1`,
    explanation: `<p>Ý tưởng "phân hoạch": chia cả hai mảng thành nửa trái và nửa phải bằng nhau sao cho mọi phần tử trái ≤ mọi phần tử phải. Dùng ±∞ để xử lý biên.</p>`,
    complexity: { time: "O(log min(m,n))", space: "O(1)" },
    mode: "approx",
    tests: [
      { call: "findMedianSortedArrays([1,3], [2])", expected: "2.0" },
      { call: "findMedianSortedArrays([1,2], [3,4])", expected: "2.5" },
      { call: "findMedianSortedArrays([], [1])", expected: "1.0" },
      { call: "findMedianSortedArrays([1,2,3,4,5], [6,7,8,9,10,11])", expected: "6.0" },
      { call: "findMedianSortedArrays([2], [1,3,4])", expected: "2.5" },
    ],
  });

  P({
    id: "merge-k-sorted-lists", title: "Merge k Sorted Lists", vi: "Trộn k danh sách đã sắp xếp",
    tags: ["linked-list", "heap", "divide-and-conquer"],
    desc: `<p>Cho mảng <code>lists</code> gồm k linked list tăng dần. Trộn thành một list tăng dần.</p>`,
    examples: [{ input: "lists = [[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]" }],
    constraints: ["0 ≤ k ≤ 10^4", "tổng số nút ≤ 10^4"],
    hints: ["Min-heap chứa đầu của mỗi list.", "Python heapq không so sánh được ListNode → đẩy tuple (val, index, node)."],
    starter: String.raw`def mergeKLists(lists):
    pass`,
    solution: String.raw`import heapq

def mergeKLists(lists):
    heap = [(node.val, i, node) for i, node in enumerate(lists) if node]
    heapq.heapify(heap)
    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return dummy.next`,
    explanation: `<p>Heap O(N log k). Cách khác: chia để trị trộn từng cặp, cũng O(N log k). Đây cũng là bước "merge" trong external sort / merge nhiều shard kết quả tìm kiếm.</p>`,
    complexity: { time: "O(N log k)", space: "O(k)" },
    tests: [
      { call: "list_to_arr(mergeKLists([build_list(x) for x in [[1,4,5],[1,3,4],[2,6]]]))", expected: "[1,1,2,3,4,4,5,6]" },
      { call: "list_to_arr(mergeKLists([]))", expected: "[]" },
      { call: "list_to_arr(mergeKLists([build_list([])]))", expected: "[]" },
    ],
  });

  P({
    id: "sliding-window-maximum", title: "Sliding Window Maximum", vi: "Giá trị lớn nhất trong cửa sổ trượt",
    tags: ["sliding-window", "monotonic-queue", "heap"],
    desc: `<p>Cửa sổ kích thước <code>k</code> trượt từ trái sang phải. Trả về giá trị lớn nhất của mỗi cửa sổ.</p>`,
    examples: [{ input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" }],
    constraints: ["1 ≤ k ≤ n ≤ 10^5"],
    hints: ["Deque lưu chỉ số, giá trị giảm dần.", "Bỏ đầu deque khi ra khỏi cửa sổ; bỏ cuối deque khi nhỏ hơn phần tử mới."],
    starter: String.raw`def maxSlidingWindow(nums, k):
    pass`,
    solution: String.raw`from collections import deque

def maxSlidingWindow(nums, k):
    dq, res = deque(), []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            res.append(nums[dq[0]])
    return res`,
    explanation: `<p><b>Monotonic deque</b>: mỗi phần tử vào/ra một lần → O(n). Heap cho O(n log n).</p>`,
    complexity: { time: "O(n)", space: "O(k)" },
    tests: [
      { call: "maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3)", expected: "[3,3,5,5,6,7]" },
      { call: "maxSlidingWindow([1], 1)", expected: "[1]" },
      { call: "maxSlidingWindow([9,8,7,6,5], 2)", expected: "[9,8,7,6]" },
    ],
  });

  P({
    id: "minimum-window-substring", title: "Minimum Window Substring", vi: "Cửa sổ con nhỏ nhất chứa mọi ký tự",
    tags: ["sliding-window", "hash", "string"],
    desc: `<p>Tìm chuỗi con ngắn nhất của <code>s</code> chứa mọi ký tự của <code>t</code> (tính cả số lần lặp). Không có thì trả về <code>""</code>. Đáp án là duy nhất.</p>`,
    examples: [{ input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' }],
    constraints: ["1 ≤ len(s), len(t) ≤ 10^5"],
    hints: ["Mở rộng r tới khi cửa sổ đủ ký tự, rồi co l lại hết mức.", "Theo dõi số ký tự 'còn thiếu' để kiểm tra đủ trong O(1)."],
    starter: String.raw`def minWindow(s, t):
    pass`,
    solution: String.raw`from collections import Counter

def minWindow(s, t):
    need = Counter(t)
    missing = len(t)
    l = 0
    best = (float('inf'), 0, 0)
    for r, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:
            if r - l + 1 < best[0]:
                best = (r - l + 1, l, r + 1)
            need[s[l]] += 1
            if need[s[l]] > 0:
                missing += 1
            l += 1
    return s[best[1]:best[2]] if best[0] != float('inf') else ""`,
    explanation: `<p>Template sliding window "tìm cửa sổ nhỏ nhất thoả điều kiện": mở rộng phải cho tới khi thỏa, rồi co trái trong khi vẫn thỏa.</p>`,
    complexity: { time: "O(|s| + |t|)", space: "O(k)" },
    tests: [
      { call: 'minWindow("ADOBECODEBANC", "ABC")', expected: '"BANC"' },
      { call: 'minWindow("a", "a")', expected: '"a"' },
      { call: 'minWindow("a", "aa")', expected: '""' },
      { call: 'minWindow("aaflslflsldkalskaaa", "aaa")', expected: '"aaa"' },
    ],
  });

  P({
    id: "largest-rectangle-in-histogram", title: "Largest Rectangle in Histogram", vi: "Hình chữ nhật lớn nhất trong biểu đồ",
    tags: ["stack", "monotonic-stack"],
    desc: `<p>Cho chiều cao các cột (rộng 1). Tìm diện tích hình chữ nhật lớn nhất nằm trong biểu đồ.</p>`,
    examples: [{ input: "heights = [2,1,5,6,2,3]", output: "10" }],
    constraints: ["1 ≤ n ≤ 10^5"],
    hints: ["Với mỗi cột, hình chữ nhật cao bằng nó mở rộng tới cột thấp hơn gần nhất hai bên.", "Monotonic stack tăng dần; khi pop một cột là lúc biết cả biên trái và phải."],
    starter: String.raw`def largestRectangleArea(heights):
    pass`,
    solution: String.raw`def largestRectangleArea(heights):
    stack = []  # indices, heights increasing
    best = 0
    for i, h in enumerate(heights + [0]):
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, height * (i - left))
        stack.append(i)
    return best`,
    explanation: `<p>Thêm cột 0 ở cuối để "xả" toàn bộ stack. Bài nền cho Maximal Rectangle (ma trận 0/1).</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "largestRectangleArea([2,1,5,6,2,3])", expected: "10" },
      { call: "largestRectangleArea([2,4])", expected: "4" },
      { call: "largestRectangleArea([1,1,1,1])", expected: "4" },
      { call: "largestRectangleArea([6,2,5,4,5,1,6])", expected: "12" },
    ],
  });

  P({
    id: "word-ladder", title: "Word Ladder", vi: "Thang từ",
    tags: ["bfs", "graph", "string"],
    desc: `<p>Biến <code>beginWord</code> thành <code>endWord</code>, mỗi bước đổi đúng một chữ cái và từ mới phải nằm trong <code>wordList</code>. Trả về số từ trong chuỗi biến đổi ngắn nhất (tính cả hai đầu), không có thì 0.</p>`,
    examples: [{ input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: "5", explain: "hit → hot → dot → dog → cog" }],
    constraints: ["1 ≤ len(word) ≤ 10", "len(wordList) ≤ 5000"],
    hints: ["Đường đi ngắn nhất trên đồ thị không trọng số → BFS.", "Sinh hàng xóm bằng cách thử 26 chữ cái ở mỗi vị trí, hoặc dùng pattern 'h*t'."],
    starter: String.raw`def ladderLength(beginWord, endWord, wordList):
    pass`,
    solution: String.raw`from collections import deque

def ladderLength(beginWord, endWord, wordList):
    words = set(wordList)
    if endWord not in words:
        return 0
    q = deque([(beginWord, 1)])
    seen = {beginWord}
    while q:
        w, d = q.popleft()
        if w == endWord:
            return d
        for i in range(len(w)):
            for c in 'abcdefghijklmnopqrstuvwxyz':
                nw = w[:i] + c + w[i + 1:]
                if nw in words and nw not in seen:
                    seen.add(nw)
                    q.append((nw, d + 1))
    return 0`,
    explanation: `<p>BFS cho đường ngắn nhất. Tối ưu: BFS hai chiều (bidirectional) giảm mạnh số trạng thái.</p>`,
    complexity: { time: "O(N · L · 26)", space: "O(N)" },
    tests: [
      { call: 'ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"])', expected: "5" },
      { call: 'ladderLength("hit", "cog", ["hot","dot","dog","lot","log"])', expected: "0" },
      { call: 'ladderLength("a", "c", ["a","b","c"])', expected: "2" },
    ],
  });

  P({
    id: "edit-distance", title: "Edit Distance", vi: "Khoảng cách chỉnh sửa (Levenshtein)",
    tags: ["dp", "string"],
    desc: `<p>Số thao tác ít nhất (chèn, xoá, thay một ký tự) để biến <code>word1</code> thành <code>word2</code>.</p>`,
    examples: [{ input: 'word1 = "horse", word2 = "ros"', output: "3" }],
    constraints: ["0 ≤ len ≤ 500"],
    hints: ["dp[i][j] = khoảng cách giữa word1[:i] và word2[:j].", "Nếu ký tự bằng nhau: dp[i-1][j-1]; khác: 1 + min(xoá, chèn, thay)."],
    starter: String.raw`def minDistance(word1, word2):
    pass`,
    solution: String.raw`def minDistance(word1, word2):
    m, n = len(word1), len(word2)
    prev = list(range(n + 1))
    for i in range(1, m + 1):
        cur = [i] + [0] * n
        for j in range(1, n + 1):
            if word1[i - 1] == word2[j - 1]:
                cur[j] = prev[j - 1]
            else:
                cur[j] = 1 + min(prev[j], cur[j - 1], prev[j - 1])
        prev = cur
    return prev[n]`,
    explanation: `<p>DP 2 chuỗi kinh điển. Ứng dụng AI/NLP: tính WER (word error rate) cho nhận dạng giọng nói, fuzzy matching, sửa lỗi chính tả.</p>`,
    complexity: { time: "O(m·n)", space: "O(n)" },
    tests: [
      { call: 'minDistance("horse", "ros")', expected: "3" },
      { call: 'minDistance("intention", "execution")', expected: "5" },
      { call: 'minDistance("", "abc")', expected: "3" },
      { call: 'minDistance("same", "same")', expected: "0" },
    ],
  });

  P({
    id: "n-queens", title: "N-Queens", vi: "Bài toán N quân hậu",
    tags: ["backtracking"],
    desc: `<p>Đếm số cách đặt n quân hậu trên bàn cờ n×n sao cho không hai quân nào ăn nhau.</p>`,
    examples: [{ input: "n = 4", output: "2" }],
    constraints: ["1 ≤ n ≤ 9"],
    hints: ["Đặt từng hàng một.", "Dùng set cho cột, đường chéo (r - c) và đường chéo phụ (r + c)."],
    starter: String.raw`def totalNQueens(n):
    pass`,
    solution: String.raw`def totalNQueens(n):
    cols, d1, d2 = set(), set(), set()
    def bt(r):
        if r == n:
            return 1
        total = 0
        for c in range(n):
            if c in cols or r - c in d1 or r + c in d2:
                continue
            cols.add(c); d1.add(r - c); d2.add(r + c)
            total += bt(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c)
        return total
    return bt(0)`,
    explanation: `<p>Backtracking với kiểm tra O(1). Có thể tối ưu bằng bitmask.</p>`,
    complexity: { time: "O(n!)", space: "O(n)" },
    tests: [
      { call: "totalNQueens(4)", expected: "2" },
      { call: "totalNQueens(1)", expected: "1" },
      { call: "totalNQueens(8)", expected: "92" },
    ],
  });

  P({
    id: "serialize-and-deserialize-binary-tree", title: "Serialize and Deserialize Binary Tree", vi: "Tuần tự hoá cây nhị phân",
    tags: ["tree", "design", "dfs", "bfs"],
    desc: `<p>Thiết kế lớp <code>Codec</code> với <code>serialize(root) → str</code> và <code>deserialize(data) → root</code>. Định dạng tùy bạn, miễn là deserialize(serialize(cây)) cho lại đúng cây.</p>`,
    examples: [{ input: "root = [1,2,3,null,null,4,5]", output: "[1,2,3,null,null,4,5]" }],
    constraints: ["0 ≤ số nút ≤ 10^4", "-1000 ≤ val ≤ 1000"],
    hints: ["Preorder DFS, ghi '#' cho nút rỗng.", "Khi đọc lại, dùng iterator để tiêu thụ token theo đúng thứ tự."],
    starter: String.raw`class Codec:
    def serialize(self, root):
        pass

    def deserialize(self, data):
        pass`,
    solution: String.raw`class Codec:
    def serialize(self, root):
        out = []
        stack = [root]
        while stack:
            node = stack.pop()
            if node is None:
                out.append('#')
            else:
                out.append(str(node.val))
                stack.append(node.right)
                stack.append(node.left)
        return ','.join(out)

    def deserialize(self, data):
        tokens = iter(data.split(','))
        def build():
            t = next(tokens)
            if t == '#':
                return None
            node = TreeNode(int(t))
            node.left = build()
            node.right = build()
            return node
        return build()`,
    explanation: `<p>Preorder có đánh dấu None là đủ để dựng lại cây duy nhất. Thảo luận thêm: kích thước output, cây rất sâu (đệ quy), định dạng nhị phân.</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "tree_to_list(Codec().deserialize(Codec().serialize(build_tree([1,2,3,None,None,4,5]))))", expected: "[1,2,3,None,None,4,5]" },
      { call: "tree_to_list(Codec().deserialize(Codec().serialize(build_tree([]))))", expected: "[]" },
      { call: "tree_to_list(Codec().deserialize(Codec().serialize(build_tree([-1,None,-20,7]))))", expected: "[-1,None,-20,7]" },
    ],
  });

  P({
    id: "find-median-from-data-stream", title: "Find Median from Data Stream", vi: "Trung vị của luồng dữ liệu",
    tags: ["heap", "design"],
    desc: `<p>Thiết kế <code>MedianFinder</code> với <code>addNum(num)</code> và <code>findMedian()</code> (trả về float).</p>`,
    examples: [{ input: '["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"]\n[[],[1],[2],[],[3],[]]', output: "[None,None,None,1.5,None,2.0]" }],
    constraints: ["Tối đa 5·10^4 lời gọi"],
    hints: ["Max-heap cho nửa nhỏ, min-heap cho nửa lớn.", "Giữ kích thước chênh nhau tối đa 1."],
    starter: String.raw`class MedianFinder:
    def __init__(self):
        pass

    def addNum(self, num):
        pass

    def findMedian(self):
        pass`,
    solution: String.raw`import heapq

class MedianFinder:
    def __init__(self):
        self.lo = []  # max-heap (stores negatives)
        self.hi = []  # min-heap

    def addNum(self, num):
        heapq.heappush(self.lo, -num)
        heapq.heappush(self.hi, -heapq.heappop(self.lo))
        if len(self.hi) > len(self.lo):
            heapq.heappush(self.lo, -heapq.heappop(self.hi))

    def findMedian(self):
        if len(self.lo) > len(self.hi):
            return float(-self.lo[0])
        return (-self.lo[0] + self.hi[0]) / 2`,
    explanation: `<p>Hai heap: addNum O(log n), findMedian O(1). Follow-up: nếu số chỉ trong [0,100] → mảng đếm; tính p99 latency trên stream → t-digest / reservoir sampling.</p>`,
    complexity: { time: "O(log n) add, O(1) median", space: "O(n)" },
    mode: "approx",
    tests: [
      { call: 'run_ops(MedianFinder, ["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"], [[],[1],[2],[],[3],[]])', expected: "[None,None,None,1.5,None,2.0]" },
      { call: 'run_ops(MedianFinder, ["MedianFinder","addNum","findMedian","addNum","findMedian","addNum","findMedian"], [[],[-1],[],[-2],[],[-3],[]])', expected: "[None,None,-1.0,None,-1.5,None,-2.0]" },
    ],
  });

  P({
    id: "regular-expression-matching", title: "Regular Expression Matching", vi: "Khớp biểu thức chính quy",
    tags: ["dp", "string", "recursion"],
    desc: `<p>Cài đặt khớp regex hỗ trợ <code>.</code> (một ký tự bất kỳ) và <code>*</code> (0 hoặc nhiều lần ký tự đứng trước). Phải khớp <b>toàn bộ</b> chuỗi.</p>`,
    examples: [{ input: 's = "aa", p = "a*"', output: "True" }, { input: 's = "mississippi", p = "mis*is*p*."', output: "False" }],
    constraints: ["1 ≤ len(s), len(p) ≤ 20"],
    hints: ["Đệ quy match(i, j) + memo.", "Nếu p[j+1] == '*': bỏ qua 'x*' (j+2), hoặc nếu ký tự đầu khớp thì tiêu thụ s[i] (i+1, j)."],
    starter: String.raw`def isMatch(s, p):
    pass`,
    solution: String.raw`from functools import lru_cache

def isMatch(s, p):
    @lru_cache(maxsize=None)
    def dp(i, j):
        if j == len(p):
            return i == len(s)
        first = i < len(s) and p[j] in (s[i], '.')
        if j + 1 < len(p) and p[j + 1] == '*':
            return dp(i, j + 2) or (first and dp(i + 1, j))
        return first and dp(i + 1, j + 1)
    return dp(0, 0)`,
    explanation: `<p>DP top-down với memo, O(m·n) trạng thái. Cần trình bày rõ các trường hợp của <code>*</code>.</p>`,
    complexity: { time: "O(m·n)", space: "O(m·n)" },
    tests: [
      { call: 'isMatch("aa", "a")', expected: "False" },
      { call: 'isMatch("aa", "a*")', expected: "True" },
      { call: 'isMatch("ab", ".*")', expected: "True" },
      { call: 'isMatch("aab", "c*a*b")', expected: "True" },
      { call: 'isMatch("mississippi", "mis*is*p*.")', expected: "False" },
    ],
  });

  P({
    id: "longest-increasing-path-in-a-matrix", title: "Longest Increasing Path in a Matrix", vi: "Đường tăng dài nhất trong ma trận",
    tags: ["dfs", "dp", "matrix", "topological-sort"],
    desc: `<p>Tìm độ dài đường đi tăng ngặt dài nhất trong ma trận, di chuyển 4 hướng.</p>`,
    examples: [{ input: "matrix = [[9,9,4],[6,6,8],[2,1,1]]", output: "4", explain: "1 → 2 → 6 → 9" }],
    constraints: ["1 ≤ m, n ≤ 200"],
    hints: ["Đường tăng ngặt không thể có chu trình → DAG.", "DFS + memo: best(i,j) = 1 + max(best(hàng xóm lớn hơn))."],
    starter: String.raw`def longestIncreasingPath(matrix):
    pass`,
    solution: String.raw`from functools import lru_cache
import sys

def longestIncreasingPath(matrix):
    sys.setrecursionlimit(100000)
    m, n = len(matrix), len(matrix[0])
    @lru_cache(maxsize=None)
    def best(i, j):
        v = matrix[i][j]
        res = 1
        for a, b in ((i+1,j),(i-1,j),(i,j+1),(i,j-1)):
            if 0 <= a < m and 0 <= b < n and matrix[a][b] > v:
                res = max(res, 1 + best(a, b))
        return res
    return max(best(i, j) for i in range(m) for j in range(n))`,
    explanation: `<p>DFS có memo trên DAG ngầm. Cách không đệ quy: topological sort theo "bậc ra" (peeling từng lớp).</p>`,
    complexity: { time: "O(m·n)", space: "O(m·n)" },
    tests: [
      { call: "longestIncreasingPath([[9,9,4],[6,6,8],[2,1,1]])", expected: "4" },
      { call: "longestIncreasingPath([[3,4,5],[3,2,6],[2,2,1]])", expected: "4" },
      { call: "longestIncreasingPath([[1]])", expected: "1" },
    ],
  });
})();
