import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LAST_VISITED_STORAGE_KEY,
  clearLastVisited,
  isValidLastVisited,
  loadLastVisited,
  saveLastVisited,
} from './resume';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    removeItem: (key: string) => {
      map.delete(key);
    },
  };
}

test('saveLastVisited and loadLastVisited round-trip valid study sessions', () => {
  const storage = createMemoryStorage();
  const saved = saveLastVisited(
    storage,
    {
      stageId: 'intermediate',
      gradeId: 'grade-1',
      subjectId: 'math',
      sectionId: 'interactive-quiz',
    },
    '2026-12-25T10:00:00.000Z'
  );
  assert.ok(saved);
  assert.deepEqual(loadLastVisited(storage), saved);
});

test('isValidLastVisited rejects unknown grades, subjects, or sections', () => {
  assert.equal(
    isValidLastVisited({
      stageId: 'primary',
      gradeId: 'unknown-grade',
      subjectId: 'math',
      sectionId: 'summaries',
    }),
    false
  );
  assert.equal(
    isValidLastVisited({
      stageId: 'primary',
      gradeId: 'primary-1',
      subjectId: 'history',
      sectionId: 'summaries',
    }),
    false
  );
  assert.equal(
    isValidLastVisited({
      stageId: 'primary',
      gradeId: 'primary-1',
      subjectId: 'math',
      sectionId: 'invalid-section',
    }),
    false
  );
});

test('clearLastVisited removes stored session cleanly', () => {
  const storage = createMemoryStorage();
  saveLastVisited(storage, {
    stageId: 'secondary',
    gradeId: 'secondary-2',
    subjectId: 'science',
    sectionId: 'summaries',
  });
  assert.ok(storage.getItem(LAST_VISITED_STORAGE_KEY));
  clearLastVisited(storage);
  assert.equal(loadLastVisited(storage), null);
});
