// Nạp các file bài tập và in ra JSON (dùng cho tools/verify.py)
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ctx = { window: {} };
vm.createContext(ctx);
const dir = path.join(__dirname, "..", "js", "problems");
for (const f of ["easy.js", "medium.js", "hard.js", "ml.js"]) {
  const p = path.join(dir, f);
  if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: f });
}
process.stdout.write(JSON.stringify(ctx.window.PROBLEMS));
