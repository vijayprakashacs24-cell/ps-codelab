// New unique problems from PseudocodeLab PDF — Part B (String Fundamentals from 39-page notes)
// Duplicates already present in the existing 500 bank are excluded.
// Every sample and all 6 edge-case hidden test cases are computed by real JS reference solvers.

function makePdfStrProblem(spec) {
  const sampleOut = String(spec.solve(spec.sampleInput));
  const hiddenTests = spec.hiddenInputs.map((inp) => ({
    input: inp,
    output: String(spec.solve(inp))
  }));
  if (hiddenTests.length !== 6) {
    throw new Error(`PDF string problem "${spec.id}" must have exactly 6 hidden inputs`);
  }
  return {
    id: spec.id,
    title: spec.title,
    category: spec.category || 'Strings',
    difficulty: spec.difficulty || 'Easy',
    statement: `${spec.statement}\n\nEdge cases to test: ${spec.edgeCases}`,
    inputFormat: spec.inputFormat,
    outputFormat: spec.outputFormat,
    constraints: spec.constraints || '0 <= s.length() <= 100000',
    sample: {
      input: spec.sampleInput,
      output: sampleOut,
      explanation: spec.explanation
    },
    hiddenTests,
    starterCode: spec.starterCode || strStarter,
    solutionCode: spec.solutionCode
  };
}

const strStarter = `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    // Write your code here

    return 0;
}`;

const twoLineStarter = `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s, t;
    getline(cin, s);
    getline(cin, t);

    // Write your code here

    return 0;
}`;

const PART_B_SPECS = [
  {
    id: 'pdf-b51-concat-even-words',
    title: 'Concatenate Even-Index Words',
    statement: 'Given a sentence of space-separated words, concatenate all words at even 0-based indices (0, 2, 4, ...) with no spaces between them.',
    edgeCases: 'Single word; extra spaces; two words; many words; mixed case.',
    inputFormat: 'A single line containing space-separated words.',
    outputFormat: 'Print the concatenated string.',
    sampleInput: 'one two three four five',
    explanation: 'Words at indices 0, 2, 4 are "one", "three", "five" -> "onethreefive".',
    hiddenInputs: ['hello', 'alpha beta', 'a b c d', '  Red   Green  Blue ', 'code sleep repeat', 'first second third fourth fifth sixth'],
    solve: (inp) => inp.trim().split(/\s+/).filter((_, i) => i % 2 === 0).join(''),
    solutionCode: `#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); int i = 0;\n    while (ss >> w) { if (i % 2 == 0) cout << w; i++; }\n    return 0;\n}`
  },
  {
    id: 'pdf-b52-concat-odd-words',
    title: 'Concatenate Odd-Index Words',
    statement: 'Given a sentence of space-separated words, concatenate all words at odd 0-based indices (1, 3, 5, ...) with no spaces. Print "None" if there are fewer than 2 words.',
    edgeCases: 'Single word; extra spaces; two words; many words; mixed case.',
    inputFormat: 'A single line containing space-separated words.',
    outputFormat: 'Print the concatenated string or "None".',
    sampleInput: 'one two three four five',
    explanation: 'Words at indices 1 and 3 are "two" and "four" -> "twofour".',
    hiddenInputs: ['onlyone', 'alpha beta', 'a b c d e', '  Red   Green  Blue  Yellow', 'code sleep', 'x y z w'],
    solve: (inp) => {
      const r = inp.trim().split(/\s+/).filter((_, i) => i % 2 === 1).join('');
      return r || 'None';
    },
    solutionCode: `#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); int i = 0; bool any = false;\n    while (ss >> w) { if (i % 2 == 1) { cout << w; any = true; } i++; }\n    if (!any) cout << "None";\n    return 0;\n}`
  },
  {
    id: 'pdf-b57-string-length-manual',
    title: 'Length of a String (Including Spaces)',
    statement: 'Compute and print the exact length of a given line of text (including spaces and punctuation) without relying on strlen/length built-ins.',
    edgeCases: 'Empty-like single space; one character; repeated spaces; punctuation; digits.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the integer character count.',
    sampleInput: 'Hello World!',
    explanation: '12 characters including the space and exclamation mark.',
    hiddenInputs: ['a', 'banana', '   ', '1234567890', 'C++ Java Python', 'a!b@c#d$'],
    solve: (inp) => inp.length,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int len = 0;\n    for (char c : s) { (void)c; len++; }\n    cout << len;\n    return 0;\n}`
  },
  {
    id: 'pdf-b58-copy-string-manual',
    title: 'Copy String Manually and Print With Length',
    statement: 'Copy a given input line character-by-character into a second string and print "<copied> | <length>".',
    edgeCases: 'One character; spaces; punctuation; digits; mixed case.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the copied string followed by " | " and its length.',
    sampleInput: 'Pseudocode',
    explanation: 'Copied string is "Pseudocode" with length 10.',
    hiddenInputs: ['x', 'Hello World', '123 456', 'a!b?c.', 'UPPER lower', 'banana'],
    solve: (inp) => `${inp} | ${inp.length}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, copy = ""; getline(cin, s);\n    for (char c : s) copy += c;\n    cout << copy << " | " << copy.size();\n    return 0;\n}`
  },
  {
    id: 'pdf-b59-upper-to-lower',
    title: 'Convert All Uppercase Letters to Lowercase',
    statement: 'Convert every uppercase English letter (A-Z) in the input string to lowercase (a-z). Leave all other characters unchanged.',
    edgeCases: 'Already lowercase; all uppercase; mixed case; digits and symbols.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the lowercase string.',
    sampleInput: 'Hello WORLD 123!',
    explanation: 'Uppercase letters become lowercase; digits and ! remain unchanged.',
    hiddenInputs: ['abcdef', 'XYZ', 'C++ Programming', '12345!@#', 'A', 'MiXeD CaSe TeXt'],
    solve: (inp) => inp.toLowerCase(),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (char &c : s) if (c >= 'A' && c <= 'Z') c = c + 32;\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b60-lower-to-upper',
    title: 'Convert All Lowercase Letters to Uppercase',
    statement: 'Convert every lowercase English letter (a-z) in the input string to uppercase (A-Z). Leave all other characters unchanged.',
    edgeCases: 'Already uppercase; all lowercase; mixed case; digits and symbols.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the uppercase string.',
    sampleInput: 'Hello world 123!',
    explanation: 'Lowercase letters become uppercase; digits and ! remain unchanged.',
    hiddenInputs: ['ABCDEF', 'xyz', 'c++ programming', '12345!@#', 'z', 'MiXeD CaSe TeXt'],
    solve: (inp) => inp.toUpperCase(),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (char &c : s) if (c >= 'a' && c <= 'z') c = c - 32;\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b62-sum-digits-reverse',
    title: 'Sum Digits in String and Reverse the Sum',
    statement: 'Extract every individual digit (0-9) from the given string, compute their sum, and print the digits of that sum reversed (without leading zeros unless sum is 0).',
    edgeCases: 'No digits; single digit; sum ending in zero (e.g., 10 -> 1); all zeros; mixed symbols.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the reversed sum integer.',
    sampleInput: 'a4b8c9',
    explanation: 'Digits: 4+8+9 = 21 -> reversed is 12.',
    hiddenInputs: ['no digits', '7', '55', '0000', '999', 'x1y2z3w4'],
    solve: (inp) => {
      let sum = 0;
      for (const c of inp) if (c >= '0' && c <= '9') sum += Number(c);
      return Number(String(sum).split('').reverse().join(''));
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    long long sum = 0;\n    for (char c : s) if (c >= '0' && c <= '9') sum += (c - '0');\n    if (sum == 0) { cout << 0; return 0; }\n    long long rev = 0;\n    while (sum > 0) { rev = rev * 10 + (sum % 10); sum /= 10; }\n    cout << rev;\n    return 0;\n}`
  },
  {
    id: 'pdf-b63-print-even-index-chars',
    title: 'Print Characters at Even Indices',
    statement: 'Print all characters located at even 0-based indices (0, 2, 4, ...) of the input string, concatenated together.',
    edgeCases: 'One character; odd/even lengths; spaces; digits; punctuation.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print characters at even indices.',
    sampleInput: 'abcdef',
    explanation: 'Indices 0, 2, 4 give "ace".',
    hiddenInputs: ['z', 'banana', '12345', 'a b c d', 'Hello!', 'XY'],
    solve: (inp) => [...inp].filter((_, i) => i % 2 === 0).join(''),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (size_t i = 0; i < s.size(); i += 2) cout << s[i];\n    return 0;\n}`
  },
  {
    id: 'pdf-b64-reverse-and-even-idx',
    title: 'Reverse String and Print Even Indices',
    statement: 'First reverse the given string, then print the characters at even 0-based indices (0, 2, 4, ...) of the reversed string.',
    edgeCases: 'One character; palindrome; odd/even lengths; spaces; mixed case.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print even-index characters of the reversed string.',
    sampleInput: 'abcdef',
    explanation: 'Reversed is "fedcba"; even indices 0, 2, 4 give "fdb".',
    hiddenInputs: ['a', 'banana', '12345', 'racecar', 'Hello!', 'XY'],
    solve: (inp) => [...inp].reverse().filter((_, i) => i % 2 === 0).join(''),
    solutionCode: `#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    reverse(s.begin(), s.end());\n    for (size_t i = 0; i < s.size(); i += 2) cout << s[i];\n    return 0;\n}`
  },
  {
    id: 'pdf-b65-trim-trailing-spaces',
    title: 'Trim Trailing Whitespace',
    statement: 'Remove all trailing spaces and tabs from the end of a string while keeping leading spaces intact. Output the result wrapped in square brackets [result] so trailing removal is exact.',
    edgeCases: 'No trailing spaces; only trailing spaces; leading + trailing spaces; all spaces; single char.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "[<trimmed_string>]"',
    sampleInput: 'hello world   ',
    explanation: 'Trailing spaces are removed: "[hello world]".',
    hiddenInputs: ['no trailing', '   leading   ', '     ', 'a  ', 'tab\t\t ', 'x'],
    solve: (inp) => `[${inp.replace(/[ \t]+$/g, '')}]`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int r = (int)s.size() - 1;\n    while (r >= 0 && (s[r] == ' ' || s[r] == '\\t')) r--;\n    cout << "[" << s.substr(0, r + 1) << "]";\n    return 0;\n}`
  },
  {
    id: 'pdf-b66-count-spaces-even-odd',
    title: 'Count Spaces and Check Even or Odd',
    statement: 'Count the number of space characters (" ") in a line of text and print "<count> Even" if the count is even, or "<count> Odd" if odd.',
    edgeCases: 'Zero spaces; one space; multiple consecutive spaces; leading/trailing spaces.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "<count> Even" or "<count> Odd".',
    sampleInput: 'a b c',
    explanation: 'There are 2 spaces, which is Even.',
    hiddenInputs: ['nospaces', 'one space', '   ', 'a  b  c  d', ' leading', 'a b c d'],
    solve: (inp) => {
      const c = [...inp].filter((ch) => ch === ' ').length;
      return `${c} ${c % 2 === 0 ? 'Even' : 'Odd'}`;
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int c = 0; for (char ch : s) if (ch == ' ') c++;\n    cout << c << " " << (c % 2 == 0 ? "Even" : "Odd");\n    return 0;\n}`
  },
  {
    id: 'pdf-b68-first-repeating-char-count',
    title: 'First Repeating Character and Its Total Count',
    statement: 'Find the first character (scanning from left to right by its first appearance) that occurs more than once in the string (case-sensitive). Print "<char> <count>", or "None" if all characters are unique.',
    edgeCases: 'All unique; all same; single char; case sensitivity; spaces/digits.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "<char> <total_count>" or "None".',
    sampleInput: 'banana',
    explanation: "'a' is the first character that repeats, appearing 3 times total.",
    hiddenInputs: ['abcdef', 'zzzz', 'x', 'AaBb', 'programming', '1234321'],
    solve: (inp) => {
      const f = {};
      for (const c of inp) f[c] = (f[c] || 0) + 1;
      for (const c of inp) if (f[c] > 1) return `${c} ${f[c]}`;
      return 'None';
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int f[256] = {0};\n    for (unsigned char c : s) f[c]++;\n    for (unsigned char c : s) if (f[c] > 1) { cout << (char)c << " " << f[c]; return 0; }\n    cout << "None";\n    return 0;\n}`
  },
  {
    id: 'pdf-b69-first-occurrence-char',
    title: 'First Occurrence Index of a Character',
    statement: 'Given a string and a target character (case-sensitive), print the 0-based index of its first occurrence, or -1 if absent.',
    edgeCases: 'Absent char; at index 0; at last index; repeated chars; case sensitivity.',
    inputFormat: 'First line: string s\nSecond line: target character',
    outputFormat: 'Print 0-based index or -1.',
    sampleInput: 'banana\na',
    explanation: 'First "a" is at index 1.',
    hiddenInputs: ['hello\nz', 'hello\nh', 'hello\no', 'AAAA\na', 'aabbcc\nc', 'x\nx'],
    solve: (inp) => {
      const [s, t] = inp.split('\n');
      return s.indexOf(t[0]);
    },
    starterCode: twoLineStarter,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, t; getline(cin, s); getline(cin, t);\n    size_t pos = s.find(t[0]);\n    cout << (pos == string::npos ? -1 : (int)pos);\n    return 0;\n}`
  },
  {
    id: 'pdf-b70-last-occurrence-char',
    title: 'Last Occurrence Index of a Character',
    statement: 'Given a string and a target character (case-sensitive), print the 0-based index of its last occurrence, or -1 if absent.',
    edgeCases: 'Absent char; only at index 0; at last index; repeated chars; case sensitivity.',
    inputFormat: 'First line: string s\nSecond line: target character',
    outputFormat: 'Print 0-based index or -1.',
    sampleInput: 'banana\na',
    explanation: 'Last "a" is at index 5.',
    hiddenInputs: ['hello\nz', 'hello\nh', 'hello\nl', 'AAAA\na', 'aabbcc\na', 'x\nx'],
    solve: (inp) => {
      const [s, t] = inp.split('\n');
      return s.lastIndexOf(t[0]);
    },
    starterCode: twoLineStarter,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, t; getline(cin, s); getline(cin, t);\n    size_t pos = s.rfind(t[0]);\n    cout << (pos == string::npos ? -1 : (int)pos);\n    return 0;\n}`
  },
  {
    id: 'pdf-b71-all-occurrence-indices',
    title: 'All Occurrence Indices of a Character',
    statement: 'Given a string and a target character (case-sensitive), print all 0-based indices where the character occurs, separated by spaces. Print -1 if absent.',
    edgeCases: 'Not found; single match; all chars matching; case sensitivity.',
    inputFormat: 'First line: string s\nSecond line: target character',
    outputFormat: 'Print space-separated 0-based indices or -1.',
    sampleInput: 'banana\na',
    explanation: '"a" occurs at indices 1, 3, and 5.',
    hiddenInputs: ['hello\nz', 'aaaa\na', 'hello\nh', 'AbAbA\na', 'mississippi\ns', 'x\nx'],
    solve: (inp) => {
      const [s, t] = inp.split('\n');
      const idx = [];
      for (let i = 0; i < s.length; i++) if (s[i] === t[0]) idx.push(i);
      return idx.length ? idx.join(' ') : '-1';
    },
    starterCode: twoLineStarter,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, t; getline(cin, s); getline(cin, t);\n    bool any = false;\n    for (size_t i = 0; i < s.size(); i++) {\n        if (s[i] == t[0]) { if (any) cout << " "; cout << i; any = true; }\n    }\n    if (!any) cout << -1;\n    return 0;\n}`
  },
  {
    id: 'pdf-b74-count-alpha-digit-special',
    title: 'Count Alphabets, Digits, and Special Characters',
    statement: 'Count how many English letters (a-z, A-Z), digits (0-9), and other characters (special symbols including spaces) appear in a string. Print "<alphabets> <digits> <specials>".',
    edgeCases: 'Only letters; only digits; only symbols; mixed with spaces; single char.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print three space-separated counts.',
    sampleInput: 'abc123!@',
    explanation: '3 alphabets, 3 digits, 2 special characters.',
    hiddenInputs: ['HelloWorld', '98765', '!@#$%', 'a 1 !', 'X', 'C++ 17 Rocks!'],
    solve: (inp) => {
      let a = 0, d = 0, sp = 0;
      for (const c of inp) {
        if (/[a-zA-Z]/.test(c)) a++;
        else if (/[0-9]/.test(c)) d++;
        else sp++;
      }
      return `${a} ${d} ${sp}`;
    },
    solutionCode: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int a = 0, d = 0, sp = 0;\n    for (unsigned char c : s) {\n        if (isalpha(c)) a++; else if (isdigit(c)) d++; else sp++;\n    }\n    cout << a << " " << d << " " << sp;\n    return 0;\n}`
  },
  {
    id: 'pdf-b75-remove-first-occurrence',
    title: 'Remove First Occurrence of a Given Character',
    statement: 'Given a string and a target character (case-sensitive), remove only the first occurrence of that character. Leave the string unchanged if absent.',
    edgeCases: 'Not found; first char; last char; repeated chars; single-char string becoming Empty.',
    inputFormat: 'First line: string s\nSecond line: target character',
    outputFormat: 'Print updated string (or "Empty" if blank).',
    sampleInput: 'banana\na',
    explanation: 'Only the first "a" (at index 1) is removed -> "bnana".',
    hiddenInputs: ['hello\nz', 'hello\nh', 'hello\no', 'aaaa\na', 'x\nx', 'Ababa\na'],
    solve: (inp) => {
      const [s, t] = inp.split('\n');
      const idx = s.indexOf(t[0]);
      if (idx === -1) return s;
      const r = s.slice(0, idx) + s.slice(idx + 1);
      return r || 'Empty';
    },
    starterCode: twoLineStarter,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s, t; getline(cin, s); getline(cin, t);\n    size_t pos = s.find(t[0]);\n    if (pos != string::npos) s.erase(pos, 1);\n    cout << (s.empty() ? "Empty" : s);\n    return 0;\n}`
  },
  {
    id: 'pdf-b77-replace-first-char',
    title: 'Replace First Occurrence of a Character',
    statement: 'Given a string, an old character, and a new character, replace only the first occurrence of old with new (case-sensitive).',
    edgeCases: 'Not found; at index 0; at last index; multiple occurrences; case sensitivity.',
    inputFormat: 'First line: string s\nSecond line: old new (space-separated characters)',
    outputFormat: 'Print updated string.',
    sampleInput: 'banana\na o',
    explanation: 'First "a" becomes "o" -> "bonana".',
    hiddenInputs: ['hello\nz x', 'hello\nh H', 'hello\no !', 'aaaa\na b', 'AbAb\na X', 'code\nd t'],
    solve: (inp) => {
      const [s, pair] = inp.split('\n');
      const [oldC, newC] = pair.trim().split(/\s+/);
      const idx = s.indexOf(oldC);
      return idx === -1 ? s : s.slice(0, idx) + newC + s.slice(idx + 1);
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char oldC, newC; cin >> oldC >> newC;\n    // Write your code here\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char oldC, newC; cin >> oldC >> newC;\n    size_t pos = s.find(oldC);\n    if (pos != string::npos) s[pos] = newC;\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b78-replace-last-char',
    title: 'Replace Last Occurrence of a Character',
    statement: 'Given a string, an old character, and a new character, replace only the last occurrence of old with new (case-sensitive).',
    edgeCases: 'Not found; at index 0; at last index; multiple occurrences; case sensitivity.',
    inputFormat: 'First line: string s\nSecond line: old new',
    outputFormat: 'Print updated string.',
    sampleInput: 'banana\na o',
    explanation: 'Last "a" becomes "o" -> "banano".',
    hiddenInputs: ['hello\nz x', 'hello\nh H', 'hello\nl L', 'aaaa\na b', 'AbAb\nA X', 'code\no a'],
    solve: (inp) => {
      const [s, pair] = inp.split('\n');
      const [oldC, newC] = pair.trim().split(/\s+/);
      const idx = s.lastIndexOf(oldC);
      return idx === -1 ? s : s.slice(0, idx) + newC + s.slice(idx + 1);
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char oldC, newC; cin >> oldC >> newC;\n    // Write your code here\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char oldC, newC; cin >> oldC >> newC;\n    size_t pos = s.rfind(oldC);\n    if (pos != string::npos) s[pos] = newC;\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b79-replace-all-chars',
    title: 'Replace All Occurrences of a Character',
    statement: 'Given a string, an old character, and a new character, replace every occurrence of old with new (case-sensitive).',
    edgeCases: 'Not found; all matching; old == new; case sensitivity; mixed digits.',
    inputFormat: 'First line: string s\nSecond line: old new',
    outputFormat: 'Print updated string.',
    sampleInput: 'banana\na o',
    explanation: 'All "a" become "o" -> "bonono".',
    hiddenInputs: ['hello\nz x', 'aaaa\na b', 'AbAbA\nA X', '121212\n1 9', 'hello\ne e', 'programming\ng G'],
    solve: (inp) => {
      const [s, pair] = inp.split('\n');
      const [oldC, newC] = pair.trim().split(/\s+/);
      return [...s].map((c) => (c === oldC ? newC : c)).join('');
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char oldC, newC; cin >> oldC >> newC;\n    // Write your code here\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char oldC, newC; cin >> oldC >> newC;\n    for (char &c : s) if (c == oldC) c = newC;\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b80-separate-chars-spaces',
    title: 'Separate Individual Characters With Spaces',
    statement: 'Given a string (without spaces), print every character separated by a single space.',
    edgeCases: 'One character; digits; symbols; repeated characters; uppercase/lowercase.',
    inputFormat: 'A single word string.',
    outputFormat: 'Print characters separated by single spaces.',
    sampleInput: 'banana',
    explanation: 'Each character separated by a space: "b a n a n a".',
    hiddenInputs: ['x', '12345', 'C++', 'AbCd', 'zzzz', 'code'],
    solve: (inp) => [...inp.trim()].join(' '),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    for (size_t i = 0; i < s.size(); i++) { if (i) cout << " "; cout << s[i]; }\n    return 0;\n}`
  },
  {
    id: 'pdf-b82-max-occurring-char',
    title: 'Maximum Occurring Character and Its Count',
    difficulty: 'Medium',
    statement: 'Find the character with the highest frequency in a given string (case-sensitive). On ties, pick the character with the smaller ASCII value. Print "<char> <count>".',
    edgeCases: 'All unique (tie); all same; single char; mixed case; digits.',
    inputFormat: 'A single non-empty word string.',
    outputFormat: 'Print "<char> <count>".',
    sampleInput: 'banana',
    explanation: "'a' appears 3 times, the highest frequency.",
    hiddenInputs: ['x', 'zzz', 'cbacba', 'AaAaB', '1122332', 'programming'],
    solve: (inp) => {
      const s = inp.trim();
      const f = {};
      for (const c of s) f[c] = (f[c] || 0) + 1;
      let bestC = '', bestF = 0;
      for (const c of Object.keys(f).sort()) {
        if (f[c] > bestF) { bestF = f[c]; bestC = c; }
      }
      return `${bestC} ${bestF}`;
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    int f[256] = {0};\n    for (unsigned char c : s) f[c]++;\n    int best = 0; char ans = s[0];\n    for (int i = 0; i < 256; i++) if (f[i] > best) { best = f[i]; ans = (char)i; }\n    cout << ans << " " << best;\n    return 0;\n}`
  },
  {
    id: 'pdf-b83-compare-two-strings',
    title: 'Compare Two Strings Lexicographically',
    statement: 'Given two strings s1 and s2 (case-sensitive), compare them lexicographically and print "Equal", "First Greater", or "Second Greater".',
    edgeCases: 'Equal strings; prefix vs longer; case sensitivity ("A" < "a"); digits.',
    inputFormat: 'First line: s1\nSecond line: s2',
    outputFormat: 'Print "Equal", "First Greater", or "Second Greater".',
    sampleInput: 'apple\nbanana',
    explanation: '"banana" is lexicographically greater than "apple".',
    hiddenInputs: ['same\nsame', 'app\napple', 'zebra\napple', 'Apple\napple', '123\n124', 'abc\nab'],
    solve: (inp) => {
      const [a, b] = inp.split('\n');
      if (a === b) return 'Equal';
      return a > b ? 'First Greater' : 'Second Greater';
    },
    starterCode: twoLineStarter,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string a, b; getline(cin, a); getline(cin, b);\n    if (a == b) cout << "Equal";\n    else if (a > b) cout << "First Greater";\n    else cout << "Second Greater";\n    return 0;\n}`
  },
  {
    id: 'pdf-b85-extract-substring',
    title: 'Extract Substring by Start Index and Length',
    statement: 'Given a string s, a 0-based start index, and a length, extract and print that substring. If start is out of range, print "Invalid". Clamp length if it exceeds the end of s.',
    edgeCases: 'start=0; start at last char; length exceeds end; start out of bounds; length=0.',
    inputFormat: 'First line: string s\nSecond line: start length',
    outputFormat: 'Print the extracted substring or "Invalid".',
    sampleInput: 'programming\n3 4',
    explanation: 'Starting at index 3, 4 characters give "gram".',
    hiddenInputs: ['hello\n0 2', 'hello\n4 10', 'hello\n5 2', 'hello\n-1 3', 'abcdef\n2 0', 'x\n0 5'],
    solve: (inp) => {
      const [s, p] = inp.split('\n');
      const [st, len] = p.trim().split(/\s+/).map(Number);
      if (st < 0 || st >= s.length || len < 0) return 'Invalid';
      if (len === 0) return 'Empty';
      return s.slice(st, st + len);
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int st, len; cin >> st >> len;\n    // Write your code here\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int st, len; cin >> st >> len;\n    if (st < 0 || st >= (int)s.size() || len < 0) { cout << "Invalid"; return 0; }\n    if (len == 0) { cout << "Empty"; return 0; }\n    cout << s.substr(st, len);\n    return 0;\n}`
  },
  {
    id: 'pdf-b86-replace-space-special',
    title: 'Replace Spaces With a Given Special Character',
    difficulty: 'Medium',
    statement: 'Given a line of text and a special replacement character, replace every space (" ") in the line with that character.',
    edgeCases: 'No spaces; consecutive spaces; leading/trailing spaces; symbol replacement.',
    inputFormat: 'First line: string s\nSecond line: replacement character',
    outputFormat: 'Print the updated string.',
    sampleInput: 'hello world today\n*',
    explanation: 'Spaces are replaced with "*".',
    hiddenInputs: ['nospace\n#', 'a  b  c\n_', ' hi \n-', 'one two\n@', '   \n$', 'cpp is fast\n%'],
    solve: (inp) => {
      const [s, ch] = inp.split('\n');
      return s.replace(/ /g, ch[0]);
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char ch; cin >> ch;\n    // Write your code here\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    char ch; cin >> ch;\n    for (char &c : s) if (c == ' ') c = ch;\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b87-count-punctuations',
    title: 'Count Punctuation Characters in a String',
    statement: 'Count all ASCII punctuation characters (matching ispunct: ! " # $ % & \' ( ) * + , - . / : ; < = > ? @ [ \\ ] ^ _ ` { | } ~) in the given line.',
    edgeCases: 'No punctuation; only punctuation; spaces (not punctuation); digits/letters.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the punctuation count.',
    sampleInput: 'Hello, world! How are you?',
    explanation: 'Punctuation marks are ",", "!", and "?" -> 3.',
    hiddenInputs: ['plain text only', '!@#$%^&*()', '123 456', 'a.b,c;d:e', '   ', 'C++: fast, safe & fun!'],
    solve: (inp) => [...inp].filter((c) => /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/.test(c)).length,
    solutionCode: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int c = 0; for (unsigned char ch : s) if (ispunct(ch)) c++;\n    cout << c;\n    return 0;\n}`
  },
  {
    id: 'pdf-b88-print-before-newline',
    title: 'Print String Before First Literal \\n Sequence',
    statement: 'Given a single-line string that may contain the two-character escape sequence "\\n" (backslash followed by n), print everything before the first occurrence of "\\n".',
    edgeCases: 'No \\n; \\n at index 0; multiple \\n sequences; spaces before \\n.',
    inputFormat: 'A single line containing text (possibly with literal \\n).',
    outputFormat: 'Print text before the first "\\n" (or "Empty" if at index 0).',
    sampleInput: 'Hello World\\nSecond Line',
    explanation: 'Everything before literal "\\n" is "Hello World".',
    hiddenInputs: ['no newline here', '\\nstart', 'A\\nB\\nC', 'line1 \\nline2', 'only\\n', 'abc'],
    solve: (inp) => {
      const idx = inp.indexOf('\\n');
      if (idx === -1) return inp;
      return idx === 0 ? 'Empty' : inp.slice(0, idx);
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    size_t pos = s.find("\\\\n");\n    if (pos == string::npos) cout << s;\n    else if (pos == 0) cout << "Empty";\n    else cout << s.substr(0, pos);\n    return 0;\n}`
  },
  {
    id: 'pdf-b90-check-only-digits',
    title: 'Check Whether String Contains Only Digits',
    statement: 'Given a string, check whether every character in it is a decimal digit (0-9). Print "YES" if all characters are digits, otherwise "NO".',
    edgeCases: 'Single digit; letters mixed in; negative sign; space inside; all zeros.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "YES" or "NO".',
    sampleInput: '123456',
    explanation: 'All characters are digits 0-9.',
    hiddenInputs: ['12a45', '-123', '0000', '12 34', '7', '98765!'],
    solve: (inp) => (inp.length > 0 && /^[0-9]+$/.test(inp) ? 'YES' : 'NO'),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    if (s.empty()) { cout << "NO"; return 0; }\n    for (char c : s) if (c < '0' || c > '9') { cout << "NO"; return 0; }\n    cout << "YES";\n    return 0;\n}`
  },
  {
    id: 'pdf-b91-split-words-lines',
    title: 'Split String by Spaces (One Word per Line)',
    statement: 'Split a sentence into words separated by whitespace and print each word on its own line.',
    edgeCases: 'One word; multiple spaces; leading/trailing spaces; punctuation attached to words.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print each word on a separate line.',
    sampleInput: 'split this sentence',
    explanation: 'Three words printed on three separate lines.',
    hiddenInputs: ['single', '  extra   spaces  here  ', 'a b c d', 'Hello, World!', '10 20 30', 'one  two'],
    solve: (inp) => inp.trim().split(/\s+/).join('\n'),
    solutionCode: `#include <iostream>\n#include <string>\n#include <sstream>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); bool first = true;\n    while (ss >> w) { if (!first) cout << "\\n"; cout << w; first = false; }\n    return 0;\n}`
  },
  {
    id: 'pdf-b94-first-uppercase-char',
    title: 'Find First Uppercase Character',
    statement: 'Scan a string from left to right and print the first uppercase English letter (A-Z). If none exists, print "None".',
    edgeCases: 'No uppercase; at index 0; at last index; digits/symbols before uppercase.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the first uppercase letter or "None".',
    sampleInput: 'helloWorld',
    explanation: "'W' is the first uppercase letter.",
    hiddenInputs: ['lowercase only', 'Zebra', '1234aB', 'abcX', '!@#Q!@#', 'z'],
    solve: (inp) => {
      const m = inp.match(/[A-Z]/);
      return m ? m[0] : 'None';
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (char c : s) if (c >= 'A' && c <= 'Z') { cout << c; return 0; }\n    cout << "None";\n    return 0;\n}`
  },
  {
    id: 'pdf-b95-freq-sum-square',
    title: 'Square of Sum of Distinct Character Frequencies',
    statement: 'Compute the frequency of each non-space character in the string, sum all those frequencies, and print the square of that sum.',
    edgeCases: 'No spaces; only spaces; single char; repeated chars; mixed case.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the integer square.',
    sampleInput: 'a b c',
    explanation: 'Non-space character count sum is 3; 3 * 3 = 9.',
    hiddenInputs: ['banana', '   ', 'x', 'ab cd ef', '1122', 'Hello World'],
    solve: (inp) => {
      const len = inp.replace(/ /g, '').length;
      return len * len;
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    long long c = 0; for (char ch : s) if (ch != ' ') c++;\n    cout << (c * c);\n    return 0;\n}`
  },
  {
    id: 'pdf-b97-multi-char-replace',
    title: "Multi-Rule Character Replace (digits->'n', 'a'->'b', 'e'->'t')",
    statement: "Transform the input string using these rules simultaneously: every digit (0-9) becomes 'n', every 'a' becomes 'b', and every 'e' becomes 't'. Keep all other characters unchanged.",
    edgeCases: 'No matching chars; only digits; uppercase A/E unchanged; mixed text.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the transformed string.',
    sampleInput: 'a1e2b3',
    explanation: "'a'->'b', '1'->'n', 'e'->'t', '2'->'n', 'b'->'b', '3'->'n' => 'bntnbn'.",
    hiddenInputs: ['xyz', '012345', 'apple', 'A1E2a3e4', 'banana', 'code99'],
    solve: (inp) =>
      [...inp].map((c) => {
        if (c >= '0' && c <= '9') return 'n';
        if (c === 'a') return 'b';
        if (c === 'e') return 't';
        return c;
      }).join(''),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    for (char &c : s) {\n        if (c >= '0' && c <= '9') c = 'n';\n        else if (c == 'a') c = 'b';\n        else if (c == 'e') c = 't';\n    }\n    cout << s;\n    return 0;\n}`
  },
  {
    id: 'pdf-b98-remove-all-dup-chars',
    title: 'Remove All Duplicate Characters (Keep First Order)',
    difficulty: 'Medium',
    statement: 'Remove every repeated character occurrence across the entire string (not just consecutive duplicates), keeping only the first occurrence of each character (case-sensitive).',
    edgeCases: 'All unique; all same; case sensitivity; spaces; single char.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the deduplicated string.',
    sampleInput: 'banana',
    explanation: 'Keeping first occurrences gives "ban".',
    hiddenInputs: ['abcdef', 'zzzzz', 'a', 'AaBbAa', 'programming', 'hello world'],
    solve: (inp) => [...new Set(inp)].join(''),
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    bool seen[256] = {false};\n    for (unsigned char c : s) if (!seen[c]) { seen[c] = true; cout << (char)c; }\n    return 0;\n}`
  },
  {
    id: 'pdf-b99-remove-except-alphabets',
    title: 'Remove Everything Except Alphabets',
    statement: 'Strip all digits, spaces, and punctuation from a given string, keeping only English letters (a-z, A-Z). Print "Empty" if no letters remain.',
    edgeCases: 'Only symbols/digits; only letters; mixed case; spaces.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print only the letters or "Empty".',
    sampleInput: 'h3ll0_w0rld!',
    explanation: 'Only the letters "hllwrld" remain.',
    hiddenInputs: ['12345!@#', 'OnlyLetters', 'C++ 17 is #1!', 'a-b-c-d', '   ', '99Bottles'],
    solve: (inp) => inp.replace(/[^a-zA-Z]/g, '') || 'Empty',
    solutionCode: `#include <iostream>\n#include <string>\n#include <cctype>\nusing namespace std;\nint main() {\n    string s, r = ""; getline(cin, s);\n    for (unsigned char c : s) if (isalpha(c)) r += (char)c;\n    cout << (r.empty() ? "Empty" : r);\n    return 0;\n}`
  },
  {
    id: 'pdf-b100-longest-word-length',
    title: 'Length of the Longest Word in a Sentence',
    statement: 'Given a sentence of space-separated words, find and print the integer length of the longest word.',
    edgeCases: 'Single word; all equal lengths; extra spaces; punctuation inside words.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the longest word length.',
    sampleInput: 'coding challenges are fun',
    explanation: '"challenges" has length 10.',
    hiddenInputs: ['hi', 'cat dog fox', '  alpha   beta  ', 'a bb ccc dddd', 'extraordinary', 'one two six'],
    solve: (inp) => Math.max(...inp.trim().split(/\s+/).map((w) => w.length)),
    solutionCode: `#include <iostream>\n#include <string>\n#include <sstream>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); size_t best = 0;\n    while (ss >> w) best = max(best, w.size());\n    cout << best;\n    return 0;\n}`
  },
  {
    id: 'pdf-b101-shortest-word-length',
    title: 'Length of the Shortest Word in a Sentence',
    statement: 'Given a sentence of space-separated words, find and print the integer length of the shortest word.',
    edgeCases: 'Single word; all equal lengths; extra spaces; one-letter word.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the shortest word length.',
    sampleInput: 'coding challenges are fun',
    explanation: 'Both "are" and "fun" have length 3.',
    hiddenInputs: ['hello', 'cat dog fox', '  a   bb  ccc ', 'programming', 'hi world', 'two four six'],
    solve: (inp) => Math.min(...inp.trim().split(/\s+/).map((w) => w.length)),
    solutionCode: `#include <iostream>\n#include <string>\n#include <sstream>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); size_t best = line.size() + 1;\n    while (ss >> w) best = min(best, w.size());\n    cout << best;\n    return 0;\n}`
  },
  {
    id: 'pdf-b102-char-count-odd-even',
    title: 'Count Total Characters and Check Odd or Even',
    statement: 'Count the total number of characters in a line of text (including spaces) and print "<count> Even" or "<count> Odd".',
    edgeCases: 'Single char; spaces; digits; even/odd lengths.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "<count> Even" or "<count> Odd".',
    sampleInput: 'banana',
    explanation: 'Length is 6, which is Even.',
    hiddenInputs: ['a', 'hello', 'a b', '1234', '   ', 'abcdefg'],
    solve: (inp) => `${inp.length} ${inp.length % 2 === 0 ? 'Even' : 'Odd'}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    int n = s.size();\n    cout << n << " " << (n % 2 == 0 ? "Even" : "Odd");\n    return 0;\n}`
  },
  {
    id: 'pdf-b107-second-largest-word-len',
    title: 'Second Largest Distinct Word Length',
    difficulty: 'Medium',
    statement: 'Given a sentence of space-separated words, find the second largest distinct word length. Print -1 if fewer than two distinct lengths exist.',
    edgeCases: 'Single word; all words same length; duplicate max lengths; extra spaces.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the second largest distinct length or -1.',
    sampleInput: 'one three seven eleven',
    explanation: 'Distinct lengths are 6, 5, 3 -> second largest is 5.',
    hiddenInputs: ['only', 'cat dog fox', 'hello world code', 'a bb ccc ccc', 'ab cdefgh ij', 'aa bb cc'],
    solve: (inp) => {
      const lens = [...new Set(inp.trim().split(/\s+/).map((w) => w.length))].sort((a, b) => b - a);
      return lens.length >= 2 ? lens[1] : -1;
    },
    solutionCode: `#include <iostream>\n#include <string>\n#include <sstream>\n#include <set>\n#include <vector>\nusing namespace std;\nint main() {\n    string line, w; getline(cin, line);\n    stringstream ss(line); set<int> lens;\n    while (ss >> w) lens.insert((int)w.size());\n    if (lens.size() < 2) { cout << -1; return 0; }\n    auto it = lens.rbegin(); ++it;\n    cout << *it;\n    return 0;\n}`
  },
  {
    id: 'pdf-b108-count-age-above-60',
    title: 'Count Senior Citizens (Age Strictly Greater Than 60)',
    difficulty: 'Medium',
    statement: 'Given n passenger records formatted as "<name> <age>" (one per line), count how many people have age strictly greater than 60.',
    edgeCases: 'Age exactly 60 (not counted); all <= 60; all > 60; single record.',
    inputFormat: 'First line: integer n\nNext n lines: name age',
    outputFormat: 'Print the count.',
    constraints: '1 <= n <= 1000',
    sampleInput: '4\nAlice 61\nBob 60\nCarol 75\nDan 45',
    explanation: 'Alice (61) and Carol (75) are strictly older than 60 -> count 2.',
    hiddenInputs: [
      '3\nA 60\nB 59\nC 20',
      '3\nA 61\nB 70\nC 85',
      '1\nElder 90',
      '1\nYouth 18',
      '4\nP 60\nQ 60\nR 61\nS 61',
      '5\nX1 100\nX2 50\nX3 60\nX4 62\nX5 30'
    ],
    solve: (inp) => {
      const lines = inp.trim().split('\n').slice(1);
      return lines.filter((l) => Number(l.trim().split(/\s+/)[1]) > 60).length;
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    int n; cin >> n;\n    // Read name and age for n people\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    int n, c = 0; cin >> n;\n    for (int i = 0; i < n; i++) { string name; int age; cin >> name >> age; if (age > 60) c++; }\n    cout << c;\n    return 0;\n}`
  },
  {
    id: 'pdf-b109-validate-email',
    title: 'Validate an Email Address',
    difficulty: 'Medium',
    statement: 'Check if a given string is a valid basic email address:\n1. No spaces.\n2. Contains exactly one "@".\n3. Non-empty local part before "@".\n4. Domain part after "@" contains at least one ".", does not start or end with ".", and has no "..".\n\nPrint "Valid" or "Invalid".',
    edgeCases: 'Missing @; multiple @; space inside; missing dot in domain; leading/trailing dot; empty local part.',
    inputFormat: 'A single line containing the candidate email string.',
    outputFormat: 'Print "Valid" or "Invalid".',
    sampleInput: 'user@example.com',
    explanation: 'Satisfies all basic email format rules.',
    hiddenInputs: ['plainaddress', 'a@b@c.com', '@example.com', 'user@domain', 'user@.com', 'user name@a.com'],
    solve: (inp) => {
      if (inp.includes(' ')) return 'Invalid';
      const parts = inp.split('@');
      if (parts.length !== 2) return 'Invalid';
      const [local, dom] = parts;
      if (!local || !dom || !dom.includes('.') || dom.startsWith('.') || dom.endsWith('.') || dom.includes('..')) return 'Invalid';
      return 'Valid';
    },
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    if (s.find(' ') != string::npos) { cout << "Invalid"; return 0; }\n    size_t at = s.find('@');\n    if (at == string::npos || s.find('@', at + 1) != string::npos || at == 0) { cout << "Invalid"; return 0; }\n    string dom = s.substr(at + 1);\n    if (dom.empty() || dom.find('.') == string::npos || dom.front() == '.' || dom.back() == '.' || dom.find("..") != string::npos) {\n        cout << "Invalid"; return 0;\n    }\n    cout << "Valid";\n    return 0;\n}`
  },
  {
    id: 'pdf-b110-trim-leading-spaces',
    title: 'Trim Leading Whitespace',
    statement: 'Remove all leading spaces and tabs from the start of a string while keeping trailing spaces intact. Print the result inside square brackets [result].',
    edgeCases: 'No leading spaces; only spaces; leading + trailing spaces; tabs; single char.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "[<trimmed_string>]"',
    sampleInput: '   hello world',
    explanation: 'Leading spaces are removed: "[hello world]".',
    hiddenInputs: ['no leading', '   hello   ', '     ', '\t\ttext', 'a', '  x y'],
    solve: (inp) => `[${inp.replace(/^[ \t]+/g, '')}]`,
    solutionCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s; getline(cin, s);\n    size_t l = 0;\n    while (l < s.size() && (s[l] == ' ' || s[l] == '\\t')) l++;\n    cout << "[" << s.substr(l) << "]";\n    return 0;\n}`
  },
  {
    id: 'pdf-b111-least-frequent-char',
    title: 'Least Frequent Character in a String',
    difficulty: 'Medium',
    statement: 'Find the character with the lowest non-zero frequency in a given string (case-sensitive). On ties, pick the first character that appears in the string with that minimum frequency. Print "<char> <count>".',
    edgeCases: 'All unique (first char wins); all same; single char; mixed case; repeated chars.',
    inputFormat: 'A single non-empty word string.',
    outputFormat: 'Print "<char> <count>".',
    sampleInput: 'banana',
    explanation: "'b' appears 1 time (lowest frequency).",
    hiddenInputs: ['abcdef', 'zzzz', 'x', 'aabbccdd', 'aabbccd', 'programming'],
    solve: (inp) => {
      const s = inp.trim();
      const f = {};
      for (const c of s) f[c] = (f[c] || 0) + 1;
      const mn = Math.min(...Object.values(f));
      for (const c of s) if (f[c] === mn) return `${c} ${mn}`;
    },
    solutionCode: `#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string s; cin >> s;\n    int f[256] = {0};\n    for (unsigned char c : s) f[c]++;\n    int mn = s.size() + 1;\n    for (unsigned char c : s) mn = min(mn, f[c]);\n    for (unsigned char c : s) if (f[c] == mn) { cout << (char)c << " " << mn; return 0; }\n    return 0;\n}`
  },
  {
    id: 'pdf-b114-longest-common-subseq',
    title: 'Longest Common Subsequence Length (LCS)',
    category: 'Dynamic Programming',
    difficulty: 'Medium',
    statement: 'Given two strings s1 and s2, compute the length of their longest common subsequence (characters appearing in the same relative order, not necessarily contiguous).',
    edgeCases: 'No common characters; identical strings; one-char match; repeated characters.',
    inputFormat: 'Two space-separated strings s1 and s2.',
    outputFormat: 'Print the LCS length.',
    constraints: '1 <= s1.length(), s2.length() <= 500',
    sampleInput: 'abcde ace',
    explanation: 'The LCS is "ace" of length 3.',
    hiddenInputs: ['abc def', 'abc abc', 'bl yby', 'aggtab gxtxayb', 'aaaa aa', 'abcdef fedcba'],
    solve: (inp) => {
      const [a, b] = inp.trim().split(/\s+/);
      const m = a.length, n = b.length;
      const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
      for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
          if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;
          else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
      return dp[m][n];
    },
    starterCode: `#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string a, b; cin >> a >> b;\n    // Write your code here\n    return 0;\n}`,
    solutionCode: `#include <iostream>\n#include <string>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    string a, b; cin >> a >> b;\n    int m = a.size(), n = b.size();\n    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n    for (int i = 1; i <= m; i++) {\n        for (int j = 1; j <= n; j++) {\n            if (a[i-1] == b[j-1]) dp[i][j] = dp[i-1][j-1] + 1;\n            else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);\n        }\n    }\n    cout << dp[m][n];\n    return 0;\n}`
  }
];

module.exports = PART_B_SPECS.map(makePdfStrProblem);
