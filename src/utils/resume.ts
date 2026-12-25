import {
  getGradeById,
  getSubjectById,
  SECTION_ORDER,
  type GradeId,
  type SectionId,
  type StageId,
  type SubjectId,
} from '../data/curriculum';
import type { StorageLike } from './flashcards';

export const LAST_VISITED_STORAGE_KEY = 'tuwaiq-last-visited';

export interface LastVisitedSession {
  stageId: StageId;
  gradeId: GradeId;
  subjectId: SubjectId;
  sectionId: SectionId;
  visitedAt: string;
}

const VALID_SECTIONS = new Set<SectionId>(SECTION_ORDER.map((section) => section.id));

export function isValidLastVisited(value: unknown): value is LastVisitedSession {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<LastVisitedSession>;
  if (
    typeof candidate.gradeId !== 'string' ||
    typeof candidate.subjectId !== 'string' ||
    typeof candidate.sectionId !== 'string'
  ) {
    return false;
  }

  const grade = getGradeById(candidate.gradeId as GradeId);
  if (!grade) return false;
  const subject = getSubjectById(grade, candidate.subjectId as SubjectId);
  if (!subject) return false;
  if (!VALID_SECTIONS.has(candidate.sectionId as SectionId)) return false;

  return true;
}

export function loadLastVisited(storage: StorageLike | null): LastVisitedSession | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(LAST_VISITED_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!isValidLastVisited(parsed)) return null;
    const grade = getGradeById(parsed.gradeId);
    if (!grade) return null;
    return {
      stageId: grade.stageId,
      gradeId: parsed.gradeId,
      subjectId: parsed.subjectId,
      sectionId: parsed.sectionId,
      visitedAt: typeof parsed.visitedAt === 'string' ? parsed.visitedAt : '',
    };
  } catch {
    return null;
  }
}

export function saveLastVisited(
  storage: StorageLike | null,
  session: Omit<LastVisitedSession, 'visitedAt'>,
  visitedAt: string = new Date().toISOString()
): LastVisitedSession | null {
  const payload: LastVisitedSession = { ...session, visitedAt };
  if (!isValidLastVisited(payload)) return null;
  if (storage) {
    try {
      storage.setItem(LAST_VISITED_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }
  return payload;
}

export function clearLastVisited(
  storage: (StorageLike & { removeItem?: (key: string) => void }) | null
): void {
  if (!storage || typeof storage.removeItem !== 'function') return;
  try {
    storage.removeItem(LAST_VISITED_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
