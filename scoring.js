// Pure scoring and utility functions for Kopfraum.
// No DOM access in this module, so it can be tested directly with Node.

import { NORMS } from './norms.js';
import { IQ_ITEMS, IQ_ITEM_BY_ID, IQ_SECTIONS } from './iq-data.js';
import { QUIZZES, QUIZ_BY_ID, QUESTION_BY_ID } from './data.js';

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function shuffle(list, rng = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function formatDecimal(value, digits = 1) {
  return Number(value).toFixed(digits).replace('.', ',');
}

export function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysKey(key, delta) {
  const [year, month, day] = key.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + delta);
  return dateKey(date);
}

/* ------------------------------------------------------------------ */
/* IQ test scoring                                                     */
/* ------------------------------------------------------------------ */

/**
 * Score a single IQ item.
 * @param {object} item IQ item from iq-data.js
 * @param {Array<string|number>} selectedIndexes indexes into item.options
 */
export function scoreItem(item, selectedIndexes = []) {
  const selected = [...new Set(selectedIndexes.map(Number).filter((i) => Number.isInteger(i) && i >= 0 && i < item.options.length))];
  let correct = 0;
  let wrong = 0;
  for (const index of selected) {
    if (item.options[index]?.correct) correct += 1;
    else wrong += 1;
  }
  return {
    itemId: item.id,
    domain: item.domain,
    selected,
    correct,
    wrong,
    skipped: selected.length === 0,
    points: correct - wrong,
    maxPoints: item.options.filter((option) => option.correct).length
  };
}

/** Percentile lookup with linear interpolation for raw scores that do not occur in the norm sample. */
export function rawToPercentile(raw, table, min, max) {
  const value = Number(raw);
  if (value <= min) return Number(table[String(min)] ?? 0);
  if (value >= max) return Number(table[String(max)] ?? 100);
  const exact = table[String(value)];
  if (exact !== undefined) return Number(exact);

  let lower = null;
  let upper = null;
  for (let v = Math.floor(value) - 1; v >= min; v -= 1) {
    if (table[String(v)] !== undefined) { lower = v; break; }
  }
  for (let v = Math.ceil(value) + 1; v <= max; v += 1) {
    if (table[String(v)] !== undefined) { upper = v; break; }
  }
  if (lower === null && upper === null) return 50;
  if (lower === null) return Number(table[String(upper)]);
  if (upper === null) return Number(table[String(lower)]);
  const pLower = Number(table[String(lower)]);
  const pUpper = Number(table[String(upper)]);
  const weight = (value - lower) / (upper - lower);
  return pLower + (pUpper - pLower) * weight;
}

/** Acklam's inverse normal CDF (rational approximation, sufficient for IQ display). */
export function normalQuantile(p) {
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;
  let q;
  let r;
  if (p <= 0) return -Infinity;
  if (p >= 1) return Infinity;
  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p <= pHigh) {
    q = p - 0.5;
    r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

/** Convert a percentile (0–1) into a deviation IQ with mean 100 and SD 15. */
export function percentileToIq(p) {
  const clipped = clamp(p, 0.005, 0.995);
  return Math.round(100 + 15 * normalQuantile(clipped));
}

export function classifyIq(iq) {
  if (iq < 70) return 'Sehr niedrig';
  if (iq < 80) return 'Niedrig';
  if (iq < 90) return 'Unterdurchschnittlich';
  if (iq < 110) return 'Durchschnittlich';
  if (iq < 120) return 'Überdurchschnittlich';
  if (iq < 130) return 'Hoch';
  return 'Sehr hoch';
}

function domainPercentileText(p) {
  if (p < 0.1) return '< 0,1';
  if (p > 99.9) return '> 99,9';
  return formatDecimal(p, 1);
}

/**
 * Evaluate a complete IQ test.
 * @param {Record<string, Array<string|number>>} answers selected option indexes by item id
 * @param {object} norms optional norm object for tests
 */
export function evaluateIq(answers = {}, norms = NORMS) {
  const items = [];
  const domainAcc = {};
  for (const section of IQ_SECTIONS) {
    domainAcc[section.id] = { raw: 0, max: 0, correct: 0, wrong: 0, skipped: 0 };
  }

  for (const item of IQ_ITEMS) {
    const result = scoreItem(item, answers[item.id] ?? []);
    items.push(result);
    const acc = domainAcc[item.domain];
    acc.raw += result.points;
    acc.max += result.maxPoints;
    acc.correct += result.correct;
    acc.wrong += result.wrong;
    acc.skipped += result.skipped ? 1 : 0;
  }

  const raw = items.reduce((sum, entry) => sum + entry.points, 0);
  const total = norms.total;
  const percentile = rawToPercentile(raw, total.pct, total.min, total.max);

  let bound = null;
  let pForIq = percentile / 100;
  if (percentile >= 99.5) { bound = 'ceiling'; pForIq = 0.995; }
  else if (percentile <= 0.5) { bound = 'floor'; pForIq = 0.005; }

  const iq = percentileToIq(pForIq);
  const sem = 15 * Math.sqrt(Math.max(0, 1 - total.alpha));
  const ciHalf = Math.max(1, Math.round(1.96 * sem));
  const ciLow = Math.max(40, iq - ciHalf);
  const ciHigh = Math.min(160, iq + ciHalf);

  let percentileText;
  if (bound === 'ceiling') percentileText = '≥ 99,5';
  else if (bound === 'floor') percentileText = '≤ 0,5';
  else percentileText = formatDecimal(percentile, 1);

  const domains = {};
  for (const section of IQ_SECTIONS) {
    const norm = norms.domains[section.id];
    const acc = domainAcc[section.id];
    const p = rawToPercentile(acc.raw, norm.pct, norm.min, norm.max);
    domains[section.id] = {
      ...acc,
      percentile: p,
      percentileText: domainPercentileText(p),
      mean: norm.mean,
      alpha: norm.alpha
    };
  }

  return {
    raw,
    iq,
    ciLow,
    ciHigh,
    ciHalf,
    sem,
    percentile,
    percentileText,
    bound,
    classification: classifyIq(iq),
    reliability: total.alpha,
    normN: norms.n,
    domains,
    items,
    counts: {
      correct: items.reduce((sum, entry) => sum + entry.correct, 0),
      wrong: items.reduce((sum, entry) => sum + entry.wrong, 0),
      skipped: items.reduce((sum, entry) => sum + (entry.skipped ? 1 : 0), 0)
    }
  };
}

/** Returns true when a raw total would land at the upper or lower reporting bound. */
export function rawBound(raw, norms = NORMS) {
  const p = rawToPercentile(raw, norms.total.pct, norms.total.min, norms.total.max);
  if (p >= 99.5) return 'ceiling';
  if (p <= 0.5) return 'floor';
  return null;
}

/* ------------------------------------------------------------------ */
/* Quiz helpers                                                        */
/* ------------------------------------------------------------------ */

export function scoreQuiz(quiz, answers = []) {
  const total = quiz.questions.length;
  let correct = 0;
  quiz.questions.forEach((question, index) => {
    if (answers[index] === question.answer) correct += 1;
  });
  return {
    correct,
    total,
    pct: total ? Math.round((correct / total) * 100) : 0
  };
}

export function quizResultMessage(pct) {
  if (pct === 100) return { title: 'Perfekte Runde!', text: 'Kein einziger Fehler. Das sitzt.' };
  if (pct >= 80) return { title: 'Stark!', text: 'Du hast die meisten Fragen sicher getroffen.' };
  if (pct >= 60) return { title: 'Solide Runde.', text: 'Ein paar Punkte fehlen noch – beim nächsten Mal klappt’s.' };
  if (pct >= 40) return { title: 'Gute Basis.', text: 'Die Erklärungen bringen dich direkt weiter.' };
  return { title: 'Noch Luft nach oben.', text: 'Jetzt kennst du die Kniffe – versuch es gleich noch einmal.' };
}

/* ------------------------------------------------------------------ */
/* Daily mix                                                           */
/* ------------------------------------------------------------------ */

function hashString(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAILY_THEMES = ['allgemein', 'sprache', 'zahlen', 'natur', 'welt'];

/** Five questions from five themes, deterministic for a given local date key (YYYY-MM-DD). */
export function getDailyMix(key = dateKey()) {
  const rng = mulberry32(hashString(`kopfraum-daily-${key}`));
  const picks = DAILY_THEMES.map((quizId) => {
    const quiz = QUIZ_BY_ID[quizId];
    const index = Math.floor(rng() * quiz.questions.length);
    const question = quiz.questions[index];
    return {
      ...question,
      theme: quiz.subtitle,
      themeTitle: quiz.title,
      sourceIndex: index
    };
  });
  return shuffle(picks, rng);
}

export function buildDailyQuiz(key = dateKey()) {
  const questions = getDailyMix(key).map((question) =>
    prepareQuestion(question, mulberry32(hashString(`kopfraum-daily-options-${key}-${question.id}`)))
  );
  return {
    id: 'daily',
    title: 'Tagesmix',
    subtitle: 'Fünf Themen, fünf Fragen',
    description: 'Jeden Tag neu: eine Frage aus jedem Themengebiet.',
    icon: 'calendar',
    accent: 'ink',
    minutes: 2,
    timer: 0,
    isDaily: true,
    dateKey: key,
    questions
  };
}

/* ------------------------------------------------------------------ */
/* Quiz rounds: random pools, shuffled options, review training        */
/* ------------------------------------------------------------------ */

export const REVIEW_LIMIT = 10;

/** Shuffle a question's four options and move the answer index along. */
export function prepareQuestion(question, rng = Math.random) {
  const order = shuffle(question.options.map((_, index) => index), rng);
  return {
    ...question,
    options: order.map((index) => question.options[index]),
    answer: order.indexOf(question.answer)
  };
}

/** Draw a fresh round for a quiz: random pick from its pool plus shuffled options. */
export function buildQuizRound(quiz, rng = Math.random) {
  const size = Math.min(quiz.roundSize || quiz.questions.length, quiz.questions.length);
  const picked = shuffle(quiz.questions, rng).slice(0, size).map((question) => prepareQuestion(question, rng));
  return { ...quiz, questions: picked };
}

/** Build a training round from questions that were answered wrong last time. */
export function buildReviewQuiz(questions, rng = Math.random) {
  return {
    id: 'review',
    title: 'Fehlertraining',
    subtitle: 'Falsche Fragen wiederholen',
    description: 'Die Fragen, die du zuletzt nicht richtig beantwortet hast.',
    icon: 'refresh',
    accent: 'ink',
    minutes: 3,
    timer: 0,
    isReview: true,
    roundSize: questions.length,
    questions: questions.map((question) => prepareQuestion(question, rng))
  };
}

/** Update per-question statistics after a finished round. */
export function applyQuestionResults(questionStats = {}, results = [], at = new Date().toISOString()) {
  const next = { ...questionStats };
  for (const { id, correct } of results) {
    if (!id || !QUESTION_BY_ID[id]) continue;
    const prev = next[id] || { attempts: 0, correct: 0, wrong: 0, lastCorrect: null, lastAt: null };
    next[id] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (correct ? 1 : 0),
      wrong: prev.wrong + (correct ? 0 : 1),
      lastCorrect: !!correct,
      lastAt: at
    };
  }
  return next;
}

/** Questions whose most recent answer was wrong – most recently missed first. */
export function pickWrongQuestions(questionStats = {}, limit = REVIEW_LIMIT) {
  return Object.entries(questionStats)
    .filter(([id, stat]) => stat && stat.lastCorrect === false && QUESTION_BY_ID[id])
    .sort((a, b) => String(b[1].lastAt || '').localeCompare(String(a[1].lastAt || '')) || (b[1].wrong || 0) - (a[1].wrong || 0))
    .slice(0, limit)
    .map(([id]) => QUESTION_BY_ID[id]);
}

/** Count open wrong questions per quiz id. */
export function wrongCountByQuiz(questionStats = {}) {
  const counts = {};
  for (const [id, stat] of Object.entries(questionStats)) {
    if (!stat || stat.lastCorrect !== false || !QUESTION_BY_ID[id]) continue;
    const quizId = QUESTION_BY_ID[id].quizId;
    counts[quizId] = (counts[quizId] || 0) + 1;
  }
  return counts;
}

/** Accuracy per quiz theme based on per-question statistics. */
export function topicAccuracy(questionStats = {}) {
  const acc = {};
  for (const [id, stat] of Object.entries(questionStats)) {
    const question = QUESTION_BY_ID[id];
    if (!question || !stat || !stat.attempts) continue;
    const quizId = question.quizId;
    if (!acc[quizId]) acc[quizId] = { attempts: 0, correct: 0 };
    acc[quizId].attempts += stat.attempts;
    acc[quizId].correct += stat.correct || 0;
  }
  for (const entry of Object.values(acc)) {
    entry.pct = entry.attempts ? Math.round((entry.correct / entry.attempts) * 100) : 0;
  }
  return acc;
}

/* ------------------------------------------------------------------ */
/* Activity: longest streak and calendar                               */
/* ------------------------------------------------------------------ */

export function longestStreak(dates = []) {
  const keys = [...new Set(dates)].sort();
  let best = 0;
  let run = 0;
  let previous = null;
  for (const key of keys) {
    run = previous && addDaysKey(previous, 1) === key ? run + 1 : 1;
    previous = key;
    if (run > best) best = run;
  }
  return best;
}

/**
 * Weekly activity grid (Monday to Sunday per column). The last column contains endKey.
 * Returns columns of day cells with key, active, today and future flags.
 */
export function buildActivityCalendar(dates = [], endKey = dateKey(), weeks = 12) {
  const active = new Set(dates);
  const [year, month, day] = endKey.split('-').map(Number);
  const end = new Date(year, month - 1, day);
  const weekday = (end.getDay() + 6) % 7;
  const start = new Date(year, month - 1, day);
  start.setDate(start.getDate() - weekday - (weeks - 1) * 7);
  const columns = [];
  let activeCount = 0;
  for (let w = 0; w < weeks; w += 1) {
    const week = [];
    for (let d = 0; d < 7; d += 1) {
      const cell = new Date(start.getFullYear(), start.getMonth(), start.getDate() + w * 7 + d);
      const key = dateKey(cell);
      const future = key > endKey;
      const isActive = !future && active.has(key);
      if (isActive) activeCount += 1;
      week.push({ key, active: isActive, today: key === endKey, future });
    }
    columns.push(week);
  }
  return { columns, activeCount, weeks };
}

/* ------------------------------------------------------------------ */
/* Data sanity helpers                                                 */
/* ------------------------------------------------------------------ */

export function validateContent() {
  const problems = [];
  const quizIds = new Set();
  const questionIds = new Set();
  const questionTexts = new Set();
  for (const quiz of QUIZZES) {
    if (quizIds.has(quiz.id)) problems.push(`Doppelte Quiz-ID: ${quiz.id}`);
    quizIds.add(quiz.id);
    if (!Number.isInteger(quiz.roundSize) || quiz.roundSize < 1 || quiz.roundSize > quiz.questions.length) {
      problems.push(`${quiz.id}: roundSize muss zwischen 1 und der Poolgröße (${quiz.questions.length}) liegen`);
    }
    quiz.questions.forEach((question, index) => {
      const where = `${quiz.id}[${index}]`;
      if (!question.id || questionIds.has(question.id)) problems.push(`${where}: fehlende oder doppelte Fragen-ID`);
      questionIds.add(question.id);
      if (typeof question.q !== 'string' || question.q.trim().length < 5) problems.push(`${where}: Fragetext fehlt`);
      if (questionTexts.has(question.q)) problems.push(`${where}: doppelte Frage`);
      questionTexts.add(question.q);
      if (!Array.isArray(question.options) || question.options.length !== 4) problems.push(`${where}: braucht genau 4 Optionen`);
      else if (new Set(question.options).size !== 4) problems.push(`${where}: Optionen müssen verschieden sein`);
      if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) problems.push(`${where}: ungültiger Antwortindex`);
      if (typeof question.explain !== 'string' || question.explain.length <= 30) problems.push(`${where}: Erklärung fehlt oder ist zu kurz`);
    });
  }
  if (QUIZZES.length < 10) problems.push(`Mindestens 10 Quizze erwartet, gefunden ${QUIZZES.length}`);

  const itemIds = new Set();
  for (const item of IQ_ITEMS) {
    if (itemIds.has(item.id)) problems.push(`Doppelte IQ-Item-ID: ${item.id}`);
    itemIds.add(item.id);
    if (item.options.length !== 8) problems.push(`${item.id}: braucht 8 Optionen`);
    const correctCount = item.options.filter((option) => option.correct).length;
    if (correctCount < 3 || correctCount > 5) problems.push(`${item.id}: 3–5 korrekte Optionen erwartet, gefunden ${correctCount}`);
    if (item.type === 'memory') {
      const sequenceSet = new Set(item.sequence);
      const correctIcons = item.options.filter((option) => option.correct).map((option) => option.icon);
      if (correctIcons.some((icon) => !sequenceSet.has(icon))) problems.push(`${item.id}: richtiges Symbol fehlt in der Folge`);
      for (const option of item.options.filter((entry) => !entry.correct)) {
        if (sequenceSet.has(option.icon)) problems.push(`${item.id}: falsches Symbol kommt in der Folge vor`);
      }
      const correctSeqCount = item.sequence.filter((icon) => correctIcons.includes(icon)).length;
      if (correctSeqCount !== correctCount) problems.push(`${item.id}: Anzahl korrekter Symbole stimmt nicht mit der Folge überein`);
    }
    if (item.type === 'rotation') {
      if (!item.targetKey) problems.push(`${item.id}: Zielbild fehlt`);
      if (new Set(item.options.map((option) => option.key)).size !== 8) problems.push(`${item.id}: doppelte Bildschlüssel`);
    }
    if (item.type === 'verbal') {
      if (new Set(item.options.map((option) => option.text)).size !== 8) problems.push(`${item.id}: doppelte Wörter`);
    }
  }
  if (IQ_ITEMS.length !== 19) problems.push(`19 IQ-Items erwartet, gefunden ${IQ_ITEMS.length}`);
  if (IQ_ITEMS.reduce((sum, item) => sum + item.options.filter((o) => o.correct).length, 0) !== 81) problems.push('Maximalpunktzahl 81 stimmt nicht');
  for (const section of IQ_SECTIONS) {
    const count = IQ_ITEMS.filter((item) => item.domain === section.id).length;
    if (count !== section.count) problems.push(`${section.id}: Abschnitt erwartet ${section.count} Items, gefunden ${count}`);
  }
  if (!IQ_ITEM_BY_ID.V1 || !IQ_ITEM_BY_ID.M6) problems.push('IQ_ITEM_BY_ID unvollständig');
  return problems;
}
