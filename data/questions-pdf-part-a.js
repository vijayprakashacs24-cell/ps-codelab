// New unique problems from PseudocodeLab PDF — Part A (Array, Matrix, Interval, Stack, Greedy, DP)
// Duplicates already present in the existing 500 bank are excluded.
// Every sample and all 6 edge-case hidden test cases are computed by real JS reference solvers.

function makePdfProblem(spec) {
  const sampleOut = String(spec.solve(spec.sampleInput));
  const hiddenTests = spec.hiddenInputs.map((inp) => ({
    input: inp,
    output: String(spec.solve(inp))
  }));
  if (hiddenTests.length !== 6) {
    throw new Error(`PDF problem "${spec.id}" must have exactly 6 hidden inputs`);
  }
  return {
    id: spec.id,
    title: spec.title,
    category: spec.category,
    difficulty: spec.difficulty,
    statement: `${spec.statement}\n\nEdge cases to test: ${spec.edgeCases}`,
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
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    // Write your code here

    return 0;
}`;

const nums = (inp) => inp.trim().split(/\s+/).map(Number);

const PART_A_SPECS = [
  {
    id: 'pdf-a01-daily-temp-max-idx',
    title: 'Daily Temperature Tracker (Max & First Index)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'A weather station records the temperature for n days. Find the highest temperature and its first 0-based day index.',
    edgeCases: 'n=1; all values equal; negative temperatures; maximum at first/last position.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print "<max_value> <first_index>"',
    constraints: '1 <= n <= 100000',
    sampleInput: '5\n12 7 19 4 19',
    explanation: 'Maximum temperature is 19, first occurring at index 2.',
    hiddenInputs: [
      '1\n42',
      '5\n7 7 7 7 7',
      '5\n-10 -3 -20 -3 -7',
      '4\n99 50 40 30',
      '4\n10 20 30 88',
      '6\n0 0 -1 0 0 0'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      let mx = a[0], idx = 0;
      for (let i = 1; i < a.length; i++) if (a[i] > mx) { mx = a[i]; idx = i; }
      return `${mx} ${idx}`;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
using namespace std;
int main() {
    int n; cin >> n;
    long long mx = 0, x; int idx = 0;
    for (int i = 0; i < n; i++) {
        cin >> x;
        if (i == 0 || x > mx) { mx = x; idx = i; }
    }
    cout << mx << " " << idx;
    return 0;
}`
  },
  {
    id: 'pdf-a02-marks-above-avg-2dec',
    title: 'Student Marks Average (2 Decimals) & Count Above',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'A teacher enters marks for n students. Calculate the average (printed to exactly two decimal places) and count how many students scored strictly above it.',
    edgeCases: 'n=1; all marks equal; zero marks; decimal average.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print "<average_to_2_decimals> <count_above_average>"',
    constraints: '1 <= n <= 100000',
    sampleInput: '5\n10 20 30 40 50',
    explanation: 'Average is 30.00; only 40 and 50 are strictly above 30.',
    hiddenInputs: [
      '1\n75',
      '4\n50 50 50 50',
      '3\n0 0 0',
      '4\n10 20 30 41',
      '3\n1 2 2',
      '6\n-10 -5 0 5 10 20'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      const sum = a.reduce((s, x) => s + x, 0);
      const avg = sum / a.length;
      const cnt = a.filter((x) => x > avg).length;
      return `${avg.toFixed(2)} ${cnt}`;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <iomanip>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> a(n);
    double sum = 0;
    for (int i = 0; i < n; i++) { cin >> a[i]; sum += a[i]; }
    double avg = sum / n;
    int cnt = 0;
    for (int i = 0; i < n; i++) if (a[i] > avg) cnt++;
    cout << fixed << setprecision(2) << avg << " " << cnt;
    return 0;
}`
  },
  {
    id: 'pdf-a03-inventory-stock-alert',
    title: 'Inventory Stock Alert (Below Reorder Limit)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'A store has stock counts for n products and a reorder limit. Print every 0-based product index whose stock is strictly below the limit, in original order. Print -1 if none qualify.',
    edgeCases: 'All below; none below; duplicate counts; threshold zero; single product.',
    inputFormat: 'First line: n limit\nSecond line: n space-separated stock counts',
    outputFormat: 'Print matching 0-based indices separated by spaces, or -1.',
    constraints: '1 <= n <= 100000',
    sampleInput: '5 3\n8 2 5 1 9',
    explanation: 'Values at indices 1 (2) and 3 (1) are strictly below 3.',
    hiddenInputs: [
      '4 10\n1 2 3 4',
      '4 5\n5 6 7 8',
      '5 4\n2 4 2 4 2',
      '4 0\n0 1 -1 2',
      '1 5\n4',
      '1 5\n5'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const limit = t[1];
      const a = t.slice(2);
      const idx = [];
      for (let i = 0; i < a.length; i++) if (a[i] < limit) idx.push(i);
      return idx.length ? idx.join(' ') : '-1';
    },
    starterCode: `#include <iostream>
using namespace std;
int main() {
    int n; long long limit;
    cin >> n >> limit;
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;
int main() {
    int n; long long limit;
    cin >> n >> limit;
    bool any = false;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (x < limit) {
            if (any) cout << " ";
            cout << i;
            any = true;
        }
    }
    if (!any) cout << -1;
    return 0;
}`
  },
  {
    id: 'pdf-a05-remove-dup-sensor',
    title: 'Remove Duplicate Sensor Readings (Keep First Order)',
    category: 'Arrays',
    difficulty: 'Easy',
    statement: 'Remove all repeated values from an array of n sensor readings while preserving the order of first appearance.',
    edgeCases: 'One item; all equal; all unique; negative values; zeros.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print unique readings in first-appearance order.',
    constraints: '1 <= n <= 100000',
    sampleInput: '7\n1 2 1 3 2 4 4',
    explanation: 'Keeping first occurrences gives 1 2 3 4.',
    hiddenInputs: [
      '1\n99',
      '5\n7 7 7 7 7',
      '5\n1 2 3 4 5',
      '6\n-1 0 -1 5 0 -3',
      '6\n4 3 2 1 2 3',
      '4\n0 0 0 1'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      const seen = new Set();
      const out = [];
      for (const x of a) if (!seen.has(x)) { seen.add(x); out.push(x); }
      return out.join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <unordered_set>
using namespace std;
int main() {
    int n; cin >> n;
    unordered_set<long long> seen;
    bool first = true;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (!seen.count(x)) {
            seen.insert(x);
            if (!first) cout << " ";
            cout << x;
            first = false;
        }
    }
    return 0;
}`
  },
  {
    id: 'pdf-a09-merge-sorted-lists',
    title: 'Merge Two Sorted Delivery Lists',
    category: 'Two Pointers',
    difficulty: 'Easy',
    statement: 'Given two sorted integer arrays of lengths n and m, merge them into a single sorted non-decreasing array.',
    edgeCases: 'Either array empty; duplicates; negative values; unequal lengths.',
    inputFormat: 'First line: n m\nSecond line: n sorted integers (omit if n=0)\nThird line: m sorted integers (omit if m=0)',
    outputFormat: 'Print merged sorted array separated by spaces.',
    constraints: '0 <= n, m <= 100000, n + m >= 1',
    sampleInput: '3 4\n1 4 7\n2 3 8 9',
    explanation: 'Merging [1,4,7] and [2,3,8,9] gives 1 2 3 4 7 8 9.',
    hiddenInputs: [
      '0 3\n1 2 3',
      '3 0\n4 5 6',
      '3 3\n1 2 2\n2 2 3',
      '3 2\n-10 -2 5\n-5 0',
      '1 5\n100\n1 2 3 4 5',
      '2 2\n-5 -5\n-5 -5'
    ],
    solve: (inp) => {
      const t = nums(inp);
      return t.slice(2).sort((x, y) => x - y).join(' ');
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    vector<long long> a(n), b(m);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < m; j++) cin >> b[j];
    int i = 0, j = 0; bool first = true;
    while (i < n || j < m) {
        long long v;
        if (j == m || (i < n && a[i] <= b[j])) v = a[i++];
        else v = b[j++];
        if (!first) cout << " ";
        cout << v;
        first = false;
    }
    return 0;
}`
  },
  {
    id: 'pdf-a15-count-pairs-target-sum',
    title: 'Count Pairs With Exact Target Sum',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given n integers and a target value, count all index pairs (i < j) such that a[i] + a[j] == target.',
    edgeCases: 'Duplicates; negative numbers; no pairs; many equal pairs.',
    inputFormat: 'First line: n target\nSecond line: n space-separated integers',
    outputFormat: 'Print the count of valid pairs.',
    constraints: '1 <= n <= 100000',
    sampleInput: '5 6\n1 5 7 -1 5',
    explanation: 'Pairs are (0,1): 1+5, (0,4): 1+5, and (2,3): 7+(-1) -> total 3.',
    hiddenInputs: [
      '4 2\n1 1 1 1',
      '4 100\n1 2 3 4',
      '6 0\n-3 3 -3 3 0 0',
      '1 5\n5',
      '5 10\n2 8 3 7 5',
      '6 4\n2 2 2 0 4 4'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const target = t[1];
      const a = t.slice(2);
      const freq = new Map();
      let cnt = 0;
      for (const x of a) {
        cnt += freq.get(target - x) || 0;
        freq.set(x, (freq.get(x) || 0) + 1);
      }
      return cnt;
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <unordered_map>
using namespace std;
int main() {
    int n; long long target, cnt = 0;
    cin >> n >> target;
    unordered_map<long long, long long> freq;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (freq.count(target - x)) cnt += freq[target - x];
        freq[x]++;
    }
    cout << cnt;
    return 0;
}`
  },
  {
    id: 'pdf-a20-frequency-first-order',
    title: 'Frequency of Each Number (First Appearance Order)',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given n integers, report each distinct value and its frequency as "value:count" in the order of first appearance.',
    edgeCases: 'All unique; all same; negatives; zero; single element.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print space-separated "value:count" pairs.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6\n4 2 4 3 2 4',
    explanation: '4 appears 3 times, 2 appears 2 times, 3 appears 1 time.',
    hiddenInputs: [
      '4\n1 2 3 4',
      '4\n9 9 9 9',
      '5\n-1 0 -1 0 5',
      '1\n42',
      '6\n0 0 1 1 0 2',
      '7\n5 4 3 4 5 2 5'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      const map = new Map();
      const order = [];
      for (const x of a) {
        if (!map.has(x)) { map.set(x, 0); order.push(x); }
        map.set(x, map.get(x) + 1);
      }
      return order.map((x) => `${x}:${map.get(x)}`).join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;
int main() {
    int n; cin >> n;
    unordered_map<long long, int> freq;
    vector<long long> order;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (!freq.count(x)) order.push_back(x);
        freq[x]++;
    }
    for (size_t i = 0; i < order.size(); i++) {
        if (i) cout << " ";
        cout << order[i] << ":" << freq[order[i]];
    }
    return 0;
}`
  },
  {
    id: 'pdf-a21-max-directed-diff',
    title: 'Maximum Difference a[j] - a[i] (With j > i)',
    category: 'Arrays',
    difficulty: 'Hard',
    statement: 'Given an array of n integers, find the maximum positive value of a[j] - a[i] such that j > i. Print -1 if no positive difference exists.',
    edgeCases: 'Descending array; one element; equal values; negative values.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print maximum positive difference or -1.',
    constraints: '1 <= n <= 100000',
    sampleInput: '7\n2 3 10 6 4 8 1',
    explanation: '10 - 2 = 8 (index 2 > index 0).',
    hiddenInputs: [
      '5\n10 8 6 4 2',
      '1\n7',
      '4\n5 5 5 5',
      '5\n-10 -2 -8 -1 -5',
      '4\n7 9 5 6',
      '5\n100 1 2 3 4'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      if (a.length < 2) return -1;
      let mn = a[0], best = -1;
      for (let i = 1; i < a.length; i++) {
        if (a[i] - mn > 0 && a[i] - mn > best) best = a[i] - mn;
        if (a[i] < mn) mn = a[i];
      }
      return best;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    long long mn, best = -1;
    cin >> mn;
    for (int i = 1; i < n; i++) {
        long long x; cin >> x;
        if (x > mn) best = max(best, x - mn);
        mn = min(mn, x);
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pdf-a24-prefix-sum-queries',
    title: 'Prefix Sum Range Query Service',
    category: 'Prefix Sum',
    difficulty: 'Medium',
    statement: 'Given an array of n integers and q range queries (0-based inclusive indices l r), print the sum of elements from l through r for each query, separated by spaces.',
    edgeCases: 'Single-element range; full range; negative values; repeated queries.',
    inputFormat: 'First line: n q\nSecond line: n integers\nNext q lines: l r (0-based inclusive)',
    outputFormat: 'Print q space-separated range sums.',
    constraints: '1 <= n, q <= 100000',
    sampleInput: '5 2\n1 3 0 4 2\n1 3\n0 4',
    explanation: 'Sum(1..3) = 3+0+4 = 7; Sum(0..4) = 1+3+0+4+2 = 10.',
    hiddenInputs: [
      '4 2\n5 10 15 20\n2 2\n0 3',
      '5 3\n-2 4 -1 3 -5\n0 2\n1 4\n4 4',
      '1 1\n99\n0 0',
      '4 3\n0 0 0 0\n0 1\n1 3\n0 3',
      '6 2\n10 20 30 40 50 60\n0 0\n5 5',
      '5 2\n-5 -4 -3 -2 -1\n0 4\n1 3'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0], q = t[1];
      const pref = [0];
      for (let i = 0; i < n; i++) pref.push(pref[i] + t[2 + i]);
      const out = [];
      for (let i = 0; i < q; i++) {
        const l = t[2 + n + i * 2];
        const r = t[2 + n + i * 2 + 1];
        out.push(pref[r + 1] - pref[l]);
      }
      return out.join(' ');
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, q; cin >> n >> q;
    vector<long long> pref(n + 1, 0);
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n, q; cin >> n >> q;
    vector<long long> pref(n + 1, 0);
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        pref[i + 1] = pref[i] + x;
    }
    for (int i = 0; i < q; i++) {
        int l, r; cin >> l >> r;
        if (i) cout << " ";
        cout << (pref[r + 1] - pref[l]);
    }
    return 0;
}`
  },
  {
    id: 'pdf-a25-longest-consecutive-seq',
    title: 'Longest Consecutive Integer Sequence (Unordered)',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an unsorted array of n integers, find the length of the longest sequence of consecutive integer values (regardless of their order in the array).',
    edgeCases: 'Duplicates; negative sequence; gaps; single element; all equal.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the maximum consecutive sequence length.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6\n100 4 200 1 3 2',
    explanation: 'Consecutive values are 1, 2, 3, 4 (length 4).',
    hiddenInputs: [
      '1\n42',
      '5\n7 7 7 7 7',
      '6\n-3 -2 -1 0 10 11',
      '10\n0 3 7 2 5 8 4 6 0 1',
      '4\n10 30 50 70',
      '7\n1 2 0 1 2 3 4'
    ],
    solve: (inp) => {
      const s = new Set(nums(inp).slice(1));
      let best = 0;
      for (const x of s) {
        if (!s.has(x - 1)) {
          let cur = x, len = 1;
          while (s.has(cur + 1)) { cur++; len++; }
          if (len > best) best = len;
        }
      }
      return best;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <unordered_set>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    unordered_set<long long> s;
    for (int i = 0; i < n; i++) { long long x; cin >> x; s.insert(x); }
    int best = 0;
    for (long long x : s) {
        if (!s.count(x - 1)) {
            int len = 1;
            while (s.count(x + len)) len++;
            best = max(best, len);
        }
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pdf-a27-longest-bitonic-subarray',
    title: 'Longest Strictly Bitonic Subarray',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Find the length of the longest contiguous subarray that strictly increases and then strictly decreases (either monotonic part may have length 1, e.g., strictly increasing or strictly decreasing counts).',
    edgeCases: 'No decreasing side; no increasing side; peak at boundary; duplicates; single element.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the maximum bitonic subarray length.',
    constraints: '1 <= n <= 100000',
    sampleInput: '7\n1 3 5 4 2 8 7',
    explanation: 'The segment [1, 3, 5, 4, 2] has length 5.',
    hiddenInputs: [
      '1\n10',
      '5\n1 2 3 4 5',
      '5\n5 4 3 2 1',
      '5\n4 4 4 4 4',
      '6\n12 4 78 90 45 23',
      '6\n1 2 2 3 2 1'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      const n = a.length;
      const inc = new Array(n).fill(1);
      const dec = new Array(n).fill(1);
      for (let i = 1; i < n; i++) if (a[i] > a[i - 1]) inc[i] = inc[i - 1] + 1;
      for (let i = n - 2; i >= 0; i--) if (a[i] > a[i + 1]) dec[i] = dec[i + 1] + 1;
      let best = 1;
      for (let i = 0; i < n; i++) best = Math.max(best, inc[i] + dec[i] - 1);
      return best;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    vector<int> inc(n, 1), dec(n, 1);
    for (int i = 1; i < n; i++) if (a[i] > a[i - 1]) inc[i] = inc[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--) if (a[i] > a[i + 1]) dec[i] = dec[i + 1] + 1;
    int best = 1;
    for (int i = 0; i < n; i++) best = max(best, inc[i] + dec[i] - 1);
    cout << best;
    return 0;
}`
  },
  {
    id: 'pdf-a30-min-platforms',
    title: 'Minimum Platforms Required for Trains',
    category: 'Greedy',
    difficulty: 'Hard',
    statement: 'Given arrival and departure times (in HHMM integer format) of n trains, find the minimum number of platforms required so no train has to wait. If arrival == departure, a separate platform is needed.',
    edgeCases: 'Same arrival/departure; all overlapping; no overlap; unsorted input; single train.',
    inputFormat: 'First line: integer n\nSecond line: n arrival times\nThird line: n departure times',
    outputFormat: 'Print minimum platform count.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6\n900 940 950 1100 1500 1800\n910 1200 1120 1130 1900 2000',
    explanation: 'At 11:00, three trains (940-1200, 950-1120, 1100-1130) overlap.',
    hiddenInputs: [
      '1\n900\n1000',
      '3\n900 1000 1100\n950 1050 1150',
      '3\n900 900 900\n1000 1000 1000',
      '2\n900 1000\n1000 1100',
      '4\n1100 900 930 1030\n1200 1000 1130 1100',
      '3\n900 930 940\n1200 1100 1000'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0];
      const arr = t.slice(1, 1 + n).sort((x, y) => x - y);
      const dep = t.slice(1 + n).sort((x, y) => x - y);
      let i = 0, j = 0, cur = 0, best = 0;
      while (i < n && j < n) {
        if (arr[i] <= dep[j]) { cur++; best = Math.max(best, cur); i++; }
        else { cur--; j++; }
      }
      return best;
    },
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n), dep(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    for (int i = 0; i < n; i++) cin >> dep[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> arr(n), dep(n);
    for (int i = 0; i < n; i++) cin >> arr[i];
    for (int i = 0; i < n; i++) cin >> dep[i];
    sort(arr.begin(), arr.end());
    sort(dep.begin(), dep.end());
    int i = 0, j = 0, cur = 0, best = 0;
    while (i < n && j < n) {
        if (arr[i] <= dep[j]) { cur++; best = max(best, cur); i++; }
        else { cur--; j++; }
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pdf-a31-meeting-room-allocation',
    title: 'Meeting Room Allocation (Touching Allowed)',
    category: 'Greedy',
    difficulty: 'Hard',
    statement: 'Given n meetings as (start, end) pairs, find the minimum number of conference rooms required. Touching meetings (end == next start) can share the same room.',
    edgeCases: 'Touching intervals; identical intervals; single meeting; unsorted input.',
    inputFormat: 'First line: integer n\nNext n lines: start end',
    outputFormat: 'Print minimum number of rooms.',
    constraints: '1 <= n <= 100000',
    sampleInput: '3\n9 10\n10 11\n9 12',
    explanation: 'Meetings (9,10) and (10,11) share room 1; (9,12) needs room 2.',
    hiddenInputs: [
      '1\n1 5',
      '3\n0 30\n5 10\n15 20',
      '3\n1 2\n2 3\n3 4',
      '3\n5 10\n5 10\n5 10',
      '4\n7 10\n2 4\n1 3\n3 5',
      '4\n1 10\n2 5\n6 9\n3 7'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0];
      const s = [], e = [];
      for (let i = 0; i < n; i++) { s.push(t[1 + i * 2]); e.push(t[2 + i * 2]); }
      s.sort((x, y) => x - y); e.sort((x, y) => x - y);
      let i = 0, j = 0, cur = 0, best = 0;
      while (i < n && j < n) {
        if (s[i] < e[j]) { cur++; best = Math.max(best, cur); i++; }
        else { cur--; j++; }
      }
      return best;
    },
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    sort(s.begin(), s.end());
    sort(e.begin(), e.end());
    int i = 0, j = 0, cur = 0, best = 0;
    while (i < n && j < n) {
        if (s[i] < e[j]) { cur++; best = max(best, cur); i++; }
        else { cur--; j++; }
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pdf-a32-merge-intervals',
    title: 'Merge Overlapping Booking Slots',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given n booking intervals [start, end], merge all overlapping or touching intervals and print them sorted by start time as space-separated numbers (s1 e1 s2 e2 ...).',
    edgeCases: 'Nested intervals; touching endpoints; one interval; unsorted input.',
    inputFormat: 'First line: integer n\nNext n lines: start end',
    outputFormat: 'Print merged interval endpoints separated by spaces.',
    constraints: '1 <= n <= 100000',
    sampleInput: '4\n1 3\n2 6\n8 10\n9 12',
    explanation: '[1,3] & [2,6] merge to [1,6]; [8,10] & [9,12] merge to [8,12].',
    hiddenInputs: [
      '1\n5 9',
      '2\n1 4\n4 5',
      '3\n1 10\n2 3\n4 8',
      '3\n8 10\n1 3\n4 6',
      '3\n1 2\n1 2\n1 2',
      '4\n5 7\n1 6\n8 9\n6 8'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0];
      const ivs = [];
      for (let i = 0; i < n; i++) ivs.push([t[1 + i * 2], t[2 + i * 2]]);
      ivs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const merged = [ivs[0]];
      for (let i = 1; i < ivs.length; i++) {
        const last = merged[merged.length - 1];
        if (ivs[i][0] <= last[1]) last[1] = Math.max(last[1], ivs[i][1]);
        else merged.push(ivs[i]);
      }
      return merged.flat().join(' ');
    },
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<pair<int,int>> iv(n);
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<pair<int,int>> iv(n), res;
    for (int i = 0; i < n; i++) cin >> iv[i].first >> iv[i].second;
    sort(iv.begin(), iv.end());
    for (auto &p : iv) {
        if (res.empty() || p.first > res.back().second) res.push_back(p);
        else res.back().second = max(res.back().second, p.second);
    }
    for (size_t i = 0; i < res.size(); i++) {
        if (i) cout << " ";
        cout << res[i].first << " " << res[i].second;
    }
    return 0;
}`
  },
  {
    id: 'pdf-a33-kth-smallest-dynamic',
    title: 'Find Kth Smallest Order (Dynamic k)',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an unsorted array of n integers and an integer k (1-based), print the kth smallest element. Print -1 if k < 1 or k > n.',
    edgeCases: 'k=1; k=n; duplicates; invalid k; negative values.',
    inputFormat: 'First line: n k\nSecond line: n space-separated integers',
    outputFormat: 'Print kth smallest value or -1 if k is invalid.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6 3\n7 10 4 3 20 15',
    explanation: 'Sorted order is 3 4 7 10 15 20; 3rd smallest is 7.',
    hiddenInputs: [
      '5 1\n9 -2 5 0 3',
      '5 5\n9 -2 5 0 3',
      '4 6\n1 2 3 4',
      '4 0\n1 2 3 4',
      '6 3\n2 2 2 1 3 3',
      '1 1\n-42'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0], k = t[1];
      if (k < 1 || k > n) return -1;
      const a = t.slice(2).sort((x, y) => x - y);
      return a[k - 1];
    },
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    if (k < 1 || k > n) { cout << -1; return 0; }
    sort(a.begin(), a.end());
    cout << a[k - 1];
    return 0;
}`
  },
  {
    id: 'pdf-a34-top-k-frequent',
    title: 'Top K Frequent Product Codes',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given n product codes and an integer k, print the k most frequent codes. Break frequency ties by choosing the smaller code value first.',
    edgeCases: 'All frequencies equal; k=1; k equals unique count; duplicates; negative codes.',
    inputFormat: 'First line: n k\nSecond line: n space-separated integers',
    outputFormat: 'Print k space-separated product codes.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6 2\n1 1 1 2 2 3',
    explanation: '1 appears 3 times, 2 appears 2 times.',
    hiddenInputs: [
      '4 2\n5 3 1 2',
      '5 1\n10 10 20 20 5',
      '6 3\n4 4 2 2 9 9',
      '5 1\n-1 -1 2 2 -1',
      '3 3\n7 8 9',
      '7 2\n3 1 2 3 2 1 3'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const k = t[1];
      const map = new Map();
      for (const x of t.slice(2)) map.set(x, (map.get(x) || 0) + 1);
      const arr = [...map.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0]);
      return arr.slice(0, k).map((e) => e[0]).join(' ');
    },
    starterCode: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <unordered_map>
#include <algorithm>
using namespace std;
int main() {
    int n, k; cin >> n >> k;
    unordered_map<long long, int> freq;
    for (int i = 0; i < n; i++) { long long x; cin >> x; freq[x]++; }
    vector<pair<long long, int>> v(freq.begin(), freq.end());
    sort(v.begin(), v.end(), [](auto &a, auto &b) {
        if (a.second != b.second) return a.second > b.second;
        return a.first < b.first;
    });
    for (int i = 0; i < k && i < (int)v.size(); i++) {
        if (i) cout << " ";
        cout << v[i].first;
    }
    return 0;
}`
  },
  {
    id: 'pdf-a35-closest-pair-target',
    title: 'Closest Pair of Values to Target Sum',
    category: 'Two Pointers',
    difficulty: 'Medium',
    statement: 'Given n integers and a target, find two elements whose sum is closest to target. Output them as "small large" (sorted). Break ties by smaller first value. Print -1 if n < 2.',
    edgeCases: 'Exact target; negative values; duplicates; fewer than two values.',
    inputFormat: 'First line: n target\nSecond line: n space-separated integers',
    outputFormat: 'Print "a b" (a <= b) or -1.',
    constraints: '1 <= n <= 100000',
    sampleInput: '5 10\n1 4 6 7 9',
    explanation: '4 + 6 = 10 matches target exactly.',
    hiddenInputs: [
      '1 5\n5',
      '4 10\n1 2 3 4',
      '5 0\n-8 -3 2 5 9',
      '4 6\n3 3 1 5',
      '5 15\n2 4 6 8 10',
      '4 -5\n-10 -2 1 4'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0], target = t[1];
      if (n < 2) return -1;
      const a = t.slice(2).sort((x, y) => x - y);
      let l = 0, r = n - 1, bestDiff = Infinity, ba = a[0], bb = a[1];
      while (l < r) {
        const s = a[l] + a[r];
        const diff = Math.abs(s - target);
        if (diff < bestDiff || (diff === bestDiff && a[l] < ba)) {
          bestDiff = diff; ba = a[l]; bb = a[r];
        }
        if (s < target) l++; else r--;
      }
      return `${ba} ${bb}`;
    },
    starterCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
#include <cstdlib>
using namespace std;
int main() {
    int n; long long target;
    cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    if (n < 2) { cout << -1; return 0; }
    sort(a.begin(), a.end());
    int l = 0, r = n - 1;
    long long ba = a[0], bb = a[1], best = llabs(a[0] + a[1] - target);
    while (l < r) {
        long long s = a[l] + a[r];
        long long d = llabs(s - target);
        if (d < best || (d == best && a[l] < ba)) { best = d; ba = a[l]; bb = a[r]; }
        if (s < target) l++; else r--;
    }
    cout << ba << " " << bb;
    return 0;
}`
  },
  {
    id: 'pdf-a37-trapping-rainwater',
    title: 'Trapping Rainwater',
    category: 'Two Pointers',
    difficulty: 'Hard',
    statement: 'Given n non-negative bar heights representing an elevation map where each bar has width 1, compute how much total rainwater can be trapped after raining.',
    edgeCases: 'Less than three bars; monotonic heights; all same; zeros.',
    inputFormat: 'First line: integer n\nSecond line: n non-negative integers',
    outputFormat: 'Print total trapped water units.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6\n0 1 0 2 1 0',
    explanation: 'Only 1 unit of water is trapped at index 2.',
    hiddenInputs: [
      '2\n5 1',
      '5\n1 2 3 4 5',
      '5\n3 3 3 3 3',
      '4\n0 0 0 0',
      '12\n0 1 0 2 1 0 1 3 2 1 2 1',
      '6\n4 2 0 3 2 5'
    ],
    solve: (inp) => {
      const h = nums(inp).slice(1);
      let l = 0, r = h.length - 1, lm = 0, rm = 0, water = 0;
      while (l < r) {
        if (h[l] < h[r]) {
          if (h[l] >= lm) lm = h[l]; else water += lm - h[l];
          l++;
        } else {
          if (h[r] >= rm) rm = h[r]; else water += rm - h[r];
          r--;
        }
      }
      return water;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> h(n);
    for (int i = 0; i < n; i++) cin >> h[i];
    int l = 0, r = n - 1;
    long long lm = 0, rm = 0, water = 0;
    while (l < r) {
        if (h[l] < h[r]) {
            if (h[l] >= lm) lm = h[l]; else water += lm - h[l];
            l++;
        } else {
            if (h[r] >= rm) rm = h[r]; else water += rm - h[r];
            r--;
        }
    }
    cout << water;
    return 0;
}`
  },
  {
    id: 'pdf-a38-circular-delivery-route',
    title: 'Circular Delivery Route (Gas Station)',
    category: 'Greedy',
    difficulty: 'Medium',
    statement: 'There are n stations in a circle with fuel[i] available and cost[i] required to travel to station (i+1)%n. Print the unique 0-based starting station index to complete the full loop, or -1 if impossible.',
    edgeCases: 'One station; total fuel insufficient; multiple starts (pick earliest greedy start); zero values.',
    inputFormat: 'First line: integer n\nSecond line: n fuel values\nThird line: n cost values',
    outputFormat: 'Print start index or -1.',
    constraints: '1 <= n <= 100000',
    sampleInput: '3\n1 5 3\n3 2 2',
    explanation: 'Starting at station 1 gives enough fuel throughout the loop.',
    hiddenInputs: [
      '1\n5\n5',
      '1\n2\n5',
      '5\n1 2 3 4 5\n3 4 5 1 2',
      '3\n2 3 4\n3 4 3',
      '4\n0 0 0 0\n0 0 0 0',
      '4\n4 1 2 3\n3 4 1 2'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0];
      let total = 0, tank = 0, start = 0;
      for (let i = 0; i < n; i++) {
        const diff = t[1 + i] - t[1 + n + i];
        total += diff; tank += diff;
        if (tank < 0) { tank = 0; start = i + 1; }
      }
      return total >= 0 ? start % n : -1;
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> gas(n), cost(n);
    for (int i = 0; i < n; i++) cin >> gas[i];
    for (int i = 0; i < n; i++) cin >> cost[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> gas(n), cost(n);
    for (int i = 0; i < n; i++) cin >> gas[i];
    for (int i = 0; i < n; i++) cin >> cost[i];
    long long total = 0, tank = 0; int start = 0;
    for (int i = 0; i < n; i++) {
        long long d = gas[i] - cost[i];
        total += d; tank += d;
        if (tank < 0) { tank = 0; start = i + 1; }
    }
    cout << (total >= 0 ? start % n : -1);
    return 0;
}`
  },
  {
    id: 'pdf-a39-jump-reachability',
    title: 'Jump Reachability (Jump Game I)',
    category: 'Greedy',
    difficulty: 'Medium',
    statement: 'Each element a[i] represents the maximum jump length from index i. Determine whether you can reach the last index starting from index 0. Print "Yes" or "No".',
    edgeCases: 'Single element; first value zero; zero trap; large jump; last index reachable.',
    inputFormat: 'First line: integer n\nSecond line: n non-negative integers',
    outputFormat: 'Print "Yes" or "No".',
    constraints: '1 <= n <= 100000',
    sampleInput: '5\n2 3 1 1 4',
    explanation: 'You can reach index 4 via 0 -> 1 -> 4.',
    hiddenInputs: [
      '1\n0',
      '2\n0 1',
      '5\n3 2 1 0 4',
      '4\n10 0 0 0',
      '5\n1 1 1 1 0',
      '6\n2 0 1 0 2 1'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      let far = 0;
      for (let i = 0; i < a.length; i++) {
        if (i > far) return 'No';
        far = Math.max(far, i + a[i]);
      }
      return 'Yes';
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    long long far = 0;
    for (int i = 0; i < n; i++) {
        long long x; cin >> x;
        if (i > far) { cout << "No"; return 0; }
        far = max(far, i + x);
    }
    cout << "Yes";
    return 0;
}`
  },
  {
    id: 'pdf-a41-rotate-matrix-90',
    title: 'Rotate Square Matrix 90 Degrees Clockwise',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an n x n integer matrix, rotate it 90 degrees clockwise and print the resulting matrix flattened row by row (or n lines of n integers — output normalized per token/line).',
    edgeCases: 'n=1; n=2; repeated values; negative values.',
    inputFormat: 'First line: integer n\nNext n lines: n space-separated integers per row',
    outputFormat: 'Print the rotated matrix row by row (n lines of n integers).',
    constraints: '1 <= n <= 100',
    sampleInput: '2\n1 2\n3 4',
    explanation: '90-degree clockwise rotation yields [[3,1],[4,2]].',
    hiddenInputs: [
      '1\n7',
      '3\n1 2 3\n4 5 6\n7 8 9',
      '2\n-1 -2\n-3 -4',
      '3\n5 5 5\n5 5 5\n5 5 5',
      '4\n1 2 3 4\n5 6 7 8\n9 10 11 12\n13 14 15 16',
      '2\n0 1\n0 0'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0];
      const rows = [];
      for (let r = 0; r < n; r++) {
        const line = [];
        for (let c = 0; c < n; c++) {
          line.push(t[1 + (n - 1 - c) * n + r]);
        }
        rows.push(line.join(' '));
      }
      return rows.join('\n');
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<vector<int>> m(n, vector<int>(n));
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) cin >> m[i][j];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; cin >> n;
    vector<vector<int>> m(n, vector<int>(n));
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) cin >> m[i][j];
    for (int r = 0; r < n; r++) {
        for (int c = 0; c < n; c++) {
            if (c) cout << " ";
            cout << m[n - 1 - c][r];
        }
        if (r + 1 < n) cout << "\\n";
    }
    return 0;
}`
  },
  {
    id: 'pdf-a42-matrix-max-row-sum',
    title: 'Matrix Row With Maximum Sum',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'A sales grid stores sales across n rows (branches) and m columns (days). Find the 0-based row index with the largest sum and its total sum. First row wins ties.',
    edgeCases: 'One row; negative values; tied sums; all zeros.',
    inputFormat: 'First line: n m\nNext n lines: m space-separated integers',
    outputFormat: 'Print "<row_index> <max_sum>"',
    constraints: '1 <= n, m <= 100',
    sampleInput: '3 3\n1 2 3\n4 5 6\n1 1 1',
    explanation: 'Row 1 has sum 15, the largest.',
    hiddenInputs: [
      '1 4\n2 4 6 8',
      '3 2\n-5 -1\n-2 -1\n-10 0',
      '3 3\n5 5 5\n5 5 5\n5 5 5',
      '3 3\n0 0 0\n0 0 0\n0 0 0',
      '2 3\n1 2 3\n10 20 30',
      '3 2\n4 4\n1 7\n8 0'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0], m = t[1];
      let bestSum = -Infinity, bestIdx = 0;
      for (let r = 0; r < n; r++) {
        let s = 0;
        for (let c = 0; c < m; c++) s += t[2 + r * m + c];
        if (s > bestSum) { bestSum = s; bestIdx = r; }
      }
      return `${bestIdx} ${bestSum}`;
    },
    starterCode: `#include <iostream>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;
int main() {
    int n, m; cin >> n >> m;
    long long bestSum = 0; int bestIdx = 0;
    for (int r = 0; r < n; r++) {
        long long s = 0, x;
        for (int c = 0; c < m; c++) { cin >> x; s += x; }
        if (r == 0 || s > bestSum) { bestSum = s; bestIdx = r; }
    }
    cout << bestIdx << " " << bestSum;
    return 0;
}`
  },
  {
    id: 'pdf-a43-matrix-diagonal-diff',
    title: 'Matrix Diagonal Difference',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'Given an n x n matrix, calculate the absolute difference between the sums of its primary diagonal (i == j) and secondary diagonal (i + j == n - 1).',
    edgeCases: 'n=1; n=2; negative values; zero matrix.',
    inputFormat: 'First line: integer n\nNext n lines: n space-separated integers',
    outputFormat: 'Print the absolute diagonal difference.',
    constraints: '1 <= n <= 100',
    sampleInput: '2\n1 2\n3 4',
    explanation: 'Primary = 1+4 = 5, secondary = 2+3 = 5; |5 - 5| = 0.',
    hiddenInputs: [
      '1\n-9',
      '3\n11 2 4\n4 5 6\n10 8 -12',
      '3\n0 0 0\n0 0 0\n0 0 0',
      '2\n-5 10\n3 2',
      '3\n1 2 3\n4 5 6\n7 8 9',
      '4\n1 0 0 2\n0 1 2 0\n0 2 1 0\n2 0 0 1'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const n = t[0];
      let d1 = 0, d2 = 0;
      for (let i = 0; i < n; i++) {
        d1 += t[1 + i * n + i];
        d2 += t[1 + i * n + (n - 1 - i)];
      }
      return Math.abs(d1 - d2);
    },
    starterCode: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    int n; cin >> n;
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <cstdlib>
using namespace std;
int main() {
    int n; cin >> n;
    long long d1 = 0, d2 = 0, x;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cin >> x;
            if (i == j) d1 += x;
            if (i + j == n - 1) d2 += x;
        }
    }
    cout << llabs(d1 - d2);
    return 0;
}`
  },
  {
    id: 'pdf-a44-search-rotated-sorted',
    title: 'Search in Rotated Sorted Array',
    category: 'Arrays',
    difficulty: 'Medium',
    statement: 'A sorted array of n distinct integers was rotated at an unknown pivot. Find the 0-based index of target using binary search, or print -1 if not found.',
    edgeCases: 'No rotation; pivot at ends; one element; target absent.',
    inputFormat: 'First line: n target\nSecond line: n space-separated distinct integers',
    outputFormat: 'Print index or -1.',
    constraints: '1 <= n <= 100000',
    sampleInput: '7 0\n4 5 6 7 0 1 2',
    explanation: 'Target 0 is at index 4.',
    hiddenInputs: [
      '7 3\n4 5 6 7 0 1 2',
      '5 4\n1 2 3 4 5',
      '1 5\n5',
      '1 2\n5',
      '5 2\n2 3 4 5 1',
      '5 5\n2 3 4 5 1'
    ],
    solve: (inp) => {
      const t = nums(inp);
      const target = t[1];
      return t.slice(2).indexOf(target);
    },
    starterCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; long long target; cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    // Write your code here
    return 0;
}`,
    solutionCode: `#include <iostream>
#include <vector>
using namespace std;
int main() {
    int n; long long target; cin >> n >> target;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    int l = 0, r = n - 1;
    while (l <= r) {
        int m = (l + r) / 2;
        if (a[m] == target) { cout << m; return 0; }
        if (a[l] <= a[m]) {
            if (target >= a[l] && target < a[m]) r = m - 1;
            else l = m + 1;
        } else {
            if (target > a[m] && target <= a[r]) l = m + 1;
            else r = m - 1;
        }
    }
    cout << -1;
    return 0;
}`
  },
  {
    id: 'pdf-a46-max-product-subarray',
    title: 'Maximum Product Subarray',
    category: 'Dynamic Programming',
    difficulty: 'Hard',
    statement: 'Given an integer array of size n, find the contiguous non-empty subarray that has the largest product and print that product.',
    edgeCases: 'Negative pairs; one zero; all negative; one element.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the maximum product.',
    constraints: '1 <= n <= 100000 (answer fits in 64-bit integer)',
    sampleInput: '4\n2 3 -2 4',
    explanation: 'Subarray [2, 3] has the maximum product 6.',
    hiddenInputs: [
      '3\n-2 0 -1',
      '1\n-5',
      '4\n-2 3 -4 2',
      '5\n-1 -2 -3 0 -4',
      '5\n2 3 -2 4 -1',
      '4\n0 2 0 3'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      let mx = a[0], mn = a[0], best = a[0];
      for (let i = 1; i < a.length; i++) {
        if (a[i] < 0) [mx, mn] = [mn, mx];
        mx = Math.max(a[i], mx * a[i]);
        mn = Math.min(a[i], mn * a[i]);
        best = Math.max(best, mx);
      }
      return best;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    long long x; cin >> x;
    long long mx = x, mn = x, best = x;
    for (int i = 1; i < n; i++) {
        cin >> x;
        if (x < 0) swap(mx, mn);
        mx = max(x, mx * x);
        mn = min(x, mn * x);
        best = max(best, mx);
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'pdf-a47-first-missing-positive',
    title: 'Find the First Missing Positive Integer',
    category: 'Arrays',
    difficulty: 'Hard',
    statement: 'Given an unsorted integer array of size n, find the smallest positive integer (1, 2, 3, ...) that is missing from the array.',
    edgeCases: 'All negative; contains 1; consecutive positives; duplicates; large values.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print the smallest missing positive integer.',
    constraints: '1 <= n <= 100000',
    sampleInput: '6\n3 4 -1 1 2 5',
    explanation: '1..5 are all present, so the smallest missing positive is 6.',
    hiddenInputs: [
      '3\n-5 -2 0',
      '3\n1 2 0',
      '4\n3 4 -1 1',
      '5\n7 8 9 11 12',
      '4\n1 1 1 1',
      '1\n1'
    ],
    solve: (inp) => {
      const s = new Set(nums(inp).slice(1));
      let k = 1;
      while (s.has(k)) k++;
      return k;
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            swap(a[i], a[a[i] - 1]);
        }
    }
    for (int i = 0; i < n; i++) if (a[i] != i + 1) { cout << (i + 1); return 0; }
    cout << (n + 1);
    return 0;
}`
  },
  {
    id: 'pdf-a48-candy-distribution',
    title: 'Candy Distribution (Minimum Total Candies)',
    category: 'Greedy',
    difficulty: 'Hard',
    statement: 'There are n children standing in a line with ratings. Each child must get at least 1 candy, and children with a higher rating than an immediate neighbor must get more candies than that neighbor. Print the minimum total candies required.',
    edgeCases: 'One child; equal ratings; strictly increasing/decreasing; plateau.',
    inputFormat: 'First line: integer n\nSecond line: n integer ratings',
    outputFormat: 'Print minimum total candies.',
    constraints: '1 <= n <= 100000',
    sampleInput: '3\n1 0 2',
    explanation: 'Allocations [2, 1, 2] total 5 candies.',
    hiddenInputs: [
      '1\n5',
      '4\n3 3 3 3',
      '5\n1 2 3 4 5',
      '5\n5 4 3 2 1',
      '3\n1 2 2',
      '6\n1 3 2 2 1 0'
    ],
    solve: (inp) => {
      const r = nums(inp).slice(1);
      const n = r.length;
      const c = new Array(n).fill(1);
      for (let i = 1; i < n; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
      for (let i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);
      return c.reduce((s, x) => s + x, 0);
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main() {
    int n; cin >> n;
    vector<int> r(n), c(n, 1);
    for (int i = 0; i < n; i++) cin >> r[i];
    for (int i = 1; i < n; i++) if (r[i] > r[i - 1]) c[i] = c[i - 1] + 1;
    for (int i = n - 2; i >= 0; i--) if (r[i] > r[i + 1]) c[i] = max(c[i], c[i + 1] + 1);
    long long sum = 0; for (int x : c) sum += x;
    cout << sum;
    return 0;
}`
  },
  {
    id: 'pdf-a49-next-greater-element',
    title: 'Daily Next Greater Value to the Right',
    category: 'Stacks',
    difficulty: 'Medium',
    statement: 'For each element in an array of n integers, find the first element strictly greater than it to its right. Print -1 if no such element exists.',
    edgeCases: 'Strictly decreasing; all equal; one item; duplicates.',
    inputFormat: 'First line: integer n\nSecond line: n space-separated integers',
    outputFormat: 'Print n space-separated integers.',
    constraints: '1 <= n <= 100000',
    sampleInput: '5\n2 1 2 3 1',
    explanation: 'Next greater values are 3, 2, 3, -1, -1.',
    hiddenInputs: [
      '4\n5 4 3 2',
      '4\n7 7 7 7',
      '1\n10',
      '4\n1 2 3 4',
      '5\n4 5 2 25 7',
      '5\n6 8 0 1 3'
    ],
    solve: (inp) => {
      const a = nums(inp).slice(1);
      const n = a.length;
      const ans = new Array(n).fill(-1);
      const st = [];
      for (let i = 0; i < n; i++) {
        while (st.length && a[i] > a[st[st.length - 1]]) ans[st.pop()] = a[i];
        st.push(i);
      }
      return ans.join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> a(n), ans(n, -1);
    for (int i = 0; i < n; i++) cin >> a[i];
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[i] > a[st.top()]) {
            ans[st.top()] = a[i];
            st.pop();
        }
        st.push(i);
    }
    for (int i = 0; i < n; i++) cout << ans[i] << (i + 1 < n ? " " : "");
    return 0;
}`
  },
  {
    id: 'pdf-a50-stock-span',
    title: 'Stock Span Calculator',
    category: 'Stacks',
    difficulty: 'Medium',
    statement: 'For each day i, calculate the stock span: the count of consecutive days up to and including day i where the price was less than or equal to price[i].',
    edgeCases: 'Increasing; decreasing; equal prices; one day.',
    inputFormat: 'First line: integer n\nSecond line: n daily stock prices',
    outputFormat: 'Print n space-separated spans.',
    constraints: '1 <= n <= 100000',
    sampleInput: '7\n100 80 60 70 60 75 85',
    explanation: 'Spans are 1, 1, 1, 2, 1, 4, 6.',
    hiddenInputs: [
      '1\n50',
      '5\n10 20 30 40 50',
      '5\n50 40 30 20 10',
      '4\n20 20 20 20',
      '6\n10 4 5 90 120 80',
      '5\n31 41 48 59 79'
    ],
    solve: (inp) => {
      const p = nums(inp).slice(1);
      const st = [], ans = [];
      for (let i = 0; i < p.length; i++) {
        while (st.length && p[st[st.length - 1]] <= p[i]) st.pop();
        ans.push(st.length ? i - st[st.length - 1] : i + 1);
        st.push(i);
      }
      return ans.join(' ');
    },
    starterCode: arrStarter,
    solutionCode: `#include <iostream>
#include <vector>
#include <stack>
using namespace std;
int main() {
    int n; cin >> n;
    vector<long long> p(n);
    for (int i = 0; i < n; i++) cin >> p[i];
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && p[st.top()] <= p[i]) st.pop();
        int span = st.empty() ? (i + 1) : (i - st.top());
        if (i) cout << " ";
        cout << span;
        st.push(i);
    }
    return 0;
}`
  }
];

module.exports = PART_A_SPECS.map(makePdfProblem);
