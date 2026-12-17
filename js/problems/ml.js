// Bài tập AI/ML coding — kiểu "implement from scratch" hay gặp ở vòng phỏng vấn AI Engineer
window.PROBLEMS = window.PROBLEMS || [];
(function () {
  const P = (p) => window.PROBLEMS.push(Object.assign({ category: "ml" }, p));

  P({
    id: "ml-softmax", title: "Numerically Stable Softmax", vi: "Softmax ổn định số học", difficulty: "easy",
    tags: ["ml", "math"],
    desc: `<p>Cài đặt <code>softmax(x)</code> cho một vector (list số thực): <code>softmax(x)_i = e^{x_i} / Σ_j e^{x_j}</code>.</p>
<p>Phải chạy đúng với giá trị lớn như <code>[1000, 1001, 1002]</code> (không bị overflow).</p>`,
    examples: [{ input: "x = [1, 2, 3]", output: "[0.0900, 0.2447, 0.6652]" }],
    constraints: ["1 ≤ len(x) ≤ 10^4"],
    hints: ["e^1000 bị tràn số.", "softmax(x) = softmax(x - c) với mọi hằng c. Chọn c = max(x)."],
    starter: String.raw`import math

def softmax(x):
    pass`,
    solution: String.raw`import math

def softmax(x):
    m = max(x)
    exps = [math.exp(v - m) for v in x]
    s = sum(exps)
    return [e / s for e in exps]`,
    explanation: `<p>Trừ max trước khi lấy mũ: số mũ lớn nhất là 0 → không tràn. Interviewer hay hỏi tiếp: <b>log-softmax</b> và vì sao cross-entropy nên tính từ logits (log-sum-exp trick).</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    mode: "approx",
    tests: [
      { call: "softmax([1,2,3])", expected: "[0.09003057, 0.24472847, 0.66524096]" },
      { call: "softmax([1000,1001,1002])", expected: "[0.09003057, 0.24472847, 0.66524096]" },
      { call: "softmax([0,0])", expected: "[0.5,0.5]" },
      { call: "softmax([-1000, 0])", expected: "[0.0, 1.0]" },
    ],
  });

  P({
    id: "ml-cross-entropy", title: "Cross-Entropy Loss", vi: "Hàm mất mát cross-entropy", difficulty: "easy",
    tags: ["ml", "math"],
    desc: `<p>Cho <code>probs</code> (N×C, mỗi hàng là phân phối xác suất) và <code>labels</code> (N nhãn đúng). Trả về cross-entropy trung bình: <code>-1/N Σ log(probs[i][labels[i]])</code>.</p>
<p>Kẹp xác suất về tối thiểu <code>1e-12</code> để tránh log(0).</p>`,
    examples: [{ input: "probs = [[0.7,0.2,0.1],[0.1,0.8,0.1]], labels = [0,1]", output: "0.2899" }],
    constraints: ["1 ≤ N ≤ 10^4"],
    hints: ["Chỉ cần xác suất của lớp đúng ở mỗi hàng."],
    starter: String.raw`import math

def cross_entropy(probs, labels):
    pass`,
    solution: String.raw`import math

def cross_entropy(probs, labels):
    eps = 1e-12
    total = 0.0
    for row, y in zip(probs, labels):
        total -= math.log(max(row[y], eps))
    return total / len(labels)`,
    explanation: `<p>Follow-up hay gặp: đạo hàm của softmax + cross-entropy theo logits là <code>p - onehot(y)</code>; label smoothing; vì sao dùng CE thay vì MSE cho phân loại.</p>`,
    complexity: { time: "O(N)", space: "O(1)" },
    mode: "approx",
    tests: [
      { call: "cross_entropy([[0.7,0.2,0.1],[0.1,0.8,0.1]], [0,1])", expected: "0.28990924" },
      { call: "cross_entropy([[1.0,0.0]], [0])", expected: "0.0" },
      { call: "cross_entropy([[1.0,0.0]], [1])", expected: "27.6310211" },
    ],
  });

  P({
    id: "ml-chunk-text", title: "Chunking With Overlap (RAG)", vi: "Chia đoạn có chồng lấn cho RAG", difficulty: "easy",
    tags: ["llm", "rag", "array"],
    desc: `<p>Trong RAG, tài liệu được chia thành các đoạn (chunk) có chồng lấn. Cài đặt <code>chunk_tokens(tokens, size, overlap)</code>:</p>
<ul><li>Đoạn đầu bắt đầu ở 0, các đoạn sau cách nhau <code>size - overlap</code>.</li>
<li>Mỗi đoạn là <code>tokens[start:start+size]</code>.</li>
<li>Dừng ngay sau đoạn đầu tiên chạm tới cuối danh sách (không sinh đoạn thừa chỉ gồm phần chồng lấn).</li></ul>
<p>Giả sử <code>0 ≤ overlap &lt; size</code>.</p>`,
    examples: [{ input: "tokens = [0..9], size = 4, overlap = 1", output: "[[0,1,2,3],[3,4,5,6],[6,7,8,9]]" }],
    constraints: ["0 ≤ len(tokens) ≤ 10^5"],
    hints: ["Vòng lặp với bước size - overlap; kiểm tra start + size ≥ len(tokens) để dừng."],
    starter: String.raw`def chunk_tokens(tokens, size, overlap):
    pass`,
    solution: String.raw`def chunk_tokens(tokens, size, overlap):
    chunks = []
    step = size - overlap
    start = 0
    while start < len(tokens):
        chunks.append(tokens[start:start + size])
        if start + size >= len(tokens):
            break
        start += step
    return chunks`,
    explanation: `<p>Câu hỏi thảo luận đi kèm: chọn chunk size thế nào (theo token chứ không theo ký tự), chunk theo cấu trúc (heading, đoạn văn), semantic chunking, overlap giúp giữ ngữ cảnh ở biên nhưng tăng chi phí lưu trữ/embedding.</p>`,
    complexity: { time: "O(n)", space: "O(n · size / step)" },
    tests: [
      { call: "chunk_tokens(list(range(10)), 4, 1)", expected: "[[0,1,2,3],[3,4,5,6],[6,7,8,9]]" },
      { call: "chunk_tokens(list(range(10)), 4, 2)", expected: "[[0,1,2,3],[2,3,4,5],[4,5,6,7],[6,7,8,9]]" },
      { call: "chunk_tokens(list(range(5)), 10, 3)", expected: "[[0,1,2,3,4]]" },
      { call: "chunk_tokens([], 4, 1)", expected: "[]" },
      { call: "chunk_tokens(list(range(7)), 3, 0)", expected: "[[0,1,2],[3,4,5],[6]]" },
    ],
  });

  P({
    id: "ml-retrieval-metrics", title: "Recall@K and MRR for Retrieval", vi: "Đánh giá truy xuất: Recall@K và MRR", difficulty: "easy",
    tags: ["llm", "rag", "evaluation", "hash"],
    desc: `<p>Đánh giá hệ thống retrieval. Cho <code>retrieved[i]</code> (danh sách id tài liệu trả về cho truy vấn i, theo thứ hạng) và <code>relevant[i]</code> (danh sách id đúng). Trả về <code>[recall@k, mrr@k]</code> trung bình trên mọi truy vấn:</p>
<ul><li><b>recall@k</b> = |top-k ∩ relevant| / |relevant|</li>
<li><b>mrr@k</b> = 1 / (thứ hạng, bắt đầu từ 1, của tài liệu đúng đầu tiên trong top-k), không có thì 0</li></ul>`,
    examples: [{ input: 'retrieved = [["a","b","c"],["x","y","z"]], relevant = [["b"],["q","z"]], k = 3', output: "[0.75, 0.4167]" }],
    constraints: ["relevant[i] không rỗng"],
    hints: ["Chuyển relevant thành set để kiểm tra O(1)."],
    starter: String.raw`def retrieval_metrics(retrieved, relevant, k):
    pass`,
    solution: String.raw`def retrieval_metrics(retrieved, relevant, k):
    recalls, rrs = [], []
    for got, rel in zip(retrieved, relevant):
        rel = set(rel)
        top = got[:k]
        recalls.append(sum(1 for d in top if d in rel) / len(rel))
        rr = 0.0
        for rank, d in enumerate(top, 1):
            if d in rel:
                rr = 1 / rank
                break
        rrs.append(rr)
    n = len(retrieved)
    return [sum(recalls) / n, sum(rrs) / n]`,
    explanation: `<p>Theo các bài tổng hợp phỏng vấn 2026, <b>evaluation</b> là phần phân loại ứng viên mạnh nhất ở vòng AI. Nên biết thêm: precision@k, nDCG, hit rate, và các metric sinh câu trả lời (faithfulness, answer relevance — RAGAS, LLM-as-judge và các điểm yếu của nó).</p>`,
    complexity: { time: "O(Σ k)", space: "O(|relevant|)" },
    mode: "approx",
    tests: [
      { call: 'retrieval_metrics([["a","b","c"],["x","y","z"]], [["b"],["q","z"]], 3)', expected: "[0.75, 0.41666667]" },
      { call: 'retrieval_metrics([["a","b","c"]], [["c"]], 2)', expected: "[0.0, 0.0]" },
      { call: 'retrieval_metrics([["d1","d2"]], [["d1","d2"]], 5)', expected: "[1.0, 1.0]" },
    ],
  });

  P({
    id: "ml-cosine-top-k", title: "Top-K Cosine Similarity Search", vi: "Tìm Top-K theo cosine similarity", difficulty: "medium",
    tags: ["ml", "rag", "numpy", "heap"],
    packages: ["numpy"],
    desc: `<p>Cài đặt bước tìm kiếm của vector database (brute-force). Cho vector truy vấn <code>query</code> (d chiều), ma trận <code>docs</code> (N×d) và <code>k</code>. Trả về chỉ số k tài liệu có cosine similarity cao nhất, sắp xếp giảm dần; bằng nhau thì chỉ số nhỏ đứng trước.</p>
<p>Vector toàn 0 có similarity = 0. Có sẵn <code>numpy</code>.</p>`,
    examples: [{ input: "query = [1,0], docs = [[1,0],[0,1],[1,1],[-1,0]], k = 2", output: "[0, 2]" }],
    constraints: ["1 ≤ k ≤ N ≤ 10^5", "d ≤ 1536"],
    hints: ["Chuẩn hoá L2 các vector, cosine = tích vô hướng.", "Vector hoá bằng numpy: docs @ query.", "np.argsort với kind='stable' trên -scores để giữ thứ tự chỉ số khi bằng nhau."],
    starter: String.raw`import numpy as np

def top_k_cosine(query, docs, k):
    pass`,
    solution: String.raw`import numpy as np

def top_k_cosine(query, docs, k):
    q = np.asarray(query, dtype=float)
    D = np.asarray(docs, dtype=float)
    qn = np.linalg.norm(q)
    dn = np.linalg.norm(D, axis=1)
    denom = dn * qn
    scores = np.divide(D @ q, denom, out=np.zeros(len(D)), where=denom > 0)
    order = np.argsort(-scores, kind="stable")
    return order[:k].tolist()`,
    explanation: `<p>Brute-force O(N·d) là baseline. Với N lớn: dùng <code>np.argpartition</code> O(N) rồi sort k phần tử; và ở production dùng ANN index (HNSW, IVF-PQ) — nên nói được trade-off recall vs latency vs bộ nhớ.</p>`,
    complexity: { time: "O(N·d + N log N)", space: "O(N)" },
    tests: [
      { call: "top_k_cosine([1,0], [[1,0],[0,1],[1,1],[-1,0]], 2)", expected: "[0, 2]" },
      { call: "top_k_cosine([1,1], [[2,2],[1,1],[0,0],[1,0]], 3)", expected: "[0, 1, 3]" },
      { call: "top_k_cosine([0,1,0], [[0,0,1],[0,5,0],[0,-1,0]], 1)", expected: "[1]" },
    ],
  });

  P({
    id: "ml-kmeans", title: "K-Means From Scratch", vi: "Cài đặt K-Means từ đầu", difficulty: "medium",
    tags: ["ml", "numpy", "clustering"],
    packages: ["numpy"],
    desc: `<p>Cài đặt <code>kmeans(X, init_centroids, max_iter=100)</code> (thuật toán Lloyd) với tâm khởi tạo cho trước. Mỗi vòng:</p>
<ol><li>Gán mỗi điểm vào tâm gần nhất (khoảng cách Euclid, bằng nhau chọn tâm có chỉ số nhỏ).</li>
<li>Cập nhật tâm = trung bình các điểm được gán. Cụm rỗng giữ nguyên tâm cũ.</li>
<li>Dừng khi phép gán không đổi hoặc đạt max_iter.</li></ol>
<p>Trả về danh sách tâm cuối cùng (list các list).</p>`,
    examples: [{ input: "X = [[1,1],[1.5,2],[3,4],[5,7],[3.5,5],[4.5,5],[3.5,4.5]], init = [[1,1],[5,7]]", output: "[[1.25,1.5],[3.9,5.1]]" }],
    constraints: ["N ≤ 10^4", "k ≤ 50"],
    hints: ["Tính ma trận khoảng cách N×k bằng broadcasting: ((X[:,None,:] - C[None,:,:])**2).sum(-1).", "np.argmin trả về chỉ số nhỏ nhất khi bằng nhau."],
    starter: String.raw`import numpy as np

def kmeans(X, init_centroids, max_iter=100):
    pass`,
    solution: String.raw`import numpy as np

def kmeans(X, init_centroids, max_iter=100):
    X = np.asarray(X, dtype=float)
    C = np.asarray(init_centroids, dtype=float).copy()
    assign = None
    for _ in range(max_iter):
        d2 = ((X[:, None, :] - C[None, :, :]) ** 2).sum(axis=2)
        new_assign = d2.argmin(axis=1)
        if assign is not None and np.array_equal(new_assign, assign):
            break
        assign = new_assign
        for j in range(len(C)):
            members = X[assign == j]
            if len(members):
                C[j] = members.mean(axis=0)
    return C.tolist()`,
    explanation: `<p>Follow-up thường gặp: k-means++ khởi tạo, chọn k (elbow, silhouette), hội tụ về cực tiểu địa phương, độ phức tạp O(N·k·d·iter), mini-batch k-means khi dữ liệu không vừa RAM, k-means dùng trong IVF index của vector DB.</p>`,
    complexity: { time: "O(iter · N · k · d)", space: "O(N · k)" },
    mode: "approx",
    tests: [
      { call: "kmeans([[1,1],[1.5,2],[3,4],[5,7],[3.5,5],[4.5,5],[3.5,4.5]], [[1,1],[5,7]])", expected: "[[1.25,1.5],[3.9,5.1]]" },
      { call: "kmeans([[0,0],[0,1],[10,10],[10,11]], [[0,0],[10,10]])", expected: "[[0,0.5],[10,10.5]]" },
      { call: "kmeans([[0,0],[1,1]], [[0,0],[100,100]])", expected: "[[0.5,0.5],[100,100]]" },
    ],
  });

  P({
    id: "ml-scaled-dot-product-attention", title: "Scaled Dot-Product Attention", vi: "Cơ chế attention (có causal mask)", difficulty: "medium",
    tags: ["ml", "llm", "numpy", "transformer"],
    packages: ["numpy"],
    desc: `<p>Cài đặt <code>attention(Q, K, V, causal=False)</code> với Q (n×d), K (m×d), V (m×d_v):</p>
<p><code>Attention(Q,K,V) = softmax(Q·Kᵀ / √d) · V</code></p>
<p>Nếu <code>causal=True</code> (n = m), vị trí i chỉ được nhìn các vị trí j ≤ i. Trả về list n×d_v.</p>`,
    examples: [{ input: "Q = K = [[1,0],[0,1]], V = [[1,2],[3,4]], causal = True", output: "[[1,2],[2.3396,3.3396]]" }],
    constraints: ["n, m ≤ 512"],
    hints: ["Đặt score = -inf ở các vị trí bị che trước khi softmax.", "Softmax theo hàng, nhớ trừ max từng hàng."],
    starter: String.raw`import numpy as np

def attention(Q, K, V, causal=False):
    pass`,
    solution: String.raw`import numpy as np

def attention(Q, K, V, causal=False):
    Q, K, V = (np.asarray(a, dtype=float) for a in (Q, K, V))
    d = Q.shape[-1]
    scores = Q @ K.T / np.sqrt(d)
    if causal:
        n, m = scores.shape
        mask = np.triu(np.ones((n, m), dtype=bool), k=1)
        scores = np.where(mask, -np.inf, scores)
    scores = scores - scores.max(axis=-1, keepdims=True)
    w = np.exp(scores)
    w = w / w.sum(axis=-1, keepdims=True)
    return (w @ V).tolist()`,
    explanation: `<p>Vì sao chia √d: giữ phương sai của tích vô hướng ổn định, tránh softmax bão hoà. Follow-up: multi-head, độ phức tạp O(n²·d) theo độ dài chuỗi, KV cache khi sinh token, FlashAttention, GQA/MQA giảm kích thước KV cache.</p>`,
    complexity: { time: "O(n·m·d)", space: "O(n·m)" },
    mode: "approx",
    tests: [
      { call: "attention([[1,0],[0,1]], [[1,0],[0,1]], [[1,2],[3,4]], causal=True)", expected: "[[1.0,2.0],[2.33957,3.33957]]" },
      { call: "attention([[1,0],[0,1]], [[1,0],[0,1]], [[1,2],[3,4]])", expected: "[[1.66043,2.66043],[2.33957,3.33957]]" },
      { call: "attention([[0,0]], [[1,1],[2,2],[3,3]], [[3],[6],[9]])", expected: "[[6.0]]" },
    ],
  });

  P({
    id: "ml-nms", title: "Non-Maximum Suppression", vi: "Non-Maximum Suppression (IoU)", difficulty: "medium",
    tags: ["ml", "computer-vision", "sorting"],
    desc: `<p>Cho các bounding box <code>[x1, y1, x2, y2]</code>, điểm <code>scores</code> và ngưỡng <code>iou_threshold</code>. Cài đặt NMS: lặp lại — chọn box điểm cao nhất còn lại, loại mọi box có IoU <b>&gt;</b> ngưỡng với nó. Trả về chỉ số các box giữ lại theo thứ tự được chọn.</p>`,
    examples: [{ input: "boxes = [[0,0,10,10],[1,1,11,11],[20,20,30,30]], scores = [0.9,0.8,0.7], thr = 0.5", output: "[0, 2]" }],
    constraints: ["N ≤ 10^4"],
    hints: ["IoU = diện tích giao / diện tích hợp.", "Giao: max(0, min(x2) - max(x1)) × max(0, min(y2) - max(y1))."],
    starter: String.raw`def nms(boxes, scores, iou_threshold):
    pass`,
    solution: String.raw`def iou(a, b):
    iw = max(0.0, min(a[2], b[2]) - max(a[0], b[0]))
    ih = max(0.0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = iw * ih
    area = lambda r: (r[2] - r[0]) * (r[3] - r[1])
    union = area(a) + area(b) - inter
    return inter / union if union > 0 else 0.0

def nms(boxes, scores, iou_threshold):
    order = sorted(range(len(boxes)), key=lambda i: -scores[i])
    keep = []
    for i in order:
        if all(iou(boxes[i], boxes[j]) <= iou_threshold for j in keep):
            keep.append(i)
    return keep`,
    explanation: `<p>O(N²) đơn giản. Có thể vector hoá bằng numpy. Liên hệ: dedup kết quả retrieval gần trùng nhau (MMR) cũng dùng ý tưởng "chọn tốt nhất rồi phạt cái tương tự".</p>`,
    complexity: { time: "O(N²)", space: "O(N)" },
    tests: [
      { call: "nms([[0,0,10,10],[1,1,11,11],[20,20,30,30]], [0.9,0.8,0.7], 0.5)", expected: "[0, 2]" },
      { call: "nms([[0,0,10,10],[1,1,11,11],[20,20,30,30]], [0.6,0.95,0.7], 0.5)", expected: "[1, 2]" },
      { call: "nms([[0,0,10,10],[5,0,15,10]], [0.9,0.8], 0.4)", expected: "[0, 1]" },
      { call: "nms([[0,0,10,10],[5,0,15,10]], [0.9,0.8], 0.3)", expected: "[0]" },
    ],
  });

  P({
    id: "ml-bpe-merges", title: "Byte-Pair Encoding: Learn Merges", vi: "Huấn luyện tokenizer BPE", difficulty: "medium",
    tags: ["llm", "nlp", "hash", "string"],
    desc: `<p>Cài đặt bước huấn luyện tokenizer BPE. Cho danh sách từ <code>corpus</code> (có thể lặp) và số lần gộp <code>num_merges</code>. Ban đầu mỗi từ được tách thành từng ký tự.</p>
<ol><li>Đếm tần suất mọi cặp token kề nhau trên toàn corpus.</li>
<li>Chọn cặp nhiều nhất; bằng nhau chọn cặp nhỏ nhất theo thứ tự từ điển của tuple <code>(a, b)</code>.</li>
<li>Gộp mọi lần xuất hiện của cặp đó (quét trái → phải, không chồng lấn).</li>
<li>Lặp lại; dừng sớm nếu không còn cặp nào.</li></ol>
<p>Trả về danh sách các cặp đã gộp theo thứ tự, mỗi cặp là <code>(a, b)</code>.</p>`,
    examples: [{ input: 'corpus = ["hug","hug","pug","pun","bun"], num_merges = 2', output: '[("u","g"),("h","ug")]' }],
    constraints: ["len(corpus) ≤ 10^4"],
    hints: ["Gom các từ giống nhau bằng Counter để đếm nhanh hơn.", "Biểu diễn mỗi từ là tuple token."],
    starter: String.raw`def bpe_merges(corpus, num_merges):
    pass`,
    solution: String.raw`from collections import Counter

def bpe_merges(corpus, num_merges):
    words = Counter(tuple(w) for w in corpus)
    merges = []
    for _ in range(num_merges):
        pairs = Counter()
        for toks, f in words.items():
            for a, b in zip(toks, toks[1:]):
                pairs[(a, b)] += f
        if not pairs:
            break
        best = min(pairs, key=lambda p: (-pairs[p], p))
        merges.append(best)
        new_words = Counter()
        for toks, f in words.items():
            out, i = [], 0
            while i < len(toks):
                if i + 1 < len(toks) and (toks[i], toks[i + 1]) == best:
                    out.append(toks[i] + toks[i + 1])
                    i += 2
                else:
                    out.append(toks[i])
                    i += 1
            new_words[tuple(out)] += f
        words = new_words
    return merges`,
    explanation: `<p>Các LLM hiện đại dùng BPE ở mức byte. Câu hỏi thảo luận: vì sao tokenization ảnh hưởng chi phí (tiếng Việt tốn nhiều token hơn tiếng Anh), lỗi đếm ký tự, xử lý số; khác biệt BPE vs WordPiece vs SentencePiece/Unigram.</p>`,
    complexity: { time: "O(num_merges · tổng độ dài)", space: "O(tổng độ dài)" },
    tests: [
      { call: 'bpe_merges(["hug","hug","pug","pun","bun"], 2)', expected: '[("u","g"),("h","ug")]' },
      { call: 'bpe_merges(["aaab"], 3)', expected: '[("a","a"),("a","b"),("aa","ab")]' },
      { call: 'bpe_merges(["ab"], 5)', expected: '[("a","b")]' },
    ],
  });

  P({
    id: "ml-token-bucket", title: "Token Bucket Rate Limiter for an LLM API", vi: "Rate limiter token bucket cho LLM API", difficulty: "medium",
    tags: ["design", "llm", "system"],
    desc: `<p>Cài đặt <code>TokenBucket(capacity, refill_rate)</code> giới hạn số token LLM được dùng:</p>
<ul><li>Ban đầu thùng đầy (<code>capacity</code>), thời điểm cuối = 0.</li>
<li><code>allow(t, cost)</code>: trước hết nạp thêm <code>(t - last) · refill_rate</code> token (không vượt capacity), cập nhật last = t. Nếu đủ <code>cost</code> thì trừ và trả về True, ngược lại False (không trừ).</li></ul>
<p>Thời điểm <code>t</code> không giảm.</p>`,
    examples: [{ input: '["TokenBucket","allow","allow","allow"]\n[[10,1],[0,5],[0,5],[1,2]]', output: "[None,True,True,False]" }],
    constraints: ["Tối đa 10^5 lời gọi"],
    hints: ["Không cần timer chạy nền — nạp 'lười' (lazy) khi có request."],
    starter: String.raw`class TokenBucket:
    def __init__(self, capacity, refill_rate):
        pass

    def allow(self, t, cost):
        pass`,
    solution: String.raw`class TokenBucket:
    def __init__(self, capacity, refill_rate):
        self.capacity = capacity
        self.rate = refill_rate
        self.tokens = float(capacity)
        self.last = 0

    def allow(self, t, cost):
        self.tokens = min(self.capacity, self.tokens + (t - self.last) * self.rate)
        self.last = t
        if self.tokens >= cost:
            self.tokens -= cost
            return True
        return False`,
    explanation: `<p>Câu hỏi system design liên quan: rate limit theo user/tenant ở môi trường phân tán (Redis + Lua script), giới hạn cả RPM lẫn TPM, xử lý 429 bằng retry + exponential backoff + jitter, hàng đợi ưu tiên.</p>`,
    complexity: { time: "O(1) mỗi lời gọi", space: "O(1)" },
    tests: [
      { call: 'run_ops(TokenBucket, ["TokenBucket","allow","allow","allow","allow","allow","allow"], [[10,1],[0,5],[0,5],[1,2],[3,3],[100,10],[100,1]])', expected: "[None,True,True,False,True,True,False]" },
      { call: 'run_ops(TokenBucket, ["TokenBucket","allow","allow","allow"], [[4,0.5],[0,4],[2,1],[3,1]])', expected: "[None,True,True,False]" },
    ],
  });

  P({
    id: "ml-linear-regression-gd", title: "Linear Regression With Gradient Descent", vi: "Hồi quy tuyến tính bằng Gradient Descent", difficulty: "medium",
    tags: ["ml", "numpy", "optimization"],
    packages: ["numpy"],
    desc: `<p>Cài đặt <code>fit_linear(X, y, lr, epochs)</code> huấn luyện <code>ŷ = X·w + b</code> với loss MSE <code>L = mean((ŷ - y)²)</code> bằng batch gradient descent.</p>
<p>Khởi tạo w = 0, b = 0. Mỗi epoch cập nhật đồng thời: <code>w -= lr·∂L/∂w</code>, <code>b -= lr·∂L/∂b</code>. Trả về <code>[w_1, ..., w_d, b]</code>.</p>`,
    examples: [{ input: "X = [[1],[2],[3],[4]], y = [3,5,7,9], lr = 0.05, epochs = 2000", output: "[2.0, 1.0]" }],
    constraints: ["N ≤ 10^4, d ≤ 100"],
    hints: ["err = X·w + b - y", "∂L/∂w = (2/N)·Xᵀ·err, ∂L/∂b = (2/N)·Σerr"],
    starter: String.raw`import numpy as np

def fit_linear(X, y, lr, epochs):
    pass`,
    solution: String.raw`import numpy as np

def fit_linear(X, y, lr, epochs):
    X = np.asarray(X, dtype=float)
    y = np.asarray(y, dtype=float)
    n, d = X.shape
    w = np.zeros(d)
    b = 0.0
    for _ in range(epochs):
        err = X @ w + b - y
        gw = 2 / n * (X.T @ err)
        gb = 2 / n * err.sum()
        w -= lr * gw
        b -= lr * gb
    return w.tolist() + [b]`,
    explanation: `<p>Follow-up: learning rate quá lớn thì phân kỳ, chuẩn hoá feature giúp hội tụ nhanh, SGD/mini-batch, nghiệm đóng (normal equation) và khi nào không nên dùng, thêm L2 regularization (ridge).</p>`,
    complexity: { time: "O(epochs · N · d)", space: "O(d)" },
    mode: "approx",
    tests: [
      { call: "fit_linear([[1],[2],[3],[4]], [3,5,7,9], 0.05, 2000)", expected: "[2.0, 1.0]" },
      { call: "fit_linear([[1,0],[0,1],[1,1],[2,1]], [3.5,-1.5,1.5,4.5], 0.05, 5000)", expected: "[3.0, -2.0, 0.5]" },
      { call: "fit_linear([[1],[2]], [1,2], 0.1, 1)", expected: "[0.5, 0.3]" },
    ],
  });

  P({
    id: "ml-beam-search", title: "Beam Search Decoding", vi: "Giải mã Beam Search", difficulty: "hard",
    tags: ["llm", "nlp", "heap", "search"],
    desc: `<p>Cài đặt <code>beam_search(next_probs, beam_width, max_len)</code>. <code>next_probs(prefix)</code> nhận tuple các token đã sinh và trả về dict <code>token → xác suất</code>. Token <code>"&lt;eos&gt;"</code> kết thúc chuỗi.</p>
<ol><li>Bắt đầu với một beam rỗng, điểm 0 (tổng log-xác suất).</li>
<li>Mỗi bước: mở rộng mọi beam <b>còn sống</b> bằng mọi token, giữ lại <code>beam_width</code> ứng viên điểm cao nhất. Ứng viên kết thúc bằng &lt;eos&gt; chuyển sang danh sách đã xong, còn lại tiếp tục sống.</li>
<li>Dừng khi không còn beam sống hoặc đã chạy <code>max_len</code> bước.</li></ol>
<p>Trả về chuỗi có điểm cao nhất trong (đã xong ∪ còn sống), dạng list token, <b>không gồm</b> &lt;eos&gt;.</p>`,
    examples: [{ input: "P(A)=.5, P(B)=.4; sau A: P(eos)=.4, P(C)=.3; sau B: P(C)=.9; beam_width = 2", output: '["B","C"]', explain: "Greedy chọn A rồi eos (0.2), beam search tìm B C eos (0.36)." }],
    constraints: ["beam_width ≤ 10", "max_len ≤ 50"],
    hints: ["Dùng log để cộng thay vì nhân (tránh underflow).", "Sắp xếp ứng viên theo điểm rồi cắt beam_width, hoặc heapq.nlargest."],
    starter: String.raw`import math

def beam_search(next_probs, beam_width, max_len):
    pass`,
    solution: String.raw`import math

def beam_search(next_probs, beam_width, max_len):
    alive = [((), 0.0)]
    finished = []
    for _ in range(max_len):
        if not alive:
            break
        cands = []
        for seq, score in alive:
            for tok, p in next_probs(seq).items():
                if p > 0:
                    cands.append((seq + (tok,), score + math.log(p)))
        cands.sort(key=lambda c: -c[1])
        alive = []
        for seq, score in cands[:beam_width]:
            if seq[-1] == "<eos>":
                finished.append((seq[:-1], score))
            else:
                alive.append((seq, score))
    best = max(finished + alive, key=lambda c: c[1])
    return list(best[0])`,
    explanation: `<p>Beam width = 1 chính là greedy decoding. Thảo luận: length normalization (beam search ưu tiên chuỗi ngắn), so sánh với sampling (temperature, top-k, top-p), vì sao chatbot hiện đại thường dùng sampling thay vì beam search.</p>`,
    complexity: { time: "O(max_len · beam · V log(beam·V))", space: "O(beam · max_len)" },
    tests: [
      { call: "beam_search(lambda p: {(): {'A':0.5,'B':0.4,'<eos>':0.1}, ('A',): {'C':0.3,'D':0.3,'<eos>':0.4}, ('B',): {'C':0.9,'<eos>':0.1}}.get(p, {'<eos>':1.0}), 2, 5)", expected: '["B","C"]' },
      { call: "beam_search(lambda p: {(): {'A':0.5,'B':0.4,'<eos>':0.1}, ('A',): {'C':0.3,'D':0.3,'<eos>':0.4}, ('B',): {'C':0.9,'<eos>':0.1}}.get(p, {'<eos>':1.0}), 1, 5)", expected: '["A"]' },
      { call: "beam_search(lambda p: {(): {'A':0.5,'B':0.4,'<eos>':0.1}, ('A',): {'C':0.3,'D':0.3,'<eos>':0.4}, ('B',): {'C':0.9,'<eos>':0.1}}.get(p, {'<eos>':1.0}), 2, 1)", expected: '["A"]' },
    ],
  });
})();
