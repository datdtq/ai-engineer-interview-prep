// Ngân hàng bài tập — mức TRUNG BÌNH
window.PROBLEMS = window.PROBLEMS || [];
(function () {
  const P = (p) => window.PROBLEMS.push(Object.assign({ difficulty: "medium", category: "dsa" }, p));

  P({
    id: "longest-substring-without-repeating-characters", title: "Longest Substring Without Repeating Characters", vi: "Chuỗi con dài nhất không lặp ký tự",
    tags: ["sliding-window", "hash", "string"],
    desc: `<p>Cho chuỗi <code>s</code>, tìm độ dài chuỗi con liên tiếp dài nhất không có ký tự nào lặp lại.</p>`,
    examples: [
      { input: 's = "abcabcbb"', output: "3", explain: '"abc"' },
      { input: 's = "pwwkew"', output: "3", explain: '"wke"' },
    ],
    constraints: ["0 ≤ len(s) ≤ 5·10^4"],
    hints: ["Cửa sổ trượt [l, r] luôn không có ký tự lặp.", "Lưu vị trí xuất hiện cuối của mỗi ký tự để nhảy l nhanh."],
    starter: String.raw`def lengthOfLongestSubstring(s):
    pass`,
    solution: String.raw`def lengthOfLongestSubstring(s):
    last = {}
    l = best = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        best = max(best, r - l + 1)
    return best`,
    explanation: `<p><b>Sliding window:</b> mở rộng r; khi gặp ký tự đã có trong cửa sổ, dời l tới sau vị trí xuất hiện trước của nó.</p>`,
    complexity: { time: "O(n)", space: "O(k)" },
    tests: [
      { call: 'lengthOfLongestSubstring("abcabcbb")', expected: "3" },
      { call: 'lengthOfLongestSubstring("bbbbb")', expected: "1" },
      { call: 'lengthOfLongestSubstring("pwwkew")', expected: "3" },
      { call: 'lengthOfLongestSubstring("")', expected: "0" },
      { call: 'lengthOfLongestSubstring("abba")', expected: "2" },
    ],
  });

  P({
    id: "3sum", title: "3Sum", vi: "Tổng ba số bằng 0",
    tags: ["two-pointers", "array", "sorting"],
    desc: `<p>Tìm mọi bộ ba <b>không trùng nhau</b> <code>[a, b, c]</code> trong <code>nums</code> với a + b + c = 0. Thứ tự bộ ba và thứ tự trong bộ không quan trọng.</p>`,
    examples: [{ input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" }],
    constraints: ["3 ≤ n ≤ 3000"],
    hints: ["Sắp xếp mảng trước.", "Cố định a = nums[i], dùng hai con trỏ tìm b + c = -a.", "Bỏ qua giá trị trùng để không lặp bộ ba."],
    starter: String.raw`def threeSum(nums):
    pass`,
    solution: String.raw`def threeSum(nums):
    nums.sort()
    res = []
    n = len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        l, r = i + 1, n - 1
        while l < r:
            s = nums[i] + nums[l] + nums[r]
            if s < 0:
                l += 1
            elif s > 0:
                r -= 1
            else:
                res.append([nums[i], nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
                r -= 1
    return res`,
    explanation: `<p>Sắp xếp O(n log n) + với mỗi i chạy two-pointer O(n) → O(n²). Xử lý trùng lặp là điểm interviewer hay soi.</p>`,
    complexity: { time: "O(n²)", space: "O(1) (không tính output)" },
    mode: "deep_unordered",
    tests: [
      { call: "threeSum([-1,0,1,2,-1,-4])", expected: "[[-1,-1,2],[-1,0,1]]" },
      { call: "threeSum([0,1,1])", expected: "[]" },
      { call: "threeSum([0,0,0,0])", expected: "[[0,0,0]]" },
      { call: "threeSum([-2,0,1,1,2])", expected: "[[-2,0,2],[-2,1,1]]" },
    ],
  });

  P({
    id: "group-anagrams", title: "Group Anagrams", vi: "Nhóm các từ đảo chữ",
    tags: ["hash", "string"],
    desc: `<p>Nhóm các chuỗi là anagram của nhau. Thứ tự nhóm và thứ tự trong nhóm không quan trọng.</p>`,
    examples: [{ input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }],
    constraints: ["1 ≤ len(strs) ≤ 10^4"],
    hints: ["Các anagram có cùng 'chữ ký' — ví dụ chuỗi đã sắp xếp.", "Dùng dict: chữ ký → danh sách."],
    starter: String.raw`def groupAnagrams(strs):
    pass`,
    solution: String.raw`from collections import defaultdict

def groupAnagrams(strs):
    groups = defaultdict(list)
    for s in strs:
        key = [0] * 26
        for ch in s:
            key[ord(ch) - 97] += 1
        groups[tuple(key)].append(s)
    return list(groups.values())`,
    explanation: `<p>Key = tuple đếm 26 chữ cái (O(k)) hoặc <code>''.join(sorted(s))</code> (O(k log k)).</p>`,
    complexity: { time: "O(n·k)", space: "O(n·k)" },
    mode: "deep_unordered",
    tests: [
      { call: 'groupAnagrams(["eat","tea","tan","ate","nat","bat"])', expected: '[["bat"],["nat","tan"],["ate","eat","tea"]]' },
      { call: 'groupAnagrams([""])', expected: '[[""]]' },
      { call: 'groupAnagrams(["a"])', expected: '[["a"]]' },
    ],
  });

  P({
    id: "top-k-frequent-elements", title: "Top K Frequent Elements", vi: "K phần tử xuất hiện nhiều nhất",
    tags: ["heap", "hash", "bucket-sort"],
    desc: `<p>Trả về <code>k</code> phần tử xuất hiện nhiều nhất (thứ tự tùy ý). Đáp án là duy nhất. Hãy làm tốt hơn O(n log n).</p>`,
    examples: [{ input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" }],
    constraints: ["1 ≤ n ≤ 10^5"],
    hints: ["Đếm tần suất bằng Counter.", "Heap kích thước k: O(n log k).", "Bucket sort theo tần suất: O(n)."],
    starter: String.raw`def topKFrequent(nums, k):
    pass`,
    solution: String.raw`from collections import Counter

def topKFrequent(nums, k):
    cnt = Counter(nums)
    buckets = [[] for _ in range(len(nums) + 1)]
    for x, c in cnt.items():
        buckets[c].append(x)
    res = []
    for c in range(len(buckets) - 1, 0, -1):
        for x in buckets[c]:
            res.append(x)
            if len(res) == k:
                return res
    return res`,
    explanation: `<p>Bucket sort: chỉ số bucket là tần suất (≤ n). Duyệt từ tần suất cao xuống. Phương án heap (<code>heapq.nlargest</code>) cũng được chấp nhận và hay được hỏi vì liên quan tới "top-k" trong hệ thống thực tế (ví dụ trending).</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    mode: "unordered",
    tests: [
      { call: "topKFrequent([1,1,1,2,2,3], 2)", expected: "[1,2]" },
      { call: "topKFrequent([1], 1)", expected: "[1]" },
      { call: "topKFrequent([4,4,4,5,5,6,6,6,6], 2)", expected: "[4,6]" },
    ],
  });

  P({
    id: "product-of-array-except-self", title: "Product of Array Except Self", vi: "Tích mảng trừ chính nó",
    tags: ["array", "prefix-sum"],
    desc: `<p>Trả về mảng <code>ans</code> với <code>ans[i]</code> = tích mọi phần tử trừ <code>nums[i]</code>. <b>Không dùng phép chia</b>, thời gian O(n).</p>`,
    examples: [{ input: "nums = [1,2,3,4]", output: "[24,12,8,6]" }],
    constraints: ["2 ≤ n ≤ 10^5"],
    hints: ["ans[i] = (tích bên trái i) × (tích bên phải i).", "Tính prefix product rồi nhân với suffix product khi duyệt ngược."],
    starter: String.raw`def productExceptSelf(nums):
    pass`,
    solution: String.raw`def productExceptSelf(nums):
    n = len(nums)
    ans = [1] * n
    left = 1
    for i in range(n):
        ans[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= right
        right *= nums[i]
    return ans`,
    explanation: `<p>Prefix/suffix product. Dùng chính mảng kết quả để lưu prefix nên bộ nhớ phụ O(1).</p>`,
    complexity: { time: "O(n)", space: "O(1) phụ" },
    tests: [
      { call: "productExceptSelf([1,2,3,4])", expected: "[24,12,8,6]" },
      { call: "productExceptSelf([-1,1,0,-3,3])", expected: "[0,0,9,0,0]" },
      { call: "productExceptSelf([2,3])", expected: "[3,2]" },
    ],
  });

  P({
    id: "container-with-most-water", title: "Container With Most Water", vi: "Bình chứa nhiều nước nhất",
    tags: ["two-pointers", "greedy"],
    desc: `<p>Cho <code>height[i]</code> là chiều cao cột i. Chọn hai cột tạo với trục hoành một bình chứa nhiều nước nhất. Trả về lượng nước.</p>`,
    examples: [{ input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" }],
    constraints: ["2 ≤ n ≤ 10^5"],
    hints: ["Bắt đầu với hai cột ở hai đầu (rộng nhất).", "Di chuyển cột thấp hơn vào trong — vì sao?"],
    starter: String.raw`def maxArea(height):
    pass`,
    solution: String.raw`def maxArea(height):
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        best = max(best, (r - l) * min(height[l], height[r]))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
    explanation: `<p>Diện tích bị giới hạn bởi cột thấp. Dời cột cao vào trong chắc chắn không tăng diện tích, nên chỉ có thể dời cột thấp.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "maxArea([1,8,6,2,5,4,8,3,7])", expected: "49" },
      { call: "maxArea([1,1])", expected: "1" },
      { call: "maxArea([4,3,2,1,4])", expected: "16" },
    ],
  });

  P({
    id: "search-in-rotated-sorted-array", title: "Search in Rotated Sorted Array", vi: "Tìm kiếm trong mảng đã xoay",
    tags: ["binary-search", "array"],
    desc: `<p>Mảng tăng dần (không trùng) đã bị xoay tại một vị trí, ví dụ <code>[4,5,6,7,0,1,2]</code>. Tìm chỉ số của <code>target</code> trong O(log n), không có trả về -1.</p>`,
    examples: [{ input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" }],
    constraints: ["1 ≤ n ≤ 5000"],
    hints: ["Tại mid, ít nhất một nửa [lo, mid] hoặc [mid, hi] được sắp xếp.", "Kiểm tra target có nằm trong nửa đã sắp xếp đó không."],
    starter: String.raw`def search(nums, target):
    pass`,
    solution: String.raw`def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:  # left half is sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:  # right half is sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
    explanation: `<p>Binary search biến thể: xác định nửa nào sắp xếp rồi quyết định bỏ nửa nào.</p>`,
    complexity: { time: "O(log n)", space: "O(1)" },
    tests: [
      { call: "search([4,5,6,7,0,1,2], 0)", expected: "4" },
      { call: "search([4,5,6,7,0,1,2], 3)", expected: "-1" },
      { call: "search([1], 0)", expected: "-1" },
      { call: "search([3,1], 1)", expected: "1" },
      { call: "search([5,1,3], 5)", expected: "0" },
    ],
  });

  P({
    id: "number-of-islands", title: "Number of Islands", vi: "Đếm số hòn đảo",
    tags: ["graph", "bfs", "dfs", "matrix"],
    desc: `<p>Cho lưới <code>grid</code> gồm '1' (đất) và '0' (nước). Đếm số đảo — vùng đất nối nhau theo 4 hướng.</p>`,
    examples: [{ input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: "2" }],
    constraints: ["1 ≤ m, n ≤ 300"],
    hints: ["Gặp ô '1' chưa thăm → tăng đếm và loang (DFS/BFS) đánh dấu cả đảo."],
    starter: String.raw`def numIslands(grid):
    pass`,
    solution: String.raw`from collections import deque

def numIslands(grid):
    if not grid:
        return 0
    m, n = len(grid), len(grid[0])
    count = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] == '1':
                count += 1
                grid[i][j] = '0'
                q = deque([(i, j)])
                while q:
                    x, y = q.popleft()
                    for dx, dy in ((1,0),(-1,0),(0,1),(0,-1)):
                        a, b = x + dx, y + dy
                        if 0 <= a < m and 0 <= b < n and grid[a][b] == '1':
                            grid[a][b] = '0'
                            q.append((a, b))
    return count`,
    explanation: `<p>Flood fill bằng BFS (tránh tràn stack đệ quy với lưới lớn). Đánh dấu khi <b>đưa vào queue</b> chứ không phải khi lấy ra, để không thêm trùng.</p>`,
    complexity: { time: "O(m·n)", space: "O(min(m,n)) cho BFS" },
    tests: [
      { call: 'numIslands([["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]])', expected: "1" },
      { call: 'numIslands([["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]])', expected: "3" },
      { call: 'numIslands([["0"]])', expected: "0" },
    ],
  });

  P({
    id: "course-schedule", title: "Course Schedule", vi: "Lịch học (phát hiện chu trình)",
    tags: ["graph", "topological-sort", "bfs"],
    desc: `<p>Có <code>numCourses</code> môn (0..n-1). <code>prerequisites[i] = [a, b]</code> nghĩa là phải học b trước a. Có thể hoàn thành tất cả không?</p>`,
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "True" },
      { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "False" },
    ],
    constraints: ["1 ≤ numCourses ≤ 2000"],
    hints: ["Bài toán: đồ thị có hướng có chu trình không?", "Thuật toán Kahn: liên tục lấy các đỉnh có bậc vào = 0."],
    starter: String.raw`def canFinish(numCourses, prerequisites):
    pass`,
    solution: String.raw`from collections import deque

def canFinish(numCourses, prerequisites):
    adj = [[] for _ in range(numCourses)]
    indeg = [0] * numCourses
    for a, b in prerequisites:
        adj[b].append(a)
        indeg[a] += 1
    q = deque(i for i in range(numCourses) if indeg[i] == 0)
    done = 0
    while q:
        u = q.popleft()
        done += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return done == numCourses`,
    explanation: `<p><b>Topological sort (Kahn).</b> Nếu số đỉnh lấy ra &lt; n thì còn chu trình. Cách khác: DFS 3 màu (trắng/xám/đen). Liên hệ thực tế: thứ tự chạy task trong pipeline/DAG (Airflow).</p>`,
    complexity: { time: "O(V + E)", space: "O(V + E)" },
    tests: [
      { call: "canFinish(2, [[1,0]])", expected: "True" },
      { call: "canFinish(2, [[1,0],[0,1]])", expected: "False" },
      { call: "canFinish(4, [[1,0],[2,1],[3,2]])", expected: "True" },
      { call: "canFinish(3, [[0,1],[1,2],[2,0]])", expected: "False" },
    ],
  });

  P({
    id: "lru-cache", title: "LRU Cache", vi: "Bộ nhớ đệm LRU",
    tags: ["design", "hash", "linked-list"],
    desc: `<p>Thiết kế lớp <code>LRUCache(capacity)</code> với:</p>
<ul><li><code>get(key)</code>: trả về giá trị hoặc -1.</li>
<li><code>put(key, value)</code>: thêm/cập nhật; nếu vượt sức chứa thì xoá key <b>ít được dùng gần đây nhất</b>.</li></ul>
<p>Cả hai thao tác O(1).</p>`,
    examples: [{ input: '["LRUCache","put","put","get","put","get","put","get","get","get"]\n[[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]', output: "[None,None,None,1,None,-1,None,-1,3,4]" }],
    constraints: ["1 ≤ capacity ≤ 3000"],
    hints: ["Hash map cho tra cứu O(1) + danh sách liên kết đôi cho thứ tự dùng.", "Python: collections.OrderedDict có move_to_end và popitem(last=False)."],
    starter: String.raw`class LRUCache:
    def __init__(self, capacity):
        pass

    def get(self, key):
        pass

    def put(self, key, value):
        pass`,
    solution: String.raw`class Node:
    __slots__ = ("k", "v", "prev", "next")
    def __init__(self, k=0, v=0):
        self.k, self.v = k, v
        self.prev = self.next = None

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.map = {}
        self.head, self.tail = Node(), Node()  # head <-> ... <-> tail
        self.head.next, self.tail.prev = self.tail, self.head

    def _remove(self, node):
        node.prev.next, node.next.prev = node.next, node.prev

    def _add_front(self, node):
        node.next, node.prev = self.head.next, self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.map:
            return -1
        node = self.map[key]
        self._remove(node)
        self._add_front(node)
        return node.v

    def put(self, key, value):
        if key in self.map:
            self._remove(self.map[key])
        node = Node(key, value)
        self.map[key] = node
        self._add_front(node)
        if len(self.map) > self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.map[lru.k]`,
    explanation: `<p>Hash map (key → node) + doubly linked list (đầu = mới dùng, cuối = cũ nhất). Interviewer thường muốn bạn tự cài linked list thay vì dùng OrderedDict. Liên hệ AI: cache kết quả embedding/LLM response.</p>`,
    complexity: { time: "O(1) mỗi thao tác", space: "O(capacity)" },
    tests: [
      { call: 'run_ops(LRUCache, ["LRUCache","put","put","get","put","get","put","get","get","get"], [[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]])', expected: "[None,None,None,1,None,-1,None,-1,3,4]" },
      { call: 'run_ops(LRUCache, ["LRUCache","put","put","get","get"], [[1],[2,1],[2,2],[2],[1]])', expected: "[None,None,None,2,-1]" },
      { call: 'run_ops(LRUCache, ["LRUCache","put","put","put","get","get"], [[2],[1,1],[2,2],[1,10],[1],[2]])', expected: "[None,None,None,None,10,2]" },
    ],
  });

  P({
    id: "kth-largest-element-in-an-array", title: "Kth Largest Element in an Array", vi: "Phần tử lớn thứ K",
    tags: ["heap", "quickselect", "sorting"],
    desc: `<p>Tìm phần tử lớn thứ <code>k</code> trong mảng (theo thứ tự sắp xếp, không phải phần tử phân biệt). Có thể giải không cần sắp xếp không?</p>`,
    examples: [{ input: "nums = [3,2,1,5,6,4], k = 2", output: "5" }],
    constraints: ["1 ≤ k ≤ n ≤ 10^5"],
    hints: ["Min-heap kích thước k: đỉnh heap là đáp án.", "Quickselect trung bình O(n)."],
    starter: String.raw`def findKthLargest(nums, k):
    pass`,
    solution: String.raw`import heapq

def findKthLargest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
    explanation: `<p>Min-heap giữ k phần tử lớn nhất → O(n log k). Quickselect O(n) trung bình nhưng O(n²) tệ nhất; nên nêu cả hai và trade-off.</p>`,
    complexity: { time: "O(n log k)", space: "O(k)" },
    tests: [
      { call: "findKthLargest([3,2,1,5,6,4], 2)", expected: "5" },
      { call: "findKthLargest([3,2,3,1,2,4,5,5,6], 4)", expected: "4" },
      { call: "findKthLargest([1], 1)", expected: "1" },
    ],
  });

  P({
    id: "merge-intervals", title: "Merge Intervals", vi: "Gộp các khoảng",
    tags: ["intervals", "sorting"],
    desc: `<p>Gộp mọi khoảng chồng lấn nhau và trả về danh sách khoảng không chồng lấn (sắp theo đầu khoảng).</p>`,
    examples: [{ input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" }],
    constraints: ["1 ≤ n ≤ 10^4"],
    hints: ["Sắp xếp theo điểm bắt đầu.", "So sánh khoảng hiện tại với khoảng cuối trong kết quả."],
    starter: String.raw`def merge(intervals):
    pass`,
    solution: String.raw`def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    res = []
    for s, e in intervals:
        if res and s <= res[-1][1]:
            res[-1][1] = max(res[-1][1], e)
        else:
            res.append([s, e])
    return res`,
    explanation: `<p>Sau khi sắp xếp, chỉ cần so với khoảng vừa thêm. Lưu ý <code>[1,4],[4,5]</code> được coi là chồng lấn.</p>`,
    complexity: { time: "O(n log n)", space: "O(n)" },
    tests: [
      { call: "merge([[1,3],[2,6],[8,10],[15,18]])", expected: "[[1,6],[8,10],[15,18]]" },
      { call: "merge([[1,4],[4,5]])", expected: "[[1,5]]" },
      { call: "merge([[1,4],[0,4]])", expected: "[[0,4]]" },
      { call: "merge([[1,4],[2,3]])", expected: "[[1,4]]" },
    ],
  });

  P({
    id: "coin-change", title: "Coin Change", vi: "Đổi tiền (ít đồng xu nhất)",
    tags: ["dp"],
    desc: `<p>Cho mệnh giá <code>coins</code> (số lượng không giới hạn) và số tiền <code>amount</code>. Trả về số đồng xu ít nhất để tạo đúng amount, không được thì -1.</p>`,
    examples: [{ input: "coins = [1,2,5], amount = 11", output: "3", explain: "5 + 5 + 1" }],
    constraints: ["1 ≤ len(coins) ≤ 12", "0 ≤ amount ≤ 10^4"],
    hints: ["Tham lam (lấy đồng lớn nhất) không đúng với mọi bộ mệnh giá — thử [1,3,4], amount=6.", "dp[x] = 1 + min(dp[x - c]) với mọi c."],
    starter: String.raw`def coinChange(coins, amount):
    pass`,
    solution: String.raw`def coinChange(coins, amount):
    INF = amount + 1
    dp = [0] + [INF] * amount
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x and dp[x - c] + 1 < dp[x]:
                dp[x] = dp[x - c] + 1
    return dp[amount] if dp[amount] != INF else -1`,
    explanation: `<p>DP bottom-up kiểu "unbounded knapsack". Hãy giải thích được vì sao tham lam sai — câu hỏi follow-up phổ biến.</p>`,
    complexity: { time: "O(amount · len(coins))", space: "O(amount)" },
    tests: [
      { call: "coinChange([1,2,5], 11)", expected: "3" },
      { call: "coinChange([2], 3)", expected: "-1" },
      { call: "coinChange([1], 0)", expected: "0" },
      { call: "coinChange([1,3,4], 6)", expected: "2" },
      { call: "coinChange([186,419,83,408], 6249)", expected: "20" },
    ],
  });

  P({
    id: "longest-increasing-subsequence", title: "Longest Increasing Subsequence", vi: "Dãy con tăng dài nhất",
    tags: ["dp", "binary-search"],
    desc: `<p>Tìm độ dài dãy con (không cần liên tiếp) tăng <b>ngặt</b> dài nhất. Làm được O(n log n) không?</p>`,
    examples: [{ input: "nums = [10,9,2,5,3,7,101,18]", output: "4", explain: "[2,3,7,101]" }],
    constraints: ["1 ≤ n ≤ 2500"],
    hints: ["DP O(n²): dp[i] = độ dài LIS kết thúc tại i.", "O(n log n): tails[k] = phần tử cuối nhỏ nhất của dãy tăng độ dài k+1; dùng bisect."],
    starter: String.raw`def lengthOfLIS(nums):
    pass`,
    solution: String.raw`from bisect import bisect_left

def lengthOfLIS(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`,
    explanation: `<p>Patience sorting: <code>tails</code> luôn tăng nên tìm vị trí bằng binary search. Lưu ý <code>tails</code> không phải là LIS thật, chỉ có độ dài đúng.</p>`,
    complexity: { time: "O(n log n)", space: "O(n)" },
    tests: [
      { call: "lengthOfLIS([10,9,2,5,3,7,101,18])", expected: "4" },
      { call: "lengthOfLIS([0,1,0,3,2,3])", expected: "4" },
      { call: "lengthOfLIS([7,7,7,7])", expected: "1" },
    ],
  });

  P({
    id: "binary-tree-level-order-traversal", title: "Binary Tree Level Order Traversal", vi: "Duyệt cây theo tầng",
    tags: ["tree", "bfs"],
    desc: `<p>Trả về giá trị các nút theo từng tầng, từ trái sang phải.</p>`,
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
    constraints: ["0 ≤ số nút ≤ 2000"],
    hints: ["BFS với queue; xử lý trọn một tầng bằng cách lấy len(queue) trước vòng lặp."],
    starter: String.raw`def levelOrder(root):
    pass`,
    solution: String.raw`from collections import deque

def levelOrder(root):
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        res.append(level)
    return res`,
    explanation: `<p>Template BFS theo tầng — dùng lại cho: right side view, zigzag, average of levels, min depth…</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "levelOrder(build_tree([3,9,20,None,None,15,7]))", expected: "[[3],[9,20],[15,7]]" },
      { call: "levelOrder(build_tree([1]))", expected: "[[1]]" },
      { call: "levelOrder(build_tree([]))", expected: "[]" },
    ],
  });

  P({
    id: "validate-binary-search-tree", title: "Validate Binary Search Tree", vi: "Kiểm tra cây nhị phân tìm kiếm",
    tags: ["tree", "dfs", "bst"],
    desc: `<p>Kiểm tra cây có phải BST hợp lệ: mọi nút cây con trái &lt; nút &lt; mọi nút cây con phải (ngặt).</p>`,
    examples: [{ input: "root = [5,1,4,null,null,3,6]", output: "False", explain: "4 nằm bên phải 5 nhưng nhỏ hơn 5." }],
    constraints: ["1 ≤ số nút ≤ 10^4"],
    hints: ["Chỉ so nút với con trực tiếp là SAI.", "Truyền khoảng (lo, hi) hợp lệ xuống đệ quy, hoặc duyệt in-order phải tăng ngặt."],
    starter: String.raw`def isValidBST(root):
    pass`,
    solution: String.raw`def isValidBST(root):
    def ok(node, lo, hi):
        if not node:
            return True
        if not (lo < node.val < hi):
            return False
        return ok(node.left, lo, node.val) and ok(node.right, node.val, hi)
    return ok(root, float('-inf'), float('inf'))`,
    explanation: `<p>Lỗi phổ biến nhất là chỉ so sánh với con trực tiếp. Truyền ràng buộc min/max xuống từng nút.</p>`,
    complexity: { time: "O(n)", space: "O(h)" },
    tests: [
      { call: "isValidBST(build_tree([2,1,3]))", expected: "True" },
      { call: "isValidBST(build_tree([5,1,4,None,None,3,6]))", expected: "False" },
      { call: "isValidBST(build_tree([5,4,6,None,None,3,7]))", expected: "False" },
      { call: "isValidBST(build_tree([2,2,2]))", expected: "False" },
    ],
  });

  P({
    id: "lowest-common-ancestor-of-a-binary-tree", title: "Lowest Common Ancestor of a Binary Tree", vi: "Tổ tiên chung thấp nhất",
    tags: ["tree", "dfs"],
    desc: `<p>Cho cây nhị phân và hai nút <code>p</code>, <code>q</code> (chắc chắn tồn tại). Trả về <b>nút</b> tổ tiên chung thấp nhất (một nút có thể là tổ tiên của chính nó).</p>`,
    examples: [{ input: "root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1", output: "3" }],
    constraints: ["2 ≤ số nút ≤ 10^5", "Giá trị các nút là duy nhất"],
    hints: ["DFS trả về p hoặc q nếu tìm thấy trong cây con.", "Nếu cả cây con trái và phải đều trả về khác None → nút hiện tại là LCA."],
    starter: String.raw`def lowestCommonAncestor(root, p, q):
    pass`,
    solution: String.raw`def lowestCommonAncestor(root, p, q):
    if root is None or root is p or root is q:
        return root
    left = lowestCommonAncestor(root.left, p, q)
    right = lowestCommonAncestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
    explanation: `<p>Một lần DFS. Nếu là BST thì có cách O(h) dựa vào so sánh giá trị — follow-up thường gặp.</p>`,
    complexity: { time: "O(n)", space: "O(h)" },
    tests: [
      { call: "(lambda r: lowestCommonAncestor(r, find_node(r,5), find_node(r,1)).val)(build_tree([3,5,1,6,2,0,8,None,None,7,4]))", expected: "3" },
      { call: "(lambda r: lowestCommonAncestor(r, find_node(r,5), find_node(r,4)).val)(build_tree([3,5,1,6,2,0,8,None,None,7,4]))", expected: "5" },
      { call: "(lambda r: lowestCommonAncestor(r, find_node(r,7), find_node(r,6)).val)(build_tree([3,5,1,6,2,0,8,None,None,7,4]))", expected: "5" },
      { call: "(lambda r: lowestCommonAncestor(r, find_node(r,1), find_node(r,2)).val)(build_tree([1,2]))", expected: "1" },
    ],
  });

  P({
    id: "subsets", title: "Subsets", vi: "Tất cả tập con",
    tags: ["backtracking", "bit"],
    desc: `<p>Cho mảng các số phân biệt, trả về mọi tập con (power set). Thứ tự tùy ý.</p>`,
    examples: [{ input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" }],
    constraints: ["1 ≤ n ≤ 10"],
    hints: ["Mỗi phần tử: chọn hoặc không chọn → 2^n tập.", "Backtracking với chỉ số bắt đầu."],
    starter: String.raw`def subsets(nums):
    pass`,
    solution: String.raw`def subsets(nums):
    res, path = [], []
    def bt(start):
        res.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            bt(i + 1)
            path.pop()
    bt(0)
    return res`,
    explanation: `<p>Template backtracking: <b>chọn → đệ quy → bỏ chọn</b>. Nhớ append bản sao <code>path[:]</code>.</p>`,
    complexity: { time: "O(n · 2^n)", space: "O(n)" },
    mode: "deep_unordered",
    tests: [
      { call: "subsets([1,2,3])", expected: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" },
      { call: "subsets([0])", expected: "[[],[0]]" },
      { call: "len(subsets(list(range(10))))", expected: "1024", mode: "exact" },
    ],
  });

  P({
    id: "permutations", title: "Permutations", vi: "Hoán vị",
    tags: ["backtracking"],
    desc: `<p>Trả về mọi hoán vị của mảng các số phân biệt.</p>`,
    examples: [{ input: "nums = [1,2,3]", output: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]" }],
    constraints: ["1 ≤ n ≤ 6"],
    hints: ["Đánh dấu phần tử đã dùng bằng mảng used hoặc hoán đổi tại chỗ."],
    starter: String.raw`def permute(nums):
    pass`,
    solution: String.raw`def permute(nums):
    res = []
    def bt(i):
        if i == len(nums):
            res.append(nums[:])
            return
        for j in range(i, len(nums)):
            nums[i], nums[j] = nums[j], nums[i]
            bt(i + 1)
            nums[i], nums[j] = nums[j], nums[i]
    bt(0)
    return res`,
    explanation: `<p>Hoán đổi tại chỗ: vị trí i lần lượt nhận mỗi phần tử còn lại.</p>`,
    complexity: { time: "O(n · n!)", space: "O(n)" },
    mode: "unordered",
    tests: [
      { call: "permute([1,2,3])", expected: "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]" },
      { call: "permute([0,1])", expected: "[[0,1],[1,0]]" },
      { call: "permute([1])", expected: "[[1]]" },
    ],
  });

  P({
    id: "combination-sum", title: "Combination Sum", vi: "Tổ hợp có tổng bằng target",
    tags: ["backtracking"],
    desc: `<p>Cho các số dương phân biệt <code>candidates</code> và <code>target</code>. Trả về mọi tổ hợp (mỗi số dùng nhiều lần) có tổng = target. Không trả về tổ hợp trùng.</p>`,
    examples: [{ input: "candidates = [2,3,6,7], target = 7", output: "[[2,2,3],[7]]" }],
    constraints: ["1 ≤ len ≤ 30", "1 ≤ target ≤ 40"],
    hints: ["Backtracking với chỉ số bắt đầu i (không lùi lại để tránh trùng).", "Được dùng lại phần tử → đệ quy với i chứ không phải i+1."],
    starter: String.raw`def combinationSum(candidates, target):
    pass`,
    solution: String.raw`def combinationSum(candidates, target):
    candidates.sort()
    res, path = [], []
    def bt(start, remain):
        if remain == 0:
            res.append(path[:])
            return
        for i in range(start, len(candidates)):
            c = candidates[i]
            if c > remain:
                break
            path.append(c)
            bt(i, remain - c)
            path.pop()
    bt(0, target)
    return res`,
    explanation: `<p>Sắp xếp để cắt nhánh sớm (<code>break</code> khi c &gt; remain).</p>`,
    complexity: { time: "Mũ theo target", space: "O(target)" },
    mode: "deep_unordered",
    tests: [
      { call: "combinationSum([2,3,6,7], 7)", expected: "[[2,2,3],[7]]" },
      { call: "combinationSum([2,3,5], 8)", expected: "[[2,2,2,2],[2,3,3],[3,5]]" },
      { call: "combinationSum([2], 1)", expected: "[]" },
    ],
  });

  P({
    id: "word-search", title: "Word Search", vi: "Tìm từ trên lưới",
    tags: ["backtracking", "matrix", "dfs"],
    desc: `<p>Cho lưới ký tự <code>board</code> và từ <code>word</code>. Kiểm tra từ có tạo được từ các ô kề nhau (4 hướng), mỗi ô dùng tối đa một lần.</p>`,
    examples: [{ input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"', output: "True" }],
    constraints: ["1 ≤ m, n ≤ 6", "1 ≤ len(word) ≤ 15"],
    hints: ["DFS từ mỗi ô khớp ký tự đầu.", "Đánh dấu tạm ô đang đi (ví dụ đổi thành '#') rồi khôi phục khi quay lui."],
    starter: String.raw`def exist(board, word):
    pass`,
    solution: String.raw`def exist(board, word):
    m, n = len(board), len(board[0])
    def dfs(i, j, k):
        if k == len(word):
            return True
        if not (0 <= i < m and 0 <= j < n) or board[i][j] != word[k]:
            return False
        tmp, board[i][j] = board[i][j], '#'
        found = dfs(i+1, j, k+1) or dfs(i-1, j, k+1) or dfs(i, j+1, k+1) or dfs(i, j-1, k+1)
        board[i][j] = tmp
        return found
    return any(dfs(i, j, 0) for i in range(m) for j in range(n))`,
    explanation: `<p>Backtracking trên lưới. Tối ưu: đếm ký tự trước để loại sớm; đảo ngược word nếu ký tự cuối hiếm hơn.</p>`,
    complexity: { time: "O(m·n·4^L)", space: "O(L)" },
    tests: [
      { call: 'exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED")', expected: "True" },
      { call: 'exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "SEE")', expected: "True" },
      { call: 'exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCB")', expected: "False" },
    ],
  });

  P({
    id: "daily-temperatures", title: "Daily Temperatures", vi: "Nhiệt độ hằng ngày",
    tags: ["stack", "monotonic-stack"],
    desc: `<p>Với mỗi ngày i, cần đợi bao nhiêu ngày để có nhiệt độ <b>cao hơn</b>? Không có thì 0.</p>`,
    examples: [{ input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]" }],
    constraints: ["1 ≤ n ≤ 10^5"],
    hints: ["Stack lưu chỉ số các ngày chưa tìm được ngày ấm hơn (nhiệt độ giảm dần).", "Gặp ngày ấm hơn đỉnh stack → pop và ghi đáp án."],
    starter: String.raw`def dailyTemperatures(temperatures):
    pass`,
    solution: String.raw`def dailyTemperatures(temperatures):
    ans = [0] * len(temperatures)
    stack = []
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            j = stack.pop()
            ans[j] = i - j
        stack.append(i)
    return ans`,
    explanation: `<p><b>Monotonic stack</b> — mẫu "next greater element". Mỗi chỉ số vào/ra stack đúng một lần → O(n).</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "dailyTemperatures([73,74,75,71,69,72,76,73])", expected: "[1,1,4,2,1,1,0,0]" },
      { call: "dailyTemperatures([30,40,50,60])", expected: "[1,1,1,0]" },
      { call: "dailyTemperatures([30,60,90])", expected: "[1,1,0]" },
    ],
  });

  P({
    id: "subarray-sum-equals-k", title: "Subarray Sum Equals K", vi: "Số mảng con có tổng bằng K",
    tags: ["prefix-sum", "hash"],
    desc: `<p>Đếm số mảng con <b>liên tiếp</b> có tổng bằng <code>k</code>. Mảng có thể chứa số âm.</p>`,
    examples: [{ input: "nums = [1,1,1], k = 2", output: "2" }],
    constraints: ["1 ≤ n ≤ 2·10^4"],
    hints: ["sum(i..j) = prefix[j] - prefix[i-1].", "Đếm số prefix trước đó bằng prefix_hiện_tại - k bằng hash map.", "Vì có số âm nên sliding window KHÔNG dùng được."],
    starter: String.raw`def subarraySum(nums, k):
    pass`,
    solution: String.raw`from collections import defaultdict

def subarraySum(nums, k):
    count = defaultdict(int)
    count[0] = 1
    s = res = 0
    for x in nums:
        s += x
        res += count[s - k]
        count[s] += 1
    return res`,
    explanation: `<p>Prefix sum + hash map. Khởi tạo <code>count[0] = 1</code> để tính mảng con bắt đầu từ đầu mảng.</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "subarraySum([1,1,1], 2)", expected: "2" },
      { call: "subarraySum([1,2,3], 3)", expected: "2" },
      { call: "subarraySum([1,-1,0], 0)", expected: "3" },
    ],
  });

  P({
    id: "rotting-oranges", title: "Rotting Oranges", vi: "Cam bị thối",
    tags: ["bfs", "matrix", "graph"],
    desc: `<p>Lưới: 0 = trống, 1 = cam tươi, 2 = cam thối. Mỗi phút, cam tươi kề (4 hướng) cam thối sẽ bị thối. Trả về số phút tối thiểu để không còn cam tươi, không thể thì -1.</p>`,
    examples: [{ input: "grid = [[2,1,1],[1,1,0],[0,1,1]]", output: "4" }],
    constraints: ["1 ≤ m, n ≤ 10"],
    hints: ["BFS đa nguồn: đưa mọi cam thối vào queue cùng lúc.", "Mỗi tầng BFS = 1 phút."],
    starter: String.raw`def orangesRotting(grid):
    pass`,
    solution: String.raw`from collections import deque

def orangesRotting(grid):
    m, n = len(grid), len(grid[0])
    q = deque()
    fresh = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] == 2:
                q.append((i, j))
            elif grid[i][j] == 1:
                fresh += 1
    minutes = 0
    while q and fresh:
        for _ in range(len(q)):
            x, y = q.popleft()
            for a, b in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                if 0 <= a < m and 0 <= b < n and grid[a][b] == 1:
                    grid[a][b] = 2
                    fresh -= 1
                    q.append((a, b))
        minutes += 1
    return minutes if fresh == 0 else -1`,
    explanation: `<p><b>Multi-source BFS</b>: khoảng cách ngắn nhất từ tập nguồn. Mẫu tương tự: walls and gates, 01 matrix.</p>`,
    complexity: { time: "O(m·n)", space: "O(m·n)" },
    tests: [
      { call: "orangesRotting([[2,1,1],[1,1,0],[0,1,1]])", expected: "4" },
      { call: "orangesRotting([[2,1,1],[0,1,1],[1,0,1]])", expected: "-1" },
      { call: "orangesRotting([[0,2]])", expected: "0" },
    ],
  });

  P({
    id: "implement-trie", title: "Implement Trie (Prefix Tree)", vi: "Cài đặt Trie (cây tiền tố)",
    tags: ["trie", "design", "string"],
    desc: `<p>Cài đặt lớp <code>Trie</code> với <code>insert(word)</code>, <code>search(word)</code> (khớp toàn bộ từ) và <code>startsWith(prefix)</code>.</p>`,
    examples: [{ input: '["Trie","insert","search","search","startsWith","insert","search"]\n[[],["apple"],["apple"],["app"],["app"],["app"],["app"]]', output: "[None,None,True,False,True,None,True]" }],
    constraints: ["1 ≤ len(word) ≤ 2000"],
    hints: ["Mỗi nút: dict children + cờ is_end."],
    starter: String.raw`class Trie:
    def __init__(self):
        pass

    def insert(self, word):
        pass

    def search(self, word):
        pass

    def startsWith(self, prefix):
        pass`,
    solution: String.raw`class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node['$'] = True

    def _walk(self, s):
        node = self.root
        for ch in s:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return node is not None and '$' in node

    def startsWith(self, prefix):
        return self._walk(prefix) is not None`,
    explanation: `<p>Ứng dụng: autocomplete, kiểm tra chính tả, tokenizer (tìm token dài nhất khớp). Độ phức tạp mỗi thao tác O(L).</p>`,
    complexity: { time: "O(L) mỗi thao tác", space: "O(tổng ký tự)" },
    tests: [
      { call: 'run_ops(Trie, ["Trie","insert","search","search","startsWith","insert","search"], [[],["apple"],["apple"],["app"],["app"],["app"],["app"]])', expected: "[None,None,True,False,True,None,True]" },
      { call: 'run_ops(Trie, ["Trie","insert","startsWith","search"], [[],["ab"],["abc"],["a"]])', expected: "[None,None,False,False]" },
    ],
  });

  P({
    id: "maximum-subarray", title: "Maximum Subarray", vi: "Mảng con có tổng lớn nhất",
    tags: ["dp", "array", "greedy"],
    desc: `<p>Tìm mảng con liên tiếp (ít nhất 1 phần tử) có tổng lớn nhất, trả về tổng đó.</p>`,
    examples: [{ input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explain: "[4,-1,2,1]" }],
    constraints: ["1 ≤ n ≤ 10^5"],
    hints: ["Tại mỗi vị trí: nối tiếp mảng con trước, hay bắt đầu lại?", "Thuật toán Kadane."],
    starter: String.raw`def maxSubArray(nums):
    pass`,
    solution: String.raw`def maxSubArray(nums):
    cur = best = nums[0]
    for x in nums[1:]:
        cur = max(x, cur + x)
        best = max(best, cur)
    return best`,
    explanation: `<p><b>Kadane:</b> <code>cur</code> = tổng lớn nhất của mảng con kết thúc tại i. Chú ý trường hợp toàn số âm.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "maxSubArray([-2,1,-3,4,-1,2,1,-5,4])", expected: "6" },
      { call: "maxSubArray([1])", expected: "1" },
      { call: "maxSubArray([5,4,-1,7,8])", expected: "23" },
      { call: "maxSubArray([-3,-1,-2])", expected: "-1" },
    ],
  });

  P({
    id: "house-robber", title: "House Robber", vi: "Kẻ trộm nhà",
    tags: ["dp"],
    desc: `<p>Mỗi nhà có <code>nums[i]</code> tiền. Không được lấy hai nhà liền kề. Tổng tiền lớn nhất lấy được?</p>`,
    examples: [{ input: "nums = [2,7,9,3,1]", output: "12", explain: "2 + 9 + 1" }],
    constraints: ["1 ≤ n ≤ 100"],
    hints: ["dp[i] = max(dp[i-1], dp[i-2] + nums[i])."],
    starter: String.raw`def rob(nums):
    pass`,
    solution: String.raw`def rob(nums):
    prev, cur = 0, 0
    for x in nums:
        prev, cur = cur, max(cur, prev + x)
    return cur`,
    explanation: `<p>Mỗi nhà: lấy (cộng với kết quả tới i-2) hoặc bỏ (giữ kết quả tới i-1). Follow-up: nhà xếp vòng tròn (House Robber II).</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "rob([1,2,3,1])", expected: "4" },
      { call: "rob([2,7,9,3,1])", expected: "12" },
      { call: "rob([2,1,1,2])", expected: "4" },
    ],
  });

  P({
    id: "decode-string", title: "Decode String", vi: "Giải mã chuỗi",
    tags: ["stack", "string"],
    desc: `<p>Giải mã chuỗi theo quy tắc <code>k[chuỗi]</code> = lặp chuỗi k lần. Có thể lồng nhau.</p>`,
    examples: [{ input: 's = "3[a2[c]]"', output: '"accaccacc"' }],
    constraints: ["1 ≤ len(s) ≤ 30", "k ≤ 300"],
    hints: ["Gặp '[': đẩy (chuỗi hiện tại, số k) vào stack.", "Gặp ']': lấy ra và ghép: prev + cur * k.", "Số k có thể nhiều chữ số."],
    starter: String.raw`def decodeString(s):
    pass`,
    solution: String.raw`def decodeString(s):
    stack = []
    cur, k = "", 0
    for ch in s:
        if ch.isdigit():
            k = k * 10 + int(ch)
        elif ch == '[':
            stack.append((cur, k))
            cur, k = "", 0
        elif ch == ']':
            prev, times = stack.pop()
            cur = prev + cur * times
        else:
            cur += ch
    return cur`,
    explanation: `<p>Stack lưu ngữ cảnh khi vào một cặp ngoặc mới — mẫu chung cho bài "biểu thức lồng nhau" (calculator, parse JSON đơn giản…).</p>`,
    complexity: { time: "O(độ dài output)", space: "O(n)" },
    tests: [
      { call: 'decodeString("3[a]2[bc]")', expected: '"aaabcbc"' },
      { call: 'decodeString("3[a2[c]]")', expected: '"accaccacc"' },
      { call: 'decodeString("2[abc]3[cd]ef")', expected: '"abcabccdcdcdef"' },
      { call: 'decodeString("10[a]")', expected: '"aaaaaaaaaa"' },
    ],
  });

  P({
    id: "koko-eating-bananas", title: "Koko Eating Bananas", vi: "Koko ăn chuối (binary search đáp án)",
    tags: ["binary-search"],
    desc: `<p>Có các đống chuối <code>piles</code>. Mỗi giờ Koko chọn một đống, ăn tối đa <code>k</code> quả (đống ít hơn k thì ăn hết và nghỉ hết giờ đó). Tìm k nhỏ nhất để ăn hết trong <code>h</code> giờ.</p>`,
    examples: [{ input: "piles = [3,6,7,11], h = 8", output: "4" }],
    constraints: ["len(piles) ≤ h ≤ 10^9", "1 ≤ piles[i] ≤ 10^9"],
    hints: ["Nếu tốc độ k đủ thì mọi tốc độ > k cũng đủ → tính đơn điệu.", "Binary search trên k ∈ [1, max(piles)]."],
    starter: String.raw`def minEatingSpeed(piles, h):
    pass`,
    solution: String.raw`def minEatingSpeed(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        k = (lo + hi) // 2
        hours = sum((p + k - 1) // k for p in piles)
        if hours <= h:
            hi = k
        else:
            lo = k + 1
    return lo`,
    explanation: `<p><b>Binary search on answer</b>: khi đáp án có tính đơn điệu (đủ/không đủ). Mẫu dùng cho: ship within D days, split array largest sum…</p>`,
    complexity: { time: "O(n log max)", space: "O(1)" },
    tests: [
      { call: "minEatingSpeed([3,6,7,11], 8)", expected: "4" },
      { call: "minEatingSpeed([30,11,23,4,20], 5)", expected: "30" },
      { call: "minEatingSpeed([30,11,23,4,20], 6)", expected: "23" },
    ],
  });

  P({
    id: "network-delay-time", title: "Network Delay Time", vi: "Thời gian lan truyền mạng (Dijkstra)",
    tags: ["graph", "heap", "shortest-path"],
    desc: `<p>Có n nút (1..n), <code>times[i] = [u, v, w]</code> là cạnh có hướng từ u tới v mất w thời gian. Gửi tín hiệu từ nút <code>k</code>. Sau bao lâu mọi nút nhận được? Không thể thì -1.</p>`,
    examples: [{ input: "times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2", output: "2" }],
    constraints: ["1 ≤ n ≤ 100", "w ≥ 0"],
    hints: ["Đường đi ngắn nhất từ một nguồn, trọng số không âm → Dijkstra.", "Đáp án = max khoảng cách ngắn nhất."],
    starter: String.raw`def networkDelayTime(times, n, k):
    pass`,
    solution: String.raw`import heapq
from collections import defaultdict

def networkDelayTime(times, n, k):
    adj = defaultdict(list)
    for u, v, w in times:
        adj[u].append((v, w))
    dist = {}
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        for v, w in adj[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))
    return max(dist.values()) if len(dist) == n else -1`,
    explanation: `<p>Dijkstra với min-heap (lazy deletion). Trọng số âm → Bellman-Ford. Không trọng số → BFS.</p>`,
    complexity: { time: "O(E log V)", space: "O(V + E)" },
    tests: [
      { call: "networkDelayTime([[2,1,1],[2,3,1],[3,4,1]], 4, 2)", expected: "2" },
      { call: "networkDelayTime([[1,2,1]], 2, 1)", expected: "1" },
      { call: "networkDelayTime([[1,2,1]], 2, 2)", expected: "-1" },
      { call: "networkDelayTime([[1,2,4],[1,3,1],[3,2,1]], 3, 1)", expected: "2" },
    ],
  });

  P({
    id: "number-of-provinces", title: "Number of Provinces", vi: "Số tỉnh (Union-Find)",
    tags: ["union-find", "graph", "dfs"],
    desc: `<p>Ma trận <code>isConnected[i][j] = 1</code> nếu thành phố i, j nối trực tiếp. Một "tỉnh" là một nhóm thành phố liên thông. Đếm số tỉnh.</p>`,
    examples: [{ input: "isConnected = [[1,1,0],[1,1,0],[0,0,1]]", output: "2" }],
    constraints: ["1 ≤ n ≤ 200"],
    hints: ["Đếm thành phần liên thông.", "Union-Find: ban đầu n nhóm, mỗi lần union thành công giảm 1."],
    starter: String.raw`def findCircleNum(isConnected):
    pass`,
    solution: String.raw`def findCircleNum(isConnected):
    n = len(isConnected)
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]  # path compression
            x = parent[x]
        return x
    groups = n
    for i in range(n):
        for j in range(i + 1, n):
            if isConnected[i][j]:
                ri, rj = find(i), find(j)
                if ri != rj:
                    parent[ri] = rj
                    groups -= 1
    return groups`,
    explanation: `<p><b>Union-Find (Disjoint Set Union)</b> với nén đường đi (+ union by rank) gần như O(1) mỗi thao tác. Dùng cho: phát hiện chu trình đồ thị vô hướng, Kruskal MST, gom nhóm.</p>`,
    complexity: { time: "O(n² · α(n))", space: "O(n)" },
    tests: [
      { call: "findCircleNum([[1,1,0],[1,1,0],[0,0,1]])", expected: "2" },
      { call: "findCircleNum([[1,0,0],[0,1,0],[0,0,1]])", expected: "3" },
      { call: "findCircleNum([[1,0,0,1],[0,1,1,0],[0,1,1,1],[1,0,1,1]])", expected: "1" },
    ],
  });

  P({
    id: "longest-palindromic-substring", title: "Longest Palindromic Substring", vi: "Chuỗi con đối xứng dài nhất",
    tags: ["string", "two-pointers", "dp"],
    desc: `<p>Trả về chuỗi con đối xứng dài nhất trong <code>s</code>. Nếu có nhiều đáp án cùng độ dài, trả về cái xuất hiện <b>đầu tiên</b>.</p>`,
    examples: [{ input: 's = "babad"', output: '"bab"' }, { input: 's = "cbbd"', output: '"bb"' }],
    constraints: ["1 ≤ len(s) ≤ 1000"],
    hints: ["Mở rộng từ tâm: có 2n-1 tâm (ký tự hoặc giữa hai ký tự)."],
    starter: String.raw`def longestPalindrome(s):
    pass`,
    solution: String.raw`def longestPalindrome(s):
    best_l, best_r = 0, 0
    def expand(l, r):
        while l >= 0 and r < len(s) and s[l] == s[r]:
            l, r = l - 1, r + 1
        return l + 1, r - 1
    for i in range(len(s)):
        for l, r in (expand(i, i), expand(i, i + 1)):
            if r - l > best_r - best_l:
                best_l, best_r = l, r
    return s[best_l:best_r + 1]`,
    explanation: `<p>Expand around center O(n²), bộ nhớ O(1). DP O(n²) bộ nhớ O(n²). Manacher O(n) — chỉ cần biết tên.</p>`,
    complexity: { time: "O(n²)", space: "O(1)" },
    tests: [
      { call: 'longestPalindrome("babad")', expected: '"bab"' },
      { call: 'longestPalindrome("cbbd")', expected: '"bb"' },
      { call: 'longestPalindrome("a")', expected: '"a"' },
      { call: 'longestPalindrome("forgeeksskeegfor")', expected: '"geeksskeeg"' },
    ],
  });

  P({
    id: "unique-paths", title: "Unique Paths", vi: "Số đường đi trên lưới",
    tags: ["dp", "math", "matrix"],
    desc: `<p>Robot ở góc trên-trái lưới m×n, chỉ đi sang phải hoặc xuống. Có bao nhiêu đường tới góc dưới-phải?</p>`,
    examples: [{ input: "m = 3, n = 7", output: "28" }],
    constraints: ["1 ≤ m, n ≤ 100"],
    hints: ["dp[i][j] = dp[i-1][j] + dp[i][j-1].", "Chỉ cần một hàng → O(n) bộ nhớ. Hoặc tổ hợp C(m+n-2, m-1)."],
    starter: String.raw`def uniquePaths(m, n):
    pass`,
    solution: String.raw`def uniquePaths(m, n):
    row = [1] * n
    for _ in range(1, m):
        for j in range(1, n):
            row[j] += row[j - 1]
    return row[-1]`,
    explanation: `<p>DP 2D tối ưu xuống 1D. Biến thể: có chướng ngại vật, có chi phí (minimum path sum).</p>`,
    complexity: { time: "O(m·n)", space: "O(n)" },
    tests: [
      { call: "uniquePaths(3, 7)", expected: "28" },
      { call: "uniquePaths(3, 2)", expected: "3" },
      { call: "uniquePaths(1, 1)", expected: "1" },
      { call: "uniquePaths(10, 10)", expected: "48620" },
    ],
  });

  P({
    id: "word-break", title: "Word Break", vi: "Tách từ",
    tags: ["dp", "string", "trie"],
    desc: `<p>Kiểm tra chuỗi <code>s</code> có thể tách thành dãy các từ trong <code>wordDict</code> (mỗi từ dùng nhiều lần) không.</p>`,
    examples: [{ input: 's = "leetcode", wordDict = ["leet","code"]', output: "True" }],
    constraints: ["1 ≤ len(s) ≤ 300"],
    hints: ["dp[i] = True nếu s[:i] tách được.", "dp[i] = OR(dp[j] and s[j:i] in dict)."],
    starter: String.raw`def wordBreak(s, wordDict):
    pass`,
    solution: String.raw`def wordBreak(s, wordDict):
    words = set(wordDict)
    maxlen = max(map(len, words))
    dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(max(0, i - maxlen), i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]`,
    explanation: `<p>Giới hạn j bằng độ dài từ dài nhất giúp chạy nhanh hơn. Liên hệ: tokenization / word segmentation (tiếng Việt, tiếng Trung).</p>`,
    complexity: { time: "O(n · L)", space: "O(n)" },
    tests: [
      { call: 'wordBreak("leetcode", ["leet","code"])', expected: "True" },
      { call: 'wordBreak("applepenapple", ["apple","pen"])', expected: "True" },
      { call: 'wordBreak("catsandog", ["cats","dog","sand","and","cat"])', expected: "False" },
    ],
  });

  P({
    id: "meeting-rooms-ii", title: "Meeting Rooms II", vi: "Số phòng họp tối thiểu",
    tags: ["intervals", "heap", "sorting"],
    desc: `<p>Cho các cuộc họp <code>[start, end)</code>. Cần tối thiểu bao nhiêu phòng để tổ chức tất cả?</p>`,
    examples: [{ input: "intervals = [[0,30],[5,10],[15,20]]", output: "2" }],
    constraints: ["1 ≤ n ≤ 10^4"],
    hints: ["Sắp xếp theo giờ bắt đầu; min-heap lưu giờ kết thúc các phòng đang dùng.", "Hoặc: tách start/end, sweep line."],
    starter: String.raw`def minMeetingRooms(intervals):
    pass`,
    solution: String.raw`import heapq

def minMeetingRooms(intervals):
    intervals.sort()
    ends = []
    for s, e in intervals:
        if ends and ends[0] <= s:
            heapq.heapreplace(ends, e)
        else:
            heapq.heappush(ends, e)
    return len(ends)`,
    explanation: `<p>Heap chứa giờ kết thúc; nếu phòng kết thúc sớm nhất đã trống thì tái sử dụng. Đây là bài lập lịch tài nguyên — tương tự cấp phát GPU cho job.</p>`,
    complexity: { time: "O(n log n)", space: "O(n)" },
    tests: [
      { call: "minMeetingRooms([[0,30],[5,10],[15,20]])", expected: "2" },
      { call: "minMeetingRooms([[7,10],[2,4]])", expected: "1" },
      { call: "minMeetingRooms([[1,5],[2,6],[3,7],[5,8]])", expected: "3" },
    ],
  });
})();
