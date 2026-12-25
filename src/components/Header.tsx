import { Globe, Moon, Sun } from 'lucide-react';
import { STAGES_DATA, type Language, type StageId, type Theme } from '../data/curriculum';
import { UI_COPY } from '../data/translations';
import { PWAInstallButton } from './PWAInstallButton';
import { TuwaiqLogo } from './TuwaiqLogo';

interface HeaderProps {
  language: Language;
  theme: Theme;
  activeStageId: StageId | null;
  onGoHome: () => void;
  onSelectStage: (stageId: StageId) => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

export function Header({
  language,
  theme,
  activeStageId,
  onGoHome,
  onSelectStage,
  onToggleLanguage,
  onToggleTheme,
}: HeaderProps) {
  const copy = UI_COPY[language];
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE5DF] dark:border-[#233B2F] bg-white/92 dark:bg-[#0D1913]/92 backdrop-blur-md transition-colors duration-200">
      <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          aria-label={`${copy.brandName} — ${copy.home}`}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-xl py-1 focus-visible:outline-offset-4 cursor-pointer"
        >
          <TuwaiqLogo className="h-9 w-9 shrink-0" />
          <span className="text-lg font-extrabold tracking-tight text-[#006C35] dark:text-[#EDF4F0]">
            {copy.brandName}
          </span>
        </button>

        {/* Zone 2: Desktop Single-Line Stage Navigation */}
        <nav
          aria-label={copy.navStages}
          className="hidden md:flex items-center gap-6 text-sm font-semibold"
        >
          <button
            type="button"
            onClick={onGoHome}
            aria-current={activeStageId === null ? 'page' : undefined}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeStageId === null
                ? 'text-[#006C35] dark:text-[#DFBE72]'
                : 'text-[#43574C] dark:text-[#B7C9BF] hover:text-[#006C35] dark:hover:text-[#EDF4F0]'
            }`}
          >
            {copy.home}
            {activeStageId === null && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#006C35] dark:bg-[#DFBE72]"
              />
            )}
          </button>

          {STAGES_DATA.map((stage) => {
            const isActive = activeStageId === stage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(stage.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#006C35] dark:text-[#DFBE72]'
                    : 'text-[#43574C] dark:text-[#B7C9BF] hover:text-[#006C35] dark:hover:text-[#EDF4F0]'
                }`}
              >
                {stage.shortName[language]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-0.5 bg-[#006C35] dark:bg-[#DFBE72]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme, Language & Install Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <PWAInstallButton language={language} />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? copy.toggleToLight : copy.toggleToDark}
            aria-pressed={isDark}
            title={isDark ? copy.toggleToLight : copy.toggleToDark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#F6F8F7] dark:bg-[#122119] text-[#112219] dark:text-[#DFBE72] transition-colors duration-150 hover:border-[#006C35]/40 hover:bg-[#EDF2EF] dark:hover:border-[#DFBE72]/50 dark:hover:bg-[#182C22] cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={language === 'ar' ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#DCE5DF] dark:border-[#233B2F] bg-[#F6F8F7] dark:bg-[#122119] px-3 text-xs sm:text-sm font-semibold text-[#112219] dark:text-[#EDF4F0] transition-colors duration-150 hover:border-[#006C35]/40 hover:bg-[#EDF2EF] dark:hover:border-[#DFBE72]/50 dark:hover:bg-[#182C22] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="h-4 w-4 text-[#006C35] dark:text-[#66D19A] shrink-0" aria-hidden="true" />
            <span>{language === 'ar' ? copy.switchToEnglish : copy.switchToArabic}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
