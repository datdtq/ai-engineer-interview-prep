// Load the problem/content files and print them as JSON (used by tools/verify.py)
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ctx = { window: {} };
vm.createContext(ctx);
const js = path.join(__dirname, "..", "js");
for (const f of ["problems/easy.js", "problems/medium.js", "problems/hard.js", "problems/ml.js", "problems/en.js", "content.js"]) {
  vm.runInContext(fs.readFileSync(path.join(js, f), "utf8"), ctx, { filename: f });
}
const w = ctx.window;
process.stdout.write(JSON.stringify({
  problems: w.PROBLEMS, en: w.PROBLEMS_EN,
  patterns: w.PATTERNS, qa: w.AI_QA, trends: w.TRENDS,
}));
