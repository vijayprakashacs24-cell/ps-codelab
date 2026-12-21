// Diverse Array & String Easy-to-Medium Problem Bank Generator
// Every problem has a real JS solver computing exact outputs for 1 sample + 6 hidden test cases
// plus a matching beginner-friendly C++17 solution.

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(20260500);
const randInt = (lo, hi) => lo + Math.floor(rng() * (hi - lo + 1));

function makeArrInputs(count, lenRange, valRange) {
  const inputs = [];
  for (let i = 0; i < count; i++) {
    const n = randInt(lenRange[0], lenRange[1]);
    const arr = Array.from({ length: n }, () => randInt(valRange[0], valRange[1]));
    inputs.push(`${n}\n${arr.join(' ')}`);
  }
  return inputs;
}

const WORD_POOL = [
  'algorithm', 'array', 'binary', 'bracket', 'buffer', 'cipher', 'coding', 'compile',
  'counter', 'cursor', 'decode', 'dynamic', 'element', 'encode', 'filter', 'greedy',
  'hashing', 'header', 'helper', 'index', 'inline', 'integer', 'kernel', 'leader',
  'letter', 'linked', 'matrix', 'median', 'memory', 'mirror', 'module', 'nested',
  'number', 'object', 'offset', 'output', 'packet', 'parser', 'pattern', 'pointer',
  'prefix', 'prime', 'python', 'queue', 'random', 'record', 'return', 'reverse',
  'rotate', 'sample', 'scalar', 'search', 'second', 'segment', 'select', 'series',
  'shadow', 'signal', 'simple', 'slider', 'sorted', 'source', 'sparse', 'sprint',
  'stable', 'stack', 'static', 'stream', 'string', 'struct', 'subarr', 'suffix',
  'switch', 'symbol', 'syntax', 'system', 'target', 'tensor', 'toggle', 'tokens',
  'unique', 'update', 'vector', 'verify', 'vertex', 'vowels', 'window', 'zigzag'
];

function makeWordInputs(count, minWords = 3, maxWords = 6) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const wc = randInt(minWords, maxWords);
    const words = [];
    for (let j = 0; j < wc; j++) {
      words.push(WORD_POOL[randInt(0, WORD_POOL.length - 1)]);
    }
    out.push(words.join(' '));
  }
  return out;
}

function makeSingleStrInputs(count, minLen = 6, maxLen = 14, alphabet = 'abcdefghijklmnopqrstuvwxyz') {
  const out = [];
  for (let i = 0; i < count; i++) {
    const len = randInt(minLen, maxLen);
    let s = '';
    for (let j = 0; j < len; j++) {
      s += alphabet[randInt(0, alphabet.length - 1)];
    }
    out.push(s);
  }
  return out;
}

function build(id, title, category, difficulty, statement, inputFormat, outputFormat, constraints, inputs, solve, explanation, starterCode, solutionCode) {
  const sampleInput = inputs[0];
  const hiddenInputs = inputs.slice(1, 7);
  return {
    id,
    title,
    category,
    difficulty,
    statement,
    inputFormat,
    outputFormat,
    constraints,
    sample: {
      input: sampleInput,
      output: String(solve(sampleInput)),
      explanation
    },
    hiddenTests: hiddenInputs.map((inp) => ({ input: inp, output: String(solve(inp)) })),
    starterCode,
    solutionCode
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

const parseNums = (inp) => inp.trim().split(/\s+/).map(Number).slice(1);

function generateBank(targetCount) {
  const list = [];
  const push = (q) => {
    if (list.length < targetCount) list.push(q);
  };

  // Family 1: Count elements divisible by d (20 problems)
  for (const d of [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 20, 25, 30, 3, 5, 7, 9]) {
    if (list.length >= targetCount) break;
    const idx = list.length + 1;
    const isSum = idx > 10 && d <= 20;
    if (!isSum) {
      push(build(
        `bank-div-count-${idx}`,
        `Count Elements Divisible by ${d} (Set ${idx})`,
        'Arrays',
        'Easy',
        `Given an integer array of size n, count how many elements are evenly divisible by ${d}.`,
        'First line: n\nSecond line: n space-separated integers',
        'Print the count.',
        '1 <= n <= 1000',
        makeArrInputs(7, [5, 10], [-30, 60]),
        (inp) => parseNums(inp).filter((x) => x % d === 0).length,
        `Count every integer whose remainder when divided by ${d} is 0.`,
        arrStarter,
        `#include <iostream>\nusing namespace std;\nint main() {\n    int n, c = 0; cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; if (x % ${d} == 0) c++; }\n    cout << c;\n    return 0;\n}`
      ));
    } else {
      push(build(
        `bank-div-sum-${idx}`,
        `Sum of Elements Divisible by ${d}`,
        'Arrays',
        'Easy',
        `Given an array of n integers, compute the sum of all elements that are divisible by ${d}.`,
        'First line: n\nSecond line: n space-separated integers',
        'Print the sum.',
        '1 <= n <= 1000',
        makeArrInputs(7, [5, 10], [-20, 60]),
        (inp) => parseNums(inp).filter((x) => x % d === 0).reduce((a, b) => a + b, 0),
        `Sum every integer x where x % ${d} == 0.`,
        arrStarter,
        `#include <iostream>\nusing namespace std;\nint main() {\n    int n; long long s = 0; cin >> n;\n    for (int i = 0; i < n; i++) { long long x; cin >> x; if (x % ${d} == 0) s += x; }\n    cout << s;\n    return 0;\n}`
      ));
    }
  }

  // Family 2: Sliding Window Max Sum of size k (20 problems, k = 2..21)
  for (let k = 2; k <= 11; k++) {
    push(build(
      `bank-win-maxsum-k${k}`,
      `Maximum Sum Subarray of Size ${k}`,
      'Sliding Window',
      'Easy',
      `Given an array of n integers (n >= ${k}), find the maximum sum of any contiguous subarray of length exactly ${k}.`,
      `First line: n (n >= ${k})\nSecond line: n space-separated integers`,
      'Print the maximum window sum.',
      `${k} <= n <= 1000`,
      makeArrInputs(7, [k + 2, k + 7], [-15, 30]),
      (inp) => {
        const a = parseNums(inp);
        let sum = 0;
        for (let i = 0; i < k; i++) sum += a[i];
        let best = sum;
        for (let i = k; i < a.length; i++) {
          sum += a[i] - a[i - k];
          if (sum > best) best = sum;
        }
        return best;
      },
      `Slide a window of fixed length ${k} across the array and track the largest sum.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long sum = 0;\n    for (int i = 0; i < ${k}; i++) sum += a[i];\n    long long best = sum;\n    for (int i = ${k}; i < n; i++) { sum += a[i] - a[i - ${k}]; best = max(best, sum); }\n    cout << best;\n    return 0;\n}`
    ));
  }

  // Family 3: Sliding Window Min Sum of size k (10 problems)
  for (let k = 2; k <= 11; k++) {
    push(build(
      `bank-win-minsum-k${k}`,
      `Minimum Sum Subarray of Size ${k}`,
      'Sliding Window',
      'Easy',
      `Given an array of n integers (n >= ${k}), find the minimum sum of any contiguous subarray of length exactly ${k}.`,
      `First line: n (n >= ${k})\nSecond line: n space-separated integers`,
      'Print the minimum window sum.',
      `${k} <= n <= 1000`,
      makeArrInputs(7, [k + 2, k + 7], [-15, 30]),
      (inp) => {
        const a = parseNums(inp);
        let sum = 0;
        for (let i = 0; i < k; i++) sum += a[i];
        let best = sum;
        for (let i = k; i < a.length; i++) {
          sum += a[i] - a[i - k];
          if (sum < best) best = sum;
        }
        return best;
      },
      `Slide a window of fixed length ${k} across the array and track the smallest sum.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    long long sum = 0;\n    for (int i = 0; i < ${k}; i++) sum += a[i];\n    long long best = sum;\n    for (int i = ${k}; i < n; i++) { sum += a[i] - a[i - ${k}]; best = min(best, sum); }\n    cout << best;\n    return 0;\n}`
    ));
  }

  // Family 4: Sliding Window Maximum Element of size k (10 problems)
  for (let k = 2; k <= 11; k++) {
    push(build(
      `bank-win-maxel-k${k}`,
      `Sliding Window Maximum (Window Size ${k})`,
      'Sliding Window',
      'Medium',
      `Given an array of n integers (n >= ${k}), print the maximum element in every contiguous subarray of size ${k}, separated by spaces.`,
      `First line: n (n >= ${k})\nSecond line: n space-separated integers`,
      'Print n - k + 1 space-separated integers.',
      `${k} <= n <= 1000`,
      makeArrInputs(7, [k + 2, k + 6], [-20, 40]),
      (inp) => {
        const a = parseNums(inp);
        const res = [];
        for (let i = 0; i + k <= a.length; i++) {
          let m = a[i];
          for (let j = i + 1; j < i + k; j++) if (a[j] > m) m = a[j];
          res.push(m);
        }
        return res.join(' ');
      },
      `For each window of length ${k}, output its largest integer.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    for (int i = 0; i + ${k} <= n; i++) {\n        int m = a[i];\n        for (int j = i + 1; j < i + ${k}; j++) m = max(m, a[j]);\n        cout << m << (i + ${k} < n ? " " : "");\n    }\n    return 0;\n}`
    ));
  }

  // Family 5: Count Pairs with Sum Divisible by m (15 problems)
  for (let m = 2; m <= 16; m++) {
    push(build(
      `bank-pair-div-${m}`,
      `Count Pairs Whose Sum Is Divisible by ${m}`,
      'Arrays',
      'Medium',
      `Given an array of n integers, count how many pairs (i, j) with i < j satisfy (a[i] + a[j]) % ${m} == 0.`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the total pair count.',
      '2 <= n <= 1000',
      makeArrInputs(7, [5, 11], [0, 40]),
      (inp) => {
        const a = parseNums(inp);
        let c = 0;
        for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if ((a[i] + a[j]) % m === 0) c++;
        return c;
      },
      `Check every pair (i < j) and count those whose sum is a multiple of ${m}.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int c = 0;\n    for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if ((a[i] + a[j]) % ${m} == 0) c++;\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 6: Count Pairs with Absolute Difference == d (15 problems)
  for (let d = 1; d <= 15; d++) {
    push(build(
      `bank-pair-diff-${d}`,
      `Count Pairs With Absolute Difference ${d}`,
      'Arrays',
      'Easy',
      `Given an array of n integers, count the number of pairs (i, j) with i < j such that |a[i] - a[j]| == ${d}.`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the count.',
      '2 <= n <= 1000',
      makeArrInputs(7, [6, 12], [0, 25]),
      (inp) => {
        const a = parseNums(inp);
        let c = 0;
        for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (Math.abs(a[i] - a[j]) === d) c++;
        return c;
      },
      `Count every pair (i < j) whose absolute difference equals ${d}.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <cstdlib>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int c = 0;\n    for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (abs(a[i] - a[j]) == ${d}) c++;\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 7: Count Pairs With Product > t or Sum > t (20 problems)
  for (let t = 5; t <= 24; t++) {
    const isSum = t % 2 === 0;
    const thresh = isSum ? t : t * 2;
    push(build(
      `bank-pair-gt-${t}`,
      isSum ? `Count Pairs With Sum Greater Than ${thresh}` : `Count Pairs With Product Greater Than ${thresh}`,
      'Arrays',
      'Easy',
      isSum
        ? `Given an array of n integers, count how many pairs (i, j) with i < j satisfy a[i] + a[j] > ${thresh}.`
        : `Given an array of n integers, count how many pairs (i, j) with i < j satisfy a[i] * a[j] > ${thresh}.`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the count.',
      '2 <= n <= 500',
      makeArrInputs(7, [5, 10], [-5, 20]),
      (inp) => {
        const a = parseNums(inp);
        let c = 0;
        for (let i = 0; i < a.length; i++) {
          for (let j = i + 1; j < a.length; j++) {
            if (isSum ? a[i] + a[j] > thresh : a[i] * a[j] > thresh) c++;
          }
        }
        return c;
      },
      isSum ? `Check each pair (i < j) with sum > ${thresh}.` : `Check each pair (i < j) with product > ${thresh}.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int c = 0;\n    for (int i = 0; i < n; i++) for (int j = i + 1; j < n; j++) if (${isSum ? 'a[i] + a[j]' : 'a[i] * a[j]'} > ${thresh}) c++;\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 8: Caesar Shift Forward by k (25 problems, k = 1..25)
  for (let k = 1; k <= 25; k++) {
    push(build(
      `bank-caesar-fwd-${k}`,
      `Caesar Cipher Shift Right by ${k}`,
      'Strings',
      'Easy',
      `Shift every English letter in the input string forward by ${k} positions in the alphabet (wrap z -> a and Z -> A). Leave all non-letter characters unchanged.`,
      'A single line of text.',
      'Print the shifted string.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 2, 4),
      (inp) =>
        inp.replace(/[a-zA-Z]/g, (ch) => {
          const base = ch >= 'a' ? 97 : 65;
          return String.fromCharCode(base + ((ch.charCodeAt(0) - base + k) % 26));
        }),
      `Each letter wraps forward by ${k} positions modulo 26.`,
      strStarter,
      `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (char &c : s) {\n        if (c >= 'a' && c <= 'z') c = 'a' + (c - 'a' + ${k}) % 26;\n        else if (c >= 'A' && c <= 'Z') c = 'A' + (c - 'A' + ${k}) % 26;\n    }\n    cout << s;\n    return 0;\n}`
    ));
  }

  // Family 9: Caesar Shift Backward by k (25 problems, k = 1..25)
  for (let k = 1; k <= 25; k++) {
    push(build(
      `bank-caesar-bwd-${k}`,
      `Caesar Cipher Decode (Shift Left by ${k})`,
      'Strings',
      'Easy',
      `Decode a Caesar-encrypted string by shifting every English letter backward by ${k} positions in the alphabet (wrap a -> z and A -> Z). Leave spaces and symbols unchanged.`,
      'A single line of text.',
      'Print the decoded string.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 2, 4),
      (inp) =>
        inp.replace(/[a-zA-Z]/g, (ch) => {
          const base = ch >= 'a' ? 97 : 65;
          return String.fromCharCode(base + ((ch.charCodeAt(0) - base - k + 26) % 26));
        }),
      `Each letter shifts backward by ${k} positions modulo 26.`,
      strStarter,
      `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (char &c : s) {\n        if (c >= 'a' && c <= 'z') c = 'a' + (c - 'a' - ${k} + 26) % 26;\n        else if (c >= 'A' && c <= 'Z') c = 'A' + (c - 'A' - ${k} + 26) % 26;\n    }\n    cout << s;\n    return 0;\n}`
    ));
  }

  // Family 10: Rotate String Left by k (20 problems)
  for (let k = 1; k <= 10; k++) {
    push(build(
      `bank-str-rotl-${k}`,
      `Rotate String Left by ${k} Characters`,
      'Strings',
      'Easy',
      `Given a string s, rotate its characters to the left by ${k} positions (modulo s.length()).`,
      'A single word string s.',
      'Print the left-rotated string.',
      '1 <= s.length() <= 500',
      makeSingleStrInputs(7, 5, 13),
      (inp) => {
        const s = inp.trim();
        const r = k % s.length;
        return s.slice(r) + s.slice(0, r);
      },
      `Move the first (${k} % len) characters to the end.`,
      strStarter,
      `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    int r = ${k} % s.size();\n    cout << s.substr(r) + s.substr(0, r);\n    return 0;\n}`
    ));
    push(build(
      `bank-str-rotr-${k}`,
      `Rotate String Right by ${k} Characters`,
      'Strings',
      'Easy',
      `Given a string s, rotate its characters to the right by ${k} positions (modulo s.length()).`,
      'A single word string s.',
      'Print the right-rotated string.',
      '1 <= s.length() <= 500',
      makeSingleStrInputs(7, 5, 13),
      (inp) => {
        const s = inp.trim();
        const r = k % s.length;
        return s.slice(s.length - r) + s.slice(0, s.length - r);
      },
      `Move the last (${k} % len) characters to the front.`,
      strStarter,
      `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    int r = ${k} % s.size();\n    cout << s.substr(s.size() - r) + s.substr(0, s.size() - r);\n    return 0;\n}`
    ));
  }

  // Family 11: Count Words of Length >= L, == L, <= L (18 problems)
  for (let L = 3; L <= 8; L++) {
    push(build(
      `bank-word-ge-${L}`,
      `Count Words With Length >= ${L}`,
      'Strings',
      'Easy',
      `Given a sentence of space-separated words, count how many words have length greater than or equal to ${L}.`,
      'A single line of space-separated words.',
      'Print the count.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 4, 8),
      (inp) => inp.trim().split(/\s+/).filter((w) => w.length >= L).length,
      `Count every word whose character length is >= ${L}.`,
      strStarter,
      `#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); int c = 0;\n    while (ss >> w) if ((int)w.size() >= ${L}) c++;\n    cout << c;\n    return 0;\n}`
    ));
    push(build(
      `bank-word-eq-${L}`,
      `Count Words With Exact Length ${L}`,
      'Strings',
      'Easy',
      `Given a sentence of space-separated words, count how many words have length exactly ${L}.`,
      'A single line of space-separated words.',
      'Print the count.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 4, 8),
      (inp) => inp.trim().split(/\s+/).filter((w) => w.length === L).length,
      `Count every word whose length equals ${L}.`,
      strStarter,
      `#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); int c = 0;\n    while (ss >> w) if ((int)w.size() == ${L}) c++;\n    cout << c;\n    return 0;\n}`
    ));
    push(build(
      `bank-word-revlen-${L}`,
      `Reverse Words Longer Than ${L - 1} Characters`,
      'Strings',
      'Easy',
      `Given a sentence of space-separated words, reverse every word whose length is at least ${L} and keep shorter words unchanged.`,
      'A single line of space-separated words.',
      'Print the transformed sentence.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 4, 7),
      (inp) => inp.trim().split(/\s+/).map((w) => (w.length >= L ? w.split('').reverse().join('') : w)).join(' '),
      `Words with length >= ${L} are reversed in place.`,
      strStarter,
      `#include <iostream>\n#include <string>\n#include <sstream>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); bool first = true;\n    while (ss >> w) {\n        if ((int)w.size() >= ${L}) reverse(w.begin(), w.end());\n        if (!first) cout << " ";\n        cout << w; first = false;\n    }\n    return 0;\n}`
    ));
  }

  // Family 12: Count Words Starting or Ending With Specific Letter (26 problems)
  for (let i = 0; i < 26; i++) {
    const ch = String.fromCharCode(97 + i);
    const isStart = i % 2 === 0;
    push(build(
      `bank-word-ch-${ch}`,
      isStart ? `Count Words Starting With '${ch}'` : `Count Words Ending With '${ch}'`,
      'Strings',
      'Easy',
      isStart
        ? `Given a sentence, count how many words start with the letter '${ch}' (case-insensitive).`
        : `Given a sentence, count how many words end with the letter '${ch}' (case-insensitive).`,
      'A single line of space-separated words.',
      'Print the count.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 5, 9),
      (inp) =>
        inp.trim().split(/\s+/).filter((w) => (isStart ? w[0].toLowerCase() === ch : w[w.length - 1].toLowerCase() === ch)).length,
      `Check the ${isStart ? 'first' : 'last'} character of each word ignoring case.`,
      strStarter,
      `#include <iostream>\n#include <string>\n#include <sstream>\n#include <cctype>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); int c = 0;\n    while (ss >> w) if (tolower(${isStart ? 'w[0]' : 'w.back()'}) == '${ch}') c++;\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 13: Count Distinct Characters in Every Window of Size k (10 problems)
  for (let k = 2; k <= 11; k++) {
    push(build(
      `bank-str-uniqwin-${k}`,
      `Distinct Characters in Every Window of Size ${k}`,
      'Sliding Window',
      'Medium',
      `Given a string s (length >= ${k}), print the number of distinct characters inside every contiguous substring of length ${k}, separated by spaces.`,
      `A single string s (no spaces, length >= ${k}).`,
      'Print the distinct counts separated by spaces.',
      `${k} <= s.length() <= 500`,
      makeSingleStrInputs(7, k + 2, k + 7, 'abcdefgh'),
      (inp) => {
        const s = inp.trim();
        const res = [];
        for (let i = 0; i + k <= s.length; i++) res.push(new Set(s.slice(i, i + k)).size);
        return res.join(' ');
      },
      `Compute the unique character count for each window of length ${k}.`,
      strStarter,
      `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    for (int i = 0; i + ${k} <= (int)s.size(); i++) {\n        bool seen[256] = {false}; int u = 0;\n        for (int j = i; j < i + ${k}; j++) if (!seen[(unsigned char)s[j]]) { seen[(unsigned char)s[j]] = true; u++; }\n        cout << u << (i + ${k} < (int)s.size() ? " " : "");\n    }\n    return 0;\n}`
    ));
  }

  // Family 14: Count Subarrays With Sum > threshold or < threshold (20 problems)
  for (let t = 1; t <= 20; t++) {
    const gt = t % 2 === 1;
    const thr = t * 3;
    push(build(
      `bank-subarr-cnt-${t}`,
      gt ? `Count Contiguous Subarrays With Sum > ${thr}` : `Count Contiguous Subarrays With Sum <= ${thr}`,
      'Arrays',
      'Medium',
      `Given an array of n integers, count how many contiguous subarrays have a sum ${gt ? 'strictly greater than' : 'less than or equal to'} ${thr}.`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the total count.',
      '1 <= n <= 200',
      makeArrInputs(7, [4, 8], [-5, 18]),
      (inp) => {
        const a = parseNums(inp);
        let c = 0;
        for (let i = 0; i < a.length; i++) {
          let s = 0;
          for (let j = i; j < a.length; j++) {
            s += a[j];
            if (gt ? s > thr : s <= thr) c++;
          }
        }
        return c;
      },
      `Enumerate all contiguous subarrays and count those with sum ${gt ? '>' : '<='} ${thr}.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int c = 0;\n    for (int i = 0; i < n; i++) {\n        int s = 0;\n        for (int j = i; j < n; j++) { s += a[j]; if (s ${gt ? '>' : '<='} ${thr}) c++; }\n    }\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 15: Count Distinct Elements in Array + Order Statistics (k-th smallest / k-th largest) (20 problems)
  for (let k = 2; k <= 11; k++) {
    push(build(
      `bank-kth-small-${k}`,
      `Find ${k}-th Smallest Element in Array`,
      'Arrays',
      'Easy',
      `Given an array of n integers (n >= ${k}), find the ${k}-th smallest element (1-based, counting duplicates).`,
      `First line: n (n >= ${k})\nSecond line: n space-separated integers`,
      `Print the ${k}-th smallest element.`,
      `${k} <= n <= 1000`,
      makeArrInputs(7, [k + 2, k + 8], [-50, 100]),
      (inp) => parseNums(inp).sort((x, y) => x - y)[k - 1],
      `Sort in ascending order and print index ${k - 1}.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    sort(a.begin(), a.end());\n    cout << a[${k - 1}];\n    return 0;\n}`
    ));
    push(build(
      `bank-kth-large-${k}`,
      `Find ${k}-th Largest Element in Array`,
      'Arrays',
      'Medium',
      `Given an array of n integers (n >= ${k}), find the ${k}-th largest element (1-based, counting duplicates).`,
      `First line: n (n >= ${k})\nSecond line: n space-separated integers`,
      `Print the ${k}-th largest element.`,
      `${k} <= n <= 1000`,
      makeArrInputs(7, [k + 2, k + 8], [-50, 100]),
      (inp) => parseNums(inp).sort((x, y) => y - x)[k - 1],
      `Sort in descending order and print index ${k - 1}.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    sort(a.begin(), a.end(), greater<int>());\n    cout << a[${k - 1}];\n    return 0;\n}`
    ));
  }

  // Family 16: Rotate Array Left & Right by fixed k (24 problems)
  for (let k = 1; k <= 12; k++) {
    push(build(
      `bank-arr-rotl-${k}`,
      `Left Rotate Array by ${k} Positions`,
      'Arrays',
      'Easy',
      `Rotate the given array of n integers to the left by ${k} positions (modulo n).`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the rotated array separated by spaces.',
      '1 <= n <= 1000',
      makeArrInputs(7, [4, 10], [-20, 50]),
      (inp) => {
        const a = parseNums(inp);
        const r = k % a.length;
        return [...a.slice(r), ...a.slice(0, r)].join(' ');
      },
      `Shift elements left by ${k} % n positions.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int r = ${k} % n;\n    for (int i = 0; i < n; i++) cout << a[(i + r) % n] << (i + 1 < n ? " " : "");\n    return 0;\n}`
    ));
    push(build(
      `bank-arr-rotr-${k}`,
      `Right Rotate Array by ${k} Positions`,
      'Arrays',
      'Easy',
      `Rotate the given array of n integers to the right by ${k} positions (modulo n).`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the rotated array separated by spaces.',
      '1 <= n <= 1000',
      makeArrInputs(7, [4, 10], [-20, 50]),
      (inp) => {
        const a = parseNums(inp);
        const r = k % a.length;
        return [...a.slice(a.length - r), ...a.slice(0, a.length - r)].join(' ');
      },
      `Shift elements right by ${k} % n positions.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    int r = ${k} % n;\n    for (int i = 0; i < n; i++) cout << a[(i - r + n) % n] << (i + 1 < n ? " " : "");\n    return 0;\n}`
    ));
  }

  // Family 17: Array Element Transform & Filtering Variants (30 problems)
  const transforms = [
    { id: 'abs-sum', title: 'Sum of Absolute Values in Array', fn: (a) => a.reduce((s, x) => s + Math.abs(x), 0), cpp: 'long long s=0; for(int x:a) s+=llabs(x); cout<<s;', d: 'Easy' },
    { id: 'sq-sum', title: 'Sum of Squares of All Elements', fn: (a) => a.reduce((s, x) => s + x * x, 0), cpp: 'long long s=0; for(int x:a) s+=1LL*x*x; cout<<s;', d: 'Easy' },
    { id: 'even-sum', title: 'Sum of Even Numbers in Array', fn: (a) => a.filter((x) => x % 2 === 0).reduce((s, x) => s + x, 0), cpp: 'long long s=0; for(int x:a) if(x%2==0) s+=x; cout<<s;', d: 'Easy' },
    { id: 'odd-sum', title: 'Sum of Odd Numbers in Array', fn: (a) => a.filter((x) => x % 2 !== 0).reduce((s, x) => s + x, 0), cpp: 'long long s=0; for(int x:a) if(x%2!=0) s+=x; cout<<s;', d: 'Easy' },
    { id: 'pos-count', title: 'Count Strictly Positive Elements', fn: (a) => a.filter((x) => x > 0).length, cpp: 'int c=0; for(int x:a) if(x>0) c++; cout<<c;', d: 'Easy' },
    { id: 'neg-count', title: 'Count Strictly Negative Elements', fn: (a) => a.filter((x) => x < 0).length, cpp: 'int c=0; for(int x:a) if(x<0) c++; cout<<c;', d: 'Easy' },
    { id: 'even-idx-sum', title: 'Sum of Elements at Even Indices (0-based)', fn: (a) => a.filter((_, i) => i % 2 === 0).reduce((s, x) => s + x, 0), cpp: 'long long s=0; for(int i=0;i<n;i+=2) s+=a[i]; cout<<s;', d: 'Easy' },
    { id: 'odd-idx-sum', title: 'Sum of Elements at Odd Indices (0-based)', fn: (a) => a.filter((_, i) => i % 2 === 1).reduce((s, x) => s + x, 0), cpp: 'long long s=0; for(int i=1;i<n;i+=2) s+=a[i]; cout<<s;', d: 'Easy' },
    { id: 'alt-sum', title: 'Alternating Sum (a0 - a1 + a2 - a3 ...)', fn: (a) => a.reduce((s, x, i) => s + (i % 2 === 0 ? x : -x), 0), cpp: 'long long s=0; for(int i=0;i<n;i++) s+=(i%2==0?a[i]:-a[i]); cout<<s;', d: 'Easy' },
    { id: 'distinct-cnt', title: 'Count Distinct Elements in Array', fn: (a) => new Set(a).size, cpp: 'sort(a.begin(),a.end()); int c=1; for(int i=1;i<n;i++) if(a[i]!=a[i-1]) c++; cout<<c;', d: 'Easy' },
    { id: 'adj-max-diff', title: 'Maximum Difference Between Adjacent Elements', fn: (a) => { let b = 0; for (let i = 1; i < a.length; i++) b = Math.max(b, Math.abs(a[i] - a[i - 1])); return b; }, cpp: 'int b=0; for(int i=1;i<n;i++) b=max(b,abs(a[i]-a[i-1])); cout<<b;', d: 'Easy' },
    { id: 'adj-min-diff', title: 'Minimum Difference Between Adjacent Elements', fn: (a) => { let b = Infinity; for (let i = 1; i < a.length; i++) b = Math.min(b, Math.abs(a[i] - a[i - 1])); return b; }, cpp: 'int b=abs(a[1]-a[0]); for(int i=2;i<n;i++) b=min(b,abs(a[i]-a[i-1])); cout<<b;', d: 'Easy' },
    { id: 'prefix-max', title: 'Prefix Maximum Array', fn: (a) => { let m = -Infinity; return a.map((x) => (m = Math.max(m, x))).join(' '); }, cpp: 'int m=a[0]; for(int i=0;i<n;i++){m=max(m,a[i]); cout<<m<<(i+1<n?" ":"");}', d: 'Easy' },
    { id: 'prefix-min', title: 'Prefix Minimum Array', fn: (a) => { let m = Infinity; return a.map((x) => (m = Math.min(m, x))).join(' '); }, cpp: 'int m=a[0]; for(int i=0;i<n;i++){m=min(m,a[i]); cout<<m<<(i+1<n?" ":"");}', d: 'Easy' },
    { id: 'suffix-sum', title: 'Suffix Sum Array', fn: (a) => { const r = new Array(a.length); let s = 0; for (let i = a.length - 1; i >= 0; i--) { s += a[i]; r[i] = s; } return r.join(' '); }, cpp: 'vector<long long> r(n); long long s=0; for(int i=n-1;i>=0;i--){s+=a[i];r[i]=s;} for(int i=0;i<n;i++) cout<<r[i]<<(i+1<n?" ":"");', d: 'Easy' },
    { id: 'suffix-max', title: 'Suffix Maximum Array', fn: (a) => { const r = new Array(a.length); let m = -Infinity; for (let i = a.length - 1; i >= 0; i--) { m = Math.max(m, a[i]); r[i] = m; } return r.join(' '); }, cpp: 'vector<int> r(n); int m=a[n-1]; for(int i=n-1;i>=0;i--){m=max(m,a[i]);r[i]=m;} for(int i=0;i<n;i++) cout<<r[i]<<(i+1<n?" ":"");', d: 'Easy' },
    { id: 'even-first', title: 'Partition Even Numbers Before Odd Numbers', fn: (a) => [...a.filter((x) => x % 2 === 0), ...a.filter((x) => x % 2 !== 0)].join(' '), cpp: 'vector<int> r; for(int x:a) if(x%2==0) r.push_back(x); for(int x:a) if(x%2!=0) r.push_back(x); for(int i=0;i<n;i++) cout<<r[i]<<(i+1<n?" ":"");', d: 'Easy' },
    { id: 'neg-first', title: 'Move All Negative Numbers Before Non-Negatives', fn: (a) => [...a.filter((x) => x < 0), ...a.filter((x) => x >= 0)].join(' '), cpp: 'vector<int> r; for(int x:a) if(x<0) r.push_back(x); for(int x:a) if(x>=0) r.push_back(x); for(int i=0;i<n;i++) cout<<r[i]<<(i+1<n?" ":"");', d: 'Easy' },
    { id: 'freq-max', title: 'Highest Frequency of Any Element', fn: (a) => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); return Math.max(...m.values()); }, cpp: 'sort(a.begin(),a.end()); int b=1,c=1; for(int i=1;i<n;i++){c=a[i]==a[i-1]?c+1:1; b=max(b,c);} cout<<b;', d: 'Easy' },
    { id: 'unique-sum', title: 'Sum of Elements That Appear Only Once', fn: (a) => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); return a.filter((x) => m.get(x) === 1).reduce((s, x) => s + x, 0); }, cpp: 'long long s=0; for(int i=0;i<n;i++){int c=0; for(int j=0;j<n;j++) if(a[i]==a[j]) c++; if(c==1) s+=a[i];} cout<<s;', d: 'Easy' },
    { id: 'dup-count', title: 'Count Distinct Elements That Repeat', fn: (a) => { const m = new Map(); for (const x of a) m.set(x, (m.get(x) || 0) + 1); return [...m.values()].filter((v) => v > 1).length; }, cpp: 'sort(a.begin(),a.end()); int ans=0,i=0; while(i<n){int j=i; while(j<n&&a[j]==a[i]) j++; if(j-i>1) ans++; i=j;} cout<<ans;', d: 'Easy' },
    { id: 'local-min-cnt', title: 'Count Strictly Local Minimum Elements', fn: (a) => { let c = 0; for (let i = 1; i < a.length - 1; i++) if (a[i] < a[i - 1] && a[i] < a[i + 1]) c++; return c; }, cpp: 'int c=0; for(int i=1;i<n-1;i++) if(a[i]<a[i-1]&&a[i]<a[i+1]) c++; cout<<c;', d: 'Easy' },
    { id: 'local-max-cnt', title: 'Count Strictly Local Maximum Elements', fn: (a) => { let c = 0; for (let i = 1; i < a.length - 1; i++) if (a[i] > a[i - 1] && a[i] > a[i + 1]) c++; return c; }, cpp: 'int c=0; for(int i=1;i<n-1;i++) if(a[i]>a[i-1]&&a[i]>a[i+1]) c++; cout<<c;', d: 'Easy' },
    { id: 'inversions-cnt', title: 'Count Inversions in Array (a[i] > a[j], i < j)', fn: (a) => { let c = 0; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) c++; return c; }, cpp: 'int c=0; for(int i=0;i<n;i++) for(int j=i+1;j<n;j++) if(a[i]>a[j]) c++; cout<<c;', d: 'Medium' },
    { id: 'max-inc-run', title: 'Longest Non-Decreasing Run Length', fn: (a) => { let c = 1, b = 1; for (let i = 1; i < a.length; i++) { c = a[i] >= a[i - 1] ? c + 1 : 1; b = Math.max(b, c); } return b; }, cpp: 'int c=1,b=1; for(int i=1;i<n;i++){c=a[i]>=a[i-1]?c+1:1; b=max(b,c);} cout<<b;', d: 'Easy' },
    { id: 'max-dec-run', title: 'Longest Strictly Decreasing Subarray Length', fn: (a) => { let c = 1, b = 1; for (let i = 1; i < a.length; i++) { c = a[i] < a[i - 1] ? c + 1 : 1; b = Math.max(b, c); } return b; }, cpp: 'int c=1,b=1; for(int i=1;i<n;i++){c=a[i]<a[i-1]?c+1:1; b=max(b,c);} cout<<b;', d: 'Easy' },
    { id: 'swap-pairs', title: 'Swap Every Adjacent Pair in Array', fn: (a) => { const r = [...a]; for (let i = 0; i + 1 < r.length; i += 2) [r[i], r[i + 1]] = [r[i + 1], r[i]]; return r.join(' '); }, cpp: 'for(int i=0;i+1<n;i+=2) swap(a[i],a[i+1]); for(int i=0;i<n;i++) cout<<a[i]<<(i+1<n?" ":"");', d: 'Easy' },
    { id: 'pair-sums', title: 'Adjacent Pair Sums Array', fn: (a) => { const r = []; for (let i = 0; i + 1 < a.length; i++) r.push(a[i] + a[i + 1]); return r.join(' '); }, cpp: 'for(int i=0;i+1<n;i++) cout<<(a[i]+a[i+1])<<(i+2<n?" ":"");', d: 'Easy' },
    { id: 'min-global-diff', title: 'Minimum Absolute Difference Between Any Two Elements', fn: (a) => { const s = [...a].sort((x, y) => x - y); let b = Infinity; for (let i = 1; i < s.length; i++) b = Math.min(b, s[i] - s[i - 1]); return b; }, cpp: 'sort(a.begin(),a.end()); int b=a[1]-a[0]; for(int i=2;i<n;i++) b=min(b,a[i]-a[i-1]); cout<<b;', d: 'Medium' },
    { id: 'smaller-counts', title: 'Count How Many Numbers Are Smaller Than Each Element', fn: (a) => a.map((x) => a.filter((y) => y < x).length).join(' '), cpp: 'for(int i=0;i<n;i++){int c=0; for(int j=0;j<n;j++) if(a[j]<a[i]) c++; cout<<c<<(i+1<n?" ":"");}', d: 'Easy' }
  ];
  for (const tr of transforms) {
    push(build(
      `bank-tr-${tr.id}`,
      tr.title,
      'Arrays',
      tr.d,
      `Given an integer array of size n, compute: ${tr.title}.`,
      'First line: integer n\nSecond line: n space-separated integers',
      'Print the result.',
      '2 <= n <= 1000',
      makeArrInputs(7, [5, 10], [-20, 30]),
      (inp) => tr.fn(parseNums(inp)),
      `Applies the rule "${tr.title}" directly to the array.`,
      arrStarter,
      `#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <cstdlib>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    vector<int> a(n);\n    for (int i = 0; i < n; i++) cin >> a[i];\n    ${tr.cpp}\n    return 0;\n}`
    ));
  }

  // Family 18: Replace Elements Greater Than Threshold t (20 problems)
  for (let t = -5; t <= 14; t++) {
    const thr = t * 2;
    push(build(
      `bank-filter-gt-${t + 10}`,
      `Count Elements Strictly Greater Than ${thr}`,
      'Arrays',
      'Easy',
      `Given an integer array of size n, count how many elements are strictly greater than ${thr}.`,
      'First line: n\nSecond line: n space-separated integers',
      'Print the count.',
      '1 <= n <= 1000',
      makeArrInputs(7, [5, 12], [-25, 45]),
      (inp) => parseNums(inp).filter((x) => x > thr).length,
      `Count elements satisfying x > ${thr}.`,
      arrStarter,
      `#include <iostream>\nusing namespace std;\nint main() {\n    int n, c = 0; cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; if (x > ${thr}) c++; }\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 19: Count Occurrences of Specific Character 'a'..'z' (26 problems)
  for (let i = 0; i < 26; i++) {
    const ch = String.fromCharCode(97 + i);
    push(build(
      `bank-char-cnt-${ch}`,
      `Count Occurrences of Letter '${ch}' (Case-Insensitive)`,
      'Strings',
      'Easy',
      `Given a line of text, count how many times the letter '${ch}' appears (ignoring case).`,
      'A single line of text.',
      'Print the count.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 4, 8),
      (inp) => [...inp.toLowerCase()].filter((c) => c === ch).length,
      `Count both '${ch}' and '${ch.toUpperCase()}' in the input.`,
      strStarter,
      `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\nint main() {\n    string s; getline(cin, s); int c = 0;\n    for (char ch : s) if (tolower(ch) == '${ch}') c++;\n    cout << c;\n    return 0;\n}`
    ));
  }

  // Family 20: String Removal / Replacement / Counting Variants (25 problems)
  const strVariants = [
    { id: 'rm-vowels', title: 'Remove All Vowels From a String', fn: (s) => s.replace(/[aeiouAEIOU]/g, ''), cpp: 'for(char c:s){char l=tolower(c); if(l!=\'a\'&&l!=\'e\'&&l!=\'i\'&&l!=\'o\'&&l!=\'u\') cout<<c;}', d: 'Easy' },
    { id: 'rm-consonants', title: 'Keep Only Vowels and Spaces', fn: (s) => s.replace(/[^aeiouAEIOU ]/g, ''), cpp: 'for(char c:s){char l=tolower(c); if(l==\'a\'||l==\'e\'||l==\'i\'||l==\'o\'||l==\'u\'||c==\' \') cout<<c;}', d: 'Easy' },
    { id: 'cnt-consonants', title: 'Count Consonants in a Sentence', fn: (s) => [...s.toLowerCase()].filter((c) => c >= 'a' && c <= 'z' && !'aeiou'.includes(c)).length, cpp: 'int k=0; for(char c:s){char l=tolower(c); if(l>=\'a\'&&l<=\'z\'&&l!=\'a\'&&l!=\'e\'&&l!=\'i\'&&l!=\'o\'&&l!=\'u\') k++;} cout<<k;', d: 'Easy' },
    { id: 'upper-vowels', title: 'Convert All Vowels to Uppercase', fn: (s) => s.replace(/[aeiou]/g, (c) => c.toUpperCase()), cpp: 'for(char c:s){if(c==\'a\'||c==\'e\'||c==\'i\'||c==\'o\'||c==\'u\') c=toupper(c); cout<<c;}', d: 'Easy' },
    { id: 'dash-spaces', title: 'Replace Spaces With Hyphens (Kebab Case)', fn: (s) => s.trim().replace(/\s+/g, '-'), cpp: 'for(char c:s) cout<<(c==\' \'?\'-\':c);', d: 'Easy' },
    { id: 'under-spaces', title: 'Replace Spaces With Underscores (Snake Case)', fn: (s) => s.trim().replace(/\s+/g, '_'), cpp: 'for(char c:s) cout<<(c==\' \'?\'_\':c);', d: 'Easy' },
    { id: 'rm-spaces', title: 'Remove All Spaces From a Sentence', fn: (s) => s.replace(/ /g, ''), cpp: 'for(char c:s) if(c!=\' \') cout<<c;', d: 'Easy' },
    { id: 'double-chars', title: 'Duplicate Every Character in a String', fn: (s) => [...s].map((c) => c + c).join(''), cpp: 'for(char c:s) cout<<c<<c;', d: 'Easy' },
    { id: 'rev-each-word', title: 'Reverse Each Word Preserving Order', fn: (s) => s.trim().split(/\s+/).map((w) => w.split('').reverse().join('')).join(' '), cpp: 'stringstream ss(s); string w; bool f=true; while(ss>>w){reverse(w.begin(),w.end()); if(!f) cout<<" "; cout<<w; f=false;}', d: 'Easy' },
    { id: 'sort-each-word', title: 'Sort Letters Inside Each Word', fn: (s) => s.trim().split(/\s+/).map((w) => w.split('').sort().join('')).join(' '), cpp: 'stringstream ss(s); string w; bool f=true; while(ss>>w){sort(w.begin(),w.end()); if(!f) cout<<" "; cout<<w; f=false;}', d: 'Easy' },
    { id: 'sort-words', title: 'Sort Words Alphabetically', fn: (s) => s.trim().split(/\s+/).sort().join(' '), cpp: 'vector<string> v; stringstream ss(s); string w; while(ss>>w) v.push_back(w); sort(v.begin(),v.end()); for(int i=0;i<(int)v.size();i++) cout<<v[i]<<(i+1<(int)v.size()?" ":"");', d: 'Easy' },
    { id: 'sort-words-len', title: 'Sort Words by Length (Stable)', fn: (s) => s.trim().split(/\s+/).sort((a, b) => a.length - b.length).join(' '), cpp: 'vector<string> v; stringstream ss(s); string w; while(ss>>w) v.push_back(w); stable_sort(v.begin(),v.end(),[](auto &a,auto &b){return a.size()<b.size();}); for(int i=0;i<(int)v.size();i++) cout<<v[i]<<(i+1<(int)v.size()?" ":"");', d: 'Medium' },
    { id: 'shortest-word', title: 'Find the Shortest Word in a Sentence', fn: (s) => s.trim().split(/\s+/).reduce((a, b) => (b.length < a.length ? b : a)), cpp: 'stringstream ss(s); string w,best=""; while(ss>>w) if(best.empty()||w.size()<best.size()) best=w; cout<<best;', d: 'Easy' },
    { id: 'even-words', title: 'Print Only Words of Even Length', fn: (s) => { const r = s.trim().split(/\s+/).filter((w) => w.length % 2 === 0); return r.length ? r.join(' ') : 'None'; }, cpp: 'stringstream ss(s); string w; bool f=true; while(ss>>w) if(w.size()%2==0){if(!f) cout<<" "; cout<<w; f=false;} if(f) cout<<"None";', d: 'Easy' },
    { id: 'odd-words', title: 'Print Only Words of Odd Length', fn: (s) => { const r = s.trim().split(/\s+/).filter((w) => w.length % 2 === 1); return r.length ? r.join(' ') : 'None'; }, cpp: 'stringstream ss(s); string w; bool f=true; while(ss>>w) if(w.size()%2==1){if(!f) cout<<" "; cout<<w; f=false;} if(f) cout<<"None";', d: 'Easy' },
    { id: 'acronym', title: 'Build Uppercase Acronym From Sentence', fn: (s) => s.trim().split(/\s+/).map((w) => w[0].toUpperCase()).join(''), cpp: 'stringstream ss(s); string w; while(ss>>w) cout<<(char)toupper(w[0]);', d: 'Easy' },
    { id: 'last-chars', title: 'Concatenate Last Character of Each Word', fn: (s) => s.trim().split(/\s+/).map((w) => w[w.length - 1]).join(''), cpp: 'stringstream ss(s); string w; while(ss>>w) cout<<w.back();', d: 'Easy' },
    { id: 'dedup-words', title: 'Remove Duplicate Words (Keep First Order)', fn: (s) => [...new Set(s.trim().split(/\s+/))].join(' '), cpp: 'stringstream ss(s); string w; vector<string> v; bool f=true; while(ss>>w){if(find(v.begin(),v.end(),w)==v.end()){v.push_back(w); if(!f) cout<<" "; cout<<w; f=false;}}', d: 'Easy' },
    { id: 'ascii-sum', title: 'Sum of ASCII Values of All Characters', fn: (s) => [...s].reduce((sum, c) => sum + c.charCodeAt(0), 0), cpp: 'long long sum=0; for(unsigned char c:s) sum+=c; cout<<sum;', d: 'Easy' },
    { id: 'max-ascii', title: 'Character With Highest ASCII Value', fn: (s) => [...s].reduce((a, b) => (b > a ? b : a)), cpp: 'char m=s[0]; for(char c:s) if(c>m) m=c; cout<<m;', d: 'Easy' },
    { id: 'swap-adj-str', title: 'Swap Adjacent Pairs of Characters', fn: (s) => { const a = [...s]; for (let i = 0; i + 1 < a.length; i += 2) [a[i], a[i + 1]] = [a[i + 1], a[i]]; return a.join(''); }, cpp: 'for(int i=0;i+1<(int)s.size();i+=2) swap(s[i],s[i+1]); cout<<s;', d: 'Easy' },
    { id: 'atbash', title: 'Atbash Cipher (Mirror Alphabet a<->z)', fn: (s) => s.replace(/[a-z]/g, (c) => String.fromCharCode(219 - c.charCodeAt(0))), cpp: 'for(char c:s) cout<<(c>=\'a\'&&c<=\'z\'?char(\'a\'+(\'z\'-c)):c);', d: 'Easy' },
    { id: 'cnt-unique-words', title: 'Count Unique Words in a Sentence', fn: (s) => new Set(s.trim().split(/\s+/)).size, cpp: 'set<string> st; stringstream ss(s); string w; while(ss>>w) st.insert(w); cout<<st.size();', d: 'Easy' },
    { id: 'vowels-per-word', title: 'Count Vowels in Each Word', fn: (s) => s.trim().split(/\s+/).map((w) => ([...w.toLowerCase()].filter((c) => 'aeiou'.includes(c)).length)).join(' '), cpp: 'stringstream ss(s); string w; bool f=true; while(ss>>w){int v=0; for(char c:w){char l=tolower(c); if(l==\'a\'||l==\'e\'||l==\'i\'||l==\'o\'||l==\'u\') v++;} if(!f) cout<<" "; cout<<v; f=false;}', d: 'Easy' },
    { id: 'mid-chars', title: 'Middle Character(s) of Each Word', fn: (s) => s.trim().split(/\s+/).map((w) => (w.length % 2 === 1 ? w[(w.length - 1) / 2] : w.slice(w.length / 2 - 1, w.length / 2 + 1))).join(' '), cpp: 'stringstream ss(s); string w; bool f=true; while(ss>>w){int n=w.size(); if(!f) cout<<" "; cout<<(n%2?w.substr(n/2,1):w.substr(n/2-1,2)); f=false;}', d: 'Easy' }
  ];
  for (const sv of strVariants) {
    push(build(
      `bank-sv-${sv.id}`,
      sv.title,
      'Strings',
      sv.d,
      `Given a sentence of lowercase words separated by single spaces, perform the following operation: ${sv.title}.`,
      'A single line of lowercase words separated by single spaces.',
      'Print the result.',
      '1 <= s.length() <= 500',
      makeWordInputs(7, 4, 7),
      sv.fn,
      `Apply "${sv.title}" directly to the input string.`,
      strStarter,
      `#include <iostream>\n#include <string>\n#include <sstream>\n#include <vector>\n#include <set>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    ${sv.cpp}\n    return 0;\n}`
    ));
  }

  // Family 21: Fill remaining slots up to targetCount with diverse Range/Threshold/Subarray/String problems
  let extraNum = 1;
  while (list.length < targetCount) {
    const mode = extraNum % 6;
    if (mode === 0) {
      const m = 2 + (extraNum % 8);
      const rem = extraNum % m;
      push(build(
        `bank-mod-eq-${extraNum}`,
        `Count Elements Leaving Remainder ${rem} When Divided by ${m}`,
        'Arrays',
        'Easy',
        `Given an array of n non-negative integers, count how many elements satisfy a[i] % ${m} == ${rem}.`,
        'First line: n\nSecond line: n space-separated non-negative integers',
        'Print the count.',
        '1 <= n <= 1000',
        makeArrInputs(7, [5, 11], [0, 80]),
        (inp) => parseNums(inp).filter((x) => x % m === rem).length,
        `Count elements where x % ${m} == ${rem}.`,
        arrStarter,
        `#include <iostream>\nusing namespace std;\nint main() {\n    int n, c = 0; cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; if (x % ${m} == ${rem}) c++; }\n    cout << c;\n    return 0;\n}`
      ));
    } else if (mode === 1) {
      const lo = -10 + (extraNum % 15);
      const hi = lo + 10 + (extraNum % 12);
      push(build(
        `bank-range-cnt-${extraNum}`,
        `Count Elements Inside Inclusive Range [${lo}, ${hi}]`,
        'Arrays',
        'Easy',
        `Given an array of n integers, count how many elements lie between ${lo} and ${hi} (inclusive).`,
        'First line: n\nSecond line: n space-separated integers',
        'Print the count.',
        '1 <= n <= 1000',
        makeArrInputs(7, [6, 12], [-25, 45]),
        (inp) => parseNums(inp).filter((x) => x >= lo && x <= hi).length,
        `Count every element x with ${lo} <= x <= ${hi}.`,
        arrStarter,
        `#include <iostream>\nusing namespace std;\nint main() {\n    int n, c = 0; cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; if (x >= ${lo} && x <= ${hi}) c++; }\n    cout << c;\n    return 0;\n}`
      ));
    } else if (mode === 2) {
      const targetCh = String.fromCharCode(97 + ((extraNum * 7) % 26));
      push(build(
        `bank-str-rmch-${extraNum}`,
        `Remove Every Occurrence of '${targetCh}' (Variant ${extraNum})`,
        'Strings',
        'Easy',
        `Given a lowercase string, delete every occurrence of '${targetCh}'. If the result becomes empty, print "Empty".`,
        'A single lowercase string.',
        'Print the updated string or "Empty".',
        '1 <= s.length() <= 500',
        makeSingleStrInputs(7, 8, 16, 'abcdefghijklmnop'),
        (inp) => {
          const r = inp.trim().replace(new RegExp(targetCh, 'g'), '');
          return r.length ? r : 'Empty';
        },
        `Skip every '${targetCh}' while copying characters.`,
        strStarter,
        `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, r = ""; cin >> s;\n    for (char c : s) if (c != '${targetCh}') r += c;\n    cout << (r.empty() ? "Empty" : r);\n    return 0;\n}`
      ));
    } else if (mode === 3) {
      const mult = 2 + (extraNum % 5);
      push(build(
        `bank-scale-sum-${extraNum}`,
        `Multiply Every Even-Index Element by ${mult} and Sum`,
        'Arrays',
        'Easy',
        `Given an array of n integers, multiply every element at an even 0-based index (0, 2, 4, ...) by ${mult}, keep odd-index elements unchanged, and print the total sum.`,
        'First line: n\nSecond line: n space-separated integers',
        'Print the total weighted sum.',
        '1 <= n <= 1000',
        makeArrInputs(7, [5, 10], [-15, 25]),
        (inp) => parseNums(inp).reduce((s, x, i) => s + (i % 2 === 0 ? x * mult : x), 0),
        `Scale elements at indices 0, 2, 4, ... by ${mult} and sum all elements.`,
        arrStarter,
        `#include <iostream>\nusing namespace std;\nint main() {\n    int n; long long s = 0; cin >> n;\n    for (int i = 0; i < n; i++) { long long x; cin >> x; s += (i % 2 == 0 ? x * ${mult} : x); }\n    cout << s;\n    return 0;\n}`
      ));
    } else if (mode === 4) {
      const minV = 1 + (extraNum % 3);
      push(build(
        `bank-word-vowels-${extraNum}`,
        `Count Words Containing at Least ${minV} Vowels (Set ${extraNum})`,
        'Strings',
        'Easy',
        `Given a sentence of lowercase words, count how many words contain at least ${minV} vowel(s) (a, e, i, o, u).`,
        'A single line of lowercase words separated by spaces.',
        'Print the count.',
        '1 <= s.length() <= 500',
        makeWordInputs(7, 4, 8),
        (inp) => inp.trim().split(/\s+/).filter((w) => [...w].filter((c) => 'aeiou'.includes(c)).length >= minV).length,
        `Count words having >= ${minV} vowels.`,
        strStarter,
        `#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); int ans = 0;\n    while (ss >> w) {\n        int v = 0;\n        for (char c : w) if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') v++;\n        if (v >= ${minV}) ans++;\n    }\n    cout << ans;\n    return 0;\n}`
      ));
    } else {
      const len = 3 + (extraNum % 4);
      push(build(
        `bank-substr-pal-${extraNum}`,
        `Count Palindromic Substrings of Length ${len} (Set ${extraNum})`,
        'Strings',
        'Medium',
        `Given a lowercase string s, count how many contiguous substrings of exact length ${len} are palindromes.`,
        'A single lowercase string s.',
        'Print the count.',
        `${len} <= s.length() <= 500`,
        makeSingleStrInputs(7, 8, 16, 'abcd'),
        (inp) => {
          const s = inp.trim();
          let c = 0;
          for (let i = 0; i + len <= s.length; i++) {
            const sub = s.slice(i, i + len);
            if (sub === sub.split('').reverse().join('')) c++;
          }
          return c;
        },
        `Check every substring of length ${len} to see if it reads the same backwards.`,
        strStarter,
        `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    int c = 0;\n    for (int i = 0; i + ${len} <= (int)s.size(); i++) {\n        bool ok = true;\n        for (int l = 0, r = ${len - 1}; l < r; l++, r--) if (s[i+l] != s[i+r]) { ok = false; break; }\n        if (ok) c++;\n    }\n    cout << c;\n    return 0;\n}`
      ));
    }
    extraNum++;
  }

  return list;
}

module.exports = generateBank;
