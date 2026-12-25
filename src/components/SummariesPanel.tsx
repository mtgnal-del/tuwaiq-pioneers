import { useEffect, useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ChevronDown } from 'lucide-react';
import type { GradeDefinition, Language, SubjectDefinition } from '../data/curriculum';
import { SUMMARY_COPY } from '../data/translations';
import {
  filterSummariesByTerm,
  getSummaryStats,
  getSummaryStorageKey,
  loadSummaryState,
  saveSummaryState,
  toggleSummaryRead,
  type SummaryProgressState,
  type SummaryTermFilter,
} from '../utils/summaries';

interface SummariesPanelProps {
  grade: GradeDefinition;
  subject: SubjectDefinition;
  language: Language;
}

function getBrowserStorage() {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function SummariesPanel({ grade, subject, language }: SummariesPanelProps) {
  const copy = SUMMARY_COPY[language];
  const storageKey = getSummaryStorageKey(grade.id, subject.id);
  const allSummaries = subject.sections.summaries;

  const [termFilter, setTermFilter] = useState<SummaryTermFilter>('all');
  const [progress, setProgress] = useState<SummaryProgressState>(() =>
    loadSummaryState(getBrowserStorage(), storageKey)
  );
  const [expandedId, setExpandedId] = useState<string | null>(allSummaries[0]?.id ?? null);

  useEffect(() => {
    setProgress(loadSummaryState(getBrowserStorage(), storageKey));
    setTermFilter('all');
    setExpandedId(allSummaries[0]?.id ?? null);
  }, [storageKey, allSummaries]);

  const visibleSummaries = useMemo(
    () => filterSummariesByTerm(allSummaries, termFilter),
    [allSummaries, termFilter]
  );

  const stats = useMemo(
    () => getSummaryStats(allSummaries, progress),
    [allSummaries, progress]
  );

  const handleToggleRead = (summaryId: string) => {
    const nextState = toggleSummaryRead(progress, summaryId);
    setProgress(nextState);
    saveSummaryState(getBrowserStorage(), storageKey, nextState);
  };

  const handleSelectTerm = (nextTerm: SummaryTermFilter) => {
    setTermFilter(nextTerm);
    const filtered = filterSummariesByTerm(allSummaries, nextTerm);
    if (filtered.length > 0 && !filtered.some((item) => item.id === expandedId)) {
      setExpandedId(filtered[0].id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Reading Progress */}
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
              {copy.progressSummary(stats.readCount, stats.total)}
            </span>
            <span className="tabular-nums text-[#5F7368] dark:text-[#8FA699]">
              {stats.percent}%
            </span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={stats.percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={copy.progressSummary(stats.readCount, stats.total)}
            className="h-2 w-full overflow-hidden rounded-full bg-[#EDF2EF] dark:bg-[#1B3126]"
          >
            <div
              className="h-full rounded-full bg-[#006C35] dark:bg-[#DFBE72] transition-[width] duration-300"
              style={{ width: `${stats.percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Term Filter Segmented Control */}
      <div
        role="group"
        aria-label={copy.filterLabel}
        className="grid grid-cols-2 gap-1 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#EDF2EF] dark:bg-[#102018] p-1 sm:inline-flex sm:w-auto"
      >
        {(
          [
            { id: 'all', label: copy.filterAll, count: allSummaries.length },
            {
              id: 1,
              label: copy.termLabel(1),
              count: allSummaries.filter((s) => s.term === 1).length,
            },
            {
              id: 2,
              label: copy.termLabel(2),
              count: allSummaries.filter((s) => s.term === 2).length,
            },
            {
              id: 3,
              label: copy.termLabel(3),
              count: allSummaries.filter((s) => s.term === 3).length,
            },
          ] as const
        ).map((tab) => {
          const isSelected = termFilter === tab.id;
          return (
            <button
              key={String(tab.id)}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectTerm(tab.id)}
              className={`min-h-[38px] rounded-lg px-3.5 text-center text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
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

      {/* Expandable Unit Summary List */}
      {visibleSummaries.length === 0 ? (
        <div className="mx-auto flex max-w-md flex-col items-center py-8 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF2EF] dark:bg-[#182C22] text-[#006C35] dark:text-[#DFBE72]">
            <BookOpen className="h-6 w-6" aria-hidden="true" />
          </span>
          <h4 className="mt-4 text-base font-bold text-[#112219] dark:text-[#EDF4F0]">
            {copy.emptyTermTitle}
          </h4>
          <button
            type="button"
            onClick={() => handleSelectTerm('all')}
            className="mt-4 inline-flex min-h-[40px] items-center rounded-xl bg-[#006C35] px-5 text-sm font-semibold text-white hover:bg-[#00592C] cursor-pointer"
          >
            {copy.showAll}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#E6EDE9] dark:divide-[#1F3429]">
          {visibleSummaries.map((summary, idx) => {
            const isExpanded = expandedId === summary.id;
            const isRead = progress.readIds.includes(summary.id);
            return (
              <article key={summary.id} className="py-5 first:pt-1 last:pb-1">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`summary-body-${summary.id}`}
                    onClick={() => setExpandedId(isExpanded ? null : summary.id)}
                    className="group flex flex-1 items-center justify-between gap-4 text-start cursor-pointer min-w-0"
                  >
                    <div className="space-y-1 min-w-0">
                      <p className="text-xs font-semibold text-[#8C6A22] dark:text-[#DFBE72] tabular-nums">
                        <span>{String(idx + 1).padStart(2, '0')}</span>
                        {summary.term && (
                          <>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span>{copy.termLabel(summary.term)}</span>
                          </>
                        )}
                        {summary.readMinutes && (
                          <>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span>{copy.readTimeLabel(summary.readMinutes)}</span>
                          </>
                        )}
                        {isRead && (
                          <>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span className="text-[#006C35] dark:text-[#66D19A]">
                              {copy.statusRead}
                            </span>
                          </>
                        )}
                      </p>

                      <h4 className="text-base sm:text-lg font-bold text-[#112219] dark:text-[#EDF4F0] transition-colors group-hover:text-[#006C35] dark:group-hover:text-[#DFBE72]">
                        {summary.title[language]}
                      </h4>

                      {summary.description && (
                        <p className="text-xs sm:text-sm text-[#5F7368] dark:text-[#8FA699]">
                          {summary.description[language]}
                        </p>
                      )}
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5F7368] dark:text-[#8FA699] transition-transform duration-150 ${
                        isExpanded ? 'rotate-180 text-[#006C35] dark:text-[#DFBE72]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    aria-pressed={isRead}
                    onClick={() => handleToggleRead(summary.id)}
                    aria-label={`${isRead ? copy.markedRead : copy.markRead}: ${summary.title[language]}`}
                    className={`inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 self-start sm:self-center rounded-xl border px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isRead
                        ? 'border-[#006C35] bg-[#006C35] text-white'
                        : 'border-[#DCE5DF] dark:border-[#233B2F] bg-[#F6F8F7] dark:bg-[#15281F] text-[#43574C] dark:text-[#B7C9BF] hover:border-[#006C35] dark:hover:border-[#DFBE72] hover:text-[#006C35] dark:hover:text-[#DFBE72]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{isRead ? copy.markedRead : copy.markRead}</span>
                  </button>
                </div>

                {isExpanded && (
                  <div
                    id={`summary-body-${summary.id}`}
                    className="mt-4 space-y-4 ps-0 sm:ps-5"
                  >
                    {summary.keyPoints && summary.keyPoints.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-[#43574C] dark:text-[#B7C9BF]">
                          {copy.keyPointsHeading}
                        </p>
                        <ul className="space-y-2 text-sm leading-relaxed text-[#24382D] dark:text-[#D1E2D8]">
                          {summary.keyPoints.map((point, pointIdx) => (
                            <li key={pointIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A059]"
                              />
                              <span>{point[language]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {summary.formula && (
                      <div className="rounded-xl bg-[#F6F8F7] dark:bg-[#0E1C15] px-4 py-3 space-y-1">
                        <p className="text-[11px] font-bold text-[#8C6A22] dark:text-[#DFBE72]">
                          {copy.formulaHeading}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-[#00592C] dark:text-[#EDF4F0] tabular-nums">
                          {summary.formula[language]}
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
