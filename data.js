// Casual quiz content. The question pools live in quiz-core.js, quiz-extra.js and quiz-mixed.js.
// This module combines them, assigns stable question ids and difficulty, and exposes lookup tables.

import { CORE_QUIZZES } from './quiz-core.js';
import { EXTRA_QUIZZES } from './quiz-extra.js';
import { MIXED_QUESTIONS } from './quiz-mixed.js';
import { DIFFICULTY_BY_QUIZ } from './quiz-difficulty.js';

export const QUIZZES = [...CORE_QUIZZES, ...EXTRA_QUIZZES];

for (const quiz of QUIZZES) {
  if (!quiz.roundSize) quiz.roundSize = 8;
  const mixed = MIXED_QUESTIONS[quiz.id] || [];
  quiz.questions = [...quiz.questions, ...mixed];
  const levels = DIFFICULTY_BY_QUIZ[quiz.id] || [];
  quiz.questions.forEach((question, index) => {
    question.id = `${quiz.id}-${String(index + 1).padStart(2, '0')}`;
    question.quizId = quiz.id;
    question.difficulty = levels[index] ?? 2;
  });
}

export const QUIZ_BY_ID = Object.fromEntries(QUIZZES.map((quiz) => [quiz.id, quiz]));

export const QUESTION_BY_ID = Object.fromEntries(
  QUIZZES.flatMap((quiz) => quiz.questions.map((question) => [question.id, question]))
);

export { DIFFICULTY_LABELS } from './quiz-difficulty.js';

export const IQ_DOMAIN_META = {
  V: {
    name: 'Sprache',
    short: 'Wortwissen',
    claim: 'Bedeutungen erkennen',
    description: 'Du bekommst ein Wort und acht Begriffe. Wähle alle Begriffe aus, die dasselbe bedeuten.',
    detail: 'Sieben Aufgaben, jeweils mit drei bis fünf passenden Wörtern. Für jedes richtige Wort gibt es einen Punkt, für jedes falsche einen Punkt Abzug.',
    color: 'lilac',
    icon: 'book'
  },
  R: {
    name: 'Räumliches Denken',
    short: 'Körper im Kopf drehen',
    claim: 'Formen im Kopf drehen',
    description: 'Du siehst einen Körper aus Würfeln und acht weitere Körper. Wähle alle aus, die sich nur durch Drehung aus der Grundform ergeben.',
    detail: 'Sechs Aufgaben. Achte auf die Anordnung der Würfel: Gespiegelte Körper sind falsch. Auch hier gibt es +1 für richtig und −1 für falsch.',
    color: 'orange',
    icon: 'cube'
  },
  M: {
    name: 'Gedächtnis',
    short: 'Symbole im Kopf behalten',
    claim: 'Symbole blitzschnell merken',
    description: 'Eine Folge von Symbolen erscheint kurz nacheinander – sehr schnell. Danach wählst du aus acht Symbolen alle aus, die du gesehen hast.',
    detail: 'Sechs Folgen, die immer länger und schneller werden. Für jedes richtig erkannte Symbol gibt es +1, für jedes falsche −1. Leer lassen gibt 0 Punkte.',
    color: 'lime',
    icon: 'sparkles'
  }
};
