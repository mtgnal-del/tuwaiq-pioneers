import {
  CURRICULUM_DATA,
  STAGES_DATA,
  getStageIdForGrade,
  type GradeId,
  type Language,
  type SectionId,
  type StageId,
  type SubjectId,
  type Theme,
} from '../data/curriculum';

export interface RouteState {
  stageId: StageId | null;
  gradeId: GradeId | null;
  subjectId: SubjectId | null;
  sectionId: SectionId;
}

export const DEFAULT_ROUTE: RouteState = {
  stageId: null,
  gradeId: null,
  subjectId: null,
  sectionId: 'worksheets',
};

const VALID_STAGES = new Set<StageId>(STAGES_DATA.map((stage) => stage.id));
const VALID_GRADES = new Set<GradeId>(CURRICULUM_DATA.map((grade) => grade.id));
const VALID_SUBJECTS = new Set<SubjectId>(['math', 'english', 'arabic', 'science']);
const VALID_SECTIONS = new Set<SectionId>([
  'worksheets',
  'central-exams',
  'interactive-quiz',
  'summaries',
  'flashcards',
]);

export function parseRouteFromHash(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { ...DEFAULT_ROUTE };

  const segments = cleaned.split('/').filter(Boolean);

  if (segments[0] === 'stage') {
    const maybeStage = segments[1] as StageId | undefined;
    if (maybeStage && VALID_STAGES.has(maybeStage)) {
      return {
        stageId: maybeStage,
        gradeId: null,
        subjectId: null,
        sectionId: 'worksheets',
      };
    }
    return { ...DEFAULT_ROUTE };
  }

  const maybeGrade = segments[0] as GradeId | undefined;
  if (!maybeGrade || !VALID_GRADES.has(maybeGrade)) {
    return { ...DEFAULT_ROUTE };
  }

  const stageId = getStageIdForGrade(maybeGrade);

  const maybeSubject = segments[1] as SubjectId | undefined;
  if (!maybeSubject || !VALID_SUBJECTS.has(maybeSubject)) {
    return {
      stageId,
      gradeId: maybeGrade,
      subjectId: null,
      sectionId: 'worksheets',
    };
  }

  const maybeSection = segments[2] as SectionId | undefined;
  const sectionId: SectionId =
    maybeSection && VALID_SECTIONS.has(maybeSection) ? maybeSection : 'worksheets';

  return {
    stageId,
    gradeId: maybeGrade,
    subjectId: maybeSubject,
    sectionId,
  };
}

export function buildHashFromRoute(route: RouteState): string {
  if (route.gradeId) {
    if (!route.subjectId) return `#/${route.gradeId}`;
    return `#/${route.gradeId}/${route.subjectId}/${route.sectionId}`;
  }
  if (route.stageId) {
    return `#/stage/${route.stageId}`;
  }
  return '#/';
}

export function getBackRoute(route: RouteState): RouteState {
  if (route.subjectId && route.gradeId) {
    return {
      stageId: route.stageId ?? getStageIdForGrade(route.gradeId),
      gradeId: route.gradeId,
      subjectId: null,
      sectionId: 'worksheets',
    };
  }
  if (route.gradeId) {
    return {
      stageId: route.stageId ?? getStageIdForGrade(route.gradeId),
      gradeId: null,
      subjectId: null,
      sectionId: 'worksheets',
    };
  }
  return { ...DEFAULT_ROUTE };
}

export function getNextTheme(current: Theme): Theme {
  return current === 'light' ? 'dark' : 'light';
}

export function getNextLanguage(current: Language): Language {
  return current === 'ar' ? 'en' : 'ar';
}
