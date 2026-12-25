const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFile, spawn } = require('child_process');
const { ALL_QUESTIONS, toPublicQuestion, getRandomQuestions, getNextCycleQuestions, getQuestionById } = require('./data/questions');

const PORT = Number(process.env.PORT) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');
const MAX_BODY_BYTES = 256 * 1024;
const RUN_TIMEOUT_MS = 4000;
const COMPILE_TIMEOUT_MS = 12000;
const SUPPORTED_LANGUAGES = new Set(['cpp', 'c', 'python', 'java']);

const GODBOLT_COMPILERS = {
  cpp: { url: 'https://godbolt.org/api/compiler/g142/compile', lang: 'c++', args: '-std=c++17 -O2' },
  c: { url: 'https://godbolt.org/api/compiler/cg142/compile', lang: 'c', args: '-std=c11 -O2 -lm' },
  python: { url: 'https://godbolt.org/api/compiler/python312/compile', lang: 'python', args: '' },
  java: { url: 'https://godbolt.org/api/compiler/java2102/compile', lang: 'java', args: '' }
};
const COLIRU_URL = 'https://coliru.stacked-crooked.com/compile';

const localTools = {
  cpp: false,
  c: false,
  python: null, // 'python3' or 'python'
  java: false
};

function probeCmd(cmd, args = ['--version']) {
  return new Promise((resolve) => {
    execFile(cmd, args, { timeout: 3000 }, (err) => resolve(!err));
  });
}

async function detectLocalToolchains() {
  const [hasGpp, hasGcc, hasPy3, hasPy, hasJavac, hasJava] = await Promise.all([
    probeCmd('g++', ['--version']),
    probeCmd('gcc', ['--version']),
    probeCmd('python3', ['--version']),
    probeCmd('python', ['--version']),
    probeCmd('javac', ['-version']),
    probeCmd('java', ['-version'])
  ]);
  localTools.cpp = hasGpp;
  localTools.c = hasGcc;
  localTools.python = hasPy3 ? 'python3' : (hasPy ? 'python' : null);
  localTools.java = hasJavac && hasJava;
}

function normalizeLanguage(lang) {
  const v = String(lang || 'cpp').toLowerCase().trim();
  if (v === 'c++' || v === 'cpp17') return 'cpp';
  if (v === 'py' || v === 'python3') return 'python';
  return SUPPORTED_LANGUAGES.has(v) ? v : null;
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

function runCommandWithStdin(cmd, args, stdin, cwd, extraEnv = {}) {
  return new Promise((resolve) => {
    const started = Date.now();
    let stdout = '';
    let stderr = '';
    let finished = false;

    const child = spawn(cmd, args, {
      cwd,
      env: { ...process.env, ...extraEnv },
      stdio: ['pipe', 'pipe', 'pipe']
    });

    const timer = setTimeout(() => {
      if (!finished) {
        finished = true;
        try { child.kill('SIGKILL'); } catch {}
        resolve({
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
        resolve({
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
        resolve({
          status: exitCode === 0 ? 'OK' : 'Runtime Error',
          stdout,
          stderr,
          execTime: Date.now() - started,
          exitCode,
          timedOut: false
        });
      }
    });

    if (stdin) child.stdin.write(stdin);
    child.stdin.end();
  });
}

function execCompile(cmd, args, cwd) {
  return new Promise((resolve) => {
    execFile(cmd, args, { cwd, timeout: COMPILE_TIMEOUT_MS, maxBuffer: 1024 * 1024 }, (err, stdout, stderr) => {
      if (err) {
        resolve({ ok: false, error: stripAnsi(stderr || stdout || err.message || 'Compilation failed.') });
      } else {
        resolve({ ok: true, error: null });
      }
    });
  });
}

function detectJavaClassName(code) {
  const pub = code.match(/\bpublic\s+class\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (pub) return pub[1];
  const anyCls = code.match(/\bclass\s+([A-Za-z_][A-Za-z0-9_]*)/);
  if (anyCls) return anyCls[1];
  return 'Main';
}

async function runWithLocalToolchain(code, inputs, lang) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `ps-${lang}-`));
  const cleanup = () => {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
  };

  try {
    let runCmd = '';
    let runArgs = [];
    let extraEnv = {};

    if (lang === 'cpp') {
      const src = path.join(tmpDir, 'main.cpp');
      const exe = path.join(tmpDir, process.platform === 'win32' ? 'main.exe' : 'main');
      fs.writeFileSync(src, code, 'utf8');
      const comp = await execCompile('g++', ['-std=c++17', '-O2', '-o', exe, src], tmpDir);
      if (!comp.ok) return { compileError: comp.error, results: [] };
      runCmd = exe;
    } else if (lang === 'c') {
      const src = path.join(tmpDir, 'main.c');
      const exe = path.join(tmpDir, process.platform === 'win32' ? 'main.exe' : 'main');
      fs.writeFileSync(src, code, 'utf8');
      const comp = await execCompile('gcc', ['-std=c11', '-O2', '-o', exe, src, '-lm'], tmpDir);
      if (!comp.ok) return { compileError: comp.error, results: [] };
      runCmd = exe;
    } else if (lang === 'python') {
      const src = path.join(tmpDir, 'main.py');
      fs.writeFileSync(src, code, 'utf8');
      runCmd = localTools.python;
      runArgs = ['-u', src];
      extraEnv = { PYTHONIOENCODING: 'utf-8' };
    } else if (lang === 'java') {
      const className = detectJavaClassName(code);
      const src = path.join(tmpDir, `${className}.java`);
      fs.writeFileSync(src, code, 'utf8');
      const comp = await execCompile('javac', ['-encoding', 'UTF-8', src], tmpDir);
      if (!comp.ok) return { compileError: comp.error, results: [] };
      runCmd = 'java';
      runArgs = ['-Xmx256m', '-Xss16m', '-cp', tmpDir, className];
    }

    const results = [];
    for (const stdin of inputs) {
      // eslint-disable-next-line no-await-in-loop
      const r = await runCommandWithStdin(runCmd, runArgs, stdin, tmpDir, extraEnv);
      results.push(r);
    }
    return { compileError: null, results };
  } finally {
    cleanup();
  }
}

async function runSingleGodbolt(code, stdin, lang) {
  const spec = GODBOLT_COMPILERS[lang];
  const response = await fetch(spec.url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      source: code,
      options: {
        userArguments: spec.args,
        executeParameters: { args: '', stdin: stdin || '' },
        compilerOptions: { executorRequest: true },
        filters: { execute: true }
      },
      lang: spec.lang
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

async function runSingleColiruCpp(code, stdin) {
  const b64 = Buffer.from(stdin || '', 'utf8').toString('base64');
  const cmd = `g++ -std=c++17 -O2 main.cpp -o /tmp/psprog 2>&1 || exit 42; printf '%s' '${b64}' | base64 -d | timeout 4 /tmp/psprog`;
  const response = await fetch(COLIRU_URL, {
    method: 'POST',
    body: JSON.stringify({ cmd, src: code }),
    signal: AbortSignal.timeout(15000)
  });
  if (!response.ok) throw new Error(`Coliru HTTP ${response.status}`);
  const text = stripAnsi(await response.text());
  if (/main\.cpp:\d+:\d+:\s*(fatal\s+)?error:/i.test(text)) {
    return { compileError: text };
  }
  return {
    compileError: null,
    result: { status: 'OK', stdout: text, stderr: '', execTime: null, exitCode: 0, timedOut: false }
  };
}

async function runSingleRemote(code, stdin, lang) {
  try {
    return await runSingleGodbolt(code, stdin, lang);
  } catch (err) {
    if (lang === 'cpp') {
      try {
        return await runSingleColiruCpp(code, stdin);
      } catch (fallbackErr) {
        return { serviceError: `Compiler service unavailable (${err.message}; fallback: ${fallbackErr.message})` };
      }
    }
    return { serviceError: `Online ${lang} compiler unavailable (${err.message})` };
  }
}

async function compileAndRunBatch(code, inputs, lang = 'cpp') {
  const hasLocal =
    (lang === 'cpp' && localTools.cpp) ||
    (lang === 'c' && localTools.c) ||
    (lang === 'python' && Boolean(localTools.python)) ||
    (lang === 'java' && localTools.java);

  if (hasLocal) {
    return runWithLocalToolchain(code, inputs, lang);
  }

  if (inputs.length === 0) return { compileError: null, results: [] };

  const first = await runSingleRemote(code, inputs[0], lang);
  if (first.serviceError) return { serviceError: first.serviceError, compileError: null, results: [] };
  if (first.compileError) return { compileError: first.compileError, results: [] };

  const results = new Array(inputs.length);
  results[0] = first.result;

  let nextIdx = 1;
  const workerCount = Math.min(3, inputs.length - 1);
  const workers = Array.from({ length: workerCount }, async () => {
    while (nextIdx < inputs.length) {
      const idx = nextIdx++;
      const res = await runSingleRemote(code, inputs[idx], lang);
      if (res.serviceError) {
        results[idx] = { status: 'Service Error', stdout: '', stderr: res.serviceError, execTime: null, exitCode: -1, timedOut: false };
      } else if (res.compileError) {
        results[idx] = { status: 'Compile Error', stdout: '', stderr: res.compileError, execTime: null, exitCode: -1, timedOut: false };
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
      res.writeHead(err.code === 'ENOENT' ? 404 : 500);
      res.end(err.code === 'ENOENT' ? 'Not found' : 'Server error');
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
    if (req.method === 'GET' && pathname === '/api/health') {
      const nativeCount = [localTools.cpp, localTools.c, Boolean(localTools.python), localTools.java].filter(Boolean).length;
      return sendJson(res, 200, {
        ok: true,
        compiler: nativeCount === 4 ? 'native-all' : (localTools.cpp ? 'local-g++' : 'online-fallback'),
        languages: {
          cpp: localTools.cpp ? 'native' : 'online',
          c: localTools.c ? 'native' : 'online',
          python: localTools.python ? 'native' : 'online',
          java: localTools.java ? 'native' : 'online'
        },
        questionCount: ALL_QUESTIONS.length
      });
    }

    if (req.method === 'POST' && pathname === '/api/questions/next') {
      const body = await readJsonBody(req);
      const count = Math.min(Math.max(Number(body.count) || 2, 1), 5);
      const seenIds = Array.isArray(body.seenIds) ? body.seenIds.map(String) : [];
      const lastPairIds = Array.isArray(body.lastPairIds) ? body.lastPairIds.map(String) : [];
      const next = getNextCycleQuestions(count, seenIds, lastPairIds);
      return sendJson(res, 200, {
        ...next,
        totalBank: ALL_QUESTIONS.length
      });
    }

    if (req.method === 'GET' && pathname === '/api/questions/random') {
      const count = Math.min(Math.max(Number(url.searchParams.get('count')) || 2, 1), 5);
      const excludeRaw = url.searchParams.get('exclude') || '';
      const exclude = excludeRaw ? excludeRaw.split(',').map((s) => s.trim()).filter(Boolean) : [];
      return sendJson(res, 200, {
        questions: getRandomQuestions(count, exclude),
        totalBank: ALL_QUESTIONS.length
      });
    }

    if (req.method === 'GET' && pathname === '/api/questions/catalog') {
      return sendJson(res, 200, {
        catalog: ALL_QUESTIONS.map((q) => ({
          id: q.id,
          title: q.title,
          category: q.category,
          difficulty: q.difficulty
        }))
      });
    }

    const qMatch = pathname.match(/^\/api\/questions\/([a-z0-9-]+)$/);
    if (req.method === 'GET' && qMatch) {
      const q = getQuestionById(qMatch[1]);
      if (!q) return sendJson(res, 404, { error: 'Question not found' });
      return sendJson(res, 200, { question: toPublicQuestion(q) });
    }

    const solMatch = pathname.match(/^\/api\/questions\/([a-z0-9-]+)\/solution$/);
    if (req.method === 'GET' && solMatch) {
      const q = getQuestionById(solMatch[1]);
      if (!q) return sendJson(res, 404, { error: 'Question not found' });
      return sendJson(res, 200, { id: q.id, title: q.title, solutionCode: q.solutionCode });
    }

    if (req.method === 'POST' && pathname === '/api/run-custom') {
      const body = await readJsonBody(req);
      const lang = normalizeLanguage(body.language);
      if (!lang) return sendJson(res, 400, { error: 'Unsupported language.' });
      const code = String(body.code || '');
      const stdin = String(body.stdin || '');
      if (!code.trim()) return sendJson(res, 400, { error: 'Please write some code first.' });

      const batch = await compileAndRunBatch(code, [stdin], lang);
      if (batch.serviceError) return sendJson(res, 503, { error: batch.serviceError });
      if (batch.compileError) {
        return sendJson(res, 200, { ok: false, status: 'Compile Error', compileError: batch.compileError, output: '', stderr: '', execTime: null });
      }
      const r = batch.results[0];
      return sendJson(res, 200, { ok: r.status === 'OK', status: r.status, compileError: null, output: r.stdout, stderr: r.stderr, execTime: r.execTime });
    }

    if (req.method === 'POST' && pathname === '/api/run-sample') {
      const body = await readJsonBody(req);
      const lang = normalizeLanguage(body.language);
      if (!lang) return sendJson(res, 400, { error: 'Unsupported language.' });
      const q = getQuestionById(String(body.questionId || ''));
      const code = String(body.code || '');
      if (!q) return sendJson(res, 404, { error: 'Question not found.' });
      if (!code.trim()) return sendJson(res, 400, { error: 'Please write some code first.' });

      const batch = await compileAndRunBatch(code, [q.sample.input], lang);
      if (batch.serviceError) return sendJson(res, 503, { error: batch.serviceError });
      if (batch.compileError) {
        return sendJson(res, 200, {
          passed: false, status: 'Compile Error', compileError: batch.compileError,
          input: q.sample.input, expected: q.sample.output, actual: '', stderr: '', execTime: null
        });
      }
      const r = batch.results[0];
      const passed = r.status === 'OK' && normalizeOutput(r.stdout) === normalizeOutput(q.sample.output);
      return sendJson(res, 200, {
        passed, status: r.status === 'OK' ? (passed ? 'Passed' : 'Not Passed') : r.status,
        compileError: null, input: q.sample.input, expected: q.sample.output, actual: r.stdout, stderr: r.stderr, execTime: r.execTime
      });
    }

    if (req.method === 'POST' && pathname === '/api/submit') {
      const body = await readJsonBody(req);
      const lang = normalizeLanguage(body.language);
      if (!lang) return sendJson(res, 400, { error: 'Unsupported language.' });
      const q = getQuestionById(String(body.questionId || ''));
      const code = String(body.code || '');
      if (!q) return sendJson(res, 404, { error: 'Question not found.' });
      if (!code.trim()) return sendJson(res, 400, { error: 'Please write some code first.' });

      const inputs = q.hiddenTests.map((t) => t.input);
      const batch = await compileAndRunBatch(code, inputs, lang);
      if (batch.serviceError) return sendJson(res, 503, { error: batch.serviceError });

      if (batch.compileError) {
        return sendJson(res, 200, {
          compileError: batch.compileError, passedCount: 0, total: q.hiddenTests.length, allPassed: false,
          results: q.hiddenTests.map((_, idx) => ({ index: idx + 1, passed: false, status: 'Not Passed', detail: 'Compile Error', execTime: null }))
        });
      }

      const results = q.hiddenTests.map((tc, idx) => {
        const r = batch.results[idx];
        const passed = r.status === 'OK' && normalizeOutput(r.stdout) === normalizeOutput(tc.output);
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
        compileError: null, passedCount, total: results.length, allPassed: passedCount === results.length, results
      });
    }

    if (pathname.startsWith('/api/')) return sendJson(res, 404, { error: 'API route not found' });
    return serveStatic(pathname, res);
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'Internal server error' });
  }
});

detectLocalToolchains().then(() => {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`PS CodeLab Portal running at http://localhost:${PORT}`);
    console.log('Toolchains:', localTools);
    console.log(`Question bank loaded: ${ALL_QUESTIONS.length} unique questions (6 hidden tests each)`);
  });
});
