// Core / Interview PS Coding Problems from user prompt
// Each problem has: 1 sample test case, 6 hidden test cases, starterCode, and beginner-friendly solutionCode.

module.exports = [
  {
    id: 'validate-url',
    title: 'Validate a URL',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'You are given a string url. Write a C++ program to check whether the given string is a valid URL or not.\n\nA URL is considered valid if it satisfies ALL of the following conditions:\n1. It must start with either "http://" or "https://".\n2. After the protocol, there must be at least one character.\n3. The URL must contain at least one dot (.) after the protocol.\n4. The dot (.) must not be the last character of the URL.\n5. The URL must not contain any spaces.\n\nPrint "Valid URL" if all conditions are satisfied, otherwise print "Invalid URL".',
    inputFormat: 'A single line containing the URL string.',
    outputFormat: 'Print "Valid URL" or "Invalid URL".',
    constraints: '1 <= url.length() <= 500',
    sample: {
      input: 'https://www.example.com',
      output: 'Valid URL',
      explanation: 'Starts with https://, has characters and dots after the protocol, does not end with a dot, and contains no spaces.'
    },
    hiddenTests: [
      { input: 'http://google.com', output: 'Valid URL' },
      { input: 'www.google.com', output: 'Invalid URL' },
      { input: 'https://example.', output: 'Invalid URL' },
      { input: 'http://my site.com', output: 'Invalid URL' },
      { input: 'https://', output: 'Invalid URL' },
      { input: 'http://sub.domain.org/path', output: 'Valid URL' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string url;
    getline(cin, url);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string url;
    getline(cin, url);

    int start = -1;
    if (url.substr(0, 7) == "http://") {
        start = 7;
    } else if (url.substr(0, 8) == "https://") {
        start = 8;
    }

    if (start == -1 || start >= (int)url.length()) {
        cout << "Invalid URL";
        return 0;
    }

    bool hasDot = false;
    bool hasSpace = false;
    for (int i = start; i < (int)url.length(); i++) {
        if (url[i] == ' ') hasSpace = true;
        if (url[i] == '.') hasDot = true;
    }

    if (hasSpace || !hasDot || url[url.length() - 1] == '.') {
        cout << "Invalid URL";
    } else {
        cout << "Valid URL";
    }
    return 0;
}`
  },
  {
    id: 'adjacent-digit-diff',
    title: 'Count Adjacent Digit Pairs (Diff >= 2)',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'You are given an integer size representing the number of digits and a string inp containing only numeric characters.\n\nWrite a C++ program to count how many adjacent digit pairs in inp have an absolute difference greater than or equal to 2. If the difference between a pair of adjacent digits is less than 2, do not count it.',
    inputFormat: 'First line: integer size.\nSecond line: numeric string inp of length size.',
    outputFormat: 'Print a single integer — the count of valid adjacent pairs.',
    constraints: '1 <= size <= 1000',
    sample: {
      input: '5\n13579',
      output: '4',
      explanation: 'Pairs are (1,3), (3,5), (5,7), (7,9). All 4 have absolute difference 2 >= 2.'
    },
    hiddenTests: [
      { input: '5\n12345', output: '0' },
      { input: '4\n1919', output: '3' },
      { input: '1\n7', output: '0' },
      { input: '6\n246642', output: '4' },
      { input: '5\n00000', output: '0' },
      { input: '6\n908172', output: '5' }
    ],
    starterCode: `#include <iostream>
#include <string>
#include <cmath>
using namespace std;

int main() {
    int size;
    string inp;
    cin >> size >> inp;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <cstdlib>
using namespace std;

int main() {
    int size;
    string inp;
    cin >> size >> inp;

    int count = 0;
    for (int i = 0; i < size - 1; i++) {
        int d1 = inp[i] - '0';
        int d2 = inp[i + 1] - '0';
        if (abs(d1 - d2) >= 2) {
            count++;
        }
    }
    cout << count;
    return 0;
}`
  },
  {
    id: 'mask-email-card',
    title: 'Mask Email Address or Card Number',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'You are given a string representing either an email address (contains "@") or a card number.\n\n- If it is an email address: keep the first character before "@" and the entire domain starting from "@". Replace all other characters before "@" with "*".\n- Otherwise (card number): keep the last 4 digits and all hyphens ("-"). Replace every other character with "*".',
    inputFormat: 'A single line containing an email address or a card number.',
    outputFormat: 'Print the masked string.',
    constraints: '5 <= s.length() <= 100',
    sample: {
      input: 'adele.com@example.com',
      output: 'a********@example.com',
      explanation: 'Email local part "adele.com" has length 9: keep "a" and replace the remaining 8 chars with "*".'
    },
    hiddenTests: [
      { input: '1234-5678-9876-5432', output: '****-****-****-5432' },
      { input: 'john@gmail.com', output: 'j***@gmail.com' },
      { input: 'a@b.com', output: 'a@b.com' },
      { input: '4111-1111-1111-1234', output: '****-****-****-1234' },
      { input: 'alice.smith@company.org', output: 'a**********@company.org' },
      { input: '9876543210', output: '******3210' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    int atPos = s.find('@');
    if (atPos != (int)string::npos) {
        for (int i = 1; i < atPos; i++) {
            s[i] = '*';
        }
    } else {
        int digitsSeen = 0;
        for (int i = (int)s.length() - 1; i >= 0; i--) {
            if (s[i] == '-') continue;
            if (digitsSeen < 4) {
                digitsSeen++;
            } else {
                s[i] = '*';
            }
        }
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'balanced-parentheses',
    title: 'Balanced Parentheses',
    category: 'Stacks',
    difficulty: 'Easy',
    statement:
      'Given a string containing brackets — (), {}, [] — determine whether the brackets are properly balanced.\n\nPrint "Balanced" if every opening bracket is closed by the same type of bracket in the correct order, otherwise print "Not Balanced".',
    inputFormat: 'A single string of brackets.',
    outputFormat: 'Print "Balanced" or "Not Balanced".',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: '{[()]}',
      output: 'Balanced',
      explanation: 'Every opening bracket matches its closing bracket in proper LIFO order.'
    },
    hiddenTests: [
      { input: '()[]{}', output: 'Balanced' },
      { input: '(]', output: 'Not Balanced' },
      { input: '([)]', output: 'Not Balanced' },
      { input: '((()))', output: 'Balanced' },
      { input: '({}', output: 'Not Balanced' },
      { input: '}{', output: 'Not Balanced' }
    ],
    starterCode: `#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <stack>
using namespace std;

int main() {
    string s;
    cin >> s;

    stack<char> st;
    bool ok = true;

    for (int i = 0; i < (int)s.length(); i++) {
        char c = s[i];
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) {
                ok = false;
                break;
            }
            char top = st.top();
            st.pop();
            if ((c == ')' && top != '(') ||
                (c == '}' && top != '{') ||
                (c == ']' && top != '[')) {
                ok = false;
                break;
            }
        }
    }

    if (ok && st.empty()) cout << "Balanced";
    else cout << "Not Balanced";
    return 0;
}`
  },
  {
    id: 'greatest-above-average',
    title: 'Greatest Element and Count Above Average',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'You are given an integer n (size of array) followed by n integers.\n\nFind and print:\n1. The greatest element in the array.\n2. The count of elements strictly greater than the average of the array.\n\nPrint both numbers separated by a single space.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print "<greatest> <count_above_average>".',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '5\n10 20 30 40 50',
      output: '50 2',
      explanation: 'Greatest is 50. Average is 30. Elements strictly greater than 30 are 40 and 50 (count = 2).'
    },
    hiddenTests: [
      { input: '4\n5 5 5 5', output: '5 0' },
      { input: '6\n1 2 3 4 5 6', output: '6 3' },
      { input: '3\n100 10 20', output: '100 1' },
      { input: '5\n-10 -20 -30 -40 -50', output: '-10 2' },
      { input: '1\n42', output: '42 0' },
      { input: '5\n2 4 6 8 100', output: '100 1' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    double sum = 0;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        sum += arr[i];
    }

    int maxVal = arr[0];
    double avg = sum / n;
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (arr[i] > maxVal) maxVal = arr[i];
        if (arr[i] > avg) count++;
    }
    cout << maxVal << " " << count;
    return 0;
}`
  },
  {
    id: 'missing-char-sequence',
    title: 'Missing Character in Sequence',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'You are given a string of consecutive lowercase English letters in alphabetical order with one letter missing.\n\nFind and print the missing letter. If no letter is missing, print "None".',
    inputFormat: 'A single string of lowercase letters in sorted order.',
    outputFormat: 'Print the missing character, or "None".',
    constraints: '2 <= s.length() <= 26',
    sample: {
      input: 'abcdefhijkl',
      output: 'g',
      explanation: 'After f, g is missing before h.'
    },
    hiddenTests: [
      { input: 'abce', output: 'd' },
      { input: 'mnopqrsu', output: 't' },
      { input: 'abcdef', output: 'None' },
      { input: 'xz', output: 'y' },
      { input: 'abcdfgh', output: 'e' },
      { input: 'hjklm', output: 'i' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    for (int i = 0; i < (int)s.length() - 1; i++) {
        if (s[i + 1] - s[i] > 1) {
            cout << (char)(s[i] + 1);
            return 0;
        }
    }
    cout << "None";
    return 0;
}`
  },
  {
    id: 'buy-sell-stock',
    title: 'Best Time to Buy and Sell Stock',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'Given the number of days n and an array of stock prices where prices[i] is the price on day i, find the maximum profit you can achieve by buying on one day and selling on a later day.\n\nIf no profit is possible, print 0.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers (stock prices).',
    outputFormat: 'Print a single integer — maximum profit.',
    constraints: '1 <= n <= 100000',
    sample: {
      input: '6\n7 1 5 3 6 4',
      output: '5',
      explanation: 'Buy on day 2 at price 1 and sell on day 5 at price 6. Profit = 6 - 1 = 5.'
    },
    hiddenTests: [
      { input: '5\n7 6 4 3 1', output: '0' },
      { input: '5\n1 2 3 4 5', output: '4' },
      { input: '6\n2 4 1 7 5 11', output: '10' },
      { input: '1\n5', output: '0' },
      { input: '4\n3 3 3 3', output: '0' },
      { input: '6\n9 2 8 1 6 7', output: '6' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int prices[100005];
    for (int i = 0; i < n; i++) cin >> prices[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int prices[100005];
    for (int i = 0; i < n; i++) cin >> prices[i];

    int minPrice = prices[0];
    int maxProfit = 0;

    for (int i = 1; i < n; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        } else if (prices[i] - minPrice > maxProfit) {
            maxProfit = prices[i] - minPrice;
        }
    }
    cout << maxProfit;
    return 0;
}`
  },
  {
    id: 'reverse-array',
    title: 'Reverse an Array',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'Given an integer n and an array of n integers, reverse the array and print the elements separated by spaces.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the reversed array elements separated by a single space.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '5\n1 2 3 4 5',
      output: '5 4 3 2 1',
      explanation: 'Reversing [1, 2, 3, 4, 5] gives [5, 4, 3, 2, 1].'
    },
    hiddenTests: [
      { input: '4\n10 20 30 40', output: '40 30 20 10' },
      { input: '1\n99', output: '99' },
      { input: '6\n-1 0 5 -3 8 2', output: '2 8 -3 5 0 -1' },
      { input: '3\n7 7 2', output: '2 7 7' },
      { input: '2\n100 200', output: '200 100' },
      { input: '5\n9 8 7 6 5', output: '5 6 7 8 9' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    for (int i = n - 1; i >= 0; i--) {
        cout << arr[i];
        if (i > 0) cout << " ";
    }
    return 0;
}`
  },
  {
    id: 'first-non-repeating',
    title: 'First Non-Repeating Character',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string s, find and print the first character that does not repeat anywhere else in the string. If every character repeats, print "-1".',
    inputFormat: 'A single string s (no spaces).',
    outputFormat: 'Print the first non-repeating character, or "-1".',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: 'swiss',
      output: 'w',
      explanation: "'s' appears 3 times, 'w' appears 1 time and is the first non-repeating character."
    },
    hiddenTests: [
      { input: 'leetcode', output: 'l' },
      { input: 'aabbcc', output: '-1' },
      { input: 'loveleetcode', output: 'v' },
      { input: 'x', output: 'x' },
      { input: 'programming', output: 'p' },
      { input: 'abacabad', output: 'c' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    int freq[256] = {0};
    for (int i = 0; i < (int)s.length(); i++) {
        freq[(unsigned char)s[i]]++;
    }

    for (int i = 0; i < (int)s.length(); i++) {
        if (freq[(unsigned char)s[i]] == 1) {
            cout << s[i];
            return 0;
        }
    }
    cout << "-1";
    return 0;
}`
  },
  {
    id: 'mirror-words-check',
    title: 'Mirror Words Check',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given two words, check whether the second word is the exact reverse (mirror) of the first word (case-insensitive).\n\nPrint "Mirror Words" if yes, otherwise print "Not Mirror Words".',
    inputFormat: 'Two space-separated words w1 and w2.',
    outputFormat: 'Print "Mirror Words" or "Not Mirror Words".',
    constraints: '1 <= w1.length(), w2.length() <= 100',
    sample: {
      input: 'stop pots',
      output: 'Mirror Words',
      explanation: 'Reversing "stop" gives "pots".'
    },
    hiddenTests: [
      { input: 'stressed desserts', output: 'Mirror Words' },
      { input: 'hello world', output: 'Not Mirror Words' },
      { input: 'Live evil', output: 'Mirror Words' },
      { input: 'abc cbd', output: 'Not Mirror Words' },
      { input: 'madam madam', output: 'Mirror Words' },
      { input: 'cat act', output: 'Not Mirror Words' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string w1, w2;
    cin >> w1 >> w2;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string w1, w2;
    cin >> w1 >> w2;

    if (w1.length() != w2.length()) {
        cout << "Not Mirror Words";
        return 0;
    }

    int n = w1.length();
    bool ok = true;
    for (int i = 0; i < n; i++) {
        if (tolower(w1[i]) != tolower(w2[n - 1 - i])) {
            ok = false;
            break;
        }
    }

    if (ok) cout << "Mirror Words";
    else cout << "Not Mirror Words";
    return 0;
}`
  },
  {
    id: 'frog-jump-game',
    title: 'Frog Jump Game (Minimum Energy)',
    category: 'Dynamic Programming',
    difficulty: 'Medium',
    statement:
      'A frog wants to jump from stone 0 to stone n-1. Given an array height of size n, the frog can jump either 1 step or 2 steps forward.\n\nThe energy cost of jumping from stone i to stone j is |height[i] - height[j]|.\nFind the minimum total energy required to reach the last stone.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers (heights).',
    outputFormat: 'Print the minimum total energy.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '4\n10 20 30 10',
      output: '20',
      explanation: 'Optimal path: 0 -> 1 -> 3: |10-20| + |20-10| = 10 + 10 = 20.'
    },
    hiddenTests: [
      { input: '6\n30 10 60 10 60 50', output: '40' },
      { input: '2\n10 50', output: '40' },
      { input: '1\n15', output: '0' },
      { input: '5\n10 10 10 10 10', output: '0' },
      { input: '4\n10 30 40 20', output: '30' },
      { input: '5\n5 100 10 100 15', output: '10' }
    ],
    starterCode: `#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    int n;
    cin >> n;
    int h[1005];
    for (int i = 0; i < n; i++) cin >> h[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <cstdlib>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    int h[1005], dp[1005];
    for (int i = 0; i < n; i++) cin >> h[i];

    dp[0] = 0;
    for (int i = 1; i < n; i++) {
        int one = dp[i - 1] + abs(h[i] - h[i - 1]);
        int two = one;
        if (i >= 2) {
            two = dp[i - 2] + abs(h[i] - h[i - 2]);
        }
        dp[i] = min(one, two);
    }
    cout << dp[n - 1];
    return 0;
}`
  },
  {
    id: 'digits-to-words-in-sentence',
    title: 'Convert Digits in Sentence to Words',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a line of text containing words and numbers, replace every digit character (0-9) with its English word (zero, one, two, ..., nine).\n\nWhen two digits appear consecutively, put a single space between their English words.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the updated sentence with every digit converted to its English word.',
    constraints: '1 <= line.length() <= 500',
    sample: {
      input: 'time is 15 pm',
      output: 'time is one five pm',
      explanation: '1 becomes "one" and 5 becomes "five", separated by a space.'
    },
    hiddenTests: [
      { input: 'room 101 open', output: 'room one zero one open' },
      { input: 'meet at 9 am', output: 'meet at nine am' },
      { input: 'no digits here', output: 'no digits here' },
      { input: 'code 2468', output: 'code two four six eight' },
      { input: '0 7 3', output: 'zero seven three' },
      { input: 'year 2026 rocks', output: 'year two zero two six rocks' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    string words[10] = {
        "zero", "one", "two", "three", "four",
        "five", "six", "seven", "eight", "nine"
    };

    string out = "";
    for (int i = 0; i < (int)line.length(); i++) {
        if (line[i] >= '0' && line[i] <= '9') {
            if (i > 0 && line[i - 1] >= '0' && line[i - 1] <= '9') {
                out += ' ';
            }
            out += words[line[i] - '0'];
        } else {
            out += line[i];
        }
    }
    cout << out;
    return 0;
}`
  },
  {
    id: 'max-sum-non-adjacent',
    title: 'Maximum Sum of Non-Adjacent Elements',
    category: 'Dynamic Programming',
    difficulty: 'Medium',
    statement:
      'Given an integer n and an array of n non-negative integers, find the maximum possible sum of elements such that no two selected elements are adjacent in the array.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the maximum non-adjacent sum.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '4\n2 1 4 9',
      output: '11',
      explanation: 'Pick 2 and 9 (non-adjacent): 2 + 9 = 11.'
    },
    hiddenTests: [
      { input: '5\n5 5 10 100 10', output: '105' },
      { input: '3\n1 2 3', output: '4' },
      { input: '1\n7', output: '7' },
      { input: '4\n3 2 5 10', output: '13' },
      { input: '6\n4 1 1 9 1 8', output: '21' },
      { input: '2\n10 20', output: '20' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int incl = arr[0];
    int excl = 0;
    for (int i = 1; i < n; i++) {
        int newIncl = excl + arr[i];
        int newExcl = max(incl, excl);
        incl = newIncl;
        excl = newExcl;
    }
    cout << max(incl, excl);
    return 0;
}`
  },
  {
    id: 'longest-prefix-and-suffix',
    title: 'Longest Common Prefix and Suffix',
    category: 'Strings',
    difficulty: 'Medium',
    statement:
      'Given two words w1 and w2, find their longest common prefix and their longest common suffix.\n\n- If both exist, print "<prefix> <suffix>".\n- If only prefix exists, print "<prefix>".\n- If only suffix exists, print "<suffix>".\n- If neither exists, print "None".',
    inputFormat: 'Two space-separated words w1 and w2.',
    outputFormat: 'Print prefix and/or suffix separated by a space, or "None".',
    constraints: '1 <= w1.length(), w2.length() <= 200',
    sample: {
      input: 'intelligent internet',
      output: 'inte t',
      explanation: 'Common prefix is "inte" and common suffix is "t".'
    },
    hiddenTests: [
      { input: 'walking talking', output: 'alking' },
      { input: 'prefix prepare', output: 'pre' },
      { input: 'hello world', output: 'None' },
      { input: 'coding coding', output: 'coding coding' },
      { input: 'running jumping', output: 'ing' },
      { input: 'abcxyz abcpqz', output: 'abc z' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string w1, w2;
    cin >> w1 >> w2;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string w1, w2;
    cin >> w1 >> w2;

    int minLen = min(w1.length(), w2.length());

    string prefix = "";
    for (int i = 0; i < minLen; i++) {
        if (w1[i] == w2[i]) prefix += w1[i];
        else break;
    }

    string suffix = "";
    int i = w1.length() - 1;
    int j = w2.length() - 1;
    while (i >= 0 && j >= 0 && w1[i] == w2[j]) {
        suffix = w1[i] + suffix;
        i--;
        j--;
    }

    if (!prefix.empty() && !suffix.empty()) cout << prefix << " " << suffix;
    else if (!prefix.empty()) cout << prefix;
    else if (!suffix.empty()) cout << suffix;
    else cout << "None";
    return 0;
}`
  },
  {
    id: 'leader-elements',
    title: 'Leader Elements in an Array',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'An element is called a leader if it is greater than all the elements to its right side. The rightmost element is always a leader.\n\nGiven n and an array of n integers, print all leader elements in the order they appear from left to right.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print leader elements separated by a single space.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '4\n10 8 9 6',
      output: '10 9 6',
      explanation: '10 > {8,9,6}, 9 > {6}, and 6 is the last element.'
    },
    hiddenTests: [
      { input: '6\n16 17 4 3 5 2', output: '17 5 2' },
      { input: '5\n1 2 3 4 5', output: '5' },
      { input: '5\n5 4 3 2 1', output: '5 4 3 2 1' },
      { input: '1\n42', output: '42' },
      { input: '4\n10 10 10 10', output: '10' },
      { input: '5\n20 15 18 7 12', output: '20 18 12' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int leaders[1005];
    int count = 0;
    int maxRight = arr[n - 1];
    leaders[count++] = maxRight;

    for (int i = n - 2; i >= 0; i--) {
        if (arr[i] > maxRight) {
            maxRight = arr[i];
            leaders[count++] = maxRight;
        }
    }

    for (int i = count - 1; i >= 0; i--) {
        cout << leaders[i];
        if (i > 0) cout << " ";
    }
    return 0;
}`
  },
  {
    id: 'jump-game-2',
    title: 'Jump Game II (Minimum Jumps)',
    category: 'Greedy',
    difficulty: 'Medium',
    statement:
      'You are given an integer n and an array nums of length n where nums[i] represents the maximum jump length from index i.\n\nReturn the minimum number of jumps required to reach the last index (index n-1). You may assume you can always reach the last index.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the minimum number of jumps.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '5\n2 3 1 1 4',
      output: '2',
      explanation: 'Jump 1 step from index 0 to 1, then 3 steps to index 4.'
    },
    hiddenTests: [
      { input: '5\n2 3 0 1 4', output: '2' },
      { input: '1\n0', output: '0' },
      { input: '4\n1 1 1 1', output: '3' },
      { input: '6\n5 1 1 1 1 1', output: '1' },
      { input: '7\n1 2 1 1 1 2 1', output: '5' },
      { input: '6\n2 1 3 1 1 4', output: '2' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int nums[1005];
    for (int i = 0; i < n; i++) cin >> nums[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    int nums[1005];
    for (int i = 0; i < n; i++) cin >> nums[i];

    int jumps = 0;
    int currentEnd = 0;
    int farthest = 0;

    for (int i = 0; i < n - 1; i++) {
        farthest = max(farthest, i + nums[i]);
        if (i == currentEnd) {
            jumps++;
            currentEnd = farthest;
        }
    }
    cout << jumps;
    return 0;
}`
  },
  {
    id: 'validate-ip-address',
    title: 'Validate IPv4 or IPv6 Address',
    category: 'Strings',
    difficulty: 'Medium',
    statement:
      'Given a string queryIP, check whether it is a valid "IPv4", "IPv6", or "Invalid" address.\n\nIPv4 rules:\n- Exactly 4 parts separated by "."\n- Each part is a number from 0 to 255\n- No empty part, no non-digit characters, no leading zeros (e.g., "01" is invalid; "0" is valid).\n\nIPv6 rules:\n- Exactly 8 parts separated by ":"\n- Each part has 1 to 4 hexadecimal characters (0-9, a-f, A-F).',
    inputFormat: 'A single string representing an IP address.',
    outputFormat: 'Print "IPv4", "IPv6", or "Invalid".',
    constraints: '1 <= s.length() <= 100',
    sample: {
      input: '192.168.1.1',
      output: 'IPv4',
      explanation: '4 valid parts separated by dots, each between 0 and 255 with no leading zeros.'
    },
    hiddenTests: [
      { input: '2001:0db8:85a3:0000:0000:8a2e:0370:7334', output: 'IPv6' },
      { input: '2001:db8:85a3::8a2e:370:7334', output: 'Invalid' },
      { input: '256.256.256.256', output: 'Invalid' },
      { input: '172.16.01.1', output: 'Invalid' },
      { input: '0.0.0.0', output: 'IPv4' },
      { input: '2001:0db8:85a3:0:0:8A2E:0370:733g', output: 'Invalid' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string ip;
    cin >> ip;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <vector>
#include <cctype>
using namespace std;

vector<string> split(const string& s, char delim) {
    vector<string> parts;
    string cur = "";
    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] == delim) {
            parts.push_back(cur);
            cur = "";
        } else {
            cur += s[i];
        }
    }
    parts.push_back(cur);
    return parts;
}

bool isIPv4(const string& s) {
    vector<string> parts = split(s, '.');
    if (parts.size() != 4) return false;
    for (int i = 0; i < 4; i++) {
        string p = parts[i];
        if (p.empty() || p.length() > 3) return false;
        if (p.length() > 1 && p[0] == '0') return false;
        int val = 0;
        for (int j = 0; j < (int)p.length(); j++) {
            if (!isdigit(p[j])) return false;
            val = val * 10 + (p[j] - '0');
        }
        if (val > 255) return false;
    }
    return true;
}

bool isIPv6(const string& s) {
    vector<string> parts = split(s, ':');
    if (parts.size() != 8) return false;
    for (int i = 0; i < 8; i++) {
        string p = parts[i];
        if (p.empty() || p.length() > 4) return false;
        for (int j = 0; j < (int)p.length(); j++) {
            char c = p[j];
            bool ok = (c >= '0' && c <= '9') ||
                      (c >= 'a' && c <= 'f') ||
                      (c >= 'A' && c <= 'F');
            if (!ok) return false;
        }
    }
    return true;
}

int main() {
    string ip;
    cin >> ip;

    if (ip.find('.') != string::npos && ip.find(':') == string::npos) {
        cout << (isIPv4(ip) ? "IPv4" : "Invalid");
    } else if (ip.find(':') != string::npos && ip.find('.') == string::npos) {
        cout << (isIPv6(ip) ? "IPv6" : "Invalid");
    } else {
        cout << "Invalid";
    }
    return 0;
}`
  },
  {
    id: 'check-subsequence-yes-no',
    title: 'Check Subsequence (Yes / No)',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given two strings word1 and word2, check whether word1 is a subsequence of word2.\n\nPrint "Yes" if it is, otherwise print "No".',
    inputFormat: 'Two space-separated strings word1 and word2.',
    outputFormat: 'Print "Yes" or "No".',
    constraints: '1 <= word1.length(), word2.length() <= 1000',
    sample: {
      input: 'ace abcde',
      output: 'Yes',
      explanation: 'a, c, e appear in abcde in the same relative order.'
    },
    hiddenTests: [
      { input: 'bat table', output: 'No' },
      { input: 'apl apple', output: 'Yes' },
      { input: 'axc ahbgdc', output: 'No' },
      { input: 'abc abc', output: 'Yes' },
      { input: 'z abcde', output: 'No' },
      { input: 'gfg geeksforgeeks', output: 'Yes' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string word1, word2;
    cin >> word1 >> word2;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string word1, word2;
    cin >> word1 >> word2;

    int i = 0, j = 0;
    while (i < (int)word1.length() && j < (int)word2.length()) {
        if (word1[i] == word2[j]) i++;
        j++;
    }

    if (i == (int)word1.length()) cout << "Yes";
    else cout << "No";
    return 0;
}`
  },
  {
    id: 'extract-palindrome-words',
    title: 'Extract Palindrome Words from a Line',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Input a string line and extract all palindrome words present in the line (ignore punctuation attached to words, and compare case-insensitively).\n\nKeep the original casing of each palindrome word and print the result formatted as a list: [word1, word2, ...]. If none are found, print [].',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the list of palindrome words like [Madam, Arora, level].',
    constraints: '1 <= line.length() <= 500',
    sample: {
      input: 'Madam Arora teaches malayalam, level civic stats.',
      output: '[Madam, Arora, malayalam, level, civic, stats]',
      explanation: 'All six listed words read the same forward and backward ignoring case.'
    },
    hiddenTests: [
      { input: 'Hello world! this is a test.', output: '[a]' },
      { input: 'No lemons no melon', output: '[]' },
      { input: 'Racecar and Kayak are cool.', output: '[Racecar, Kayak]' },
      { input: 'noon, refer, radar!', output: '[noon, refer, radar]' },
      { input: 'programming is fun', output: '[]' },
      { input: 'Anna went to see Bob.', output: '[Anna, Bob]' }
    ],
    starterCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <vector>
#include <cctype>
using namespace std;

bool isPal(const string& w) {
    if (w.empty()) return false;
    int l = 0, r = w.length() - 1;
    while (l < r) {
        if (tolower(w[l]) != tolower(w[r])) return false;
        l++;
        r--;
    }
    return true;
}

int main() {
    string line;
    getline(cin, line);

    vector<string> pals;
    string word = "";
    for (int i = 0; i <= (int)line.length(); i++) {
        if (i < (int)line.length() && isalpha(line[i])) {
            word += line[i];
        } else {
            if (!word.empty()) {
                if (isPal(word)) pals.push_back(word);
                word = "";
            }
        }
    }

    cout << "[";
    for (int i = 0; i < (int)pals.size(); i++) {
        cout << pals[i];
        if (i < (int)pals.size() - 1) cout << ", ";
    }
    cout << "]";
    return 0;
}`
  },
  {
    id: 'array-sum-except-self',
    title: 'Sum of Array Elements Except Self',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'Given an integer n and an array of n integers, replace each element with the sum of all other elements in the array (excluding itself).',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the resulting array elements separated by a single space.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '4\n1 2 3 4',
      output: '9 8 7 6',
      explanation: 'Total sum is 10. Subtracting each element gives 9, 8, 7, 6.'
    },
    hiddenTests: [
      { input: '3\n10 20 30', output: '50 40 30' },
      { input: '5\n5 5 5 5 5', output: '20 20 20 20 20' },
      { input: '1\n9', output: '0' },
      { input: '4\n-1 2 -3 4', output: '3 0 5 -2' },
      { input: '2\n100 200', output: '200 100' },
      { input: '5\n0 1 2 3 4', output: '10 9 8 7 6' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    int total = 0;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        total += arr[i];
    }

    for (int i = 0; i < n; i++) {
        cout << (total - arr[i]);
        if (i < n - 1) cout << " ";
    }
    return 0;
}`
  },
  {
    id: 'convert-camelcase',
    title: 'Convert Sentence to CamelCase',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a sentence of words separated by spaces, convert it into lower camelCase: the first word is all lowercase, and each subsequent word starts with an uppercase letter followed by lowercase letters, with all spaces removed.',
    inputFormat: 'A single line containing space-separated words.',
    outputFormat: 'Print the camelCase string.',
    constraints: '1 <= line.length() <= 500',
    sample: {
      input: 'hello world program',
      output: 'helloWorldProgram',
      explanation: 'First word lowercase, next words capitalized, spaces removed.'
    },
    hiddenTests: [
      { input: 'I love Cpp coding', output: 'iLoveCppCoding' },
      { input: 'SINGLE', output: 'single' },
      { input: 'convert THIS to camel', output: 'convertThisToCamel' },
      { input: 'a b c d', output: 'aBCD' },
      { input: 'data structures and algorithms', output: 'dataStructuresAndAlgorithms' },
      { input: '  extra   spaces  here ', output: 'extraSpacesHere' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    string res = "";
    bool newWord = false;
    bool firstWordStarted = false;

    for (int i = 0; i < (int)line.length(); i++) {
        if (line[i] == ' ') {
            if (firstWordStarted) newWord = true;
        } else {
            if (!firstWordStarted) {
                res += (char)tolower(line[i]);
                firstWordStarted = true;
            } else if (newWord) {
                res += (char)toupper(line[i]);
                newWord = false;
            } else {
                res += (char)tolower(line[i]);
            }
        }
    }
    cout << res;
    return 0;
}`
  },
  {
    id: 'longest-palindrome-substring',
    title: 'Longest Palindromic Substring',
    category: 'Strings',
    difficulty: 'Medium',
    statement:
      'Given a string s, find and print the longest substring that is a palindrome. If multiple palindromic substrings share the maximum length, print the first one that appears.',
    inputFormat: 'A single string s (no spaces).',
    outputFormat: 'Print the longest palindromic substring.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'babad',
      output: 'bab',
      explanation: 'Both "bab" and "aba" have length 3; "bab" appears first.'
    },
    hiddenTests: [
      { input: 'cbbd', output: 'bb' },
      { input: 'racecar', output: 'racecar' },
      { input: 'abcdef', output: 'a' },
      { input: 'forgeeksskeegfor', output: 'geeksskeeg' },
      { input: 'abacdfgdcaba', output: 'aba' },
      { input: 'aaaa', output: 'aaaa' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    int n = s.length();
    int bestStart = 0, bestLen = 1;

    for (int center = 0; center < n; center++) {
        // Odd length
        int l = center, r = center;
        while (l >= 0 && r < n && s[l] == s[r]) {
            if (r - l + 1 > bestLen) {
                bestStart = l;
                bestLen = r - l + 1;
            }
            l--;
            r++;
        }
        // Even length
        l = center;
        r = center + 1;
        while (l >= 0 && r < n && s[l] == s[r]) {
            if (r - l + 1 > bestLen) {
                bestStart = l;
                bestLen = r - l + 1;
            }
            l--;
            r++;
        }
    }

    cout << s.substr(bestStart, bestLen);
    return 0;
}`
  },
  {
    id: 'reverse-every-k-elements',
    title: 'Reverse Every Consecutive k Elements',
    category: 'Arrays',
    difficulty: 'Medium',
    statement:
      'Given an integer n, an integer k, and an array of n elements, reverse every consecutive group of k elements in the array. If fewer than k elements remain at the end, reverse all remaining elements.',
    inputFormat: 'First line: integers n and k.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the modified array separated by a single space.',
    constraints: '1 <= n <= 1000, 1 <= k <= n',
    sample: {
      input: '6 3\n1 2 3 4 5 6',
      output: '3 2 1 6 5 4',
      explanation: 'Groups of 3 are [1,2,3] -> [3,2,1] and [4,5,6] -> [6,5,4].'
    },
    hiddenTests: [
      { input: '5 2\n1 2 3 4 5', output: '2 1 4 3 5' },
      { input: '7 3\n10 20 30 40 50 60 70', output: '30 20 10 60 50 40 70' },
      { input: '4 1\n9 8 7 6', output: '9 8 7 6' },
      { input: '4 4\n1 2 3 4', output: '4 3 2 1' },
      { input: '8 3\n1 2 3 4 5 6 7 8', output: '3 2 1 6 5 4 8 7' },
      { input: '3 2\n5 6 7', output: '6 5 7' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    for (int i = 0; i < n; i += k) {
        int l = i;
        int r = min(i + k - 1, n - 1);
        while (l < r) {
            swap(arr[l], arr[r]);
            l++;
            r--;
        }
    }

    for (int i = 0; i < n; i++) {
        cout << arr[i];
        if (i < n - 1) cout << " ";
    }
    return 0;
}`
  },
  {
    id: 'sum-even-at-even-pos',
    title: 'Sum of Even Digits at Even Positions',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a numeric string, find the sum of all even digits that appear at even positions (using 1-based indexing: 2nd, 4th, 6th, ... digit).',
    inputFormat: 'A single string containing digits.',
    outputFormat: 'Print the sum as an integer.',
    constraints: '1 <= s.length() <= 100',
    sample: {
      input: '1234',
      output: '6',
      explanation: 'Even positions (1-based) are index 1 (digit 2) and index 3 (digit 4). Both are even, sum = 2 + 4 = 6.'
    },
    hiddenTests: [
      { input: '2468', output: '12' },
      { input: '1357', output: '0' },
      { input: '82946', output: '6' },
      { input: '1', output: '0' },
      { input: '90817263', output: '2' },
      { input: '543218', output: '14' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    int sum = 0;
    for (int i = 1; i < (int)s.length(); i += 2) {
        int d = s[i] - '0';
        if (d % 2 == 0) sum += d;
    }
    cout << sum;
    return 0;
}`
  },
  {
    id: 'subarray-given-sum',
    title: 'Subarray with Given Sum',
    category: 'Arrays',
    difficulty: 'Medium',
    statement:
      'Given an array of n non-negative integers and a target sum, find the first contiguous subarray whose elements add up to target.\n\nPrint its 1-based start and end indices separated by a space. If no such subarray exists, print "-1".',
    inputFormat: 'First line: integers n and target.\nSecond line: n space-separated non-negative integers.',
    outputFormat: 'Print "<start> <end>" (1-based) or "-1".',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '5 12\n1 2 3 7 5',
      output: '2 4',
      explanation: 'Elements at 1-based positions 2 to 4 are 2 + 3 + 7 = 12.'
    },
    hiddenTests: [
      { input: '10 15\n1 2 3 4 5 6 7 8 9 10', output: '1 5' },
      { input: '4 100\n1 2 3 4', output: '-1' },
      { input: '5 5\n1 2 5 3 4', output: '3 3' },
      { input: '4 9\n2 3 4 5', output: '1 3' },
      { input: '5 10\n2 2 2 2 2', output: '1 5' },
      { input: '3 0\n1 2 3', output: '-1' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, target;
    cin >> n >> target;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int l = 0, sum = 0;
    for (int r = 0; r < n; r++) {
        sum += arr[r];
        while (sum > target && l < r) {
            sum -= arr[l];
            l++;
        }
        if (sum == target) {
            cout << (l + 1) << " " << (r + 1);
            return 0;
        }
    }
    cout << "-1";
    return 0;
}`
  },
  {
    id: 'remove-consecutive-duplicates',
    title: 'Remove Consecutive Duplicates in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string s, remove all consecutive duplicate characters so that no two adjacent characters are identical.',
    inputFormat: 'A single string s.',
    outputFormat: 'Print the string after removing consecutive duplicates.',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: 'aabbccdd',
      output: 'abcd',
      explanation: 'Each run of identical adjacent characters is reduced to one character.'
    },
    hiddenTests: [
      { input: 'aaabbbcca', output: 'abca' },
      { input: 'hello', output: 'helo' },
      { input: 'zzzzz', output: 'z' },
      { input: 'abcde', output: 'abcde' },
      { input: '11223311', output: '1231' },
      { input: 'Mississippi', output: 'Misisipi' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    string res = "";
    res += s[0];
    for (int i = 1; i < (int)s.length(); i++) {
        if (s[i] != s[i - 1]) {
            res += s[i];
        }
    }
    cout << res;
    return 0;
}`
  },
  {
    id: 'first-duplicate-index',
    title: 'Index of First Duplicate Element',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'Given an integer n and an array of n integers, find the 0-based index of the first element that repeats (the element whose first occurrence index is smallest among all elements that appear more than once).\n\nIf no duplicate exists, print "-1".',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the 0-based index of the first duplicate element, or "-1".',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '6\n10 5 3 4 3 5',
      output: '1',
      explanation: 'Both 5 (first at index 1) and 3 (first at index 2) repeat. 5 has the smaller first index: 1.'
    },
    hiddenTests: [
      { input: '5\n1 2 3 4 5', output: '-1' },
      { input: '4\n7 7 8 8', output: '0' },
      { input: '5\n1 2 3 2 1', output: '0' },
      { input: '6\n4 9 2 8 2 6', output: '2' },
      { input: '1\n10', output: '-1' },
      { input: '5\n9 4 1 6 1', output: '2' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] == arr[j]) {
                cout << i;
                return 0;
            }
        }
    }
    cout << "-1";
    return 0;
}`
  },
  {
    id: 'decode-run-length',
    title: 'Decode Encoded String (Run-Length Decoding)',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given an encoded string where each character is followed by a positive integer indicating how many times it repeats, print the decoded string.',
    inputFormat: 'A single encoded string (e.g., a3b2c1).',
    outputFormat: 'Print the decoded string.',
    constraints: '2 <= s.length() <= 200',
    sample: {
      input: 'a3b2c1',
      output: 'aaabbc',
      explanation: 'a repeated 3 times, b repeated 2 times, c repeated 1 time.'
    },
    hiddenTests: [
      { input: 'x4y1z2', output: 'xxxxyzz' },
      { input: 'a10b2', output: 'aaaaaaaaaabb' },
      { input: 'm1', output: 'm' },
      { input: 'p3q3', output: 'pppqqq' },
      { input: 'h1e1l2o1', output: 'hello' },
      { input: 'A2b3C1', output: 'AAbbbC' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

int main() {
    string s;
    cin >> s;

    string out = "";
    int i = 0;
    while (i < (int)s.length()) {
        char ch = s[i++];
        int num = 0;
        while (i < (int)s.length() && isdigit(s[i])) {
            num = num * 10 + (s[i] - '0');
            i++;
        }
        for (int k = 0; k < num; k++) out += ch;
    }
    cout << out;
    return 0;
}`
  },
  {
    id: 'string-compression',
    title: 'String Compression (Run-Length Encoding)',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string s, compress it by replacing each consecutive run of identical characters with the character followed by its count.',
    inputFormat: 'A single string s.',
    outputFormat: 'Print the compressed string.',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: 'aaabbc',
      output: 'a3b2c1',
      explanation: '3 a\'s, 2 b\'s, and 1 c.'
    },
    hiddenTests: [
      { input: 'aabcccccaaa', output: 'a2b1c5a3' },
      { input: 'abc', output: 'a1b1c1' },
      { input: 'zzzz', output: 'z4' },
      { input: 'x', output: 'x1' },
      { input: 'aabbccaa', output: 'a2b2c2a2' },
      { input: 'HHHeeelloo', output: 'H3e3l2o2' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    cin >> s;

    string out = "";
    int i = 0;
    while (i < (int)s.length()) {
        int count = 1;
        while (i + 1 < (int)s.length() && s[i] == s[i + 1]) {
            count++;
            i++;
        }
        out += s[i];
        out += to_string(count);
        i++;
    }
    cout << out;
    return 0;
}`
  },
  {
    id: 'max-difference-array',
    title: 'Maximum Difference Between Any Two Elements',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'Given an integer n and an array of n integers, find the maximum absolute difference between any two elements in the array (i.e. max element - min element).',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the maximum difference.',
    constraints: '2 <= n <= 1000',
    sample: {
      input: '4\n10 20 3 2',
      output: '18',
      explanation: 'Maximum element is 20, minimum element is 2. Difference = 20 - 2 = 18.'
    },
    hiddenTests: [
      { input: '5\n5 5 5 5 5', output: '0' },
      { input: '5\n-10 0 10 20 -5', output: '30' },
      { input: '2\n100 1', output: '99' },
      { input: '6\n1 9 2 8 3 7', output: '8' },
      { input: '4\n-5 -20 -3 -1', output: '19' },
      { input: '3\n15 4 9', output: '11' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int mn = arr[0], mx = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < mn) mn = arr[i];
        if (arr[i] > mx) mx = arr[i];
    }
    cout << (mx - mn);
    return 0;
}`
  },
  {
    id: 'equal-subset-sum-partition',
    title: 'Equal Subset Sum Partition',
    category: 'Dynamic Programming',
    difficulty: 'Medium',
    statement:
      'Given an array of n positive integers, check whether it can be partitioned into two subsets with equal sum.\n\nPrint "YES" if possible, otherwise print "NO".',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated positive integers.',
    outputFormat: 'Print "YES" or "NO".',
    constraints: '1 <= n <= 100, sum <= 10000',
    sample: {
      input: '4\n1 5 11 5',
      output: 'YES',
      explanation: 'Subsets {1, 5, 5} and {11} both sum to 11.'
    },
    hiddenTests: [
      { input: '4\n1 2 3 5', output: 'NO' },
      { input: '3\n2 2 4', output: 'YES' },
      { input: '5\n3 1 1 2 2', output: 'NO' },
      { input: '4\n10 20 15 15', output: 'YES' },
      { input: '1\n4', output: 'NO' },
      { input: '6\n1 2 3 4 5 5', output: 'YES' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[105];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[105];
    int total = 0;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
        total += arr[i];
    }

    if (total % 2 != 0) {
        cout << "NO";
        return 0;
    }

    int target = total / 2;
    bool dp[10005] = {false};
    dp[0] = true;

    for (int i = 0; i < n; i++) {
        for (int s = target; s >= arr[i]; s--) {
            if (dp[s - arr[i]]) dp[s] = true;
        }
    }

    cout << (dp[target] ? "YES" : "NO");
    return 0;
}`
  },
  {
    id: 'safe-house-distance',
    title: 'Safe House Distance',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'You are given a binary array representing houses where 1 means a safe house and 0 means an empty plot.\n\nFind the maximum number of consecutive empty plots (0s) strictly between two safe houses (1s). If there are fewer than two safe houses, print 0.',
    inputFormat: 'A single line of space-separated 0s and 1s.',
    outputFormat: 'Print the maximum count of 0s strictly between two 1s.',
    constraints: '1 <= array length <= 1000',
    sample: {
      input: '1 0 0 0 1 0',
      output: '3',
      explanation: 'Safe houses are at index 0 and index 4. Empty plots strictly between them = 4 - 0 - 1 = 3.'
    },
    hiddenTests: [
      { input: '1 0 1 0 0 0 0 1', output: '4' },
      { input: '0 0 1 0 0 1 0', output: '2' },
      { input: '1 1 1 1', output: '0' },
      { input: '0 0 1 0 0', output: '0' },
      { input: '0 0 0 0', output: '0' },
      { input: '1 0 0 1 0 0 0 0 0 1', output: '5' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int x;
    int arr[1005], n = 0;
    while (cin >> x) arr[n++] = x;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int x;
    int last = -1, idx = 0, best = 0;
    while (cin >> x) {
        if (x == 1) {
            if (last != -1) {
                best = max(best, idx - last - 1);
            }
            last = idx;
        }
        idx++;
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'longest-increasing-subarray',
    title: 'Longest Strictly Increasing Subarray',
    category: 'Arrays',
    difficulty: 'Easy',
    statement:
      'Given an integer n and an array of n integers, find the length of the longest contiguous subarray that is strictly increasing.',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated integers.',
    outputFormat: 'Print the maximum length.',
    constraints: '1 <= n <= 1000',
    sample: {
      input: '6\n1 3 5 4 7 9',
      output: '3',
      explanation: 'Both [1, 3, 5] and [4, 7, 9] have length 3.'
    },
    hiddenTests: [
      { input: '5\n5 4 3 2 1', output: '1' },
      { input: '5\n1 2 3 4 5', output: '5' },
      { input: '7\n2 2 2 3 4 1 2', output: '3' },
      { input: '1\n10', output: '1' },
      { input: '8\n1 2 3 2 3 4 5 6', output: '5' },
      { input: '6\n10 20 15 16 17 10', output: '3' }
    ],
    starterCode: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <algorithm>
using namespace std;

int main() {
    int n;
    cin >> n;
    int arr[1005];
    for (int i = 0; i < n; i++) cin >> arr[i];

    int curr = 1, best = 1;
    for (int i = 1; i < n; i++) {
        if (arr[i] > arr[i - 1]) {
            curr++;
            best = max(best, curr);
        } else {
            curr = 1;
        }
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'reverse-vowels-sentence',
    title: 'Reverse Vowels in a Sentence',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string (single word or full sentence), reverse only the vowels (a, e, i, o, u, uppercase and lowercase) while keeping all other characters in their original positions.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the string with its vowels reversed.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Reverse Vowels',
      output: 'Revorse Vewels',
      explanation: 'Vowels in order are e, e, e, o, e -> reversed: e, o, e, e, e.'
    },
    hiddenTests: [
      { input: 'hello', output: 'holle' },
      { input: 'world', output: 'world' },
      { input: 'w3resource', output: 'w3resuorce' },
      { input: 'USA', output: 'ASU' },
      { input: 'Programming is Fun', output: 'Prugrimming as Fon' },
      { input: 'aeiou', output: 'uoiea' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
#include <algorithm>
using namespace std;

bool isVowel(char c) {
    c = tolower(c);
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main() {
    string s;
    getline(cin, s);

    int l = 0, r = s.length() - 1;
    while (l < r) {
        while (l < r && !isVowel(s[l])) l++;
        while (l < r && !isVowel(s[r])) r--;
        if (l < r) {
            swap(s[l], s[r]);
            l++;
            r--;
        }
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'clue-words-same-ends',
    title: 'Clue Words (Same First and Last Letter)',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a sentence of space-separated words, count how many words have the same first and last letter (case-insensitive).\n\nIf count > 0, print "Clue Words: <count>". Otherwise print "0".',
    inputFormat: 'A single line containing space-separated words.',
    outputFormat: 'Print "Clue Words: <count>" or "0".',
    constraints: '1 <= line.length() <= 500',
    sample: {
      input: 'level civic radar hello noon',
      output: 'Clue Words: 4',
      explanation: 'level, civic, radar, and noon all start and end with the same letter (count = 4).'
    },
    hiddenTests: [
      { input: 'abba', output: 'Clue Words: 1' },
      { input: 'hello world test', output: '0' },
      { input: 'Anna Bob Eve', output: 'Clue Words: 3' },
      { input: 'a b c d', output: 'Clue Words: 4' },
      { input: 'window apple orange', output: 'Clue Words: 1' },
      { input: 'cat dog bird', output: '0' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
using namespace std;

int main() {
    string line;
    getline(cin, line);

    stringstream ss(line);
    string word;
    int count = 0;
    while (ss >> word) {
        if (tolower(word[0]) == tolower(word[word.length() - 1])) {
            count++;
        }
    }

    if (count > 0) cout << "Clue Words: " << count;
    else cout << "0";
    return 0;
}`
  }
];
