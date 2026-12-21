// Popular Classic Easy-to-Medium Array & String Interview Problems
// Every sample and 6 hidden test cases are computed by real JS reference solvers so outputs are 100% exact.

function makeProblem(spec) {
  const sampleOut = String(spec.solve(spec.sampleInput));
  const hiddenTests = spec.hiddenInputs.map((inp) => ({
    input: inp,
    output: String(spec.solve(inp))
  }));
  if (hiddenTests.length !== 6) {
    throw new Error(`Popular problem "${spec.id}" must have exactly 6 hidden inputs`);
  }
  return {
    id: spec.id,
    title: spec.title,
    category: spec.category,
    difficulty: spec.difficulty,
    statement: spec.statement,
    inputFormat: spec.inputFormat,
    outputFormat: spec.outputFormat,
    constraints: spec.constraints,
    sample: {
      input: spec.sampleInput,
      output: sampleOut,
      explanation: spec.explanation
    },
    hiddenTests,
    starterCode: spec.starterCode,
    solutionCode: spec.solutionCode
  };
}

const arrStarter = `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`;

const strStarter = `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    // Write your code here

    return 0;
}`;

const parseArr = (inp) => {
  const nums = inp.trim().split(/\s+/).map(Number);
  return { n: nums[0], a: nums.slice(1) };
};

const parseArrWithParam = (inp) => {
  const nums = inp.trim().split(/\s+/).map(Number);
  return { n: nums[0], k: nums[1], a: nums.slice(2) };
};

const POPULAR_SPECS = [
  {
    id: 'pop-two-sum',
    title: 'Two Sum (Return 0-Based Indices)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given an array of n integers and a target value, find the first pair of distinct indices (i < j) such that a[i] + a[j] == target.\n\nPrint both 0-based indices separated by a space, or "-1" if no pair exists.',
    inputFormat: 'First line: n target\nSecond line: n space-separated integers',
    outputFormat: 'Print "i j" or "-1"',
    constraints: '2 <= n <= 1000',
    sampleInput: '4 9\n2 7 11 15',
    explanation: 'a[0] + a[1] = 2 + 7 = 9.',
    hiddenInputs: [
      '3 6\n3 2 4',
      '2 6\n3 3',
      '5 100\n1 2 3 4 5',
      '5 1\n-3 4 3 90 1',
      '6 10\n1 5 3 7 8 2',
      '4 0\n-5 1 5 2'
    ],
    solve: (inp) => {
      const { n, k, a } = parseArrWithParam(inp);
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (a[i] + a[j] === k) return `${i} ${j}`;
      return '-1';
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (a[i] + a[j] == target) {
                cout << i << " " << j;
                return 0;
            }
        }
    }
    cout << -1;
    return 0;
}`
  },
  {
    id: 'pop-kadane-max-subarray',
    title: 'Maximum Subarray Sum (Kadane\'s Algorithm)',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an array of n integers (may include negative numbers), find the contiguous subarray with the largest sum and print that maximum sum.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the maximum subarray sum.',
    constraints: '1 <= n <= 10000',
    sampleInput: '9\n-2 1 -3 4 -1 2 1 -5 4',
    explanation: 'The subarray [4, -1, 2, 1] has the largest sum = 6.',
    hiddenInputs: [
      '1\n1',
      '5\n5 4 -1 7 8',
      '4\n-5 -2 -9 -1',
      '6\n1 2 -1 3 -5 4',
      '5\n-1 -2 0 -3 -4',
      '7\n3 -2 5 -1 2 -3 4'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      let cur = a[0], best = a[0];
      for (let i = 1; i < a.length; i++) {
        cur = Math.max(a[i], cur + a[i]);
        best = Math.max(best, cur);
      }
      return best;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int cur = a[0], best = a[0];
    for (int i = 1; i < n; i++) {
        cur = max(a[i], cur + a[i]);
        best = max(best, cur);
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pop-majority-element',
    title: 'Majority Element (> n/2 times)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Find the element that appears strictly more than n / 2 times in the array. If no majority element exists, print "-1".',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the majority element or "-1".',
    constraints: '1 <= n <= 10000',
    sampleInput: '7\n2 2 1 1 1 2 2',
    explanation: '2 appears 4 times, which is > 7/2.',
    hiddenInputs: [
      '3\n3 2 3',
      '4\n1 2 3 4',
      '5\n7 7 7 2 3',
      '1\n9',
      '6\n1 1 1 2 2 2',
      '5\n9 4 9 9 2'
    ],
    solve: (inp) => {
      const { n, a } = parseArr(inp);
      const cnt = new Map();
      for (const x of a) cnt.set(x, (cnt.get(x) || 0) + 1);
      for (const [k, v] of cnt) if (v > n / 2) return k;
      return -1;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int main() {
    int n;
    cin >> n;
    unordered_map<int, int> freq;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        freq[x]++;
        if (freq[x] > n / 2) {
            cout << x;
            return 0;
        }
    }
    cout << -1;
    return 0;
}`
  },
  {
    id: 'pop-move-zeroes',
    title: 'Move Zeroes to the End',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Move all 0s in the array to the end while preserving the relative order of all non-zero elements.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the updated array separated by spaces.',
    constraints: '1 <= n <= 1000',
    sampleInput: '5\n0 1 0 3 12',
    explanation: 'Non-zero elements [1, 3, 12] stay in order, followed by the two zeroes.',
    hiddenInputs: [
      '1\n0',
      '4\n0 0 0 5',
      '4\n1 2 3 4',
      '6\n4 0 5 0 0 2',
      '5\n-1 0 2 0 -3',
      '3\n0 0 0'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      const nz = a.filter((x) => x !== 0);
      while (nz.length < a.length) nz.push(0);
      return nz.join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int pos = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] != 0) a[pos++] = a[i];
    }
    while (pos < n) a[pos++] = 0;
    for (int i = 0; i < n; i++) {
        cout << a[i] << (i + 1 < n ? " " : "");
    }
    return 0;
}`
  },
  {
    id: 'pop-rotate-right-k',
    title: 'Rotate Array Right by k Steps',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an array of n integers and an integer k, rotate the array to the right by k positions (k may be larger than n).',
    inputFormat: 'First line: n k\nSecond line: n space-separated integers',
    outputFormat: 'Print the rotated array separated by spaces.',
    constraints: '1 <= n <= 1000, 0 <= k <= 100000',
    sampleInput: '7 3\n1 2 3 4 5 6 7',
    explanation: 'Last 3 elements [5, 6, 7] move to the front.',
    hiddenInputs: [
      '4 2\n-1 -100 3 99',
      '5 0\n1 2 3 4 5',
      '5 5\n1 2 3 4 5',
      '5 7\n10 20 30 40 50',
      '1 4\n42',
      '6 1\n9 8 7 6 5 4'
    ],
    solve: (inp) => {
      const { n, k, a } = parseArrWithParam(inp);
      const r = k % n;
      if (r === 0) return a.join(' ');
      return [...a.slice(n - r), ...a.slice(0, n - r)].join(' ');
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    k %= n;
    for (int i = 0; i < n; i++) {
        cout << a[(i - k + n) % n] << (i + 1 < n ? " " : "");
    }
    return 0;
}`
  },
  {
    id: 'pop-rotate-left-k',
    title: 'Rotate Array Left by k Steps',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given an array of n integers and an integer k, rotate the array to the left by k positions.',
    inputFormat: 'First line: n k\nSecond line: n space-separated integers',
    outputFormat: 'Print the rotated array separated by spaces.',
    constraints: '1 <= n <= 1000, 0 <= k <= 100000',
    sampleInput: '5 2\n1 2 3 4 5',
    explanation: 'First 2 elements [1, 2] move to the end.',
    hiddenInputs: [
      '6 3\n10 20 30 40 50 60',
      '4 0\n5 6 7 8',
      '4 4\n5 6 7 8',
      '5 8\n1 2 3 4 5',
      '1 9\n7',
      '3 1\n9 4 2'
    ],
    solve: (inp) => {
      const { n, k, a } = parseArrWithParam(inp);
      const r = k % n;
      return [...a.slice(r), ...a.slice(0, r)].join(' ');
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    k %= n;
    for (int i = 0; i < n; i++) {
        cout << a[(i + k) % n] << (i + 1 < n ? " " : "");
    }
    return 0;
}`
  },
  {
    id: 'pop-missing-number',
    title: 'Missing Number in Range 0 to n',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given n distinct numbers taken from the range [0, n], find the single number that is missing from the array.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated distinct integers',
    outputFormat: 'Print the missing number.',
    constraints: '1 <= n <= 10000',
    sampleInput: '3\n3 0 1',
    explanation: 'Numbers from 0 to 3 are {0,1,2,3}; 2 is missing.',
    hiddenInputs: [
      '2\n0 1',
      '9\n9 6 4 2 3 5 7 0 1',
      '1\n1',
      '1\n0',
      '5\n1 2 3 4 5',
      '6\n0 1 2 3 5 6'
    ],
    solve: (inp) => {
      const { n, a } = parseArr(inp);
      return (n * (n + 1)) / 2 - a.reduce((s, x) => s + x, 0);
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long expected = 1LL * n * (n + 1) / 2, sum = 0;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        sum += x;
    }
    cout << (expected - sum);
    return 0;
}`
  },
  {
    id: 'pop-single-number',
    title: 'Single Number (Unique Element via XOR)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Every element in the array appears exactly twice except for one element which appears once. Find and print that single element.',
    inputFormat: 'First line: integer n (odd)\nSecond line: n space-separated integers',
    outputFormat: 'Print the unique element.',
    constraints: '1 <= n <= 10001',
    sampleInput: '5\n4 1 2 1 2',
    explanation: '4 appears only once.',
    hiddenInputs: [
      '3\n2 2 1',
      '1\n7',
      '7\n9 3 9 3 8 5 5',
      '5\n-1 4 4 -1 12',
      '7\n0 1 0 2 3 2 3',
      '5\n10 20 30 20 10'
    ],
    solve: (inp) => parseArr(inp).a.reduce((acc, x) => acc ^ x, 0),
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, ans = 0;
    cin >> n;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        ans ^= x;
    }
    cout << ans;
    return 0;
}`
  },
  {
    id: 'pop-product-except-self',
    title: 'Product of Array Except Self',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an array of n integers, output an array where element i is equal to the product of all elements except a[i].',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the resulting array separated by spaces.',
    constraints: '2 <= n <= 20',
    sampleInput: '4\n1 2 3 4',
    explanation: 'Products excluding self are 24, 12, 8, 6.',
    hiddenInputs: [
      '5\n-1 1 0 -3 3',
      '3\n2 3 4',
      '4\n0 0 2 3',
      '2\n5 10',
      '4\n2 2 2 2',
      '5\n1 -2 3 -4 5'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      return a.map((_, i) => a.reduce((p, x, j) => (i === j ? p : p * x), 1)).join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), res(n, 1);
    for (int i = 0; i < n; i++) cin >> a[i];
    long long pref = 1;
    for (int i = 0; i < n; i++) {
        res[i] = pref;
        pref *= a[i];
    }
    long long suff = 1;
    for (int i = n - 1; i >= 0; i--) {
        res[i] *= suff;
        suff *= a[i];
    }
    for (int i = 0; i < n; i++) cout << res[i] << (i + 1 < n ? " " : "");
    return 0;
}`
  },
  {
    id: 'pop-sort-colors',
    title: 'Sort Colors (0s, 1s, and 2s)',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an array containing only 0s, 1s, and 2s, sort the array in ascending order (Dutch National Flag problem).',
    inputFormat: 'First line: integer n\nSecond line: n space-separated values (0, 1, or 2)',
    outputFormat: 'Print the sorted array separated by spaces.',
    constraints: '1 <= n <= 1000',
    sampleInput: '6\n2 0 2 1 1 0',
    explanation: 'Sorted order is 0 0 1 1 2 2.',
    hiddenInputs: [
      '3\n2 0 1',
      '5\n0 0 0 0 0',
      '5\n2 2 1 1 0',
      '4\n1 2 1 0',
      '1\n2',
      '7\n2 1 0 2 1 0 2'
    ],
    solve: (inp) => parseArr(inp).a.sort((x, y) => x - y).join(' '),
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, m = 0, r = n - 1;
    while (m <= r) {
        if (a[m] == 0) swap(a[l++], a[m++]);
        else if (a[m] == 1) m++;
        else swap(a[m], a[r--]);
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    return 0;
}`
  },
  {
    id: 'pop-equilibrium-index',
    title: 'Find Pivot / Equilibrium Index',
    category: 'Prefix Sum',
    difficulty: 'Easy',
    statement: 'Find the leftmost 0-based index where the sum of elements strictly to its left equals the sum of elements strictly to its right. Print "-1" if none exists.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the leftmost pivot index or "-1".',
    constraints: '1 <= n <= 1000',
    sampleInput: '6\n1 7 3 6 5 6',
    explanation: 'At index 3 (value 6): left sum 1+7+3 = 11, right sum 5+6 = 11.',
    hiddenInputs: [
      '3\n1 2 3',
      '3\n2 1 -1',
      '5\n0 0 0 0 0',
      '5\n-7 1 5 2 -4',
      '1\n42',
      '5\n3 1 4 2 2'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      const total = a.reduce((s, x) => s + x, 0);
      let left = 0;
      for (let i = 0; i < a.length; i++) {
        if (left === total - left - a[i]) return i;
        left += a[i];
      }
      return -1;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    int total = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; total += a[i]; }
    int left = 0;
    for (int i = 0; i < n; i++) {
        if (left == total - left - a[i]) { cout << i; return 0; }
        left += a[i];
    }
    cout << -1;
    return 0;
}`
  },
  {
    id: 'pop-container-most-water',
    title: 'Container With Most Water',
    category: 'Two Pointers',
    difficulty: 'Medium',
    statement: 'Given n vertical line heights, find two lines that together with the x-axis form a container holding the maximum amount of water. Area = min(h[l], h[r]) * (r - l).',
    inputFormat: 'First line: integer n\nSecond line: n non-negative integers (heights)',
    outputFormat: 'Print the maximum water area.',
    constraints: '2 <= n <= 1000',
    sampleInput: '9\n1 8 6 2 5 4 8 3 7',
    explanation: 'Lines at indices 1 (height 8) and 8 (height 7): min(8,7) * 7 = 49.',
    hiddenInputs: [
      '2\n1 1',
      '5\n4 3 2 1 4',
      '3\n1 2 1',
      '6\n10 1 1 1 1 10',
      '5\n1 2 3 4 5',
      '4\n0 0 0 0'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      let l = 0, r = a.length - 1, best = 0;
      while (l < r) {
        best = Math.max(best, Math.min(a[l], a[r]) * (r - l));
        if (a[l] < a[r]) l++; else r--;
      }
      return best;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1, best = 0;
    while (l < r) {
        best = max(best, min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) l++;
        else r--;
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pop-valid-anagram',
    title: 'Valid Anagram Check',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given two strings s and t, print "true" if t is an anagram of s (contains the exact same characters with identical frequencies), otherwise print "false".',
    inputFormat: 'Two space-separated strings s and t.',
    outputFormat: 'Print "true" or "false".',
    constraints: '1 <= s.length(), t.length() <= 1000',
    sampleInput: 'anagram nagaram',
    explanation: 'Both strings contain identical letter counts.',
    hiddenInputs: [
      'rat car',
      'listen silent',
      'aacc ccac',
      'hello world',
      'abc cba',
      'triangle integral'
    ],
    solve: (inp) => {
      const [s, t] = inp.trim().split(/\s+/);
      return s.split('').sort().join('') === t.split('').sort().join('') ? 'true' : 'false';
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    cout << (s == t ? "true" : "false");
    return 0;
}`
  },
  {
    id: 'pop-longest-unique-substring',
    title: 'Longest Substring Without Repeating Characters',
    category: 'Sliding Window',
    difficulty: 'Medium',
    statement: 'Given a string s, find the length of the longest substring that contains no repeating characters.',
    inputFormat: 'A single string s.',
    outputFormat: 'Print the integer maximum length.',
    constraints: '1 <= s.length() <= 1000',
    sampleInput: 'abcabcbb',
    explanation: 'The longest substring without repeating characters is "abc" (length 3).',
    hiddenInputs: [
      'bbbbb',
      'pwwkew',
      'abcdef',
      'dvdf',
      'anviaj',
      'x'
    ],
    solve: (inp) => {
      const s = inp.trim();
      const last = new Map();
      let l = 0, best = 0;
      for (let r = 0; r < s.length; r++) {
        if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;
        last.set(s[r], r);
        best = Math.max(best, r - l + 1);
      }
      return best;
    },
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    vector<int> last(256, -1);
    int l = 0, best = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        best = max(best, r - l + 1);
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pop-roman-to-int',
    title: 'Roman Numeral to Integer',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Convert a valid Roman numeral string (I, V, X, L, C, D, M) into its integer value.',
    inputFormat: 'A single uppercase Roman numeral string.',
    outputFormat: 'Print the integer value.',
    constraints: '1 <= value <= 3999',
    sampleInput: 'MCMXCIV',
    explanation: 'M(1000) + CM(900) + XC(90) + IV(4) = 1994.',
    hiddenInputs: ['III', 'LVIII', 'IX', 'XLII', 'CD', 'MMXXVI'],
    solve: (inp) => {
      const s = inp.trim();
      const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
      let sum = 0;
      for (let i = 0; i < s.length; i++) {
        if (i + 1 < s.length && map[s[i]] < map[s[i + 1]]) sum -= map[s[i]];
        else sum += map[s[i]];
      }
      return sum;
    },
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int val(char c) {
    if (c == 'I') return 1;
    if (c == 'V') return 5;
    if (c == 'X') return 10;
    if (c == 'L') return 50;
    if (c == 'C') return 100;
    if (c == 'D') return 500;
    return 1000;
}

int main() {
    string s;
    cin >> s;
    int sum = 0;
    for (int i = 0; i < (int)s.size(); i++) {
        if (i + 1 < (int)s.size() && val(s[i]) < val(s[i + 1])) sum -= val(s[i]);
        else sum += val(s[i]);
    }
    cout << sum;
    return 0;
}`
  },
  {
    id: 'pop-add-binary',
    title: 'Add Two Binary Strings',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given two binary strings a and b, return their sum as a binary string.',
    inputFormat: 'Two space-separated binary strings a and b.',
    outputFormat: 'Print the binary sum.',
    constraints: '1 <= a.length(), b.length() <= 1000',
    sampleInput: '1010 1011',
    explanation: '1010 (10) + 1011 (11) = 10101 (21).',
    hiddenInputs: ['11 1', '0 0', '1111 1111', '100 11', '1 1110', '101010 10101'],
    solve: (inp) => {
      const [a, b] = inp.trim().split(/\s+/);
      let i = a.length - 1, j = b.length - 1, carry = 0, out = '';
      while (i >= 0 || j >= 0 || carry) {
        const s = carry + (i >= 0 ? +a[i--] : 0) + (j >= 0 ? +b[j--] : 0);
        out = (s % 2) + out;
        carry = Math.floor(s / 2);
      }
      return out;
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string a, b, res = "";
    cin >> a >> b;
    int i = a.size() - 1, j = b.size() - 1, carry = 0;
    while (i >= 0 || j >= 0 || carry) {
        int s = carry;
        if (i >= 0) s += a[i--] - '0';
        if (j >= 0) s += b[j--] - '0';
        res += char('0' + (s % 2));
        carry = s / 2;
    }
    reverse(res.begin(), res.end());
    cout << res;
    return 0;
}`
  },
  {
    id: 'pop-check-pangram',
    title: 'Check if Sentence Is a Pangram',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'A pangram contains every letter of the English alphabet (a-z) at least once (case-insensitive). Print "YES" if pangram, otherwise "NO".',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= s.length() <= 1000',
    sampleInput: 'The quick brown fox jumps over the lazy dog',
    explanation: 'All 26 letters appear at least once.',
    hiddenInputs: [
      'Hello world',
      'Pack my box with five dozen liquor jugs',
      'abcdefghijklmnopqrstuvwxyz',
      'abcdefghijklmnopqrstuvwxy',
      'Sphinx of black quartz judge my vow',
      'Programming is fun every day'
    ],
    solve: (inp) => {
      const seen = new Set(inp.toLowerCase().replace(/[^a-z]/g, ''));
      return seen.size === 26 ? 'YES' : 'NO';
    },
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    bool seen[26] = {false};
    int count = 0;
    for (char c : s) {
        if (isalpha(c)) {
            int idx = tolower(c) - 'a';
            if (!seen[idx]) { seen[idx] = true; count++; }
        }
    }
    cout << (count == 26 ? "YES" : "NO");
    return 0;
}`
  },
  {
    id: 'pop-string-rotation',
    title: 'Check if One String Is Rotation of Another',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given two strings s1 and s2, check whether s2 can be obtained by rotating s1 left or right. Print "YES" or "NO".',
    inputFormat: 'Two space-separated strings s1 and s2.',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= s1.length(), s2.length() <= 500',
    sampleInput: 'abcde cdeab',
    explanation: '"cdeab" appears inside "abcdeabcde" and has the same length.',
    hiddenInputs: [
      'abcde abced',
      'waterbottle erbottlewat',
      'aa a',
      'hello llohe',
      'xyz xyz',
      'abcd dbca'
    ],
    solve: (inp) => {
      const [s1, s2] = inp.trim().split(/\s+/);
      return s1.length === s2.length && (s1 + s1).includes(s2) ? 'YES' : 'NO';
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;
    if (s1.size() == s2.size() && (s1 + s1).find(s2) != string::npos) cout << "YES";
    else cout << "NO";
    return 0;
}`
  },
  {
    id: 'pop-min-add-valid-parens',
    title: 'Minimum Additions to Make Parentheses Valid',
    category: 'Strings',
    difficulty: 'Medium',
    statement: 'Given a string containing only "(" and ")", find the minimum number of parentheses you must insert to make the string valid.',
    inputFormat: 'A single string of "(" and ")".',
    outputFormat: 'Print the minimum number of insertions.',
    constraints: '1 <= s.length() <= 1000',
    sampleInput: '()))((',
    explanation: 'Need 2 "(" at the front and 2 ")" at the end = 4 insertions.',
    hiddenInputs: ['())', '(((', '()', ')(', '((()))', ')))((('],
    solve: (inp) => {
      const s = inp.trim();
      let open = 0, add = 0;
      for (const c of s) {
        if (c === '(') open++;
        else if (open > 0) open--;
        else add++;
      }
      return open + add;
    },
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    int open = 0, add = 0;
    for (char c : s) {
        if (c == '(') open++;
        else if (open > 0) open--;
        else add++;
    }
    cout << (open + add);
    return 0;
}`
  },
  {
    id: 'pop-isomorphic-strings',
    title: 'Check Isomorphic Strings',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Two strings s and t are isomorphic if characters in s can be replaced one-to-one to produce t (no two distinct characters may map to the same character). Print "YES" or "NO".',
    inputFormat: 'Two space-separated strings s and t.',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= s.length(), t.length() <= 500',
    sampleInput: 'egg add',
    explanation: 'e->a and g->d forms a valid bijection.',
    hiddenInputs: ['foo bar', 'paper title', 'badc baba', 'ab aa', 'abc xyz', 'aabb ccdd'],
    solve: (inp) => {
      const [s, t] = inp.trim().split(/\s+/);
      if (s.length !== t.length) return 'NO';
      const m1 = new Map(), m2 = new Map();
      for (let i = 0; i < s.length; i++) {
        if ((m1.has(s[i]) && m1.get(s[i]) !== t[i]) || (m2.has(t[i]) && m2.get(t[i]) !== s[i])) return 'NO';
        m1.set(s[i], t[i]); m2.set(t[i], s[i]);
      }
      return 'YES';
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    cin >> s >> t;
    if (s.size() != t.size()) { cout << "NO"; return 0; }
    int m1[256] = {0}, m2[256] = {0};
    for (int i = 0; i < (int)s.size(); i++) {
        if (m1[(unsigned char)s[i]] != m2[(unsigned char)t[i]]) { cout << "NO"; return 0; }
        m1[(unsigned char)s[i]] = m2[(unsigned char)t[i]] = i + 1;
    }
    cout << "YES";
    return 0;
}`
  },
  {
    id: 'pop-min-size-subarray-sum',
    title: 'Minimum Size Subarray With Sum >= Target',
    category: 'Sliding Window',
    difficulty: 'Medium',
    statement: 'Given an array of n positive integers and a positive target, find the minimal length of a contiguous subarray whose sum is >= target. Print 0 if none exists.',
    inputFormat: 'First line: n target\nSecond line: n positive integers',
    outputFormat: 'Print the minimum length or 0.',
    constraints: '1 <= n <= 1000',
    sampleInput: '6 7\n2 3 1 2 4 3',
    explanation: 'The subarray [4, 3] has sum 7 and minimal length 2.',
    hiddenInputs: [
      '3 4\n1 4 4',
      '8 11\n1 1 1 1 1 1 1 1',
      '5 15\n1 2 3 4 5',
      '4 10\n2 2 2 10',
      '5 8\n3 2 1 5 2',
      '4 1\n5 5 5 5'
    ],
    solve: (inp) => {
      const { n, k, a } = parseArrWithParam(inp);
      let l = 0, sum = 0, best = Infinity;
      for (let r = 0; r < n; r++) {
        sum += a[r];
        while (sum >= k) {
          best = Math.min(best, r - l + 1);
          sum -= a[l++];
        }
      }
      return best === Infinity ? 0 : best;
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, sum = 0, best = n + 1;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (sum >= target) {
            best = min(best, r - l + 1);
            sum -= a[l++];
        }
    }
    cout << (best > n ? 0 : best);
    return 0;
}`
  },
  {
    id: 'pop-length-last-word',
    title: 'Length of the Last Word',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given a string s consisting of words and spaces (possibly with trailing spaces), print the length of the last word in the string.',
    inputFormat: 'A single line containing words and spaces.',
    outputFormat: 'Print the length of the last word.',
    constraints: '1 <= s.length() <= 1000',
    sampleInput: '   fly me   to   the moon  ',
    explanation: 'The last word is "moon" with length 4.',
    hiddenInputs: [
      'Hello World',
      'luffy is still joyboy',
      'a',
      'singleword   ',
      '   leading space',
      'one two three four five'
    ],
    solve: (inp) => {
      const words = inp.trim().split(/\s+/);
      return words[words.length - 1].length;
    },
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int r = (int)s.size() - 1;
    while (r >= 0 && s[r] == ' ') r--;
    int len = 0;
    while (r >= 0 && s[r] != ' ') { len++; r--; }
    cout << len;
    return 0;
}`
  },
  {
    id: 'pop-plus-one',
    title: 'Plus One (Large Integer Array)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'A non-negative integer is represented as an array of n digits (most significant first). Increment the number by 1 and print the resulting digits separated by spaces.',
    inputFormat: 'First line: integer n\nSecond line: n digits separated by spaces',
    outputFormat: 'Print the resulting digits separated by spaces.',
    constraints: '1 <= n <= 100',
    sampleInput: '3\n1 2 3',
    explanation: '123 + 1 = 124.',
    hiddenInputs: [
      '3\n9 9 9',
      '1\n9',
      '4\n4 3 2 1',
      '3\n1 9 9',
      '1\n0',
      '5\n9 8 9 9 9'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      let carry = 1;
      for (let i = a.length - 1; i >= 0 && carry; i--) {
        const s = a[i] + carry;
        a[i] = s % 10;
        carry = Math.floor(s / 10);
      }
      if (carry) a.unshift(1);
      return a.join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int carry = 1;
    for (int i = n - 1; i >= 0 && carry; i--) {
        int s = a[i] + carry;
        a[i] = s % 10;
        carry = s / 10;
    }
    if (carry) cout << 1 << " ";
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    return 0;
}`
  },
  {
    id: 'pop-squares-sorted-array',
    title: 'Squares of a Sorted Array',
    category: 'Two Pointers',
    difficulty: 'Easy',
    statement: 'Given an integer array sorted in non-decreasing order (may contain negative numbers), return an array of the squares of each number sorted in non-decreasing order.',
    inputFormat: 'First line: integer n\nSecond line: n sorted integers',
    outputFormat: 'Print the sorted squared array separated by spaces.',
    constraints: '1 <= n <= 1000',
    sampleInput: '5\n-4 -1 0 3 10',
    explanation: 'Squares are [16, 1, 0, 9, 100] -> sorted [0, 1, 9, 16, 100].',
    hiddenInputs: [
      '5\n-7 -3 2 3 11',
      '3\n-3 -2 -1',
      '3\n1 2 3',
      '1\n-5',
      '4\n-2 -2 2 2',
      '6\n-10 -5 0 2 4 8'
    ],
    solve: (inp) => parseArr(inp).a.map((x) => x * x).sort((x, y) => x - y).join(' '),
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) { cin >> a[i]; a[i] *= a[i]; }
    sort(a.begin(), a.end());
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    return 0;
}`
  },
  {
    id: 'pop-second-largest',
    title: 'Second Largest Distinct Element',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Find the second largest distinct element in an array of n integers. If no second largest distinct element exists, print "-1".',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the second largest distinct element or "-1".',
    constraints: '1 <= n <= 1000',
    sampleInput: '6\n12 35 1 10 34 1',
    explanation: 'Largest is 35, second largest distinct is 34.',
    hiddenInputs: [
      '3\n10 5 10',
      '3\n10 10 10',
      '5\n-5 -2 -9 -1 -2',
      '1\n8',
      '4\n1 2 3 4',
      '5\n100 99 98 97 96'
    ],
    solve: (inp) => {
      const uniq = [...new Set(parseArr(inp).a)].sort((x, y) => y - x);
      return uniq.length >= 2 ? uniq[1] : -1;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <climits>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long first = LLONG_MIN, second = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x > first) { second = first; first = x; }
        else if (x < first && x > second) second = x;
    }
    cout << (second == LLONG_MIN ? -1 : second);
    return 0;
}`
  },
  {
    id: 'pop-monotonic-array',
    title: 'Check Monotonic Array',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'An array is monotonic if it is either entirely non-decreasing or entirely non-increasing. Print "YES" if monotonic, otherwise "NO".',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= n <= 1000',
    sampleInput: '4\n1 2 2 3',
    explanation: 'Every element is >= the previous element.',
    hiddenInputs: [
      '4\n6 5 4 4',
      '3\n1 3 2',
      '3\n5 5 5',
      '1\n10',
      '5\n1 2 3 4 3',
      '5\n10 8 8 4 -1'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      let inc = true, dec = true;
      for (let i = 1; i < a.length; i++) {
        if (a[i] < a[i - 1]) inc = false;
        if (a[i] > a[i - 1]) dec = false;
      }
      return inc || dec ? 'YES' : 'NO';
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    bool inc = true, dec = true;
    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) inc = false;
        if (a[i] > a[i - 1]) dec = false;
    }
    cout << (inc || dec ? "YES" : "NO");
    return 0;
}`
  },
  {
    id: 'pop-peak-element',
    title: 'Find First Peak Element Index',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'A peak element is strictly greater than its existing neighbors. Print the 0-based index of the first peak element in the array.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the 0-based index of the first peak element.',
    constraints: '1 <= n <= 1000',
    sampleInput: '4\n1 2 3 1',
    explanation: 'a[2] = 3 is greater than both 2 and 1.',
    hiddenInputs: [
      '7\n1 2 1 3 5 6 4',
      '5\n5 4 3 2 1',
      '5\n1 2 3 4 5',
      '1\n10',
      '3\n2 10 2',
      '6\n1 3 2 4 1 5'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      for (let i = 0; i < a.length; i++) {
        const leftOk = i === 0 || a[i] > a[i - 1];
        const rightOk = i === a.length - 1 || a[i] > a[i + 1];
        if (leftOk && rightOk) return i;
      }
      return 0;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) {
        bool leftOk = (i == 0 || a[i] > a[i - 1]);
        bool rightOk = (i == n - 1 || a[i] > a[i + 1]);
        if (leftOk && rightOk) { cout << i; return 0; }
    }
    cout << 0;
    return 0;
}`
  },
  {
    id: 'pop-wave-array',
    title: 'Convert Array to Wave Form',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Sort the array in ascending order and then swap every adjacent pair (0 with 1, 2 with 3, ...) to produce a lexicographically smallest wave array where a[0] >= a[1] <= a[2] >= a[3] ...',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the wave array separated by spaces.',
    constraints: '1 <= n <= 1000',
    sampleInput: '5\n1 2 3 4 5',
    explanation: 'Swapping pairs (1,2) and (3,4) yields 2 1 4 3 5.',
    hiddenInputs: [
      '6\n10 5 6 3 2 20',
      '4\n4 3 2 1',
      '1\n7',
      '2\n9 3',
      '5\n-1 -5 0 2 8',
      '6\n1 1 2 2 3 3'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      a.sort((x, y) => x - y);
      for (let i = 0; i + 1 < a.length; i += 2) [a[i], a[i + 1]] = [a[i + 1], a[i]];
      return a.join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    for (int i = 0; i + 1 < n; i += 2) swap(a[i], a[i + 1]);
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "");
    return 0;
}`
  },
  {
    id: 'pop-check-sorted-rotated',
    title: 'Check If Array Is Sorted and Rotated',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Check whether an array was originally sorted in non-decreasing order and then rotated some number of positions (including 0). Print "YES" or "NO".',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= n <= 1000',
    sampleInput: '5\n3 4 5 1 2',
    explanation: '[1, 2, 3, 4, 5] rotated right by 3 produces [3, 4, 5, 1, 2].',
    hiddenInputs: [
      '4\n2 1 3 4',
      '3\n1 2 3',
      '4\n1 1 1 1',
      '5\n4 5 1 2 3',
      '5\n1 3 2 4 5',
      '1\n7'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      let drops = 0;
      for (let i = 0; i < a.length; i++) if (a[i] > a[(i + 1) % a.length]) drops++;
      return drops <= 1 ? 'YES' : 'NO';
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int drops = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > a[(i + 1) % n]) drops++;
    }
    cout << (drops <= 1 ? "YES" : "NO");
    return 0;
}`
  },
  {
    id: 'pop-intersection-unique',
    title: 'Sorted Unique Intersection of Two Arrays',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given two integer arrays of lengths n and m, print all unique elements common to both arrays in ascending order. If there are none, print "None".',
    inputFormat: 'First line: n m\nSecond line: n integers\nThird line: m integers',
    outputFormat: 'Print sorted unique common elements or "None".',
    constraints: '1 <= n, m <= 1000',
    sampleInput: '4 2\n1 2 2 1\n2 2',
    explanation: 'Only 2 appears in both arrays.',
    hiddenInputs: [
      '3 5\n4 9 5\n9 4 9 8 4',
      '3 3\n1 2 3\n4 5 6',
      '5 4\n10 20 30 40 50\n30 10 60 50',
      '2 2\n7 7\n7 7',
      '4 4\n-1 -2 3 4\n4 -2 9 0',
      '1 1\n5\n6'
    ],
    solve: (inp) => {
      const nums = inp.trim().split(/\s+/).map(Number);
      const n = nums[0], m = nums[1];
      const s1 = new Set(nums.slice(2, 2 + n));
      const s2 = new Set(nums.slice(2 + n, 2 + n + m));
      const res = [...s1].filter((x) => s2.has(x)).sort((x, y) => x - y);
      return res.length ? res.join(' ') : 'None';
    },
    starterCode: `#include <iostream>
#include <set>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    // Read n elements then m elements

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <set>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    set<int> s1, ans;
    for (int i = 0; i < n; i++) { int x; cin >> x; s1.insert(x); }
    for (int i = 0; i < m; i++) { int x; cin >> x; if (s1.count(x)) ans.insert(x); }
    if (ans.empty()) { cout << "None"; return 0; }
    bool first = true;
    for (int x : ans) {
        if (!first) cout << " ";
        cout << x;
        first = false;
    }
    return 0;
}`
  },
  {
    id: 'pop-ransom-note',
    title: 'Ransom Note Construction Check',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given two strings note and magazine, print "YES" if note can be constructed using the characters of magazine (each character in magazine can be used at most once), otherwise "NO".',
    inputFormat: 'Two space-separated strings: note magazine',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= note.length(), magazine.length() <= 1000',
    sampleInput: 'aa aab',
    explanation: 'magazine contains two a\'s which is enough for "aa".',
    hiddenInputs: [
      'aa ab',
      'a b',
      'hello oellhworld',
      'code dec',
      'fff fff',
      'xyz xyzzx'
    ],
    solve: (inp) => {
      const [note, mag] = inp.trim().split(/\s+/);
      const cnt = {};
      for (const c of mag) cnt[c] = (cnt[c] || 0) + 1;
      for (const c of note) {
        if (!cnt[c]) return 'NO';
        cnt[c]--;
      }
      return 'YES';
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string note, mag;
    cin >> note >> mag;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string note, mag;
    cin >> note >> mag;
    int cnt[256] = {0};
    for (char c : mag) cnt[(unsigned char)c]++;
    for (char c : note) {
        if (--cnt[(unsigned char)c] < 0) { cout << "NO"; return 0; }
    }
    cout << "YES";
    return 0;
}`
  },
  {
    id: 'pop-valid-pal-alnum',
    title: 'Valid Palindrome (Alphanumeric Only)',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given a line of text, keep only alphanumeric characters (letters and digits), convert letters to lowercase, and check whether it reads the same forward and backward. Print "YES" or "NO".',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= s.length() <= 1000',
    sampleInput: 'A man, a plan, a canal: Panama',
    explanation: 'Cleaned string is "amanaplanacanalpanama", which is a palindrome.',
    hiddenInputs: [
      'race a car',
      'No lemon, no melon!',
      '12321',
      '1a2b2a1',
      'Hello, World!',
      'Was it a car or a cat I saw?'
    ],
    solve: (inp) => {
      const c = inp.toLowerCase().replace(/[^a-z0-9]/g, '');
      return c === c.split('').reverse().join('') ? 'YES' : 'NO';
    },
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s, clean = "";
    getline(cin, s);
    for (char c : s) if (isalnum(c)) clean += tolower(c);
    int l = 0, r = (int)clean.size() - 1;
    while (l < r) {
        if (clean[l++] != clean[r--]) { cout << "NO"; return 0; }
    }
    cout << "YES";
    return 0;
}`
  },
  {
    id: 'pop-search-insert-pos',
    title: 'Search Insert Position (Binary Search)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given a sorted array of n distinct integers and a target, print the 0-based index where target is found or where it would be inserted in order.',
    inputFormat: 'First line: n target\nSecond line: n sorted integers',
    outputFormat: 'Print the 0-based index.',
    constraints: '1 <= n <= 10000',
    sampleInput: '4 5\n1 3 5 6',
    explanation: '5 is found at index 2.',
    hiddenInputs: [
      '4 2\n1 3 5 6',
      '4 7\n1 3 5 6',
      '4 0\n1 3 5 6',
      '1 1\n1',
      '5 6\n2 4 6 8 10',
      '5 9\n2 4 6 8 10'
    ],
    solve: (inp) => {
      const { k, a } = parseArrWithParam(inp);
      let l = 0, r = a.length;
      while (l < r) {
        const m = (l + r) >> 1;
        if (a[m] < k) l = m + 1; else r = m;
      }
      return l;
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, r = n;
    while (l < r) {
        int m = (l + r) / 2;
        if (a[m] < target) l = m + 1;
        else r = m;
    }
    cout << l;
    return 0;
}`
  },
  {
    id: 'pop-max-product-two',
    title: 'Maximum Product of Any Two Elements',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given an array of n integers (may include negatives), find the maximum possible product of any two elements at distinct indices.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the maximum product.',
    constraints: '2 <= n <= 1000',
    sampleInput: '4\n3 4 5 2',
    explanation: '4 * 5 = 20.',
    hiddenInputs: [
      '4\n-10 -20 3 5',
      '2\n-1 5',
      '5\n0 0 0 0 0',
      '5\n-8 2 4 -9 1',
      '4\n10 10 2 3',
      '3\n-5 -2 4'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      a.sort((x, y) => x - y);
      const n = a.length;
      return Math.max(a[0] * a[1], a[n - 1] * a[n - 2]);
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    sort(a.begin(), a.end());
    cout << max(a[0] * a[1], a[n - 1] * a[n - 2]);
    return 0;
}`
  },
  {
    id: 'pop-count-good-pairs',
    title: 'Count Good Pairs (a[i] == a[j], i < j)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'A pair (i, j) is good if a[i] == a[j] and i < j. Count the total number of good pairs in the array.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the count of good pairs.',
    constraints: '1 <= n <= 1000',
    sampleInput: '6\n1 2 3 1 1 3',
    explanation: 'Good pairs: (0,3), (0,4), (3,4), (2,5) -> total 4.',
    hiddenInputs: [
      '4\n1 1 1 1',
      '3\n1 2 3',
      '5\n2 2 3 3 2',
      '1\n9',
      '6\n5 5 5 4 4 1',
      '5\n0 0 0 0 0'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      const m = new Map();
      let ans = 0;
      for (const x of a) {
        const c = m.get(x) || 0;
        ans += c;
        m.set(x, c + 1);
      }
      return ans;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <unordered_map>
using namespace std;

int main() {
    int n, ans = 0;
    cin >> n;
    unordered_map<int, int> cnt;
    for (int i = 0; i < n; i++) {
        int x; cin >> x;
        ans += cnt[x];
        cnt[x]++;
    }
    cout << ans;
    return 0;
}`
  },
  {
    id: 'pop-defang-ip',
    title: 'Defanging an IPv4 Address',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given a valid IPv4 address string, replace every period "." with "[.]".',
    inputFormat: 'A single IPv4 address string.',
    outputFormat: 'Print the defanged IP address.',
    constraints: '7 <= s.length() <= 20',
    sampleInput: '1.1.1.1',
    explanation: 'Each dot is wrapped in square brackets.',
    hiddenInputs: ['255.100.50.0', '192.168.1.1', '127.0.0.1', '10.0.0.1', '8.8.8.8', '172.16.254.1'],
    solve: (inp) => inp.trim().replace(/\./g, '[.]'),
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;
    for (char c : s) {
        if (c == '.') cout << "[.]";
        else cout << c;
    }
    return 0;
}`
  },
  {
    id: 'pop-hamming-distance-str',
    title: 'Hamming Distance Between Two Strings',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given two strings of equal length, count the number of positions at which the corresponding characters are different.',
    inputFormat: 'Two space-separated strings of equal length.',
    outputFormat: 'Print the Hamming distance.',
    constraints: '1 <= s1.length() == s2.length() <= 500',
    sampleInput: 'karolin kathrin',
    explanation: 'Positions 2 (r/t), 3 (o/h), 4 (l/r) differ -> distance 3.',
    hiddenInputs: [
      'abc abc',
      '10101 01010',
      'hello world',
      'kitten sittin',
      'aaaaa baaaa',
      'abcdef zyxwvu'
    ],
    solve: (inp) => {
      const [a, b] = inp.trim().split(/\s+/);
      let d = 0;
      for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
      return d;
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int d = 0;
    for (int i = 0; i < (int)a.size(); i++) if (a[i] != b[i]) d++;
    cout << d;
    return 0;
}`
  },
  {
    id: 'pop-jewels-and-stones',
    title: 'Jewels and Stones Count',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Given a string jewels (types of stones that are jewels) and a string stones (stones you have), count how many characters in stones are also in jewels (case-sensitive).',
    inputFormat: 'Two space-separated strings: jewels stones',
    outputFormat: 'Print the count.',
    constraints: '1 <= jewels.length(), stones.length() <= 500',
    sampleInput: 'aA aAAbbbb',
    explanation: 'a, A, A are jewels -> count 3.',
    hiddenInputs: ['z ZZ', 'abc aabbccdd', 'XYZ xyzXYZ', 'e helloeveryone', 'q werty', 'Ab AbAbAb'],
    solve: (inp) => {
      const [j, s] = inp.trim().split(/\s+/);
      const set = new Set(j);
      return [...s].filter((c) => set.has(c)).length;
    },
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string jewels, stones;
    cin >> jewels >> stones;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string jewels, stones;
    cin >> jewels >> stones;
    bool isJ[256] = {false};
    for (char c : jewels) isJ[(unsigned char)c] = true;
    int cnt = 0;
    for (char c : stones) if (isJ[(unsigned char)c]) cnt++;
    cout << cnt;
    return 0;
}`
  },
  {
    id: 'pop-running-sum',
    title: 'Running Sum (Prefix Sum) of Array',
    category: 'Prefix Sum',
    difficulty: 'Easy',
    statement: 'Given an array of n integers, compute the running sum where prefix[i] = a[0] + a[1] + ... + a[i].',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the running sum array separated by spaces.',
    constraints: '1 <= n <= 1000',
    sampleInput: '4\n1 2 3 4',
    explanation: 'Running sums are 1, 1+2=3, 3+3=6, 6+4=10.',
    hiddenInputs: [
      '5\n1 1 1 1 1',
      '5\n3 1 2 10 1',
      '4\n-1 -2 3 4',
      '1\n42',
      '6\n10 -5 5 -10 20 0',
      '3\n0 0 0'
    ],
    solve: (inp) => {
      const { a } = parseArr(inp);
      let s = 0;
      return a.map((x) => (s += x)).join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long s = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        s += x;
        cout << s << (i + 1 < n ? " " : "");
    }
    return 0;
}`
  },
  {
    id: 'pop-reverse-words-order',
    title: 'Reverse the Order of Words in a Sentence',
    category: 'Strings',
    difficulty: 'Medium',
    statement: 'Given a sentence with possible leading, trailing, or multiple spaces between words, reverse the order of the words and separate them by a single space.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the sentence with word order reversed.',
    constraints: '1 <= s.length() <= 1000',
    sampleInput: 'the sky is blue',
    explanation: 'Reversed word order is "blue is sky the".',
    hiddenInputs: [
      '  hello world  ',
      'a good   example',
      'single',
      'one two three four',
      'coding in cpp rocks',
      '  first   second  '
    ],
    solve: (inp) => inp.trim().split(/\s+/).reverse().join(' '),
    starterCode: strStarter,
    solutionCode: `#include <iostream>
#include <string>
#include <sstream>
#include <vector>
using namespace std;

int main() {
    string line, w;
    getline(cin, line);
    stringstream ss(line);
    vector<string> words;
    while (ss >> w) words.push_back(w);
    for (int i = (int)words.size() - 1; i >= 0; i--) {
        cout << words[i] << (i > 0 ? " " : "");
    }
    return 0;
}`
  },
  {
    id: 'pop-disappeared-numbers',
    title: 'Find All Disappeared Numbers (1 to n)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Given an array of n integers where each element is in [1, n], find all integers from 1 to n that do not appear in the array, in ascending order. Print "None" if all appear.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print missing integers separated by spaces, or "None".',
    constraints: '1 <= n <= 1000',
    sampleInput: '8\n4 3 2 7 8 2 3 1',
    explanation: 'Numbers 5 and 6 are absent from 1..8.',
    hiddenInputs: [
      '2\n1 1',
      '3\n1 2 3',
      '5\n5 5 5 5 5',
      '4\n2 2 4 4',
      '6\n1 1 2 2 3 3',
      '1\n1'
    ],
    solve: (inp) => {
      const { n, a } = parseArr(inp);
      const set = new Set(a);
      const miss = [];
      for (let i = 1; i <= n; i++) if (!set.has(i)) miss.push(i);
      return miss.length ? miss.join(' ') : 'None';
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<bool> seen(n + 1, false);
    for (int i = 0; i < n; i++) { int x; cin >> x; if (x >= 1 && x <= n) seen[x] = true; }
    bool any = false;
    for (int i = 1; i <= n; i++) {
        if (!seen[i]) {
            if (any) cout << " ";
            cout << i;
            any = true;
        }
    }
    if (!any) cout << "None";
    return 0;
}`
  }
];

module.exports = POPULAR_SPECS.map(makeProblem);
