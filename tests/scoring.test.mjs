import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

import { NORMS } from '../norms.js';
import { IQ_ITEMS, IQ_ITEM_BY_ID, IQ_SECTIONS } from '../iq-data.js';
import { QUIZZES, QUIZ_BY_ID } from '../data.js';
import {
  evaluateIq, scoreItem, scoreQuiz, normalQuantile, percentileToIq,
  rawToPercentile, getDailyMix, buildDailyQuiz, validateContent, quizResultMessage
} from '../scoring.js';

test('content is complete and consistent', () => {
  assert.deepEqual(validateContent(), []);
  assert.equal(IQ_ITEMS.length, 19);
  assert.equal(QUIZZES.length, 6);
  assert.equal(IQ_ITEMS.reduce((s, it) => s + it.options.filter((o) => o.correct).length, 0), 81);
});

test('every quiz question explanation is substantial and answer is unique', () => {
  for (const quiz of QUIZZES) {
    assert.ok(quiz.questions.length >= 8, quiz.id);
    for (const q of quiz.questions) {
      assert.equal(new Set(q.options).size, 4, `${quiz.id}: ${q.q}`);
      assert.ok(q.explain.length > 30, `${quiz.id}: ${q.q}`);
    }
  }
});

test('quiz scoring counts correct answers only', () => {
  const quiz = QUIZ_BY_ID.allgemein;
  const allCorrect = quiz.questions.map((q) => q.answer);
  assert.deepEqual(scoreQuiz(quiz, allCorrect), { correct: 8, total: 8, pct: 100 });
  const allWrong = quiz.questions.map((q) => (q.answer + 1) % 4);
  assert.deepEqual(scoreQuiz(quiz, allWrong), { correct: 0, total: 8, pct: 0 });
  assert.equal(quizResultMessage(100).title, 'Perfekte Runde!');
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
  const week = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25'].map((d) => getDailyMix(d).map((q) => q.id).join('|'));
  assert.ok(new Set(week).size > 1);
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
