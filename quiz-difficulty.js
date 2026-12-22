// Difficulty per question (1 = leicht, 2 = mittel, 3 = schwer), in pool order.
// Order: original questions first, then the appended mixed-type questions from quiz-mixed.js.

export const DIFFICULTY_BY_QUIZ = {
  allgemein: [1, 1, 3, 1, 2, 1, 2, 3, 2, 1, 2, 2, 1, 1, 2, 3, 2, 2, 1, 2, 1, 3],
  sprache: [2, 2, 2, 1, 1, 1, 2, 3, 2, 2, 1, 3, 2, 1, 3, 3, 2, 1, 1, 2, 2, 2],
  zahlen: [2, 1, 1, 1, 3, 2, 3, 3, 1, 2, 2, 3, 1, 1, 3, 1, 2, 2, 1, 2, 3, 1],
  natur: [2, 2, 2, 1, 2, 1, 2, 3, 1, 1, 2, 1, 1, 2, 2, 3, 1, 3, 3, 1, 2, 2],
  welt: [2, 2, 2, 1, 1, 2, 3, 2, 1, 1, 2, 1, 3, 1, 2, 2, 1, 1, 2, 2, 3, 1],
  tempo: [2, 1, 1, 2, 2, 1, 1, 2, 2, 3, 1, 1, 1, 2, 3, 1, 1, 2, 2, 1, 3, 2, 1, 2],
  geschichte: [1, 2, 3, 1, 1, 2, 3, 3, 2, 1, 2, 2, 2, 2, 2, 3, 1, 1, 2, 2],
  kunst: [1, 2, 2, 1, 2, 2, 1, 1, 1, 3, 2, 2, 1, 2, 1, 3, 1, 1, 3, 2],
  film: [1, 1, 1, 3, 1, 1, 1, 2, 2, 2, 2, 3, 1, 2, 1, 2, 3, 2],
  denken: [3, 1, 1, 1, 2, 2, 1, 2, 2, 2, 2, 1, 3, 1, 2, 2, 2, 2, 3, 2]
};

export const DIFFICULTY_LABELS = { 1: 'Leicht', 2: 'Mittel', 3: 'Schwer' };
