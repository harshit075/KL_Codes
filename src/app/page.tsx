"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./page.module.css";

type Language = "JavaScript" | "Python" | "Java" | "C++";

type Problem = {
  id: string;
  title: string;
  difficulty: string;
  statement: string;
  examples: string[];
  starter: Record<Language, string>;
};

const PROBLEMS = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    statement:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    examples: [
      "Input: nums = [2,7,11,15], target = 9",
      "Output: [0,1]",
      "Explanation: nums[0] + nums[1] = 9",
    ],
    starter: {
      JavaScript:
        "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i += 1) {\n    const need = target - nums[i];\n    if (map.has(need)) return [map.get(need), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}\n\nconsole.log(twoSum([2, 7, 11, 15], 9));",
      Python:
        "def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        need = target - n\n        if need in seen:\n            return [seen[need], i]\n        seen[n] = i\n    return []\n\nprint(two_sum([2, 7, 11, 15], 9))",
      Java:
        "import java.util.*;\n\npublic class Main {\n  static int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> map = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n      int need = target - nums[i];\n      if (map.containsKey(need)) return new int[]{map.get(need), i};\n      map.put(nums[i], i);\n    }\n    return new int[]{};\n  }\n\n  public static void main(String[] args) {\n    System.out.println(Arrays.toString(twoSum(new int[]{2,7,11,15}, 9)));\n  }\n}",
      "C++":
        "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n  unordered_map<int, int> m;\n  for (int i = 0; i < (int)nums.size(); i++) {\n    int need = target - nums[i];\n    if (m.count(need)) return {m[need], i};\n    m[nums[i]] = i;\n  }\n  return {};\n}\n\nint main() {\n  vector<int> nums{2,7,11,15};\n  auto ans = twoSum(nums, 9);\n  for (int x : ans) cout << x << \" \";\n  cout << endl;\n}",
    },
  },
  {
    id: "reverse-string",
    title: "Reverse String",
    difficulty: "Easy",
    statement:
      "Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place with O(1) extra memory.",
    examples: ['Input: s = ["h","e","l","l","o"]', 'Output: ["o","l","l","e","h"]'],
    starter: {
      JavaScript:
        "function reverseString(s) {\n  let l = 0, r = s.length - 1;\n  while (l < r) {\n    [s[l], s[r]] = [s[r], s[l]];\n    l++; r--;\n  }\n  return s;\n}\n\nconsole.log(reverseString(['h','e','l','l','o']));",
      Python:
        "def reverseString(s):\n    l, r = 0, len(s) - 1\n    while l < r:\n        s[l], s[r] = s[r], s[l]\n        l += 1\n        r -= 1\n    return s\n\nprint(reverseString(['h','e','l','l','o']))",
      Java:
        "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    char[] s = {'h','e','l','l','o'};\n    int l = 0, r = s.length - 1;\n    while (l < r) {\n      char temp = s[l];\n      s[l] = s[r];\n      s[r] = temp;\n      l++;\n      r--;\n    }\n    System.out.println(Arrays.toString(s));\n  }\n}",
      "C++":
        "#include <bits/stdc++.h>\nusing namespace std;\n\nvoid reverseString(vector<char>& s) {\n  int l = 0, r = s.size() - 1;\n  while (l < r) {\n    swap(s[l], s[r]);\n    l++; r--;\n  }\n}\n\nint main() {\n  vector<char> s{'h','e','l','l','o'};\n  reverseString(s);\n  for (char c : s) cout << c << \" \";\n}",
    },
  },
  {
    id: "palindrome-number",
    title: "Palindrome Number",
    difficulty: "Easy",
    statement:
      "Given an integer x, return true if x is a palindrome, and false otherwise.",
    examples: ["Input: x = 121, Output: true", "Input: x = -121, Output: false"],
    starter: {
      JavaScript:
        "function isPalindrome(x) {\n  if (x < 0) return false;\n  const s = String(x);\n  return s === s.split('').reverse().join('');\n}\n\nconsole.log(isPalindrome(121));",
      Python:
        "def isPalindrome(x):\n    return str(x) == str(x)[::-1]\n\nprint(isPalindrome(121))",
      Java:
        "public class Main {\n  static boolean isPalindrome(int x) {\n    String s = String.valueOf(x);\n    return s.equals(new StringBuilder(s).reverse().toString());\n  }\n  public static void main(String[] args) {\n    System.out.println(isPalindrome(121));\n  }\n}",
      "C++":
        "#include <bits/stdc++.h>\nusing namespace std;\n\nbool isPalindrome(int x) {\n  string s = to_string(x);\n  string r = s;\n  reverse(r.begin(), r.end());\n  return s == r;\n}\n\nint main() {\n  cout << boolalpha << isPalindrome(121) << endl;\n}",
    },
  },
  {
    id: "merge-intervals",
    title: "Merge Intervals",
    difficulty: "Medium",
    statement:
      "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals and return an array of the non-overlapping intervals.",
    examples: [
      "Input: intervals = [[1,3],[2,6],[8,10],[15,18]]",
      "Output: [[1,6],[8,10],[15,18]]",
    ],
    starter: {
      JavaScript:
        "function merge(intervals) {\n  intervals.sort((a, b) => a[0] - b[0]);\n  const out = [];\n  for (const interval of intervals) {\n    if (!out.length || out[out.length - 1][1] < interval[0]) out.push(interval);\n    else out[out.length - 1][1] = Math.max(out[out.length - 1][1], interval[1]);\n  }\n  return out;\n}\n\nconsole.log(merge([[1,3],[2,6],[8,10],[15,18]]));",
      Python:
        "def merge(intervals):\n    intervals.sort(key=lambda x: x[0])\n    out = []\n    for start, end in intervals:\n        if not out or out[-1][1] < start:\n            out.append([start, end])\n        else:\n            out[-1][1] = max(out[-1][1], end)\n    return out\n\nprint(merge([[1,3],[2,6],[8,10],[15,18]]))",
      Java:
        "import java.util.*;\n\npublic class Main {\n  static int[][] merge(int[][] intervals) {\n    Arrays.sort(intervals, Comparator.comparingInt(a -> a[0]));\n    List<int[]> out = new ArrayList<>();\n    for (int[] cur : intervals) {\n      if (out.isEmpty() || out.get(out.size() - 1)[1] < cur[0]) out.add(cur);\n      else out.get(out.size() - 1)[1] = Math.max(out.get(out.size() - 1)[1], cur[1]);\n    }\n    return out.toArray(new int[0][]);\n  }\n\n  public static void main(String[] args) {\n    int[][] ans = merge(new int[][]{{1,3},{2,6},{8,10},{15,18}});\n    for (int[] row : ans) System.out.println(Arrays.toString(row));\n  }\n}",
      "C++":
        "#include <bits/stdc++.h>\nusing namespace std;\n\nvector<vector<int>> mergeIntervals(vector<vector<int>> intervals) {\n  sort(intervals.begin(), intervals.end());\n  vector<vector<int>> out;\n  for (auto &cur : intervals) {\n    if (out.empty() || out.back()[1] < cur[0]) out.push_back(cur);\n    else out.back()[1] = max(out.back()[1], cur[1]);\n  }\n  return out;\n}\n\nint main() {\n  vector<vector<int>> intervals{{1,3},{2,6},{8,10},{15,18}};\n  auto ans = mergeIntervals(intervals);\n  for (auto &row : ans) cout << \"[\" << row[0] << \",\" << row[1] << \"]\\n\";\n}",
    },
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    statement:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    examples: ['Input: s = "()" Output: true', 'Input: s = "()[]{}" Output: true', 'Input: s = "(]" Output: false'],
    starter: {
      JavaScript:
        "function isValid(s) {\n  const stack = [];\n  const map = { ')': '(', '}': '{', ']': '[' };\n  for (const c of s) {\n    if (c in map) {\n      if (stack.pop() !== map[c]) return false;\n    } else stack.push(c);\n  }\n  return stack.length === 0;\n}\n\nconsole.log(isValid('()[]{}'));",
      Python:
        "def isValid(s):\n    stack = []\n    mapping = {')': '(', '}': '{', ']': '['}\n    for char in s:\n        if char in mapping:\n            if not stack or stack.pop() != mapping[char]:\n                return False\n        else:\n            stack.append(char)\n    return not stack\n\nprint(isValid('()[]{}'))",
      Java:
        "import java.util.*;\n\npublic class Main {\n  public static void main(String[] args) {\n    System.out.println(isValid(\"()[]{}\"));\n  }\n  static boolean isValid(String s) {\n    Stack<Character> stack = new Stack<>();\n    for (char c : s.toCharArray()) {\n      if (c == '(') stack.push(')');\n      else if (c == '{') stack.push('}');\n      else if (c == '[') stack.push(']');\n      else if (stack.isEmpty() || stack.pop() != c) return false;\n    }\n    return stack.isEmpty();\n  }\n}",
      "C++":
        "#include <bits/stdc++.h>\nusing namespace std;\n\nbool isValid(string s) {\n  stack<char> st;\n  for (char c : s) {\n    if (c == '(') st.push(')');\n    else if (c == '{') st.push('}');\n    else if (c == '[') st.push(']');\n    else {\n      if (st.empty() || st.top() != c) return false;\n      st.pop();\n    }\n  }\n  return st.empty();\n}\n\nint main() {\n  cout << boolalpha << isValid(\"()[]{}\") << endl;\n}",
    },
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    difficulty: "Hard",
    statement:
      "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    examples: ["Operations: put, get", "All operations should run in O(1) average time."],
    starter: {
      JavaScript:
        "class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map();\n  }\n\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const value = this.map.get(key);\n    this.map.delete(key);\n    this.map.set(key, value);\n    return value;\n  }\n\n  put(key, value) {\n    if (this.map.has(key)) this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) {\n      const oldest = this.map.keys().next().value;\n      this.map.delete(oldest);\n    }\n  }\n}\n\nconst cache = new LRUCache(2);\ncache.put(1, 10);\ncache.put(2, 20);\nconsole.log(cache.get(1));",
      Python:
        "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.cache = OrderedDict()\n\n    def get(self, key: int) -> int:\n        if key not in self.cache:\n            return -1\n        self.cache.move_to_end(key)\n        return self.cache[key]\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            self.cache.move_to_end(key)\n        self.cache[key] = value\n        if len(self.cache) > self.capacity:\n            self.cache.popitem(last=False)\n\nc = LRUCache(2)\nc.put(1, 10)\nc.put(2, 20)\nprint(c.get(1))",
      Java:
        "import java.util.*;\n\nclass LRUCache {\n    private Map<Integer, Integer> map;\n    private int capacity;\n\n    public LRUCache(int capacity) {\n        this.capacity = capacity;\n        map = new LinkedHashMap<Integer, Integer>(capacity, 0.75f, true) {\n            protected boolean removeEldestEntry(Map.Entry eldest) {\n                return size() > LRUCache.this.capacity;\n            }\n        };\n    }\n\n    public int get(int key) {\n        return map.getOrDefault(key, -1);\n    }\n\n    public void put(int key, int value) {\n        map.put(key, value);\n    }\n\n    public static void main(String[] args) {\n        LRUCache cache = new LRUCache(2);\n        cache.put(1, 10);\n        cache.put(2, 20);\n        System.out.println(cache.get(1));\n    }\n}",
      "C++":
        "#include <bits/stdc++.h>\nusing namespace std;\n\nclass LRUCache {\n  int cap;\n  list<pair<int,int>> dq;\n  unordered_map<int, list<pair<int,int>>::iterator> pos;\npublic:\n  LRUCache(int c): cap(c) {}\n\n  int get(int key) {\n    if (!pos.count(key)) return -1;\n    auto it = pos[key];\n    int val = it->second;\n    dq.erase(it);\n    dq.push_front({key, val});\n    pos[key] = dq.begin();\n    return val;\n  }\n\n  void put(int key, int value) {\n    if (pos.count(key)) dq.erase(pos[key]);\n    dq.push_front({key, value});\n    pos[key] = dq.begin();\n    if ((int)dq.size() > cap) {\n      auto last = dq.back();\n      pos.erase(last.first);\n      dq.pop_back();\n    }\n  }\n};\n\nint main() {\n  LRUCache c(2);\n  c.put(1, 10);\n  c.put(2, 20);\n  cout << c.get(1) << endl;\n}",
    },
  },
] as const satisfies readonly Problem[];

export default function Home() {
  const [activeProblemId, setActiveProblemId] = useState<string>(PROBLEMS[0].id);
  const [language, setLanguage] = useState<Language>("JavaScript");
  const activeProblem = useMemo(
    () => PROBLEMS.find((problem) => problem.id === activeProblemId) ?? PROBLEMS[0],
    [activeProblemId],
  );
  const [code, setCode] = useState<string>(activeProblem.starter[language]);
  const [stdin, setStdin] = useState("");
  const [output, setOutput] = useState("Compiler ready. Click Run Code to execute your program.");
  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<"output" | "result">("output");

  useEffect(() => {
    setCode(activeProblem.starter[language]);
  }, [activeProblem, language]);

  function openProblem(problemId: string) {
    const selected = PROBLEMS.find((problem) => problem.id === problemId);
    if (!selected) {
      return;
    }

    setActiveProblemId(selected.id);
    setOutput(`Loaded problem: ${selected.title}`);
    setActiveTab("output");
  }

  async function runCode() {
    try {
      setIsRunning(true);
      setActiveTab("output");
      setOutput("Running...");

      const response = await fetch("/api/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          language,
          code,
          stdin,
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        output: string;
      };

      if (!response.ok || !data.ok) {
        setOutput(data.output || "Execution failed.");
        return;
      }

      setOutput(data.output);
    } catch {
      setOutput("Failed to run code. Please check your connection and try again.");
    } finally {
      setIsRunning(false);
    }
  }

  async function submitCode() {
    try {
      setIsRunning(true);
      setActiveTab("result");
      setOutput("Running tests...");
      
      // Simulate submission delay
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Simple mock submission result
      const passed = Math.random() > 0.3;
      setOutput(passed 
        ? "Accepted\n\nRuntime: 56ms\nMemory: 42.1MB\nTest Cases: 15/15 Passed" 
        : "Wrong Answer\n\nInput: [1,2,3]\nOutput: 6\nExpected: 7\nTest Cases: 3/15 Passed"
      );
    } catch {
      setOutput("Submission error.");
    } finally {
      setIsRunning(false);
    }
  }

  function resetStarter() {
    setCode(activeProblem.starter[language]);
    setOutput("Starter code restored.");
    setActiveTab("output");
  }

  return (
    <div className={styles.page}>
      <header className={styles.topBar}>
        <div className={styles.brand}>KL CODES</div>
      </header>

      <main className={styles.workspace}>
        <aside className={styles.problemPanel}>
          <p className={styles.panelTitle}>Problem Set</p>
          <div className={styles.problemList}>
            {PROBLEMS.map((problem) => (
              <button
                key={problem.id}
                className={
                  problem.id === activeProblemId
                    ? `${styles.problemItem} ${styles.problemItemActive}`
                    : styles.problemItem
                }
                onClick={() => openProblem(problem.id)}
                type="button"
              >
                <strong>{problem.title}</strong>
                <span>{problem.difficulty}</span>
              </button>
            ))}
          </div>

          <div className={styles.statementCard}>
            <h2>{activeProblem.title}</h2>
            <p>{activeProblem.statement}</p>
            <ul>
              {activeProblem.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </div>

          <div className={styles.panelFooter}>
            <span>Track: DSA Foundation</span>
            <span>Progress: {PROBLEMS.findIndex(p => p.id === activeProblemId) + 1}/{PROBLEMS.length}</span>
          </div>
        </aside>

        <section className={styles.compilerPanel}>
          <div className={styles.compilerHeader}>
            <p className={styles.panelTitle}>Compiler</p>
            <div className={styles.controls}>
              <label htmlFor="language">Language</label>
              <select
                id="language"
                value={language}
                onChange={(event) => setLanguage(event.target.value as Language)}
              >
                <option>JavaScript</option>
                <option>Python</option>
                <option>Java</option>
                <option>C++</option>
              </select>
              <button type="button" onClick={resetStarter}>
                Reset
              </button>
              <button type="button" onClick={runCode} disabled={isRunning}>
                Run Code
              </button>
              <button 
                type="button" 
                onClick={submitCode} 
                className={styles.submitButton}
                disabled={isRunning}
              >
                Submit
              </button>
            </div>
          </div>

          <textarea
            className={styles.editor}
            spellCheck={false}
            value={code}
            onChange={(event) => setCode(event.target.value)}
            aria-label="Code editor"
          />

          <textarea
            className={styles.stdin}
            spellCheck={false}
            value={stdin}
            onChange={(event) => setStdin(event.target.value)}
            aria-label="Standard input"
            placeholder="Optional stdin input"
          />

          <div className={styles.outputCard}>
            <div className={styles.outputTabs}>
              <button 
                className={activeTab === "output" ? styles.activeTab : ""}
                onClick={() => setActiveTab("output")}
              >
                Output
              </button>
              <button 
                className={activeTab === "result" ? styles.activeTab : ""}
                onClick={() => setActiveTab("result")}
              >
                Result
              </button>
            </div>
            <pre className={activeTab === "result" ? styles.resultOutput : ""}>{output}</pre>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>KL CODES Coding Workspace</p>
      </footer>
    </div>
  );
}

