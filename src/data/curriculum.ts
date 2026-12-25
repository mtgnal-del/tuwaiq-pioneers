import { getStarterFlashcards, type FlashcardItem } from './flashcardDecks';
import { getStarterQuizQuestions } from './quizQuestions';
import { getStarterSummaries } from './summaryGuides';

export type Language = 'ar' | 'en';
export type Theme = 'light' | 'dark';

export type StageId = 'primary' | 'intermediate' | 'secondary';
export type GradeId =
  | 'primary-1'
  | 'primary-2'
  | 'primary-3'
  | 'primary-4'
  | 'primary-5'
  | 'primary-6'
  | 'grade-1'
  | 'grade-2'
  | 'grade-3'
  | 'secondary-1'
  | 'secondary-2'
  | 'secondary-3';
export type SubjectId = 'math' | 'english' | 'arabic' | 'science';
export type SectionId =
  | 'worksheets'
  | 'central-exams'
  | 'interactive-quiz'
  | 'summaries'
  | 'flashcards';

export interface LocalizedText {
  ar: string;
  en: string;
}

/**
 * Schema for future content items.
 * Keep sections empty now; populate each array later when study materials are ready.
 */
export interface WorksheetItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  fileUrl?: string;
  term?: 1 | 2 | 3;
}

export interface CentralExamItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  year?: string;
  fileUrl?: string;
}

export interface QuizQuestionItem {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctOptionIndex: number;
  explanation?: LocalizedText;
}

export interface SummaryItem {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  fileUrl?: string;
  term?: 1 | 2 | 3;
  readMinutes?: number;
  keyPoints?: LocalizedText[];
  formula?: LocalizedText;
}

export interface SubjectSectionsData {
  worksheets: WorksheetItem[];
  'central-exams': CentralExamItem[];
  'interactive-quiz': QuizQuestionItem[];
  summaries: SummaryItem[];
  flashcards: FlashcardItem[];
}

export interface SubjectDefinition {
  id: SubjectId;
  name: LocalizedText;
  subtitle: LocalizedText;
  sections: SubjectSectionsData;
}

export interface StageDefinition {
  id: StageId;
  orderLabel: string;
  name: LocalizedText;
  shortName: LocalizedText;
  description: LocalizedText;
  gradeRangeLabel: LocalizedText;
}

export interface GradeDefinition {
  id: GradeId;
  stageId: StageId;
  orderLabel: string;
  name: LocalizedText;
  shortName: LocalizedText;
  stageLabel: LocalizedText;
  subjects: SubjectDefinition[];
}

export interface SectionMeta {
  id: SectionId;
  orderLabel: string;
  name: LocalizedText;
  description: LocalizedText;
}

export const STAGES_DATA: readonly StageDefinition[] = [
  {
    id: 'primary',
    orderLabel: '01',
    name: { ar: 'المرحلة الابتدائية', en: 'Elementary Stage' },
    shortName: { ar: 'الابتدائية', en: 'Elementary' },
    description: {
      ar: 'من الصف الأول الابتدائي حتى الصف السادس الابتدائي',
      en: 'From First Elementary through Sixth Elementary',
    },
    gradeRangeLabel: { ar: 'الصفوف 1 – 6', en: 'Grades 1 – 6' },
  },
  {
    id: 'intermediate',
    orderLabel: '02',
    name: { ar: 'المرحلة المتوسطة', en: 'Intermediate Stage' },
    shortName: { ar: 'المتوسطة', en: 'Intermediate' },
    description: {
      ar: 'من الصف الأول المتوسط حتى الصف الثالث المتوسط',
      en: 'From First Intermediate through Third Intermediate',
    },
    gradeRangeLabel: { ar: 'الصفوف 7 – 9', en: 'Grades 7 – 9' },
  },
  {
    id: 'secondary',
    orderLabel: '03',
    name: { ar: 'المرحلة الثانوية', en: 'Secondary Stage' },
    shortName: { ar: 'الثانوية', en: 'Secondary' },
    description: {
      ar: 'من الصف الأول الثانوي حتى الصف الثالث الثانوي',
      en: 'From First Secondary through Third Secondary',
    },
    gradeRangeLabel: { ar: 'الصفوف 10 – 12', en: 'Grades 10 – 12' },
  },
] as const;

export const SECTION_ORDER: readonly SectionMeta[] = [
  {
    id: 'worksheets',
    orderLabel: '01',
    name: { ar: 'أوراق العمل', en: 'Worksheets' },
    description: {
      ar: 'تمارين تطبيقية وأوراق عمل قابلة للطباعة والمراجعة.',
      en: 'Practice exercises and printable worksheets for revision.',
    },
  },
  {
    id: 'central-exams',
    orderLabel: '02',
    name: { ar: 'اختبارات مركزية', en: 'Central Exams' },
    description: {
      ar: 'نماذج الاختبارات المركزية السابقة ونماذج الإجابة.',
      en: 'Previous central exam models and answer keys.',
    },
  },
  {
    id: 'interactive-quiz',
    orderLabel: '03',
    name: { ar: 'اختبار تفاعلي', en: 'Interactive Quiz' },
    description: {
      ar: 'اختبارات سريعة بتصحيح فوري لقياس مستوى الفهم.',
      en: 'Quick self-graded quizzes to check comprehension.',
    },
  },
  {
    id: 'summaries',
    orderLabel: '04',
    name: { ar: 'ملخصات', en: 'Summaries' },
    description: {
      ar: 'ملخصات مركزة للمفاهيم والقواعد الأساسية لكل وحدة.',
      en: 'Concise summaries of core concepts and rules for each unit.',
    },
  },
  {
    id: 'flashcards',
    orderLabel: '05',
    name: { ar: 'بطاقات المراجعة', en: 'Flashcards' },
    description: {
      ar: 'بطاقات تفاعلية سريعة للمراجعة وحفظ المصطلحات والمفاهيم الأساسية.',
      en: 'Interactive flashcards for quick study and vocabulary review.',
    },
  },
] as const;

function createDefaultSections(stageId: StageId, subjectId: SubjectId): SubjectSectionsData {
  return {
    worksheets: [],
    'central-exams': [],
    'interactive-quiz': getStarterQuizQuestions(stageId, subjectId),
    summaries: getStarterSummaries(stageId, subjectId),
    flashcards: getStarterFlashcards(stageId, subjectId),
  };
}

function createDefaultSubjects(stageId: StageId): SubjectDefinition[] {
  return [
    {
      id: 'math',
      name: { ar: 'الرياضيات', en: 'Mathematics' },
      subtitle: {
        ar: 'الجبر، الهندسة، وحل المسائل',
        en: 'Algebra, geometry, and problem solving',
      },
      sections: createDefaultSections(stageId, 'math'),
    },
    {
      id: 'english',
      name: { ar: 'الإنجليزي', en: 'English' },
      subtitle: {
        ar: 'القواعد، المفردات، والقراءة',
        en: 'Grammar, vocabulary, and reading',
      },
      sections: createDefaultSections(stageId, 'english'),
    },
    {
      id: 'arabic',
      name: { ar: 'لغتي', en: 'Arabic Language' },
      subtitle: {
        ar: 'الفهم القرائي، النحو، والإملاء',
        en: 'Reading comprehension, grammar, and spelling',
      },
      sections: createDefaultSections(stageId, 'arabic'),
    },
    {
      id: 'science',
      name: { ar: 'العلوم', en: 'Science' },
      subtitle: {
        ar: 'الأحياء، الفيزياء، والكيمياء',
        en: 'Biology, physics, and chemistry',
      },
      sections: createDefaultSections(stageId, 'science'),
    },
  ];
}

/**
 * Clean, empty curriculum registry ready to be populated later.
 * Covers all 12 general education grades across Elementary, Intermediate, and Secondary stages.
 * All section arrays are intentionally empty ([]).
 */
export const CURRICULUM_DATA: readonly GradeDefinition[] = [
  // Elementary Stage (Grades 1 - 6)
  {
    id: 'primary-1',
    stageId: 'primary',
    orderLabel: '01',
    name: { ar: 'الأول الابتدائي', en: 'First Elementary' },
    shortName: { ar: 'أول ابتدائي', en: 'Grade 1' },
    stageLabel: { ar: 'الصف الأول · الابتدائي', en: 'Grade 1 · Elementary' },
    subjects: createDefaultSubjects('primary'),
  },
  {
    id: 'primary-2',
    stageId: 'primary',
    orderLabel: '02',
    name: { ar: 'الثاني الابتدائي', en: 'Second Elementary' },
    shortName: { ar: 'ثاني ابتدائي', en: 'Grade 2' },
    stageLabel: { ar: 'الصف الثاني · الابتدائي', en: 'Grade 2 · Elementary' },
    subjects: createDefaultSubjects('primary'),
  },
  {
    id: 'primary-3',
    stageId: 'primary',
    orderLabel: '03',
    name: { ar: 'الثالث الابتدائي', en: 'Third Elementary' },
    shortName: { ar: 'ثالث ابتدائي', en: 'Grade 3' },
    stageLabel: { ar: 'الصف الثالث · الابتدائي', en: 'Grade 3 · Elementary' },
    subjects: createDefaultSubjects('primary'),
  },
  {
    id: 'primary-4',
    stageId: 'primary',
    orderLabel: '04',
    name: { ar: 'الرابع الابتدائي', en: 'Fourth Elementary' },
    shortName: { ar: 'رابع ابتدائي', en: 'Grade 4' },
    stageLabel: { ar: 'الصف الرابع · الابتدائي', en: 'Grade 4 · Elementary' },
    subjects: createDefaultSubjects('primary'),
  },
  {
    id: 'primary-5',
    stageId: 'primary',
    orderLabel: '05',
    name: { ar: 'الخامس الابتدائي', en: 'Fifth Elementary' },
    shortName: { ar: 'خامس ابتدائي', en: 'Grade 5' },
    stageLabel: { ar: 'الصف الخامس · الابتدائي', en: 'Grade 5 · Elementary' },
    subjects: createDefaultSubjects('primary'),
  },
  {
    id: 'primary-6',
    stageId: 'primary',
    orderLabel: '06',
    name: { ar: 'السادس الابتدائي', en: 'Sixth Elementary' },
    shortName: { ar: 'سادس ابتدائي', en: 'Grade 6' },
    stageLabel: { ar: 'الصف السادس · الابتدائي', en: 'Grade 6 · Elementary' },
    subjects: createDefaultSubjects('primary'),
  },

  // Intermediate Stage (Grades 7 - 9) — IDs preserved for existing deep links
  {
    id: 'grade-1',
    stageId: 'intermediate',
    orderLabel: '01',
    name: { ar: 'الأول المتوسط', en: 'First Intermediate' },
    shortName: { ar: 'أول متوسط', en: 'Grade 7' },
    stageLabel: { ar: 'الصف السابع · المتوسط', en: 'Grade 7 · Intermediate' },
    subjects: createDefaultSubjects('intermediate'),
  },
  {
    id: 'grade-2',
    stageId: 'intermediate',
    orderLabel: '02',
    name: { ar: 'الثاني المتوسط', en: 'Second Intermediate' },
    shortName: { ar: 'ثاني متوسط', en: 'Grade 8' },
    stageLabel: { ar: 'الصف الثامن · المتوسط', en: 'Grade 8 · Intermediate' },
    subjects: createDefaultSubjects('intermediate'),
  },
  {
    id: 'grade-3',
    stageId: 'intermediate',
    orderLabel: '03',
    name: { ar: 'الثالث المتوسط', en: 'Third Intermediate' },
    shortName: { ar: 'ثالث متوسط', en: 'Grade 9' },
    stageLabel: { ar: 'الصف التاسع · المتوسط', en: 'Grade 9 · Intermediate' },
    subjects: createDefaultSubjects('intermediate'),
  },

  // Secondary Stage (Grades 10 - 12)
  {
    id: 'secondary-1',
    stageId: 'secondary',
    orderLabel: '01',
    name: { ar: 'الأول الثانوي', en: 'First Secondary' },
    shortName: { ar: 'أول ثانوي', en: 'Grade 10' },
    stageLabel: { ar: 'الصف العاشر · الثانوي', en: 'Grade 10 · Secondary' },
    subjects: createDefaultSubjects('secondary'),
  },
  {
    id: 'secondary-2',
    stageId: 'secondary',
    orderLabel: '02',
    name: { ar: 'الثاني الثانوي', en: 'Second Secondary' },
    shortName: { ar: 'ثاني ثانوي', en: 'Grade 11' },
    stageLabel: { ar: 'الصف الحادي عشر · الثانوي', en: 'Grade 11 · Secondary' },
    subjects: createDefaultSubjects('secondary'),
  },
  {
    id: 'secondary-3',
    stageId: 'secondary',
    orderLabel: '03',
    name: { ar: 'الثالث الثانوي', en: 'Third Secondary' },
    shortName: { ar: 'ثالث ثانوي', en: 'Grade 12' },
    stageLabel: { ar: 'الصف الثاني عشر · الثانوي', en: 'Grade 12 · Secondary' },
    subjects: createDefaultSubjects('secondary'),
  },
] as const;

export function getStageById(stageId: StageId | null): StageDefinition | undefined {
  if (!stageId) return undefined;
  return STAGES_DATA.find((stage) => stage.id === stageId);
}

export function getGradesByStage(stageId: StageId): GradeDefinition[] {
  return CURRICULUM_DATA.filter((grade) => grade.stageId === stageId);
}

export function getStageIdForGrade(gradeId: GradeId | null): StageId | null {
  if (!gradeId) return null;
  return CURRICULUM_DATA.find((grade) => grade.id === gradeId)?.stageId ?? null;
}

export function getGradeById(gradeId: GradeId | null): GradeDefinition | undefined {
  if (!gradeId) return undefined;
  return CURRICULUM_DATA.find((grade) => grade.id === gradeId);
}

export function getSubjectById(
  grade: GradeDefinition | undefined,
  subjectId: SubjectId | null
): SubjectDefinition | undefined {
  if (!grade || !subjectId) return undefined;
  return grade.subjects.find((subject) => subject.id === subjectId);
}

export function getSectionMeta(sectionId: SectionId): SectionMeta {
  return SECTION_ORDER.find((section) => section.id === sectionId) ?? SECTION_ORDER[0];
}

export function getSectionItemCount(subject: SubjectDefinition, sectionId: SectionId): number {
  return subject.sections[sectionId].length;
}

export function getTotalSubjectItemCount(subject: SubjectDefinition): number {
  return (
    subject.sections.worksheets.length +
    subject.sections['central-exams'].length +
    subject.sections['interactive-quiz'].length +
    subject.sections.summaries.length +
    subject.sections.flashcards.length
  );
}
