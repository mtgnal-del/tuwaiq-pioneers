import test from 'node:test';
import assert from 'node:assert/strict';
import type { QuizQuestionItem } from '../data/curriculum';
import {
  evaluateQuizAttempt,
  getQuizStorageKey,
  getQuizTier,
  getWrongQuestions,
  isOptionCorrect,
  loadQuizRecord,
  mergeQuizRecord,
  saveQuizRecord,
} from './quiz';

const sampleQuestions: QuizQuestionItem[] = [
  {
    id: 'q1',
    prompt: { ar: 'س1', en: 'Q1' },
    options: [
      { ar: 'أ', en: 'A' },
      { ar: 'ب', en: 'B' },
    ],
    correctOptionIndex: 1,
  },
  {
    id: 'q2',
    prompt: { ar: 'س2', en: 'Q2' },
    options: [
      { ar: 'أ', en: 'A' },
      { ar: 'ب', en: 'B' },
    ],
    correctOptionIndex: 0,
  },
  {
    id: 'q3',
    prompt: { ar: 'س3', en: 'Q3' },
    options: [
      { ar: 'أ', en: 'A' },
      { ar: 'ب', en: 'B' },
    ],
    correctOptionIndex: 1,
  },
  {
    id: 'q4',
    prompt: { ar: 'س4', en: 'Q4' },
    options: [
      { ar: 'أ', en: 'A' },
      { ar: 'ب', en: 'B' },
    ],
    correctOptionIndex: 0,
  },
];

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

test('isOptionCorrect checks selected option index accurately', () => {
  assert.equal(isOptionCorrect(sampleQuestions[0], 1), true);
  assert.equal(isOptionCorrect(sampleQuestions[0], 0), false);
});

test('evaluateQuizAttempt computes score, percentage, and missed IDs', () => {
  const result = evaluateQuizAttempt(sampleQuestions, {
    q1: 1,
    q2: 1,
    q3: 1,
    q4: 0,
  });

  assert.equal(result.total, 4);
  assert.equal(result.correctCount, 3);
  assert.equal(result.wrongCount, 1);
  assert.equal(result.percent, 75);
  assert.deepEqual(result.wrongQuestionIds, ['q2']);
});

test('evaluateQuizAttempt handles empty question bank safely', () => {
  const result = evaluateQuizAttempt([], {});
  assert.equal(result.total, 0);
  assert.equal(result.percent, 0);
  assert.deepEqual(result.wrongQuestionIds, []);
});

test('getQuizTier categorizes score bands', () => {
  assert.equal(getQuizTier(100), 'excellent');
  assert.equal(getQuizTier(80), 'excellent');
  assert.equal(getQuizTier(75), 'good');
  assert.equal(getQuizTier(50), 'good');
  assert.equal(getQuizTier(25), 'practice');
});

test('mergeQuizRecord preserves best score while tracking attempt count', () => {
  const first = mergeQuizRecord(
    null,
    { total: 4, correctCount: 3, wrongCount: 1, percent: 75, wrongQuestionIds: ['q2'] },
    '2026-01-01T00:00:00.000Z'
  );
  assert.equal(first.bestPercent, 75);
  assert.equal(first.attempts, 1);

  const lower = mergeQuizRecord(
    first,
    { total: 4, correctCount: 2, wrongCount: 2, percent: 50, wrongQuestionIds: ['q1', 'q2'] },
    '2026-01-02T00:00:00.000Z'
  );
  assert.equal(lower.bestPercent, 75);
  assert.equal(lower.bestCorrect, 3);
  assert.equal(lower.lastPercent, 50);
  assert.equal(lower.attempts, 2);

  const higher = mergeQuizRecord(
    lower,
    { total: 4, correctCount: 4, wrongCount: 0, percent: 100, wrongQuestionIds: [] },
    '2026-01-03T00:00:00.000Z'
  );
  assert.equal(higher.bestPercent, 100);
  assert.equal(higher.attempts, 3);
});

test('getWrongQuestions filters to missed items preserving order', () => {
  const subset = getWrongQuestions(sampleQuestions, ['q4', 'q2']);
  assert.deepEqual(
    subset.map((q) => q.id),
    ['q2', 'q4']
  );
});

test('saveQuizRecord and loadQuizRecord round-trip safely', () => {
  const storage = createMemoryStorage();
  const key = getQuizStorageKey('grade-1', 'math');
  const record = mergeQuizRecord(
    null,
    { total: 4, correctCount: 4, wrongCount: 0, percent: 100, wrongQuestionIds: [] },
    '2026-01-01T12:00:00.000Z'
  );
  saveQuizRecord(storage, key, record);
  assert.deepEqual(loadQuizRecord(storage, key), record);

  storage.setItem(key, '{bad-json');
  assert.equal(loadQuizRecord(storage, key), null);
});
