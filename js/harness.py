# Test harness dùng chung: chạy trong Pyodide (Web Worker) và trong script kiểm tra local.
import math, json, traceback, time


class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

    def __repr__(self):
        return f"ListNode({list_to_arr(self)})"


class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

    def __repr__(self):
        return f"TreeNode({tree_to_list(self)})"


def build_list(arr):
    dummy = ListNode()
    cur = dummy
    for v in arr:
        cur.next = ListNode(v)
        cur = cur.next
    return dummy.next


def list_to_arr(node, limit=10000):
    out = []
    while node is not None and len(out) < limit:
        out.append(node.val)
        node = node.next
    return out


def build_tree(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    q = [root]
    i = 1
    qi = 0
    while i < len(arr):
        node = q[qi]
        qi += 1
        if i < len(arr) and arr[i] is not None:
            node.left = TreeNode(arr[i])
            q.append(node.left)
        i += 1
        if i < len(arr) and arr[i] is not None:
            node.right = TreeNode(arr[i])
            q.append(node.right)
        i += 1
    return root


def build_cycle(arr, pos):
    """Tạo linked list, nút cuối trỏ về nút thứ pos (pos = -1: không có chu trình)."""
    head = build_list(arr)
    if pos < 0 or head is None:
        return head
    nodes, cur = [], head
    while cur:
        nodes.append(cur)
        cur = cur.next
    nodes[-1].next = nodes[pos]
    return head


def tree_to_list(root):
    if root is None:
        return []
    out, q, qi = [], [root], 0
    while qi < len(q):
        node = q[qi]
        qi += 1
        if node is None:
            out.append(None)
        else:
            out.append(node.val)
            q.append(node.left)
            q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out


def find_node(root, val):
    if root is None:
        return None
    if root.val == val:
        return root
    return find_node(root.left, val) or find_node(root.right, val)


def run_ops(cls, ops, args):
    """Chạy chuỗi thao tác kiểu LeetCode: ["LRUCache","put","get"], [[2],[1,1],[1]]"""
    obj = None
    out = []
    for op, a in zip(ops, args):
        if obj is None:
            obj = cls(*a)
            out.append(None)
        else:
            out.append(getattr(obj, op)(*a))
    return out


def _plain(x):
    # numpy -> python list
    if hasattr(x, "tolist"):
        return x.tolist()
    if isinstance(x, tuple):
        return [_plain(v) for v in x]
    if isinstance(x, list):
        return [_plain(v) for v in x]
    return x


def _approx(a, b, tol=1e-4):
    a, b = _plain(a), _plain(b)
    if isinstance(a, (list, tuple)) and isinstance(b, (list, tuple)):
        return len(a) == len(b) and all(_approx(x, y, tol) for x, y in zip(a, b))
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool):
        return math.isclose(a, b, rel_tol=tol, abs_tol=tol)
    return a == b


def _sort_key(x):
    return json.dumps(x, sort_keys=True, default=str)


def _compare(result, expected, mode):
    r = _plain(result)
    e = _plain(expected)
    if mode == "unordered":
        return isinstance(r, list) and sorted(r, key=_sort_key) == sorted(e, key=_sort_key)
    if mode == "deep_unordered":
        if not isinstance(r, list):
            return False
        rn = sorted((sorted(x, key=_sort_key) if isinstance(x, list) else x for x in r), key=_sort_key)
        en = sorted((sorted(x, key=_sort_key) if isinstance(x, list) else x for x in e), key=_sort_key)
        return rn == en
    if mode == "approx":
        return _approx(r, e)
    return r == e


def _short(x, n=300):
    s = repr(_plain(x))
    return s if len(s) <= n else s[:n] + " ..."


def run_tests(user_code, tests, mode="exact"):
    """tests: list of {call, expected?, check?}. Trả về JSON string."""
    results = []
    ns = {
        "ListNode": ListNode, "TreeNode": TreeNode, "build_list": build_list,
        "list_to_arr": list_to_arr, "build_tree": build_tree, "tree_to_list": tree_to_list,
        "find_node": find_node, "run_ops": run_ops, "build_cycle": build_cycle, "List": list, "Optional": object,
        "__name__": "__solution__",
    }
    try:
        import typing
        ns["List"] = typing.List
        ns["Optional"] = typing.Optional
        ns["Dict"] = typing.Dict
        ns["Tuple"] = typing.Tuple
    except Exception:
        pass
    try:
        exec(user_code, ns)
    except Exception:
        return json.dumps({"compileError": traceback.format_exc(limit=2)})
    for t in tests:
        call = t["call"]
        item = {"call": call}
        try:
            t0 = time.perf_counter()
            result = eval(call, ns)
            item["ms"] = round((time.perf_counter() - t0) * 1000, 2)
            item["got"] = _short(result)
            if "check" in t:
                ns["result"] = result
                ok = bool(eval(t["check"], ns))
                item["expected"] = "check: " + t["check"]
            else:
                expected = eval(t["expected"], ns)
                item["expected"] = _short(expected)
                ok = _compare(result, expected, t.get("mode", mode))
            item["ok"] = ok
        except Exception as ex:
            item["ok"] = False
            item["error"] = f"{type(ex).__name__}: {ex}"
        results.append(item)
    return json.dumps({"results": results})
