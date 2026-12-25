import type { GradeId, SubjectId, SummaryItem } from '../data/curriculum';
import type { StorageLike } from './flashcards';

export type SummaryTermFilter = 'all' | 1 | 2 | 3;

export interface SummaryProgressState {
  readIds: string[];
}

export interface SummaryStats {
  total: number;
  readCount: number;
  percent: number;
}

export const EMPTY_SUMMARY_STATE: SummaryProgressState = {
  readIds: [],
};

export function getSummaryStorageKey(gradeId: GradeId, subjectId: SubjectId): string {
  return `tuwaiq-summaries:${gradeId}:${subjectId}`;
}

export function filterSummariesByTerm(
  summaries: readonly SummaryItem[],
  termFilter: SummaryTermFilter
): SummaryItem[] {
  if (termFilter === 'all') return [...summaries];
  return summaries.filter((item) => item.term === termFilter);
}

export function toggleSummaryRead(
  state: SummaryProgressState,
  summaryId: string
): SummaryProgressState {
  const exists = state.readIds.includes(summaryId);
  return {
    readIds: exists
      ? state.readIds.filter((id) => id !== summaryId)
      : [...state.readIds, summaryId],
  };
}

export function getSummaryStats(
  summaries: readonly SummaryItem[],
  state: SummaryProgressState
): SummaryStats {
  const total = summaries.length;
  if (total === 0) {
    return { total: 0, readCount: 0, percent: 0 };
  }
  const idSet = new Set(summaries.map((item) => item.id));
  const readCount = state.readIds.filter((id) => idSet.has(id)).length;
  return {
    total,
    readCount,
    percent: Math.round((readCount / total) * 100),
  };
}

export function loadSummaryState(
  storage: StorageLike | null,
  key: string
): SummaryProgressState {
  if (!storage) return { readIds: [] };
  try {
    const raw = storage.getItem(key);
    if (!raw) return { readIds: [] };
    const parsed = JSON.parse(raw) as Partial<SummaryProgressState>;
    const readIds = Array.isArray(parsed.readIds)
      ? parsed.readIds.filter((id): id is string => typeof id === 'string')
      : [];
    return { readIds };
  } catch {
    return { readIds: [] };
  }
}

export function saveSummaryState(
  storage: StorageLike | null,
  key: string,
  state: SummaryProgressState
): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(state));
  } catch {
    // Ignore storage quota or access errors
  }
}
