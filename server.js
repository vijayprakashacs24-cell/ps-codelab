const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile, spawn } = require('child_process');
const { ALL_QUESTIONS, toPublicQuestion, getRandomQuestions, getQuestionById } = require('./data/questions');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_BODY_BYTES = 256 * 1024;
const RUN_TIMEOUT_MS = 4000;
const GODBOLT_URL = 'https://godbolt.org/api/compiler/g142/compile';
const COLIRU_URL = 'https://coliru.stacked-crooked.com/compile';

let hasLocalGpp = false;

function detectLocalGpp() {
  return new Promise((resolve) => {
    execFile('g++', ['--version'], { timeout: 3000 }, (err) => {
      hasLocalGpp = !err;
      resolve(hasLocalGpp);
    });
  });
}

function stripAnsi(str) {
  if (!str) return '';
  return String(str).replace(/\x1B\[[0-9;]*[A-Za-z]/g, '');
}

function normalizeOutput(str) {
  if (!str) return '';
  return String(str)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/^\n+|\n+$/g, '');
}

function joinLines(arr) {
  if (!Array.isArray(arr)) return '';
  return stripAnsi(arr.map((item) => item.text || '').join('\n'));
}

// Compile once locally with g++ and run against multiple inputs
function runWithLocalGpp(code, inputs) {
  return new Promise((resolve) => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-cpp-'));
    const srcPath = path.join(tmpDir, 'main.cpp');
    const exePath = path.join(tmpDir, process.platform === 'win32' ? 'main.exe' : 'main');
    fs.writeFileSync(srcPath, code, 'utf8');

    const cleanup = () => {
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      } catch {}
    };

    execFile(
      'g++',
      ['-std=c++17', '-O2', '-o', exePath, srcPath],
      { timeout: 10000 },
      async (compileErr, _stdout, compileStderr) => {
        if (compileErr) {
          const msg = stripAnsi(compileStderr || compileErr.message || 'Compilation failed');
          cleanup();
          return resolve({ compileError: msg, results: [] });
        }

        const results = [];
        for (const stdin of inputs) {
          // eslint-disable-next-line no-await-in-loop
          const r = await new Promise((resCase) => {
            const started = Date.now();
            let stdout = '';
            let stderr = '';
            let finished = false;
            const child = spawn(exePath, [], { stdio: ['pipe', 'pipe', 'pipe'] });

            const timer = setTimeout(() => {
              if (!finished) {
                finished = true;
                try { child.kill('SIGKILL'); } catch {}
                resCase({
                  status: 'Time Limit Exceeded',
                  stdout: '',
                  stderr: 'Execution timed out.',
                  execTime: Date.now() - started,
                  exitCode: -1,
                  timedOut: true
                });
              }
            }, RUN_TIMEOUT_MS);

            child.stdout.on('data', (chunk) => {
              if (stdout.length < 100000) stdout += chunk.toString('utf8');
            });
            child.stderr.on('data', (chunk) => {
              if (stderr.length < 50000) stderr += chunk.toString('utf8');
            });
            child.on('error', (err) => {
              if (!finished) {
                finished = true;
                clearTimeout(timer);
                resCase({
                  status: 'Runtime Error',
                  stdout: '',
                  stderr: err.message,
                  execTime: Date.now() - started,
                  exitCode: -1,
                  timedOut: false
                });
              }
            });
            child.on('close', (exitCode) => {
              if (!finished) {
                finished = true;
                clearTimeout(timer);
                resCase({
                  status: exitCode === 0 ? 'OK' : 'Runtime Error',
                  stdout,
                  stderr,
                  execTime: Date.now() - started,
                  exitCode,
                  timedOut: false
                });
              }
            });

            if (stdin) {
              child.stdin.write(stdin);
            }
            child.stdin.end();
          });
          results.push(r);
        }

        cleanup();
        resolve({ compileError: null, results });
      }
    );
  });
}

async function runSingleGodbolt(code, stdin) {
  const response = await fetch(GODBOLT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      source: code,
      options: {
        userArguments: '-std=c++17 -O2',
        executeParameters: { args: '', stdin: stdin || '' },
        compilerOptions: { executorRequest: true },
        filters: { execute: true }
      },
      lang: 'c++'
    }),
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) {
    throw new Error(`Godbolt HTTP ${response.status}`);
  }

  const data = await response.json();
  const buildCode = data.buildResult ? data.buildResult.code : 0;
  if (buildCode !== 0 && !data.didExecute) {
    return {
      compileError: joinLines(data.buildResult?.stderr) || joinLines(data.stderr) || 'Compilation failed.'
    };
  }

  const stdout = joinLines(data.stdout);
  const stderr = joinLines(data.stderr);
  const timedOut = Boolean(data.timedOut);
  const exitCode = typeof data.code === 'number' ? data.code : 0;

  let status = 'OK';
  if (timedOut) status = 'Time Limit Exceeded';
  else if (exitCode !== 0) status = 'Runtime Error';

  return {
    compileError: null,
    result: {
      status,
      stdout,
      stderr,
      execTime: typeof data.execTime === 'number' ? data.execTime : null,
      exitCode,
      timedOut
    }
  };
}

async function runSingleColiru(code, stdin) {
  const b64 = Buffer.from(stdin || '', 'utf8').toString('base64');
  const cmd = `g++ -std=c++17 -O2 main.cpp -o /tmp/psprog 2>&1 || exit 42; printf '%s' '${b64}' | base64 -d | timeout 4 /tmp/psprog`;

  const response = await fetch(COLIRU_URL, {
    method: 'POST',
    body: JSON.stringify({ cmd, src: code }),
    signal: AbortSignal.timeout(15000)
  });

  if (!response.ok) {
    throw new Error(`Coliru HTTP ${response.status}`);
  }

  const text = stripAnsi(await response.text());
  // Detect obvious compiler error output from g++
  if (/main\.cpp:\d+:\d+:\s*(fatal\s+)?error:/i.test(text)) {
    return { compileError: text };
  }

  return {
    compileError: null,
    result: {
      status: 'OK',
      stdout: text,
      stderr: '',
      execTime: null,
      exitCode: 0,
      timedOut: false
    }
  };
}

async function runSingleRemote(code, stdin) {
  try {
    return await runSingleGodbolt(code, stdin);
  } catch (err) {
    try {
      return await runSingleColiru(code, stdin);
    } catch (fallbackErr) {
      return {
        serviceError: `Compiler service unavailable (${err.message}; fallback: ${fallbackErr.message})`
      };
    }
  }
}

async function compileAndRunBatch(code, inputs) {
  if (hasLocalGpp) {
    return runWithLocalGpp(code, inputs);
  }

  if (inputs.length === 0) {
    return { compileError: null, results: [] };
  }

  // Run first test case first so compile errors fail fast in 1 request
  const first = await runSingleRemote(code, inputs[0]);
  if (first.serviceError) {
    return { serviceError: first.serviceError, compileError: null, results: [] };
  }
  if (first.compileError) {
    return { compileError: first.compileError, results: [] };
  }

  const results = new Array(inputs.length);
  results[0] = first.result;

  // Run remaining test cases with max concurrency of 3
  let nextIdx = 1;
  const workerCount = Math.min(3, inputs.length - 1);
  const workers = Array.from({ length: workerCount }, async () => {
    while (nextIdx < inputs.length) {
      const idx = nextIdx++;
      const res = await runSingleRemote(code, inputs[idx]);
      if (res.serviceError) {
        results[idx] = {
          status: 'Service Error',
          stdout: '',
          stderr: res.serviceError,
          execTime: null,
          exitCode: -1,
          timedOut: false
        };
      } else if (res.compileError) {
        results[idx] = {
          status: 'Compile Error',
          stdout: '',
          stderr: res.compileError,
          execTime: null,
          exitCode: -1,
          timedOut: false
        };
      } else {
        results[idx] = res.result;
      }
    }
  });

  await Promise.all(workers);
  return { compileError: null, results };
}

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('Request payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

function serveStatic(reqPath, res) {
  const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
  const fullPath = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(fullPath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404);
        res.end('Not found');
      } else {
        res.writeHead(500);
        res.end('Server error');
      }
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  try {
    // Health
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        compiler: hasLocalGpp ? 'local-g++' : 'godbolt-g142 (coliru fallback)',
        questionCount: ALL_QUESTIONS.length
      });
    }

    // Random questions (default 2)
    if (req.method === 'GET' && pathname === '/api/questions/random') {
      const count = Math.min(Math.max(Number(url.searchParams.get('count')) || 2, 1), 5);
      const excludeRaw = url.searchParams.get('exclude') || '';
      const exclude = excludeRaw ? excludeRaw.split(',').map((s) => s.trim()).filter(Boolean) : [];
      const questions = getRandomQuestions(count, exclude);
      return sendJson(res, 200, {
        questions,
        totalBank: ALL_QUESTIONS.length
      });
    }

    // Question catalog
    if (req.method === 'GET' && pathname === '/api/questions/catalog') {
      const catalog = ALL_QUESTIONS.map((q) => ({
        id: q.id,
        title: q.title,
        category: q.category,
        difficulty: q.difficulty
      }));
      return sendJson(res, 200, { catalog });
    }

    // Single public question by ID
    const qMatch = pathname.match(/^\/api\/questions\/([a-z0-9-]+)$/);
    if (req.method === 'GET' && qMatch) {
      const q = getQuestionById(qMatch[1]);
      if (!q) return sendJson(res, 404, { error: 'Question not found' });
      return sendJson(res, 200, { question: toPublicQuestion(q) });
    }

    // Solution endpoint
    const solMatch = pathname.match(/^\/api\/questions\/([a-z0-9-]+)\/solution$/);
    if (req.method === 'GET' && solMatch) {
      const q = getQuestionById(solMatch[1]);
      if (!q) return sendJson(res, 404, { error: 'Question not found' });
      return sendJson(res, 200, {
        id: q.id,
        title: q.title,
        solutionCode: q.solutionCode
      });
    }

    // Run custom test case
    if (req.method === 'POST' && pathname === '/api/run-custom') {
      const body = await readJsonBody(req);
      const code = String(body.code || '');
      const stdin = String(body.stdin || '');
      if (!code.trim()) return sendJson(res, 400, { error: 'Please write some C++ code first.' });

      const batch = await compileAndRunBatch(code, [stdin]);
      if (batch.serviceError) return sendJson(res, 503, { error: batch.serviceError });
      if (batch.compileError) {
        return sendJson(res, 200, {
          ok: false,
          status: 'Compile Error',
          compileError: batch.compileError,
          output: '',
          stderr: '',
          execTime: null
        });
      }

      const r = batch.results[0];
      return sendJson(res, 200, {
        ok: r.status === 'OK',
        status: r.status,
        compileError: null,
        output: r.stdout,
        stderr: r.stderr,
        execTime: r.execTime
      });
    }

    // Run sample test case
    if (req.method === 'POST' && pathname === '/api/run-sample') {
      const body = await readJsonBody(req);
      const q = getQuestionById(String(body.questionId || ''));
      const code = String(body.code || '');
      if (!q) return sendJson(res, 404, { error: 'Question not found.' });
      if (!code.trim()) return sendJson(res, 400, { error: 'Please write some C++ code first.' });

      const batch = await compileAndRunBatch(code, [q.sample.input]);
      if (batch.serviceError) return sendJson(res, 503, { error: batch.serviceError });
      if (batch.compileError) {
        return sendJson(res, 200, {
          passed: false,
          status: 'Compile Error',
          compileError: batch.compileError,
          input: q.sample.input,
          expected: q.sample.output,
          actual: '',
          stderr: '',
          execTime: null
        });
      }

      const r = batch.results[0];
      const expectedNorm = normalizeOutput(q.sample.output);
      const actualNorm = normalizeOutput(r.stdout);
      const passed = r.status === 'OK' && actualNorm === expectedNorm;

      return sendJson(res, 200, {
        passed,
        status: r.status === 'OK' ? (passed ? 'Passed' : 'Not Passed') : r.status,
        compileError: null,
        input: q.sample.input,
        expected: q.sample.output,
        actual: r.stdout,
        stderr: r.stderr,
        execTime: r.execTime
      });
    }

    // Run all 6 hidden test cases
    if (req.method === 'POST' && pathname === '/api/submit') {
      const body = await readJsonBody(req);
      const q = getQuestionById(String(body.questionId || ''));
      const code = String(body.code || '');
      if (!q) return sendJson(res, 404, { error: 'Question not found.' });
      if (!code.trim()) return sendJson(res, 400, { error: 'Please write some C++ code first.' });

      const inputs = q.hiddenTests.map((t) => t.input);
      const batch = await compileAndRunBatch(code, inputs);
      if (batch.serviceError) return sendJson(res, 503, { error: batch.serviceError });

      if (batch.compileError) {
        return sendJson(res, 200, {
          compileError: batch.compileError,
          passedCount: 0,
          total: q.hiddenTests.length,
          allPassed: false,
          results: q.hiddenTests.map((_, idx) => ({
            index: idx + 1,
            passed: false,
            status: 'Not Passed',
            detail: 'Compile Error',
            execTime: null
          }))
        });
      }

      const results = q.hiddenTests.map((tc, idx) => {
        const r = batch.results[idx];
        const expectedNorm = normalizeOutput(tc.output);
        const actualNorm = normalizeOutput(r.stdout);
        const passed = r.status === 'OK' && actualNorm === expectedNorm;
        return {
          index: idx + 1,
          passed,
          status: passed ? 'Passed' : 'Not Passed',
          detail: r.status === 'OK' ? (passed ? 'Matched expected output' : 'Wrong Answer') : r.status,
          execTime: r.execTime
        };
      });

      const passedCount = results.filter((r) => r.passed).length;
      return sendJson(res, 200, {
        compileError: null,
        passedCount,
        total: results.length,
        allPassed: passedCount === results.length,
        results
      });
    }

    if (pathname.startsWith('/api/')) {
      return sendJson(res, 404, { error: 'API route not found' });
    }

    // Serve static frontend
    return serveStatic(pathname, res);
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
});

detectLocalGpp().then(() => {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`PS C++ Coding Compiler running at http://localhost:${PORT}`);
    console.log(`Compiler engine: ${hasLocalGpp ? 'Local g++' : 'Online C++17 (Godbolt g142 + Coliru fallback)'}`);
    console.log(`Question bank loaded: ${ALL_QUESTIONS.length} unique questions (6 hidden tests each)`);
  });
});
