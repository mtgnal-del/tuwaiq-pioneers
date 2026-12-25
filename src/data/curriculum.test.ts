import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRICULUM_DATA,
  SECTION_ORDER,
  STAGES_DATA,
  getGradeById,
  getGradesByStage,
  getSectionItemCount,
  getStageById,
  getStageIdForGrade,
  getSubjectById,
  getTotalSubjectItemCount,
} from './curriculum';
import { getDirection } from './translations';

test('curriculum contains 3 stages and 12 grades with 4 core subjects each', () => {
  assert.equal(STAGES_DATA.length, 3);
  assert.deepEqual(
    STAGES_DATA.map((s) => s.name.ar),
    ['المرحلة الابتدائية', 'المرحلة المتوسطة', 'المرحلة الثانوية']
  );

  assert.equal(CURRICULUM_DATA.length, 12);

  assert.deepEqual(
    getGradesByStage('primary').map((g) => g.name.ar),
    [
      'الأول الابتدائي',
      'الثاني الابتدائي',
      'الثالث الابتدائي',
      'الرابع الابتدائي',
      'الخامس الابتدائي',
      'السادس الابتدائي',
    ]
  );

  assert.deepEqual(
    getGradesByStage('intermediate').map((g) => g.name.ar),
    ['الأول المتوسط', 'الثاني المتوسط', 'الثالث المتوسط']
  );

  assert.deepEqual(
    getGradesByStage('secondary').map((g) => g.name.ar),
    ['الأول الثانوي', 'الثاني الثانوي', 'الثالث الثانوي']
  );

  for (const grade of CURRICULUM_DATA) {
    assert.equal(grade.subjects.length, 4);
    assert.deepEqual(
      grade.subjects.map((s) => s.name.ar),
      ['الرياضيات', 'الإنجليزي', 'لغتي', 'العلوم']
    );
  }
});

test('all 5 sections exist; quiz, summaries, and flashcards ship with curated starter content', () => {
  assert.deepEqual(
    SECTION_ORDER.map((sec) => sec.name.ar),
    ['أوراق العمل', 'اختبارات مركزية', 'اختبار تفاعلي', 'ملخصات', 'بطاقات المراجعة']
  );

  for (const grade of CURRICULUM_DATA) {
    for (const subject of grade.subjects) {
      assert.equal(getSectionItemCount(subject, 'worksheets'), 0);
      assert.equal(getSectionItemCount(subject, 'central-exams'), 0);
      assert.equal(getSectionItemCount(subject, 'interactive-quiz'), 4);
      assert.equal(getSectionItemCount(subject, 'summaries'), 3);
      assert.equal(getSectionItemCount(subject, 'flashcards'), 6);
      assert.equal(getTotalSubjectItemCount(subject), 13);
    }
  }
});

test('stage, grade, and subject lookup helpers return expected records', () => {
  assert.equal(getStageById('primary')?.name.en, 'Elementary Stage');
  assert.equal(getStageById('secondary')?.name.en, 'Secondary Stage');
  assert.equal(getStageById(null), undefined);

  assert.equal(getStageIdForGrade('primary-6'), 'primary');
  assert.equal(getStageIdForGrade('grade-2'), 'intermediate');
  assert.equal(getStageIdForGrade('secondary-3'), 'secondary');
  assert.equal(getStageIdForGrade(null), null);

  const primary1 = getGradeById('primary-1');
  assert.equal(primary1?.name.en, 'First Elementary');

  const grade2 = getGradeById('grade-2');
  assert.equal(grade2?.name.en, 'Second Intermediate');

  const secondary3 = getGradeById('secondary-3');
  assert.equal(secondary3?.name.en, 'Third Secondary');

  const math = getSubjectById(grade2, 'math');
  assert.equal(math?.name.en, 'Mathematics');

  assert.equal(getGradeById(null), undefined);
  assert.equal(getSubjectById(grade2, null), undefined);
});

test('language direction helper returns rtl for Arabic and ltr for English', () => {
  assert.equal(getDirection('ar'), 'rtl');
  assert.equal(getDirection('en'), 'ltr');
});
