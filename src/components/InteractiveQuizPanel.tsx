import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type {
  GradeDefinition,
  Language,
  QuizQuestionItem,
  SubjectDefinition,
} from '../data/curriculum';
import { QUIZ_COPY } from '../data/translations';
import {
  evaluateQuizAttempt,
  getQuizStorageKey,
  getQuizTier,
  getWrongQuestions,
  isOptionCorrect,
  loadQuizRecord,
  mergeQuizRecord,
  saveQuizRecord,
  type QuizSavedRecord,
} from '../utils/quiz';

interface InteractiveQuizPanelProps {
  grade: GradeDefinition;
  subject: SubjectDefinition;
  language: Language;
}

const OPTION_LETTERS_AR = ['أ', 'ب', 'ج', 'د'] as const;
const OPTION_LETTERS_EN = ['A', 'B', 'C', 'D'] as const;

function getBrowserStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function InteractiveQuizPanel({
  grade,
  subject,
  language,
}: InteractiveQuizPanelProps) {
  const copy = QUIZ_COPY[language];
  const isRtl = language === 'ar';
  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const storageKey = getQuizStorageKey(grade.id, subject.id);
  const allQuestions = subject.sections['interactive-quiz'];
  const letters = isRtl ? OPTION_LETTERS_AR : OPTION_LETTERS_EN;

  const [savedRecord, setSavedRecord] = useState<QuizSavedRecord | null>(() =>
    loadQuizRecord(getBrowserStorage(), storageKey)
  );
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestionItem[]>(allQuestions);
  const [isRetryMode, setIsRetryMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [isNewBest, setIsNewBest] = useState(false);

  // Reset quiz session cleanly when navigating to a different grade or subject
  useEffect(() => {
    setSavedRecord(loadQuizRecord(getBrowserStorage(), storageKey));
    setActiveQuestions(allQuestions);
    setIsRetryMode(false);
    setCurrentIndex(0);
    setAnswers({});
    setIsFinished(false);
    setIsNewBest(false);
  }, [storageKey, allQuestions]);

  const currentQuestion = activeQuestions[currentIndex];
  const selectedIndex = currentQuestion ? answers[currentQuestion.id] : undefined;
  const hasAnswered = selectedIndex !== undefined;
  const answeredCount = useMemo(
    () => activeQuestions.filter((question) => answers[question.id] !== undefined).length,
    [activeQuestions, answers]
  );
  const progressPercent =
    activeQuestions.length > 0 ? Math.round((answeredCount / activeQuestions.length) * 100) : 0;

  const evaluation = useMemo(
    () => evaluateQuizAttempt(activeQuestions, answers),
    [activeQuestions, answers]
  );

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (!currentQuestion || isFinished || answers[currentQuestion.id] !== undefined) return;
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    },
    [answers, currentQuestion, isFinished]
  );

  const handleAdvance = useCallback(() => {
    if (!currentQuestion || answers[currentQuestion.id] === undefined) return;
    if (currentIndex + 1 < activeQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }

    const result = evaluateQuizAttempt(activeQuestions, answers);
    setIsFinished(true);

    // Save personal best only when completing the full quiz
    if (!isRetryMode) {
      const previousBest = savedRecord?.bestPercent ?? -1;
      const merged = mergeQuizRecord(savedRecord, result);
      setIsNewBest(result.percent >= previousBest && result.total > 0);
      setSavedRecord(merged);
      saveQuizRecord(getBrowserStorage(), storageKey, merged);
    } else {
      setIsNewBest(false);
    }
  }, [activeQuestions, answers, currentIndex, currentQuestion, isRetryMode, savedRecord, storageKey]);

  const handleRestartAll = () => {
    setActiveQuestions(allQuestions);
    setIsRetryMode(false);
    setCurrentIndex(0);
    setAnswers({});
    setIsFinished(false);
    setIsNewBest(false);
  };

  const handleRetryWrong = () => {
    const missed = getWrongQuestions(activeQuestions, evaluation.wrongQuestionIds);
    if (missed.length === 0) {
      handleRestartAll();
      return;
    }
    setActiveQuestions(missed);
    setIsRetryMode(true);
    setCurrentIndex(0);
    setAnswers({});
    setIsFinished(false);
    setIsNewBest(false);
  };

  // Keyboard shortcuts: 1-4 to pick an option, Enter to advance
  useEffect(() => {
    if (isFinished || !currentQuestion) return;
    const onKeyDown = (event: KeyboardEvent) => {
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

      if (['1', '2', '3', '4'].includes(event.key) && answers[currentQuestion.id] === undefined) {
        const idx = Number(event.key) - 1;
        if (idx >= 0 && idx < currentQuestion.options.length) {
          event.preventDefault();
          handleSelectOption(idx);
        }
      } else if (event.key === 'Enter' && answers[currentQuestion.id] !== undefined) {
        event.preventDefault();
        handleAdvance();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answers, currentQuestion, handleAdvance, handleSelectOption, isFinished]);

  if (allQuestions.length === 0) {
    return null;
  }

  const tier = getQuizTier(evaluation.percent);
  const tierMessage =
    tier === 'excellent'
      ? copy.tierExcellent
      : tier === 'good'
        ? copy.tierGood
        : copy.tierPractice;

  return (
    <div className="space-y-6">
      {/* Header & Saved Best Score */}
      <div className="flex flex-col gap-4 border-b border-[#EDF2EF] dark:border-[#1D3227] pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
            <span>{copy.questionsCountLabel(activeQuestions.length)}</span>
            {isRetryMode && (
              <>
                <span aria-hidden="true">·</span>
                <span>{copy.modeRetryLabel}</span>
              </>
            )}
          </div>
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
              {savedRecord
                ? copy.bestScoreLabel(savedRecord.bestPercent, savedRecord.attempts)
                : copy.noAttemptsYet}
            </span>
            <span className="tabular-nums text-[#5F7368] dark:text-[#8FA699]">
              {progressPercent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={copy.questionProgress(Math.min(answeredCount, activeQuestions.length), activeQuestions.length)}
            className="h-2 w-full overflow-hidden rounded-full bg-[#EDF2EF] dark:bg-[#1B3126]"
          >
            <div
              className="h-full rounded-full bg-[#006C35] dark:bg-[#DFBE72] transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {!isFinished && currentQuestion ? (
        <div className="space-y-5">
          {/* Question Step & Prompt */}
          <div className="space-y-2">
            <p className="tabular-nums text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
              {copy.questionProgress(currentIndex + 1, activeQuestions.length)}
            </p>
            <h4 className="text-lg sm:text-2xl font-bold leading-snug text-[#112219] dark:text-[#EDF4F0]">
              {currentQuestion.prompt[language]}
            </h4>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="group" aria-label={currentQuestion.prompt[language]}>
            {currentQuestion.options.map((option, index) => {
              const isPicked = selectedIndex === index;
              const isCorrectOption = index === currentQuestion.correctOptionIndex;

              let optionStyle =
                'border-[#DCE5DF] dark:border-[#233B2F] bg-[#FBFDFC] dark:bg-[#15281F] text-[#112219] dark:text-[#EDF4F0] hover:border-[#006C35] dark:hover:border-[#DFBE72] cursor-pointer';

              if (hasAnswered) {
                if (isCorrectOption) {
                  optionStyle =
                    'border-[#006C35] dark:border-[#66D19A] bg-[#EDF6F0] dark:bg-[#133524] text-[#004D26] dark:text-[#C8F5DC] cursor-default';
                } else if (isPicked && !isCorrectOption) {
                  optionStyle =
                    'border-[#B42318] dark:border-[#F87171] bg-[#FEF3F2] dark:bg-[#3A191A] text-[#912018] dark:text-[#FECACA] cursor-default';
                } else {
                  optionStyle =
                    'border-[#E6EDE9] dark:border-[#1E3328] bg-[#F6F8F7] dark:bg-[#0F1D16] text-[#5F7368] dark:text-[#7D9488] cursor-default opacity-80';
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-${index}`}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(index)}
                  aria-pressed={isPicked}
                  data-testid={`quiz-option-${index}`}
                  className={`flex min-h-[54px] w-full items-center justify-between gap-4 rounded-xl border px-4 py-3 text-start text-sm sm:text-base font-medium transition-colors duration-150 ${optionStyle}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                        hasAnswered && isCorrectOption
                          ? 'bg-[#006C35] text-white'
                          : hasAnswered && isPicked && !isCorrectOption
                            ? 'bg-[#B42318] text-white'
                            : 'bg-[#EDF2EF] dark:bg-[#1E3529] text-[#43574C] dark:text-[#B7C9BF]'
                      }`}
                    >
                      {letters[index] ?? index + 1}
                    </span>
                    <span className="leading-snug">{option[language]}</span>
                  </span>

                  {hasAnswered && isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#006C35] dark:text-[#66D19A]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">{copy.correctBadge}</span>
                    </span>
                  )}

                  {hasAnswered && isPicked && !isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[#B42318] dark:text-[#FCA5A5]">
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="hidden sm:inline">{copy.incorrectBadge}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {hasAnswered && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
                isOptionCorrect(currentQuestion, selectedIndex)
                  ? 'border-[#006C35]/35 dark:border-[#66D19A]/40 bg-[#EDF6F0] dark:bg-[#133122]'
                  : 'border-[#B42318]/30 dark:border-[#F87171]/35 bg-[#FEF3F2] dark:bg-[#311718]'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {isOptionCorrect(currentQuestion, selectedIndex) ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#006C35] dark:text-[#66D19A]" aria-hidden="true" />
                    <span className="text-[#004D26] dark:text-[#84E1B1]">{copy.correctBadge}</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-[#B42318] dark:text-[#FCA5A5]" aria-hidden="true" />
                    <span className="text-[#912018] dark:text-[#FCA5A5]">{copy.incorrectBadge}</span>
                  </>
                )}
              </div>

              {currentQuestion.explanation && (
                <p className="text-xs sm:text-sm leading-relaxed text-[#24382D] dark:text-[#D1E2D8]">
                  <strong className="font-bold me-1.5">{copy.explanationLabel}:</strong>
                  {currentQuestion.explanation[language]}
                </p>
              )}
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-[#5F7368] dark:text-[#8FA699]">
              {copy.keyboardHint}
            </p>

            {hasAnswered && (
              <button
                type="button"
                onClick={handleAdvance}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#006C35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#00592C] whitespace-nowrap cursor-pointer"
              >
                <span>
                  {currentIndex + 1 < activeQuestions.length
                    ? copy.nextQuestion
                    : copy.showResults}
                </span>
                <NextArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results Summary View */
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="rounded-2xl bg-[#F6F8F7] dark:bg-[#0E1C15] p-6 sm:p-8 text-center space-y-3">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#006C35]/12 dark:bg-[#006C35]/35 text-[#006C35] dark:text-[#DFBE72]">
              <Award className="h-7 w-7" strokeWidth={1.8} aria-hidden="true" />
            </span>

            <p className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
              {copy.resultsHeading}
              {isNewBest && (
                <>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{copy.newBestLabel}</span>
                </>
              )}
            </p>

            <p
              data-testid="quiz-final-score"
              className="tabular-nums text-4xl sm:text-5xl font-extrabold text-[#00592C] dark:text-[#EDF4F0]"
            >
              {evaluation.percent}%
            </p>

            <p className="text-sm sm:text-base font-medium text-[#24382D] dark:text-[#D1E2D8]">
              {tierMessage}
            </p>

            <p className="text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699] tabular-nums">
              {copy.correctCountLabel(evaluation.correctCount)}
              <span className="mx-2 text-[#C5A059]" aria-hidden="true">·</span>
              {copy.wrongCountLabel(evaluation.wrongCount)}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
              {evaluation.wrongCount > 0 && (
                <button
                  type="button"
                  onClick={handleRetryWrong}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#A98233] bg-white dark:bg-[#15281F] px-5 text-sm font-semibold text-[#8C6A22] dark:text-[#DFBE72] transition-colors hover:bg-[#A98233] hover:text-white whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.retryWrong(evaluation.wrongCount)}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleRestartAll}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#006C35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#00592C] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.retryAll}</span>
              </button>
            </div>
          </div>

          {/* Per-question Breakdown */}
          <div className="space-y-3">
            <h4 className="text-sm sm:text-base font-bold text-[#112219] dark:text-[#EDF4F0]">
              {copy.reviewBreakdownHeading}
            </h4>
            <div className="divide-y divide-[#EDF2EF] dark:divide-[#1D3227]">
              {activeQuestions.map((question, idx) => {
                const userPick = answers[question.id];
                const correct = userPick === question.correctOptionIndex;
                return (
                  <div key={question.id} className="py-4 space-y-1.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-semibold text-[#112219] dark:text-[#EDF4F0]">
                        <span className="tabular-nums text-[#8C6A22] dark:text-[#DFBE72] me-2">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        {question.prompt[language]}
                      </p>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 text-xs font-bold ${
                          correct
                            ? 'text-[#006C35] dark:text-[#66D19A]'
                            : 'text-[#B42318] dark:text-[#FCA5A5]'
                        }`}
                      >
                        {correct ? (
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{correct ? copy.correctBadge : copy.incorrectBadge}</span>
                      </span>
                    </div>

                    <div className="text-xs text-[#5F7368] dark:text-[#8FA699] space-y-0.5 ps-6">
                      {!correct && userPick !== undefined && (
                        <p>
                          <strong className="text-[#912018] dark:text-[#FCA5A5] me-1">
                            {copy.yourAnswerLabel}:
                          </strong>
                          {question.options[userPick]?.[language]}
                        </p>
                      )}
                      <p>
                        <strong className="text-[#00592C] dark:text-[#84E1B1] me-1">
                          {copy.correctAnswerLabel}:
                        </strong>
                        {question.options[question.correctOptionIndex]?.[language]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
