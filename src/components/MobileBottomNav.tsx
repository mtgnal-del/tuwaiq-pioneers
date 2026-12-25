import { BookOpen, GraduationCap, Home, Layers } from 'lucide-react';
import { STAGES_DATA, type Language, type StageId } from '../data/curriculum';
import { UI_COPY } from '../data/translations';

interface MobileBottomNavProps {
  language: Language;
  activeStageId: StageId | null;
  onGoHome: () => void;
  onSelectStage: (stageId: StageId) => void;
}

const STAGE_ICONS = {
  primary: BookOpen,
  intermediate: Layers,
  secondary: GraduationCap,
} as const;

export function MobileBottomNav({
  language,
  activeStageId,
  onGoHome,
  onSelectStage,
}: MobileBottomNavProps) {
  const copy = UI_COPY[language];

  return (
    <nav
      aria-label={copy.navStages}
      className="fixed bottom-0 inset-x-0 z-30 md:hidden border-t border-[#DCE5DF] dark:border-[#233B2F] bg-white/94 dark:bg-[#0D1913]/94 backdrop-blur-md pb-safe"
    >
      <div className="grid h-14 grid-cols-4 items-center">
        <button
          type="button"
          onClick={onGoHome}
          aria-current={activeStageId === null ? 'page' : undefined}
          className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
            activeStageId === null
              ? 'text-[#006C35] dark:text-[#DFBE72]'
              : 'text-[#5F7368] dark:text-[#8FA699]'
          }`}
        >
          <Home className="h-[19px] w-[19px]" strokeWidth={activeStageId === null ? 2.4 : 1.9} aria-hidden="true" />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {copy.home}
          </span>
        </button>

        {STAGES_DATA.map((stage) => {
          const Icon = STAGE_ICONS[stage.id];
          const isActive = activeStageId === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-full flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#006C35] dark:text-[#DFBE72]'
                  : 'text-[#5F7368] dark:text-[#8FA699]'
              }`}
            >
              <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
              <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
                {stage.shortName[language]}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
