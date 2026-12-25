import test from 'node:test';
import assert from 'node:assert/strict';
import { getStarterFlashcards } from '../data/flashcardDecks';
import {
  createCustomFlashcard,
  filterFlashcards,
  getCardStatus,
  getDeckStats,
  getDeckStorageKey,
  getNextCardIndex,
  loadDeckState,
  removeCardFromProgress,
  saveDeckState,
  shuffleCards,
  toggleCardStatus,
  validateNewFlashcard,
  type StorageLike,
} from './flashcards';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('toggleCardStatus keeps mastered and review states mutually exclusive', () => {
  let progress = { masteredIds: [] as string[], reviewIds: [] as string[] };
  assert.equal(getCardStatus('c1', progress), 'new');

  progress = toggleCardStatus(progress, 'c1', 'review');
  assert.equal(getCardStatus('c1', progress), 'review');

  progress = toggleCardStatus(progress, 'c1', 'mastered');
  assert.equal(getCardStatus('c1', progress), 'mastered');
  assert.deepEqual(progress.reviewIds, []);

  // Toggling mastered again clears status back to new
  progress = toggleCardStatus(progress, 'c1', 'mastered');
  assert.equal(getCardStatus('c1', progress), 'new');
});

test('filterFlashcards and getDeckStats compute accurate counts and subsets', () => {
  const deck = getStarterFlashcards('intermediate', 'science');
  assert.equal(deck.length, 6);

  const progress = {
    masteredIds: [deck[0].id, deck[1].id, 'deleted-id'],
    reviewIds: [deck[2].id],
  };

  assert.equal(filterFlashcards(deck, progress, 'all').length, 6);
  assert.deepEqual(
    filterFlashcards(deck, progress, 'mastered').map((c) => c.id),
    [deck[0].id, deck[1].id]
  );
  assert.deepEqual(
    filterFlashcards(deck, progress, 'review').map((c) => c.id),
    [deck[2].id]
  );

  // Deleted IDs must not inflate stats
  const stats = getDeckStats(deck, progress);
  assert.deepEqual(stats, {
    total: 6,
    mastered: 2,
    review: 1,
    remaining: 3,
    masteryPercent: 33,
  });

  const cleaned = removeCardFromProgress(progress, deck[0].id);
  assert.deepEqual(cleaned.masteredIds, [deck[1].id, 'deleted-id']);
});

test('shuffleCards returns a new shuffled array without mutating input', () => {
  const input = [1, 2, 3, 4, 5, 6];
  const values = [0.1, 0.8, 0.3, 0.6, 0.2];
  let idx = 0;
  const deterministicRng = () => values[idx++ % values.length];

  const shuffled = shuffleCards(input, deterministicRng);
  assert.deepEqual(input, [1, 2, 3, 4, 5, 6]);
  assert.equal(shuffled.length, input.length);
  assert.deepEqual([...shuffled].sort(), input);
});

test('getNextCardIndex wraps cleanly forward and backward', () => {
  assert.equal(getNextCardIndex(0, 6, -1), 5);
  assert.equal(getNextCardIndex(5, 6, 1), 0);
  assert.equal(getNextCardIndex(2, 6, 1), 3);
  assert.equal(getNextCardIndex(0, 0, 1), 0);
});

test('validateNewFlashcard and createCustomFlashcard enforce non-empty inputs', () => {
  assert.deepEqual(validateNewFlashcard('   ', 'Answer'), {
    valid: false,
    errorKey: 'frontRequired',
  });
  assert.deepEqual(validateNewFlashcard('Question', ''), {
    valid: false,
    errorKey: 'backRequired',
  });
  assert.deepEqual(validateNewFlashcard('Term', 'Definition'), { valid: true });

  const card = createCustomFlashcard('  Gravity  ', '  Force of attraction  ', '  Newton  ', 'c-1');
  assert.equal(card.id, 'c-1');
  assert.equal(card.front.ar, 'Gravity');
  assert.equal(card.front.en, 'Gravity');
  assert.equal(card.back.ar, 'Force of attraction');
  assert.equal(card.hint?.en, 'Newton');
  assert.equal(card.isCustom, true);
});

test('loadDeckState and saveDeckState persist cleanly and handle corrupt data safely', () => {
  const storage = createMemoryStorage();
  const key = getDeckStorageKey('primary-1', 'english');
  const card = createCustomFlashcard('Sun', 'الشمس', '', 'custom-sun');

  saveDeckState(storage, key, {
    customCards: [card],
    progress: { masteredIds: ['pri-en-1', 'custom-sun'], reviewIds: ['pri-en-2'] },
  });

  const loaded = loadDeckState(storage, key);
  assert.equal(loaded.customCards.length, 1);
  assert.equal(loaded.customCards[0].id, 'custom-sun');
  assert.deepEqual(loaded.progress.masteredIds, ['pri-en-1', 'custom-sun']);
  assert.deepEqual(loaded.progress.reviewIds, ['pri-en-2']);

  storage.setItem(key, '{not-valid-json');
  assert.deepEqual(loadDeckState(storage, key), {
    customCards: [],
    progress: { masteredIds: [], reviewIds: [] },
  });
});
