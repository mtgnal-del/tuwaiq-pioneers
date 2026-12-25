import { useEffect, useState } from 'react';
import { GradeDetailView } from './components/GradeDetailView';
import { GradeHomeView } from './components/GradeHomeView';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { OfflineBanner } from './components/OfflineBanner';
import { SubjectDetailView } from './components/SubjectDetailView';
import { Vision2030Logo } from './components/Vision2030Logo';
import {
  getGradeById,
  getStageById,
  getStageIdForGrade,
  getSubjectById,
  type GradeId,
  type Language,
  type SectionId,
  type StageId,
  type SubjectId,
  type Theme,
} from './data/curriculum';
import { UI_COPY, getDirection } from './data/translations';
import {
  buildHashFromRoute,
  DEFAULT_ROUTE,
  getBackRoute,
  getNextLanguage,
  getNextTheme,
  parseRouteFromHash,
  type RouteState,
} from './utils/navigation';
import {
  clearLastVisited,
  loadLastVisited,
  saveLastVisited,
  type LastVisitedSession,
} from './utils/resume';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('tuwaiq-lang');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return 'ar';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem('tuwaiq-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'light';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash(window.location.hash) : DEFAULT_ROUTE
  );
  const [lastVisited, setLastVisited] = useState<LastVisitedSession | null>(() => {
    try {
      return typeof window !== 'undefined' ? loadLastVisited(window.localStorage) : null;
    } catch {
      return null;
    }
  });

  // Sync HTML lang/dir attributes & persist language
  useEffect(() => {
    const dir = getDirection(language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('tuwaiq-lang', language);
    } catch {
      // Ignore storage errors
    }
  }, [language]);

  // Sync dark mode class on <html>, theme-color meta, & persist theme
  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0B1510' : '#006C35');
    }
    try {
      localStorage.setItem('tuwaiq-theme', theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Keep hash navigation & browser back/forward button in sync
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextRoute: RouteState) => {
    setRoute(nextRoute);
    const nextHash = buildHashFromRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => navigate({ ...DEFAULT_ROUTE });

  const handleSelectStage = (stageId: StageId) => {
    navigate({ stageId, gradeId: null, subjectId: null, sectionId: 'worksheets' });
  };

  const handleSelectGrade = (gradeId: GradeId) => {
    const stageId = getStageIdForGrade(gradeId);
    navigate({ stageId, gradeId, subjectId: null, sectionId: 'worksheets' });
  };

  const recordLastVisited = (nextRoute: RouteState) => {
    if (!nextRoute.gradeId || !nextRoute.subjectId) return;
    const stageId = nextRoute.stageId ?? getStageIdForGrade(nextRoute.gradeId);
    if (!stageId) return;
    try {
      const saved = saveLastVisited(window.localStorage, {
        stageId,
        gradeId: nextRoute.gradeId,
        subjectId: nextRoute.subjectId,
        sectionId: nextRoute.sectionId,
      });
      if (saved) setLastVisited(saved);
    } catch {
      // Ignore storage access restrictions
    }
  };

  const handleSelectSubject = (subjectId: SubjectId) => {
    if (!route.gradeId) return;
    const stageId = route.stageId ?? getStageIdForGrade(route.gradeId);
    const nextRoute: RouteState = {
      stageId,
      gradeId: route.gradeId,
      subjectId,
      sectionId: 'interactive-quiz',
    };
    recordLastVisited(nextRoute);
    navigate(nextRoute);
  };

  const handleSelectSection = (sectionId: SectionId) => {
    if (!route.gradeId || !route.subjectId) return;
    const nextRoute: RouteState = {
      stageId: route.stageId ?? getStageIdForGrade(route.gradeId),
      gradeId: route.gradeId,
      subjectId: route.subjectId,
      sectionId,
    };
    recordLastVisited(nextRoute);
    setRoute(nextRoute);
    const nextHash = buildHashFromRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  };

  const handleResume = (session: LastVisitedSession) => {
    navigate({
      stageId: session.stageId,
      gradeId: session.gradeId,
      subjectId: session.subjectId,
      sectionId: session.sectionId,
    });
  };

  const handleDismissResume = () => {
    setLastVisited(null);
    try {
      clearLastVisited(window.localStorage);
    } catch {
      // Ignore storage access restrictions
    }
  };

  const handleBack = () => navigate(getBackRoute(route));
  const handleToggleLanguage = () => setLanguage((prev) => getNextLanguage(prev));
  const handleToggleTheme = () => setTheme((prev) => getNextTheme(prev));

  const activeGrade = getGradeById(route.gradeId);
  const activeStageId = activeGrade ? activeGrade.stageId : route.stageId;
  const activeStage = getStageById(activeStageId);
  const activeSubject = getSubjectById(activeGrade, route.subjectId);
  const copy = UI_COPY[language];

  return (
    <div className="flex min-h-dvh flex-col bg-[#F6F8F7] dark:bg-[#0B1510] text-[#112219] dark:text-[#EDF4F0] transition-colors duration-200">
      <Header
        language={language}
        theme={theme}
        activeStageId={activeStageId}
        onGoHome={handleGoHome}
        onSelectStage={handleSelectStage}
        onToggleLanguage={handleToggleLanguage}
        onToggleTheme={handleToggleTheme}
      />

      <OfflineBanner language={language} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-24 sm:px-6 sm:pt-8 md:pb-12">
        {activeStage && activeGrade && activeSubject ? (
          <SubjectDetailView
            stage={activeStage}
            grade={activeGrade}
            subject={activeSubject}
            activeSectionId={route.sectionId}
            language={language}
            onGoHome={handleGoHome}
            onSelectStage={handleSelectStage}
            onBack={handleBack}
            onSelectSection={handleSelectSection}
          />
        ) : activeStage && activeGrade ? (
          <GradeDetailView
            stage={activeStage}
            grade={activeGrade}
            language={language}
            onGoHome={handleGoHome}
            onSelectStage={handleSelectStage}
            onBack={handleBack}
            onSelectSubject={handleSelectSubject}
          />
        ) : (
          <GradeHomeView
            language={language}
            activeStageId={activeStageId}
            lastVisited={lastVisited}
            onGoHome={handleGoHome}
            onSelectStage={handleSelectStage}
            onSelectGrade={handleSelectGrade}
            onResume={handleResume}
            onDismissResume={handleDismissResume}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-[#DCE5DF] dark:border-[#233B2F] bg-white/70 dark:bg-[#0D1913]/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 text-xs text-[#5F7368] dark:text-[#8FA699]">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-[#112219] dark:text-[#EDF4F0]">
              {copy.footerNote}
            </span>
            <span aria-hidden="true" className="h-6 w-px bg-[#DCE5DF] dark:bg-[#233B2F]" />
            <Vision2030Logo className="h-10 w-auto shrink-0" />
          </div>
          <span>{copy.footerSub}</span>
        </div>
      </footer>

      <MobileBottomNav
        language={language}
        activeStageId={activeStageId}
        onGoHome={handleGoHome}
        onSelectStage={handleSelectStage}
      />
    </div>
  );
}
