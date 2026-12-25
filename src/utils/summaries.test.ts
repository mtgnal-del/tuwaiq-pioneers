import test from 'node:test';
import assert from 'node:assert/strict';
import type { SummaryItem } from '../data/curriculum';
import {
  EMPTY_SUMMARY_STATE,
  filterSummariesByTerm,
  getSummaryStats,
  getSummaryStorageKey,
  loadSummaryState,
  saveSummaryState,
  toggleSummaryRead,
} from './summaries';

const sampleSummaries: SummaryItem[] = [
  { id: 's1', term: 1, title: { ar: 'وحدة 1', en: 'Unit 1' } },
  { id: 's2', term: 2, title: { ar: 'وحدة 2', en: 'Unit 2' } },
  { id: 's3', term: 3, title: { ar: 'وحدة 3', en: 'Unit 3' } },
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

test('filterSummariesByTerm filters by selected term or returns all', () => {
  assert.equal(filterSummariesByTerm(sampleSummaries, 'all').length, 3);
  assert.deepEqual(
    filterSummariesByTerm(sampleSummaries, 2).map((item) => item.id),
    ['s2']
  );
  assert.deepEqual(
    filterSummariesByTerm(sampleSummaries, 1).map((item) => item.id),
    ['s1']
  );
});

test('toggleSummaryRead adds and removes read IDs idempotently', () => {
  const once = toggleSummaryRead(EMPTY_SUMMARY_STATE, 's1');
  assert.deepEqual(once.readIds, ['s1']);
  const twice = toggleSummaryRead(once, 's1');
  assert.deepEqual(twice.readIds, []);
});

test('getSummaryStats counts only IDs belonging to the current summary list', () => {
  const stats = getSummaryStats(sampleSummaries, { readIds: ['s1', 's3', 'orphan'] });
  assert.equal(stats.total, 3);
  assert.equal(stats.readCount, 2);
  assert.equal(stats.percent, 67);
});

test('saveSummaryState and loadSummaryState persist valid JSON and recover from corrupt data', () => {
  const storage = createMemoryStorage();
  const key = getSummaryStorageKey('primary-1', 'science');
  saveSummaryState(storage, key, { readIds: ['s2'] });
  assert.deepEqual(loadSummaryState(storage, key), { readIds: ['s2'] });

  storage.setItem(key, 'not-json');
  assert.deepEqual(loadSummaryState(storage, key), { readIds: [] });
});
