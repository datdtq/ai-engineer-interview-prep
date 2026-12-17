// Ngân hàng bài tập — mức DỄ
window.PROBLEMS = window.PROBLEMS || [];
(function () {
  const P = (p) => window.PROBLEMS.push(Object.assign({ difficulty: "easy", category: "dsa" }, p));

  P({
    id: "two-sum", title: "Two Sum", vi: "Tổng hai số",
    tags: ["array", "hash"],
    desc: `<p>Cho mảng số nguyên <code>nums</code> và số <code>target</code>. Trả về <b>chỉ số</b> của hai phần tử có tổng bằng <code>target</code>.</p>
<p>Đảm bảo có đúng một đáp án, không dùng một phần tử hai lần. Trả về theo thứ tự chỉ số tăng dần.</p>`,
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explain: "nums[0] + nums[1] = 2 + 7 = 9" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    constraints: ["2 ≤ len(nums) ≤ 10^4", "-10^9 ≤ nums[i], target ≤ 10^9"],
    hints: ["Cách brute-force O(n²): thử mọi cặp. Làm sao tốt hơn?", "Với mỗi x, bạn cần tìm nhanh xem target - x đã xuất hiện chưa.", "Dùng hash map lưu giá trị → chỉ số khi duyệt."],
    starter: String.raw`def twoSum(nums, target):
    # Viết code của bạn ở đây
    pass`,
    solution: String.raw`def twoSum(nums, target):
    seen = {}  # giá trị -> chỉ số
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []`,
    explanation: `<p>Duyệt một lần, lưu mỗi giá trị đã gặp vào hash map. Với phần tử <code>x</code>, nếu <code>target - x</code> đã có trong map thì tìm được cặp.</p>
<p><b>Ý tưởng phỏng vấn:</b> luôn nêu brute-force O(n²) trước, sau đó tối ưu bằng cách "đổi bộ nhớ lấy thời gian".</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "twoSum([2,7,11,15], 9)", expected: "[0,1]" },
      { call: "twoSum([3,2,4], 6)", expected: "[1,2]" },
      { call: "twoSum([3,3], 6)", expected: "[0,1]" },
      { call: "twoSum([-1,-2,-3,-4,-5], -8)", expected: "[2,4]" },
      { call: "twoSum(list(range(10000)), 19997)", expected: "[9998,9999]" },
    ],
  });

  P({
    id: "valid-parentheses", title: "Valid Parentheses", vi: "Dấu ngoặc hợp lệ",
    tags: ["stack", "string"],
    desc: `<p>Cho chuỗi <code>s</code> chỉ gồm các ký tự <code>()[]{}</code>. Kiểm tra chuỗi có hợp lệ không: mỗi ngoặc mở phải được đóng bởi đúng loại và đúng thứ tự.</p>`,
    examples: [
      { input: 's = "()[]{}"', output: "True" },
      { input: 's = "(]"', output: "False" },
      { input: 's = "([{}])"', output: "True" },
    ],
    constraints: ["1 ≤ len(s) ≤ 10^4"],
    hints: ["Ngoặc mở gần nhất phải được đóng trước — cấu trúc nào là LIFO?", "Dùng stack; gặp ngoặc đóng thì so với đỉnh stack."],
    starter: String.raw`def isValid(s):
    pass`,
    solution: String.raw`def isValid(s):
    pair = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in pair:
            if not stack or stack[-1] != pair[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)
    return not stack`,
    explanation: `<p>Stack lưu các ngoặc mở. Gặp ngoặc đóng: đỉnh stack phải là ngoặc mở tương ứng. Cuối cùng stack phải rỗng.</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: 'isValid("()[]{}")', expected: "True" },
      { call: 'isValid("(]")', expected: "False" },
      { call: 'isValid("([{}])")', expected: "True" },
      { call: 'isValid("((")', expected: "False" },
      { call: 'isValid("]")', expected: "False" },
      { call: 'isValid("([)]")', expected: "False" },
    ],
  });

  P({
    id: "merge-two-sorted-lists", title: "Merge Two Sorted Lists", vi: "Trộn hai danh sách liên kết đã sắp xếp",
    tags: ["linked-list"],
    desc: `<p>Cho đầu của hai linked list đã sắp xếp tăng dần <code>l1</code>, <code>l2</code>. Trộn thành một list sắp xếp và trả về đầu list mới.</p>
<p>Lớp <code>ListNode(val, next)</code> đã được định nghĩa sẵn.</p>`,
    examples: [{ input: "l1 = 1→2→4, l2 = 1→3→4", output: "1→1→2→3→4→4" }],
    constraints: ["0 ≤ số nút ≤ 50"],
    hints: ["Dùng một nút giả (dummy) để đơn giản hoá việc nối.", "So sánh hai đầu, nối nút nhỏ hơn vào kết quả."],
    starter: String.raw`# class ListNode:
#     def __init__(self, val=0, next=None): ...
def mergeTwoLists(l1, l2):
    pass`,
    solution: String.raw`def mergeTwoLists(l1, l2):
    dummy = tail = ListNode()
    while l1 and l2:
        if l1.val <= l2.val:
            tail.next, l1 = l1, l1.next
        else:
            tail.next, l2 = l2, l2.next
        tail = tail.next
    tail.next = l1 or l2
    return dummy.next`,
    explanation: `<p>Kỹ thuật <b>dummy node</b> giúp tránh xử lý riêng trường hợp đầu list. Khi một list hết, nối nguyên phần còn lại của list kia.</p>`,
    complexity: { time: "O(n + m)", space: "O(1)" },
    tests: [
      { call: "list_to_arr(mergeTwoLists(build_list([1,2,4]), build_list([1,3,4])))", expected: "[1,1,2,3,4,4]" },
      { call: "list_to_arr(mergeTwoLists(build_list([]), build_list([])))", expected: "[]" },
      { call: "list_to_arr(mergeTwoLists(build_list([]), build_list([0])))", expected: "[0]" },
      { call: "list_to_arr(mergeTwoLists(build_list([5]), build_list([1,2,3])))", expected: "[1,2,3,5]" },
    ],
  });

  P({
    id: "best-time-to-buy-and-sell-stock", title: "Best Time to Buy and Sell Stock", vi: "Thời điểm mua bán cổ phiếu",
    tags: ["array", "greedy"],
    desc: `<p>Cho mảng <code>prices</code>, <code>prices[i]</code> là giá ngày i. Chọn một ngày mua và một ngày bán <b>sau đó</b> để lợi nhuận lớn nhất. Không có lời thì trả về 0.</p>`,
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explain: "Mua ngày giá 1, bán ngày giá 6." },
      { input: "prices = [7,6,4,3,1]", output: "0" },
    ],
    constraints: ["1 ≤ len(prices) ≤ 10^5"],
    hints: ["Nếu bán ở ngày i, nên mua ở ngày nào?", "Giữ giá nhỏ nhất từ đầu đến hiện tại."],
    starter: String.raw`def maxProfit(prices):
    pass`,
    solution: String.raw`def maxProfit(prices):
    lo, best = float('inf'), 0
    for p in prices:
        lo = min(lo, p)
        best = max(best, p - lo)
    return best`,
    explanation: `<p>Duyệt một lần, giữ <code>min</code> giá đã thấy; lợi nhuận nếu bán hôm nay = giá hôm nay − min.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "maxProfit([7,1,5,3,6,4])", expected: "5" },
      { call: "maxProfit([7,6,4,3,1])", expected: "0" },
      { call: "maxProfit([1])", expected: "0" },
      { call: "maxProfit([2,4,1,7])", expected: "6" },
    ],
  });

  P({
    id: "valid-palindrome", title: "Valid Palindrome", vi: "Chuỗi đối xứng hợp lệ",
    tags: ["two-pointers", "string"],
    desc: `<p>Một chuỗi là palindrome nếu sau khi chuyển về chữ thường và bỏ mọi ký tự không phải chữ/số, nó đọc xuôi hay ngược đều giống nhau. Kiểm tra <code>s</code>.</p>`,
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: "True" },
      { input: 's = "race a car"', output: "False" },
    ],
    constraints: ["1 ≤ len(s) ≤ 2·10^5"],
    hints: ["Hai con trỏ từ hai đầu tiến vào giữa.", "Bỏ qua ký tự không phải chữ/số bằng str.isalnum()."],
    starter: String.raw`def isPalindrome(s):
    pass`,
    solution: String.raw`def isPalindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        while i < j and not s[i].isalnum():
            i += 1
        while i < j and not s[j].isalnum():
            j -= 1
        if s[i].lower() != s[j].lower():
            return False
        i, j = i + 1, j - 1
    return True`,
    explanation: `<p>Hai con trỏ cho bộ nhớ O(1). Cách ngắn hơn: lọc chuỗi rồi so với chuỗi đảo, nhưng tốn O(n) bộ nhớ.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: 'isPalindrome("A man, a plan, a canal: Panama")', expected: "True" },
      { call: 'isPalindrome("race a car")', expected: "False" },
      { call: 'isPalindrome(" ")', expected: "True" },
      { call: 'isPalindrome("0P")', expected: "False" },
    ],
  });

  P({
    id: "invert-binary-tree", title: "Invert Binary Tree", vi: "Lật cây nhị phân",
    tags: ["tree", "dfs"],
    desc: `<p>Lật ngược cây nhị phân (đổi chỗ con trái và con phải ở mọi nút) và trả về gốc.</p>
<p>Cây được biểu diễn theo level-order, ví dụ <code>[4,2,7,1,3,6,9]</code>. Lớp <code>TreeNode(val, left, right)</code> có sẵn.</p>`,
    examples: [{ input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" }],
    constraints: ["0 ≤ số nút ≤ 100"],
    hints: ["Đệ quy: lật cây con trái, lật cây con phải, rồi đổi chỗ."],
    starter: String.raw`# class TreeNode:
#     def __init__(self, val=0, left=None, right=None): ...
def invertTree(root):
    pass`,
    solution: String.raw`def invertTree(root):
    if root:
        root.left, root.right = invertTree(root.right), invertTree(root.left)
    return root`,
    explanation: `<p>DFS đệ quy. Cũng có thể dùng BFS với queue để tránh tràn stack khi cây rất sâu.</p>`,
    complexity: { time: "O(n)", space: "O(h)" },
    tests: [
      { call: "tree_to_list(invertTree(build_tree([4,2,7,1,3,6,9])))", expected: "[4,7,2,9,6,3,1]" },
      { call: "tree_to_list(invertTree(build_tree([2,1,3])))", expected: "[2,3,1]" },
      { call: "tree_to_list(invertTree(build_tree([])))", expected: "[]" },
    ],
  });

  P({
    id: "valid-anagram", title: "Valid Anagram", vi: "Kiểm tra đảo chữ",
    tags: ["hash", "string"],
    desc: `<p>Cho hai chuỗi <code>s</code> và <code>t</code>. Trả về True nếu <code>t</code> là hoán vị các chữ cái của <code>s</code>.</p>`,
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "True" },
      { input: 's = "rat", t = "car"', output: "False" },
    ],
    constraints: ["1 ≤ len(s), len(t) ≤ 5·10^4"],
    hints: ["Đếm tần suất từng ký tự.", "collections.Counter hoặc mảng 26 phần tử."],
    starter: String.raw`def isAnagram(s, t):
    pass`,
    solution: String.raw`from collections import Counter

def isAnagram(s, t):
    return len(s) == len(t) and Counter(s) == Counter(t)`,
    explanation: `<p>Đếm tần suất O(n). Sắp xếp hai chuỗi rồi so sánh là O(n log n).</p><p><b>Follow-up:</b> nếu là Unicode thì dùng hash map thay vì mảng 26.</p>`,
    complexity: { time: "O(n)", space: "O(k)" },
    tests: [
      { call: 'isAnagram("anagram", "nagaram")', expected: "True" },
      { call: 'isAnagram("rat", "car")', expected: "False" },
      { call: 'isAnagram("a", "ab")', expected: "False" },
    ],
  });

  P({
    id: "binary-search", title: "Binary Search", vi: "Tìm kiếm nhị phân",
    tags: ["binary-search", "array"],
    desc: `<p>Cho mảng tăng dần <code>nums</code> (không trùng) và <code>target</code>. Trả về chỉ số của target, không có thì trả về -1. Yêu cầu O(log n).</p>`,
    examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }],
    constraints: ["1 ≤ len(nums) ≤ 10^4"],
    hints: ["Giữ khoảng [lo, hi], so sánh với phần tử giữa để bỏ đi một nửa."],
    starter: String.raw`def search(nums, target):
    pass`,
    solution: String.raw`def search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    explanation: `<p>Lưu ý điều kiện <code>lo &lt;= hi</code> và cập nhật <code>mid ± 1</code> để tránh lặp vô hạn. Đây là template quan trọng nhất cần thuộc.</p>`,
    complexity: { time: "O(log n)", space: "O(1)" },
    tests: [
      { call: "search([-1,0,3,5,9,12], 9)", expected: "4" },
      { call: "search([-1,0,3,5,9,12], 2)", expected: "-1" },
      { call: "search([5], 5)", expected: "0" },
      { call: "search(list(range(0, 100000, 2)), 77778)", expected: "38889" },
    ],
  });

  P({
    id: "linked-list-cycle", title: "Linked List Cycle", vi: "Phát hiện chu trình trong linked list",
    tags: ["linked-list", "two-pointers"],
    desc: `<p>Cho đầu <code>head</code> của linked list, kiểm tra list có chu trình không. Thử làm với bộ nhớ O(1).</p>`,
    examples: [{ input: "head = [3,2,0,-4], nút cuối nối về chỉ số 1", output: "True" }],
    constraints: ["0 ≤ số nút ≤ 10^4"],
    hints: ["Cách dễ: lưu các nút đã thăm vào set.", "O(1): con trỏ chậm đi 1 bước, nhanh đi 2 bước (Floyd)."],
    starter: String.raw`def hasCycle(head):
    pass`,
    solution: String.raw`def hasCycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False`,
    explanation: `<p>Thuật toán Floyd (rùa và thỏ): nếu có chu trình, con nhanh sẽ đuổi kịp con chậm.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "hasCycle(build_cycle([3,2,0,-4], 1))", expected: "True" },
      { call: "hasCycle(build_cycle([1,2], 0))", expected: "True" },
      { call: "hasCycle(build_cycle([1], -1))", expected: "False" },
      { call: "hasCycle(build_cycle([], -1))", expected: "False" },
    ],
  });

  P({
    id: "maximum-depth-of-binary-tree", title: "Maximum Depth of Binary Tree", vi: "Độ sâu lớn nhất của cây",
    tags: ["tree", "dfs", "bfs"],
    desc: `<p>Trả về độ sâu lớn nhất của cây nhị phân (số nút trên đường đi dài nhất từ gốc tới lá).</p>`,
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "3" }],
    constraints: ["0 ≤ số nút ≤ 10^4"],
    hints: ["depth(node) = 1 + max(depth(left), depth(right))."],
    starter: String.raw`def maxDepth(root):
    pass`,
    solution: String.raw`def maxDepth(root):
    if not root:
        return 0
    return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
    explanation: `<p>DFS đệ quy. Cách BFS: đếm số tầng.</p>`,
    complexity: { time: "O(n)", space: "O(h)" },
    tests: [
      { call: "maxDepth(build_tree([3,9,20,None,None,15,7]))", expected: "3" },
      { call: "maxDepth(build_tree([1,None,2]))", expected: "2" },
      { call: "maxDepth(build_tree([]))", expected: "0" },
    ],
  });

  P({
    id: "reverse-linked-list", title: "Reverse Linked List", vi: "Đảo ngược linked list",
    tags: ["linked-list"],
    desc: `<p>Đảo ngược linked list và trả về đầu mới.</p>`,
    examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
    constraints: ["0 ≤ số nút ≤ 5000"],
    hints: ["Giữ 3 con trỏ: prev, cur, next.", "Có thể viết cả kiểu lặp và đệ quy — phỏng vấn hay hỏi cả hai."],
    starter: String.raw`def reverseList(head):
    pass`,
    solution: String.raw`def reverseList(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev`,
    explanation: `<p>Mỗi bước: lưu next, trỏ <code>cur.next</code> về <code>prev</code>, dịch hai con trỏ lên.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "list_to_arr(reverseList(build_list([1,2,3,4,5])))", expected: "[5,4,3,2,1]" },
      { call: "list_to_arr(reverseList(build_list([1,2])))", expected: "[2,1]" },
      { call: "list_to_arr(reverseList(build_list([])))", expected: "[]" },
    ],
  });

  P({
    id: "contains-duplicate", title: "Contains Duplicate", vi: "Có phần tử trùng lặp",
    tags: ["array", "hash"],
    desc: `<p>Trả về True nếu có giá trị xuất hiện ít nhất hai lần trong <code>nums</code>.</p>`,
    examples: [{ input: "nums = [1,2,3,1]", output: "True" }, { input: "nums = [1,2,3,4]", output: "False" }],
    constraints: ["1 ≤ len(nums) ≤ 10^5"],
    hints: ["Dùng set."],
    starter: String.raw`def containsDuplicate(nums):
    pass`,
    solution: String.raw`def containsDuplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    explanation: `<p>Set cho phép kiểm tra tồn tại O(1). Cách gọn: <code>len(set(nums)) != len(nums)</code>.</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "containsDuplicate([1,2,3,1])", expected: "True" },
      { call: "containsDuplicate([1,2,3,4])", expected: "False" },
      { call: "containsDuplicate([1,1,1,3,3,4,3,2,4,2])", expected: "True" },
    ],
  });

  P({
    id: "climbing-stairs", title: "Climbing Stairs", vi: "Leo cầu thang",
    tags: ["dp", "math"],
    desc: `<p>Cầu thang có <code>n</code> bậc. Mỗi lần bạn leo 1 hoặc 2 bậc. Có bao nhiêu cách để lên đỉnh?</p>`,
    examples: [{ input: "n = 3", output: "3", explain: "1+1+1, 1+2, 2+1" }],
    constraints: ["1 ≤ n ≤ 45"],
    hints: ["Để tới bậc n, bước cuối là từ bậc n-1 hoặc n-2.", "ways(n) = ways(n-1) + ways(n-2) — giống Fibonacci."],
    starter: String.raw`def climbStairs(n):
    pass`,
    solution: String.raw`def climbStairs(n):
    a, b = 1, 1
    for _ in range(n):
        a, b = b, a + b
    return a`,
    explanation: `<p>Bài DP nhập môn: xác định <b>trạng thái</b> (số cách tới bậc i), <b>công thức chuyển</b>, <b>trường hợp cơ sở</b>. Chỉ cần giữ 2 giá trị trước nên bộ nhớ O(1).</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "climbStairs(2)", expected: "2" },
      { call: "climbStairs(3)", expected: "3" },
      { call: "climbStairs(1)", expected: "1" },
      { call: "climbStairs(45)", expected: "1836311903" },
    ],
  });

  P({
    id: "majority-element", title: "Majority Element", vi: "Phần tử chiếm đa số",
    tags: ["array", "hash"],
    desc: `<p>Tìm phần tử xuất hiện nhiều hơn ⌊n/2⌋ lần (luôn tồn tại). Thử làm với bộ nhớ O(1).</p>`,
    examples: [{ input: "nums = [2,2,1,1,1,2,2]", output: "2" }],
    constraints: ["1 ≤ n ≤ 5·10^4"],
    hints: ["Hash map đếm là O(n) bộ nhớ.", "Thuật toán bỏ phiếu Boyer–Moore."],
    starter: String.raw`def majorityElement(nums):
    pass`,
    solution: String.raw`def majorityElement(nums):
    cand, cnt = None, 0
    for x in nums:
        if cnt == 0:
            cand = x
        cnt += 1 if x == cand else -1
    return cand`,
    explanation: `<p><b>Boyer–Moore voting:</b> mỗi phần tử khác ứng viên "triệt tiêu" một phiếu. Phần tử đa số không thể bị triệt tiêu hết.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "majorityElement([3,2,3])", expected: "3" },
      { call: "majorityElement([2,2,1,1,1,2,2])", expected: "2" },
      { call: "majorityElement([7])", expected: "7" },
    ],
  });

  P({
    id: "move-zeroes", title: "Move Zeroes", vi: "Dồn số 0 về cuối",
    tags: ["array", "two-pointers"],
    desc: `<p>Dồn tất cả số 0 về cuối mảng nhưng giữ nguyên thứ tự các phần tử khác. Sửa <b>tại chỗ</b> (in-place), không trả về gì.</p>`,
    examples: [{ input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" }],
    constraints: ["1 ≤ len(nums) ≤ 10^4"],
    hints: ["Con trỏ ghi <code>w</code>: mỗi khi gặp số khác 0 thì đặt vào vị trí w."],
    starter: String.raw`def moveZeroes(nums):
    # sửa nums tại chỗ
    pass`,
    solution: String.raw`def moveZeroes(nums):
    w = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[w], nums[i] = nums[i], nums[w]
            w += 1`,
    explanation: `<p>Hai con trỏ: <code>i</code> đọc, <code>w</code> ghi. Hoán đổi giúp các số 0 tự trôi về cuối.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "(lambda a: (moveZeroes(a), a)[1])([0,1,0,3,12])", expected: "[1,3,12,0,0]" },
      { call: "(lambda a: (moveZeroes(a), a)[1])([0])", expected: "[0]" },
      { call: "(lambda a: (moveZeroes(a), a)[1])([1,2,0])", expected: "[1,2,0]" },
    ],
  });

  P({
    id: "missing-number", title: "Missing Number", vi: "Số bị thiếu",
    tags: ["math", "bit", "array"],
    desc: `<p>Mảng <code>nums</code> chứa n số phân biệt trong đoạn [0, n]. Tìm số duy nhất bị thiếu.</p>`,
    examples: [{ input: "nums = [3,0,1]", output: "2" }],
    constraints: ["1 ≤ n ≤ 10^4"],
    hints: ["Tổng 0..n = n(n+1)/2.", "Hoặc XOR tất cả chỉ số và giá trị."],
    starter: String.raw`def missingNumber(nums):
    pass`,
    solution: String.raw`def missingNumber(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)`,
    explanation: `<p>Dùng công thức tổng. Biến thể XOR: <code>x ^ x = 0</code>, XOR mọi chỉ số 0..n với mọi phần tử, còn lại số thiếu.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "missingNumber([3,0,1])", expected: "2" },
      { call: "missingNumber([0,1])", expected: "2" },
      { call: "missingNumber([9,6,4,2,3,5,7,0,1])", expected: "8" },
    ],
  });

  P({
    id: "diameter-of-binary-tree", title: "Diameter of Binary Tree", vi: "Đường kính cây nhị phân",
    tags: ["tree", "dfs"],
    desc: `<p>Đường kính là số <b>cạnh</b> trên đường đi dài nhất giữa hai nút bất kỳ (có thể không đi qua gốc).</p>`,
    examples: [{ input: "root = [1,2,3,4,5]", output: "3", explain: "Đường 4→2→1→3 hoặc 5→2→1→3." }],
    constraints: ["1 ≤ số nút ≤ 10^4"],
    hints: ["Với mỗi nút, đường dài nhất đi qua nó = height(left) + height(right).", "Hàm DFS trả về chiều cao, đồng thời cập nhật đáp án toàn cục."],
    starter: String.raw`def diameterOfBinaryTree(root):
    pass`,
    solution: String.raw`def diameterOfBinaryTree(root):
    best = 0
    def height(node):
        nonlocal best
        if not node:
            return 0
        l, r = height(node.left), height(node.right)
        best = max(best, l + r)
        return 1 + max(l, r)
    height(root)
    return best`,
    explanation: `<p>Mẫu "DFS trả về một giá trị, cập nhật đáp án khác" xuất hiện rất nhiều trong bài cây (path sum, max path…).</p>`,
    complexity: { time: "O(n)", space: "O(h)" },
    tests: [
      { call: "diameterOfBinaryTree(build_tree([1,2,3,4,5]))", expected: "3" },
      { call: "diameterOfBinaryTree(build_tree([1,2]))", expected: "1" },
      { call: "diameterOfBinaryTree(build_tree([1,2,None,3,4,5,None,None,6]))", expected: "4" },
    ],
  });

  P({
    id: "longest-common-prefix", title: "Longest Common Prefix", vi: "Tiền tố chung dài nhất",
    tags: ["string"],
    desc: `<p>Tìm tiền tố chung dài nhất của danh sách chuỗi. Không có thì trả về <code>""</code>.</p>`,
    examples: [{ input: 'strs = ["flower","flow","flight"]', output: '"fl"' }],
    constraints: ["1 ≤ len(strs) ≤ 200"],
    hints: ["So sánh từng cột ký tự.", "Mẹo: chỉ cần so chuỗi nhỏ nhất và lớn nhất theo thứ tự từ điển."],
    starter: String.raw`def longestCommonPrefix(strs):
    pass`,
    solution: String.raw`def longestCommonPrefix(strs):
    a, b = min(strs), max(strs)
    i = 0
    while i < len(a) and a[i] == b[i]:
        i += 1
    return a[:i]`,
    explanation: `<p>Tiền tố chung của chuỗi nhỏ nhất và lớn nhất (theo từ điển) chính là tiền tố chung của cả tập.</p>`,
    complexity: { time: "O(S)", space: "O(1)" },
    tests: [
      { call: 'longestCommonPrefix(["flower","flow","flight"])', expected: '"fl"' },
      { call: 'longestCommonPrefix(["dog","racecar","car"])', expected: '""' },
      { call: 'longestCommonPrefix(["a"])', expected: '"a"' },
      { call: 'longestCommonPrefix(["ab","a"])', expected: '"a"' },
    ],
  });

  P({
    id: "squares-of-a-sorted-array", title: "Squares of a Sorted Array", vi: "Bình phương mảng đã sắp xếp",
    tags: ["array", "two-pointers"],
    desc: `<p>Cho mảng tăng dần (có thể âm). Trả về mảng bình phương các phần tử, cũng tăng dần. Yêu cầu O(n).</p>`,
    examples: [{ input: "nums = [-4,-1,0,3,10]", output: "[0,1,9,16,100]" }],
    constraints: ["1 ≤ n ≤ 10^4"],
    hints: ["Bình phương lớn nhất nằm ở một trong hai đầu.", "Hai con trỏ, điền kết quả từ cuối về đầu."],
    starter: String.raw`def sortedSquares(nums):
    pass`,
    solution: String.raw`def sortedSquares(nums):
    n = len(nums)
    res = [0] * n
    i, j = 0, n - 1
    for k in range(n - 1, -1, -1):
        if abs(nums[i]) > abs(nums[j]):
            res[k] = nums[i] * nums[i]
            i += 1
        else:
            res[k] = nums[j] * nums[j]
            j -= 1
    return res`,
    explanation: `<p>Hai con trỏ từ hai đầu, mỗi bước lấy giá trị tuyệt đối lớn hơn đặt vào cuối kết quả.</p>`,
    complexity: { time: "O(n)", space: "O(n)" },
    tests: [
      { call: "sortedSquares([-4,-1,0,3,10])", expected: "[0,1,9,16,100]" },
      { call: "sortedSquares([-7,-3,2,3,11])", expected: "[4,9,9,49,121]" },
      { call: "sortedSquares([1])", expected: "[1]" },
    ],
  });

  P({
    id: "single-number", title: "Single Number", vi: "Số xuất hiện một lần",
    tags: ["bit", "array"],
    desc: `<p>Mọi phần tử xuất hiện đúng hai lần, trừ một phần tử xuất hiện một lần. Tìm nó với thời gian O(n) và bộ nhớ O(1).</p>`,
    examples: [{ input: "nums = [4,1,2,1,2]", output: "4" }],
    constraints: ["1 ≤ n ≤ 3·10^4"],
    hints: ["a ^ a = 0 và a ^ 0 = a."],
    starter: String.raw`def singleNumber(nums):
    pass`,
    solution: String.raw`def singleNumber(nums):
    r = 0
    for x in nums:
        r ^= x
    return r`,
    explanation: `<p>XOR có tính giao hoán, kết hợp; các cặp tự triệt tiêu.</p>`,
    complexity: { time: "O(n)", space: "O(1)" },
    tests: [
      { call: "singleNumber([2,2,1])", expected: "1" },
      { call: "singleNumber([4,1,2,1,2])", expected: "4" },
      { call: "singleNumber([-3])", expected: "-3" },
    ],
  });
})();
