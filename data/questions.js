const coreQuestions = require('./questions-core');
const w3Questions = require('./questions-w3');
const popularQuestions = require('./questions-popular');
const generateBank = require('./questions-bank-500');
const pdfPartA = require('./questions-pdf-part-a');
const pdfPartB = require('./questions-pdf-part-b');

const BASE_QUESTIONS = [...coreQuestions, ...w3Questions, ...popularQuestions];
const TARGET_BASE_TOTAL = 500;
const EXTRA_NEEDED = Math.max(0, TARGET_BASE_TOTAL - BASE_QUESTIONS.length);
const generatedQuestions = generateBank(EXTRA_NEEDED);

// Existing 500 + unique new questions from PseudocodeLab PDF (duplicates excluded)
const ALL_QUESTIONS = [...BASE_QUESTIONS, ...generatedQuestions, ...pdfPartA, ...pdfPartB];

// Validate dataset integrity on load
const seenIds = new Set();
for (const q of ALL_QUESTIONS) {
  if (!q.id || seenIds.has(q.id)) {
    throw new Error(`Duplicate or missing question id: ${q.id}`);
  }
  seenIds.add(q.id);
  if (!Array.isArray(q.hiddenTests) || q.hiddenTests.length !== 6) {
    throw new Error(`Question "${q.id}" must have exactly 6 hidden test cases`);
  }
  if (!q.sample || typeof q.sample.input !== 'string' || typeof q.sample.output !== 'string') {
    throw new Error(`Question "${q.id}" has invalid sample test case`);
  }
}

function toPublicQuestion(q) {
  return {
    id: q.id,
    title: q.title,
    category: q.category,
    difficulty: q.difficulty,
    statement: q.statement,
    inputFormat: q.inputFormat,
    outputFormat: q.outputFormat,
    constraints: q.constraints,
    sample: q.sample,
    hiddenCount: q.hiddenTests.length,
    starterCode: q.starterCode
  };
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Server-side shuffle bag so even stateless GET /api/questions/random visits all 572 before repeating
let serverDeck = shuffleArray(ALL_QUESTIONS);
let serverCursor = 0;

function drawFromServerDeck(count = 2, excludeIds = []) {
  const exclude = new Set(excludeIds);
  const picked = [];
  let safety = 0;
  while (picked.length < count && safety < ALL_QUESTIONS.length * 2) {
    if (serverCursor >= serverDeck.length) {
      serverDeck = shuffleArray(ALL_QUESTIONS);
      serverCursor = 0;
    }
    const candidate = serverDeck[serverCursor++];
    if (!exclude.has(candidate.id) && !picked.some((p) => p.id === candidate.id)) {
      picked.push(candidate);
    }
    safety++;
  }
  return picked.map(toPublicQuestion);
}

// Client-tracked full-deck cycle: guarantees EVERY single one of the 572 questions appears
// at least once before any question repeats.
function getNextCycleQuestions(count = 2, seenIds = [], lastPairIds = []) {
  const seen = new Set(seenIds);
  const lastPair = new Set(lastPairIds);

  let unseen = ALL_QUESTIONS.filter((q) => !seen.has(q.id));
  let cycleReset = false;
  let picked = [];

  if (unseen.length >= count) {
    picked = shuffleArray(unseen).slice(0, count);
  } else {
    // Finish any remaining unseen question(s) first, then start a fresh shuffled cycle
    picked = shuffleArray(unseen);
    cycleReset = true;
    const pickedIds = new Set(picked.map((q) => q.id));
    const freshPool = ALL_QUESTIONS.filter((q) => !pickedIds.has(q.id) && !lastPair.has(q.id));
    const needed = count - picked.length;
    picked = picked.concat(shuffleArray(freshPool).slice(0, needed));
  }

  return {
    questions: picked.map(toPublicQuestion),
    cycleReset,
    remaining: cycleReset ? ALL_QUESTIONS.length - picked.length : unseen.length - picked.length
  };
}

function getRandomQuestions(count = 2, excludeIds = []) {
  return drawFromServerDeck(count, excludeIds);
}

function getQuestionById(id) {
  return ALL_QUESTIONS.find((q) => q.id === id) || null;
}

module.exports = {
  ALL_QUESTIONS,
  toPublicQuestion,
  getRandomQuestions,
  getNextCycleQuestions,
  getQuestionById
};
