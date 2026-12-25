import { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, GraduationCap, Layers, Play, X } from 'lucide-react';
import {
  CURRICULUM_DATA,
  STAGES_DATA,
  getGradeById,
  getGradesByStage,
  getSectionMeta,
  getSubjectById,
  type GradeId,
  type Language,
  type StageId,
} from '../data/curriculum';
import { RESUME_COPY, UI_COPY } from '../data/translations';
import type { LastVisitedSession } from '../utils/resume';
import { Vision2030Logo } from './Vision2030Logo';

interface GradeHomeViewProps {
  language: Language;
  activeStageId: StageId | null;
  lastVisited: LastVisitedSession | null;
  onGoHome: () => void;
  onSelectStage: (stageId: StageId) => void;
  onSelectGrade: (gradeId: GradeId) => void;
  onResume: (session: LastVisitedSession) => void;
  onDismissResume: () => void;
}

const STAGE_ICON_MAP = {
  primary: BookOpen,
  intermediate: Layers,
  secondary: GraduationCap,
} as const;

const HERO_IMAGE_PATH = '/src/assets/images/tuwaiq_hero_horizon_1798218446570.jpg';

export function GradeHomeView({
  language,
  activeStageId,
  lastVisited,
  onGoHome,
  onSelectStage,
  onSelectGrade,
  onResume,
  onDismissResume,
}: GradeHomeViewProps) {
  const copy = UI_COPY[language];
  const resumeCopy = RESUME_COPY[language];
  const isRtl = language === 'ar';
  const ForwardChevron = isRtl ? ChevronLeft : ChevronRight;
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const visibleStages = activeStageId
    ? STAGES_DATA.filter((stage) => stage.id === activeStageId)
    : STAGES_DATA;

  const resumeGrade = lastVisited ? getGradeById(lastVisited.gradeId) : undefined;
  const resumeSubject = getSubjectById(resumeGrade, lastVisited?.subjectId ?? null);
  const resumeSection = lastVisited ? getSectionMeta(lastVisited.sectionId) : undefined;

  return (
    <div className="animate-view-enter space-y-8 sm:space-y-10">
      {/* Hero Banner anchored by Tuwaiq Escarpment horizon */}
      <section className="relative overflow-hidden rounded-3xl border border-[#DCE5DF] dark:border-[#233B2F] bg-gradient-to-br from-white via-[#EEF4F0] to-[#DCE9E1] dark:from-[#0C1812] dark:via-[#10241A] dark:to-[#0A1510] shadow-sm">
        {!heroImgFailed && (
          <img
            src={HERO_IMAGE_PATH}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-all duration-300 dark:opacity-55 dark:brightness-[0.72] dark:contrast-[1.08] ${
              isRtl ? '' : 'scale-x-[-1]'
            }`}
          />
        )}

        {/* Dual-theme measured contrast scrim */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-white/97 via-white/88 to-white/20 dark:from-[#0B1510]/96 dark:via-[#0B1510]/84 dark:to-[#0B1510]/40'
              : 'bg-gradient-to-r from-white/97 via-white/88 to-white/20 dark:from-[#0B1510]/96 dark:via-[#0B1510]/84 dark:to-[#0B1510]/40'
          }`}
        />

        {/* Extra vertical softening on narrow mobile viewports so copy never hits bright sky */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 via-white/35 to-white/55 dark:from-[#0B1510]/55 dark:via-[#0B1510]/45 dark:to-[#0B1510]/65 md:hidden"
        />

        {/* Subtle gold hairline top accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] bg-gradient-to-r from-[#006C35]/70 via-[#C5A059] to-[#006C35]/70"
        />

        <div className="relative z-10 px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
          <div className="max-w-lg sm:max-w-xl">
            <p className="text-xs sm:text-sm font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
              {copy.heroKicker}
            </p>
            <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#00592C] dark:text-[#F4FAF6] leading-tight">
              {copy.heroTitle}
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#24382D] dark:text-[#D1E2D8]">
              {copy.heroDescription}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 pt-4 border-t border-[#006C35]/15 dark:border-[#DFBE72]/20">
              <p className="text-xs sm:text-sm font-semibold text-[#43574C] dark:text-[#DFBE72]/90">
                {copy.brandEnglish}
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-10 w-px bg-[#006C35]/20 dark:bg-[#DFBE72]/25"
              />
              <Vision2030Logo className="h-[62px] sm:h-[68px] w-auto shrink-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick-Resume Bar for Last Visited Session */}
      {lastVisited && resumeGrade && resumeSubject && resumeSection && (
        <section
          aria-label={resumeCopy.kicker}
          data-testid="quick-resume-bar"
          className="flex flex-col gap-4 rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
              {resumeCopy.kicker}
            </p>
            <p className="text-sm sm:text-base font-bold text-[#112219] dark:text-[#EDF4F0] truncate">
              {resumeGrade.name[language]}
              <span className="mx-2 text-[#C5A059]" aria-hidden="true">·</span>
              {resumeSubject.name[language]}
              <span className="mx-2 text-[#C5A059]" aria-hidden="true">·</span>
              <span className="font-semibold text-[#43574C] dark:text-[#B7C9BF]">
                {resumeSection.name[language]}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onResume(lastVisited)}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#006C35] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#00592C] whitespace-nowrap cursor-pointer"
            >
              <Play className={`h-3.5 w-3.5 shrink-0 ${isRtl ? 'scale-x-[-1]' : ''}`} aria-hidden="true" />
              <span>{resumeCopy.resumeAction}</span>
            </button>
            <button
              type="button"
              onClick={onDismissResume}
              aria-label={resumeCopy.dismissAria}
              className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] text-[#5F7368] dark:text-[#8FA699] transition-colors hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:text-[#112219] dark:hover:text-[#EDF4F0] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      )}

      {/* Stage Filter & Grade Selection */}
      <section aria-labelledby="grades-heading" className="space-y-8">
        <div className="flex flex-col gap-4 border-b border-[#DCE5DF] dark:border-[#233B2F] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <h2
              id="grades-heading"
              className="text-xl sm:text-2xl font-bold text-[#112219] dark:text-[#EDF4F0]"
            >
              {copy.selectGradeHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
              {copy.selectGradeHint}
            </p>
          </div>

          {/* Interactive Stage Filter Tabs */}
          <div
            role="group"
            aria-label={copy.stageFilterLabel}
            className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#EDF2EF] dark:bg-[#102018] p-1 sm:inline-flex sm:w-auto sm:items-center"
          >
            <button
              type="button"
              onClick={onGoHome}
              aria-pressed={activeStageId === null}
              className={`min-h-[38px] rounded-lg px-3 sm:px-3.5 text-center text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeStageId === null
                  ? 'bg-white dark:bg-[#183024] text-[#006C35] dark:text-[#DFBE72] shadow-sm'
                  : 'text-[#43574C] dark:text-[#9BB2A5] hover:text-[#112219] dark:hover:text-[#EDF4F0]'
              }`}
            >
              {copy.allStages}
              <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
              <span className="tabular-nums">{CURRICULUM_DATA.length}</span>
            </button>

            {STAGES_DATA.map((stage) => {
              const isSelected = activeStageId === stage.id;
              const stageCount = getGradesByStage(stage.id).length;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onSelectStage(stage.id)}
                  aria-pressed={isSelected}
                  className={`min-h-[38px] rounded-lg px-3 sm:px-3.5 text-center text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white dark:bg-[#183024] text-[#006C35] dark:text-[#DFBE72] shadow-sm'
                      : 'text-[#43574C] dark:text-[#9BB2A5] hover:text-[#112219] dark:hover:text-[#EDF4F0]'
                  }`}
                >
                  {stage.shortName[language]}
                  <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
                  <span className="tabular-nums">{stageCount}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Stage Sections */}
        <div className="space-y-10">
          {visibleStages.map((stage) => {
            const StageIcon = STAGE_ICON_MAP[stage.id];
            const stageGrades = getGradesByStage(stage.id);

            return (
              <div key={stage.id} className="space-y-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72]">
                      <span className="tabular-nums">{stage.orderLabel}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      {stage.gradeRangeLabel[language]}
                      <span className="mx-2" aria-hidden="true">·</span>
                      {copy.gradesCountLabel(stageGrades.length)}
                    </p>
                    <h3 className="mt-1 text-lg sm:text-xl font-bold text-[#112219] dark:text-[#EDF4F0]">
                      {stage.name[language]}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
                    {stage.description[language]}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {stageGrades.map((grade) => (
                    <button
                      key={grade.id}
                      type="button"
                      onClick={() => onSelectGrade(grade.id)}
                      className="group flex h-full w-full flex-col items-stretch justify-between rounded-2xl border border-[#DCE5DF] dark:border-[#233B2F] bg-white dark:bg-[#122119] p-6 text-start transition-all duration-150 hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                    >
                      <div className="w-full text-start">
                        <div className="flex w-full items-center justify-between gap-4">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#006C35]/10 dark:bg-[#006C35]/35 text-[#006C35] dark:text-[#DFBE72] transition-colors duration-150 group-hover:bg-[#006C35] group-hover:text-white">
                            <StageIcon className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                          </span>
                          <span className="tabular-nums text-sm font-bold text-[#9A752A] dark:text-[#DFBE72]">
                            {grade.orderLabel}
                          </span>
                        </div>

                        <h4 className="mt-5 text-lg font-bold text-[#112219] dark:text-[#EDF4F0] transition-colors group-hover:text-[#006C35] dark:group-hover:text-[#DFBE72]">
                          {grade.name[language]}
                        </h4>

                        <p className="mt-1.5 text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
                          {grade.stageLabel[language]}
                          <span className="mx-2 text-[#C5A059]" aria-hidden="true">·</span>
                          {copy.subjectsCountLabel(grade.subjects.length)}
                        </p>
                      </div>

                      <div className="mt-5 flex w-full items-center justify-between border-t border-[#EDF2EF] dark:border-[#1B3126] pt-3.5 text-sm font-semibold text-[#006C35] dark:text-[#66D19A]">
                        <span>{copy.open}</span>
                        <ForwardChevron
                          className={`h-4 w-4 transition-transform duration-150 ${
                            isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
