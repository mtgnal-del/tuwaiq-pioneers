import {
  ArrowLeft,
  ArrowRight,
  BookText,
  Calculator,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Home,
  Languages,
} from 'lucide-react';
import {
  SECTION_ORDER,
  getTotalSubjectItemCount,
  type GradeDefinition,
  type Language,
  type StageDefinition,
  type StageId,
  type SubjectId,
} from '../data/curriculum';
import { UI_COPY } from '../data/translations';

interface GradeDetailViewProps {
  stage: StageDefinition;
  grade: GradeDefinition;
  language: Language;
  onGoHome: () => void;
  onSelectStage: (stageId: StageId) => void;
  onBack: () => void;
  onSelectSubject: (subjectId: SubjectId) => void;
}

const SUBJECT_ICON_MAP = {
  math: Calculator,
  english: Languages,
  arabic: BookText,
  science: FlaskConical,
} as const;

export function GradeDetailView({
  stage,
  grade,
  language,
  onGoHome,
  onSelectStage,
  onBack,
  onSelectSubject,
}: GradeDetailViewProps) {
  const copy = UI_COPY[language];
  const isRtl = language === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;
  const ForwardChevron = isRtl ? ChevronLeft : ChevronRight;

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
            {stage.name[language]}
          </button>
          <span className="mx-2 text-[#C5A059]" aria-hidden="true">/</span>
          <span className="font-semibold text-[#112219] dark:text-[#EDF4F0]">
            {grade.name[language]}
          </span>
        </nav>
      </div>

      {/* Grade Header */}
      <section className="rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
          {grade.stageLabel[language]}
          <span className="mx-2" aria-hidden="true">·</span>
          {copy.subjectsCountLabel(grade.subjects.length)}
        </p>
        <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#00592C] dark:text-[#EDF4F0]">
          {grade.name[language]}
        </h1>
        <p className="mt-2 text-sm sm:text-base text-[#43574C] dark:text-[#B7C9BF]">
          {copy.subjectsHint}
        </p>
      </section>

      {/* Subjects Grid */}
      <section aria-labelledby="subjects-heading" className="space-y-4">
        <h2
          id="subjects-heading"
          className="text-lg sm:text-xl font-bold text-[#112219] dark:text-[#EDF4F0]"
        >
          {copy.subjectsHeading}
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {grade.subjects.map((subject, index) => {
            const Icon = SUBJECT_ICON_MAP[subject.id];
            const totalItems = getTotalSubjectItemCount(subject);
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="group flex h-full w-full flex-col items-stretch justify-between rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-6 text-start transition-all duration-150 hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <div className="flex w-full items-start justify-between gap-4">
                  <div className="flex items-start gap-4 text-start">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#006C35]/10 dark:bg-[#006C35]/35 text-[#006C35] dark:text-[#DFBE72] transition-colors duration-150 group-hover:bg-[#006C35] group-hover:text-white">
                      <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                    </span>

                    <div>
                      <h3 className="text-lg font-bold text-[#112219] dark:text-[#EDF4F0] transition-colors group-hover:text-[#006C35] dark:group-hover:text-[#DFBE72]">
                        {subject.name[language]}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
                        {subject.subtitle[language]}
                      </p>
                    </div>
                  </div>

                  <span className="tabular-nums text-xs font-bold text-[#9A752A] dark:text-[#DFBE72] shrink-0">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-6 flex w-full items-center justify-between border-t border-[#EDF2EF] dark:border-[#1B3126] pt-3.5 text-xs sm:text-sm">
                  <span className="text-[#5F7368] dark:text-[#8FA699]">
                    {copy.sectionsCountLabel(SECTION_ORDER.length)}
                    <span className="mx-2 text-[#C5A059]" aria-hidden="true">·</span>
                    {copy.itemsCountLabel(totalItems)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#006C35] dark:text-[#66D19A]">
                    <span>{copy.open}</span>
                    <ForwardChevron
                      className={`h-4 w-4 transition-transform duration-150 ${
                        isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
