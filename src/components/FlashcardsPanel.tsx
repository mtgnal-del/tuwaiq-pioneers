import { type FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Plus,
  RotateCcw,
  Shuffle,
  Trash2,
  X,
} from 'lucide-react';
import type { GradeDefinition, Language, SubjectDefinition } from '../data/curriculum';
import { FLASHCARD_COPY } from '../data/translations';
import {
  EMPTY_DECK_STATE,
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
  type FlashcardDeckState,
  type FlashcardFilter,
} from '../utils/flashcards';

interface FlashcardsPanelProps {
  grade: GradeDefinition;
  subject: SubjectDefinition;
  language: Language;
  onTotalCountChange?: (count: number) => void;
}

function getBrowserStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function FlashcardsPanel({
  grade,
  subject,
  language,
  onTotalCountChange,
}: FlashcardsPanelProps) {
  const copy = FLASHCARD_COPY[language];
  const isRtl = language === 'ar';
  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;
  const storageKey = getDeckStorageKey(grade.id, subject.id);

  const [deckState, setDeckState] = useState<FlashcardDeckState>(() =>
    loadDeckState(getBrowserStorage(), storageKey)
  );
  const [filter, setFilter] = useState<FlashcardFilter>('all');
  const [orderedIds, setOrderedIds] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Add custom card form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [frontInput, setFrontInput] = useState('');
  const [backInput, setBackInput] = useState('');
  const [hintInput, setHintInput] = useState('');
  const [formError, setFormError] = useState<'frontRequired' | 'backRequired' | null>(null);
  const frontInputRef = useRef<HTMLInputElement>(null);

  // Reload deck state whenever grade or subject changes
  useEffect(() => {
    const loaded = loadDeckState(getBrowserStorage(), storageKey);
    setDeckState(loaded);
    setFilter('all');
    setOrderedIds(null);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setIsFormOpen(false);
    setFormError(null);
  }, [storageKey]);

  const starterCards = subject.sections.flashcards;

  const allCards = useMemo(() => {
    const combined = [...starterCards, ...deckState.customCards];
    if (!orderedIds) return combined;
    const map = new Map(combined.map((card) => [card.id, card]));
    const ordered = orderedIds
      .map((id) => map.get(id))
      .filter((card): card is NonNullable<typeof card> => Boolean(card));
    const missing = combined.filter((card) => !orderedIds.includes(card.id));
    return [...ordered, ...missing];
  }, [starterCards, deckState.customCards, orderedIds]);

  const visibleCards = useMemo(
    () => filterFlashcards(allCards, deckState.progress, filter),
    [allCards, deckState.progress, filter]
  );

  const stats = useMemo(
    () => getDeckStats(allCards, deckState.progress),
    [allCards, deckState.progress]
  );

  // Keep parent tab count badge synchronized
  useEffect(() => {
    onTotalCountChange?.(stats.total);
  }, [stats.total, onTotalCountChange]);

  // Clamp active index if cards list shrinks after filtering or deleting
  const safeIndex = visibleCards.length > 0 ? Math.min(currentIndex, visibleCards.length - 1) : 0;
  const activeCard = visibleCards[safeIndex];
  const activeStatus = activeCard ? getCardStatus(activeCard.id, deckState.progress) : 'new';

  const persist = (nextState: FlashcardDeckState) => {
    setDeckState(nextState);
    saveDeckState(getBrowserStorage(), storageKey, nextState);
  };

  const resetCardView = () => {
    setIsFlipped(false);
    setShowHint(false);
  };

  const goToIndex = (nextIdx: number) => {
    setCurrentIndex(nextIdx);
    resetCardView();
  };

  const handleNavigate = (delta: 1 | -1) => {
    if (visibleCards.length === 0) return;
    goToIndex(getNextCardIndex(safeIndex, visibleCards.length, delta));
  };

  const handleFilterChange = (nextFilter: FlashcardFilter) => {
    setFilter(nextFilter);
    setCurrentIndex(0);
    resetCardView();
  };

  const handleShuffle = () => {
    const shuffled = shuffleCards(allCards);
    setOrderedIds(shuffled.map((card) => card.id));
    setCurrentIndex(0);
    resetCardView();
  };

  const handleResetProgress = () => {
    persist({
      ...deckState,
      progress: EMPTY_DECK_STATE.progress,
    });
    setFilter('all');
    setCurrentIndex(0);
    resetCardView();
  };

  const handleMarkStatus = (target: 'mastered' | 'review') => {
    if (!activeCard) return;
    const nextProgress = toggleCardStatus(deckState.progress, activeCard.id, target);
    const wasAlready = getCardStatus(activeCard.id, deckState.progress) === target;
    persist({
      ...deckState,
      progress: nextProgress,
    });

    // Advance cleanly to next card when newly marking in 'all' mode
    if (!wasAlready && filter === 'all' && visibleCards.length > 1) {
      goToIndex(getNextCardIndex(safeIndex, visibleCards.length, 1));
    } else if (!wasAlready && filter !== 'all') {
      resetCardView();
    }
  };

  const handleOpenForm = () => {
    setIsFormOpen((prev) => !prev);
    setFormError(null);
    requestAnimationFrame(() => frontInputRef.current?.focus());
  };

  const handleCreateCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateNewFlashcard(frontInput, backInput);
    if (!validation.valid) {
      setFormError(validation.errorKey ?? 'frontRequired');
      return;
    }

    const newCard = createCustomFlashcard(frontInput, backInput, hintInput);
    const nextCustom = [...deckState.customCards, newCard];
    persist({
      ...deckState,
      customCards: nextCustom,
    });

    setFrontInput('');
    setBackInput('');
    setHintInput('');
    setFormError(null);
    setIsFormOpen(false);
    setFilter('all');

    const newTotal = allCards.length + 1;
    setCurrentIndex(newTotal - 1);
    resetCardView();
  };

  const handleDeleteCustomCard = (cardId: string) => {
    const nextState: FlashcardDeckState = {
      customCards: deckState.customCards.filter((card) => card.id !== cardId),
      progress: removeCardFromProgress(deckState.progress, cardId),
    };
    persist(nextState);
    if (orderedIds) {
      setOrderedIds(orderedIds.filter((id) => id !== cardId));
    }
    resetCardView();
  };

  // Keyboard shortcuts for fast study (ignored when typing inside form fields)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (!activeCard) return;

      const forwardKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
      const backwardKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

      if (event.key === ' ' && target?.tagName !== 'BUTTON') {
        event.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (event.key === forwardKey) {
        event.preventDefault();
        setCurrentIndex((idx) => getNextCardIndex(idx, visibleCards.length, 1));
        setIsFlipped(false);
        setShowHint(false);
      } else if (event.key === backwardKey) {
        event.preventDefault();
        setCurrentIndex((idx) => getNextCardIndex(idx, visibleCards.length, -1));
        setIsFlipped(false);
        setShowHint(false);
      } else if (event.key.toLowerCase() === 'm') {
        event.preventDefault();
        const nextProgress = toggleCardStatus(deckState.progress, activeCard.id, 'mastered');
        const wasAlready = getCardStatus(activeCard.id, deckState.progress) === 'mastered';
        const nextState = { ...deckState, progress: nextProgress };
        setDeckState(nextState);
        saveDeckState(getBrowserStorage(), storageKey, nextState);
        if (!wasAlready && filter === 'all' && visibleCards.length > 1) {
          setCurrentIndex((idx) => getNextCardIndex(idx, visibleCards.length, 1));
          setIsFlipped(false);
          setShowHint(false);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCard, deckState, filter, isRtl, storageKey, visibleCards.length]);

  const statusMeta =
    activeStatus === 'mastered'
      ? {
          label: copy.statusMastered,
          className: 'text-[#006C35] dark:text-[#66D19A]',
          icon: CheckCircle2,
        }
      : activeStatus === 'review'
        ? {
            label: copy.statusReview,
            className: 'text-[#9A752A] dark:text-[#DFBE72]',
            icon: RotateCcw,
          }
        : {
            label: copy.statusNew,
            className: 'text-[#5F7368] dark:text-[#8FA699]',
            icon: null,
          };

  const StatusIcon = statusMeta.icon;
  const allMastered = stats.total > 0 && stats.mastered === stats.total;

  return (
    <div className="space-y-6">
      {/* Header & Progress Summary */}
      <div className="flex flex-col gap-4 border-b border-[#EDF2EF] dark:border-[#1D3227] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <h3 className="text-lg sm:text-xl font-bold text-[#112219] dark:text-[#EDF4F0]">
            {copy.heading}
          </h3>
          <p className="text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
            {copy.subheading}
          </p>
        </div>

        <div className="w-full lg:w-72 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs text-[#43574C] dark:text-[#B7C9BF]">
            <span className="font-semibold tabular-nums">
              {copy.progressSummary(stats.mastered, stats.total, stats.masteryPercent)}
            </span>
            <span className="tabular-nums text-[#5F7368] dark:text-[#8FA699]">
              {copy.reviewCount(stats.review)}
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={stats.masteryPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={copy.progressSummary(stats.mastered, stats.total, stats.masteryPercent)}
            className="h-2 w-full overflow-hidden rounded-full bg-[#EDF2EF] dark:bg-[#1B3126]"
          >
            <div
              className="h-full rounded-full bg-[#006C35] dark:bg-[#DFBE72] transition-[width] duration-300"
              style={{ width: `${stats.masteryPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Controls Toolbar: Filter Tabs + Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label={copy.filterLabel}
          className="grid grid-cols-3 gap-1 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#EDF2EF] dark:bg-[#102018] p-1 sm:inline-flex"
        >
          {(
            [
              { id: 'all', label: copy.filterAll, count: stats.total },
              { id: 'review', label: copy.filterReview, count: stats.review },
              { id: 'mastered', label: copy.filterMastered, count: stats.mastered },
            ] as const
          ).map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleFilterChange(tab.id)}
                className={`min-h-[38px] rounded-lg px-3 text-center text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-[#183024] text-[#006C35] dark:text-[#DFBE72] shadow-sm'
                    : 'text-[#43574C] dark:text-[#9BB2A5] hover:text-[#112219] dark:hover:text-[#EDF4F0]'
                }`}
              >
                {tab.label}
                <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
                <span className="tabular-nums">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#15281F] px-3.5 text-xs sm:text-sm font-semibold text-[#112219] dark:text-[#EDF4F0] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] whitespace-nowrap cursor-pointer"
          >
            <Shuffle className="h-4 w-4 text-[#006C35] dark:text-[#66D19A]" aria-hidden="true" />
            <span>{copy.shuffle}</span>
          </button>

          <button
            type="button"
            onClick={handleResetProgress}
            disabled={stats.mastered === 0 && stats.review === 0}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#15281F] px-3.5 text-xs sm:text-sm font-semibold text-[#43574C] dark:text-[#B7C9BF] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:text-[#112219] dark:hover:text-[#EDF4F0] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{copy.resetProgress}</span>
          </button>

          <button
            type="button"
            onClick={handleOpenForm}
            aria-expanded={isFormOpen}
            className="col-span-2 sm:col-span-1 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#006C35] px-4 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#00592C] whitespace-nowrap cursor-pointer"
          >
            {isFormOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Plus className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isFormOpen ? copy.closeForm : copy.addCard}</span>
          </button>
        </div>
      </div>

      {/* Inline Add Custom Flashcard Form */}
      {isFormOpen && (
        <form
          onSubmit={handleCreateCard}
          noValidate
          className="rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#F6F8F7] dark:bg-[#0E1C15] p-5 sm:p-6 space-y-4"
        >
          <h4 className="text-sm sm:text-base font-bold text-[#112219] dark:text-[#EDF4F0]">
            {copy.formTitle}
          </h4>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#43574C] dark:text-[#B7C9BF]">
                {copy.frontLabel}
              </span>
              <input
                ref={frontInputRef}
                type="text"
                value={frontInput}
                onChange={(e) => {
                  setFrontInput(e.target.value);
                  if (formError === 'frontRequired') setFormError(null);
                }}
                placeholder={copy.frontPlaceholder}
                className="w-full min-h-[42px] rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-3.5 text-sm text-[#112219] dark:text-[#EDF4F0] placeholder:text-[#84968C] focus:border-[#006C35] dark:focus:border-[#DFBE72] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#43574C] dark:text-[#B7C9BF]">
                {copy.backLabel}
              </span>
              <input
                type="text"
                value={backInput}
                onChange={(e) => {
                  setBackInput(e.target.value);
                  if (formError === 'backRequired') setFormError(null);
                }}
                placeholder={copy.backPlaceholder}
                className="w-full min-h-[42px] rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-3.5 text-sm text-[#112219] dark:text-[#EDF4F0] placeholder:text-[#84968C] focus:border-[#006C35] dark:focus:border-[#DFBE72] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-[#43574C] dark:text-[#B7C9BF]">
              {copy.hintLabel}
            </span>
            <input
              type="text"
              value={hintInput}
              onChange={(e) => setHintInput(e.target.value)}
              placeholder={copy.hintPlaceholder}
              className="w-full min-h-[42px] rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-3.5 text-sm text-[#112219] dark:text-[#EDF4F0] placeholder:text-[#84968C] focus:border-[#006C35] dark:focus:border-[#DFBE72] focus:outline-none"
            />
          </label>

          {formError && (
            <p role="alert" className="text-xs font-semibold text-[#B42318] dark:text-[#FCA5A5]">
              {formError === 'frontRequired' ? copy.frontRequired : copy.backRequired}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#006C35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#00592C] cursor-pointer"
            >
              {copy.saveCard}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsFormOpen(false);
                setFormError(null);
              }}
              className="inline-flex min-h-[42px] items-center rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-4 text-sm font-semibold text-[#43574C] dark:text-[#B7C9BF] hover:text-[#112219] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              {copy.closeForm}
            </button>
          </div>
        </form>
      )}

      {/* Active Flashcard Stage */}
      {!activeCard ? (
        <div className="mx-auto flex max-w-md flex-col items-center py-10 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF2EF] dark:bg-[#182C22] text-[#006C35] dark:text-[#DFBE72]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <h4 className="mt-4 text-base sm:text-lg font-bold text-[#112219] dark:text-[#EDF4F0]">
            {allMastered && filter === 'review' ? copy.allMasteredTitle : copy.emptyFilterTitle}
          </h4>
          <p className="mt-1.5 text-sm text-[#5F7368] dark:text-[#8FA699]">
            {allMastered && filter === 'review' ? copy.allMasteredDesc : copy.emptyFilterAllHint}
          </p>
          <button
            type="button"
            onClick={() => handleFilterChange('all')}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-xl bg-[#006C35] px-5 text-sm font-semibold text-white hover:bg-[#00592C] cursor-pointer"
          >
            {copy.showAll}
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-5">
          {/* Card top meta bar outside flip button so hint/delete stay independent */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#5F7368] dark:text-[#8FA699]">
              <span dir="ltr" className="tabular-nums font-bold text-[#112219] dark:text-[#EDF4F0]">
                {String(safeIndex + 1).padStart(2, '0')} / {String(visibleCards.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span className={`inline-flex items-center gap-1 font-semibold ${statusMeta.className}`}>
                {StatusIcon && <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />}
                <span>{statusMeta.label}</span>
              </span>
              {activeCard.isCustom && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
                    {copy.customTag}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-3">
              {activeCard.hint && !isFlipped && (
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-semibold text-[#8C6A22] dark:text-[#DFBE72] hover:underline cursor-pointer"
                >
                  <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showHint ? copy.hideHint : copy.showHint}</span>
                </button>
              )}

              {activeCard.isCustom && (
                <button
                  type="button"
                  onClick={() => handleDeleteCustomCard(activeCard.id)}
                  aria-label={`${copy.deleteCard}: ${activeCard.front[language]}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#B42318] dark:text-[#FCA5A5] hover:underline cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.deleteCard}</span>
                </button>
              )}
            </div>
          </div>

          {/* 3D Interactive Flip Card */}
          <div className="flashcard-perspective">
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              aria-label={copy.flipAria(isFlipped, safeIndex + 1, visibleCards.length)}
              aria-pressed={isFlipped}
              data-testid="flashcard-flip-button"
              data-flipped={isFlipped ? 'true' : 'false'}
              className="block w-full text-center focus-visible:outline-offset-4 rounded-2xl cursor-pointer"
            >
              <div
                className={`flashcard-inner min-h-[248px] sm:min-h-[272px] ${
                  isFlipped ? 'flashcard-flipped' : ''
                }`}
              >
                {/* Front Face */}
                <div className="flashcard-face absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#FBFDFC] dark:bg-[#162920] p-6 sm:p-8 shadow-sm transition-colors hover:border-[#006C35]/60 dark:hover:border-[#DFBE72]/60">
                  <span className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
                    {copy.frontBadge}
                  </span>

                  <div className="my-auto py-4 space-y-3">
                    <p className="text-xl sm:text-3xl font-extrabold text-[#112219] dark:text-[#EDF4F0] leading-snug">
                      {activeCard.front[language]}
                    </p>
                    {showHint && activeCard.hint && (
                      <p className="mx-auto max-w-md text-xs sm:text-sm font-medium text-[#8C6A22] dark:text-[#DFBE72]">
                        {activeCard.hint[language]}
                      </p>
                    )}
                  </div>

                  <span className="text-xs font-medium text-[#5F7368] dark:text-[#8FA699]">
                    {copy.tapToFlip}
                  </span>
                </div>

                {/* Back Face */}
                <div className="flashcard-face flashcard-face-back absolute inset-0 flex flex-col items-center justify-between rounded-2xl border border-[#006C35] dark:border-[#DFBE72]/70 bg-[#006C35] dark:bg-[#0D3822] p-6 sm:p-8 text-white shadow-sm">
                  <span className="text-xs font-semibold text-[#F2D89B]">
                    {copy.backBadge}
                  </span>

                  <div className="my-auto py-4">
                    <p className="text-lg sm:text-2xl font-bold leading-relaxed text-white">
                      {activeCard.back[language]}
                    </p>
                  </div>

                  <span className="text-xs font-medium text-white/80">
                    {copy.tapToReturn}
                  </span>
                </div>
              </div>
            </button>
          </div>

          {/* Study Controls: Prev / Review / Mastered / Next */}
          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => handleNavigate(-1)}
              className="order-3 sm:order-1 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#15281F] px-4 text-sm font-semibold text-[#112219] dark:text-[#EDF4F0] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] cursor-pointer"
            >
              <PrevIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.previous}</span>
            </button>

            <div className="order-1 sm:order-2 col-span-2 grid grid-cols-2 gap-2.5 sm:flex sm:items-center">
              <button
                type="button"
                onClick={() => handleMarkStatus('review')}
                aria-pressed={activeStatus === 'review'}
                className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeStatus === 'review'
                    ? 'border-[#A98233] bg-[#A98233] text-white'
                    : 'border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#15281F] text-[#8C6A22] dark:text-[#DFBE72] hover:border-[#A98233]'
                }`}
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.markReview}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMarkStatus('mastered')}
                aria-pressed={activeStatus === 'mastered'}
                className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeStatus === 'mastered'
                    ? 'border-[#006C35] bg-[#006C35] text-white dark:border-[#DFBE72] dark:bg-[#006C35]'
                    : 'border-[#006C35]/40 dark:border-[#66D19A]/40 bg-[#006C35]/10 dark:bg-[#006C35]/30 text-[#00592C] dark:text-[#84E1B1] hover:bg-[#006C35] hover:text-white'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.markMastered}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavigate(1)}
              className="order-4 sm:order-3 inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#15281F] px-4 text-sm font-semibold text-[#112219] dark:text-[#EDF4F0] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] cursor-pointer"
            >
              <span>{copy.next}</span>
              <NextIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <p className="text-center text-xs text-[#5F7368] dark:text-[#8FA699]">
            {copy.keyboardHint}
          </p>
        </div>
      )}

      {/* Quick Jump Deck Index */}
      {visibleCards.length > 0 && (
        <div className="border-t border-[#EDF2EF] dark:border-[#1D3227] pt-5 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h4 className="text-sm font-bold text-[#112219] dark:text-[#EDF4F0]">
              {copy.overviewHeading}
            </h4>
            <span className="text-xs text-[#5F7368] dark:text-[#8FA699]">
              {copy.overviewHint}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card, index) => {
              const cardStatus = getCardStatus(card.id, deckState.progress);
              const isCurrent = index === safeIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => goToIndex(index)}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-start text-xs sm:text-sm transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-[#006C35] dark:border-[#DFBE72] bg-[#EDF5F0] dark:bg-[#193025] text-[#00592C] dark:text-[#EDF4F0] font-semibold'
                      : 'border-[#E6EDE9] dark:border-[#20352A] bg-white dark:bg-[#111E17] text-[#43574C] dark:text-[#B7C9BF] hover:border-[#006C35]/50 dark:hover:border-[#DFBE72]/50'
                  }`}
                >
                  <span className="truncate">
                    <span className="tabular-nums text-[11px] font-bold text-[#9A752A] dark:text-[#DFBE72] me-2">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {card.front[language]}
                  </span>
                  {cardStatus === 'mastered' ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#006C35] dark:text-[#66D19A]"
                      aria-label={copy.statusMastered}
                    />
                  ) : cardStatus === 'review' ? (
                    <RotateCcw
                      className="h-3.5 w-3.5 shrink-0 text-[#A98233] dark:text-[#DFBE72]"
                      aria-label={copy.statusReview}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
