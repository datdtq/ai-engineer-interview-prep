/* AI Engineer Interview Prep — single-page app, no build step. Bilingual: English / Tiếng Việt. */
(function () {
  "use strict";

  const PROBLEMS = window.PROBLEMS || [];
  const EN = window.PROBLEMS_EN || {};
  const BY_ID = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]));
  const DIFF_ORDER = { easy: 0, medium: 1, hard: 2 };
  const TARGET_MIN = { easy: 15, medium: 30, hard: 45 };
  PROBLEMS.sort((a, b) => (a.category === b.category ? 0 : a.category === "dsa" ? -1 : 1) || DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty]);
  PROBLEMS.forEach((p, i) => (p.num = i + 1));

  // ---------------- Storage ----------------
  const KEY = "aiprep.v1";
  const store = (() => {
    let s;
    try { s = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { s = {}; }
    s.progress = s.progress || {};
    s.qa = s.qa || {};
    return s;
  })();
  let saveTimer;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch {} }, 250);
  }
  const prog = (id) => (store.progress[id] = store.progress[id] || {});

  // ---------------- i18n ----------------
  let lang = store.lang === "vi" ? "vi" : "en";
  const STR = {
    en: {
      title: "AI Engineer Interview Prep — DSA & ML coding practice",
      brandSub: "AI Engineer · DSA",
      nav: { problems: "Problems", patterns: "Patterns", ai: "AI Theory", trends: "2026 Trends" },
      themeBtn: "Toggle light/dark theme",
      footer: 'Open source · Code runs in your browser with <a href="https://pyodide.org" target="_blank" rel="noopener">Pyodide</a>, progress is saved on your device (localStorage).',
      diff: { easy: "Easy", medium: "Medium", hard: "Hard" },
      heroTitle: "Algorithm practice for AI Engineer interviews",
      heroText: (n) => `${n} problems by difficulty, covering classic DSA and <b>ML coding</b> (softmax, attention, k-means, BPE, RAG metrics…). Write Python and run the tests right in your browser.`,
      random: "🎲 Random problem",
      totalSolved: "Total solved",
      all: "All", allTypes: "All types", aiml: "AI/ML coding", allTopics: "All topics",
      allStatus: "Any status", todo: "Not started", attempted: "In progress", solved: "Solved",
      search: "Search problems...",
      noMatch: "No problems match the filters.",
      back: "← Problems",
      tabs: { desc: "Description", hints: "Hints", sol: "Solution", notes: "Notes" },
      available: "available",
      prev: "‹ Prev", next: "Next ›",
      run: "▶ Run tests", reset: "↺ Reset code",
      timerTitle: (m) => `Click to start/pause · target ${m} min · double-click to reset`,
      markSolved: "Mark as solved", solvedBtn: "✓ Solved",
      example: "Example", input: "Input", output: "Output", explain: "Explanation",
      constraints: "Constraints", topics: "Topics",
      targetNote: (m) => `Target time in an interview: ~${m} minutes. Talk through your idea, complexity and edge cases before coding.`,
      hintsTitle: "Hints (reveal one at a time)", hint: "Hint", unlockHint: "🔒 Reveal hint",
      trySelf: "Try solving it yourself and check the hints first.", showSol: "Show solution",
      idea: "Approach", time: "Time", space: "Space", code: "Solution code", loadSol: "Copy into editor",
      confirmLoad: "Replace your current code with the reference solution?",
      confirmReset: "Restore the starter code? Your current code will be lost.",
      notesTitle: "Your notes", notesHelp: "Write down the key idea, mistakes you made, patterns you noticed. Saved automatically on your device.",
      notesPh: "e.g. use a hash map to store complements; forgot to handle the empty array...",
      preparing: "Preparing...", booting: "Starting Python (first run takes a few seconds)...", running: "Running tests...",
      loadingPkg: (p) => `Loading ${p}...`,
      timeout: "Time limit exceeded (10 seconds). The code may have an infinite loop or too high complexity.",
      error: "Error", syntaxErr: "Syntax error / error while loading code",
      passAll: "✓ All tests passed", fail: "✗ Not quite", test: "Test", tests: "tests", call: "Call:", got: "Result:", expected: "Expected:",
      solvedToast: "🎉 Correct! Marked as solved.", noProblems: "No problems match the filters",
      patternsTitle: "Algorithm Patterns",
      patternsText: "Recognizing the problem type is the most important skill. Each pattern lists: signals, a Python template and related practice problems.",
      whenUse: "When to use", practice: "Practice:", problemsCount: "problems",
      aiTitle: "AI Engineer theory questions",
      aiText: (k, n) => `Answer out loud first, then click to see a suggested answer. Tick "Got it" to track progress: <b>${k}/${n}</b>.`,
      openAll: "Expand all", closeAll: "Collapse all", gotIt: "Got it",
      trendsTitle: "AI Engineer interviews: trends for late 2026 – early 2027",
      trendsText: (u) => `Compiled from public articles, guides and interview reports (updated ${u}). These are general trends; every company has its own process.`,
      rounds: "Typical interview rounds", insights: "Key takeaways", plan: "Suggested 4-week plan", tips: "Tips for the coding round", sources: "Sources",
    },
    vi: {
      title: "AI Engineer Interview Prep — Ôn DSA & ML coding",
      brandSub: "AI Engineer · DSA",
      nav: { problems: "Bài tập", patterns: "Mẫu thuật toán", ai: "Lý thuyết AI", trends: "Xu hướng 2026" },
      themeBtn: "Đổi giao diện sáng/tối",
      footer: 'Mã nguồn mở · Code chạy bằng <a href="https://pyodide.org" target="_blank" rel="noopener">Pyodide</a> ngay trong trình duyệt, tiến độ lưu trên máy bạn (localStorage).',
      diff: { easy: "Dễ", medium: "Trung bình", hard: "Khó" },
      heroTitle: "Ôn tập thuật toán cho phỏng vấn AI Engineer",
      heroText: (n) => `${n} bài chia theo độ khó, gồm DSA kinh điển và bài <b>ML coding</b> (softmax, attention, k-means, BPE, RAG metrics…). Viết Python và chạy test ngay trên trình duyệt.`,
      random: "🎲 Bài ngẫu nhiên",
      totalSolved: "Tổng đã giải",
      all: "Tất cả", allTypes: "Mọi loại", aiml: "AI/ML coding", allTopics: "Mọi chủ đề",
      allStatus: "Mọi trạng thái", todo: "Chưa làm", attempted: "Đang làm", solved: "Đã giải",
      search: "Tìm theo tên bài (Việt/Anh)...",
      noMatch: "Không có bài nào khớp bộ lọc.",
      back: "← Danh sách",
      tabs: { desc: "Đề bài", hints: "Gợi ý", sol: "Lời giải", notes: "Ghi chú" },
      available: "có sẵn",
      prev: "‹ Trước", next: "Sau ›",
      run: "▶ Chạy test", reset: "↺ Code ban đầu",
      timerTitle: (m) => `Bấm để bắt đầu/tạm dừng · mục tiêu ${m} phút · nhấp đúp để đặt lại`,
      markSolved: "Đánh dấu đã giải", solvedBtn: "✓ Đã giải",
      example: "Ví dụ", input: "Input", output: "Output", explain: "Giải thích",
      constraints: "Ràng buộc", topics: "Chủ đề",
      targetNote: (m) => `Mục tiêu thời gian khi phỏng vấn: ~${m} phút. Hãy nói to ý tưởng, độ phức tạp và test case biên trước khi code.`,
      hintsTitle: "Gợi ý (mở từng cái một)", hint: "Gợi ý", unlockHint: "🔒 Mở gợi ý",
      trySelf: "Hãy thử tự giải và xem gợi ý trước nhé.", showSol: "Xem lời giải",
      idea: "Ý tưởng", time: "Thời gian", space: "Bộ nhớ", code: "Code mẫu", loadSol: "Chép vào editor",
      confirmLoad: "Thay code hiện tại bằng lời giải mẫu?",
      confirmReset: "Khôi phục code ban đầu? Code hiện tại sẽ mất.",
      notesTitle: "Ghi chú của bạn", notesHelp: "Ghi lại ý tưởng chính, lỗi đã mắc, pattern nhận ra. Lưu tự động trên máy bạn.",
      notesPh: "Ví dụ: dùng hash map lưu phần bù; quên xử lý mảng rỗng...",
      preparing: "Đang chuẩn bị...", booting: "Đang khởi động Python (lần đầu mất vài giây)...", running: "Đang chạy test...",
      loadingPkg: (p) => `Đang tải thư viện ${p}...`,
      timeout: "Quá thời gian (10 giây). Code có thể bị lặp vô hạn hoặc độ phức tạp quá cao.",
      error: "Lỗi", syntaxErr: "Lỗi cú pháp / khi nạp code",
      passAll: "✓ Vượt qua tất cả", fail: "✗ Chưa đúng", test: "Test", tests: "test", call: "Gọi:", got: "Kết quả:", expected: "Mong đợi:",
      solvedToast: "🎉 Chính xác! Đã đánh dấu là đã giải.", noProblems: "Không có bài nào khớp bộ lọc",
      patternsTitle: "Mẫu thuật toán (Patterns)",
      patternsText: "Nhận diện dạng bài là kỹ năng quan trọng nhất. Mỗi mẫu gồm: dấu hiệu nhận biết, code khung Python và các bài luyện tập liên quan.",
      whenUse: "Khi nào dùng", practice: "Luyện tập:", problemsCount: "bài",
      aiTitle: "Câu hỏi lý thuyết AI Engineer",
      aiText: (k, n) => `Tự trả lời thành tiếng trước, rồi mới bấm để xem đáp án gợi ý. Đánh dấu "Đã nắm" để theo dõi tiến độ: <b>${k}/${n}</b>.`,
      openAll: "Mở tất cả", closeAll: "Đóng tất cả", gotIt: "Đã nắm",
      trendsTitle: "Phỏng vấn AI Engineer: xu hướng cuối 2026 – đầu 2027",
      trendsText: (u) => `Tổng hợp từ các bài viết, hướng dẫn và báo cáo phỏng vấn công khai (cập nhật ${u}). Đây là xu hướng chung, mỗi công ty có quy trình riêng.`,
      rounds: "Các vòng phỏng vấn thường gặp", insights: "Điểm đáng chú ý", plan: "Lộ trình 4 tuần gợi ý", tips: "Mẹo trong buổi coding", sources: "Nguồn tham khảo",
    },
  };
  const t = () => STR[lang];
  const L = (obj) => (obj && typeof obj === "object" && !Array.isArray(obj) && ("en" in obj || "vi" in obj) ? obj[lang] ?? obj.en : obj);

  const TAGS = {
    array: ["Array", "Mảng"], hash: ["Hash map", "Hash map"], string: ["String", "Chuỗi"], stack: ["Stack", "Stack"],
    "linked-list": ["Linked list", "Linked list"], "two-pointers": ["Two pointers", "Hai con trỏ"], greedy: ["Greedy", "Tham lam"],
    tree: ["Tree", "Cây"], dfs: ["DFS", "DFS"], bfs: ["BFS", "BFS"], "binary-search": ["Binary search", "Binary search"],
    dp: ["Dynamic programming", "Quy hoạch động"], math: ["Math", "Toán"], bit: ["Bit manipulation", "Bit"],
    "sliding-window": ["Sliding window", "Cửa sổ trượt"], sorting: ["Sorting", "Sắp xếp"], heap: ["Heap", "Heap"],
    "bucket-sort": ["Bucket sort", "Bucket sort"], "prefix-sum": ["Prefix sum", "Prefix sum"], graph: ["Graph", "Đồ thị"],
    "topological-sort": ["Topological sort", "Topo sort"], matrix: ["Matrix", "Ma trận"], design: ["Design", "Thiết kế"],
    quickselect: ["Quickselect", "Quickselect"], intervals: ["Intervals", "Khoảng"], bst: ["BST", "BST"],
    backtracking: ["Backtracking", "Quay lui"], "monotonic-stack": ["Monotonic stack", "Monotonic stack"], trie: ["Trie", "Trie"],
    "shortest-path": ["Shortest path", "Đường ngắn nhất"], "union-find": ["Union-Find", "Union-Find"],
    "divide-and-conquer": ["Divide and conquer", "Chia để trị"], "monotonic-queue": ["Monotonic queue", "Monotonic queue"],
    recursion: ["Recursion", "Đệ quy"], ml: ["ML", "ML"], llm: ["LLM", "LLM"], rag: ["RAG", "RAG"], numpy: ["NumPy", "NumPy"],
    evaluation: ["Evaluation", "Đánh giá"], clustering: ["Clustering", "Phân cụm"], transformer: ["Transformer", "Transformer"],
    "computer-vision": ["Computer vision", "Thị giác máy"], nlp: ["NLP", "NLP"], system: ["Systems", "Hệ thống"],
    optimization: ["Optimization", "Tối ưu"], search: ["Search", "Tìm kiếm"],
  };
  const tagName = (tg) => (TAGS[tg] ? TAGS[tg][lang === "en" ? 0 : 1] : tg);

  // Problem text in the current language (falls back to the Vietnamese source).
  function view(p) {
    if (lang === "vi") return p;
    const e = EN[p.id] || {};
    return Object.assign({}, p, {
      desc: e.desc || p.desc,
      hints: e.hints || p.hints,
      explanation: e.explanation || p.explanation,
      constraints: e.constraints || p.constraints,
      complexity: e.complexity || p.complexity,
      examples: p.examples.map((ex, i) => Object.assign({}, ex, (e.examples || [])[i] || {})),
    });
  }

  // ---------------- Utilities ----------------
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function toast(msg) {
    let el = $(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._h);
    el._h = setTimeout(() => el.classList.remove("show"), 2200);
  }
  function highlight(el) {
    el.querySelectorAll("pre.code[data-py]").forEach((pre) => {
      const src = pre.textContent;
      if (window.CodeMirror && CodeMirror.runMode) {
        pre.textContent = "";
        pre.classList.add("cm-s-default");
        CodeMirror.runMode(src, "python", pre);
      }
    });
  }
  const codeBlock = (src) => `<pre class="code" data-py>${esc(src)}</pre>`;

  // ---------------- Theme & language ----------------
  const root = document.documentElement;
  root.dataset.theme = store.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  $("#themeBtn").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.theme = root.dataset.theme;
    save();
  };
  function applyChrome() {
    root.lang = lang;
    document.title = t().title;
    $(".brand-text small").textContent = t().brandSub;
    document.querySelectorAll("#nav a").forEach((a) => (a.textContent = t().nav[a.dataset.route]));
    $("#themeBtn").title = t().themeBtn;
    $("#themeBtn").setAttribute("aria-label", t().themeBtn);
    $(".footer").innerHTML = t().footer;
    document.querySelectorAll("#langSwitch button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  }
  $("#langSwitch").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b || b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    store.lang = lang;
    save();
    applyChrome();
    route(true);
  };

  // ---------------- Python runner (Web Worker + Pyodide) ----------------
  const runner = {
    worker: null, ready: null, pending: null, seq: 0,
    start() {
      this.worker = new Worker("js/worker.js");
      this.ready = new Promise((resolve, reject) => {
        this._readyResolve = resolve;
        this._readyReject = reject;
      });
      this.worker.onmessage = (e) => {
        const m = e.data;
        if (m.status === "ready") return this._readyResolve();
        if (m.status === "fatal") return this._readyReject(new Error(m.msg));
        const p = this.pending;
        if (!p || m.id !== p.id) return;
        if (m.status === "loading") { p.onStatus && p.onStatus(t().loadingPkg(m.pkg)); p.arm(90000); return; }
        clearTimeout(p.timer);
        this.pending = null;
        m.status === "done" ? p.resolve(m) : p.reject(new Error(m.msg));
      };
      this.worker.onerror = (e) => this._readyReject && this._readyReject(new Error(e.message || "Worker error"));
    },
    async run(problem, code, onStatus) {
      if (!this.worker) this.start();
      onStatus && onStatus(t().booting);
      await this.ready;
      onStatus && onStatus(t().running);
      return new Promise((resolve, reject) => {
        const id = ++this.seq;
        const p = { id, resolve, reject, onStatus, timer: null };
        p.arm = (ms) => {
          clearTimeout(p.timer);
          p.timer = setTimeout(() => {
            // Infinite loop / too slow: kill the worker and start a fresh one next time
            this.worker.terminate();
            this.worker = null;
            this.pending = null;
            reject(new Error(t().timeout));
          }, ms);
        };
        this.pending = p;
        p.arm(10000);
        this.worker.postMessage({ id, code, tests: problem.tests, mode: problem.mode || "exact", packages: problem.packages || [] });
      });
    },
  };

  // ---------------- Router ----------------
  let cleanup = null;
  function route(keepScroll) {
    if (cleanup) { cleanup(); cleanup = null; }
    const h = location.hash.replace(/^#/, "") || "/";
    const parts = h.split("/").filter(Boolean);
    let name = "problems";
    if (parts[0] === "p" && BY_ID[parts[1]]) name = "problem";
    else if (["patterns", "ai", "trends"].includes(parts[0])) name = parts[0];
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === (name === "problem" ? "problems" : name)));
    const app = $("#app");
    app.onclick = null;
    const y = window.scrollY;
    if (name === "problem") cleanup = renderProblem(app, BY_ID[parts[1]]);
    else if (name === "patterns") renderPatterns(app, keepScroll === true ? null : parts[1]);
    else if (name === "ai") renderAI(app);
    else if (name === "trends") renderTrends(app);
    else renderList(app);
    window.scrollTo(0, keepScroll === true ? y : 0);
  }
  window.addEventListener("hashchange", () => route(false));

  // ---------------- Problem list ----------------
  const filters = Object.assign({ diff: "all", cat: "all", tag: "", status: "all", q: "" }, JSON.parse(sessionStorage.getItem("aiprep.filters") || "{}"));
  function setFilter(k, v) { filters[k] = v; sessionStorage.setItem("aiprep.filters", JSON.stringify(filters)); }
  function statusOf(id) { return (store.progress[id] || {}).status || "todo"; }

  function renderList(app) {
    const T = t();
    const allTags = [...new Set(PROBLEMS.flatMap((p) => p.tags))].sort((a, b) => tagName(a).localeCompare(tagName(b), lang));
    const count = (pred) => PROBLEMS.filter(pred).length;
    const solved = (pred) => PROBLEMS.filter((p) => pred(p) && statusOf(p.id) === "solved").length;
    const stat = (cls, label, pred) => {
      const total = count(pred), s = solved(pred);
      return `<div class="card stat ${cls}"><div class="label"><span>${label}</span><span>${total ? Math.round((s / total) * 100) : 0}%</span></div>
        <div class="value">${s}<small> / ${total}</small></div><div class="bar"><span style="width:${total ? (s / total) * 100 : 0}%"></span></div></div>`;
    };

    app.innerHTML = `
      <div class="hero">
        <div>
          <h1>${T.heroTitle}</h1>
          <p>${T.heroText(PROBLEMS.length)}</p>
        </div>
        <button class="btn primary" id="randomBtn">${T.random}</button>
      </div>
      <div class="stats">
        ${stat("", T.totalSolved, () => true)}
        ${stat("easy", T.diff.easy, (p) => p.difficulty === "easy")}
        ${stat("medium", T.diff.medium, (p) => p.difficulty === "medium")}
        ${stat("hard", T.diff.hard, (p) => p.difficulty === "hard")}
      </div>
      <div class="card filters">
        <div class="seg" id="fDiff">
          ${["all", "easy", "medium", "hard"].map((d) => `<button data-v="${d}" class="${d}">${d === "all" ? T.all : T.diff[d]}</button>`).join("")}
        </div>
        <div class="seg" id="fCat">
          <button data-v="all">${T.allTypes}</button><button data-v="dsa">DSA</button><button data-v="ml">${T.aiml}</button>
        </div>
        <select class="input" id="fTag"><option value="">${T.allTopics}</option>${allTags.map((tg) => `<option value="${tg}">${esc(tagName(tg))}</option>`).join("")}</select>
        <select class="input" id="fStatus">
          <option value="all">${T.allStatus}</option><option value="todo">${T.todo}</option><option value="attempted">${T.attempted}</option><option value="solved">${T.solved}</option>
        </select>
        <input class="input search" id="fQ" placeholder="${esc(T.search)}" />
      </div>
      <div class="card plist" id="plist"></div>`;

    [["#fDiff", "diff"], ["#fCat", "cat"]].forEach(([sel, key]) => {
      const el = $(sel);
      const paint = () => el.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.v === filters[key]));
      paint();
      el.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; setFilter(key, b.dataset.v); paint(); drawRows(); };
    });
    $("#fTag").value = filters.tag;
    $("#fStatus").value = filters.status;
    $("#fQ").value = filters.q;
    $("#fTag").onchange = (e) => { setFilter("tag", e.target.value); drawRows(); };
    $("#fStatus").onchange = (e) => { setFilter("status", e.target.value); drawRows(); };
    $("#fQ").oninput = (e) => { setFilter("q", e.target.value); drawRows(); };

    function visible() {
      const q = filters.q.trim().toLowerCase();
      return PROBLEMS.filter((p) =>
        (filters.diff === "all" || p.difficulty === filters.diff) &&
        (filters.cat === "all" || p.category === filters.cat) &&
        (!filters.tag || p.tags.includes(filters.tag)) &&
        (filters.status === "all" || statusOf(p.id) === filters.status) &&
        (!q || (p.title + " " + p.vi + " " + p.id).toLowerCase().includes(q)));
    }
    $("#randomBtn").onclick = () => {
      const pool = visible().filter((p) => statusOf(p.id) !== "solved");
      const list = pool.length ? pool : visible();
      if (!list.length) return toast(T.noProblems);
      location.hash = "#/p/" + list[Math.floor(Math.random() * list.length)].id;
    };

    function drawRows() {
      const rows = visible();
      const el = $("#plist");
      if (!rows.length) { el.innerHTML = `<div class="empty">${T.noMatch}</div>`; return; }
      el.innerHTML = rows.map((p) => {
        const st = statusOf(p.id);
        return `<div class="prow" data-id="${p.id}">
          <span class="status-dot ${st}" title="${T[st]}">${st === "solved" ? "✓" : ""}</span>
          <div class="t">${p.num}. ${esc(p.title)}${p.category === "ml" ? '<span class="ml-pill">AI/ML</span>' : ""}${lang === "vi" ? `<small>${esc(p.vi)}</small>` : ""}</div>
          <div><span class="badge ${p.difficulty}">${T.diff[p.difficulty]}</span></div>
          <div class="tags">${p.tags.map((tg) => `<button class="tag" data-tag="${tg}">${esc(tagName(tg))}</button>`).join("")}</div>
        </div>`;
      }).join("");
    }
    $("#plist").onclick = (e) => {
      const tag = e.target.closest(".tag");
      if (tag) { e.stopPropagation(); setFilter("tag", tag.dataset.tag); $("#fTag").value = tag.dataset.tag; drawRows(); return; }
      const row = e.target.closest(".prow");
      if (row) location.hash = "#/p/" + row.dataset.id;
    };
    drawRows();
  }

  // ---------------- Problem page ----------------
  function renderProblem(app, src) {
    const T = t();
    const p = view(src);
    const pr = prog(p.id);
    const idx = PROBLEMS.indexOf(src);
    const prev = PROBLEMS[idx - 1], next = PROBLEMS[idx + 1];
    let tab = "desc";
    let hintsShown = 0;
    let solutionShown = false;

    app.innerHTML = `
      <div class="workspace">
        <section class="card pane">
          <div class="pane-head">
            <a class="btn small" href="#/">${T.back}</a>
            <div class="tabs" id="ptabs">
              ${["desc", "hints", "sol", "notes"].map((k) => `<button data-t="${k}">${T.tabs[k]}</button>`).join("")}
            </div>
          </div>
          <div class="pane-body" id="pbody"></div>
        </section>
        <section class="card pane">
          <div class="pane-head">
            <strong style="font-size:14px">Python 3</strong>
            ${p.packages ? `<span class="muted" style="font-size:13px">· ${p.packages.join(", ")} ${T.available}</span>` : ""}
            <span style="flex:1"></span>
            ${prev ? `<a class="btn small" href="#/p/${prev.id}" title="${esc(prev.title)}">${T.prev}</a>` : ""}
            ${next ? `<a class="btn small" href="#/p/${next.id}" title="${esc(next.title)}">${T.next}</a>` : ""}
          </div>
          <div class="editor-wrap"><textarea id="code"></textarea></div>
          <div class="toolbar">
            <button class="btn primary" id="runBtn" title="Ctrl + Enter">${T.run}</button>
            <button class="btn" id="resetBtn">${T.reset}</button>
            <span class="spacer"></span>
            <span class="timer" id="timer" title="${esc(T.timerTitle(TARGET_MIN[p.difficulty]))}">⏱ 00:00</span>
            <button class="btn" id="solvedBtn"></button>
          </div>
          <div class="results" id="results"></div>
        </section>
      </div>`;

    const body = $("#pbody");
    function paintTabs() { document.querySelectorAll("#ptabs button").forEach((b) => b.classList.toggle("on", b.dataset.t === tab)); }
    function drawTab() {
      paintTabs();
      if (tab === "desc") {
        body.innerHTML = `
          <div class="ptitle"><h1>${p.num}. ${esc(p.title)}</h1><span class="badge ${p.difficulty}">${T.diff[p.difficulty]}</span></div>
          ${lang === "vi" ? `<div class="subtitle">${esc(p.vi)}</div>` : `<div style="height:10px"></div>`}
          ${p.desc}
          ${p.examples.map((ex, i) => `<div class="section-title">${T.example} ${i + 1}</div><div class="example"><b>${T.input}:</b> ${esc(ex.input)}\n<b>${T.output}:</b> ${esc(ex.output)}${ex.explain ? `\n<b>${T.explain}:</b> ${esc(ex.explain)}` : ""}</div>`).join("")}
          <div class="section-title">${T.constraints}</div><ul class="clean">${p.constraints.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
          <div class="section-title">${T.topics}</div>
          <div>${p.tags.map((tg) => `<a class="tag" href="#/patterns/${patternFor(tg) || ""}">${esc(tagName(tg))}</a>`).join("")}</div>
          <p class="note" style="margin-top:16px">${T.targetNote(TARGET_MIN[p.difficulty])}</p>`;
      } else if (tab === "hints") {
        body.innerHTML = `<h3>${T.hintsTitle}</h3>` +
          p.hints.map((h, i) => i < hintsShown
            ? `<div class="hint"><b>${T.hint} ${i + 1}:</b> ${h}</div>`
            : `<div class="hint hint-locked" data-i="${i}">${T.unlockHint} ${i + 1}</div>`).join("");
        body.querySelectorAll(".hint-locked").forEach((el) => el.onclick = () => { hintsShown = Math.max(hintsShown, +el.dataset.i + 1); drawTab(); });
      } else if (tab === "sol") {
        if (!solutionShown) {
          body.innerHTML = `<div class="spoiler"><p>${T.trySelf}</p><button class="btn primary" id="showSol">${T.showSol}</button></div>`;
          $("#showSol").onclick = () => { solutionShown = true; drawTab(); };
        } else {
          body.innerHTML = `<h3>${T.idea}</h3>${p.explanation}
            <div class="complexity"><div>⏱ ${T.time}: <b>${esc(p.complexity.time)}</b></div><div>💾 ${T.space}: <b>${esc(p.complexity.space)}</b></div></div>
            <h3>${T.code}</h3>${codeBlock(p.solution)}
            <button class="btn small" id="loadSol">${T.loadSol}</button>`;
          highlight(body);
          $("#loadSol").onclick = () => { if (confirm(T.confirmLoad)) setCode(p.solution); };
        }
      } else {
        body.innerHTML = `<h3>${T.notesTitle}</h3><p class="muted" style="font-size:14px">${T.notesHelp}</p>
          <textarea class="input notes" id="notes" placeholder="${esc(T.notesPh)}">${esc(pr.notes || "")}</textarea>`;
        $("#notes").oninput = (e) => { pr.notes = e.target.value; save(); };
      }
      body.scrollTop = 0;
    }
    $("#ptabs").onclick = (e) => { const b = e.target.closest("button"); if (b) { tab = b.dataset.t; drawTab(); } };
    drawTab();

    // Editor
    const ta = $("#code");
    ta.value = pr.code || p.starter;
    let cm = null;
    if (window.CodeMirror) {
      cm = CodeMirror.fromTextArea(ta, {
        mode: "python", lineNumbers: true, indentUnit: 4, tabSize: 4, indentWithTabs: false,
        matchBrackets: true, autoCloseBrackets: true,
        extraKeys: {
          Tab: (c) => c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    ", "end"),
          "Shift-Tab": (c) => c.indentSelection("subtract"),
          "Ctrl-Enter": () => run(), "Cmd-Enter": () => run(),
        },
      });
      cm.on("change", () => { pr.code = cm.getValue(); save(); });
    } else {
      ta.className = "fallback";
      ta.oninput = () => { pr.code = ta.value; save(); };
      ta.onkeydown = (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) run(); };
    }
    const getCode = () => (cm ? cm.getValue() : ta.value);
    function setCode(v) { cm ? cm.setValue(v) : (ta.value = v); pr.code = v; save(); }
    $("#resetBtn").onclick = () => { if (confirm(T.confirmReset)) setCode(p.starter); };

    function paintSolved() {
      const b = $("#solvedBtn");
      const solved = pr.status === "solved";
      b.className = "btn" + (solved ? " success" : "");
      b.textContent = solved ? T.solvedBtn : T.markSolved;
    }
    $("#solvedBtn").onclick = () => {
      pr.status = pr.status === "solved" ? "attempted" : "solved";
      if (pr.status === "solved") pr.solvedAt = Date.now();
      save(); paintSolved();
    };
    paintSolved();

    // Timer
    let elapsed = pr.elapsed || 0, running = false, tick = null, startedAt = 0;
    const timerEl = $("#timer");
    function paintTimer() {
      const total = elapsed + (running ? Date.now() - startedAt : 0);
      const s = Math.floor(total / 1000);
      timerEl.textContent = `${running ? "⏱" : "⏸"} ${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      timerEl.classList.toggle("running", running);
      timerEl.classList.toggle("over", s > TARGET_MIN[p.difficulty] * 60);
    }
    function stopTimer() {
      if (!running) return;
      elapsed += Date.now() - startedAt; running = false; clearInterval(tick);
      pr.elapsed = elapsed; save();
    }
    timerEl.onclick = () => {
      if (running) stopTimer();
      else { running = true; startedAt = Date.now(); tick = setInterval(paintTimer, 500); }
      paintTimer();
    };
    timerEl.ondblclick = () => { stopTimer(); elapsed = 0; pr.elapsed = 0; save(); paintTimer(); };
    paintTimer();

    // Run
    const resultsEl = $("#results");
    let busy = false;
    async function run() {
      if (busy) return;
      busy = true;
      const btn = $("#runBtn");
      btn.disabled = true;
      if (!pr.status) { pr.status = "attempted"; save(); }
      resultsEl.innerHTML = `<div class="muted">${T.preparing}</div>`;
      try {
        const m = await runner.run(p, getCode(), (msg) => { resultsEl.innerHTML = `<div class="muted">${esc(msg)}</div>`; });
        showResults(m);
      } catch (err) {
        resultsEl.innerHTML = `<div class="res-summary bad">${T.error}</div><div class="err">${esc(err.message)}</div>`;
      } finally {
        busy = false;
        if (document.body.contains(btn)) btn.disabled = false;
      }
    }
    function showResults(m) {
      const d = m.data;
      if (d.compileError) {
        resultsEl.innerHTML = `<div class="res-summary bad">${T.syntaxErr}</div><div class="err">${esc(d.compileError)}</div>`;
        return;
      }
      const okCount = d.results.filter((r) => r.ok).length;
      const all = okCount === d.results.length;
      const totalMs = d.results.reduce((a, r) => a + (r.ms || 0), 0);
      resultsEl.innerHTML = `<div class="res-summary ${all ? "ok" : "bad"}">${all ? T.passAll : T.fail}: ${okCount}/${d.results.length} ${T.tests} · ${totalMs.toFixed(1)} ms</div>
        ${d.results.map((r, i) => `<div class="case ${r.ok ? "ok" : "bad"}">
          <div class="h">${r.ok ? "✓" : "✗"} ${T.test} ${i + 1}</div>
          <div class="row"><span>${T.call}</span> ${esc(r.call)}</div>
          ${r.error ? `<div class="row err">${esc(r.error)}</div>` : `<div class="row"><span>${T.got}</span> ${esc(r.got)}</div>`}
          ${!r.ok ? `<div class="row"><span>${T.expected}</span> ${esc(r.expected)}</div>` : ""}
        </div>`).join("")}
        ${m.stdout ? `<div class="section-title">stdout</div><pre class="code">${esc(m.stdout)}</pre>` : ""}`;
      if (all && pr.status !== "solved") {
        pr.status = "solved"; pr.solvedAt = Date.now(); save(); paintSolved(); stopTimer(); paintTimer();
        toast(T.solvedToast);
      }
    }
    $("#runBtn").onclick = run;

    // Warm up Python in the background so the first run is faster
    if (!runner.worker) { try { runner.start(); } catch {} }

    return () => { stopTimer(); };
  }

  // ---------------- Patterns ----------------
  function patternFor(tag) {
    const pt = window.PATTERNS.find((x) => x.tags.includes(tag));
    return pt ? pt.id : null;
  }
  function renderPatterns(app, focus) {
    const T = t();
    const pats = window.PATTERNS;
    app.innerHTML = `
      <h1>${T.patternsTitle}</h1>
      <p class="muted">${T.patternsText}</p>
      <div class="toc">${pats.map((x) => `<a class="tag" href="#/patterns/${x.id}">${esc(L(x.name))}</a>`).join("")}</div>
      <div class="grid2">
        ${pats.map((x) => {
          const linked = PROBLEMS.filter((p) => p.tags.some((tg) => x.tags.includes(tg)));
          return `<div class="card pcard" id="pat-${x.id}">
            <h3>${esc(L(x.name))} ${linked.length ? `<span class="muted" style="font-size:13px;font-weight:500">${linked.filter((p) => statusOf(p.id) === "solved").length}/${linked.length} ${T.problemsCount}</span>` : ""}</h3>
            <div class="section-title" style="margin-top:4px">${T.whenUse}</div>
            <ul>${L(x.signals).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            ${codeBlock(x.code)}
            <p class="note">${esc(L(x.notes))}</p>
            ${linked.length ? `<div class="linked"><b>${T.practice}</b> ${linked.map((p) => `<a href="#/p/${p.id}"><span class="badge ${p.difficulty}" style="padding:0 6px">${T.diff[p.difficulty][0]}</span> ${esc(p.title)}${statusOf(p.id) === "solved" ? " ✓" : ""}</a>`).join("")}</div>` : ""}
          </div>`;
        }).join("")}
      </div>`;
    highlight(app);
    if (focus) {
      const el = document.getElementById("pat-" + focus);
      if (el) { setTimeout(() => el.scrollIntoView({ block: "start" }), 0); el.style.outline = "2px solid var(--accent)"; }
    }
  }

  // ---------------- AI theory ----------------
  function renderAI(app) {
    const T = t();
    const QA = window.AI_QA;
    const groups = [...new Set(QA.map((x) => L(x.group)))];
    const known = QA.filter((_, i) => store.qa[i]).length;
    app.innerHTML = `
      <h1>${T.aiTitle}</h1>
      <p class="muted">${T.aiText(known, QA.length)}</p>
      <div style="display:flex;gap:8px;margin:10px 0 4px"><button class="btn small" id="openAll">${T.openAll}</button><button class="btn small" id="closeAll">${T.closeAll}</button></div>
      ${groups.map((g) => `<h2 class="group-title">${esc(g)}</h2>` + QA.map((x, i) => L(x.group) !== g ? "" : `
        <div class="card qa" data-i="${i}">
          <div class="q"><span class="arrow">▶</span><span>${esc(L(x.q))}</span>
            <label class="know"><input type="checkbox" ${store.qa[i] ? "checked" : ""} data-k="${i}" /> ${T.gotIt}</label></div>
          <div class="a">${esc(L(x.a))}</div>
        </div>`).join("")).join("")}`;
    app.onclick = (e) => {
      if (e.target.matches("input[data-k]")) { store.qa[e.target.dataset.k] = e.target.checked; save(); return; }
      if (e.target.closest(".know")) return;
      const q = e.target.closest(".q");
      if (q) q.parentElement.classList.toggle("open");
    };
    $("#openAll").onclick = () => app.querySelectorAll(".qa").forEach((x) => x.classList.add("open"));
    $("#closeAll").onclick = () => app.querySelectorAll(".qa").forEach((x) => x.classList.remove("open"));
  }

  // ---------------- Trends ----------------
  function renderTrends(app) {
    const T = t();
    const D = window.TRENDS;
    app.innerHTML = `
      <h1>${T.trendsTitle}</h1>
      <p class="muted">${T.trendsText(esc(D.updated))}</p>
      <h2 class="group-title">${T.rounds}</h2>
      <div class="rounds">${D.rounds.map((r, i) => `<div class="card round"><div class="n">${i + 1}</div><h3>${esc(L(r.name))}</h3><div class="muted" style="font-size:14px">${esc(L(r.desc))}</div></div>`).join("")}</div>
      <h2 class="group-title">${T.insights}</h2>
      <div class="card" style="padding:14px 18px"><ul class="insights">${D.insights.map((s) => `<li>${esc(L(s))}</li>`).join("")}</ul></div>
      <h2 class="group-title">${T.plan}</h2>
      <div class="weeks">${D.plan.map((w) => `<div class="card week"><h3>${esc(L(w.week))}</h3><ul>${L(w.items).map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
      <h2 class="group-title">${T.tips}</h2>
      <div class="card" style="padding:14px 18px"><ol>${L(D.tips).map((x) => `<li>${esc(x)}</li>`).join("")}</ol></div>
      <h2 class="group-title">${T.sources}</h2>
      <ul class="sources">${D.sources.map(([title, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(title)}</a>${lang === "en" && /(itviec|careerlink|\/vi\/)/.test(u) ? ' <span class="muted">(in Vietnamese)</span>' : ""}</li>`).join("")}</ul>`;
  }

  applyChrome();
  route(false);
})();
