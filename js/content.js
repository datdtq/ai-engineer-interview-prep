// Nội dung lý thuyết: các mẫu thuật toán (pattern), câu hỏi lý thuyết AI, xu hướng phỏng vấn
window.PATTERNS = [
  {
    id: "complexity", name: "Big-O & cách phân tích", tags: [],
    signals: ["Luôn nói độ phức tạp thời gian + bộ nhớ sau khi trình bày ý tưởng.", "Ước lượng theo ràng buộc: n ≤ 10^5 → cần O(n log n) hoặc tốt hơn; n ≤ 20 → có thể O(2^n); n ≤ 500 → O(n³) được."],
    code: String.raw`# Ràng buộc → độ phức tạp chấp nhận được (≈10^8 phép tính/giây)
# n ≤ 12        O(n!)        hoán vị
# n ≤ 25        O(2^n)       tập con, bitmask
# n ≤ 500       O(n^3)       DP 3 chiều, Floyd–Warshall
# n ≤ 5000      O(n^2)       DP 2 chiều
# n ≤ 10^6      O(n log n)   sort, heap, binary search
# n ≤ 10^8      O(n)         một lần duyệt
# lớn hơn       O(log n)/O(1) công thức, binary search`,
    notes: "Các thao tác Python cần nhớ: list.append/pop() O(1), list.pop(0)/insert(0) O(n) → dùng deque; x in set/dict O(1) trung bình; sorted O(n log n); heapq push/pop O(log n); chuỗi bất biến → nối chuỗi trong vòng lặp là O(n²), dùng ''.join.",
  },
  {
    id: "hash", name: "Hash Map / Hash Set", tags: ["hash"],
    signals: ["Cần tra cứu 'đã thấy chưa' nhanh.", "Đếm tần suất, nhóm theo khóa.", "Tìm cặp/phần bù (two sum)."],
    code: String.raw`from collections import Counter, defaultdict
cnt = Counter(nums)                 # đếm tần suất
groups = defaultdict(list)          # nhóm theo khóa
seen = {}                           # giá trị -> chỉ số
for i, x in enumerate(nums):
    if target - x in seen:
        return [seen[target - x], i]
    seen[x] = i`,
    notes: "Khóa của dict phải hashable: dùng tuple thay vì list. Trung bình O(1), xấu nhất O(n).",
  },
  {
    id: "two-pointers", name: "Hai con trỏ (Two Pointers)", tags: ["two-pointers"],
    signals: ["Mảng đã sắp xếp, tìm cặp/bộ ba thỏa điều kiện.", "Kiểm tra palindrome, đảo ngược tại chỗ.", "Gộp hai mảng đã sắp xếp; con trỏ nhanh/chậm trên linked list."],
    code: String.raw`l, r = 0, len(a) - 1
while l < r:
    s = a[l] + a[r]
    if s == target:
        return [l, r]
    if s < target:
        l += 1
    else:
        r -= 1`,
    notes: "Biến thể đọc/ghi (read/write pointer) để lọc mảng tại chỗ, và slow/fast để tìm chu trình, điểm giữa linked list.",
  },
  {
    id: "sliding-window", name: "Cửa sổ trượt (Sliding Window)", tags: ["sliding-window"],
    signals: ["Mảng con / chuỗi con LIÊN TIẾP dài nhất / ngắn nhất / thỏa điều kiện.", "Điều kiện có tính đơn điệu khi mở rộng/co cửa sổ (thường là số không âm)."],
    code: String.raw`l = 0
state = {}
best = 0
for r, x in enumerate(arr):
    # 1) thêm arr[r] vào state
    while not valid(state):
        # 2) bỏ arr[l] khỏi state
        l += 1
    best = max(best, r - l + 1)   # 3) cập nhật đáp án`,
    notes: "Nếu mảng có số âm (tổng không đơn điệu) thì sliding window thường sai → dùng prefix sum + hash map.",
  },
  {
    id: "prefix-sum", name: "Tổng tiền tố (Prefix Sum)", tags: ["prefix-sum"],
    signals: ["Nhiều truy vấn tổng đoạn [i, j].", "Đếm mảng con có tổng = k (có số âm)."],
    code: String.raw`prefix = [0]
for x in nums:
    prefix.append(prefix[-1] + x)
# tổng nums[i..j] = prefix[j+1] - prefix[i]`,
    notes: "Mở rộng: prefix 2D cho tổng hình chữ nhật, prefix XOR, difference array cho cập nhật đoạn.",
  },
  {
    id: "binary-search", name: "Tìm kiếm nhị phân", tags: ["binary-search"],
    signals: ["Dữ liệu đã sắp xếp hoặc 'gần như' sắp xếp (bị xoay).", "Đề yêu cầu O(log n).", "Tìm giá trị nhỏ nhất/lớn nhất thỏa điều kiện đơn điệu (binary search on answer)."],
    code: String.raw`# Tìm x nhỏ nhất trong [lo, hi] sao cho ok(x) == True
lo, hi = LO, HI
while lo < hi:
    mid = (lo + hi) // 2
    if ok(mid):
        hi = mid
    else:
        lo = mid + 1
return lo
# Python: bisect_left(a, x), bisect_right(a, x)`,
    notes: "Lỗi hay gặp: lặp vô hạn do cập nhật lo = mid. Thuộc một template và dùng nhất quán.",
  },
  {
    id: "stack", name: "Stack & Monotonic Stack", tags: ["stack", "monotonic-stack", "monotonic-queue"],
    signals: ["Cặp ngoặc, biểu thức lồng nhau, undo.", "'Phần tử lớn hơn / nhỏ hơn gần nhất' bên trái/phải.", "Max/min của cửa sổ trượt (monotonic deque)."],
    code: String.raw`# Next greater element
res = [-1] * len(a)
stack = []                    # chỉ số, giá trị giảm dần
for i, x in enumerate(a):
    while stack and a[stack[-1]] < x:
        res[stack.pop()] = x
    stack.append(i)`,
    notes: "Mỗi phần tử vào/ra stack đúng một lần → O(n) dù có vòng while lồng.",
  },
  {
    id: "linked-list", name: "Linked List", tags: ["linked-list"],
    signals: ["Đảo ngược, trộn, tìm giữa, phát hiện chu trình.", "Thiết kế cấu trúc O(1) chèn/xóa (LRU)."],
    code: String.raw`dummy = ListNode(0, head)     # tránh xử lý riêng nút đầu
slow = fast = head
while fast and fast.next:       # slow dừng ở giữa
    slow, fast = slow.next, fast.next.next
prev = None                     # đảo ngược
while head:
    head.next, prev, head = prev, head, head.next`,
    notes: "Vẽ ra giấy trước khi code. Kiểm tra list rỗng, 1 nút, 2 nút.",
  },
  {
    id: "tree", name: "Cây: DFS & BFS", tags: ["tree", "bst", "dfs", "bfs"],
    signals: ["Duyệt tiền/trung/hậu thứ tự, theo tầng.", "Tính chiều cao, đường kính, đường đi.", "BST: in-order cho dãy tăng dần."],
    code: String.raw`def dfs(node):
    if not node:
        return 0
    l, r = dfs(node.left), dfs(node.right)
    # cập nhật đáp án toàn cục bằng l, r nếu cần
    return 1 + max(l, r)

from collections import deque
q = deque([root])
while q:
    for _ in range(len(q)):     # xử lý trọn một tầng
        node = q.popleft()
        for ch in (node.left, node.right):
            if ch: q.append(ch)`,
    notes: "Python giới hạn đệ quy ~1000 tầng: cây lệch có thể cần duyệt bằng stack hoặc sys.setrecursionlimit.",
  },
  {
    id: "graph", name: "Đồ thị: BFS / DFS / Topo sort", tags: ["graph", "topological-sort", "matrix"],
    signals: ["Lưới 2D (đảo, loang), quan hệ phụ thuộc, mạng lưới.", "Đường ngắn nhất không trọng số → BFS.", "Thứ tự phụ thuộc / phát hiện chu trình có hướng → topo sort."],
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
    notes: "Đánh dấu visited khi ĐƯA VÀO queue. Lưới: hướng di chuyển ((1,0),(-1,0),(0,1),(0,-1)).",
  },
  {
    id: "shortest-path", name: "Đường đi ngắn nhất (Dijkstra)", tags: ["shortest-path"],
    signals: ["Đồ thị có trọng số không âm.", "Chi phí nhỏ nhất, thời gian lan truyền."],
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
    notes: "Trọng số âm → Bellman-Ford O(VE). Mọi cặp → Floyd–Warshall O(V³). Trọng số 0/1 → BFS với deque (0-1 BFS).",
  },
  {
    id: "union-find", name: "Union-Find (DSU)", tags: ["union-find"],
    signals: ["Gom nhóm động, số thành phần liên thông.", "Phát hiện chu trình đồ thị vô hướng, Kruskal MST."],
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
    notes: "Nén đường đi + union by rank → gần như O(1) (α(n)).",
  },
  {
    id: "heap", name: "Heap / Priority Queue", tags: ["heap", "quickselect"],
    signals: ["Top-K, phần tử lớn/nhỏ thứ K.", "Trộn K luồng đã sắp xếp.", "Lập lịch, trung vị luồng dữ liệu."],
    code: String.raw`import heapq
heap = []
for x in nums:                  # giữ k phần tử lớn nhất
    heapq.heappush(heap, x)
    if len(heap) > k:
        heapq.heappop(heap)
# max-heap: đẩy -x
# so sánh object: đẩy tuple (priority, tie_breaker, obj)`,
    notes: "heapq.nlargest/nsmallest tiện cho top-k. heapify là O(n).",
  },
  {
    id: "intervals", name: "Khoảng (Intervals)", tags: ["intervals", "sorting"],
    signals: ["Gộp, chèn khoảng, đếm chồng lấn, lịch họp."],
    code: String.raw`intervals.sort()
res = []
for s, e in intervals:
    if res and s <= res[-1][1]:
        res[-1][1] = max(res[-1][1], e)
    else:
        res.append([s, e])`,
    notes: "Sweep line: tách thành sự kiện (t, +1) và (t, -1), sắp xếp rồi cộng dồn.",
  },
  {
    id: "backtracking", name: "Quay lui (Backtracking)", tags: ["backtracking", "recursion"],
    signals: ["Liệt kê MỌI tập con / hoán vị / tổ hợp / cách đặt.", "n nhỏ (≤ 20)."],
    code: String.raw`res, path = [], []
def bt(start):
    if is_solution(path):
        res.append(path[:])      # nhớ copy!
    for i in range(start, len(choices)):
        if not valid(choices[i]): continue
        path.append(choices[i])  # chọn
        bt(i + 1)                # i nếu được dùng lại
        path.pop()               # bỏ chọn`,
    notes: "Cắt nhánh sớm (pruning) bằng sắp xếp. Bỏ trùng: sắp xếp và skip khi nums[i] == nums[i-1] ở cùng tầng.",
  },
  {
    id: "dp", name: "Quy hoạch động (DP)", tags: ["dp"],
    signals: ["Đếm số cách, min/max chi phí, có/không thể.", "Bài toán con chồng lấn + cấu trúc con tối ưu.", "Chuỗi/mảng với quyết định ở từng bước."],
    code: String.raw`# 1) Trạng thái  2) Công thức chuyển  3) Cơ sở  4) Thứ tự tính  5) Tối ưu bộ nhớ
from functools import lru_cache
@lru_cache(maxsize=None)
def dp(i, j):
    if base_case: return ...
    return min(dp(i+1, j), dp(i, j+1)) + cost

# bottom-up 1D
dp = [0] * (n + 1)
for i in range(1, n + 1):
    dp[i] = max(dp[i-1], dp[i-2] + a[i-1])`,
    notes: "Các họ DP phổ biến: 1D (house robber), knapsack (coin change), 2 chuỗi (LCS, edit distance), lưới (unique paths), đoạn (palindrome), LIS. Nói top-down trước rồi chuyển bottom-up.",
  },
  {
    id: "greedy", name: "Tham lam (Greedy)", tags: ["greedy"],
    signals: ["Lựa chọn tốt nhất cục bộ dẫn tới tối ưu toàn cục (cần lập luận!).", "Sắp xếp theo thời điểm kết thúc, tỷ lệ…"],
    code: String.raw`# Chọn nhiều khoảng không chồng lấn nhất
intervals.sort(key=lambda x: x[1])
end, count = float('-inf'), 0
for s, e in intervals:
    if s >= end:
        count += 1
        end = e`,
    notes: "Hãy chuẩn bị phản ví dụ khi tham lam sai (coin change với [1,3,4]).",
  },
  {
    id: "trie", name: "Trie (Cây tiền tố)", tags: ["trie"],
    signals: ["Tìm theo tiền tố, autocomplete.", "Tìm nhiều từ cùng lúc trên lưới (Word Search II)."],
    code: String.raw`root = {}
def insert(w):
    node = root
    for ch in w:
        node = node.setdefault(ch, {})
    node['$'] = True`,
    notes: "Liên hệ AI: tokenizer tìm token dài nhất khớp, constrained decoding.",
  },
  {
    id: "bit", name: "Thao tác bit", tags: ["bit"],
    signals: ["Phần tử xuất hiện lẻ lần (XOR).", "Duyệt mọi tập con bằng bitmask."],
    code: String.raw`x & (x - 1)    # xóa bit 1 thấp nhất
x & -x         # bit 1 thấp nhất
bin(x).count('1')
for mask in range(1 << n):        # mọi tập con
    subset = [a[i] for i in range(n) if mask >> i & 1]`,
    notes: "a ^ a = 0, a ^ 0 = a.",
  },
  {
    id: "design", name: "Thiết kế cấu trúc dữ liệu", tags: ["design"],
    signals: ["Yêu cầu cài đặt lớp với nhiều thao tác và ràng buộc độ phức tạp (LRU, Trie, MedianFinder, rate limiter)."],
    code: String.raw`# Tư duy: mỗi thao tác cần gì? → ghép các cấu trúc
# O(1) tra cứu      → dict
# O(1) thứ tự dùng  → doubly linked list
# O(log n) min/max  → heap
# O(1) min của stack → stack phụ`,
    notes: "Nói rõ invariant (bất biến) mà cấu trúc luôn giữ.",
  },
  {
    id: "ml-coding", name: "ML coding (NumPy)", tags: ["ml", "numpy", "llm", "rag", "transformer"],
    signals: ["Vòng ML coding: cài đặt softmax, attention, k-means, k-NN, linear/logistic regression, metric, NMS từ đầu.", "Vòng AI engineer: chunking, retrieval metric, rate limiting, retry, parse output LLM."],
    code: String.raw`import numpy as np
# broadcasting: khoảng cách mọi cặp (N×k)
d2 = ((X[:, None, :] - C[None, :, :]) ** 2).sum(-1)
# softmax theo hàng ổn định
z = s - s.max(axis=-1, keepdims=True)
p = np.exp(z) / np.exp(z).sum(axis=-1, keepdims=True)
# cosine similarity
sim = (A / np.linalg.norm(A, axis=1, keepdims=True)) @ q / np.linalg.norm(q)`,
    notes: "Viết code vector hóa, kiểm tra shape từng bước, tự viết test nhỏ với dữ liệu giả (dummy data). Theo các bài tổng hợp phỏng vấn 2026, softmax/attention/k-means là các đề phổ biến.",
  },
];

window.AI_QA = [
  { group: "LLM cơ bản", q: "Transformer hoạt động thế nào? Vì sao self-attention lại chia cho √d?", a: "Mỗi token tạo Q, K, V; trọng số attention = softmax(QKᵀ/√d). Chia √d để phương sai tích vô hướng không tăng theo d, tránh softmax bão hoà (gradient ~0). Thêm: multi-head, residual, LayerNorm, FFN, positional encoding (RoPE)." },
  { group: "LLM cơ bản", q: "KV cache là gì, vì sao quan trọng khi serve?", a: "Khi sinh từng token, K/V của các token trước được lưu lại để không tính lại → giảm chi phí mỗi bước từ O(n²) xuống O(n). Đổi lại tốn bộ nhớ GPU tỷ lệ với độ dài ngữ cảnh × batch; GQA/MQA, paged attention (vLLM) để giảm/quản lý." },
  { group: "LLM cơ bản", q: "Temperature, top-k, top-p khác nhau thế nào?", a: "Temperature chia logits trước softmax (thấp → tất định hơn). Top-k chỉ lấy mẫu trong k token xác suất cao nhất. Top-p (nucleus) lấy tập nhỏ nhất có tổng xác suất ≥ p. Tác vụ trích xuất/structured output nên dùng temperature thấp." },
  { group: "LLM cơ bản", q: "Hallucination là gì và giảm bằng cách nào?", a: "Mô hình sinh nội dung trôi chảy nhưng sai/không có căn cứ. Giảm bằng: RAG với trích dẫn nguồn, yêu cầu trả lời 'không biết', structured output + validation, kiểm tra faithfulness tự động, giảm temperature, chia nhỏ tác vụ, human-in-the-loop cho tác vụ rủi ro cao." },
  { group: "LLM cơ bản", q: "Khi nào prompting, khi nào RAG, khi nào fine-tuning?", a: "Prompting: nhanh, rẻ, thử trước tiên. RAG: cần kiến thức mới/riêng/thay đổi thường xuyên, cần trích dẫn. Fine-tuning (LoRA/QLoRA): cần thay đổi hành vi/định dạng/giọng văn ổn định, giảm độ dài prompt, tác vụ hẹp lặp lại nhiều. Thường kết hợp; luôn có eval set để so sánh." },
  { group: "LLM cơ bản", q: "LoRA hoạt động thế nào?", a: "Đóng băng trọng số gốc W, học thêm ma trận hạng thấp ΔW = B·A (r ≪ d). Số tham số huấn luyện nhỏ, có thể gộp vào W khi suy luận. QLoRA: lượng tử hóa mô hình gốc 4-bit để fine-tune trên GPU nhỏ." },
  { group: "RAG", q: "Thiết kế pipeline RAG cho 10 triệu tài liệu nội bộ.", a: "Ingestion: parse → làm sạch → chunk theo cấu trúc (token-based, có overlap) → embedding → vector DB + metadata (quyền truy cập, thời gian). Query: viết lại truy vấn → hybrid search (BM25 + vector) → lọc theo quyền → rerank (cross-encoder) → đưa top-k vào prompt có trích dẫn. Vận hành: cache, cập nhật tăng dần, giám sát, eval offline + online, giới hạn chi phí." },
  { group: "RAG", q: "Chọn chunk size thế nào?", a: "Phụ thuộc loại tài liệu và câu hỏi: chunk nhỏ → truy xuất chính xác nhưng thiếu ngữ cảnh; lớn → đủ ngữ cảnh nhưng nhiễu và tốn token. Bắt đầu ~300–800 token với overlap 10–20%, chunk theo heading/đoạn, rồi tune bằng recall@k trên eval set. Kỹ thuật: parent-document retrieval, semantic chunking." },
  { group: "RAG", q: "Vì sao dùng hybrid search và reranker?", a: "Vector search tốt cho ngữ nghĩa nhưng yếu với từ khóa chính xác (mã lỗi, tên riêng); BM25 ngược lại. Hybrid kết hợp (ví dụ Reciprocal Rank Fusion). Reranker cross-encoder chấm lại top-50 chính xác hơn bi-encoder nhưng chậm hơn, nên chỉ dùng ở bước cuối." },
  { group: "RAG", q: "Xử lý phân quyền tài liệu trong RAG thế nào?", a: "Lưu ACL trong metadata, lọc theo user/group NGAY trong truy vấn vector DB (pre-filter), không lọc bằng prompt. Đồng bộ quyền khi thay đổi, audit log, kiểm thử rò rỉ dữ liệu chéo người dùng." },
  { group: "Đánh giá (Evals)", q: "Bạn đánh giá một hệ thống RAG như thế nào?", a: "Tách hai tầng. Retrieval: recall@k, MRR, nDCG trên bộ câu hỏi có nhãn. Generation: faithfulness (bám nguồn), answer relevance, correctness — dùng LLM-as-judge có rubric + kiểm định với nhãn người. Có eval set cố định trước khi thay đổi bất cứ gì; chạy regression trong CI; theo dõi online (feedback, tỷ lệ 'không biết')." },
  { group: "Đánh giá (Evals)", q: "Điểm yếu của LLM-as-judge?", a: "Thiên vị vị trí, độ dài, văn phong giống mình; không ổn định giữa các lần chạy; có thể bị prompt injection từ nội dung được chấm. Giảm bằng: rubric rõ ràng, so sánh cặp có đảo vị trí, nhiều judge, hiệu chỉnh với nhãn người, temperature 0." },
  { group: "Agents", q: "Agent khác workflow LLM cố định thế nào? Khi nào nên dùng agent?", a: "Workflow: các bước được lập trình sẵn, dễ dự đoán, dễ test. Agent: LLM tự chọn công cụ và bước tiếp theo trong vòng lặp. Chỉ dùng agent khi số bước/nhánh không biết trước; ưu tiên workflow đơn giản nhất chạy được." },
  { group: "Agents", q: "Làm agent đáng tin cậy khi gọi tool hay lỗi?", a: "Schema tool rõ ràng + validate input/output; retry có backoff cho lỗi tạm thời; trả lỗi có cấu trúc cho LLM tự sửa; giới hạn số bước và ngân sách token; timeout; idempotency cho thao tác ghi; checkpoint trạng thái; con người phê duyệt thao tác rủi ro; log/trace đầy đủ." },
  { group: "Agents", q: "Prompt injection là gì, phòng chống thế nào?", a: "Nội dung không tin cậy (web, email, tài liệu) chứa chỉ thị khiến mô hình làm điều ngoài ý muốn. Không thể loại bỏ hoàn toàn → thu nhỏ thiệt hại: quyền tool tối thiểu, tách dữ liệu và chỉ thị, xác nhận người dùng cho hành động nhạy cảm, lọc output, không cho agent tự gửi dữ liệu ra ngoài." },
  { group: "Agents", q: "Quản lý bộ nhớ/ngữ cảnh cho agent chạy dài?", a: "Không nhồi mọi thứ vào context: tóm tắt định kỳ, lưu trạng thái có cấu trúc (file/DB), bộ nhớ dài hạn truy xuất bằng retrieval, nén kết quả tool, chia sub-agent với ngữ cảnh riêng." },
  { group: "Production", q: "Giảm chi phí và độ trễ cho ứng dụng LLM?", a: "Chọn model nhỏ nhất đạt chất lượng (routing/cascade), prompt caching, cache câu trả lời, rút gọn prompt, giới hạn max tokens, streaming để giảm độ trễ cảm nhận, batch cho tác vụ offline, structured output tránh retry." },
  { group: "Production", q: "Giám sát hệ thống LLM trên production gồm những gì?", a: "Latency (TTFT, tokens/s), chi phí theo request/tenant, tỷ lệ lỗi/timeout/429, chất lượng (feedback, eval online lấy mẫu), drift dữ liệu truy vấn, trace từng bước (retrieval, tool call), cảnh báo an toàn (PII, nội dung độc hại)." },
  { group: "ML nền tảng", q: "Bias–variance trade-off?", a: "Bias cao: mô hình quá đơn giản, underfit. Variance cao: quá nhạy với dữ liệu train, overfit. Giảm variance: thêm dữ liệu, regularization, dropout, early stopping, ensemble. Giảm bias: mô hình lớn hơn, thêm feature." },
  { group: "ML nền tảng", q: "Precision, recall, F1 — chọn metric nào khi dữ liệu mất cân bằng?", a: "Accuracy gây hiểu lầm khi lệch lớp. Precision = TP/(TP+FP), recall = TP/(TP+FN), F1 là trung bình điều hòa. Chọn theo chi phí lỗi: bỏ sót bệnh → ưu tiên recall; spam filter → ưu tiên precision. Thêm PR-AUC, ROC-AUC." },
  { group: "ML nền tảng", q: "Embedding là gì? Cosine similarity hay dot product?", a: "Vector biểu diễn ngữ nghĩa, vật gần nghĩa thì gần nhau. Nếu embedding đã chuẩn hóa L2 thì cosine = dot product. Dùng đúng metric mà mô hình embedding được huấn luyện." },
  { group: "Hành vi", q: "Kể về một hệ thống AI bạn đã đưa lên production và lỗi lớn nhất của nó.", a: "Dùng STAR (Situation–Task–Action–Result). Nêu số liệu cụ thể (độ chính xác, latency, chi phí), cách phát hiện lỗi, sửa thế nào, bài học và cái bạn sẽ làm khác. Nhà tuyển dụng muốn thấy bạn đã ship thật và biết đo lường." },
];

window.TRENDS = {
  updated: "12/2026",
  rounds: [
    { name: "Sàng lọc (Recruiter / HR)", desc: "15–30 phút: kinh nghiệm, dự án đã làm, đã từng ship sản phẩm có LLM chưa, kỳ vọng lương." },
    { name: "Coding / DSA", desc: "Vẫn còn rất phổ biến: bài kiểu LeetCode mức Easy–Medium (đôi khi Hard), và ngày càng nhiều bài 'code thực tế' (gọi LLM có retry, chunk tài liệu, parse output). Một số công ty thử vòng coding cho phép dùng AI." },
    { name: "ML / AI deep dive", desc: "45–90 phút: LLM, RAG, fine-tuning vs prompting, hallucination, embeddings, attention; với vị trí thiên ML có thể yêu cầu cài đặt từ đầu bằng NumPy (softmax, attention, k-means)." },
    { name: "Take-home hoặc live build", desc: "Ví dụ: cho một tập tài liệu, xây hệ thống hỏi đáp + bộ eval và báo cáo recall@k, faithfulness. Thường 2–4 tiếng." },
    { name: "System design (AI)", desc: "Thiết kế chatbot RAG, agent hỗ trợ khách hàng, hệ thống có phân quyền tài liệu… Người phỏng vấn chú ý: chunking, hybrid retrieval, rerank, eval, guardrails, chi phí, fallback." },
    { name: "Behavioral / Hiring manager", desc: "Dự án đã làm, sự cố production, làm việc nhóm. Chuẩn bị theo STAR với số liệu cụ thể." },
  ],
  insights: [
    "DSA không biến mất: theo một phân tích báo cáo phỏng vấn (Interview Query), tỷ lệ báo cáo có câu hỏi thuật toán gần như không đổi từ 2025 sang 2026 (~30%). Các vòng có dùng AI được THÊM vào chứ không thay thế.",
    "Vòng coding cho phép dùng AI đang tăng nhưng còn ít (~1% số báo cáo quý 3/2026 theo cùng nguồn); Meta là ví dụ hay được nhắc tới. Kỹ năng được chấm: đọc, kiểm tra và sửa code do AI sinh ra.",
    "Evaluation là điểm phân loại lớn: ứng viên giải thích được cách đo hệ thống (eval set, recall@k, faithfulness, LLM-as-judge và điểm yếu) thường được đánh giá cao.",
    "RAG system design xuất hiện ở hầu hết các vòng AI engineer; agents được hỏi theo hướng độ tin cậy: lỗi tool, prompt injection, bộ nhớ dài hạn, giới hạn chi phí.",
    "Thị trường Việt Nam: các bài hướng dẫn trong nước nhấn mạnh nền tảng toán + thuật toán; công ty FDI/remote hỏi nhiều về production-readiness. Quy trình thường gặp: HR → take-home → technical → system design → hiring manager.",
  ],
  plan: [
    { week: "Tuần 1", items: ["Pattern: hash, two pointers, sliding window, binary search, stack", "Làm hết bài Dễ + 8 bài Trung bình", "Ôn Big-O, nói to cách giải khi code"] },
    { week: "Tuần 2", items: ["Pattern: cây, đồ thị, heap, intervals, backtracking", "10–12 bài Trung bình, bấm giờ 30 phút/bài", "ML coding: softmax, cross-entropy, cosine top-k, chunking"] },
    { week: "Tuần 3", items: ["DP + các bài Khó chọn lọc", "ML coding: attention, k-means, BPE, beam search", "Ôn 22 câu lý thuyết AI, tự trả lời thành tiếng"] },
    { week: "Tuần 4", items: ["Mock interview: 1 bài Trung bình + 1 bài Khó trong 60 phút", "Luyện 2–3 đề AI system design (RAG, agent)", "Chuẩn bị 3 câu chuyện STAR về dự án"] },
  ],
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
