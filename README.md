# AI Engineer Interview Prep: ôn DSA & ML coding

Trang web tĩnh để ôn phỏng vấn **AI Engineer / Software Engineer**. Bạn viết và chạy code Python ngay trên trình duyệt, không cần cài đặt hay đăng nhập.

## Tính năng

- **80 bài tập** chia theo mức **Dễ (24) / Trung bình (42) / Khó (14)**, theo kiểu LeetCode/HackerRank:
  - 68 bài **DSA** kinh điển: hash map, two pointers, sliding window, binary search, stack, linked list, cây, đồ thị, heap, backtracking, DP, trie, union-find…
  - 12 bài **AI/ML coding**: softmax, cross-entropy, attention (causal mask), k-means, cosine top-k, NMS, BPE tokenizer, beam search, linear regression GD, chunking cho RAG, recall@k/MRR, rate limiter token bucket.
- **Chạy test ngay trên trình duyệt** bằng [Pyodide](https://pyodide.org) (Python 3 + NumPy) trong Web Worker. Code bị lặp vô hạn sẽ tự dừng sau 10 giây.
- Mỗi bài có đề bài tiếng Việt, ví dụ, ràng buộc, **gợi ý mở dần**, **lời giải + giải thích + độ phức tạp**, và ô ghi chú cá nhân.
- **Đồng hồ** theo mục tiêu thời gian phỏng vấn (15/30/45 phút), lọc theo độ khó/chủ đề/trạng thái, nút chọn bài ngẫu nhiên.
- **Mẫu thuật toán (patterns):** dấu hiệu nhận biết, code khung, bài luyện tập liên quan.
- **Lý thuyết AI:** 22 câu hỏi về LLM, RAG, evals, agents, production, ML nền tảng.
- **Xu hướng phỏng vấn 2026:** các vòng phỏng vấn, lộ trình 4 tuần, nguồn tham khảo.
- Tiến độ lưu trong `localStorage` của trình duyệt. Có giao diện sáng và tối.

## Chạy trên máy

Không cần build. Trang phải được phục vụ qua HTTP vì Web Worker không chạy với `file://`:

```bash
python -m http.server 5173
# mở http://localhost:5173
```

## Thêm bài mới

Thêm một object vào `js/problems/{easy,medium,hard,ml}.js`:

```js
P({
  id: "slug", title: "English title", vi: "Tên tiếng Việt",
  tags: ["array", "hash"],
  desc: `<p>HTML mô tả</p>`,
  examples: [{ input: "...", output: "...", explain: "..." }],
  constraints: ["..."],
  hints: ["..."],
  starter: String.raw`def f(x):\n    pass`,
  solution: String.raw`...`,
  explanation: `<p>...</p>`,
  complexity: { time: "O(n)", space: "O(1)" },
  mode: "exact",            // exact | unordered | deep_unordered | approx
  packages: ["numpy"],      // tuỳ chọn
  tests: [{ call: "f([1,2])", expected: "3" }],
});
```

Trong biểu thức test có sẵn các helper `build_list`, `list_to_arr`, `build_tree`, `tree_to_list`, `build_cycle`, `find_node` và `run_ops` (dùng cho bài thiết kế lớp).

Kiểm tra mọi lời giải mẫu đều vượt qua test của chính nó:

```bash
node tools/dump.js > problems.json && python tools/verify.py problems.json
```

GitHub Actions chạy bước kiểm tra này ở mỗi lần push.

## Cấu trúc

```
index.html
css/style.css
js/app.js          # giao diện, router, editor, lưu tiến độ
js/worker.js       # Web Worker chạy Pyodide
js/harness.py      # bộ chạy test Python (dùng chung cho trình duyệt và CI)
js/content.js      # patterns, câu hỏi AI, xu hướng
js/problems/*.js   # ngân hàng bài tập
tools/             # script kiểm tra lời giải
```
