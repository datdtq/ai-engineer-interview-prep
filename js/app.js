/* AI Engineer Interview Prep — ứng dụng một trang, không cần build */
(function () {
  "use strict";

  const PROBLEMS = window.PROBLEMS || [];
  const BY_ID = Object.fromEntries(PROBLEMS.map((p) => [p.id, p]));
  const DIFF_ORDER = { easy: 0, medium: 1, hard: 2 };
  const DIFF_VI = { easy: "Dễ", medium: "Trung bình", hard: "Khó" };
  const TARGET_MIN = { easy: 15, medium: 30, hard: 45 };
  PROBLEMS.sort((a, b) => (a.category === b.category ? 0 : a.category === "dsa" ? -1 : 1) || DIFF_ORDER[a.difficulty] - DIFF_ORDER[b.difficulty]);
  PROBLEMS.forEach((p, i) => (p.num = i + 1));

  const TAG_VI = {
    array: "Mảng", hash: "Hash map", string: "Chuỗi", stack: "Stack", "linked-list": "Linked list",
    "two-pointers": "Hai con trỏ", greedy: "Tham lam", tree: "Cây", dfs: "DFS", bfs: "BFS",
    "binary-search": "Binary search", dp: "Quy hoạch động", math: "Toán", bit: "Bit", "sliding-window": "Cửa sổ trượt",
    sorting: "Sắp xếp", heap: "Heap", "bucket-sort": "Bucket sort", "prefix-sum": "Prefix sum", graph: "Đồ thị",
    "topological-sort": "Topo sort", matrix: "Ma trận", design: "Thiết kế", quickselect: "Quickselect", intervals: "Khoảng",
    bst: "BST", backtracking: "Quay lui", "monotonic-stack": "Monotonic stack", trie: "Trie", "shortest-path": "Đường ngắn nhất",
    "union-find": "Union-Find", "divide-and-conquer": "Chia để trị", "monotonic-queue": "Monotonic queue", recursion: "Đệ quy",
    ml: "ML", llm: "LLM", rag: "RAG", numpy: "NumPy", evaluation: "Đánh giá", clustering: "Phân cụm", transformer: "Transformer",
    "computer-vision": "Thị giác máy", nlp: "NLP", system: "Hệ thống", optimization: "Tối ưu", search: "Tìm kiếm",
  };
  const tagName = (t) => TAG_VI[t] || t;

  // ---------------- Lưu trữ ----------------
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

  // ---------------- Tiện ích ----------------
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  function toast(msg) {
    let t = $(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove("show"), 2200);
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

  // ---------------- Theme ----------------
  const root = document.documentElement;
  root.dataset.theme = store.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  $("#themeBtn").onclick = () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.theme = root.dataset.theme;
    save();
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
        if (m.status === "loading") { p.onStatus && p.onStatus(m.msg); p.arm(90000); return; }
        clearTimeout(p.timer);
        this.pending = null;
        m.status === "done" ? p.resolve(m) : p.reject(new Error(m.msg));
      };
      this.worker.onerror = (e) => this._readyReject && this._readyReject(new Error(e.message || "Worker lỗi"));
    },
    async run(problem, code, onStatus) {
      if (!this.worker) this.start();
      onStatus && onStatus("Đang khởi động Python (lần đầu mất vài giây)...");
      await this.ready;
      onStatus && onStatus("Đang chạy test...");
      return new Promise((resolve, reject) => {
        const id = ++this.seq;
        const p = { id, resolve, reject, onStatus, timer: null };
        p.arm = (ms) => {
          clearTimeout(p.timer);
          p.timer = setTimeout(() => {
            // Lặp vô hạn / quá chậm: huỷ worker và tạo lại
            this.worker.terminate();
            this.worker = null;
            this.pending = null;
            reject(new Error("Quá thời gian (10 giây). Code có thể bị lặp vô hạn hoặc độ phức tạp quá cao."));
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
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const h = location.hash.replace(/^#/, "") || "/";
    const parts = h.split("/").filter(Boolean);
    let name = "problems";
    if (parts[0] === "p" && BY_ID[parts[1]]) name = "problem";
    else if (["patterns", "ai", "trends"].includes(parts[0])) name = parts[0];
    document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === (name === "problem" ? "problems" : name)));
    const app = $("#app");
    window.scrollTo(0, 0);
    if (name === "problem") cleanup = renderProblem(app, BY_ID[parts[1]]);
    else if (name === "patterns") renderPatterns(app, parts[1]);
    else if (name === "ai") renderAI(app);
    else if (name === "trends") renderTrends(app);
    else renderList(app);
  }
  window.addEventListener("hashchange", route);

  // ---------------- Danh sách bài ----------------
  const filters = Object.assign({ diff: "all", cat: "all", tag: "", status: "all", q: "" }, JSON.parse(sessionStorage.getItem("aiprep.filters") || "{}"));
  function setFilter(k, v) { filters[k] = v; sessionStorage.setItem("aiprep.filters", JSON.stringify(filters)); }

  function statusOf(id) { return (store.progress[id] || {}).status || "todo"; }

  function renderList(app) {
    const allTags = [...new Set(PROBLEMS.flatMap((p) => p.tags))].sort((a, b) => tagName(a).localeCompare(tagName(b), "vi"));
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
          <h1>Ôn tập thuật toán cho phỏng vấn AI Engineer</h1>
          <p>${PROBLEMS.length} bài chia theo độ khó, gồm DSA kinh điển và bài <b>ML coding</b> (softmax, attention, k-means, BPE, RAG metrics…). Viết Python và chạy test ngay trên trình duyệt.</p>
        </div>
        <button class="btn primary" id="randomBtn">🎲 Bài ngẫu nhiên</button>
      </div>
      <div class="stats">
        ${stat("", "Tổng đã giải", () => true)}
        ${stat("easy", "Dễ", (p) => p.difficulty === "easy")}
        ${stat("medium", "Trung bình", (p) => p.difficulty === "medium")}
        ${stat("hard", "Khó", (p) => p.difficulty === "hard")}
      </div>
      <div class="card filters">
        <div class="seg" id="fDiff">
          ${["all", "easy", "medium", "hard"].map((d) => `<button data-v="${d}" class="${d}">${d === "all" ? "Tất cả" : DIFF_VI[d]}</button>`).join("")}
        </div>
        <div class="seg" id="fCat">
          <button data-v="all">Mọi loại</button><button data-v="dsa">DSA</button><button data-v="ml">AI/ML coding</button>
        </div>
        <select class="input" id="fTag"><option value="">Mọi chủ đề</option>${allTags.map((t) => `<option value="${t}">${esc(tagName(t))}</option>`).join("")}</select>
        <select class="input" id="fStatus">
          <option value="all">Mọi trạng thái</option><option value="todo">Chưa làm</option><option value="attempted">Đang làm</option><option value="solved">Đã giải</option>
        </select>
        <input class="input search" id="fQ" placeholder="Tìm theo tên bài (Việt/Anh)..." />
      </div>
      <div class="card plist" id="plist"></div>`;

    const segs = [["#fDiff", "diff"], ["#fCat", "cat"]];
    segs.forEach(([sel, key]) => {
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
      if (!list.length) return toast("Không có bài nào khớp bộ lọc");
      location.hash = "#/p/" + list[Math.floor(Math.random() * list.length)].id;
    };

    function drawRows() {
      const rows = visible();
      const el = $("#plist");
      if (!rows.length) { el.innerHTML = `<div class="empty">Không có bài nào khớp bộ lọc.</div>`; return; }
      el.innerHTML = rows.map((p) => {
        const st = statusOf(p.id);
        return `<div class="prow" data-id="${p.id}">
          <span class="status-dot ${st}" title="${st === "solved" ? "Đã giải" : st === "attempted" ? "Đang làm" : "Chưa làm"}">${st === "solved" ? "✓" : ""}</span>
          <div class="t">${p.num}. ${esc(p.title)}${p.category === "ml" ? '<span class="ml-pill">AI/ML</span>' : ""}<small>${esc(p.vi)}</small></div>
          <div><span class="badge ${p.difficulty}">${DIFF_VI[p.difficulty]}</span></div>
          <div class="tags">${p.tags.map((t) => `<button class="tag" data-tag="${t}">${esc(tagName(t))}</button>`).join("")}</div>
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

  // ---------------- Trang bài tập ----------------
  function renderProblem(app, p) {
    const pr = prog(p.id);
    const idx = PROBLEMS.indexOf(p);
    const prev = PROBLEMS[idx - 1], next = PROBLEMS[idx + 1];
    let tab = "desc";
    let hintsShown = 0;
    let solutionShown = false;

    app.innerHTML = `
      <div class="workspace">
        <section class="card pane">
          <div class="pane-head">
            <a class="btn small" href="#/">← Danh sách</a>
            <div class="tabs" id="ptabs">
              <button data-t="desc">Đề bài</button><button data-t="hints">Gợi ý</button><button data-t="sol">Lời giải</button><button data-t="notes">Ghi chú</button>
            </div>
          </div>
          <div class="pane-body" id="pbody"></div>
        </section>
        <section class="card pane">
          <div class="pane-head">
            <strong style="font-size:14px">Python 3</strong>
            ${p.packages ? `<span class="muted" style="font-size:13px">· có sẵn ${p.packages.join(", ")}</span>` : ""}
            <span class="spacer" style="flex:1"></span>
            ${prev ? `<a class="btn small" href="#/p/${prev.id}" title="${esc(prev.title)}">‹ Trước</a>` : ""}
            ${next ? `<a class="btn small" href="#/p/${next.id}" title="${esc(next.title)}">Sau ›</a>` : ""}
          </div>
          <div class="editor-wrap"><textarea id="code"></textarea></div>
          <div class="toolbar">
            <button class="btn primary" id="runBtn" title="Ctrl + Enter">▶ Chạy test</button>
            <button class="btn" id="resetBtn">↺ Code ban đầu</button>
            <span class="spacer"></span>
            <span class="timer" id="timer" title="Bấm để bắt đầu/tạm dừng · mục tiêu ${TARGET_MIN[p.difficulty]} phút">⏱ 00:00</span>
            <button class="btn" id="solvedBtn"></button>
          </div>
          <div class="results" id="results"></div>
        </section>
      </div>`;

    // Tabs
    const body = $("#pbody");
    function paintTabs() { document.querySelectorAll("#ptabs button").forEach((b) => b.classList.toggle("on", b.dataset.t === tab)); }
    function drawTab() {
      paintTabs();
      if (tab === "desc") {
        body.innerHTML = `
          <div class="ptitle"><h1>${p.num}. ${esc(p.title)}</h1><span class="badge ${p.difficulty}">${DIFF_VI[p.difficulty]}</span></div>
          <div class="subtitle">${esc(p.vi)}</div>
          ${p.desc}
          ${p.examples.map((ex, i) => `<div class="section-title">Ví dụ ${i + 1}</div><div class="example"><b>Input:</b> ${esc(ex.input)}\n<b>Output:</b> ${esc(ex.output)}${ex.explain ? `\n<b>Giải thích:</b> ${esc(ex.explain)}` : ""}</div>`).join("")}
          <div class="section-title">Ràng buộc</div><ul class="clean">${p.constraints.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
          <div class="section-title">Chủ đề</div>
          <div>${p.tags.map((t) => `<a class="tag" href="#/patterns/${patternFor(t) || ""}">${esc(tagName(t))}</a>`).join("")}</div>
          <p class="note" style="margin-top:16px">Mục tiêu thời gian khi phỏng vấn: ~${TARGET_MIN[p.difficulty]} phút. Hãy nói to ý tưởng, độ phức tạp và test case biên trước khi code.</p>`;
      } else if (tab === "hints") {
        body.innerHTML = `<h3>Gợi ý (mở từng cái một)</h3>` +
          p.hints.map((h, i) => i < hintsShown
            ? `<div class="hint"><b>Gợi ý ${i + 1}:</b> ${h}</div>`
            : `<div class="hint hint-locked" data-i="${i}">🔒 Mở gợi ý ${i + 1}</div>`).join("");
        body.querySelectorAll(".hint-locked").forEach((el) => el.onclick = () => { hintsShown = Math.max(hintsShown, +el.dataset.i + 1); drawTab(); });
      } else if (tab === "sol") {
        if (!solutionShown) {
          body.innerHTML = `<div class="spoiler"><p>Hãy thử tự giải và xem gợi ý trước nhé.</p><button class="btn primary" id="showSol">Xem lời giải</button></div>`;
          $("#showSol").onclick = () => { solutionShown = true; drawTab(); };
        } else {
          body.innerHTML = `<h3>Ý tưởng</h3>${p.explanation}
            <div class="complexity"><div>⏱ Thời gian: <b>${esc(p.complexity.time)}</b></div><div>💾 Bộ nhớ: <b>${esc(p.complexity.space)}</b></div></div>
            <h3>Code mẫu</h3>${codeBlock(p.solution)}
            <button class="btn small" id="loadSol">Chép vào editor</button>`;
          highlight(body);
          $("#loadSol").onclick = () => { if (confirm("Thay code hiện tại bằng lời giải mẫu?")) setCode(p.solution); };
        }
      } else {
        body.innerHTML = `<h3>Ghi chú của bạn</h3><p class="muted" style="font-size:14px">Ghi lại ý tưởng chính, lỗi đã mắc, pattern nhận ra. Lưu tự động trên máy bạn.</p>
          <textarea class="input notes" id="notes" placeholder="Ví dụ: dùng hash map lưu phần bù; quên xử lý mảng rỗng...">${esc(pr.notes || "")}</textarea>`;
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
          "Ctrl-/": "toggleComment",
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
    $("#resetBtn").onclick = () => { if (confirm("Khôi phục code ban đầu? Code hiện tại sẽ mất.")) setCode(p.starter); };

    // Solved button
    function paintSolved() {
      const b = $("#solvedBtn");
      const solved = pr.status === "solved";
      b.className = "btn" + (solved ? " success" : "");
      b.textContent = solved ? "✓ Đã giải" : "Đánh dấu đã giải";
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
    timerEl.title += " · nhấp đúp để đặt lại";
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
      resultsEl.innerHTML = `<div class="muted">Đang chuẩn bị...</div>`;
      try {
        const m = await runner.run(p, getCode(), (msg) => { resultsEl.innerHTML = `<div class="muted">${esc(msg)}</div>`; });
        showResults(m);
      } catch (err) {
        resultsEl.innerHTML = `<div class="res-summary bad">Lỗi</div><div class="err">${esc(err.message)}</div>`;
      } finally {
        busy = false;
        if (document.body.contains(btn)) btn.disabled = false;
      }
    }
    function showResults(m) {
      const d = m.data;
      if (d.compileError) {
        resultsEl.innerHTML = `<div class="res-summary bad">Lỗi cú pháp / khi nạp code</div><div class="err">${esc(d.compileError)}</div>`;
        return;
      }
      const okCount = d.results.filter((r) => r.ok).length;
      const all = okCount === d.results.length;
      const totalMs = d.results.reduce((a, r) => a + (r.ms || 0), 0);
      resultsEl.innerHTML = `<div class="res-summary ${all ? "ok" : "bad"}">${all ? "✓ Vượt qua tất cả" : "✗ Chưa đúng"}: ${okCount}/${d.results.length} test · ${totalMs.toFixed(1)} ms</div>
        ${d.results.map((r, i) => `<div class="case ${r.ok ? "ok" : "bad"}">
          <div class="h">${r.ok ? "✓" : "✗"} Test ${i + 1}</div>
          <div class="row"><span>Gọi:</span> ${esc(r.call)}</div>
          ${r.error ? `<div class="row err">${esc(r.error)}</div>` : `<div class="row"><span>Kết quả:</span> ${esc(r.got)}</div>`}
          ${!r.ok ? `<div class="row"><span>Mong đợi:</span> ${esc(r.expected)}</div>` : ""}
        </div>`).join("")}
        ${m.stdout ? `<div class="section-title">stdout</div><pre class="code">${esc(m.stdout)}</pre>` : ""}`;
      if (all && pr.status !== "solved") {
        pr.status = "solved"; pr.solvedAt = Date.now(); save(); paintSolved(); stopTimer(); paintTimer();
        toast("🎉 Chính xác! Đã đánh dấu là đã giải.");
      }
    }
    $("#runBtn").onclick = run;

    // Khởi động Python sớm ở nền để lần chạy đầu nhanh hơn
    if (!runner.worker) { try { runner.start(); } catch {} }

    return () => { stopTimer(); };
  }

  // ---------------- Mẫu thuật toán ----------------
  function patternFor(tag) {
    const pt = window.PATTERNS.find((x) => x.tags.includes(tag));
    return pt ? pt.id : null;
  }
  function renderPatterns(app, focus) {
    const pats = window.PATTERNS;
    app.innerHTML = `
      <h1>Mẫu thuật toán (Patterns)</h1>
      <p class="muted">Nhận diện dạng bài là kỹ năng quan trọng nhất. Mỗi mẫu gồm: dấu hiệu nhận biết, code khung Python và các bài luyện tập liên quan.</p>
      <div class="toc">${pats.map((x) => `<a class="tag" href="#/patterns/${x.id}">${esc(x.name)}</a>`).join("")}</div>
      <div class="grid2">
        ${pats.map((x) => {
          const linked = PROBLEMS.filter((p) => p.tags.some((t) => x.tags.includes(t)));
          return `<div class="card pcard" id="pat-${x.id}">
            <h3>${esc(x.name)} ${linked.length ? `<span class="muted" style="font-size:13px;font-weight:500">${linked.filter((p) => statusOf(p.id) === "solved").length}/${linked.length} bài</span>` : ""}</h3>
            <div class="section-title" style="margin-top:4px">Khi nào dùng</div>
            <ul>${x.signals.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            ${codeBlock(x.code)}
            <p class="note">${esc(x.notes)}</p>
            ${linked.length ? `<div class="linked"><b>Luyện tập:</b> ${linked.map((p) => `<a href="#/p/${p.id}"><span class="badge ${p.difficulty}" style="padding:0 6px">${DIFF_VI[p.difficulty][0]}</span> ${esc(p.title)}${statusOf(p.id) === "solved" ? " ✓" : ""}</a>`).join("")}</div>` : ""}
          </div>`;
        }).join("")}
      </div>`;
    highlight(app);
    if (focus) {
      const el = document.getElementById("pat-" + focus);
      if (el) { el.scrollIntoView({ block: "start" }); el.style.outline = "2px solid var(--accent)"; }
    }
  }

  // ---------------- Lý thuyết AI ----------------
  function renderAI(app) {
    const groups = [...new Set(window.AI_QA.map((x) => x.group))];
    const known = window.AI_QA.filter((_, i) => store.qa[i]).length;
    app.innerHTML = `
      <h1>Câu hỏi lý thuyết AI Engineer</h1>
      <p class="muted">Tự trả lời thành tiếng trước, rồi mới bấm để xem đáp án gợi ý. Đánh dấu "Đã nắm" để theo dõi tiến độ: <b>${known}/${window.AI_QA.length}</b>.</p>
      <div style="display:flex;gap:8px;margin:10px 0 4px"><button class="btn small" id="openAll">Mở tất cả</button><button class="btn small" id="closeAll">Đóng tất cả</button></div>
      ${groups.map((g) => `<h2 class="group-title">${esc(g)}</h2>` + window.AI_QA.map((x, i) => x.group !== g ? "" : `
        <div class="card qa" data-i="${i}">
          <div class="q"><span class="arrow">▶</span><span>${esc(x.q)}</span>
            <label class="know"><input type="checkbox" ${store.qa[i] ? "checked" : ""} data-k="${i}" /> Đã nắm</label></div>
          <div class="a">${esc(x.a)}</div>
        </div>`).join("")).join("")}`;
    app.onclick = (e) => {
      if (e.target.matches("input[data-k]")) { store.qa[e.target.dataset.k] = e.target.checked; save(); return; }
      if (e.target.closest(".know")) return;
      const q = e.target.closest(".q");
      if (q) q.parentElement.classList.toggle("open");
    };
    $("#openAll").onclick = () => app.querySelectorAll(".qa").forEach((x) => x.classList.add("open"));
    $("#closeAll").onclick = () => app.querySelectorAll(".qa").forEach((x) => x.classList.remove("open"));
    cleanup = () => { app.onclick = null; };
  }

  // ---------------- Xu hướng ----------------
  function renderTrends(app) {
    const T = window.TRENDS;
    app.innerHTML = `
      <h1>Phỏng vấn AI Engineer: xu hướng cuối 2026 – đầu 2027</h1>
      <p class="muted">Tổng hợp từ các bài viết, hướng dẫn và báo cáo phỏng vấn công khai (cập nhật ${esc(T.updated)}). Đây là xu hướng chung, mỗi công ty có quy trình riêng.</p>
      <h2 class="group-title">Các vòng phỏng vấn thường gặp</h2>
      <div class="rounds">${T.rounds.map((r, i) => `<div class="card round"><div class="n">${i + 1}</div><h3>${esc(r.name)}</h3><div class="muted" style="font-size:14px">${esc(r.desc)}</div></div>`).join("")}</div>
      <h2 class="group-title">Điểm đáng chú ý</h2>
      <div class="card" style="padding:14px 18px"><ul class="insights">${T.insights.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>
      <h2 class="group-title">Lộ trình 4 tuần gợi ý</h2>
      <div class="weeks">${T.plan.map((w) => `<div class="card week"><h3>${esc(w.week)}</h3><ul>${w.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>
      <h2 class="group-title">Mẹo trong buổi coding</h2>
      <div class="card" style="padding:14px 18px"><ol>
        <li>Hỏi lại đề, xác nhận input/output, ràng buộc và trường hợp biên (rỗng, trùng, số âm).</li>
        <li>Nêu cách brute-force trước, phân tích độ phức tạp, rồi tối ưu.</li>
        <li>Thống nhất hướng giải với người phỏng vấn rồi mới code.</li>
        <li>Code sạch, đặt tên biến rõ, vừa code vừa nói.</li>
        <li>Tự chạy tay với ví dụ nhỏ và test biên; nói độ phức tạp cuối cùng.</li>
        <li>Nếu được dùng AI: đọc kỹ và kiểm chứng code AI sinh ra, giải thích được từng dòng.</li>
      </ol></div>
      <h2 class="group-title">Nguồn tham khảo</h2>
      <ul class="sources">${T.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>`;
  }

  route();
})();
