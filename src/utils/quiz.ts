import type { GradeId, QuizQuestionItem, SubjectId } from '../data/curriculum';
import type { StorageLike } from './flashcards';

export interface QuizSavedRecord {
  bestPercent: number;
  bestCorrect: number;
  totalQuestions: number;
  attempts: number;
  lastPercent: number;
  lastCompletedAt: string;
}

export interface QuizEvaluation {
  total: number;
  correctCount: number;
  wrongCount: number;
  percent: number;
  wrongQuestionIds: string[];
}

export const EMPTY_QUIZ_RECORD: QuizSavedRecord | null = null;

export function getQuizStorageKey(gradeId: GradeId, subjectId: SubjectId): string {
  return `tuwaiq-quiz:${gradeId}:${subjectId}`;
}

export function isOptionCorrect(question: QuizQuestionItem, selectedIndex: number): boolean {
  return selectedIndex === question.correctOptionIndex;
}

export function evaluateQuizAttempt(
  questions: readonly QuizQuestionItem[],
  answers: Readonly<Record<string, number>>
): QuizEvaluation {
  const total = questions.length;
  if (total === 0) {
    return {
      total: 0,
      correctCount: 0,
      wrongCount: 0,
      percent: 0,
      wrongQuestionIds: [],
    };
  }

  let correctCount = 0;
  const wrongQuestionIds: string[] = [];

  for (const question of questions) {
    const picked = answers[question.id];
    if (picked === question.correctOptionIndex) {
      correctCount += 1;
    } else {
      wrongQuestionIds.push(question.id);
    }
  }

  const wrongCount = total - correctCount;
  const percent = Math.round((correctCount / total) * 100);

  return {
    total,
    correctCount,
    wrongCount,
    percent,
    wrongQuestionIds,
  };
}

export function getQuizTier(percent: number): 'excellent' | 'good' | 'practice' {
  if (percent >= 80) return 'excellent';
  if (percent >= 50) return 'good';
  return 'practice';
}

export function mergeQuizRecord(
  previous: QuizSavedRecord | null,
  evaluation: QuizEvaluation,
  nowIso: string = new Date().toISOString()
): QuizSavedRecord {
  const isNewBest = !previous || evaluation.percent >= previous.bestPercent;
  return {
    bestPercent: isNewBest ? evaluation.percent : previous.bestPercent,
    bestCorrect: isNewBest ? evaluation.correctCount : previous.bestCorrect,
    totalQuestions: evaluation.total,
    attempts: (previous?.attempts ?? 0) + 1,
    lastPercent: evaluation.percent,
    lastCompletedAt: nowIso,
  };
}

export function getWrongQuestions(
  allQuestions: readonly QuizQuestionItem[],
  wrongIds: readonly string[]
): QuizQuestionItem[] {
  const idSet = new Set(wrongIds);
  return allQuestions.filter((question) => idSet.has(question.id));
}

export function loadQuizRecord(storage: StorageLike | null, key: string): QuizSavedRecord | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<QuizSavedRecord>;
    if (
      typeof parsed.bestPercent !== 'number' ||
      typeof parsed.bestCorrect !== 'number' ||
      typeof parsed.totalQuestions !== 'number' ||
      typeof parsed.attempts !== 'number'
    ) {
      return null;
    }
    return {
      bestPercent: Math.max(0, Math.min(100, Math.round(parsed.bestPercent))),
      bestCorrect: Math.max(0, Math.round(parsed.bestCorrect)),
      totalQuestions: Math.max(0, Math.round(parsed.totalQuestions)),
      attempts: Math.max(1, Math.round(parsed.attempts)),
      lastPercent:
        typeof parsed.lastPercent === 'number'
          ? Math.max(0, Math.min(100, Math.round(parsed.lastPercent)))
          : Math.max(0, Math.min(100, Math.round(parsed.bestPercent))),
      lastCompletedAt: typeof parsed.lastCompletedAt === 'string' ? parsed.lastCompletedAt : '',
    };
  } catch {
    return null;
  }
}

export function saveQuizRecord(
  storage: StorageLike | null,
  key: string,
  record: QuizSavedRecord
): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(record));
  } catch {
    // Ignore storage quota or access errors
  }
}

export function clearQuizRecord(
  storage: (StorageLike & { removeItem?: (key: string) => void }) | null,
  key: string
): void {
  if (!storage || typeof storage.removeItem !== 'function') {
    return;
  }
  try {
    storage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}
