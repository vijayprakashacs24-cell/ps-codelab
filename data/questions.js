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

function getRandomQuestions(count = 2, excludeIds = []) {
  const exclude = new Set(excludeIds);
  let pool = ALL_QUESTIONS.filter((q) => !exclude.has(q.id));
  if (pool.length < count) {
    pool = [...ALL_QUESTIONS];
  }
  // Fisher-Yates shuffle
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count).map(toPublicQuestion);
}

function getQuestionById(id) {
  return ALL_QUESTIONS.find((q) => q.id === id) || null;
}

module.exports = {
  ALL_QUESTIONS,
  toPublicQuestion,
  getRandomQuestions,
  getQuestionById
};
