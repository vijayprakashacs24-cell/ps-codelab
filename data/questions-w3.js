// w3resource C++ String Exercises (1-42, deduplicated against questions-core.js)
// Every question has: 1 sample test case, 6 hidden test cases, starterCode, and beginner-friendly solutionCode.

module.exports = [
  {
    id: 'w3-01-reverse-string',
    title: 'Reverse a Given String',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Write a C++ program to reverse a given string and print the result.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the reversed string.',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: 'w3resource',
      output: 'ecruoser3w',
      explanation: 'Characters printed from last to first.'
    },
    hiddenTests: [
      { input: 'hello', output: 'olleh' },
      { input: 'Python', output: 'nohtyP' },
      { input: 'a', output: 'a' },
      { input: '12345', output: '54321' },
      { input: 'Open AI', output: 'IA nepO' },
      { input: 'racecar', output: 'racecar' }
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

    for (int i = (int)s.length() - 1; i >= 0; i--) {
        cout << s[i];
    }
    return 0;
}`
  },
  {
    id: 'w3-02-next-letter',
    title: 'Replace Each Letter with the Next in the Alphabet',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Replace every English letter in the given string with the letter immediately following it in the alphabet (a -> b, p -> q, z -> a, Z -> A). Leave digits, spaces, and symbols unchanged.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the transformed string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'w3resource',
      output: 'x3sftpvsdf',
      explanation: 'Each letter shifts forward by 1; "3" stays unchanged.'
    },
    hiddenTests: [
      { input: 'Python', output: 'Qzuipo' },
      { input: 'xyz', output: 'yza' },
      { input: 'ABC', output: 'BCD' },
      { input: 'Hello World!', output: 'Ifmmp Xpsme!' },
      { input: 'zZ9', output: 'aA9' },
      { input: 'cpp', output: 'dqq' }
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

    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] >= 'a' && s[i] <= 'z') {
            s[i] = (s[i] == 'z') ? 'a' : s[i] + 1;
        } else if (s[i] >= 'A' && s[i] <= 'Z') {
            s[i] = (s[i] == 'Z') ? 'A' : s[i] + 1;
        }
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'w3-03-capitalize-words',
    title: 'Capitalize the First Letter of Each Word',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Write a C++ program to capitalize the first letter of each word in a given string. Words are separated by single spaces.',
    inputFormat: 'A single line of space-separated words.',
    outputFormat: 'Print the string with each word capitalized.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'cpp string exercises',
      output: 'Cpp String Exercises',
      explanation: 'First character of each word is converted to uppercase.'
    },
    hiddenTests: [
      { input: 'hello world', output: 'Hello World' },
      { input: 'java python c', output: 'Java Python C' },
      { input: 'a b c', output: 'A B C' },
      { input: 'practice makes perfect', output: 'Practice Makes Perfect' },
      { input: 'single', output: 'Single' },
      { input: 'the quick brown fox', output: 'The Quick Brown Fox' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    for (int i = 0; i < (int)s.length(); i++) {
        if (i == 0 || s[i - 1] == ' ') {
            s[i] = toupper(s[i]);
        }
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'w3-04-largest-word',
    title: 'Find the Largest Word in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a sentence, find and print the longest word (considering only alphabetic characters as part of a word). If there is a tie, print the first longest word.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the largest word.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'C++ is a general-purpose programming language.',
      output: 'programming',
      explanation: '"programming" has 11 letters, longer than every other word.'
    },
    hiddenTests: [
      { input: 'I love coding challenges!', output: 'challenges' },
      { input: 'cat dog bird', output: 'bird' },
      { input: 'abc def ghi', output: 'abc' },
      { input: 'Hello, extraordinary world.', output: 'extraordinary' },
      { input: 'one two three four', output: 'three' },
      { input: 'Simple', output: 'Simple' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    string cur = "", best = "";
    for (int i = 0; i <= (int)s.length(); i++) {
        if (i < (int)s.length() && isalpha(s[i])) {
            cur += s[i];
        } else {
            if (cur.length() > best.length()) {
                best = cur;
            }
            cur = "";
        }
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'w3-05-sort-letters',
    title: 'Sort Letters in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Sort only the alphabetic characters of a given string in ascending order. Ignore numbers, spaces, and punctuation symbols.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print only the sorted letters.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'python',
      output: 'hnopty',
      explanation: 'Alphabetical order of p, y, t, h, o, n is hnopty.'
    },
    hiddenTests: [
      { input: 'w3resource', output: 'ceeorrsuw' },
      { input: 'dcba', output: 'abcd' },
      { input: 'a3b1c2!', output: 'abc' },
      { input: 'programming', output: 'aggimmnoprr' },
      { input: 'zxy', output: 'xyz' },
      { input: 'hello world', output: 'dehllloorw' }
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
#include <algorithm>
#include <cctype>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    string letters = "";
    for (int i = 0; i < (int)s.length(); i++) {
        if (isalpha(s[i])) letters += s[i];
    }
    sort(letters.begin(), letters.end());
    cout << letters;
    return 0;
}`
  },
  {
    id: 'w3-06-e-g-separated',
    title: "Check Separation of 'e' and 'g' by Exactly 2 Characters",
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Check whether the characters \'e\' and \'g\' (in either order, case-insensitive) are separated by exactly 2 characters anywhere in the given string at least once.\n\nPrint 1 if true, otherwise print 0.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print 1 or 0.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'eagerer',
      output: '1',
      explanation: "'g' at index 2 and 'e' at index 5 have exactly 2 characters ('e', 'r') between them."
    },
    hiddenTests: [
      { input: 'eXXg', output: '1' },
      { input: 'gABe', output: '1' },
      { input: 'eg', output: '0' },
      { input: 'eXg', output: '0' },
      { input: 'hello', output: '0' },
      { input: 'E12G', output: '1' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    int len = s.length();
    for (int i = 0; i + 3 < len; i++) {
        char a = tolower(s[i]);
        char b = tolower(s[i + 3]);
        if ((a == 'e' && b == 'g') || (a == 'g' && b == 'e')) {
            cout << 1;
            return 0;
        }
    }
    cout << 0;
    return 0;
}`
  },
  {
    id: 'w3-07-count-vowels',
    title: 'Count Vowels in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Write a C++ program to count all the vowels (a, e, i, o, u — both uppercase and lowercase) in a given string.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the total number of vowels.',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: 'eagerer',
      output: '4',
      explanation: 'Vowels are e, a, e, e -> count = 4.'
    },
    hiddenTests: [
      { input: 'hello world', output: '3' },
      { input: 'AEIOUaeiou', output: '10' },
      { input: 'rhythm', output: '0' },
      { input: 'w3resource', output: '4' },
      { input: 'C++ Programming', output: '3' },
      { input: 'a', output: '1' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    int count = 0;
    for (int i = 0; i < (int)s.length(); i++) {
        char c = tolower(s[i]);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            count++;
        }
    }
    cout << count;
    return 0;
}`
  },
  {
    id: 'w3-08-count-words',
    title: 'Count the Words in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement: 'Write a C++ program to count all the words separated by spaces in a given string.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the number of words.',
    constraints: '0 <= s.length() <= 1000',
    sample: {
      input: 'Python',
      output: '1',
      explanation: 'There is 1 word.'
    },
    hiddenTests: [
      { input: 'C++ is very fast', output: '4' },
      { input: '  extra   spaces  here  ', output: '3' },
      { input: 'One Two Three Four Five', output: '5' },
      { input: 'a b c d e f', output: '6' },
      { input: 'SingleWord', output: '1' },
      { input: 'Hello, world!', output: '2' }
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
#include <sstream>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    stringstream ss(s);
    string word;
    int count = 0;
    while (ss >> word) {
        count++;
    }
    cout << count;
    return 0;
}`
  },
  {
    id: 'w3-09-equal-occurrence-chars',
    title: 'Check Equal Occurrence of Two Characters',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string s and two characters c1 and c2, check whether c1 and c2 appear the exact same number of times in s.\n\nPrint "True" if their counts are equal, otherwise print "False".',
    inputFormat: 'First line: string s.\nSecond line: two space-separated characters c1 and c2.',
    outputFormat: 'Print "True" or "False".',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'aabcdeef\na e',
      output: 'True',
      explanation: "'a' appears 2 times and 'e' appears 2 times."
    },
    hiddenTests: [
      { input: 'programming\ng m', output: 'True' },
      { input: 'hello world\nl o', output: 'False' },
      { input: 'banana\na n', output: 'False' },
      { input: 'ababab\na b', output: 'True' },
      { input: 'xyz\na b', output: 'True' },
      { input: 'mississippi\ni s', output: 'True' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    char c1, c2;
    cin >> c1 >> c2;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    char c1, c2;
    cin >> c1 >> c2;

    int count1 = 0, count2 = 0;
    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] == c1) count1++;
        if (s[i] == c2) count2++;
    }
    cout << (count1 == count2 ? "True" : "False");
    return 0;
}`
  },
  {
    id: 'w3-10-check-palindrome',
    title: 'Check if a String is a Palindrome',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string, check whether it is a palindrome (reads the same forward and backward, ignoring case).\n\nPrint "True" if it is a palindrome, otherwise print "False".',
    inputFormat: 'A single string.',
    outputFormat: 'Print "True" or "False".',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'madam',
      output: 'True',
      explanation: '"madam" reads the same forward and backward.'
    },
    hiddenTests: [
      { input: 'racecar', output: 'True' },
      { input: 'hello', output: 'False' },
      { input: 'Madam', output: 'True' },
      { input: '12321', output: 'True' },
      { input: '12345', output: 'False' },
      { input: 'a', output: 'True' }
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

    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (tolower(s[l]) != tolower(s[r])) {
            cout << "False";
            return 0;
        }
        l++;
        r--;
    }
    cout << "True";
    return 0;
}`
  },
  {
    id: 'w3-11-most-repeated-letters-word',
    title: 'Find the Word with the Most Repeated Letters',
    category: 'Strings',
    difficulty: 'Medium',
    statement:
      'Given a sentence, find and print the word that has the highest number of repeated letter occurrences (extra copies beyond the first occurrence of each letter, ignoring case). Ignore punctuation. If there is a tie, print the first such word.',
    inputFormat: 'A single line containing a sentence.',
    outputFormat: 'Print the word with the most repeated letters.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Print a welcome text in a separate line.',
      output: 'separate',
      explanation: '"separate" has 2 repeated letters (e appears 2 times, a appears 2 times).'
    },
    hiddenTests: [
      { input: 'Hello world today', output: 'Hello' },
      { input: 'Mississippi river flows', output: 'Mississippi' },
      { input: 'bookkeeper is smart', output: 'bookkeeper' },
      { input: 'abc def ghi', output: 'abc' },
      { input: 'banana apple orange', output: 'banana' },
      { input: 'committee meets daily', output: 'committee' }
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
using namespace std;

int repeatedCount(const string& w) {
    int freq[26] = {0};
    for (int i = 0; i < (int)w.length(); i++) {
        freq[tolower(w[i]) - 'a']++;
    }
    int rep = 0;
    for (int i = 0; i < 26; i++) {
        if (freq[i] > 1) rep += (freq[i] - 1);
    }
    return rep;
}

int main() {
    string s;
    getline(cin, s);

    string word = "", bestWord = "";
    int bestRep = -1;

    for (int i = 0; i <= (int)s.length(); i++) {
        if (i < (int)s.length() && isalpha(s[i])) {
            word += s[i];
        } else {
            if (!word.empty()) {
                int r = repeatedCount(word);
                if (r > bestRep) {
                    bestRep = r;
                    bestWord = word;
                }
                word = "";
            }
        }
    }
    cout << bestWord;
    return 0;
}`
  },
  {
    id: 'w3-12-dash-between-odds',
    title: 'Insert Dash Between Two Odd Numbers',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string of digits, insert a dash ("-") between every pair of consecutive odd digits.',
    inputFormat: 'A single numeric string.',
    outputFormat: 'Print the resulting string.',
    constraints: '1 <= s.length() <= 200',
    sample: {
      input: '1345789',
      output: '1-345-789',
      explanation: 'Pairs (1,3) and (5,7) are both odd, so dashes are inserted between them.'
    },
    hiddenTests: [
      { input: '13579', output: '1-3-5-7-9' },
      { input: '24680', output: '24680' },
      { input: '123456', output: '123456' },
      { input: '9911', output: '9-9-1-1' },
      { input: '7', output: '7' },
      { input: '435217', output: '43-521-7' }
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

    for (int i = 0; i < (int)s.length(); i++) {
        cout << s[i];
        if (i + 1 < (int)s.length()) {
            int d1 = s[i] - '0';
            int d2 = s[i + 1] - '0';
            if (d1 % 2 != 0 && d2 % 2 != 0) {
                cout << '-';
            }
        }
    }
    return 0;
}`
  },
  {
    id: 'w3-13-toggle-case',
    title: 'Toggle Case of Each Character',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Change the case of every letter in the given string (lowercase becomes uppercase, uppercase becomes lowercase). Keep non-alphabetic characters unchanged.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the case-toggled string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Python',
      output: 'pYTHON',
      explanation: 'P becomes p, and ython becomes YTHON.'
    },
    hiddenTests: [
      { input: 'Hello World!', output: 'hELLO wORLD!' },
      { input: 'abcXYZ', output: 'ABCxyz' },
      { input: '12345', output: '12345' },
      { input: 'C++ Rocks', output: 'c++ rOCKS' },
      { input: 'aBcDeF', output: 'AbCdEf' },
      { input: 'UPPER lower', output: 'upper LOWER' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    for (int i = 0; i < (int)s.length(); i++) {
        if (islower(s[i])) s[i] = toupper(s[i]);
        else if (isupper(s[i])) s[i] = tolower(s[i]);
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'w3-14-sum-numbers-in-string',
    title: 'Sum of Numbers in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Find all contiguous non-negative integer numbers embedded in a given string and print their sum.',
    inputFormat: 'A single line containing letters, digits, spaces, and/or symbols.',
    outputFormat: 'Print the sum of all extracted numbers.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'w3resource from 2008',
      output: '2011',
      explanation: 'Numbers found are 3 and 2008. Sum = 3 + 2008 = 2011.'
    },
    hiddenTests: [
      { input: '10 apples and 25 oranges', output: '35' },
      { input: 'no numbers here', output: '0' },
      { input: 'a1b2c3d4', output: '10' },
      { input: '100+200+300', output: '600' },
      { input: 'year2026month12day20', output: '2058' },
      { input: '99', output: '99' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    long long total = 0, cur = 0;
    for (int i = 0; i < (int)s.length(); i++) {
        if (isdigit(s[i])) {
            cur = cur * 10 + (s[i] - '0');
        } else {
            total += cur;
            cur = 0;
        }
    }
    total += cur;
    cout << total;
    return 0;
}`
  },
  {
    id: 'w3-15-int-to-english',
    title: 'Convert Non-Negative Integer to English Words',
    category: 'Strings',
    difficulty: 'Medium',
    statement:
      'Convert a given non-negative integer (0 to 999999) into English words using Title Case (e.g., 12 -> Twelve, 29 -> Twenty Nine, 105 -> One Hundred Five).',
    inputFormat: 'A single non-negative integer n.',
    outputFormat: 'Print the English words.',
    constraints: '0 <= n <= 999999',
    sample: {
      input: '29',
      output: 'Twenty Nine',
      explanation: '20 is Twenty, 9 is Nine.'
    },
    hiddenTests: [
      { input: '0', output: 'Zero' },
      { input: '12', output: 'Twelve' },
      { input: '100', output: 'One Hundred' },
      { input: '305', output: 'Three Hundred Five' },
      { input: '1234', output: 'One Thousand Two Hundred Thirty Four' },
      { input: '50019', output: 'Fifty Thousand Nineteen' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

string below20[] = {
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
    "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
    "Seventeen", "Eighteen", "Nineteen"
};
string tens[] = {
    "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
};

string helper(int n) {
    if (n == 0) return "";
    if (n < 20) return below20[n];
    if (n < 100) {
        return tens[n / 10] + (n % 10 ? " " + below20[n % 10] : "");
    }
    return below20[n / 100] + " Hundred" + (n % 100 ? " " + helper(n % 100) : "");
}

int main() {
    int n;
    cin >> n;
    if (n == 0) {
        cout << "Zero";
        return 0;
    }
    string res = "";
    if (n >= 1000) {
        res += helper(n / 1000) + " Thousand";
        n %= 1000;
        if (n > 0) res += " ";
    }
    res += helper(n);
    cout << res;
    return 0;
}`
  },
  {
    id: 'w3-16-longest-common-prefix',
    title: 'Longest Common Prefix of Strings',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given an integer n followed by n strings, find the longest common prefix shared by all strings. If there is no common prefix, print "None".',
    inputFormat: 'First line: integer n.\nSecond line: n space-separated strings.',
    outputFormat: 'Print the longest common prefix, or "None".',
    constraints: '1 <= n <= 100',
    sample: {
      input: '3\nPadas Paid Paas',
      output: 'Pa',
      explanation: 'All three strings start with "Pa".'
    },
    hiddenTests: [
      { input: '3\nflower flow flight', output: 'fl' },
      { input: '3\ndog racecar car', output: 'None' },
      { input: '2\nJacket Jar', output: 'Ja' },
      { input: '3\nabc abc abc', output: 'abc' },
      { input: '4\ninterspecies interstellar interstate inter', output: 'inter' },
      { input: '1\nhello', output: 'hello' }
    ],
    starterCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> arr(n);
    for (int i = 0; i < n; i++) cin >> arr[i];

    string prefix = arr[0];
    for (int i = 1; i < n; i++) {
        int j = 0;
        while (j < (int)prefix.length() && j < (int)arr[i].length() && prefix[j] == arr[i][j]) {
            j++;
        }
        prefix = prefix.substr(0, j);
        if (prefix.empty()) {
            cout << "None";
            return 0;
        }
    }
    cout << prefix;
    return 0;
}`
  },
  {
    id: 'w3-17-generate-brackets',
    title: 'Well-Formed Brackets Combinations',
    category: 'Recursion',
    difficulty: 'Medium',
    statement:
      'Given an integer n (number of bracket pairs), generate and print all valid combinations of well-formed square brackets [ ] in lexicographical order (putting "[" before "]"), separated by single spaces.',
    inputFormat: 'A single integer n.',
    outputFormat: 'Print all valid combinations separated by spaces.',
    constraints: '0 <= n <= 5',
    sample: {
      input: '2',
      output: '[[]] [][]',
      explanation: 'There are 2 valid ways to arrange 2 pairs of brackets.'
    },
    hiddenTests: [
      { input: '1', output: '[]' },
      { input: '3', output: '[[[]]] [[][]] [[]][] [][[]] [][][]' },
      { input: '4', output: '[[[[]]]] [[[][]]] [[[]][]] [[[]]][] [[][[]]] [[][][]] [[][]][] [[]][[]] [[]][][] [][[[]]] [][[][]] [][[]][] [][][[]] [][][][]' },
      { input: '2', output: '[[]] [][]' },
      { input: '0', output: '' },
      { input: '5', output: '[[[[[]]]]] [[[[][]]]] [[[[]][]]] [[[[]]][]] [[[[]]]][] [[[][[]]]] [[[][][]]] [[[][]][]] [[[][]]][] [[[]][[]]] [[[]][][]] [[[]][]][] [[[]]][[]] [[[]]][][] [[][[[]]]] [[][[][]]] [[][[]][]] [[][[]]][] [[][][[]]] [[][][][]] [[][][]][] [[][]][[]] [[][]][][] [[]][[[]]] [[]][[][]] [[]][[]][] [[]][][[]] [[]][][][] [][[[[]]]] [][[[][]]] [][[[]][]] [][[[]]][] [][[][[]]] [][[][][]] [][[][]][] [][[]][[]] [][[]][][] [][][[[]]] [][][[][]] [][][[]][] [][][][[]] [][][][][]' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int n;
    cin >> n;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <vector>
using namespace std;

void generate(int open, int close, int n, string cur, vector<string>& res) {
    if ((int)cur.length() == 2 * n) {
        res.push_back(cur);
        return;
    }
    if (open < n) generate(open + 1, close, n, cur + '[', res);
    if (close < open) generate(open, close + 1, n, cur + ']', res);
}

int main() {
    int n;
    cin >> n;
    vector<string> res;
    generate(0, 0, n, "", res);
    for (int i = 0; i < (int)res.size(); i++) {
        cout << res[i];
        if (i < (int)res.size() - 1) cout << " ";
    }
    return 0;
}`
  },
  {
    id: 'w3-18-longest-valid-parens',
    title: 'Length of the Longest Valid Parentheses Substring',
    category: 'Stacks',
    difficulty: 'Medium',
    statement:
      'Given a string containing only "[" and "]", find the length of the longest well-formed (valid) brackets substring.',
    inputFormat: 'A single string consisting of "[" and "]".',
    outputFormat: 'Print the maximum valid substring length.',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: '[[]]]',
      output: '4',
      explanation: 'The longest valid substring is "[[]]" of length 4.'
    },
    hiddenTests: [
      { input: '[[]', output: '2' },
      { input: ']]]][[[[', output: '0' },
      { input: '[][][]', output: '6' },
      { input: '[[[]]', output: '4' },
      { input: '[]][[]]', output: '4' },
      { input: ']', output: '0' }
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
#include <algorithm>
using namespace std;

int main() {
    string s;
    cin >> s;

    stack<int> st;
    st.push(-1);
    int best = 0;

    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] == '[') {
            st.push(i);
        } else {
            st.pop();
            if (st.empty()) {
                st.push(i);
            } else {
                best = max(best, i - st.top());
            }
        }
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'w3-20-length-longest-palindrome',
    title: 'Length of the Longest Palindromic Substring',
    category: 'Strings',
    difficulty: 'Medium',
    statement:
      'Given a string (case-sensitive), find and print the length of the longest palindromic substring.',
    inputFormat: 'A single string s.',
    outputFormat: 'Print the integer length.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'adcdcdy',
      output: '5',
      explanation: 'The longest palindrome substring is "dcdcd" of length 5.'
    },
    hiddenTests: [
      { input: 'aaa', output: '3' },
      { input: 'aa', output: '2' },
      { input: 'abddddeeff', output: '4' },
      { input: 'PYTHON', output: '1' },
      { input: 'racecar', output: '7' },
      { input: 'abacba', output: '3' }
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
#include <algorithm>
using namespace std;

int expand(const string& s, int l, int r) {
    while (l >= 0 && r < (int)s.length() && s[l] == s[r]) {
        l--;
        r++;
    }
    return r - l - 1;
}

int main() {
    string s;
    cin >> s;

    int best = 1;
    for (int i = 0; i < (int)s.length(); i++) {
        best = max(best, expand(s, i, i));
        best = max(best, expand(s, i, i + 1));
    }
    cout << best;
    return 0;
}`
  },
  {
    id: 'w3-22-remove-special-chars',
    title: 'Remove All Special Characters from a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Remove all special characters from a given string, keeping only letters (a-z, A-Z), digits (0-9), and spaces.',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print the cleaned string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'abcd $ js# @acde$',
      output: 'abcd  js acde',
      explanation: '$, #, @ are removed while letters and spaces remain.'
    },
    hiddenTests: [
      { input: 'Hello, World! 2026', output: 'Hello World 2026' },
      { input: 'c++@is#awesome!', output: 'cisawesome' },
      { input: '123-456-789', output: '123456789' },
      { input: 'noSpecialChars', output: 'noSpecialChars' },
      { input: 'a*b/c+d=e', output: 'abcde' },
      { input: 'clean text here', output: 'clean text here' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    for (int i = 0; i < (int)s.length(); i++) {
        if (isalnum(s[i]) || s[i] == ' ') {
            cout << s[i];
        }
    }
    return 0;
}`
  },
  {
    id: 'w3-23-unique-chars-two-strings',
    title: 'Count Unique Characters in Two Strings',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given two strings, count the total number of distinct (unique) characters across both strings combined (case-sensitive).',
    inputFormat: 'Two lines (or two space-separated strings).',
    outputFormat: 'Print the total number of unique characters.',
    constraints: '1 <= s1.length(), s2.length() <= 500',
    sample: {
      input: 'Python\nJava',
      output: '9',
      explanation: 'Distinct chars: P, y, t, h, o, n, J, a, v -> 9.'
    },
    hiddenTests: [
      { input: 'abc\ndef', output: '6' },
      { input: 'aaa\naaa', output: '1' },
      { input: 'Hello\nWorld', output: '7' },
      { input: 'ab\nba', output: '2' },
      { input: 'CPP\ncpp', output: '4' },
      { input: 'programming\ncode', output: '11' }
    ],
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

    bool seen[256] = {false};
    string both = s1 + s2;
    int count = 0;
    for (int i = 0; i < (int)both.length(); i++) {
        unsigned char c = both[i];
        if (!seen[c]) {
            seen[c] = true;
            count++;
        }
    }
    cout << count;
    return 0;
}`
  },
  {
    id: 'w3-24-count-duplicate-chars',
    title: 'Count Duplicate Characters in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string, count the total number of duplicate character occurrences (i.e., total length minus the number of unique characters, case-sensitive).',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the number of duplicate character occurrences.',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: 'Total number of unique characters of the said two strings.',
      output: '36',
      explanation: 'Total length is 58 and there are 22 unique characters. 58 - 22 = 36.'
    },
    hiddenTests: [
      { input: 'aabbcc', output: '3' },
      { input: 'abcdef', output: '0' },
      { input: 'hello', output: '1' },
      { input: 'aaaa', output: '3' },
      { input: 'programming', output: '3' },
      { input: 'banana', output: '3' }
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

    bool seen[256] = {false};
    int uniqueCount = 0;
    for (int i = 0; i < (int)s.length(); i++) {
        unsigned char c = s[i];
        if (!seen[c]) {
            seen[c] = true;
            uniqueCount++;
        }
    }
    cout << ((int)s.length() - uniqueCount);
    return 0;
}`
  },
  {
    id: 'w3-25-longest-consecutive-ones',
    title: 'Longest Sequence of Consecutive Ones',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a binary string (containing only 0 and 1), find and print the longest contiguous sequence of 1s. If there are no 1s, print "None".',
    inputFormat: 'A single binary string.',
    outputFormat: 'Print the longest sequence of consecutive 1s, or "None".',
    constraints: '1 <= s.length() <= 1000',
    sample: {
      input: '1100110001',
      output: '11',
      explanation: 'The longest streak of 1s has length 2 -> "11".'
    },
    hiddenTests: [
      { input: '11100111101', output: '1111' },
      { input: '00000', output: 'None' },
      { input: '11111', output: '11111' },
      { input: '1010101', output: '1' },
      { input: '001110011', output: '111' },
      { input: '1', output: '1' }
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

    int cur = 0, best = 0;
    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] == '1') {
            cur++;
            if (cur > best) best = cur;
        } else {
            cur = 0;
        }
    }

    if (best == 0) cout << "None";
    else cout << string(best, '1');
    return 0;
}`
  },
  {
    id: 'w3-26-check-title-case',
    title: 'Check if a String is Title-Cased',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Check if every word in the given sentence starts with an uppercase letter and all remaining letters in each word are lowercase.\n\nPrint "True" if title-cased, otherwise print "False".',
    inputFormat: 'A single line of text.',
    outputFormat: 'Print "True" or "False".',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'The Quick Brown Fox.',
      output: 'True',
      explanation: 'Every word begins with an uppercase letter followed by lowercase letters.'
    },
    hiddenTests: [
      { input: 'Hello world', output: 'False' },
      { input: 'C++ String Exercises', output: 'True' },
      { input: 'ALL CAPS', output: 'False' },
      { input: 'One', output: 'True' },
      { input: 'the Quick Fox', output: 'False' },
      { input: 'Title Case Check!', output: 'True' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    bool newWord = true;
    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] == ' ') {
            newWord = true;
        } else if (isalpha(s[i])) {
            if (newWord) {
                if (!isupper(s[i])) {
                    cout << "False";
                    return 0;
                }
                newWord = false;
            } else {
                if (!islower(s[i])) {
                    cout << "False";
                    return 0;
                }
            }
        }
    }
    cout << "True";
    return 0;
}`
  },
  {
    id: 'w3-27-insert-space-camel',
    title: 'Insert Space Before Uppercase After Lowercase',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a CamelCase/PascalCase string, insert a single space whenever an uppercase letter immediately follows a lowercase letter (as in "TheQuickBrownFox." -> "The Quick Brown Fox.").',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the spaced string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'TheQuickBrownFox.',
      output: 'The Quick Brown Fox.',
      explanation: 'Spaces are inserted before Q, B, and F.'
    },
    hiddenTests: [
      { input: 'helloWorld', output: 'hello World' },
      { input: 'JavaScriptCode', output: 'Java Script Code' },
      { input: 'lowercase', output: 'lowercase' },
      { input: 'MyFirstProgram', output: 'My First Program' },
      { input: 'ABC', output: 'ABC' },
      { input: 'aBcDeF', output: 'a Bc De F' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    string res = "";
    for (int i = 0; i < (int)s.length(); i++) {
        if (i > 0 && islower(s[i - 1]) && isupper(s[i])) {
            res += ' ';
        }
        res += s[i];
    }
    cout << res;
    return 0;
}`
  },
  {
    id: 'w3-28-extract-n-vowels',
    title: 'Extract First n Vowels from a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string and an integer n, extract and print the first n vowels (a, e, i, o, u, case-insensitive) found in the string.\n\nIf the string has fewer than n vowels, print "Not enough vowels".',
    inputFormat: 'First line: the string.\nSecond line: integer n.',
    outputFormat: 'Print the extracted vowels as a string, or "Not enough vowels".',
    constraints: '1 <= s.length() <= 500, 1 <= n <= 500',
    sample: {
      input: 'w3resource\n3',
      output: 'eou',
      explanation: 'The vowels in "w3resource" are e, o, u, e. The first 3 are "eou".'
    },
    hiddenTests: [
      { input: 'hello world\n5', output: 'Not enough vowels' },
      { input: 'Programming\n3', output: 'oai' },
      { input: 'AEIOU\n5', output: 'AEIOU' },
      { input: 'rhythm\n1', output: 'Not enough vowels' },
      { input: 'Beautiful Day\n4', output: 'eaui' },
      { input: 'Python\n1', output: 'o' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int n;
    cin >> n;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

bool isVowel(char c) {
    c = tolower(c);
    return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
}

int main() {
    string s;
    getline(cin, s);
    int n;
    cin >> n;

    string vowels = "";
    for (int i = 0; i < (int)s.length(); i++) {
        if (isVowel(s[i])) {
            vowels += s[i];
            if ((int)vowels.length() == n) {
                cout << vowels;
                return 0;
            }
        }
    }
    cout << "Not enough vowels";
    return 0;
}`
  },
  {
    id: 'w3-29-number-with-commas',
    title: 'Print Integer with Commas as Thousands Separators',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given an integer (can be negative, zero, or positive), format and print it with commas separating every group of three digits from the right.',
    inputFormat: 'A single integer.',
    outputFormat: 'Print the comma-formatted number.',
    constraints: '-10^15 <= n <= 10^15',
    sample: {
      input: '5000',
      output: '5,000',
      explanation: 'Comma is inserted before the last 3 digits.'
    },
    hiddenTests: [
      { input: '1234567', output: '1,234,567' },
      { input: '999', output: '999' },
      { input: '1000000000', output: '1,000,000,000' },
      { input: '-45678', output: '-45,678' },
      { input: '0', output: '0' },
      { input: '1000', output: '1,000' }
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

    bool neg = false;
    if (s[0] == '-') {
        neg = true;
        s = s.substr(1);
    }

    string res = "";
    int count = 0;
    for (int i = (int)s.length() - 1; i >= 0; i--) {
        if (count > 0 && count % 3 == 0) {
            res = ',' + res;
        }
        res = s[i] + res;
        count++;
    }
    if (neg) res = '-' + res;
    cout << res;
    return 0;
}`
  },
  {
    id: 'w3-31-only-upper-or-lower',
    title: 'Check if String is All Uppercase or All Lowercase',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Check whether a given string contains only uppercase letters OR only lowercase letters (ignore nothing — check every character). Print "True" if so, otherwise "False".',
    inputFormat: 'A single string.',
    outputFormat: 'Print "True" or "False".',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'ABCDEF',
      output: 'True',
      explanation: 'All characters are uppercase letters.'
    },
    hiddenTests: [
      { input: 'abcdef', output: 'True' },
      { input: 'Abcdef', output: 'False' },
      { input: 'HELLO1', output: 'False' },
      { input: 'z', output: 'True' },
      { input: 'Z', output: 'True' },
      { input: 'helloWorld', output: 'False' }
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

    bool allUpper = true, allLower = true;
    for (int i = 0; i < (int)s.length(); i++) {
        if (!isupper(s[i])) allUpper = false;
        if (!islower(s[i])) allLower = false;
    }
    cout << ((allUpper || allLower) ? "True" : "False");
    return 0;
}`
  },
  {
    id: 'w3-32-reverse-words-len-3',
    title: 'Reverse Words of Length 3 or More',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string containing letters and spaces, reverse every word whose length is 3 or greater. Leave words of length 1 or 2 unchanged.',
    inputFormat: 'A single line of words separated by spaces.',
    outputFormat: 'Print the updated string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'The quick brown fox jumps over the lazy dog',
      output: 'ehT kciuq nworb xof spmuj revo eht yzal god',
      explanation: 'Every word has length >= 3, so all words are reversed.'
    },
    hiddenTests: [
      { input: 'I am learning Cpp', output: 'I am gninrael ppC' },
      { input: 'to be or not to be', output: 'to be or ton to be' },
      { input: 'hi hello', output: 'hi olleh' },
      { input: 'a ab abc abcd', output: 'a ab cba dcba' },
      { input: 'go run fast', output: 'go nur tsaf' },
      { input: 'we are ok', output: 'we era ok' }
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
#include <algorithm>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    int start = 0;
    for (int i = 0; i <= (int)s.length(); i++) {
        if (i == (int)s.length() || s[i] == ' ') {
            if (i - start >= 3) {
                reverse(s.begin() + start, s.begin() + i);
            }
            start = i + 1;
        }
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'w3-33-letters-appear-in-another',
    title: 'Check if Letters of Second String Appear in First',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given two strings s1 and s2 (case-sensitive), check whether every character in s2 appears at least once in s1.\n\nPrint "true" if yes, otherwise print "false".',
    inputFormat: 'First line: string s1.\nSecond line: string s2.',
    outputFormat: 'Print "true" or "false".',
    constraints: '1 <= s1.length(), s2.length() <= 500',
    sample: {
      input: 'Check first string\nsifC',
      output: 'true',
      explanation: 's, i, f, and C all exist in "Check first string".'
    },
    hiddenTests: [
      { input: 'CPP\nCpp', output: 'false' },
      { input: 'Java\nJa', output: 'true' },
      { input: 'hello world\nwdh', output: 'true' },
      { input: 'abcde\nabz', output: 'false' },
      { input: 'OpenAI\nAI', output: 'true' },
      { input: 'python\nPython', output: 'false' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s1, s2;
    getline(cin, s1);
    getline(cin, s2);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s1, s2;
    getline(cin, s1);
    getline(cin, s2);

    bool present[256] = {false};
    for (int i = 0; i < (int)s1.length(); i++) {
        present[(unsigned char)s1[i]] = true;
    }

    for (int i = 0; i < (int)s2.length(); i++) {
        if (!present[(unsigned char)s2[i]]) {
            cout << "false";
            return 0;
        }
    }
    cout << "true";
    return 0;
}`
  },
  {
    id: 'w3-34-remove-specific-word',
    title: 'Remove a Specific Word from a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a sentence and a target word, remove all occurrences of that exact word from the sentence and print the remaining words separated by a single space.',
    inputFormat: 'First line: the sentence.\nSecond line: the word to remove.',
    outputFormat: 'Print the updated sentence.',
    constraints: '1 <= line.length() <= 500',
    sample: {
      input: 'Exercises Practice Solution\nSolution',
      output: 'Exercises Practice',
      explanation: '"Solution" is removed from the sentence.'
    },
    hiddenTests: [
      { input: 'Exercises Practice Solution\nPractice', output: 'Exercises Solution' },
      { input: 'the cat and the dog\nthe', output: 'cat and dog' },
      { input: 'hello world\njava', output: 'hello world' },
      { input: 'one two three four\ntwo', output: 'one three four' },
      { input: 'remove me remove\nremove', output: 'me' },
      { input: 'apple banana orange\napple', output: 'banana orange' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string line, target;
    getline(cin, line);
    getline(cin, target);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
#include <sstream>
using namespace std;

int main() {
    string line, target;
    getline(cin, line);
    cin >> target;

    stringstream ss(line);
    string word;
    bool first = true;
    while (ss >> word) {
        if (word != target) {
            if (!first) cout << " ";
            cout << word;
            first = false;
        }
    }
    return 0;
}`
  },
  {
    id: 'w3-35-reverse-odd-len-words',
    title: 'Reverse Words with Odd Lengths',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a sentence of words separated by spaces, reverse every word that has an odd length. Leave words with even lengths unchanged.',
    inputFormat: 'A single line of space-separated words.',
    outputFormat: 'Print the updated sentence.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Exercises Practice Solution',
      output: 'sesicrexE Practice Solution',
      explanation: '"Exercises" has length 9 (odd) -> reversed. "Practice" (8) and "Solution" (8) are even -> unchanged.'
    },
    hiddenTests: [
      { input: 'The quick brown fox jumps over the lazy dog', output: 'ehT kciuq nworb xof spmuj over eht lazy god' },
      { input: 'ab cd ef', output: 'ab cd ef' },
      { input: 'a bc def ghij', output: 'a bc fed ghij' },
      { input: 'one two three', output: 'eno owt eerht' },
      { input: 'four five six', output: 'four five xis' },
      { input: 'hello world', output: 'olleh dlrow' }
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
#include <algorithm>
using namespace std;

int main() {
    string s;
    getline(cin, s);

    int start = 0;
    for (int i = 0; i <= (int)s.length(); i++) {
        if (i == (int)s.length() || s[i] == ' ') {
            if ((i - start) % 2 == 1) {
                reverse(s.begin() + start, s.begin() + i);
            }
            start = i + 1;
        }
    }
    cout << s;
    return 0;
}`
  },
  {
    id: 'w3-36-consecutive-identical-letters',
    title: 'Check for Two Consecutive Identical Letters',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string, check whether there are two consecutive identical characters anywhere in the string. Print 1 if yes, otherwise print 0.',
    inputFormat: 'A single string.',
    outputFormat: 'Print 1 or 0.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Yellow',
      output: '1',
      explanation: "'l' and 'l' appear consecutively."
    },
    hiddenTests: [
      { input: 'Exercises', output: '0' },
      { input: 'hello', output: '1' },
      { input: 'abcdef', output: '0' },
      { input: 'book', output: '1' },
      { input: 'a', output: '0' },
      { input: 'Aa', output: '0' }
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

    for (int i = 0; i < (int)s.length() - 1; i++) {
        if (s[i] == s[i + 1]) {
            cout << 1;
            return 0;
        }
    }
    cout << 0;
    return 0;
}`
  },
  {
    id: 'w3-37-count-char-occurrences',
    title: 'Count Occurrences of a Specific Character',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string and a target character (case-sensitive), count how many times the character occurs in the string.',
    inputFormat: 'First line: the string.\nSecond line: the target character.',
    outputFormat: 'Print the count.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Compilation Time\ni',
      output: '3',
      explanation: "'i' appears 3 times in \"Compilation Time\"."
    },
    hiddenTests: [
      { input: 'Exercises\ne', output: '2' },
      { input: 'banana\na', output: '3' },
      { input: 'hello world\nz', output: '0' },
      { input: 'AAAAAA\nA', output: '6' },
      { input: 'C++ Programming\nm', output: '2' },
      { input: 'Test\nt', output: '1' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    char ch;
    cin >> ch;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    char ch;
    cin >> ch;

    int count = 0;
    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] == ch) count++;
    }
    cout << count;
    return 0;
}`
  },
  {
    id: 'w3-38-remove-specific-char',
    title: 'Remove a Specific Character from a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string and a target character (case-sensitive), remove all occurrences of that character and print the updated string.',
    inputFormat: 'First line: the string.\nSecond line: the character to remove.',
    outputFormat: 'Print the updated string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'Filename\ne',
      output: 'Filnam',
      explanation: 'Both occurrences of "e" are removed.'
    },
    hiddenTests: [
      { input: 'Compilation Time\ni', output: 'Complaton Tme' },
      { input: 'banana\na', output: 'bnn' },
      { input: 'hello world\no', output: 'hell wrld' },
      { input: 'abcde\nz', output: 'abcde' },
      { input: 'programming\ng', output: 'prorammin' },
      { input: 'Mississipi\ns', output: 'Miiipi' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    char ch;
    cin >> ch;

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    char ch;
    cin >> ch;

    for (int i = 0; i < (int)s.length(); i++) {
        if (s[i] != ch) cout << s[i];
    }
    return 0;
}`
  },
  {
    id: 'w3-39-all-unique-chars',
    title: 'Check if String Contains Only Unique Characters',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Given a string, check whether all characters in the string are unique (case-sensitive). Print 1 if all characters are unique, otherwise print 0.',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print 1 or 0.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'abc',
      output: '1',
      explanation: 'Every character appears only once.'
    },
    hiddenTests: [
      { input: 'Filename', output: '0' },
      { input: 'Python', output: '1' },
      { input: 'hello', output: '0' },
      { input: 'AaBbCc', output: '1' },
      { input: '1234567890', output: '1' },
      { input: 'programming', output: '0' }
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

    bool seen[256] = {false};
    for (int i = 0; i < (int)s.length(); i++) {
        unsigned char c = s[i];
        if (seen[c]) {
            cout << 0;
            return 0;
        }
        seen[c] = true;
    }
    cout << 1;
    return 0;
}`
  },
  {
    id: 'w3-40-chars-opposite-lowercase',
    title: 'Select Characters Where First String Is Lowercase',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'For two given strings str1 and str2, examine each index i from 0 to min(str1.length(), str2.length()) - 1.\n\nIf str1[i] is a lowercase letter (a-z), include str2[i] in the result string. If no characters are selected, print "None".',
    inputFormat: 'Two space-separated strings str1 and str2.',
    outputFormat: 'Print the selected characters as a single string, or "None".',
    constraints: '1 <= str1.length(), str2.length() <= 500',
    sample: {
      input: 'Java jscript',
      output: 'scr',
      explanation: 'At indices 1, 2, 3, str1 has lowercase letters (a, v, a), so str2[1..3] = "scr" is selected.'
    },
    hiddenTests: [
      { input: 'jScript Java', output: 'Jva' },
      { input: 'cpp c++', output: 'c++' },
      { input: 'AbCd EfGh', output: 'fh' },
      { input: 'HELLO world', output: 'None' },
      { input: 'abcd 1234', output: '1234' },
      { input: 'aBcDeF xyzwvu', output: 'xzv' }
    ],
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
#include <algorithm>
#include <cctype>
using namespace std;

int main() {
    string s1, s2;
    cin >> s1 >> s2;

    int len = min(s1.length(), s2.length());
    string res = "";
    for (int i = 0; i < len; i++) {
        if (islower(s1[i])) {
            res += s2[i];
        }
    }
    if (res.empty()) cout << "None";
    else cout << res;
    return 0;
}`
  },
  {
    id: 'w3-41-second-occurrence-substring',
    title: 'Position of the Second Occurrence of a Substring',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Find the 0-based starting index of the second occurrence of a substring inside a given text string. If the substring appears fewer than two times, print -1.',
    inputFormat: 'First line: the main string.\nSecond line: the substring to find.',
    outputFormat: 'Print the 0-based index or -1.',
    constraints: '1 <= text.length() <= 500',
    sample: {
      input: 'the qu qu\nqu',
      output: '7',
      explanation: 'First "qu" is at index 4; second "qu" is at index 7.'
    },
    hiddenTests: [
      { input: 'theququ\nqu', output: '5' },
      { input: 'thequ\nqu', output: '-1' },
      { input: 'ababab\nab', output: '2' },
      { input: 'hello world\nlo', output: '-1' },
      { input: 'aaabaa\naa', output: '1' },
      { input: 'one two one three\none', output: '8' }
    ],
    starterCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string text, sub;
    getline(cin, text);
    getline(cin, sub);

    // Write your code here

    return 0;
}`,
    solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string text, sub;
    getline(cin, text);
    getline(cin, sub);

    size_t first = text.find(sub);
    if (first == string::npos) {
        cout << -1;
        return 0;
    }
    size_t second = text.find(sub, first + 1);
    if (second == string::npos) {
        cout << -1;
    } else {
        cout << second;
    }
    return 0;
}`
  },
  {
    id: 'w3-42-alternate-case',
    title: 'Alternate the Case of Each Letter in a String',
    category: 'Strings',
    difficulty: 'Easy',
    statement:
      'Alternate the case of each alphabetic letter in the given string following the pattern: 1st letter lowercase, 2nd letter uppercase, 3rd lowercase, 4th uppercase, and so on. Keep non-letter characters unchanged (and do not flip the toggle for non-letters).',
    inputFormat: 'A single line containing the string.',
    outputFormat: 'Print the alternating-case string.',
    constraints: '1 <= s.length() <= 500',
    sample: {
      input: 'JavaScript',
      output: 'jAvAsCrIpT',
      explanation: 'Letters alternate lower, upper, lower, upper...'
    },
    hiddenTests: [
      { input: 'Python', output: 'pYtHoN' },
      { input: 'C++', output: 'c++' },
      { input: 'hello world', output: 'hElLo wOrLd' },
      { input: 'ABCDEF', output: 'aBcDeF' },
      { input: 'a1b2c3d', output: 'a1B2c3D' },
      { input: 'CODING', output: 'cOdInG' }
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
using namespace std;

int main() {
    string s;
    getline(cin, s);

    bool makeLower = true;
    for (int i = 0; i < (int)s.length(); i++) {
        if (isalpha(s[i])) {
            s[i] = makeLower ? tolower(s[i]) : toupper(s[i]);
            makeLower = !makeLower;
        }
    }
    cout << s;
    return 0;
}`
  }
];
