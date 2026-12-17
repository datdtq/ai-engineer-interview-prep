// Bilingual content: algorithm patterns, AI theory questions, interview trends.
// Each text field is { en, vi }.
window.PATTERNS = [
  {
    id: "complexity", tags: [],
    name: { en: "Big-O & how to analyze", vi: "Big-O & cách phân tích" },
    signals: {
      en: ["Always state time + space complexity after presenting your idea.", "Estimate from constraints: n ≤ 10^5 → need O(n log n) or better; n ≤ 20 → O(2^n) can work; n ≤ 500 → O(n³) is fine."],
      vi: ["Luôn nói độ phức tạp thời gian + bộ nhớ sau khi trình bày ý tưởng.", "Ước lượng theo ràng buộc: n ≤ 10^5 → cần O(n log n) hoặc tốt hơn; n ≤ 20 → có thể O(2^n); n ≤ 500 → O(n³) được."],
    },
    code: String.raw`# Constraint → acceptable complexity (~10^8 simple ops/second)
# n ≤ 12        O(n!)         permutations
# n ≤ 25        O(2^n)        subsets, bitmask
# n ≤ 500       O(n^3)        3D DP, Floyd–Warshall
# n ≤ 5000      O(n^2)        2D DP
# n ≤ 10^6      O(n log n)    sort, heap, binary search
# n ≤ 10^8      O(n)          single pass
# larger        O(log n)/O(1) formula, binary search`,
    notes: {
      en: "Python costs to remember: list.append/pop() O(1), list.pop(0)/insert(0) O(n) → use deque; x in set/dict O(1) average; sorted O(n log n); heapq push/pop O(log n); strings are immutable → concatenating in a loop is O(n²), use ''.join.",
      vi: "Các thao tác Python cần nhớ: list.append/pop() O(1), list.pop(0)/insert(0) O(n) → dùng deque; x in set/dict O(1) trung bình; sorted O(n log n); heapq push/pop O(log n); chuỗi bất biến → nối chuỗi trong vòng lặp là O(n²), dùng ''.join.",
    },
  },
  {
    id: "hash", tags: ["hash"],
    name: { en: "Hash Map / Hash Set", vi: "Hash Map / Hash Set" },
    signals: {
      en: ["Need a fast 'have I seen this?' lookup.", "Count frequencies, group by key.", "Find a pair / complement (two sum)."],
      vi: ["Cần tra cứu 'đã thấy chưa' nhanh.", "Đếm tần suất, nhóm theo khóa.", "Tìm cặp/phần bù (two sum)."],
    },
    code: String.raw`from collections import Counter, defaultdict
cnt = Counter(nums)                 # frequency count
groups = defaultdict(list)          # group by key
seen = {}                           # value -> index
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i`,
    notes: {
      en: "Dict keys must be hashable: use a tuple instead of a list. O(1) average, O(n) worst case.",
      vi: "Khóa của dict phải hashable: dùng tuple thay vì list. Trung bình O(1), xấu nhất O(n).",
    },
  },
  {
    id: "two-pointers", tags: ["two-pointers"],
    name: { en: "Two Pointers", vi: "Hai con trỏ (Two Pointers)" },
    signals: {
      en: ["Sorted array, find a pair/triplet satisfying a condition.", "Palindrome checks, in-place reversal.", "Merge two sorted arrays; slow/fast pointers on a linked list."],
      vi: ["Mảng đã sắp xếp, tìm cặp/bộ ba thỏa điều kiện.", "Kiểm tra palindrome, đảo ngược tại chỗ.", "Gộp hai mảng đã sắp xếp; con trỏ nhanh/chậm trên linked list."],
    },
    code: String.raw`l, r = 0, len(a) - 1
while l < r:
    s = a[l] + a[r]
    if s == target:
        return [l, r]
    if s < target:
        l += 1
    else:
        r -= 1`,
    notes: {
      en: "Variants: read/write pointers to filter an array in place, and slow/fast pointers to detect cycles or find the middle of a linked list.",
      vi: "Biến thể đọc/ghi (read/write pointer) để lọc mảng tại chỗ, và slow/fast để tìm chu trình, điểm giữa linked list.",
    },
  },
  {
    id: "sliding-window", tags: ["sliding-window"],
    name: { en: "Sliding Window", vi: "Cửa sổ trượt (Sliding Window)" },
    signals: {
      en: ["Longest / shortest / valid CONTIGUOUS subarray or substring.", "The condition is monotonic as the window grows/shrinks (usually non-negative numbers)."],
      vi: ["Mảng con / chuỗi con LIÊN TIẾP dài nhất / ngắn nhất / thỏa điều kiện.", "Điều kiện có tính đơn điệu khi mở rộng/co cửa sổ (thường là số không âm)."],
    },
    code: String.raw`l = 0
state = {}
best = 0
for r, x in enumerate(arr):
    # 1) add arr[r] to state
    while not valid(state):
        # 2) remove arr[l] from state
        l += 1
    best = max(best, r - l + 1)   # 3) update the answer`,
    notes: {
      en: "If the array has negative numbers (sum is not monotonic), sliding window usually fails → use prefix sum + hash map.",
      vi: "Nếu mảng có số âm (tổng không đơn điệu) thì sliding window thường sai → dùng prefix sum + hash map.",
    },
  },
  {
    id: "prefix-sum", tags: ["prefix-sum"],
    name: { en: "Prefix Sum", vi: "Tổng tiền tố (Prefix Sum)" },
    signals: {
      en: ["Many range-sum queries [i, j].", "Count subarrays with sum = k (with negatives)."],
      vi: ["Nhiều truy vấn tổng đoạn [i, j].", "Đếm mảng con có tổng = k (có số âm)."],
    },
    code: String.raw`prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
# sum(nums[i..j]) = prefix[j+1] - prefix[i]`,
    notes: {
      en: "Extensions: 2D prefix sums for rectangle sums, prefix XOR, difference arrays for range updates.",
      vi: "Mở rộng: prefix 2D cho tổng hình chữ nhật, prefix XOR, difference array cho cập nhật đoạn.",
    },
  },
  {
    id: "binary-search", tags: ["binary-search"],
    name: { en: "Binary Search", vi: "Tìm kiếm nhị phân" },
    signals: {
      en: ["Sorted or 'almost' sorted (rotated) data.", "The problem asks for O(log n).", "Find the min/max value satisfying a monotonic condition (binary search on the answer)."],
      vi: ["Dữ liệu đã sắp xếp hoặc 'gần như' sắp xếp (bị xoay).", "Đề yêu cầu O(log n).", "Tìm giá trị nhỏ nhất/lớn nhất thỏa điều kiện đơn điệu (binary search on answer)."],
    },
    code: String.raw`# Find the smallest x in [lo, hi] with ok(x) == True
lo, hi = LO, HI
while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid):
        hi = mid
    else:
        lo = mid + 1
return lo
# Python: bisect_left(a, x), bisect_right(a, x)`,
    notes: {
      en: "Common bug: infinite loop from setting lo = mid. Learn one template and use it consistently.",
      vi: "Lỗi hay gặp: lặp vô hạn do cập nhật lo = mid. Thuộc một template và dùng nhất quán.",
    },
  },
  {
    id: "stack", tags: ["stack", "monotonic-stack", "monotonic-queue"],
    name: { en: "Stack & Monotonic Stack", vi: "Stack & Monotonic Stack" },
    signals: {
      en: ["Matching brackets, nested expressions, undo.", "'Nearest greater / smaller element' to the left/right.", "Max/min of a sliding window (monotonic deque)."],
      vi: ["Cặp ngoặc, biểu thức lồng nhau, undo.", "'Phần tử lớn hơn / nhỏ hơn gần nhất' bên trái/phải.", "Max/min của cửa sổ trượt (monotonic deque)."],
    },
    code: String.raw`# Next greater element
res = [-1] * len(a)
stack = []                    # indices, values decreasing
for i, x in enumerate(a):
    while stack and a[stack[-1]] < x:
        res[stack.pop()] = x
    stack.append(i)`,
    notes: {
      en: "Each element is pushed/popped exactly once → O(n) despite the nested while loop.",
      vi: "Mỗi phần tử vào/ra stack đúng một lần → O(n) dù có vòng while lồng.",
    },
  },
  {
    id: "linked-list", tags: ["linked-list"],
    name: { en: "Linked List", vi: "Linked List" },
    signals: {
      en: ["Reverse, merge, find the middle, detect a cycle.", "Design structures with O(1) insert/delete (LRU)."],
      vi: ["Đảo ngược, trộn, tìm giữa, phát hiện chu trình.", "Thiết kế cấu trúc O(1) chèn/xóa (LRU)."],
    },
    code: String.raw`dummy = ListNode(0, head)     # avoids special-casing the head
slow = fast = head
while fast and fast.next:       # slow stops at the middle
    slow, fast = slow.next, fast.next.next
prev = None                     # reverse
while head:
    head.next, prev, head = prev, head, head.next`,
    notes: {
      en: "Draw it on paper before coding. Test empty list, 1 node, 2 nodes.",
      vi: "Vẽ ra giấy trước khi code. Kiểm tra list rỗng, 1 nút, 2 nút.",
    },
  },
  {
    id: "tree", tags: ["tree", "bst", "dfs", "bfs"],
    name: { en: "Trees: DFS & BFS", vi: "Cây: DFS & BFS" },
    signals: {
      en: ["Pre/in/post-order or level-order traversal.", "Height, diameter, paths.", "BST: in-order gives sorted order."],
      vi: ["Duyệt tiền/trung/hậu thứ tự, theo tầng.", "Tính chiều cao, đường kính, đường đi.", "BST: in-order cho dãy tăng dần."],
    },
    code: String.raw`def dfs(node):
    if not node:
        return 0
    l, r = dfs(node.left), dfs(node.right)
    # update a global answer from l, r if needed
    return 1 + max(l, r)

from collections import deque
q = deque([root])
while q:
    for _ in range(len(q)):     # process one full level
        node = q.popleft()
        for ch in (node.left, node.right):
            if ch: q.append(ch)`,
    notes: {
      en: "Python's recursion limit is ~1000: skewed trees may need an explicit stack or sys.setrecursionlimit.",
      vi: "Python giới hạn đệ quy ~1000 tầng: cây lệch có thể cần duyệt bằng stack hoặc sys.setrecursionlimit.",
    },
  },
  {
    id: "graph", tags: ["graph", "topological-sort", "matrix"],
    name: { en: "Graphs: BFS / DFS / Topological sort", vi: "Đồ thị: BFS / DFS / Topo sort" },
    signals: {
      en: ["2D grids (islands, flood fill), dependencies, networks.", "Shortest path, unweighted → BFS.", "Dependency order / directed cycle detection → topological sort."],
      vi: ["Lưới 2D (đảo, loang), quan hệ phụ thuộc, mạng lưới.", "Đường ngắn nhất không trọng số → BFS.", "Thứ tự phụ thuộc / phát hiện chu trình có hướng → topo sort."],
    },
    code: String.raw`from collections import deque, defaultdict
adj = defaultdict(list)
indeg = [0] * n
for a, b in edges:              # b -> a
    adj[b].append(a); indeg[a] += 1
q = deque(i for i in range(n) if indeg[i] == 0)
order = []
while q:
    u = q.popleft(); order.append(u)
    for v in adj[u]:
        indeg[v] -= 1
        if indeg[v] == 0: q.append(v)
has_cycle = len(order) < n`,
    notes: {
      en: "Mark visited when PUSHING onto the queue. Grid directions: ((1,0),(-1,0),(0,1),(0,-1)).",
      vi: "Đánh dấu visited khi ĐƯA VÀO queue. Lưới: hướng di chuyển ((1,0),(-1,0),(0,1),(0,-1)).",
    },
  },
  {
    id: "shortest-path", tags: ["shortest-path"],
    name: { en: "Shortest Path (Dijkstra)", vi: "Đường đi ngắn nhất (Dijkstra)" },
    signals: {
      en: ["Weighted graph with non-negative weights.", "Minimum cost, propagation time."],
      vi: ["Đồ thị có trọng số không âm.", "Chi phí nhỏ nhất, thời gian lan truyền."],
    },
    code: String.raw`import heapq
dist = {}
heap = [(0, src)]
while heap:
    d, u = heapq.heappop(heap)
    if u in dist: continue
    dist[u] = d
    for v, w in adj[u]:
        if v not in dist:
            heapq.heappush(heap, (d + w, v))`,
    notes: {
      en: "Negative weights → Bellman-Ford O(VE). All pairs → Floyd–Warshall O(V³). 0/1 weights → BFS with a deque (0-1 BFS).",
      vi: "Trọng số âm → Bellman-Ford O(VE). Mọi cặp → Floyd–Warshall O(V³). Trọng số 0/1 → BFS với deque (0-1 BFS).",
    },
  },
  {
    id: "union-find", tags: ["union-find"],
    name: { en: "Union-Find (DSU)", vi: "Union-Find (DSU)" },
    signals: {
      en: ["Dynamic grouping, number of connected components.", "Cycle detection in undirected graphs, Kruskal's MST."],
      vi: ["Gom nhóm động, số thành phần liên thông.", "Phát hiện chu trình đồ thị vô hướng, Kruskal MST."],
    },
    code: String.raw`parent = list(range(n)); rank = [0] * n
def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb: return False
    if rank[ra] < rank[rb]: ra, rb = rb, ra
    parent[rb] = ra
    rank[ra] += rank[ra] == rank[rb]
    return True`,
    notes: {
      en: "Path compression + union by rank → nearly O(1) per operation (α(n)).",
      vi: "Nén đường đi + union by rank → gần như O(1) (α(n)).",
    },
  },
  {
    id: "heap", tags: ["heap", "quickselect"],
    name: { en: "Heap / Priority Queue", vi: "Heap / Priority Queue" },
    signals: {
      en: ["Top-K, K-th largest/smallest.", "Merge K sorted streams.", "Scheduling, running median."],
      vi: ["Top-K, phần tử lớn/nhỏ thứ K.", "Trộn K luồng đã sắp xếp.", "Lập lịch, trung vị luồng dữ liệu."],
    },
    code: String.raw`import heapq
heap = []
for x in nums:                  # keep the k largest elements
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
# max-heap: push -x
# comparing objects: push a tuple (priority, tie_breaker, obj)`,
    notes: {
      en: "heapq.nlargest/nsmallest are handy for top-k. heapify is O(n).",
      vi: "heapq.nlargest/nsmallest tiện cho top-k. heapify là O(n).",
    },
  },
  {
    id: "intervals", tags: ["intervals", "sorting"],
    name: { en: "Intervals", vi: "Khoảng (Intervals)" },
    signals: {
      en: ["Merge or insert intervals, count overlaps, meeting rooms."],
      vi: ["Gộp, chèn khoảng, đếm chồng lấn, lịch họp."],
    },
    code: String.raw`intervals.sort()
res = []
for s, e in intervals:
    if res and s <= res[-1][1]:
        res[-1][1] = max(res[-1][1], e)
    else:
        res.append([s, e])`,
    notes: {
      en: "Sweep line: split into events (t, +1) and (t, -1), sort, then accumulate.",
      vi: "Sweep line: tách thành sự kiện (t, +1) và (t, -1), sắp xếp rồi cộng dồn.",
    },
  },
  {
    id: "backtracking", tags: ["backtracking", "recursion"],
    name: { en: "Backtracking", vi: "Quay lui (Backtracking)" },
    signals: {
      en: ["Enumerate ALL subsets / permutations / combinations / placements.", "Small n (≤ 20)."],
      vi: ["Liệt kê MỌI tập con / hoán vị / tổ hợp / cách đặt.", "n nhỏ (≤ 20)."],
    },
    code: String.raw`res, path = [], []
def bt(start):
    if is_solution(path):
        res.append(path[:])      # copy it!
    for i in range(start, len(choices)):
        if not valid(choices[i]): continue
        path.append(choices[i])  # choose
        bt(i + 1)                # use i if reuse is allowed
        path.pop()               # un-choose`,
    notes: {
      en: "Prune early by sorting. Skip duplicates: sort and skip when nums[i] == nums[i-1] at the same depth.",
      vi: "Cắt nhánh sớm (pruning) bằng sắp xếp. Bỏ trùng: sắp xếp và skip khi nums[i] == nums[i-1] ở cùng tầng.",
    },
  },
  {
    id: "dp", tags: ["dp"],
    name: { en: "Dynamic Programming", vi: "Quy hoạch động (DP)" },
    signals: {
      en: ["Count ways, min/max cost, possible/impossible.", "Overlapping subproblems + optimal substructure.", "Sequences/arrays with a decision at each step."],
      vi: ["Đếm số cách, min/max chi phí, có/không thể.", "Bài toán con chồng lấn + cấu trúc con tối ưu.", "Chuỗi/mảng với quyết định ở từng bước."],
    },
    code: String.raw`# 1) State  2) Transition  3) Base case  4) Order  5) Space optimization
from functools import lru_cache
@lru_cache(maxsize=None)
def dp(i, j):
    if base_case: return ...
    return min(dp(i+1, j), dp(i, j+1)) + cost

# bottom-up 1D
dp = [0] * (n + 1)
for i in range(1, n + 1):
    dp[i] = max(dp[i-1], dp[i-2] + a[i-1])`,
    notes: {
      en: "Common DP families: 1D (house robber), knapsack (coin change), two strings (LCS, edit distance), grid (unique paths), intervals (palindromes), LIS. Explain top-down first, then convert to bottom-up.",
      vi: "Các họ DP phổ biến: 1D (house robber), knapsack (coin change), 2 chuỗi (LCS, edit distance), lưới (unique paths), đoạn (palindrome), LIS. Nói top-down trước rồi chuyển bottom-up.",
    },
  },
  {
    id: "greedy", tags: ["greedy"],
    name: { en: "Greedy", vi: "Tham lam (Greedy)" },
    signals: {
      en: ["A locally best choice leads to a global optimum (you must argue why!).", "Sort by end time, ratio, etc."],
      vi: ["Lựa chọn tốt nhất cục bộ dẫn tới tối ưu toàn cục (cần lập luận!).", "Sắp xếp theo thời điểm kết thúc, tỷ lệ…"],
    },
    code: String.raw`# Maximum number of non-overlapping intervals
intervals.sort(key=lambda x: x[1])
end, count = float('-inf'), 0
for s, e in intervals:
    if s >= end:
        count += 1
        end = e`,
    notes: {
      en: "Have a counterexample ready for when greedy fails (coin change with [1,3,4]).",
      vi: "Hãy chuẩn bị phản ví dụ khi tham lam sai (coin change với [1,3,4]).",
    },
  },
  {
    id: "trie", tags: ["trie"],
    name: { en: "Trie (Prefix Tree)", vi: "Trie (Cây tiền tố)" },
    signals: {
      en: ["Prefix lookups, autocomplete.", "Search many words at once on a grid (Word Search II)."],
      vi: ["Tìm theo tiền tố, autocomplete.", "Tìm nhiều từ cùng lúc trên lưới (Word Search II)."],
    },
    code: String.raw`root = {}
def insert(w):
    node = root
    for ch in w:
        node = node.setdefault(ch, {})
    node['$'] = True`,
    notes: {
      en: "AI connection: tokenizers matching the longest token, constrained decoding.",
      vi: "Liên hệ AI: tokenizer tìm token dài nhất khớp, constrained decoding.",
    },
  },
  {
    id: "bit", tags: ["bit"],
    name: { en: "Bit Manipulation", vi: "Thao tác bit" },
    signals: {
      en: ["Element appearing an odd number of times (XOR).", "Iterate all subsets with a bitmask."],
      vi: ["Phần tử xuất hiện lẻ lần (XOR).", "Duyệt mọi tập con bằng bitmask."],
    },
    code: String.raw`x & (x - 1)    # clear the lowest set bit
x & -x         # lowest set bit
bin(x).count('1')
for mask in range(1 << n):        # all subsets
    subset = [a[i] for i in range(n) if mask >> i & 1]`,
    notes: { en: "a ^ a = 0, a ^ 0 = a.", vi: "a ^ a = 0, a ^ 0 = a." },
  },
  {
    id: "design", tags: ["design"],
    name: { en: "Data Structure Design", vi: "Thiết kế cấu trúc dữ liệu" },
    signals: {
      en: ["Implement a class with several operations under complexity constraints (LRU, Trie, MedianFinder, rate limiter)."],
      vi: ["Yêu cầu cài đặt lớp với nhiều thao tác và ràng buộc độ phức tạp (LRU, Trie, MedianFinder, rate limiter)."],
    },
    code: String.raw`# Ask: what does each operation need? → combine structures
# O(1) lookup         → dict
# O(1) recency order  → doubly linked list
# O(log n) min/max    → heap
# O(1) stack minimum  → auxiliary stack`,
    notes: {
      en: "State the invariant the structure always maintains.",
      vi: "Nói rõ invariant (bất biến) mà cấu trúc luôn giữ.",
    },
  },
  {
    id: "ml-coding", tags: ["ml", "numpy", "llm", "rag", "transformer"],
    name: { en: "ML coding (NumPy)", vi: "ML coding (NumPy)" },
    signals: {
      en: ["ML coding round: implement softmax, attention, k-means, k-NN, linear/logistic regression, metrics, NMS from scratch.", "AI engineer round: chunking, retrieval metrics, rate limiting, retries, parsing LLM output."],
      vi: ["Vòng ML coding: cài đặt softmax, attention, k-means, k-NN, linear/logistic regression, metric, NMS từ đầu.", "Vòng AI engineer: chunking, retrieval metric, rate limiting, retry, parse output LLM."],
    },
    code: String.raw`import numpy as np
# broadcasting: all pairwise distances (N×k)
d2 = ((X[:, None, :] - C[None, :, :]) ** 2).sum(-1)
# numerically stable row-wise softmax
z = s - s.max(axis=-1, keepdims=True)
p = np.exp(z) / np.exp(z).sum(axis=-1, keepdims=True)
# cosine similarity
sim = (A / np.linalg.norm(A, axis=1, keepdims=True)) @ q / np.linalg.norm(q)`,
    notes: {
      en: "Write vectorized code, check shapes at every step, and write small tests with dummy data. According to 2026 interview round-ups, softmax/attention/k-means are common prompts.",
      vi: "Viết code vector hóa, kiểm tra shape từng bước, tự viết test nhỏ với dữ liệu giả (dummy data). Theo các bài tổng hợp phỏng vấn 2026, softmax/attention/k-means là các đề phổ biến.",
    },
  },
];

window.AI_QA = [
  { group: { en: "LLM fundamentals", vi: "LLM cơ bản" },
    q: { en: "How does a Transformer work? Why does self-attention divide by √d?", vi: "Transformer hoạt động thế nào? Vì sao self-attention lại chia cho √d?" },
    a: { en: "Each token produces Q, K, V; attention weights = softmax(QKᵀ/√d). Dividing by √d keeps the variance of the dot products from growing with d, preventing softmax saturation (near-zero gradients). Also: multi-head, residuals, LayerNorm, FFN, positional encoding (RoPE).", vi: "Mỗi token tạo Q, K, V; trọng số attention = softmax(QKᵀ/√d). Chia √d để phương sai tích vô hướng không tăng theo d, tránh softmax bão hoà (gradient ~0). Thêm: multi-head, residual, LayerNorm, FFN, positional encoding (RoPE)." } },
  { group: { en: "LLM fundamentals", vi: "LLM cơ bản" },
    q: { en: "What is the KV cache and why does it matter for serving?", vi: "KV cache là gì, vì sao quan trọng khi serve?" },
    a: { en: "When generating token by token, the K/V of previous tokens are cached so they are not recomputed → each step costs O(n) instead of O(n²). The trade-off is GPU memory proportional to context length × batch size; GQA/MQA and paged attention (vLLM) reduce/manage it.", vi: "Khi sinh từng token, K/V của các token trước được lưu lại để không tính lại → giảm chi phí mỗi bước từ O(n²) xuống O(n). Đổi lại tốn bộ nhớ GPU tỷ lệ với độ dài ngữ cảnh × batch; GQA/MQA, paged attention (vLLM) để giảm/quản lý." } },
  { group: { en: "LLM fundamentals", vi: "LLM cơ bản" },
    q: { en: "How do temperature, top-k and top-p differ?", vi: "Temperature, top-k, top-p khác nhau thế nào?" },
    a: { en: "Temperature divides logits before softmax (lower → more deterministic). Top-k samples only among the k most likely tokens. Top-p (nucleus) samples from the smallest set whose cumulative probability ≥ p. Extraction/structured-output tasks should use a low temperature.", vi: "Temperature chia logits trước softmax (thấp → tất định hơn). Top-k chỉ lấy mẫu trong k token xác suất cao nhất. Top-p (nucleus) lấy tập nhỏ nhất có tổng xác suất ≥ p. Tác vụ trích xuất/structured output nên dùng temperature thấp." } },
  { group: { en: "LLM fundamentals", vi: "LLM cơ bản" },
    q: { en: "What is hallucination and how do you reduce it?", vi: "Hallucination là gì và giảm bằng cách nào?" },
    a: { en: "The model produces fluent but wrong/unsupported content. Reduce it with: RAG with source citations, allowing 'I don't know', structured output + validation, automatic faithfulness checks, lower temperature, task decomposition, human-in-the-loop for high-risk tasks.", vi: "Mô hình sinh nội dung trôi chảy nhưng sai/không có căn cứ. Giảm bằng: RAG với trích dẫn nguồn, yêu cầu trả lời 'không biết', structured output + validation, kiểm tra faithfulness tự động, giảm temperature, chia nhỏ tác vụ, human-in-the-loop cho tác vụ rủi ro cao." } },
  { group: { en: "LLM fundamentals", vi: "LLM cơ bản" },
    q: { en: "When do you use prompting vs RAG vs fine-tuning?", vi: "Khi nào prompting, khi nào RAG, khi nào fine-tuning?" },
    a: { en: "Prompting: fast and cheap, try it first. RAG: new/private/frequently changing knowledge, citations needed. Fine-tuning (LoRA/QLoRA): stable changes in behavior/format/tone, shorter prompts, narrow high-volume tasks. They are often combined; always have an eval set to compare.", vi: "Prompting: nhanh, rẻ, thử trước tiên. RAG: cần kiến thức mới/riêng/thay đổi thường xuyên, cần trích dẫn. Fine-tuning (LoRA/QLoRA): cần thay đổi hành vi/định dạng/giọng văn ổn định, giảm độ dài prompt, tác vụ hẹp lặp lại nhiều. Thường kết hợp; luôn có eval set để so sánh." } },
  { group: { en: "LLM fundamentals", vi: "LLM cơ bản" },
    q: { en: "How does LoRA work?", vi: "LoRA hoạt động thế nào?" },
    a: { en: "Freeze the original weights W and learn a low-rank update ΔW = B·A (r ≪ d). Very few trainable parameters, and it can be merged into W for inference. QLoRA: quantize the base model to 4-bit to fine-tune on small GPUs.", vi: "Đóng băng trọng số gốc W, học thêm ma trận hạng thấp ΔW = B·A (r ≪ d). Số tham số huấn luyện nhỏ, có thể gộp vào W khi suy luận. QLoRA: lượng tử hóa mô hình gốc 4-bit để fine-tune trên GPU nhỏ." } },
  { group: { en: "RAG", vi: "RAG" },
    q: { en: "Design a RAG pipeline for 10 million internal documents.", vi: "Thiết kế pipeline RAG cho 10 triệu tài liệu nội bộ." },
    a: { en: "Ingestion: parse → clean → structure-aware chunking (token-based, with overlap) → embeddings → vector DB + metadata (access rights, timestamps). Query: rewrite query → hybrid search (BM25 + vector) → permission filter → rerank (cross-encoder) → top-k into a prompt with citations. Operations: caching, incremental updates, monitoring, offline + online evals, cost limits.", vi: "Ingestion: parse → làm sạch → chunk theo cấu trúc (token-based, có overlap) → embedding → vector DB + metadata (quyền truy cập, thời gian). Query: viết lại truy vấn → hybrid search (BM25 + vector) → lọc theo quyền → rerank (cross-encoder) → đưa top-k vào prompt có trích dẫn. Vận hành: cache, cập nhật tăng dần, giám sát, eval offline + online, giới hạn chi phí." } },
  { group: { en: "RAG", vi: "RAG" },
    q: { en: "How do you choose a chunk size?", vi: "Chọn chunk size thế nào?" },
    a: { en: "It depends on the documents and the questions: small chunks → precise retrieval but missing context; large chunks → more context but more noise and tokens. Start around 300–800 tokens with 10–20% overlap, chunk by headings/paragraphs, then tune with recall@k on an eval set. Techniques: parent-document retrieval, semantic chunking.", vi: "Phụ thuộc loại tài liệu và câu hỏi: chunk nhỏ → truy xuất chính xác nhưng thiếu ngữ cảnh; lớn → đủ ngữ cảnh nhưng nhiễu và tốn token. Bắt đầu ~300–800 token với overlap 10–20%, chunk theo heading/đoạn, rồi tune bằng recall@k trên eval set. Kỹ thuật: parent-document retrieval, semantic chunking." } },
  { group: { en: "RAG", vi: "RAG" },
    q: { en: "Why use hybrid search and a reranker?", vi: "Vì sao dùng hybrid search và reranker?" },
    a: { en: "Vector search is good at semantics but weak on exact keywords (error codes, names); BM25 is the opposite. Hybrid combines them (e.g. Reciprocal Rank Fusion). A cross-encoder reranker scores the top-50 more accurately than a bi-encoder but is slower, so use it only as the last stage.", vi: "Vector search tốt cho ngữ nghĩa nhưng yếu với từ khóa chính xác (mã lỗi, tên riêng); BM25 ngược lại. Hybrid kết hợp (ví dụ Reciprocal Rank Fusion). Reranker cross-encoder chấm lại top-50 chính xác hơn bi-encoder nhưng chậm hơn, nên chỉ dùng ở bước cuối." } },
  { group: { en: "RAG", vi: "RAG" },
    q: { en: "How do you handle document permissions in RAG?", vi: "Xử lý phân quyền tài liệu trong RAG thế nào?" },
    a: { en: "Store ACLs as metadata and filter by user/group INSIDE the vector DB query (pre-filter), never via the prompt. Keep permissions in sync when they change, keep audit logs, and test for cross-user data leaks.", vi: "Lưu ACL trong metadata, lọc theo user/group NGAY trong truy vấn vector DB (pre-filter), không lọc bằng prompt. Đồng bộ quyền khi thay đổi, audit log, kiểm thử rò rỉ dữ liệu chéo người dùng." } },
  { group: { en: "Evaluation (Evals)", vi: "Đánh giá (Evals)" },
    q: { en: "How do you evaluate a RAG system?", vi: "Bạn đánh giá một hệ thống RAG như thế nào?" },
    a: { en: "Split into two layers. Retrieval: recall@k, MRR, nDCG on a labeled question set. Generation: faithfulness (grounded in sources), answer relevance, correctness — LLM-as-judge with a rubric, calibrated against human labels. Have a fixed eval set before changing anything; run regressions in CI; monitor online (feedback, 'I don't know' rate).", vi: "Tách hai tầng. Retrieval: recall@k, MRR, nDCG trên bộ câu hỏi có nhãn. Generation: faithfulness (bám nguồn), answer relevance, correctness — dùng LLM-as-judge có rubric + kiểm định với nhãn người. Có eval set cố định trước khi thay đổi bất cứ gì; chạy regression trong CI; theo dõi online (feedback, tỷ lệ 'không biết')." } },
  { group: { en: "Evaluation (Evals)", vi: "Đánh giá (Evals)" },
    q: { en: "What are the weaknesses of LLM-as-judge?", vi: "Điểm yếu của LLM-as-judge?" },
    a: { en: "Position bias, length bias, preference for its own style; unstable across runs; can be prompt-injected by the content it grades. Mitigate with clear rubrics, pairwise comparisons with swapped positions, multiple judges, calibration against human labels, temperature 0.", vi: "Thiên vị vị trí, độ dài, văn phong giống mình; không ổn định giữa các lần chạy; có thể bị prompt injection từ nội dung được chấm. Giảm bằng: rubric rõ ràng, so sánh cặp có đảo vị trí, nhiều judge, hiệu chỉnh với nhãn người, temperature 0." } },
  { group: { en: "Agents", vi: "Agents" },
    q: { en: "How is an agent different from a fixed LLM workflow? When should you use an agent?", vi: "Agent khác workflow LLM cố định thế nào? Khi nào nên dùng agent?" },
    a: { en: "Workflow: steps are pre-programmed, predictable, easy to test. Agent: the LLM chooses tools and next steps in a loop. Use an agent only when the number of steps/branches is not known in advance; prefer the simplest workflow that works.", vi: "Workflow: các bước được lập trình sẵn, dễ dự đoán, dễ test. Agent: LLM tự chọn công cụ và bước tiếp theo trong vòng lặp. Chỉ dùng agent khi số bước/nhánh không biết trước; ưu tiên workflow đơn giản nhất chạy được." } },
  { group: { en: "Agents", vi: "Agents" },
    q: { en: "How do you make an agent reliable when tool calls fail?", vi: "Làm agent đáng tin cậy khi gọi tool hay lỗi?" },
    a: { en: "Clear tool schemas + input/output validation; retries with backoff for transient errors; structured errors the LLM can recover from; step and token budgets; timeouts; idempotency for writes; state checkpoints; human approval for risky actions; full logging/tracing.", vi: "Schema tool rõ ràng + validate input/output; retry có backoff cho lỗi tạm thời; trả lỗi có cấu trúc cho LLM tự sửa; giới hạn số bước và ngân sách token; timeout; idempotency cho thao tác ghi; checkpoint trạng thái; con người phê duyệt thao tác rủi ro; log/trace đầy đủ." } },
  { group: { en: "Agents", vi: "Agents" },
    q: { en: "What is prompt injection and how do you defend against it?", vi: "Prompt injection là gì, phòng chống thế nào?" },
    a: { en: "Untrusted content (web pages, emails, documents) contains instructions that make the model do unintended things. It cannot be eliminated → shrink the blast radius: least-privilege tools, separate data from instructions, user confirmation for sensitive actions, output filtering, no autonomous data exfiltration.", vi: "Nội dung không tin cậy (web, email, tài liệu) chứa chỉ thị khiến mô hình làm điều ngoài ý muốn. Không thể loại bỏ hoàn toàn → thu nhỏ thiệt hại: quyền tool tối thiểu, tách dữ liệu và chỉ thị, xác nhận người dùng cho hành động nhạy cảm, lọc output, không cho agent tự gửi dữ liệu ra ngoài." } },
  { group: { en: "Agents", vi: "Agents" },
    q: { en: "How do you manage memory/context for long-running agents?", vi: "Quản lý bộ nhớ/ngữ cảnh cho agent chạy dài?" },
    a: { en: "Don't stuff everything into the context: summarize periodically, keep structured state (files/DB), long-term memory via retrieval, compress tool results, split work across sub-agents with their own context.", vi: "Không nhồi mọi thứ vào context: tóm tắt định kỳ, lưu trạng thái có cấu trúc (file/DB), bộ nhớ dài hạn truy xuất bằng retrieval, nén kết quả tool, chia sub-agent với ngữ cảnh riêng." } },
  { group: { en: "Production", vi: "Production" },
    q: { en: "How do you reduce cost and latency in LLM applications?", vi: "Giảm chi phí và độ trễ cho ứng dụng LLM?" },
    a: { en: "Use the smallest model that meets quality (routing/cascades), prompt caching, response caching, shorter prompts, max-token limits, streaming to reduce perceived latency, batching for offline jobs, structured output to avoid retries.", vi: "Chọn model nhỏ nhất đạt chất lượng (routing/cascade), prompt caching, cache câu trả lời, rút gọn prompt, giới hạn max tokens, streaming để giảm độ trễ cảm nhận, batch cho tác vụ offline, structured output tránh retry." } },
  { group: { en: "Production", vi: "Production" },
    q: { en: "What do you monitor for an LLM system in production?", vi: "Giám sát hệ thống LLM trên production gồm những gì?" },
    a: { en: "Latency (TTFT, tokens/s), cost per request/tenant, error/timeout/429 rates, quality (feedback, sampled online evals), query drift, per-step traces (retrieval, tool calls), safety alerts (PII, harmful content).", vi: "Latency (TTFT, tokens/s), chi phí theo request/tenant, tỷ lệ lỗi/timeout/429, chất lượng (feedback, eval online lấy mẫu), drift dữ liệu truy vấn, trace từng bước (retrieval, tool call), cảnh báo an toàn (PII, nội dung độc hại)." } },
  { group: { en: "ML fundamentals", vi: "ML nền tảng" },
    q: { en: "Bias–variance trade-off?", vi: "Bias–variance trade-off?" },
    a: { en: "High bias: model too simple, underfits. High variance: too sensitive to training data, overfits. Reduce variance: more data, regularization, dropout, early stopping, ensembles. Reduce bias: bigger model, more features.", vi: "Bias cao: mô hình quá đơn giản, underfit. Variance cao: quá nhạy với dữ liệu train, overfit. Giảm variance: thêm dữ liệu, regularization, dropout, early stopping, ensemble. Giảm bias: mô hình lớn hơn, thêm feature." } },
  { group: { en: "ML fundamentals", vi: "ML nền tảng" },
    q: { en: "Precision, recall, F1 — which metric for imbalanced data?", vi: "Precision, recall, F1 — chọn metric nào khi dữ liệu mất cân bằng?" },
    a: { en: "Accuracy is misleading with skewed classes. Precision = TP/(TP+FP), recall = TP/(TP+FN), F1 is their harmonic mean. Choose by the cost of errors: missing a disease → favor recall; spam filter → favor precision. Also PR-AUC, ROC-AUC.", vi: "Accuracy gây hiểu lầm khi lệch lớp. Precision = TP/(TP+FP), recall = TP/(TP+FN), F1 là trung bình điều hòa. Chọn theo chi phí lỗi: bỏ sót bệnh → ưu tiên recall; spam filter → ưu tiên precision. Thêm PR-AUC, ROC-AUC." } },
  { group: { en: "ML fundamentals", vi: "ML nền tảng" },
    q: { en: "What is an embedding? Cosine similarity or dot product?", vi: "Embedding là gì? Cosine similarity hay dot product?" },
    a: { en: "A vector representation of meaning: similar things are close. If embeddings are L2-normalized, cosine = dot product. Use the metric the embedding model was trained with.", vi: "Vector biểu diễn ngữ nghĩa, vật gần nghĩa thì gần nhau. Nếu embedding đã chuẩn hóa L2 thì cosine = dot product. Dùng đúng metric mà mô hình embedding được huấn luyện." } },
  { group: { en: "Behavioral", vi: "Hành vi" },
    q: { en: "Tell me about an AI system you shipped to production and its biggest failure.", vi: "Kể về một hệ thống AI bạn đã đưa lên production và lỗi lớn nhất của nó." },
    a: { en: "Use STAR (Situation–Task–Action–Result). Give concrete numbers (accuracy, latency, cost), how you detected the failure, how you fixed it, what you learned and what you would do differently. Interviewers want to see that you have actually shipped and know how to measure.", vi: "Dùng STAR (Situation–Task–Action–Result). Nêu số liệu cụ thể (độ chính xác, latency, chi phí), cách phát hiện lỗi, sửa thế nào, bài học và cái bạn sẽ làm khác. Nhà tuyển dụng muốn thấy bạn đã ship thật và biết đo lường." } },
];

window.TRENDS = {
  updated: "12/2026",
  rounds: [
    { name: { en: "Screening (Recruiter / HR)", vi: "Sàng lọc (Recruiter / HR)" },
      desc: { en: "15–30 minutes: experience, projects, whether you have shipped an LLM product, salary expectations.", vi: "15–30 phút: kinh nghiệm, dự án đã làm, đã từng ship sản phẩm có LLM chưa, kỳ vọng lương." } },
    { name: { en: "Coding / DSA", vi: "Coding / DSA" },
      desc: { en: "Still very common: LeetCode-style Easy–Medium (sometimes Hard) problems, plus more and more 'practical code' tasks (calling an LLM with retries, chunking documents, parsing output). Some companies are piloting coding rounds where AI tools are allowed.", vi: "Vẫn còn rất phổ biến: bài kiểu LeetCode mức Easy–Medium (đôi khi Hard), và ngày càng nhiều bài 'code thực tế' (gọi LLM có retry, chunk tài liệu, parse output). Một số công ty thử vòng coding cho phép dùng AI." } },
    { name: { en: "ML / AI deep dive", vi: "ML / AI deep dive" },
      desc: { en: "45–90 minutes: LLMs, RAG, fine-tuning vs prompting, hallucination, embeddings, attention; ML-heavy roles may ask you to implement things from scratch in NumPy (softmax, attention, k-means).", vi: "45–90 phút: LLM, RAG, fine-tuning vs prompting, hallucination, embeddings, attention; với vị trí thiên ML có thể yêu cầu cài đặt từ đầu bằng NumPy (softmax, attention, k-means)." } },
    { name: { en: "Take-home or live build", vi: "Take-home hoặc live build" },
      desc: { en: "Example: given a set of documents, build a Q&A system + an eval set and report recall@k and faithfulness. Usually 2–4 hours.", vi: "Ví dụ: cho một tập tài liệu, xây hệ thống hỏi đáp + bộ eval và báo cáo recall@k, faithfulness. Thường 2–4 tiếng." } },
    { name: { en: "System design (AI)", vi: "System design (AI)" },
      desc: { en: "Design a RAG chatbot, a customer-support agent, a system with document permissions… Interviewers watch for: chunking, hybrid retrieval, reranking, evals, guardrails, cost, fallbacks.", vi: "Thiết kế chatbot RAG, agent hỗ trợ khách hàng, hệ thống có phân quyền tài liệu… Người phỏng vấn chú ý: chunking, hybrid retrieval, rerank, eval, guardrails, chi phí, fallback." } },
    { name: { en: "Behavioral / Hiring manager", vi: "Behavioral / Hiring manager" },
      desc: { en: "Past projects, production incidents, teamwork. Prepare STAR stories with concrete numbers.", vi: "Dự án đã làm, sự cố production, làm việc nhóm. Chuẩn bị theo STAR với số liệu cụ thể." } },
  ],
  insights: [
    { en: "DSA is not going away: an analysis of interview reports (Interview Query) found the share of reports with algorithm questions roughly unchanged from 2025 to 2026 (~30%). AI-assisted rounds were ADDED, not substituted.", vi: "DSA không biến mất: theo một phân tích báo cáo phỏng vấn (Interview Query), tỷ lệ báo cáo có câu hỏi thuật toán gần như không đổi từ 2025 sang 2026 (~30%). Các vòng có dùng AI được THÊM vào chứ không thay thế." },
    { en: "AI-assisted coding rounds are growing but still rare (~1% of reports in Q3 2026 per the same source); Meta is the most cited example. The skill being graded: reading, verifying and fixing AI-generated code.", vi: "Vòng coding cho phép dùng AI đang tăng nhưng còn ít (~1% số báo cáo quý 3/2026 theo cùng nguồn); Meta là ví dụ hay được nhắc tới. Kỹ năng được chấm: đọc, kiểm tra và sửa code do AI sinh ra." },
    { en: "Evaluation is a big differentiator: candidates who can explain how to measure a system (eval sets, recall@k, faithfulness, LLM-as-judge and its weaknesses) tend to stand out.", vi: "Evaluation là điểm phân loại lớn: ứng viên giải thích được cách đo hệ thống (eval set, recall@k, faithfulness, LLM-as-judge và điểm yếu) thường được đánh giá cao." },
    { en: "RAG system design shows up in most AI engineer loops; agents are probed for reliability: tool failures, prompt injection, long-term memory, cost limits.", vi: "RAG system design xuất hiện ở hầu hết các vòng AI engineer; agents được hỏi theo hướng độ tin cậy: lỗi tool, prompt injection, bộ nhớ dài hạn, giới hạn chi phí." },
    { en: "Vietnam market: local guides stress math + algorithm fundamentals; FDI/remote companies ask more about production readiness. A common process: HR → take-home → technical → system design → hiring manager.", vi: "Thị trường Việt Nam: các bài hướng dẫn trong nước nhấn mạnh nền tảng toán + thuật toán; công ty FDI/remote hỏi nhiều về production-readiness. Quy trình thường gặp: HR → take-home → technical → system design → hiring manager." },
  ],
  plan: [
    { week: { en: "Week 1", vi: "Tuần 1" }, items: {
      en: ["Patterns: hash, two pointers, sliding window, binary search, stack", "Do all Easy problems + 8 Medium", "Review Big-O; explain out loud while coding"],
      vi: ["Pattern: hash, two pointers, sliding window, binary search, stack", "Làm hết bài Dễ + 8 bài Trung bình", "Ôn Big-O, nói to cách giải khi code"] } },
    { week: { en: "Week 2", vi: "Tuần 2" }, items: {
      en: ["Patterns: trees, graphs, heaps, intervals, backtracking", "10–12 Medium problems, 30 minutes each on the timer", "ML coding: softmax, cross-entropy, cosine top-k, chunking"],
      vi: ["Pattern: cây, đồ thị, heap, intervals, backtracking", "10–12 bài Trung bình, bấm giờ 30 phút/bài", "ML coding: softmax, cross-entropy, cosine top-k, chunking"] } },
    { week: { en: "Week 3", vi: "Tuần 3" }, items: {
      en: ["DP + selected Hard problems", "ML coding: attention, k-means, BPE, beam search", "Review the 22 AI theory questions, answer them out loud"],
      vi: ["DP + các bài Khó chọn lọc", "ML coding: attention, k-means, BPE, beam search", "Ôn 22 câu lý thuyết AI, tự trả lời thành tiếng"] } },
    { week: { en: "Week 4", vi: "Tuần 4" }, items: {
      en: ["Mock interview: 1 Medium + 1 Hard in 60 minutes", "Practice 2–3 AI system design prompts (RAG, agent)", "Prepare 3 STAR stories about your projects"],
      vi: ["Mock interview: 1 bài Trung bình + 1 bài Khó trong 60 phút", "Luyện 2–3 đề AI system design (RAG, agent)", "Chuẩn bị 3 câu chuyện STAR về dự án"] } },
  ],
  tips: {
    en: ["Restate the problem; confirm inputs/outputs, constraints and edge cases (empty, duplicates, negatives).", "Start with brute force, analyze its complexity, then optimize.", "Agree on the approach with the interviewer before coding.", "Write clean code with clear names, and talk while you code.", "Dry-run on a small example and edge cases; state the final complexity.", "If AI tools are allowed: read and verify the generated code carefully and be able to explain every line."],
    vi: ["Hỏi lại đề, xác nhận input/output, ràng buộc và trường hợp biên (rỗng, trùng, số âm).", "Nêu cách brute-force trước, phân tích độ phức tạp, rồi tối ưu.", "Thống nhất hướng giải với người phỏng vấn rồi mới code.", "Code sạch, đặt tên biến rõ, vừa code vừa nói.", "Tự chạy tay với ví dụ nhỏ và test biên; nói độ phức tạp cuối cùng.", "Nếu được dùng AI: đọc kỹ và kiểm chứng code AI sinh ra, giải thích được từng dòng."],
  },
  sources: [
    ["What applied-AI engineer interviews test in 2026 — techinterview.org", "https://www.techinterview.org/post/3233476824/ai-engineer-interview-rag-agents-evals/"],
    ["AI Engineer Interview Questions (2026): Round by Round — aiengineerinsights.com", "https://aiengineerinsights.com/blog/ai-engineer-interview-questions/"],
    ["AI Engineering Field Guide: Interview process — GitHub (alexeygrigorev)", "https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/interview/01-interview-process.md"],
    ["AI Engineering Field Guide: Trends — GitHub (alexeygrigorev)", "https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/interview/05-trends.md"],
    ["Is LeetCode Dead? 3 Facts From 2026 Interviews — thecodestory.ai", "https://thecodestory.ai/blog/is-leetcode-dead/"],
    ["Think the technical interview is dead? Think again — LeadDev", "https://leaddev.com/hiring/think-the-technical-interview-is-dead-think-again"],
    ["50 AI Engineer Interview Questions: 2026 LLM Guide — letsdatascience.com", "https://letsdatascience.com/blog/50-llm-and-ai-engineer-interview-questions-for-2026"],
    ["AI Engineer Interview Questions (RAG & System Design) — productionaiengineer.com", "https://productionaiengineer.com/blog/ai-engineer-interview-questions"],
    ["ML coding intro — Exponent", "https://www.tryexponent.com/courses/ml-engineer/ml-coding/ml-coding-intro"],
    ["Top 40+ câu hỏi phỏng vấn AI Engineer — ITviec", "https://itviec.com/blog/?p=81414"],
    ["Câu hỏi phỏng vấn Data Scientist — CareerLink", "https://www.careerlink.vn/cam-nang-viec-lam/phong-van-viec-lam/cau-hoi-phong-van-data-scientist"],
    ["Chuẩn bị phỏng vấn AI Engineer 2026 — aceround.app", "https://www.aceround.app/vi/blog/ai-engineer-interview-ai/"],
  ],
};
