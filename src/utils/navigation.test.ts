import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHashFromRoute,
  DEFAULT_ROUTE,
  getBackRoute,
  getNextLanguage,
  getNextTheme,
  parseRouteFromHash,
} from './navigation';

test('parseRouteFromHash returns default home route for empty or invalid hashes', () => {
  assert.deepEqual(parseRouteFromHash(''), DEFAULT_ROUTE);
  assert.deepEqual(parseRouteFromHash('#/'), DEFAULT_ROUTE);
  assert.deepEqual(parseRouteFromHash('#/unknown-grade'), DEFAULT_ROUTE);
  assert.deepEqual(parseRouteFromHash('#/stage/unknown'), DEFAULT_ROUTE);
});

test('parseRouteFromHash parses stage, grade, subject, and section hashes across all stages', () => {
  assert.deepEqual(parseRouteFromHash('#/stage/primary'), {
    stageId: 'primary',
    gradeId: null,
    subjectId: null,
    sectionId: 'worksheets',
  });

  assert.deepEqual(parseRouteFromHash('#/primary-4'), {
    stageId: 'primary',
    gradeId: 'primary-4',
    subjectId: null,
    sectionId: 'worksheets',
  });

  assert.deepEqual(parseRouteFromHash('#/grade-2'), {
    stageId: 'intermediate',
    gradeId: 'grade-2',
    subjectId: null,
    sectionId: 'worksheets',
  });

  assert.deepEqual(parseRouteFromHash('#/grade-1/math/central-exams'), {
    stageId: 'intermediate',
    gradeId: 'grade-1',
    subjectId: 'math',
    sectionId: 'central-exams',
  });

  assert.deepEqual(parseRouteFromHash('#/secondary-3/science/invalid-section'), {
    stageId: 'secondary',
    gradeId: 'secondary-3',
    subjectId: 'science',
    sectionId: 'worksheets',
  });

  assert.deepEqual(parseRouteFromHash('#/secondary-3/english/flashcards'), {
    stageId: 'secondary',
    gradeId: 'secondary-3',
    subjectId: 'english',
    sectionId: 'flashcards',
  });
});

test('buildHashFromRoute and getBackRoute stay consistent across subject -> grade -> stage -> home', () => {
  const subjectRoute = {
    stageId: 'primary' as const,
    gradeId: 'primary-6' as const,
    subjectId: 'arabic' as const,
    sectionId: 'summaries' as const,
  };
  assert.equal(buildHashFromRoute(subjectRoute), '#/primary-6/arabic/summaries');

  const backToGrade = getBackRoute(subjectRoute);
  assert.deepEqual(backToGrade, {
    stageId: 'primary',
    gradeId: 'primary-6',
    subjectId: null,
    sectionId: 'worksheets',
  });
  assert.equal(buildHashFromRoute(backToGrade), '#/primary-6');

  const backToStage = getBackRoute(backToGrade);
  assert.deepEqual(backToStage, {
    stageId: 'primary',
    gradeId: null,
    subjectId: null,
    sectionId: 'worksheets',
  });
  assert.equal(buildHashFromRoute(backToStage), '#/stage/primary');

  const backToHome = getBackRoute(backToStage);
  assert.deepEqual(backToHome, DEFAULT_ROUTE);
  assert.equal(buildHashFromRoute(backToHome), '#/');
});

test('theme and language toggle helpers cycle cleanly', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
  assert.equal(getNextLanguage('ar'), 'en');
  assert.equal(getNextLanguage('en'), 'ar');
});
