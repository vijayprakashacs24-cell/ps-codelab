# PS CodeLab — Online C++ Coding Compiler

An interactive problem-solving practice platform built with zero external npm dependencies.

## Features
- **74 unique C++ problems** from your question bank (custom interview problems + w3resource C++ string exercises #1–#42, deduplicated).
- **2 random questions every time** on page load, plus a **🎲 New 2 Random Questions** button (and a **Browse All** picker modal).
- **1 sample test case** (with explanation) and **6 hidden test cases** per question.
- **Hidden test grading**: displays bright **green `PASSED`** or **red `NOT PASSED`** cards for every hidden test case (`Test Case 1` to `6`), keeping hidden inputs/outputs on the server.
- **Custom test case runner**: enter your own `stdin` and run your C++ code immediately.
- **Real C++17 compiler**: automatically uses local `g++` if installed, or seamlessly compiles/runs via **Godbolt (`g142 -std=c++17`)** with **Coliru** as an automatic fallback.
- **Beginner-friendly C++ solutions**: collapsible **"Show Solution"** section for every problem with a one-click **"Load into Editor"** button.

## Run Locally

```bash
cd ps-coding-compiler
node server.js
```

Then open **http://localhost:3000** in your browser.
