const state = {
  questions: [],
  activeIndex: 0,
  codeById: {},
  customInputById: {},
  customResultById: {},
  sampleResultById: {},
  hiddenResultById: {},
  solutionById: {},
  solutionOpenById: {},
  catalog: [],
  busy: false
};

const els = {
  compilerBadge: document.getElementById('compilerBadge'),
  bankCountBadge: document.getElementById('bankCountBadge'),
  newRandomBtn: document.getElementById('newRandomBtn'),
  browseAllBtn: document.getElementById('browseAllBtn'),
  questionTabs: document.getElementById('questionTabs'),
  problemPane: document.getElementById('problemPane'),
  codeEditor: document.getElementById('codeEditor'),
  codeHighlight: document.getElementById('codeHighlight'),
  lineNumbers: document.getElementById('lineNumbers'),
  resetCodeBtn: document.getElementById('resetCodeBtn'),
  runSampleBtn: document.getElementById('runSampleBtn'),
  runCustomBtn: document.getElementById('runCustomBtn'),
  submitHiddenBtn: document.getElementById('submitHiddenBtn'),
  hiddenSummary: document.getElementById('hiddenSummary'),
  hiddenCompileErr: document.getElementById('hiddenCompileErr'),
  hiddenGrid: document.getElementById('hiddenGrid'),
  hiddenTabBadge: document.getElementById('hiddenTabBadge'),
  sampleTabBadge: document.getElementById('sampleTabBadge'),
  sampleResultBox: document.getElementById('sampleResultBox'),
  customInput: document.getElementById('customInput'),
  customOutput: document.getElementById('customOutput'),
  customMeta: document.getElementById('customMeta'),
  fillSampleCustomBtn: document.getElementById('fillSampleCustomBtn'),
  catalogModal: document.getElementById('catalogModal'),
  closeCatalogBtn: document.getElementById('closeCatalogBtn'),
  catalogSearch: document.getElementById('catalogSearch'),
  catalogList: document.getElementById('catalogList')
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getActiveQuestion() {
  return state.questions[state.activeIndex] || null;
}

function setBusy(isBusy) {
  state.busy = isBusy;
  els.runSampleBtn.disabled = isBusy;
  els.runCustomBtn.disabled = isBusy;
  els.submitHiddenBtn.disabled = isBusy;
  els.newRandomBtn.disabled = isBusy;
}

const CPP_KEYWORDS = new Set([
  'alignas', 'alignof', 'and', 'auto', 'break', 'case', 'catch', 'class', 'const',
  'constexpr', 'continue', 'default', 'delete', 'do', 'else', 'enum', 'explicit',
  'extern', 'false', 'for', 'friend', 'goto', 'if', 'inline', 'mutable',
  'namespace', 'new', 'noexcept', 'not', 'nullptr', 'operator', 'or', 'private',
  'protected', 'public', 'return', 'sizeof', 'static', 'struct', 'switch',
  'template', 'this', 'throw', 'true', 'try', 'typedef', 'typename', 'using',
  'virtual', 'while'
]);

const CPP_TYPES = new Set([
  'bool', 'char', 'double', 'float', 'int', 'long', 'short', 'signed', 'unsigned',
  'void', 'size_t', 'string', 'vector', 'stack', 'queue', 'deque', 'set', 'map',
  'unordered_set', 'unordered_map', 'pair', 'stringstream', 'cin', 'cout', 'cerr',
  'endl', 'getline', 'std', 'min', 'max', 'swap', 'sort', 'reverse', 'abs'
]);

const OPEN_TO_CLOSE = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
const CLOSE_BRACKETS = { ')': '(', '}': '{', ']': '[' };
const OPEN_BRACKETS = new Set(['(', '{', '[']);
const CLOSE_SKIP_CHARS = new Set([')', '}', ']', '"', "'"]);

function syncEditorScroll() {
  els.lineNumbers.scrollTop = els.codeEditor.scrollTop;
  if (els.codeHighlight) {
    els.codeHighlight.scrollTop = els.codeEditor.scrollTop;
    els.codeHighlight.scrollLeft = els.codeEditor.scrollLeft;
  }
}

function tokenizeCpp(code) {
  const tokens = [];
  const bracketStack = [];
  const pairMap = new Map();
  let i = 0;
  const n = code.length;

  while (i < n) {
    const ch = code[i];

    // Single-line comment
    if (ch === '/' && code[i + 1] === '/') {
      const start = i;
      i += 2;
      while (i < n && code[i] !== '\n') i++;
      tokens.push({ type: 'comment', text: code.slice(start, i) });
      continue;
    }

    // Multi-line comment
    if (ch === '/' && code[i + 1] === '*') {
      const start = i;
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++;
      if (i < n) i += 2;
      tokens.push({ type: 'comment', text: code.slice(start, i) });
      continue;
    }

    // Preprocessor directive at line start (ignoring leading spaces/tabs)
    if (ch === '#') {
      let lineStart = i;
      while (lineStart > 0 && (code[lineStart - 1] === ' ' || code[lineStart - 1] === '\t')) {
        lineStart--;
      }
      if (lineStart === 0 || code[lineStart - 1] === '\n') {
        const start = i;
        while (i < n && code[i] !== '\n') i++;
        tokens.push({ type: 'preproc', text: code.slice(start, i) });
        continue;
      }
    }

    // String or character literal
    if (ch === '"' || ch === "'") {
      const quote = ch;
      const start = i;
      i++;
      while (i < n) {
        if (code[i] === '\\' && i + 1 < n) {
          i += 2;
          continue;
        }
        if (code[i] === quote) {
          i++;
          break;
        }
        if (code[i] === '\n') break;
        i++;
      }
      tokens.push({ type: 'string', text: code.slice(start, i) });
      continue;
    }

    // Opening bracket: (, {, [
    if (OPEN_BRACKETS.has(ch)) {
      const depth = bracketStack.length;
      bracketStack.push({ ch, index: i, depth, tokenIdx: tokens.length });
      tokens.push({ type: 'bracket', text: ch, depth: depth % 6, index: i, unmatched: false });
      i++;
      continue;
    }

    // Closing bracket: ), }, ]
    if (CLOSE_BRACKETS[ch]) {
      const expected = CLOSE_BRACKETS[ch];
      if (bracketStack.length > 0 && bracketStack[bracketStack.length - 1].ch === expected) {
        const open = bracketStack.pop();
        pairMap.set(open.index, i);
        pairMap.set(i, open.index);
        tokens.push({ type: 'bracket', text: ch, depth: open.depth % 6, index: i, unmatched: false });
      } else {
        tokens.push({ type: 'bracket', text: ch, depth: 0, index: i, unmatched: true });
      }
      i++;
      continue;
    }

    // Numbers
    if (ch >= '0' && ch <= '9') {
      const start = i;
      i++;
      while (i < n && /[0-9a-fA-FxX._]/.test(code[i])) i++;
      tokens.push({ type: 'num', text: code.slice(start, i) });
      continue;
    }

    // Identifiers / keywords / types
    if (/[A-Za-z_]/.test(ch)) {
      const start = i;
      i++;
      while (i < n && /[A-Za-z0-9_]/.test(code[i])) i++;
      const word = code.slice(start, i);
      if (CPP_KEYWORDS.has(word)) {
        tokens.push({ type: 'kw', text: word });
      } else if (CPP_TYPES.has(word)) {
        tokens.push({ type: 'type', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      continue;
    }

    // Plain character
    tokens.push({ type: 'plain', text: ch });
    i++;
  }

  // Mark any leftover unclosed opening brackets visually as error only if desired
  return { tokens, pairMap };
}

function renderCodeHighlight() {
  if (!els.codeHighlight) return;
  const code = els.codeEditor.value;
  const caret = els.codeEditor.selectionStart;
  const { tokens, pairMap } = tokenizeCpp(code);

  // Detect active matching bracket pair next to caret
  let matchA = -1;
  let matchB = -1;
  if (els.codeEditor.selectionStart === els.codeEditor.selectionEnd) {
    if (pairMap.has(caret - 1)) {
      matchA = caret - 1;
      matchB = pairMap.get(caret - 1);
    } else if (pairMap.has(caret)) {
      matchA = caret;
      matchB = pairMap.get(caret);
    }
  }

  let html = '';
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    const safe = escapeHtml(t.text);
    if (t.type === 'bracket') {
      const isMatch = t.index === matchA || t.index === matchB;
      const cls = t.unmatched ? 'brk-err' : `brk-${t.depth}${isMatch ? ' brk-match' : ''}`;
      html += `<span class="${cls}">${safe}</span>`;
    } else if (t.type === 'comment') {
      html += `<span class="tok-comment">${safe}</span>`;
    } else if (t.type === 'string') {
      html += `<span class="tok-string">${safe}</span>`;
    } else if (t.type === 'preproc') {
      html += `<span class="tok-preproc">${safe}</span>`;
    } else if (t.type === 'kw') {
      html += `<span class="tok-kw">${safe}</span>`;
    } else if (t.type === 'type') {
      html += `<span class="tok-type">${safe}</span>`;
    } else if (t.type === 'num') {
      html += `<span class="tok-num">${safe}</span>`;
    } else {
      html += safe;
    }
  }

  // Trailing newline ensures the final empty line stays scrollable & aligned
  if (code.endsWith('\n')) html += '\n';
  els.codeHighlight.innerHTML = html;
  syncEditorScroll();
}

function updateLineNumbers() {
  const lines = els.codeEditor.value.split('\n').length;
  let out = '';
  for (let i = 1; i <= lines; i++) {
    out += i + (i < lines ? '\n' : '');
  }
  els.lineNumbers.textContent = out || '1';
  renderCodeHighlight();
}

function replaceEditorRange(start, end, text, newCursorStart, newCursorEnd = newCursorStart) {
  const val = els.codeEditor.value;
  els.codeEditor.value = val.slice(0, start) + text + val.slice(end);
  els.codeEditor.selectionStart = newCursorStart;
  els.codeEditor.selectionEnd = newCursorEnd;
  const q = getActiveQuestion();
  if (q) state.codeById[q.id] = els.codeEditor.value;
  updateLineNumbers();
}

function switchResultTab(tabName) {
  document.querySelectorAll('.rtab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.rtab-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.id === `tab-${tabName}`);
  });
}

function renderQuestionTabs() {
  els.questionTabs.innerHTML = state.questions
    .map((q, idx) => {
      const hr = state.hiddenResultById[q.id];
      let statusHtml = `<span class="qtab-status">0 / 6 Hidden</span>`;
      if (hr) {
        if (hr.allPassed) {
          statusHtml = `<span class="qtab-status all-passed">✓ ${hr.passedCount}/${hr.total} PASSED</span>`;
        } else {
          statusHtml = `<span class="qtab-status partial">${hr.passedCount}/${hr.total} Passed</span>`;
        }
      }
      return `
        <button class="qtab ${idx === state.activeIndex ? 'active' : ''}" data-qidx="${idx}" type="button">
          <span class="qtab-left">
            <span class="qtab-num">Q${idx + 1}</span>
            <span class="qtab-title">${escapeHtml(q.title)}</span>
          </span>
          ${statusHtml}
        </button>
      `;
    })
    .join('');

  els.questionTabs.querySelectorAll('.qtab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.qidx);
      if (idx !== state.activeIndex) {
        state.activeIndex = idx;
        renderAll();
      }
    });
  });
}

function renderProblemPane() {
  const q = getActiveQuestion();
  if (!q) {
    els.problemPane.innerHTML = `<div class="loading-state">No question loaded.</div>`;
    return;
  }

  const diffClass = q.difficulty.toLowerCase() === 'medium' ? 'badge-medium' : 'badge-easy';
  const isSolOpen = Boolean(state.solutionOpenById[q.id]);
  const solCode = state.solutionById[q.id];

  els.problemPane.innerHTML = `
    <div class="prob-header">
      <span class="badge ${diffClass}">${escapeHtml(q.difficulty)}</span>
      <span class="badge badge-cat">${escapeHtml(q.category)}</span>
      <span class="badge badge-hidden">1 Sample • 6 Hidden Tests</span>
    </div>
    <h1 class="prob-title">Question ${state.activeIndex + 1}: ${escapeHtml(q.title)}</h1>

    <div class="prob-section">
      <h3>Problem Statement</h3>
      <div class="prob-statement">${escapeHtml(q.statement)}</div>
    </div>

    <div class="prob-section">
      <h3>Input Format</h3>
      <div class="prob-box">${escapeHtml(q.inputFormat)}</div>
    </div>

    <div class="prob-section">
      <h3>Output Format</h3>
      <div class="prob-box">${escapeHtml(q.outputFormat)}</div>
    </div>

    <div class="prob-section">
      <h3>Constraints</h3>
      <div class="prob-box">${escapeHtml(q.constraints)}</div>
    </div>

    <div class="prob-section">
      <div class="sample-card">
        <div class="sample-card-head">
          <span>Sample Test Case</span>
          <button class="link-btn" id="copySampleBtn" type="button">Copy to Custom Input →</button>
        </div>
        <div class="sample-io-grid">
          <div>
            <div class="sample-io-label">Sample Input</div>
            <pre class="sample-pre">${escapeHtml(q.sample.input)}</pre>
          </div>
          <div>
            <div class="sample-io-label">Sample Output</div>
            <pre class="sample-pre">${escapeHtml(q.sample.output)}</pre>
          </div>
        </div>
        ${q.sample.explanation ? `<div class="sample-exp"><strong>Explanation:</strong> ${escapeHtml(q.sample.explanation)}</div>` : ''}
      </div>
    </div>

    <div class="solution-box">
      <div class="solution-head">
        <span class="solution-head-title">Need help? View Beginner-Friendly C++ Solution</span>
        <div style="display:flex;gap:6px;">
          ${isSolOpen && solCode ? `<button class="btn btn-sm btn-secondary" id="loadSolutionBtn" type="button">Load into Editor</button>` : ''}
          <button class="btn btn-sm btn-ghost" id="toggleSolutionBtn" type="button">${isSolOpen ? 'Hide' : 'Show Solution'}</button>
        </div>
      </div>
      ${
        isSolOpen
          ? `<div class="solution-code-wrap"><pre class="solution-code">${escapeHtml(solCode || 'Loading solution...')}</pre></div>`
          : ''
      }
    </div>
  `;

  document.getElementById('copySampleBtn')?.addEventListener('click', () => {
    state.customInputById[q.id] = q.sample.input;
    els.customInput.value = q.sample.input;
    switchResultTab('custom');
    els.customInput.focus();
  });

  document.getElementById('toggleSolutionBtn')?.addEventListener('click', async () => {
    const next = !state.solutionOpenById[q.id];
    state.solutionOpenById[q.id] = next;
    if (next && !state.solutionById[q.id]) {
      renderProblemPane();
      try {
        const res = await fetch(`/api/questions/${encodeURIComponent(q.id)}/solution`);
        const data = await res.json();
        state.solutionById[q.id] = data.solutionCode || '// Solution unavailable';
      } catch {
        state.solutionById[q.id] = '// Failed to load solution';
      }
    }
    renderProblemPane();
  });

  document.getElementById('loadSolutionBtn')?.addEventListener('click', () => {
    if (solCode) {
      state.codeById[q.id] = solCode;
      els.codeEditor.value = solCode;
      updateLineNumbers();
    }
  });
}

function renderHiddenResults(running = false) {
  const q = getActiveQuestion();
  if (!q) return;

  const hr = state.hiddenResultById[q.id];

  if (running) {
    els.hiddenSummary.className = 'hidden-summary';
    els.hiddenSummary.innerHTML = `<span>Compiling and running all 6 hidden test cases...</span>`;
    els.hiddenCompileErr.classList.add('hidden');
    els.hiddenTabBadge.className = 'rtab-badge';
    els.hiddenTabBadge.textContent = '...';
    els.hiddenGrid.innerHTML = Array.from({ length: 6 }, (_, i) => `
      <div class="htc-card running">
        <div class="htc-top">
          <span class="htc-name">Hidden Test ${i + 1}</span>
          <span class="htc-status">Running</span>
        </div>
        <div class="htc-detail"><span>Executing C++ binary...</span></div>
      </div>
    `).join('');
    return;
  }

  if (!hr) {
    els.hiddenSummary.className = 'hidden-summary';
    els.hiddenSummary.innerHTML = `<span>Click <strong>Run 6 Hidden Tests</strong> to compile and grade your C++ code against all 6 hidden test cases.</span>`;
    els.hiddenCompileErr.classList.add('hidden');
    els.hiddenTabBadge.className = 'rtab-badge';
    els.hiddenTabBadge.textContent = '—';
    els.hiddenGrid.innerHTML = Array.from({ length: 6 }, (_, i) => `
      <div class="htc-card">
        <div class="htc-top">
          <span class="htc-name">Hidden Test ${i + 1}</span>
          <span class="htc-status">Not Run</span>
        </div>
        <div class="htc-detail"><span>Input &amp; expected output hidden</span></div>
      </div>
    `).join('');
    return;
  }

  if (hr.allPassed) {
    els.hiddenSummary.className = 'hidden-summary all-pass';
    els.hiddenSummary.innerHTML = `<span>✓ ALL ${hr.passedCount} / ${hr.total} HIDDEN TEST CASES PASSED!</span><span>Great job!</span>`;
    els.hiddenTabBadge.className = 'rtab-badge pass';
    els.hiddenTabBadge.textContent = `${hr.passedCount}/${hr.total}`;
  } else {
    els.hiddenSummary.className = 'hidden-summary some-fail';
    els.hiddenSummary.innerHTML = `<span>✗ ${hr.passedCount} / ${hr.total} Passed — ${hr.total - hr.passedCount} Not Passed</span><span>Check your logic &amp; retry</span>`;
    els.hiddenTabBadge.className = 'rtab-badge fail';
    els.hiddenTabBadge.textContent = `${hr.passedCount}/${hr.total}`;
  }

  if (hr.compileError) {
    els.hiddenCompileErr.textContent = `Compilation Error:\n${hr.compileError}`;
    els.hiddenCompileErr.classList.remove('hidden');
  } else {
    els.hiddenCompileErr.classList.add('hidden');
  }

  els.hiddenGrid.innerHTML = hr.results
    .map((r) => {
      const cls = r.passed ? 'passed' : 'failed';
      const label = r.passed ? '✓ PASSED' : '✗ NOT PASSED';
      const timeTxt = typeof r.execTime === 'number' ? `${r.execTime} ms` : '';
      return `
        <div class="htc-card ${cls}">
          <div class="htc-top">
            <span class="htc-name">Hidden Test ${r.index}</span>
            <span class="htc-status">${label}</span>
          </div>
          <div class="htc-detail">
            <span>${escapeHtml(r.detail)}</span>
            <span>${escapeHtml(timeTxt)}</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderSampleResult(running = false) {
  const q = getActiveQuestion();
  if (!q) return;

  const sr = state.sampleResultById[q.id];
  if (running) {
    els.sampleTabBadge.className = 'rtab-badge';
    els.sampleTabBadge.textContent = '...';
    els.sampleResultBox.innerHTML = `<div class="empty-hint">Compiling and running sample test case...</div>`;
    return;
  }

  if (!sr) {
    els.sampleTabBadge.className = 'rtab-badge';
    els.sampleTabBadge.textContent = '—';
    els.sampleResultBox.innerHTML = `<div class="empty-hint">Click <strong>Run Sample</strong> (or press <code>Ctrl + Enter</code>) to test your code against the sample input.</div>`;
    return;
  }

  els.sampleTabBadge.className = `rtab-badge ${sr.passed ? 'pass' : 'fail'}`;
  els.sampleTabBadge.textContent = sr.passed ? 'PASS' : 'FAIL';

  const statusText = sr.passed ? '✓ Sample Test Case PASSED' : `✗ Sample Test Case ${sr.status.toUpperCase()}`;
  const timeText = typeof sr.execTime === 'number' ? `${sr.execTime} ms` : '';

  let html = `
    <div class="sample-status-bar ${sr.passed ? 'pass' : 'fail'}">
      <span>${escapeHtml(statusText)}</span>
      <span>${escapeHtml(timeText)}</span>
    </div>
  `;

  if (sr.compileError) {
    html += `<div class="compile-err-box">${escapeHtml(sr.compileError)}</div>`;
  } else {
    html += `
      <div class="sample-res-grid">
        <div>
          <div class="sample-io-label">Sample Input</div>
          <pre class="sample-pre">${escapeHtml(sr.input)}</pre>
        </div>
        <div>
          <div class="sample-io-label">Expected Output</div>
          <pre class="sample-pre">${escapeHtml(sr.expected)}</pre>
        </div>
        <div>
          <div class="sample-io-label">Your Output</div>
          <pre class="sample-pre">${escapeHtml(sr.actual || (sr.stderr ? `[stderr]\n${sr.stderr}` : '(empty output)'))}</pre>
        </div>
      </div>
    `;
  }

  els.sampleResultBox.innerHTML = html;
}

function renderCustomPane() {
  const q = getActiveQuestion();
  if (!q) return;

  els.customInput.value = state.customInputById[q.id] ?? '';
  const cr = state.customResultById[q.id];
  if (!cr) {
    els.customOutput.className = 'custom-output';
    els.customOutput.textContent = 'Run your custom test case to see output here.';
    els.customMeta.textContent = '';
    return;
  }

  const metaParts = [cr.status];
  if (typeof cr.execTime === 'number') metaParts.push(`${cr.execTime} ms`);
  els.customMeta.textContent = metaParts.join(' • ');

  if (cr.compileError) {
    els.customOutput.className = 'custom-output is-error';
    els.customOutput.textContent = cr.compileError;
  } else if (cr.status !== 'OK') {
    els.customOutput.className = 'custom-output is-error';
    els.customOutput.textContent = [cr.output, cr.stderr].filter(Boolean).join('\n') || cr.status;
  } else {
    els.customOutput.className = 'custom-output';
    els.customOutput.textContent = cr.output !== '' ? cr.output : '(no output printed)';
  }
}

function renderAll() {
  renderQuestionTabs();
  renderProblemPane();
  const q = getActiveQuestion();
  if (q) {
    if (state.codeById[q.id] === undefined) {
      state.codeById[q.id] = q.starterCode;
    }
    els.codeEditor.value = state.codeById[q.id];
    updateLineNumbers();
  }
  renderHiddenResults(false);
  renderSampleResult(false);
  renderCustomPane();
}

async function fetchHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    els.compilerBadge.textContent =
      data.compiler === 'local-g++' ? '● Local g++ Ready' : '● Online C++17 Ready';
    els.bankCountBadge.textContent = `${data.questionCount} Questions`;
  } catch {
    els.compilerBadge.textContent = 'Compiler Offline';
  }
}

async function loadRandomPair() {
  const exclude = state.questions.map((q) => q.id).join(',');
  setBusy(true);
  els.problemPane.innerHTML = `<div class="loading-state">Generating 2 fresh random questions...</div>`;
  try {
    const res = await fetch(`/api/questions/random?count=2&exclude=${encodeURIComponent(exclude)}`);
    const data = await res.json();
    state.questions = data.questions || [];
    state.activeIndex = 0;
    els.bankCountBadge.textContent = `${data.totalBank} Questions`;
    for (const q of state.questions) {
      if (state.codeById[q.id] === undefined) {
        state.codeById[q.id] = q.starterCode;
      }
      if (state.customInputById[q.id] === undefined) {
        state.customInputById[q.id] = q.sample.input;
      }
    }
    renderAll();
    switchResultTab('hidden');
  } catch (err) {
    els.problemPane.innerHTML = `<div class="loading-state">Failed to load questions: ${escapeHtml(err.message)}</div>`;
  } finally {
    setBusy(false);
  }
}

async function runSample() {
  const q = getActiveQuestion();
  if (!q || state.busy) return;
  const code = els.codeEditor.value;
  state.codeById[q.id] = code;

  switchResultTab('sample');
  renderSampleResult(true);
  setBusy(true);
  try {
    const res = await fetch('/api/run-sample', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: q.id, code })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Execution failed');
    state.sampleResultById[q.id] = data;
    renderSampleResult(false);
  } catch (err) {
    state.sampleResultById[q.id] = {
      passed: false,
      status: 'Error',
      compileError: err.message,
      input: q.sample.input,
      expected: q.sample.output,
      actual: ''
    };
    renderSampleResult(false);
  } finally {
    setBusy(false);
  }
}

async function runCustom() {
  const q = getActiveQuestion();
  if (!q || state.busy) return;
  const code = els.codeEditor.value;
  const stdin = els.customInput.value;
  state.codeById[q.id] = code;
  state.customInputById[q.id] = stdin;

  switchResultTab('custom');
  els.customOutput.className = 'custom-output';
  els.customOutput.textContent = 'Compiling & running with your custom input...';
  els.customMeta.textContent = 'Running...';
  setBusy(true);
  try {
    const res = await fetch('/api/run-custom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, stdin })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Execution failed');
    state.customResultById[q.id] = data;
    renderCustomPane();
  } catch (err) {
    state.customResultById[q.id] = {
      ok: false,
      status: 'Error',
      compileError: err.message,
      output: '',
      execTime: null
    };
    renderCustomPane();
  } finally {
    setBusy(false);
  }
}

async function submitHidden() {
  const q = getActiveQuestion();
  if (!q || state.busy) return;
  const code = els.codeEditor.value;
  state.codeById[q.id] = code;

  switchResultTab('hidden');
  renderHiddenResults(true);
  setBusy(true);
  try {
    const res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: q.id, code })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Submission failed');
    state.hiddenResultById[q.id] = data;
    renderHiddenResults(false);
    renderQuestionTabs();
  } catch (err) {
    state.hiddenResultById[q.id] = {
      compileError: err.message,
      passedCount: 0,
      total: 6,
      allPassed: false,
      results: Array.from({ length: 6 }, (_, i) => ({
        index: i + 1,
        passed: false,
        status: 'Not Passed',
        detail: 'Service Error',
        execTime: null
      }))
    };
    renderHiddenResults(false);
    renderQuestionTabs();
  } finally {
    setBusy(false);
  }
}

function renderCatalog(filterText = '') {
  const needle = filterText.trim().toLowerCase();
  const filtered = state.catalog.filter(
    (item) =>
      !needle ||
      item.title.toLowerCase().includes(needle) ||
      item.category.toLowerCase().includes(needle) ||
      item.difficulty.toLowerCase().includes(needle)
  );
  els.catalogList.innerHTML = filtered
    .map(
      (item) => `
      <button class="catalog-item" data-qid="${escapeHtml(item.id)}" type="button">
        <span class="catalog-item-title">${escapeHtml(item.title)}</span>
        <span class="catalog-item-meta">
          <span>${escapeHtml(item.category)}</span>
          <span>•</span>
          <span>${escapeHtml(item.difficulty)}</span>
        </span>
      </button>
    `
    )
    .join('');

  els.catalogList.querySelectorAll('.catalog-item').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const qid = btn.dataset.qid;
      try {
        const res = await fetch(`/api/questions/${encodeURIComponent(qid)}`);
        const data = await res.json();
        if (data.question) {
          state.questions[state.activeIndex] = data.question;
          if (state.codeById[qid] === undefined) state.codeById[qid] = data.question.starterCode;
          if (state.customInputById[qid] === undefined) state.customInputById[qid] = data.question.sample.input;
          els.catalogModal.classList.add('hidden');
          renderAll();
        }
      } catch {}
    });
  });
}

// Event Wiring
els.newRandomBtn.addEventListener('click', loadRandomPair);
els.runSampleBtn.addEventListener('click', runSample);
els.runCustomBtn.addEventListener('click', runCustom);
els.submitHiddenBtn.addEventListener('click', submitHidden);

els.resetCodeBtn.addEventListener('click', () => {
  const q = getActiveQuestion();
  if (!q) return;
  state.codeById[q.id] = q.starterCode;
  els.codeEditor.value = q.starterCode;
  updateLineNumbers();
});

els.fillSampleCustomBtn.addEventListener('click', () => {
  const q = getActiveQuestion();
  if (!q) return;
  state.customInputById[q.id] = q.sample.input;
  els.customInput.value = q.sample.input;
});

els.codeEditor.addEventListener('input', () => {
  const q = getActiveQuestion();
  if (q) state.codeById[q.id] = els.codeEditor.value;
  updateLineNumbers();
});

els.codeEditor.addEventListener('scroll', syncEditorScroll);

els.codeEditor.addEventListener('click', renderCodeHighlight);
els.codeEditor.addEventListener('keyup', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) {
    renderCodeHighlight();
  }
});

els.codeEditor.addEventListener('keydown', (e) => {
  const editor = els.codeEditor;
  const val = editor.value;
  const start = editor.selectionStart;
  const end = editor.selectionEnd;

  // Shortcut: Ctrl+Enter / Cmd+Enter runs sample test
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runSample();
    return;
  }

  // Leave other modified shortcuts (Ctrl+C, Ctrl+Z, Ctrl+V, etc.) native
  if (e.ctrlKey || e.metaKey || e.altKey) {
    return;
  }

  // Tab inserts 4 spaces
  if (e.key === 'Tab') {
    e.preventDefault();
    replaceEditorRange(start, end, '    ', start + 4);
    return;
  }

  // Auto-skip over closing bracket / quote if already typed ahead
  if (CLOSE_SKIP_CHARS.has(e.key) && start === end && val[start] === e.key) {
    e.preventDefault();
    editor.selectionStart = editor.selectionEnd = start + 1;
    renderCodeHighlight();
    return;
  }

  // Auto-close brackets and quotes: (, {, [, ", '
  if (OPEN_TO_CLOSE[e.key]) {
    const close = OPEN_TO_CLOSE[e.key];
    // For single quotes in C++ or double quotes, wrap if selected; otherwise auto-pair
    e.preventDefault();
    if (start !== end) {
      const selected = val.slice(start, end);
      replaceEditorRange(start, end, e.key + selected + close, start + 1, end + 1);
    } else {
      replaceEditorRange(start, end, e.key + close, start + 1);
    }
    return;
  }

  // Smart Backspace: remove matching empty pair together
  if (e.key === 'Backspace' && start === end && start > 0) {
    const prev = val[start - 1];
    const next = val[start];
    if (OPEN_TO_CLOSE[prev] && OPEN_TO_CLOSE[prev] === next) {
      e.preventDefault();
      replaceEditorRange(start - 1, start + 1, '', start - 1);
      return;
    }
  }

  // Smart Enter: preserve indentation and expand bracket pairs cleanly
  if (e.key === 'Enter' && start === end) {
    const lineStart = val.lastIndexOf('\n', start - 1) + 1;
    const currentLine = val.slice(lineStart, start);
    const indentMatch = currentLine.match(/^[ \t]*/);
    const indent = indentMatch ? indentMatch[0] : '';
    const prev = val[start - 1];
    const next = val[start];

    if ((prev === '{' && next === '}') || (prev === '(' && next === ')') || (prev === '[' && next === ']')) {
      e.preventDefault();
      const inserted = '\n' + indent + '    \n' + indent;
      const caretPos = start + 1 + indent.length + 4;
      replaceEditorRange(start, end, inserted, caretPos);
      return;
    }

    if (prev === '{' || indent.length > 0) {
      e.preventDefault();
      const extra = prev === '{' ? '    ' : '';
      const inserted = '\n' + indent + extra;
      replaceEditorRange(start, end, inserted, start + inserted.length);
      return;
    }
  }
});

els.customInput.addEventListener('input', () => {
  const q = getActiveQuestion();
  if (q) state.customInputById[q.id] = els.customInput.value;
});

document.querySelectorAll('.rtab').forEach((btn) => {
  btn.addEventListener('click', () => switchResultTab(btn.dataset.tab));
});

els.browseAllBtn.addEventListener('click', async () => {
  els.catalogModal.classList.remove('hidden');
  if (state.catalog.length === 0) {
    try {
      const res = await fetch('/api/questions/catalog');
      const data = await res.json();
      state.catalog = data.catalog || [];
    } catch {}
  }
  renderCatalog(els.catalogSearch.value);
  els.catalogSearch.focus();
});

els.closeCatalogBtn.addEventListener('click', () => {
  els.catalogModal.classList.add('hidden');
});

els.catalogModal.addEventListener('click', (e) => {
  if (e.target === els.catalogModal) els.catalogModal.classList.add('hidden');
});

els.catalogSearch.addEventListener('input', () => renderCatalog(els.catalogSearch.value));

// Initialize
fetchHealth();
loadRandomPair();
