"""Check that every reference solution passes its own tests and that the
English translation is complete (no Vietnamese text left in English mode).
Run: node tools/dump.js > problems.json && python tools/verify.py problems.json
"""
import json, os, re, sys
from collections import Counter

here = os.path.dirname(__file__)
exec(open(os.path.join(here, "..", "js", "harness.py"), encoding="utf-8").read())

data = json.load(open(sys.argv[1], encoding="utf-8"))
probs, en = data["problems"], data["en"]
VI = re.compile(r"[ăâđêôơưàáạảãầấậẩẫằắặẳẵèéẹẻẽềếệểễìíịỉĩòóọỏõồốộổỗờớợởỡùúụủũừứựửữỳýỵỷỹ]", re.I)
bad = 0


def fail(*msg):
    global bad
    bad += 1
    print(*msg)


ids = set()
for p in probs:
    pid = p["id"]
    if pid in ids:
        fail("duplicate id", pid)
    ids.add(pid)
    for key in ["title", "vi", "difficulty", "tags", "desc", "starter", "solution", "tests", "explanation", "complexity", "hints"]:
        if key not in p:
            fail(pid, "missing", key)

    out = json.loads(run_tests(p["solution"], p["tests"], p.get("mode", "exact")))
    if "compileError" in out:
        fail("COMPILE", pid, out["compileError"])
    else:
        for r in out["results"]:
            if not r["ok"]:
                fail("FAIL", pid, r)
    st = json.loads(run_tests(p["starter"], [], "exact"))
    if "compileError" in st:
        fail("STARTER COMPILE", pid, st["compileError"])

    # English view = en overrides + language-neutral fields of the source problem
    e = en.get(pid)
    if not e:
        fail("NO ENGLISH", pid)
        continue
    for key in ["desc", "hints", "explanation"]:
        if key not in e:
            fail("EN missing", pid, key)
    view = {
        "title": p["title"], "desc": e.get("desc"), "hints": e.get("hints"), "explanation": e.get("explanation"),
        "constraints": e.get("constraints", p["constraints"]), "complexity": e.get("complexity", p["complexity"]),
        "starter": p["starter"], "solution": p["solution"],
        "examples": [dict(ex, **((e.get("examples") or [])[i] if i < len(e.get("examples") or []) else {})) for i, ex in enumerate(p["examples"])],
    }
    m = VI.search(json.dumps(view, ensure_ascii=False))
    if m:
        s = json.dumps(view, ensure_ascii=False)
        fail("VIETNAMESE IN EN", pid, "...", s[max(0, m.start() - 40): m.start() + 40])
for pid in en:
    if pid not in ids:
        fail("EN for unknown id", pid)


def check_bilingual(obj, where):
    if isinstance(obj, dict):
        if set(obj) >= {"en", "vi"}:
            if VI.search(json.dumps(obj["en"], ensure_ascii=False)):
                fail("VIETNAMESE IN EN", where, obj["en"])
            return
        for k, v in obj.items():
            check_bilingual(v, f"{where}.{k}")
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            check_bilingual(v, f"{where}[{i}]")
    elif isinstance(obj, str) and VI.search(obj) and not where.startswith("trends.sources") and not where.endswith(".code"):
        fail("UNTRANSLATED STRING", where, obj[:60])


check_bilingual(data["patterns"], "patterns")
check_bilingual(data["qa"], "qa")
check_bilingual(data["trends"], "trends")
for pt in data["patterns"]:
    if VI.search(pt["code"]):
        fail("VIETNAMESE IN CODE", pt["id"])

print(f"{len(probs)} problems, errors: {bad}", dict(Counter(p["difficulty"] for p in probs)), dict(Counter(p["category"] for p in probs)))
sys.exit(1 if bad else 0)
