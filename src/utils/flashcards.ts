import type { FlashcardItem } from '../data/flashcardDecks';
import type { GradeId, SubjectId } from '../data/curriculum';

export type FlashcardFilter = 'all' | 'review' | 'mastered';
export type CardMasteryStatus = 'new' | 'review' | 'mastered';

export interface FlashcardProgress {
  masteredIds: string[];
  reviewIds: string[];
}

export interface FlashcardDeckState {
  customCards: FlashcardItem[];
  progress: FlashcardProgress;
}

export interface DeckStats {
  total: number;
  mastered: number;
  review: number;
  remaining: number;
  masteryPercent: number;
}

export interface FlashcardValidationResult {
  valid: boolean;
  errorKey?: 'frontRequired' | 'backRequired';
}

export interface StorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export const EMPTY_DECK_STATE: FlashcardDeckState = {
  customCards: [],
  progress: {
    masteredIds: [],
    reviewIds: [],
  },
};

export function getDeckStorageKey(gradeId: GradeId, subjectId: SubjectId): string {
  return `tuwaiq-flashcards:${gradeId}:${subjectId}`;
}

export function getCardStatus(cardId: string, progress: FlashcardProgress): CardMasteryStatus {
  if (progress.masteredIds.includes(cardId)) return 'mastered';
  if (progress.reviewIds.includes(cardId)) return 'review';
  return 'new';
}

export function toggleCardStatus(
  progress: FlashcardProgress,
  cardId: string,
  target: 'mastered' | 'review'
): FlashcardProgress {
  const withoutId = (list: string[]) => list.filter((id) => id !== cardId);

  if (target === 'mastered') {
    const alreadyMastered = progress.masteredIds.includes(cardId);
    return {
      masteredIds: alreadyMastered ? withoutId(progress.masteredIds) : [...withoutId(progress.masteredIds), cardId],
      reviewIds: withoutId(progress.reviewIds),
    };
  }

  const alreadyInReview = progress.reviewIds.includes(cardId);
  return {
    masteredIds: withoutId(progress.masteredIds),
    reviewIds: alreadyInReview ? withoutId(progress.reviewIds) : [...withoutId(progress.reviewIds), cardId],
  };
}

export function removeCardFromProgress(progress: FlashcardProgress, cardId: string): FlashcardProgress {
  return {
    masteredIds: progress.masteredIds.filter((id) => id !== cardId),
    reviewIds: progress.reviewIds.filter((id) => id !== cardId),
  };
}

export function filterFlashcards(
  cards: readonly FlashcardItem[],
  progress: FlashcardProgress,
  filter: FlashcardFilter
): FlashcardItem[] {
  if (filter === 'all') return [...cards];
  if (filter === 'mastered') {
    return cards.filter((card) => progress.masteredIds.includes(card.id));
  }
  return cards.filter((card) => progress.reviewIds.includes(card.id));
}

export function getDeckStats(cards: readonly FlashcardItem[], progress: FlashcardProgress): DeckStats {
  const total = cards.length;
  if (total === 0) {
    return { total: 0, mastered: 0, review: 0, remaining: 0, masteryPercent: 0 };
  }
  const cardIdSet = new Set(cards.map((card) => card.id));
  const mastered = progress.masteredIds.filter((id) => cardIdSet.has(id)).length;
  const review = progress.reviewIds.filter((id) => cardIdSet.has(id)).length;
  const remaining = Math.max(0, total - mastered - review);
  const masteryPercent = Math.round((mastered / total) * 100);

  return { total, mastered, review, remaining, masteryPercent };
}

export function shuffleCards<T>(cards: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getNextCardIndex(currentIndex: number, total: number, delta: 1 | -1): number {
  if (total <= 0) return 0;
  return (currentIndex + delta + total) % total;
}

export function validateNewFlashcard(front: string, back: string): FlashcardValidationResult {
  if (!front.trim()) {
    return { valid: false, errorKey: 'frontRequired' };
  }
  if (!back.trim()) {
    return { valid: false, errorKey: 'backRequired' };
  }
  return { valid: true };
}

export function createCustomFlashcard(
  front: string,
  back: string,
  hint: string,
  id: string = `custom-${Date.now()}`
): FlashcardItem {
  const trimmedFront = front.trim();
  const trimmedBack = back.trim();
  const trimmedHint = hint.trim();

  return {
    id,
    front: { ar: trimmedFront, en: trimmedFront },
    back: { ar: trimmedBack, en: trimmedBack },
    ...(trimmedHint ? { hint: { ar: trimmedHint, en: trimmedHint } } : {}),
    isCustom: true,
  };
}

export function loadDeckState(storage: StorageLike | null, key: string): FlashcardDeckState {
  if (!storage) return { customCards: [], progress: { masteredIds: [], reviewIds: [] } };
  try {
    const raw = storage.getItem(key);
    if (!raw) return { customCards: [], progress: { masteredIds: [], reviewIds: [] } };
    const parsed = JSON.parse(raw) as Partial<FlashcardDeckState>;
    const customCards = Array.isArray(parsed.customCards)
      ? parsed.customCards.filter(
          (card): card is FlashcardItem =>
            Boolean(card) &&
            typeof card.id === 'string' &&
            typeof card.front?.ar === 'string' &&
            typeof card.back?.ar === 'string'
        )
      : [];
    const masteredIds = Array.isArray(parsed.progress?.masteredIds)
      ? parsed.progress.masteredIds.filter((id): id is string => typeof id === 'string')
      : [];
    const reviewIds = Array.isArray(parsed.progress?.reviewIds)
      ? parsed.progress.reviewIds.filter((id): id is string => typeof id === 'string')
      : [];

    return {
      customCards,
      progress: {
        masteredIds,
        reviewIds,
      },
    };
  } catch {
    return { customCards: [], progress: { masteredIds: [], reviewIds: [] } };
  }
}

export function saveDeckState(
  storage: StorageLike | null,
  key: string,
  state: FlashcardDeckState
): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(state));
  } catch {
    // Ignore storage quota or access errors
  }
}
