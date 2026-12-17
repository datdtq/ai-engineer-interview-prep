# AI Engineer Interview Prep: DSA & ML coding practice

**Live site:** https://ai-engineer-interview-prep-sigma.vercel.app

A static website for practicing **AI Engineer / Software Engineer** interviews. You write and run Python right in the browser, with no install and no login. The site is bilingual: **English** (default) and **Tiếng Việt**. Switch with the EN / VI button in the header.

## Features

- **80 problems** at **Easy (24) / Medium (42) / Hard (14)** levels, LeetCode/HackerRank style:
  - 68 classic **DSA** problems: hash map, two pointers, sliding window, binary search, stack, linked list, trees, graphs, heap, backtracking, DP, trie, union-find…
  - 12 **AI/ML coding** problems: softmax, cross-entropy, attention (causal mask), k-means, cosine top-k, NMS, BPE tokenizer, beam search, linear regression with gradient descent, RAG chunking, recall@k/MRR, token bucket rate limiter.
- **Tests run in the browser** with [Pyodide](https://pyodide.org) (Python 3 + NumPy) inside a Web Worker. Infinite loops are stopped after 10 seconds.
- Every problem has a description, examples, constraints, **hints revealed one at a time**, a **solution with explanation and complexity**, and a personal notes box.
- An **interview timer** with a target per difficulty (15/30/45 min), filters by difficulty/topic/status, and a random problem button.
- **Algorithm patterns:** signals, Python templates, related practice problems.
- **AI theory:** 22 questions on LLMs, RAG, evals, agents, production, ML fundamentals.
- **2026 interview trends:** typical rounds, a 4-week plan, sources.
- Progress and language choice are saved in the browser's `localStorage`. Light and dark themes are available.

## Run locally

No build step is needed. Serve the folder over HTTP, because Web Workers do not run from `file://`:

```bash
python -m http.server 5173
# open http://localhost:5173
```

## Adding a problem

Add an object to `js/problems/{easy,medium,hard,ml}.js` (Vietnamese text), and its English text to `js/problems/en.js`:

```js
P({
  id: "slug", title: "English title", vi: "Vietnamese title",
  tags: ["array", "hash"],
  desc: `<p>HTML description</p>`,
  examples: [{ input: "...", output: "...", explain: "..." }],
  constraints: ["..."],
  hints: ["..."],
  starter: String.raw`def f(x):\n    pass`,
  solution: String.raw`...`,
  explanation: `<p>...</p>`,
  complexity: { time: "O(n)", space: "O(1)" },
  mode: "exact",            // exact | unordered | deep_unordered | approx
  packages: ["numpy"],      // optional
  tests: [{ call: "f([1,2])", expected: "3" }],
});

// js/problems/en.js
"slug": { desc: `<p>...</p>`, hints: ["..."], explanation: `<p>...</p>`,
          examples: [{ explain: "..." }], constraints: ["..."], complexity: {...} },  // last three optional
```

Test expressions can use the helpers `build_list`, `list_to_arr`, `build_tree`, `tree_to_list`, `build_cycle`, `find_node` and `run_ops` (for class-design problems).

Check that every reference solution passes its own tests and that English mode contains no untranslated text:

```bash
node tools/dump.js > problems.json && python tools/verify.py problems.json
```

GitHub Actions runs this check on every push. Vercel redeploys automatically on every push to `main`.

## Project layout

```
index.html
css/style.css
js/app.js          # UI, router, editor, i18n (EN/VI), progress storage
js/worker.js       # Web Worker running Pyodide
js/harness.py      # Python test runner (shared by the browser and CI)
js/content.js      # patterns, AI questions, trends (bilingual)
js/problems/*.js   # problem bank (+ en.js with English text)
tools/             # solution and translation checks
```
