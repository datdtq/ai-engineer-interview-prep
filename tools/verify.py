"""Kiểm tra mọi lời giải mẫu đều vượt qua test của chính nó.
Chạy: node tools/dump.js > problems.json && python tools/verify.py problems.json
"""
import json, sys, os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "js"))
exec(open(os.path.join(os.path.dirname(__file__), "..", "js", "harness.py"), encoding="utf-8").read())

probs = json.load(open(sys.argv[1], encoding="utf-8"))
ids = set()
bad = 0
for p in probs:
    assert p["id"] not in ids, "trùng id " + p["id"]
    ids.add(p["id"])
    for key in ["title", "vi", "difficulty", "tags", "desc", "starter", "solution", "tests", "explanation", "complexity", "hints"]:
        assert key in p, f"{p['id']} thiếu {key}"
    out = json.loads(run_tests(p["solution"], p["tests"], p.get("mode", "exact")))
    if "compileError" in out:
        print("COMPILE", p["id"], out["compileError"])
        bad += 1
        continue
    fails = [r for r in out["results"] if not r["ok"]]
    if fails:
        bad += 1
        print("FAIL", p["id"])
        for f in fails:
            print("   ", f)
    # starter phải compile được
    st = json.loads(run_tests(p["starter"], [], "exact"))
    if "compileError" in st:
        print("STARTER COMPILE", p["id"], st["compileError"])
        bad += 1

from collections import Counter
print(f"{len(probs)} bài, lỗi: {bad}", Counter(p["difficulty"] for p in probs), Counter(p["category"] for p in probs))
sys.exit(1 if bad else 0)
