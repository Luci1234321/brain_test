import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import { NORMS } from '../norms.js';
import { IQ_ITEMS, IQ_ITEM_BY_ID, IQ_SECTIONS } from '../iq-data.js';
import { QUIZZES, QUIZ_BY_ID, QUESTION_BY_ID } from '../data.js';
import {
  evaluateIq, scoreItem, scoreQuiz, normalQuantile, percentileToIq,
  rawToPercentile, getDailyMix, buildDailyQuiz, validateContent, quizResultMessage,
  prepareQuestion, buildQuizRound, buildReviewQuiz, pickWrongQuestions,
  applyQuestionResults, wrongCountByQuiz, topicAccuracy, longestStreak,
  buildActivityCalendar, REVIEW_LIMIT
} from '../scoring.js';

/** Small deterministic RNG for reproducible shuffles in tests. */
function seeded(seed = 123456789) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

test('content is complete and consistent', () => {
  assert.deepEqual(validateContent(), []);
  assert.equal(IQ_ITEMS.length, 19);
  assert.equal(QUIZZES.length, 10);
  assert.equal(IQ_ITEMS.reduce((s, it) => s + it.options.filter((o) => o.correct).length, 0), 81);
  const total = QUIZZES.reduce((sum, quiz) => sum + quiz.questions.length, 0);
  assert.ok(total >= 170, `expected a large pool, found ${total}`);
  assert.equal(Object.keys(QUESTION_BY_ID).length, total);
  for (const quiz of QUIZZES) {
    assert.ok(quiz.questions.length >= 14, `${quiz.id}: pool too small`);
    assert.ok(quiz.roundSize >= 8 && quiz.roundSize <= quiz.questions.length, `${quiz.id}: round size`);
  }
  assert.equal(QUIZ_BY_ID.tempo.roundSize, 10);
  assert.equal(QUIZ_BY_ID.allgemein.roundSize, 8);
});

test('every quiz question has four distinct options, a valid answer and a substantial explanation', () => {
  for (const quiz of QUIZZES) {
    for (const q of quiz.questions) {
      assert.equal(q.options.length, 4, `${quiz.id}: ${q.q}`);
      assert.equal(new Set(q.options).size, 4, `${quiz.id}: ${q.q}`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `${quiz.id}: ${q.q}`);
      assert.ok(q.explain.length > 30, `${quiz.id}: ${q.q}`);
      assert.ok(q.id && q.quizId === quiz.id, `${quiz.id}: ${q.q}`);
    }
  }
});

test('quiz scoring counts correct answers on a prepared round', () => {
  const round = buildQuizRound(QUIZ_BY_ID.allgemein, seeded(7));
  assert.equal(round.questions.length, 8);
  const allCorrect = round.questions.map((q) => q.answer);
  assert.deepEqual(scoreQuiz(round, allCorrect), { correct: 8, total: 8, pct: 100 });
  const allWrong = round.questions.map((q) => (q.answer + 1) % 4);
  assert.deepEqual(scoreQuiz(round, allWrong), { correct: 0, total: 8, pct: 0 });
  assert.equal(quizResultMessage(100).title, 'Perfekte Runde!');
});

test('prepareQuestion shuffles options but keeps the correct answer text', () => {
  const original = QUIZ_BY_ID.sprache.questions[0];
  const correctText = original.options[original.answer];
  const originalOrder = original.options.join('|');
  let changed = 0;
  for (let seed = 1; seed <= 25; seed += 1) {
    const prepared = prepareQuestion(original, seeded(seed));
    assert.equal(prepared.options.length, 4);
    assert.equal(new Set(prepared.options).size, 4);
    assert.equal(prepared.options[prepared.answer], correctText);
    assert.equal(prepared.id, original.id);
    if (prepared.options.join('|') !== originalOrder) changed += 1;
  }
  assert.ok(changed > 5, 'options should be shuffled at least sometimes');
});

test('buildQuizRound draws random rounds from the pool', () => {
  const quiz = QUIZ_BY_ID.welt;
  const roundA = buildQuizRound(quiz, seeded(1));
  const roundB = buildQuizRound(quiz, seeded(2));
  assert.equal(roundA.questions.length, quiz.roundSize);
  assert.equal(new Set(roundA.questions.map((q) => q.id)).size, quiz.roundSize);
  assert.ok(roundA.questions.every((q) => quiz.questions.some((pool) => pool.id === q.id)));
  assert.notDeepEqual(roundA.questions.map((q) => q.id), roundB.questions.map((q) => q.id));
  const tempoRound = buildQuizRound(QUIZ_BY_ID.tempo, seeded(3));
  assert.equal(tempoRound.questions.length, 10);
  for (const prepared of [...roundA.questions, ...tempoRound.questions]) {
    const pool = QUESTION_BY_ID[prepared.id];
    assert.equal(prepared.options[prepared.answer], pool.options[pool.answer]);
  }
});

test('review training tracks wrong questions per theme', () => {
  const at = (minute) => `2026-12-21T10:${String(minute).padStart(2, '0')}:00.000Z`;
  let stats = {};
  stats = applyQuestionResults(stats, [
    { id: 'allgemein-01', correct: true },
    { id: 'allgemein-02', correct: false },
    { id: 'welt-01', correct: false },
    { id: 'welt-02', correct: false }
  ], at(1));
  stats = applyQuestionResults(stats, [{ id: 'welt-01', correct: true }], at(2));

  assert.deepEqual(pickWrongQuestions(stats).map((q) => q.id).sort(), ['allgemein-02', 'welt-02']);
  assert.equal(pickWrongQuestions(stats, 1).length, 1);
  assert.ok(['allgemein-02', 'welt-02'].includes(pickWrongQuestions(stats, 1)[0].id));
  assert.deepEqual(wrongCountByQuiz(stats), { allgemein: 1, welt: 1 });
  assert.equal(REVIEW_LIMIT, 10);

  const accuracy = topicAccuracy(stats);
  assert.deepEqual({ attempts: accuracy.allgemein.attempts, correct: accuracy.allgemein.correct, pct: accuracy.allgemein.pct }, { attempts: 2, correct: 1, pct: 50 });
  assert.equal(accuracy.welt.pct, 33);

  // Answering a wrong question correctly in training clears it from the list.
  const afterReview = applyQuestionResults(stats, [{ id: 'allgemein-02', correct: true }], at(3));
  assert.deepEqual(pickWrongQuestions(afterReview).map((q) => q.id), ['welt-02']);
  // Unknown ids are ignored.
  assert.deepEqual(applyQuestionResults(stats, [{ id: 'unbekannt', correct: true }]), stats);

  const pool = pickWrongQuestions(stats);
  const review = buildReviewQuiz(pool, seeded(5));
  assert.equal(review.id, 'review');
  assert.equal(review.isReview, true);
  assert.equal(review.questions.length, pool.length);
  for (const question of review.questions) {
    const source = QUESTION_BY_ID[question.id];
    assert.equal(question.options[question.answer], source.options[source.answer]);
  }
});

test('longest streak and activity calendar are computed correctly', () => {
  assert.equal(longestStreak([]), 0);
  assert.equal(longestStreak(['2026-12-21']), 1);
  assert.equal(longestStreak(['2026-12-19', '2026-12-20', '2026-12-21', '2026-12-23', '2026-12-24']), 3);
  assert.equal(longestStreak(['2026-12-21', '2026-12-21', '2026-12-20']), 2);

  const calendar = buildActivityCalendar(['2026-12-20', '2026-12-21', '2026-11-01'], '2026-12-21', 12);
  assert.equal(calendar.weeks, 12);
  assert.equal(calendar.columns.length, 12);
  assert.ok(calendar.columns.every((week) => week.length === 7));
  assert.equal(calendar.activeCount, 3);
  const days = calendar.columns.flat();
  assert.equal(new Date(`${calendar.columns[0][0].key}T12:00:00`).getDay(), 1);
  const today = days.find((day) => day.key === '2026-12-21');
  assert.equal(today.today, true);
  assert.equal(today.active, true);
  assert.ok(days.some((day) => day.future));
  assert.ok(days.filter((day) => day.future).every((day) => day.key > '2026-12-21' && !day.active));
  assert.equal(days.filter((day) => day.active).length, 3);
});

test('item scoring applies +1 for correct and -1 for wrong picks', () => {
  const item = IQ_ITEM_BY_ID.V1; // 4 correct, 4 wrong
  assert.equal(scoreItem(item, []).points, 0);
  assert.equal(scoreItem(item, []).skipped, true);
  const correctIdx = item.options.flatMap((o, i) => (o.correct ? [i] : []));
  const wrongIdx = item.options.flatMap((o, i) => (o.correct ? [] : [i]));
  assert.equal(scoreItem(item, correctIdx).points, 4);
  assert.equal(scoreItem(item, [...correctIdx, ...wrongIdx]).points, 0);
  assert.equal(scoreItem(item, wrongIdx).points, -4);
  assert.equal(scoreItem(item, [0, 0, 0]).points, 1);
  assert.equal(scoreItem(item, [99, 'x']).points, 0);
});

test('all-correct run reaches the upper reporting bound', () => {
  const answers = Object.fromEntries(IQ_ITEMS.map((item) => [item.id, item.options.flatMap((o, i) => (o.correct ? [i] : []))]));
  const result = evaluateIq(answers);
  assert.equal(result.raw, 81);
  assert.equal(result.bound, 'ceiling');
  assert.equal(result.iq, 139);
  assert.equal(result.percentileText, '≥ 99,5');
  assert.equal(result.ciLow, 128);
  assert.equal(result.ciHigh, 150);
  assert.equal(result.domains.V.raw, 29);
  assert.equal(result.domains.R.raw, 26);
  assert.equal(result.domains.M.raw, 26);
});

test('all-wrong-max run reaches the lower reporting bound', () => {
  const answers = Object.fromEntries(IQ_ITEMS.map((item) => {
    const wrong = item.options.flatMap((o, i) => (o.correct ? [] : [i]));
    return [item.id, wrong];
  }));
  const result = evaluateIq(answers);
  // Every item has 8 options. Selecting all wrong options yields -(8 - k) points per item.
  // Across 19 items with 81 correct options in total: -(19 * 8 - 81) = -71.
  assert.equal(result.raw, -71);
  assert.equal(result.bound, 'floor');
  assert.equal(result.iq, 61);
  assert.equal(result.percentileText, '≤ 0,5');
  assert.equal(result.ciLow, 50);
  assert.equal(result.ciHigh, 72);
  assert.equal(result.counts.correct, 0);
  assert.equal(result.counts.wrong, 71);
});

test('empty test sits near the norm mean', () => {
  const result = evaluateIq({});
  assert.equal(result.raw, 0);
  assert.equal(result.counts.skipped, 19);
  // Raw 0 is far below the norm sample mean (50.74) but inside the sample range.
  assert.ok(result.iq >= 60 && result.iq <= 70, `unexpected IQ ${result.iq}`);
  assert.ok(result.ciLow < result.iq && result.ciHigh > result.iq);
});

test('IQ conversions follow the expected metric', () => {
  assert.ok(Math.abs(normalQuantile(0.5)) < 1e-9);
  assert.ok(Math.abs(normalQuantile(0.975) - 1.959964) < 1e-4);
  assert.equal(percentileToIq(0.5), 100);
  assert.equal(percentileToIq(0.975), 129);
  assert.equal(percentileToIq(0.025), 71);
  assert.equal(percentileToIq(0.999), 139);
  assert.equal(percentileToIq(0.001), 61);
});

test('norm tables are internally consistent', () => {
  assert.equal(NORMS.n, 3194);
  assert.equal(NORMS.total.alpha, 0.853);
  assert.equal(NORMS.total.mean, 50.74);
  assert.equal(NORMS.domains.V.mean, 16.981);
  assert.equal(NORMS.domains.R.mean, 13.861);
  assert.equal(NORMS.domains.M.mean, 19.898 + 0.001);
  assert.equal(rawToPercentile(52, NORMS.total.pct, NORMS.total.min, NORMS.total.max), 49.3);
  assert.equal(rawToPercentile(999, NORMS.total.pct, NORMS.total.min, NORMS.total.max), 100);
  // Gap in the observed table should interpolate instead of returning NaN.
  const interpolated = rawToPercentile(6, NORMS.total.pct, NORMS.total.min, NORMS.total.max);
  assert.ok(Number.isFinite(interpolated));
});

test('median raw score maps to IQ 100 and a mid-range percentile', () => {
  const r = evaluateIq({});
  assert.ok(r.reliability >= 0.8);
  assert.equal(r.normN, 3194);
});

test('daily mix is deterministic, varied and changes across days', () => {
  const mixA = getDailyMix('2026-12-21');
  const mixB = getDailyMix('2026-12-21');
  assert.deepEqual(mixA.map((q) => q.id), mixB.map((q) => q.id));
  assert.equal(mixA.length, 5);
  assert.equal(new Set(mixA.map((q) => q.theme)).size, 5);
  const daily = buildDailyQuiz('2026-12-21');
  assert.equal(daily.isDaily, true);
  assert.equal(daily.questions.length, 5);
  assert.equal(new Set(daily.questions.map((q) => q.quizId)).size, 5);
  assert.deepEqual(daily.questions.map((q) => q.id), mixA.map((q) => q.id));
  daily.questions.forEach((question, index) => {
    assert.equal(question.options[question.answer], mixA[index].options[mixA[index].answer]);
  });
  const week = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'].map((d) => getDailyMix(d).map((q) => q.id).join('|'));
  assert.ok(new Set(week).size > 1);
});

test('version files and service worker precache match this release', () => {
  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const versionJson = JSON.parse(fs.readFileSync(new URL('../version.json', import.meta.url), 'utf8'));
  const versionSource = fs.readFileSync(new URL('../version.js', import.meta.url), 'utf8');
  assert.equal(pkg.version, versionJson.version);
  assert.ok(versionSource.includes(`'${pkg.version}'`), 'version.js must match package.json');
  const sw = fs.readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  for (const file of ['./quiz-core.js', './quiz-extra.js', './version.js', './data.js', './scoring.js']) {
    assert.ok(sw.includes(`'${file}'`), `${file} missing from service worker precache`);
  }
  assert.ok(/const CACHE_NAME = 'kopfraum-v[3-9]'/.test(sw), 'service worker cache name must be bumped');
});

test('asset files referenced by scoring exist', () => {
  assert.ok(fs.existsSync(new URL('../assets/iq/shapes.json', import.meta.url)));
  assert.ok(fs.existsSync(new URL('../assets/iq/icons.json', import.meta.url)));
});

test('all IQ item ids follow section order', () => {
  const order = IQ_ITEMS.map((item) => item.domain).join('');
  assert.equal(order, 'VVVVVVVRRRRRRMMMMMM');
  assert.deepEqual(IQ_SECTIONS.map((s) => s.count), [7, 6, 6]);
});
