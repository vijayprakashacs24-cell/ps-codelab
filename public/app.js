const state = {
  questions: [],
  activeIndex: 0,
  language: 'cpp',
  codeById: {}, // keyed by `${questionId}::${language}`
  customInputById: {},
  customResultById: {},
  sampleResultById: {},
  hiddenResultById: {},
  solutionById: {},
  solutionOpenById: {},
  catalog: [],
  seenIds: [],
  cycle: 1,
  totalBank: 572,
  busy: false,

  // Safe Browser Test Mode state
  testActive: false,
  testSubmitted: false,
  tabWarnings: 0,
  lastWarnTime: 0,
  startedAt: null,
  timerHandle: null,
  studentName: 'Student',
  studentRoll: 'SAFE-TEST'
};

const LANG_META = {
  cpp: {
    label: 'C++17',
    file: 'main.cpp',
    color: '#38bdf8',
    starter: () => `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your C++ code here\n\n    return 0;\n}`
  },
  c: {
    label: 'C (C11)',
    file: 'main.c',
    color: '#2dd4bf',
    starter: () => `#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main() {\n    // Write your C code here\n\n    return 0;\n}`
  },
  python: {
    label: 'Python 3',
    file: 'main.py',
    color: '#facc15',
    starter: () => `import sys\n\ndef main():\n    data = sys.stdin.read()\n    # Write your Python code here\n\nif __name__ == "__main__":\n    main()\n`
  },
  java: {
    label: 'Java (JDK)',
    file: 'Main.java',
    color: '#fb923c',
    starter: () => `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        // Write your Java code here\n\n    }\n}`
  }
};

function codeKey(qid, lang = state.language) {
  return `${qid}::${lang}`;
}

function getStarterFor(q, lang = state.language) {
  if (lang === 'cpp' && q && q.starterCode) return q.starterCode;
  return LANG_META[lang].starter();
}

function getSavedCode(q, lang = state.language) {
  if (!q) return '';
  const key = codeKey(q.id, lang);
  if (state.codeById[key] === undefined) {
    state.codeById[key] = getStarterFor(q, lang);
  }
  return state.codeById[key];
}

function updateLanguageHeader() {
  const meta = LANG_META[state.language] || LANG_META.cpp;
  if (els.editorFileName) els.editorFileName.textContent = meta.file;
  if (els.langDot) els.langDot.style.background = meta.color;
  if (els.languageSelect && els.languageSelect.value !== state.language) {
    els.languageSelect.value = state.language;
  }
}

const els = {
  compilerBadge: document.getElementById('compilerBadge'),
  bankCountBadge: document.getElementById('bankCountBadge'),
  timerBadge: document.getElementById('timerBadge'),
  warnBadge: document.getElementById('warnBadge'),
  finishTestBtn: document.getElementById('finishTestBtn'),
  displayName: document.getElementById('displayName'),
  displayRoll: document.getElementById('displayRoll'),
  userAvatar: document.getElementById('userAvatar'),

  sideBrowseBtn: document.getElementById('sideBrowseBtn'),
  sideQ1Btn: document.getElementById('sideQ1Btn'),
  sideQ2Btn: document.getElementById('sideQ2Btn'),
  sideShuffleBtn: document.getElementById('sideShuffleBtn'),
  sideScrollTestsBtn: document.getElementById('sideScrollTestsBtn'),
  sideScrollEditorBtn: document.getElementById('sideScrollEditorBtn'),
  sideFullscreenBtn: document.getElementById('sideFullscreenBtn'),

  questionTabs: document.getElementById('questionTabs'),
  problemPane: document.getElementById('problemPane'),
  editorSection: document.getElementById('editorSection'),
  testcasesSection: document.getElementById('testcasesSection'),
  solutionCard: document.getElementById('solutionCard'),

  codeEditor: document.getElementById('codeEditor'),
  codeHighlight: document.getElementById('codeHighlight'),
  codeMinimap: document.getElementById('codeMinimap'),
  lineNumbers: document.getElementById('lineNumbers'),
  languageSelect: document.getElementById('languageSelect'),
  editorFileName: document.getElementById('editorFileName'),
  langDot: document.getElementById('langDot'),
  resetCodeBtn: document.getElementById('resetCodeBtn'),
  runSampleBtn: document.getElementById('runSampleBtn'),
  runCustomBtn: document.getElementById('runCustomBtn'),
  submitHiddenBtn: document.getElementById('submitHiddenBtn'),

  customInput: document.getElementById('customInput'),
  customOutput: document.getElementById('customOutput'),
  customMeta: document.getElementById('customMeta'),
  fillSampleCustomBtn: document.getElementById('fillSampleCustomBtn'),

  tcOverallBadge: document.getElementById('tcOverallBadge'),
  hiddenCompileErr: document.getElementById('hiddenCompileErr'),
  sampleResultBox: document.getElementById('sampleResultBox'),
  hiddenGrid: document.getElementById('hiddenGrid'),

  startTestModal: document.getElementById('startTestModal'),
  entryName: document.getElementById('entryName'),
  entryRoll: document.getElementById('entryRoll'),
  startTestBtn: document.getElementById('startTestBtn'),

  warningModal: document.getElementById('warningModal'),
  warnTitle: document.getElementById('warnTitle'),
  warnMessage: document.getElementById('warnMessage'),
  warnCountBox: document.getElementById('warnCountBox'),
  returnToTestBtn: document.getElementById('returnToTestBtn'),

  finishModal: document.getElementById('finishModal'),
  finishPreview: document.getElementById('finishPreview'),
  cancelFinishBtn: document.getElementById('cancelFinishBtn'),
  confirmFinishBtn: document.getElementById('confirmFinishBtn'),

  summaryModal: document.getElementById('summaryModal'),
  summaryContent: document.getElementById('summaryContent'),
  reviewAfterSubmitBtn: document.getElementById('reviewAfterSubmitBtn'),
  startNewTestBtn: document.getElementById('startNewTestBtn'),

  catalogModal: document.getElementById('catalogModal'),
  closeCatalogBtn: document.getElementById('closeCatalogBtn'),
  catalogSearch: document.getElementById('catalogSearch'),
  catalogList: document.getElementById('catalogList'),
  resetCycleBtn: document.getElementById('resetCycleBtn'),

  toastBox: document.getElementById('toastBox')
};

const CPP_KEYWORDS = new Set([
  'alignas', 'alignof', 'and', 'auto', 'break', 'case', 'catch', 'class', 'const',
  'constexpr', 'continue', 'default', 'delete', 'do', 'else', 'enum', 'explicit',
  'extern', 'false', 'for', 'friend', 'goto', 'if', 'inline', 'mutable',
  'namespace', 'new', 'noexcept', 'not', 'nullptr', 'operator', 'or', 'private',
  'protected', 'public', 'return', 'sizeof', 'static', 'struct', 'switch',
  'template', 'this', 'throw', 'true', 'try', 'typedef', 'typename', 'using',
  'virtual', 'while', 'import', 'package', 'extends', 'implements', 'final',
  'super', 'throws', 'boolean', 'instanceof', 'interface', 'null',
  'def', 'elif', 'lambda', 'pass', 'from', 'as', 'in', 'is', 'with', 'yield',
  'True', 'False', 'None', 'global', 'nonlocal', 'assert', 'raise', 'finally', 'except'
]);

const CPP_TYPES = new Set([
  'bool', 'char', 'double', 'float', 'int', 'long', 'short', 'signed', 'unsigned',
  'void', 'size_t', 'string', 'String', 'vector', 'stack', 'queue', 'deque', 'set', 'map',
  'unordered_set', 'unordered_map', 'pair', 'stringstream', 'cin', 'cout', 'cerr',
  'endl', 'getline', 'std', 'min', 'max', 'swap', 'sort', 'reverse', 'abs',
  'printf', 'scanf', 'fgets', 'puts', 'strlen', 'strcmp', 'strcpy', 'malloc', 'free',
  'Scanner', 'System', 'out', 'println', 'print', 'Arrays', 'ArrayList', 'HashMap',
  'HashSet', 'List', 'Map', 'Set', 'StringBuilder', 'Integer', 'Long', 'Character',
  'Math', 'len', 'range', 'input', 'str', 'list', 'dict', 'tuple', 'sum', 'sorted', 'enumerate', 'zip'
]);

const OPEN_TO_CLOSE = { '(': ')', '{': '}', '[': ']', '"': '"', "'": "'" };
const CLOSE_BRACKETS = { ')': '(', '}': '{', ']': '[' };
const OPEN_BRACKETS = new Set(['(', '{', '[']);
const CLOSE_SKIP_CHARS = new Set([')', '}', ']', '"', "'"]);

let toastTimer = null;

function showToast(msg) {
  els.toastBox.textContent = msg;
  els.toastBox.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toastBox.classList.add('hidden'), 2800);
}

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

function formatDuration(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function setBusy(isBusy) {
  state.busy = isBusy;
  els.runSampleBtn.disabled = isBusy;
  els.runCustomBtn.disabled = isBusy;
  els.submitHiddenBtn.disabled = isBusy;
}

/* =========================================================
   Safe Browser Exam Mode (Fullscreen + Warnings + Exit Lock)
   ========================================================= */
function requestSafeFullscreen() {
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  }
}

function exitSafeFullscreen() {
  if (document.fullscreenElement && document.exitFullscreen) {
    document.exitFullscreen().catch(() => {});
  }
}

function updateWarningBadge() {
  els.warnBadge.textContent = `Warnings: ${state.tabWarnings}`;
  els.warnBadge.classList.toggle('has-warn', state.tabWarnings > 0);
}

function startTimer() {
  clearInterval(state.timerHandle);
  state.startedAt = Date.now();
  els.timerBadge.textContent = '00:00';
  state.timerHandle = setInterval(() => {
    if (state.testActive && !state.testSubmitted) {
      els.timerBadge.textContent = formatDuration(Date.now() - state.startedAt);
    }
  }, 1000);
}

function recordProctorWarning(title, message) {
  if (!state.testActive || state.testSubmitted) return;
  const now = Date.now();
  if (now - state.lastWarnTime < 750) return; // debounce blur + visibilitychange
  state.lastWarnTime = now;
  state.tabWarnings += 1;
  updateWarningBadge();

  els.warnTitle.textContent = title;
  els.warnMessage.textContent = message;
  els.warnCountBox.textContent = `Warning #${state.tabWarnings} Recorded`;
  els.warningModal.classList.remove('hidden');
}

function startTestSession() {
  const name = els.entryName.value.trim() || 'Student';
  const roll = els.entryRoll.value.trim() || 'SAFE-TEST';
  state.studentName = name;
  state.studentRoll = roll;
  els.displayName.textContent = name;
  els.displayRoll.textContent = roll;
  els.userAvatar.textContent = name.charAt(0).toUpperCase();

  state.testActive = true;
  state.testSubmitted = false;
  state.tabWarnings = 0;
  updateWarningBadge();
  els.finishTestBtn.textContent = 'Finish & Submit Test';
  els.finishTestBtn.classList.remove('submitted');

  els.startTestModal.classList.add('hidden');
  startTimer();
  requestSafeFullscreen();
  renderSolutionCard();
  showToast('Safe Browser Mode enabled — stay on this tab until you submit.');
}

function openFinishConfirm() {
  if (state.testSubmitted) {
    els.summaryModal.classList.remove('hidden');
    return;
  }
  const rows = state.questions
    .map((q, idx) => {
      const hr = state.hiddenResultById[q.id];
      const txt = hr ? `${hr.passedCount} / ${hr.total} Passed` : 'Not Submitted Yet';
      const color = hr?.allPassed ? '#15803d' : hr ? '#b91c1c' : '#64748b';
      return `<div class="fp-row"><span>Q${idx + 1}: ${escapeHtml(q.title)}</span><span style="color:${color}">${txt}</span></div>`;
    })
    .join('');
  els.finishPreview.innerHTML = rows;
  els.finishModal.classList.remove('hidden');
}

function finalizeTestSubmission() {
  state.testSubmitted = true;
  state.testActive = false;
  clearInterval(state.timerHandle);
  els.finishModal.classList.add('hidden');
  els.warningModal.classList.add('hidden');
  exitSafeFullscreen();

  els.finishTestBtn.textContent = '✓ Submitted (View Report)';
  els.finishTestBtn.classList.add('submitted');

  const q1 = state.questions[0];
  const q2 = state.questions[1];
  const s1 = q1 && state.hiddenResultById[q1.id] ? state.hiddenResultById[q1.id].passedCount : 0;
  const s2 = q2 && state.hiddenResultById[q2.id] ? state.hiddenResultById[q2.id].passedCount : 0;
  const elapsed = els.timerBadge.textContent;

  els.summaryContent.innerHTML = `
    <div class="summary-stats">
      <div class="stat-tile">
        <div class="stat-val" style="color:${s1 + s2 === 12 ? '#15803d' : '#7357f2'}">${s1 + s2} / 12</div>
        <div class="stat-lbl">Hidden Tests</div>
      </div>
      <div class="stat-tile">
        <div class="stat-val" style="color:${state.tabWarnings > 0 ? '#b91c1c' : '#15803d'}">${state.tabWarnings}</div>
        <div class="stat-lbl">Tab Warnings</div>
      </div>
      <div class="stat-tile">
        <div class="stat-val">${escapeHtml(elapsed)}</div>
        <div class="stat-lbl">Time Taken</div>
      </div>
    </div>
    <div class="finish-preview">
      <div class="fp-row"><span>Q1: ${escapeHtml(q1 ? q1.title : '—')}</span><span>${s1} / 6 Passed</span></div>
      <div class="fp-row"><span>Q2: ${escapeHtml(q2 ? q2.title : '—')}</span><span>${s2} / 6 Passed</span></div>
    </div>
    <p class="modal-desc" style="margin-bottom:14px;">The safe-browser lock is now <strong>unlocked</strong>. You can freely leave the page, switch tabs, or review C++ solutions below.</p>
  `;

  els.summaryModal.classList.remove('hidden');
  renderSolutionCard();
}

// Block leaving tab / refreshing until submitted
window.addEventListener('beforeunload', (e) => {
  if (state.testActive && !state.testSubmitted) {
    e.preventDefault();
    e.returnValue = 'You must submit your test before leaving this page.';
    return e.returnValue;
  }
});

// Detect tab switch / minimize
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.testActive && !state.testSubmitted) {
    recordProctorWarning(
      'Tab Switch Detected!',
      'You switched to another tab or minimized the browser during the test. Please remain on this test tab — you can only leave after submitting.'
    );
  }
});

// Detect clicking outside window / Alt+Tab
window.addEventListener('blur', () => {
  if (state.testActive && !state.testSubmitted) {
    recordProctorWarning(
      'Window Focus Lost!',
      'You moved outside the safe test window. Switching windows is not allowed until you click Finish & Submit Test.'
    );
  }
});

// Detect exiting fullscreen
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && state.testActive && !state.testSubmitted) {
    recordProctorWarning(
      'Fullscreen Exited!',
      'You exited fullscreen safe-browser mode. Please return to fullscreen to continue your test.'
    );
  }
});

// Disable context menu during active test
document.addEventListener('contextmenu', (e) => {
  if (state.testActive && !state.testSubmitted) {
    e.preventDefault();
    showToast('Right-click is disabled during Safe Browser Test Mode.');
  }
});

/* =========================================================
   Rainbow Brackets + C++ Syntax Highlighting + Minimap
   ========================================================= */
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

    // Python # single-line comments
    if (state.language === 'python' && ch === '#') {
      const start = i;
      while (i < n && code[i] !== '\n') i++;
      tokens.push({ type: 'comment', text: code.slice(start, i) });
      continue;
    }

    if (state.language !== 'python' && ch === '/' && code[i + 1] === '/') {
      const start = i;
      i += 2;
      while (i < n && code[i] !== '\n') i++;
      tokens.push({ type: 'comment', text: code.slice(start, i) });
      continue;
    }

    if (state.language !== 'python' && ch === '/' && code[i + 1] === '*') {
      const start = i;
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++;
      if (i < n) i += 2;
      tokens.push({ type: 'comment', text: code.slice(start, i) });
      continue;
    }

    if ((state.language === 'cpp' || state.language === 'c') && ch === '#') {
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

    if (OPEN_BRACKETS.has(ch)) {
      const depth = bracketStack.length;
      bracketStack.push({ ch, index: i, depth });
      tokens.push({ type: 'bracket', text: ch, depth: depth % 6, index: i, unmatched: false });
      i++;
      continue;
    }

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

    if (ch >= '0' && ch <= '9') {
      const start = i;
      i++;
      while (i < n && /[0-9a-fA-FxX._]/.test(code[i])) i++;
      tokens.push({ type: 'num', text: code.slice(start, i) });
      continue;
    }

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

    tokens.push({ type: 'plain', text: ch });
    i++;
  }

  return { tokens, pairMap };
}

function renderMinimap(code) {
  const canvas = els.codeMinimap;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(60, Math.floor(rect.width || 66));
  const h = Math.max(120, Math.floor(rect.height || 340));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, w, h);

  const lines = code.split('\n');
  const lineH = 4;
  for (let i = 0; i < lines.length && i * lineH < h; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) continue;
    const indent = line.search(/\S/);
    const x = Math.min(w - 6, Math.max(0, indent * 1.1));
    const len = Math.min(w - x - 2, Math.max(4, trimmed.length * 1.3));
    if (trimmed.startsWith('//')) ctx.fillStyle = '#475569';
    else if (trimmed.startsWith('#')) ctx.fillStyle = '#db2777';
    else if (/\b(return|for|while|if|else|int|string|vector)\b/.test(trimmed)) ctx.fillStyle = '#60a5fa';
    else ctx.fillStyle = '#94a3b8';
    ctx.globalAlpha = 0.65;
    ctx.fillRect(x, i * lineH, len, 2);
  }
  ctx.globalAlpha = 1;
}

function renderCodeHighlight() {
  if (!els.codeHighlight) return;
  const code = els.codeEditor.value;
  const caret = els.codeEditor.selectionStart;
  const { tokens, pairMap } = tokenizeCpp(code);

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
    } else if (t.type === 'comment') html += `<span class="tok-comment">${safe}</span>`;
    else if (t.type === 'string') html += `<span class="tok-string">${safe}</span>`;
    else if (t.type === 'preproc') html += `<span class="tok-preproc">${safe}</span>`;
    else if (t.type === 'kw') html += `<span class="tok-kw">${safe}</span>`;
    else if (t.type === 'type') html += `<span class="tok-type">${safe}</span>`;
    else if (t.type === 'num') html += `<span class="tok-num">${safe}</span>`;
    else html += safe;
  }
  if (code.endsWith('\n')) html += '\n';
  els.codeHighlight.innerHTML = html;
  syncEditorScroll();
  renderMinimap(code);
}

function updateLineNumbers() {
  const lines = els.codeEditor.value.split('\n').length;
  let out = '';
  for (let i = 1; i <= lines; i++) out += i + (i < lines ? '\n' : '');
  els.lineNumbers.textContent = out || '1';
  renderCodeHighlight();
}

function replaceEditorRange(start, end, text, newCursorStart, newCursorEnd = newCursorStart) {
  const val = els.codeEditor.value;
  els.codeEditor.value = val.slice(0, start) + text + val.slice(end);
  els.codeEditor.selectionStart = newCursorStart;
  els.codeEditor.selectionEnd = newCursorEnd;
  const q = getActiveQuestion();
  if (q) state.codeById[codeKey(q.id)] = els.codeEditor.value;
  updateLineNumbers();
}

/* =========================================================
   UI Rendering
   ========================================================= */
function renderQuestionTabs() {
  els.sideQ1Btn.classList.toggle('active', state.activeIndex === 0);
  els.sideQ2Btn.classList.toggle('active', state.activeIndex === 1);

  els.questionTabs.innerHTML = state.questions
    .map((q, idx) => {
      const hr = state.hiddenResultById[q.id];
      let statusHtml = `<span class="qtab-status">0 / 6 Hidden</span>`;
      if (hr) {
        statusHtml = hr.allPassed
          ? `<span class="qtab-status all-passed">✓ ${hr.passedCount}/${hr.total} PASSED</span>`
          : `<span class="qtab-status partial">✗ ${hr.passedCount}/${hr.total} PASSED</span>`;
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
  const dLow = q.difficulty.toLowerCase();
  const diffClass = dLow === 'hard' ? 'badge-hard' : (dLow === 'medium' ? 'badge-medium' : 'badge-easy');

  els.problemPane.innerHTML = `
    <div class="prob-meta">
      <span class="badge ${diffClass}">${escapeHtml(q.difficulty)}</span>
      <span class="badge badge-cat">${escapeHtml(q.category)}</span>
      <span class="badge badge-tests">1 Sample • 6 Hidden Tests</span>
    </div>
    <h1 class="prob-title">Question ${state.activeIndex + 1}: ${escapeHtml(q.title)}</h1>
    <div class="prob-statement">${escapeHtml(q.statement)}</div>

    <div class="prob-details-grid">
      <div class="detail-box">
        <div class="detail-label">Input Format</div>
        <div class="detail-text">${escapeHtml(q.inputFormat)}</div>
      </div>
      <div class="detail-box">
        <div class="detail-label">Output Format</div>
        <div class="detail-text">${escapeHtml(q.outputFormat)}</div>
      </div>
      <div class="detail-box">
        <div class="detail-label">Constraints</div>
        <div class="detail-text">${escapeHtml(q.constraints)}</div>
      </div>
    </div>

    <div class="sample-preview-grid">
      <div class="sample-preview-box">
        <div class="detail-label">Sample Input</div>
        <pre>${escapeHtml(q.sample.input)}</pre>
      </div>
      <div class="sample-preview-box">
        <div class="detail-label">Sample Output</div>
        <pre>${escapeHtml(q.sample.output)}</pre>
      </div>
    </div>
    ${q.sample.explanation ? `<div class="sample-exp"><strong>Explanation:</strong> ${escapeHtml(q.sample.explanation)}</div>` : ''}
  `;
}

function renderSampleResult(running = false) {
  const q = getActiveQuestion();
  if (!q) return;
  const sr = state.sampleResultById[q.id];

  if (running) {
    els.sampleResultBox.innerHTML = `
      <div class="sample-tc-card">
        <div class="sample-tc-bar"><span>Sample Test Case</span><span>RUNNING...</span></div>
      </div>
    `;
    return;
  }

  if (!sr) {
    els.sampleResultBox.innerHTML = `
      <div class="sample-tc-card">
        <div class="sample-tc-bar"><span>Sample Test Case</span><span>NOT RUN</span></div>
        <div class="sample-tc-body">
          <div><div class="sample-tc-label">Input</div><pre>${escapeHtml(q.sample.input)}</pre></div>
          <div><div class="sample-tc-label">Expected</div><pre>${escapeHtml(q.sample.output)}</pre></div>
          <div><div class="sample-tc-label">Your Output</div><pre>(Click Run Sample or Submit)</pre></div>
        </div>
      </div>
    `;
    return;
  }

  const cls = sr.passed ? 'passed' : 'failed';
  const badge = sr.passed ? '✓ PASSED' : '✗ NOT PASSED';
  const timeTxt = typeof sr.execTime === 'number' ? ` (${sr.execTime} ms)` : '';

  els.sampleResultBox.innerHTML = `
    <div class="sample-tc-card ${cls}">
      <div class="sample-tc-bar">
        <span>Sample Test Case${escapeHtml(timeTxt)}</span>
        <span>${badge}</span>
      </div>
      <div class="sample-tc-body">
        <div><div class="sample-tc-label">Input</div><pre>${escapeHtml(sr.input)}</pre></div>
        <div><div class="sample-tc-label">Expected</div><pre>${escapeHtml(sr.expected)}</pre></div>
        <div><div class="sample-tc-label">Your Output</div><pre>${escapeHtml(sr.compileError ? sr.compileError : (sr.actual !== '' ? sr.actual : (sr.stderr || '(empty output)')))}</pre></div>
      </div>
    </div>
  `;
}

function renderHiddenResults(running = false) {
  const q = getActiveQuestion();
  if (!q) return;
  const hr = state.hiddenResultById[q.id];

  if (running) {
    els.tcOverallBadge.className = 'tc-overall-badge';
    els.tcOverallBadge.textContent = 'GRADING...';
    els.hiddenCompileErr.classList.add('hidden');
    els.hiddenGrid.innerHTML = Array.from({ length: 6 }, (_, i) => `
      <div class="htc-card running">
        <div class="htc-bar"><span>Test Case ${i + 1}</span><span class="htc-pill">RUNNING</span></div>
        <div class="htc-body"><span>Compiling &amp; executing...</span><span></span></div>
      </div>
    `).join('');
    return;
  }

  if (!hr) {
    els.tcOverallBadge.className = 'tc-overall-badge';
    els.tcOverallBadge.textContent = 'NOT SUBMITTED';
    els.hiddenCompileErr.classList.add('hidden');
    els.hiddenGrid.innerHTML = Array.from({ length: 6 }, (_, i) => `
      <div class="htc-card">
        <div class="htc-bar"><span>Test Case ${i + 1}</span><span class="htc-pill">HIDDEN</span></div>
        <div class="htc-body"><span>Not evaluated yet</span><span>—</span></div>
      </div>
    `).join('');
    return;
  }

  if (hr.allPassed) {
    els.tcOverallBadge.className = 'tc-overall-badge pass';
    els.tcOverallBadge.textContent = `✓ ALL ${hr.passedCount}/${hr.total} PASSED`;
  } else {
    els.tcOverallBadge.className = 'tc-overall-badge fail';
    els.tcOverallBadge.textContent = `✗ ${hr.passedCount}/${hr.total} PASSED — ${hr.total - hr.passedCount} NOT PASSED`;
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
      const pill = r.passed ? '✓ PASSED' : '✗ NOT PASSED';
      const timeTxt = typeof r.execTime === 'number' ? `${r.execTime} ms` : '—';
      return `
        <div class="htc-card ${cls}">
          <div class="htc-bar">
            <span>Hidden Test Case ${r.index}</span>
            <span class="htc-pill">${pill}</span>
          </div>
          <div class="htc-body">
            <span>${escapeHtml(r.detail)}</span>
            <span>${escapeHtml(timeTxt)}</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderCustomPane() {
  const q = getActiveQuestion();
  if (!q) return;
  els.customInput.value = state.customInputById[q.id] ?? '';
  const cr = state.customResultById[q.id];
  if (!cr) {
    els.customOutput.className = 'io-box io-output';
    els.customOutput.textContent = 'Run your custom test case to see output here.';
    els.customMeta.textContent = '';
    return;
  }
  const metaParts = [cr.status];
  if (typeof cr.execTime === 'number') metaParts.push(`${cr.execTime} ms`);
  els.customMeta.textContent = metaParts.join(' • ');
  if (cr.compileError) {
    els.customOutput.className = 'io-box io-output is-error';
    els.customOutput.textContent = cr.compileError;
  } else if (cr.status !== 'OK') {
    els.customOutput.className = 'io-box io-output is-error';
    els.customOutput.textContent = [cr.output, cr.stderr].filter(Boolean).join('\n') || cr.status;
  } else {
    els.customOutput.className = 'io-box io-output';
    els.customOutput.textContent = cr.output !== '' ? cr.output : '(no output printed)';
  }
}

function renderSolutionCard() {
  const q = getActiveQuestion();
  if (!q) return;

  if (state.testActive && !state.testSubmitted) {
    els.solutionCard.innerHTML = `
      <div class="sol-head">
        <span class="sol-title">Beginner-Friendly C++ Solution</span>
        <span class="badge badge-medium">LOCKED IN EXAM</span>
      </div>
      <div class="sol-locked">🔒 Solutions are locked during Safe Browser Test Mode. Click <strong>Finish &amp; Submit Test</strong> in the top bar to unlock solutions and review them.</div>
    `;
    return;
  }

  const isOpen = Boolean(state.solutionOpenById[q.id]);
  const solCode = state.solutionById[q.id];
  els.solutionCard.innerHTML = `
    <div class="sol-head">
      <span class="sol-title">Beginner-Friendly C++ Solution</span>
      <div style="display:flex;gap:8px;">
        ${isOpen && solCode ? `<button class="btn btn-outline btn-sm" id="loadSolutionBtn" type="button">Load into Editor</button>` : ''}
        <button class="btn btn-outline btn-sm" id="toggleSolutionBtn" type="button">${isOpen ? 'Hide Solution' : 'Show Solution'}</button>
      </div>
    </div>
    ${isOpen ? `<pre class="sol-code">${escapeHtml(solCode || 'Loading solution...')}</pre>` : ''}
  `;

  document.getElementById('toggleSolutionBtn')?.addEventListener('click', async () => {
    const next = !state.solutionOpenById[q.id];
    state.solutionOpenById[q.id] = next;
    if (next && !state.solutionById[q.id]) {
      renderSolutionCard();
      try {
        const res = await fetch(`/api/questions/${encodeURIComponent(q.id)}/solution`);
        const data = await res.json();
        state.solutionById[q.id] = data.solutionCode || '// Solution unavailable';
      } catch {
        state.solutionById[q.id] = '// Failed to load solution';
      }
    }
    renderSolutionCard();
  });

  document.getElementById('loadSolutionBtn')?.addEventListener('click', () => {
    if (solCode) {
      state.language = 'cpp';
      updateLanguageHeader();
      state.codeById[codeKey(q.id, 'cpp')] = solCode;
      els.codeEditor.value = solCode;
      updateLineNumbers();
      showToast('C++ solution loaded into editor.');
    }
  });
}

function renderAll() {
  renderQuestionTabs();
  renderProblemPane();
  updateLanguageHeader();
  const q = getActiveQuestion();
  if (q) {
    els.codeEditor.value = getSavedCode(q, state.language);
    updateLineNumbers();
  }
  renderSampleResult(false);
  renderHiddenResults(false);
  renderCustomPane();
  renderSolutionCard();
}

/* =========================================================
   API Calls
   ========================================================= */
const SEEN_STORAGE_KEY = 'ps_codelab_cycle_v1';

function loadSeenState() {
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (!raw) return { seenIds: [], cycle: 1 };
    const parsed = JSON.parse(raw);
    return {
      seenIds: Array.isArray(parsed.seenIds) ? parsed.seenIds.map(String) : [],
      cycle: Number(parsed.cycle) || 1
    };
  } catch {
    return { seenIds: [], cycle: 1 };
  }
}

function saveSeenState(seenIds, cycle) {
  try {
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify({ seenIds, cycle }));
  } catch {}
}

function updateBankBadge(totalBank) {
  if (!els.bankCountBadge) return;
  const total = totalBank || state.totalBank || 572;
  state.totalBank = total;
  const seenCount = state.seenIds.length;
  els.bankCountBadge.textContent = `${seenCount} / ${total} Seen`;
  els.bankCountBadge.title = `Cycle ${state.cycle} — zero repeats until all ${total} questions have appeared at least once.`;
}

async function fetchHealth() {
  try {
    const res = await fetch('/api/health');
    const data = await res.json();
    const langs = data.languages || {};
    const ready = ['cpp', 'c', 'python', 'java']
      .filter((k) => langs[k] === 'native')
      .map((k) => ({ cpp: 'C++', c: 'C', python: 'Py', java: 'Java' }[k]));
    els.compilerBadge.textContent =
      ready.length === 4 ? '● C++ • C • Python • Java' : `● Native: ${ready.join(', ') || 'Online'}`;
    updateBankBadge(data.questionCount);
  } catch {
    els.compilerBadge.textContent = 'Compiler Offline';
  }
}

async function loadRandomPair() {
  const lastPairIds = state.questions.map((q) => q.id);
  setBusy(true);
  els.problemPane.innerHTML = `<div class="loading-state">Drawing 2 unseen random questions from all ${state.totalBank || 572} problems...</div>`;
  try {
    const res = await fetch('/api/questions/next', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        count: 2,
        seenIds: state.seenIds,
        lastPairIds
      })
    });
    const data = await res.json();
    state.questions = data.questions || [];
    state.activeIndex = 0;

    const drawnIds = state.questions.map((q) => q.id);
    if (data.cycleReset) {
      state.cycle = (state.cycle || 1) + 1;
      state.seenIds = drawnIds;
      showToast(`All ${data.totalBank} questions covered! Starting Cycle ${state.cycle}.`);
    } else {
      const seenSet = new Set(state.seenIds);
      for (const id of drawnIds) seenSet.add(id);
      state.seenIds = [...seenSet];
    }
    saveSeenState(state.seenIds, state.cycle);
    updateBankBadge(data.totalBank);

    for (const q of state.questions) {
      getSavedCode(q, state.language);
      if (state.customInputById[q.id] === undefined) state.customInputById[q.id] = q.sample.input;
    }
    renderAll();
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
  state.codeById[codeKey(q.id)] = code;

  renderSampleResult(true);
  setBusy(true);
  try {
    const res = await fetch('/api/run-sample', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: q.id, code, language: state.language })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Execution failed');
    state.sampleResultById[q.id] = data;
    renderSampleResult(false);
    els.testcasesSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
  state.codeById[codeKey(q.id)] = code;
  state.customInputById[q.id] = stdin;

  els.customOutput.className = 'io-box io-output';
  els.customOutput.textContent = `Compiling & running (${LANG_META[state.language].label})...`;
  els.customMeta.textContent = 'Running...';
  setBusy(true);
  try {
    const res = await fetch('/api/run-custom', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, stdin, language: state.language })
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

async function submitQuestion() {
  const q = getActiveQuestion();
  if (!q || state.busy) return;
  const code = els.codeEditor.value;
  state.codeById[codeKey(q.id)] = code;

  renderSampleResult(true);
  renderHiddenResults(true);
  setBusy(true);
  els.testcasesSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  try {
    const [sampleRes, hiddenRes] = await Promise.all([
      fetch('/api/run-sample', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: q.id, code, language: state.language })
      }).then((r) => r.json()),
      fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: q.id, code, language: state.language })
      }).then((r) => r.json())
    ]);

    state.sampleResultById[q.id] = sampleRes;
    state.hiddenResultById[q.id] = hiddenRes;
    renderSampleResult(false);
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
    renderSampleResult(false);
    renderHiddenResults(false);
    renderQuestionTabs();
  } finally {
    setBusy(false);
  }
}

function renderCatalog(filterText = '') {
  const needle = filterText.trim().toLowerCase();
  const seenSet = new Set(state.seenIds);
  const filtered = state.catalog.filter(
    (item) =>
      !needle ||
      item.title.toLowerCase().includes(needle) ||
      item.category.toLowerCase().includes(needle) ||
      item.difficulty.toLowerCase().includes(needle)
  );
  els.catalogList.innerHTML = filtered
    .map(
      (item) => {
        const isSeen = seenSet.has(item.id);
        return `
      <button class="catalog-item" data-qid="${escapeHtml(item.id)}" type="button">
        <span class="catalog-item-title">${escapeHtml(item.title)}</span>
        <span class="catalog-item-meta">${escapeHtml(item.category)} • ${escapeHtml(item.difficulty)}${isSeen ? ' • <strong style="color:#15803d;">✓ Seen</strong>' : ''}</span>
      </button>
    `;
      }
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
          if (!state.seenIds.includes(qid)) {
            state.seenIds.push(qid);
            saveSeenState(state.seenIds, state.cycle);
            updateBankBadge(state.totalBank);
          }
          getSavedCode(data.question, state.language);
          if (state.customInputById[qid] === undefined) state.customInputById[qid] = data.question.sample.input;
          els.catalogModal.classList.add('hidden');
          renderAll();
        }
      } catch {}
    });
  });
}

/* =========================================================
   Event Listeners
   ========================================================= */
els.startTestBtn.addEventListener('click', startTestSession);
els.returnToTestBtn.addEventListener('click', () => {
  els.warningModal.classList.add('hidden');
  requestSafeFullscreen();
});

els.finishTestBtn.addEventListener('click', openFinishConfirm);
els.cancelFinishBtn.addEventListener('click', () => els.finishModal.classList.add('hidden'));
els.confirmFinishBtn.addEventListener('click', finalizeTestSubmission);
els.reviewAfterSubmitBtn.addEventListener('click', () => els.summaryModal.classList.add('hidden'));
els.startNewTestBtn.addEventListener('click', async () => {
  els.summaryModal.classList.add('hidden');
  state.hiddenResultById = {};
  state.sampleResultById = {};
  state.solutionOpenById = {};
  await loadRandomPair();
  els.startTestModal.classList.remove('hidden');
});

// Sidebar navigation
els.sideQ1Btn.addEventListener('click', () => { state.activeIndex = 0; renderAll(); });
els.sideQ2Btn.addEventListener('click', () => { state.activeIndex = 1; renderAll(); });
els.sideScrollEditorBtn.addEventListener('click', () => els.editorSection.scrollIntoView({ behavior: 'smooth' }));
els.sideScrollTestsBtn.addEventListener('click', () => els.testcasesSection.scrollIntoView({ behavior: 'smooth' }));
els.sideFullscreenBtn.addEventListener('click', () => {
  if (document.fullscreenElement) exitSafeFullscreen();
  else requestSafeFullscreen();
});

els.sideShuffleBtn.addEventListener('click', () => {
  if (state.testActive && !state.testSubmitted) {
    showToast('Finish & submit your current test before shuffling questions.');
    return;
  }
  loadRandomPair();
});

els.sideBrowseBtn.addEventListener('click', async () => {
  if (state.testActive && !state.testSubmitted) {
    showToast('Browse All is locked during Safe Browser Test Mode.');
    return;
  }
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

els.closeCatalogBtn.addEventListener('click', () => els.catalogModal.classList.add('hidden'));
els.resetCycleBtn?.addEventListener('click', () => {
  state.seenIds = state.questions.map((q) => q.id);
  state.cycle = 1;
  saveSeenState(state.seenIds, state.cycle);
  updateBankBadge(state.totalBank);
  renderCatalog(els.catalogSearch.value);
  showToast('Question cycle reset! Next draws will cover all 572 questions fresh.');
});
els.catalogModal.addEventListener('click', (e) => {
  if (e.target === els.catalogModal) els.catalogModal.classList.add('hidden');
});
els.catalogSearch.addEventListener('input', () => renderCatalog(els.catalogSearch.value));

// Editor actions
els.runSampleBtn.addEventListener('click', runSample);
els.runCustomBtn.addEventListener('click', runCustom);
els.submitHiddenBtn.addEventListener('click', submitQuestion);

els.languageSelect?.addEventListener('change', () => {
  const q = getActiveQuestion();
  if (q) state.codeById[codeKey(q.id, state.language)] = els.codeEditor.value;
  state.language = els.languageSelect.value;
  updateLanguageHeader();
  if (q) {
    els.codeEditor.value = getSavedCode(q, state.language);
    updateLineNumbers();
  }
  showToast(`Switched to ${LANG_META[state.language].label}`);
});

els.resetCodeBtn.addEventListener('click', () => {
  const q = getActiveQuestion();
  if (!q) return;
  const starter = getStarterFor(q, state.language);
  state.codeById[codeKey(q.id)] = starter;
  els.codeEditor.value = starter;
  updateLineNumbers();
});

els.fillSampleCustomBtn.addEventListener('click', () => {
  const q = getActiveQuestion();
  if (!q) return;
  state.customInputById[q.id] = q.sample.input;
  els.customInput.value = q.sample.input;
});

els.customInput.addEventListener('input', () => {
  const q = getActiveQuestion();
  if (q) state.customInputById[q.id] = els.customInput.value;
});

els.codeEditor.addEventListener('input', () => {
  const q = getActiveQuestion();
  if (q) state.codeById[codeKey(q.id)] = els.codeEditor.value;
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

  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    runSample();
    return;
  }

  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === 'Tab') {
    e.preventDefault();
    replaceEditorRange(start, end, '    ', start + 4);
    return;
  }

  if (CLOSE_SKIP_CHARS.has(e.key) && start === end && val[start] === e.key) {
    e.preventDefault();
    editor.selectionStart = editor.selectionEnd = start + 1;
    renderCodeHighlight();
    return;
  }

  if (OPEN_TO_CLOSE[e.key]) {
    const close = OPEN_TO_CLOSE[e.key];
    e.preventDefault();
    if (start !== end) {
      const selected = val.slice(start, end);
      replaceEditorRange(start, end, e.key + selected + close, start + 1, end + 1);
    } else {
      replaceEditorRange(start, end, e.key + close, start + 1);
    }
    return;
  }

  if (e.key === 'Backspace' && start === end && start > 0) {
    const prev = val[start - 1];
    const next = val[start];
    if (OPEN_TO_CLOSE[prev] && OPEN_TO_CLOSE[prev] === next) {
      e.preventDefault();
      replaceEditorRange(start - 1, start + 1, '', start - 1);
      return;
    }
  }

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
      replaceEditorRange(start, end, inserted, start + 1 + indent.length + 4);
      return;
    }

    const indentAfterBlock = prev === '{' || (state.language === 'python' && prev === ':');
    if (indentAfterBlock || indent.length > 0) {
      e.preventDefault();
      const extra = indentAfterBlock ? '    ' : '';
      const inserted = '\n' + indent + extra;
      replaceEditorRange(start, end, inserted, start + inserted.length);
      return;
    }
  }
});

// Boot — restore persistent seen-question cycle so every single one of the 572 appears before repeating
const savedCycle = loadSeenState();
state.seenIds = savedCycle.seenIds;
state.cycle = savedCycle.cycle;
fetchHealth();
loadRandomPair();
