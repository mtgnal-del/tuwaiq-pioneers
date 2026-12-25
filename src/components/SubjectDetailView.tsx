import { type KeyboardEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  ClipboardCheck,
  FileSpreadsheet,
  FolderOpen,
  Home,
  Layers,
  ListChecks,
} from 'lucide-react';
import {
  SECTION_ORDER,
  getSectionItemCount,
  getSectionMeta,
  type GradeDefinition,
  type Language,
  type SectionId,
  type StageDefinition,
  type StageId,
  type SubjectDefinition,
} from '../data/curriculum';
import { FLASHCARD_COPY, QUIZ_COPY, SUMMARY_COPY, UI_COPY } from '../data/translations';
import { getDeckStorageKey, loadDeckState } from '../utils/flashcards';
import { FlashcardsPanel } from './FlashcardsPanel';
import { InteractiveQuizPanel } from './InteractiveQuizPanel';
import { SummariesPanel } from './SummariesPanel';

interface SubjectDetailViewProps {
  stage: StageDefinition;
  grade: GradeDefinition;
  subject: SubjectDefinition;
  activeSectionId: SectionId;
  language: Language;
  onGoHome: () => void;
  onSelectStage: (stageId: StageId) => void;
  onBack: () => void;
  onSelectSection: (sectionId: SectionId) => void;
}

const SECTION_ICON_MAP = {
  worksheets: FileSpreadsheet,
  'central-exams': ClipboardCheck,
  'interactive-quiz': ListChecks,
  summaries: BookMarked,
  flashcards: Layers,
} as const;

function getInitialFlashcardCount(grade: GradeDefinition, subject: SubjectDefinition): number {
  const starterCount = subject.sections.flashcards.length;
  try {
    if (typeof window === 'undefined') return starterCount;
    const saved = loadDeckState(window.localStorage, getDeckStorageKey(grade.id, subject.id));
    return starterCount + saved.customCards.length;
  } catch {
    return starterCount;
  }
}

export function SubjectDetailView({
  stage,
  grade,
  subject,
  activeSectionId,
  language,
  onGoHome,
  onSelectStage,
  onBack,
  onSelectSection,
}: SubjectDetailViewProps) {
  const copy = UI_COPY[language];
  const flashcardCopy = FLASHCARD_COPY[language];
  const quizCopy = QUIZ_COPY[language];
  const summaryCopy = SUMMARY_COPY[language];
  const isRtl = language === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const activeSection = getSectionMeta(activeSectionId);
  const ActiveIcon = SECTION_ICON_MAP[activeSectionId];
  const itemCount = getSectionItemCount(subject, activeSectionId);

  const [flashcardCount, setFlashcardCount] = useState<number>(() =>
    getInitialFlashcardCount(grade, subject)
  );

  useEffect(() => {
    setFlashcardCount(getInitialFlashcardCount(grade, subject));
  }, [grade, subject]);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (event.key === nextKey) {
      event.preventDefault();
      const next = SECTION_ORDER[(currentIndex + 1) % SECTION_ORDER.length];
      onSelectSection(next.id);
    } else if (event.key === prevKey) {
      event.preventDefault();
      const prev = SECTION_ORDER[(currentIndex - 1 + SECTION_ORDER.length) % SECTION_ORDER.length];
      onSelectSection(prev.id);
    }
  };

  return (
    <div className="animate-view-enter space-y-6 sm:space-y-8">
      {/* Navigation Bar: Back + Home + Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-3.5 text-sm font-semibold text-[#112219] dark:text-[#EDF4F0] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:text-[#006C35] dark:hover:text-[#DFBE72] whitespace-nowrap cursor-pointer"
          >
            <BackArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.back}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] px-3.5 text-sm font-semibold text-[#43574C] dark:text-[#B7C9BF] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:text-[#006C35] dark:hover:text-[#DFBE72] whitespace-nowrap cursor-pointer"
          >
            <Home className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{copy.home}</span>
          </button>
        </div>

        <nav aria-label={copy.breadcrumbLabel} className="text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-[#006C35] dark:hover:text-[#DFBE72] transition-colors cursor-pointer"
          >
            {copy.home}
          </button>
          <span className="mx-2 text-[#C5A059]" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onSelectStage(stage.id)}
            className="hover:text-[#006C35] dark:hover:text-[#DFBE72] transition-colors cursor-pointer"
          >
            {stage.shortName[language]}
          </button>
          <span className="mx-2 text-[#C5A059]" aria-hidden="true">/</span>
          <button
            type="button"
            onClick={onBack}
            className="hover:text-[#006C35] dark:hover:text-[#DFBE72] transition-colors cursor-pointer"
          >
            {grade.name[language]}
          </button>
          <span className="mx-2 text-[#C5A059]" aria-hidden="true">/</span>
          <span className="font-semibold text-[#112219] dark:text-[#EDF4F0]">
            {subject.name[language]}
          </span>
        </nav>
      </div>

      {/* Subject Title Banner */}
      <section className="rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
          {grade.name[language]}
          <span className="mx-2" aria-hidden="true">·</span>
          {copy.sectionsCountLabel(SECTION_ORDER.length)}
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#00592C] dark:text-[#EDF4F0]">
          {subject.name[language]}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#43574C] dark:text-[#B7C9BF]">
          {subject.subtitle[language]}
        </p>
      </section>

      {/* 5 Section Selector Cards / Accessible Tabs */}
      <section aria-labelledby="sections-heading" className="space-y-4">
        <h2
          id="sections-heading"
          className="text-lg sm:text-xl font-bold text-[#112219] dark:text-[#EDF4F0]"
        >
          {copy.sectionsHeading}
        </h2>

        <div
          role="tablist"
          aria-label={copy.sectionsHeading}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {SECTION_ORDER.map((section, index) => {
            const Icon = SECTION_ICON_MAP[section.id];
            const isSelected = section.id === activeSectionId;
            const count =
              section.id === 'flashcards'
                ? flashcardCount
                : getSectionItemCount(subject, section.id);
            const countLabel =
              section.id === 'flashcards'
                ? flashcardCopy.cardsCountLabel(count)
                : section.id === 'interactive-quiz'
                  ? quizCopy.questionsCountLabel(count)
                  : section.id === 'summaries'
                    ? summaryCopy.summariesCountLabel(count)
                    : copy.itemsCountLabel(count);

            return (
              <button
                key={section.id}
                id={`tab-${section.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${section.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onSelectSection(section.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`flex min-h-[108px] w-full flex-col items-stretch justify-between rounded-2xl border p-4 sm:p-5 text-start transition-all duration-150 cursor-pointer ${
                  section.id === 'flashcards' ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  isSelected
                    ? 'border-[#006C35] dark:border-[#DFBE72] bg-[#006C35] dark:bg-[#006C35] text-white shadow-sm'
                    : 'border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] text-[#112219] dark:text-[#EDF4F0] hover:border-[#006C35]/50 dark:hover:border-[#DFBE72]/60'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      isSelected ? 'text-[#DFBE72]' : 'text-[#006C35] dark:text-[#66D19A]'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`tabular-nums text-xs font-bold ${
                      isSelected ? 'text-white/80' : 'text-[#9A752A] dark:text-[#DFBE72]'
                    }`}
                  >
                    {section.orderLabel}
                  </span>
                </div>

                <div className="mt-4 w-full text-start">
                  <div className="text-sm sm:text-base font-bold leading-snug">
                    {section.name[language]}
                  </div>
                  <div
                    className={`mt-1 text-xs tabular-nums ${
                      isSelected ? 'text-white/80' : 'text-[#5F7368] dark:text-[#8FA699]'
                    }`}
                  >
                    {countLabel}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Section Panel */}
        <div
          id={`panel-${activeSectionId}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeSectionId}`}
          className="rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-5 sm:p-8"
        >
          {activeSectionId === 'flashcards' ? (
            <FlashcardsPanel
              grade={grade}
              subject={subject}
              language={language}
              onTotalCountChange={setFlashcardCount}
            />
          ) : activeSectionId === 'interactive-quiz' ? (
            <InteractiveQuizPanel grade={grade} subject={subject} language={language} />
          ) : activeSectionId === 'summaries' ? (
            <SummariesPanel grade={grade} subject={subject} language={language} />
          ) : (
            <div className="mx-auto flex max-w-md flex-col items-center py-4 sm:py-6 text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF2EF] dark:bg-[#182C22] text-[#006C35] dark:text-[#DFBE72]">
                {itemCount === 0 ? (
                  <FolderOpen className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                ) : (
                  <ActiveIcon className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
                )}
              </span>

              <p className="mt-4 text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
                {activeSection.name[language]}
                <span className="mx-2" aria-hidden="true">·</span>
                {copy.itemsCountLabel(itemCount)}
              </p>

              <h3 className="mt-2 text-lg sm:text-xl font-bold text-[#112219] dark:text-[#EDF4F0]">
                {copy.emptyTitle}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#5F7368] dark:text-[#8FA699]">
                {activeSection.description[language]}
              </p>
              <p className="mt-2 text-xs text-[#5F7368] dark:text-[#8FA699]">
                {copy.emptyDescription}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
