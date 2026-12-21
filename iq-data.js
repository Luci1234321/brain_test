// IQ test content, adapted from the open FSIQ 0.1 battery (Open-Source Psychometrics Project, 2019).
// Original English battery and norm data: CC BY-NC-SA 4.0. See LICENSE.md for attribution.
// The verbal items are a German adaptation; the figural and memory items are language-free.

export const IQ_SECTIONS = [
  {
    id: 'V',
    index: 1,
    name: 'Sprache',
    kicker: 'Wortwissen',
    icon: 'book',
    color: 'lilac',
    time: 'ca. 3–4 Min',
    count: 7,
    intro: 'Du siehst ein Wort und acht Begriffe. Wähle alle Begriffe, die dasselbe bedeuten.',
    rule: '3 bis 5 Begriffe passen. +1 Punkt pro richtigem Wort, −1 Punkt pro falschem.',
    transitionTitle: 'Teil 1: Sprache',
    transitionText: 'Bei jeder Aufgabe kannst du mehrere Begriffe auswählen. Lies in Ruhe – aber rate nicht ins Blaue, denn falsche Auswahl kostet Punkte.'
  },
  {
    id: 'R',
    index: 2,
    name: 'Räumliches Denken',
    kicker: 'Körper im Kopf drehen',
    icon: 'cube',
    color: 'orange',
    time: 'ca. 4–5 Min',
    count: 6,
    intro: 'Du siehst einen Körper aus Würfeln und acht weitere Körper. Wähle alle aus, die sich nur durch Drehung aus der Grundform ergeben.',
    rule: '3 bis 5 Körper passen. +1 Punkt pro richtigem Körper, −1 Punkt pro falschem. Gespiegelte Körper zählen nicht.',
    transitionTitle: 'Teil 2: Räumliches Denken',
    transitionText: 'Stell dir die Grundform in Gedanken vor und drehe sie. Achte auf die Zahl der Würfel und auf die Richtung der Arme. Gespiegelte Formen sind immer falsch.'
  },
  {
    id: 'M',
    index: 3,
    name: 'Gedächtnis',
    kicker: 'Symbole blitzschnell merken',
    icon: 'sparkles',
    color: 'lime',
    time: 'ca. 4–5 Min',
    count: 6,
    intro: 'Eine Folge von Symbolen erscheint kurz nacheinander – sehr schnell. Danach wählst du aus acht Symbolen alle aus, die du gesehen hast.',
    rule: '3 bis 5 Symbole waren dabei. +1 Punkt pro richtigem Symbol, −1 Punkt pro falschem.',
    transitionTitle: 'Teil 3: Gedächtnis',
    transitionText: 'Gleich siehst du sechs Folgen. Jede Folge wird schneller und länger. Starte jede Folge selbst und schau konzentriert auf das Symbol in der Mitte. Du kannst sie nur einmal sehen.'
  }
];

export const IQ_ITEMS = [
  // ---------- Sprache (V) ----------
  {
    id: 'V1', domain: 'V', type: 'verbal', prompt: 'groß',
    options: [
      { text: 'riesig', correct: true },
      { text: 'winzig', correct: false },
      { text: 'gewaltig', correct: true },
      { text: 'mickrig', correct: false },
      { text: 'kolossal', correct: true },
      { text: 'mittel', correct: false },
      { text: 'immens', correct: true },
      { text: 'unbedeutend', correct: false }
    ]
  },
  {
    id: 'V2', domain: 'V', type: 'verbal', prompt: 'beschuldigen',
    options: [
      { text: 'anklagen', correct: true },
      { text: 'beschreiben', correct: false },
      { text: 'bezichtigen', correct: true },
      { text: 'beschwichtigen', correct: false },
      { text: 'inkriminieren', correct: true },
      { text: 'begnadigen', correct: false },
      { text: 'belobigen', correct: false },
      { text: 'bewundern', correct: false }
    ]
  },
  {
    id: 'V3', domain: 'V', type: 'verbal', prompt: 'kalt',
    options: [
      { text: 'kühl', correct: true },
      { text: 'lauwarm', correct: false },
      { text: 'frostig', correct: true },
      { text: 'glühend', correct: false },
      { text: 'eisig', correct: true },
      { text: 'schwül', correct: false },
      { text: 'eiskalt', correct: true },
      { text: 'siedend', correct: false }
    ]
  },
  {
    id: 'V4', domain: 'V', type: 'verbal', prompt: 'stoppen',
    options: [
      { text: 'anhalten', correct: true },
      { text: 'starten', correct: false },
      { text: 'beenden', correct: true },
      { text: 'beschleunigen', correct: false },
      { text: 'unterbinden', correct: true },
      { text: 'fortsetzen', correct: false },
      { text: 'abwürgen', correct: true },
      { text: 'anwerfen', correct: false }
    ]
  },
  {
    id: 'V5', domain: 'V', type: 'verbal', prompt: 'kurz',
    options: [
      { text: 'knapp', correct: true },
      { text: 'langwierig', correct: false },
      { text: 'flüchtig', correct: true },
      { text: 'ausdauernd', correct: false },
      { text: 'kurzlebig', correct: true },
      { text: 'beständig', correct: false },
      { text: 'vorübergehend', correct: true },
      { text: 'weitläufig', correct: false }
    ]
  },
  {
    id: 'V6', domain: 'V', type: 'verbal', prompt: 'Anfänger',
    options: [
      { text: 'Neuling', correct: true },
      { text: 'Routinier', correct: false },
      { text: 'Novize', correct: true },
      { text: 'Veteran', correct: false },
      { text: 'Neueinsteiger', correct: true },
      { text: 'Kenner', correct: false },
      { text: 'Debütant', correct: true },
      { text: 'Grünschnabel', correct: true }
    ]
  },
  {
    id: 'V7', domain: 'V', type: 'verbal', prompt: 'dünn',
    options: [
      { text: 'schmal', correct: true },
      { text: 'wuchtig', correct: false },
      { text: 'zierlich', correct: true },
      { text: 'massiv', correct: false },
      { text: 'drahtig', correct: true },
      { text: 'breit', correct: false },
      { text: 'hauchdünn', correct: true },
      { text: 'hauchzart', correct: true }
    ]
  },

  // ---------- Räumliches Denken (R) ----------
  {
    id: 'R1', domain: 'R', type: 'rotation', targetKey: '10',
    options: [
      { key: '11', correct: true }, { key: '12', correct: true }, { key: '13', correct: true },
      { key: '14', correct: false }, { key: '15', correct: false }, { key: '16', correct: false },
      { key: '17', correct: false }, { key: '18', correct: false }
    ]
  },
  {
    id: 'R2', domain: 'R', type: 'rotation', targetKey: '20',
    options: [
      { key: '21', correct: true }, { key: '22', correct: true }, { key: '23', correct: true },
      { key: '24', correct: true }, { key: '25', correct: true }, { key: '26', correct: false },
      { key: '27', correct: false }, { key: '28', correct: false }
    ]
  },
  {
    id: 'R3', domain: 'R', type: 'rotation', targetKey: '30',
    options: [
      { key: '31', correct: true }, { key: '32', correct: true }, { key: '33', correct: true },
      { key: '34', correct: true }, { key: '35', correct: false }, { key: '36', correct: false },
      { key: '37', correct: false }, { key: '38', correct: false }
    ]
  },
  {
    id: 'R4', domain: 'R', type: 'rotation', targetKey: '40',
    options: [
      { key: '41', correct: true }, { key: '42', correct: true }, { key: '43', correct: true },
      { key: '44', correct: true }, { key: '45', correct: true }, { key: '46', correct: false },
      { key: '47', correct: false }, { key: '48', correct: false }
    ]
  },
  {
    id: 'R5', domain: 'R', type: 'rotation', targetKey: '50',
    options: [
      { key: '51', correct: true }, { key: '52', correct: true }, { key: '53', correct: true },
      { key: '54', correct: true }, { key: '55', correct: false }, { key: '56', correct: false },
      { key: '57', correct: false }, { key: '58', correct: false }
    ]
  },
  {
    id: 'R6', domain: 'R', type: 'rotation', targetKey: '60',
    options: [
      { key: '61', correct: true }, { key: '62', correct: true }, { key: '63', correct: true },
      { key: '64', correct: true }, { key: '65', correct: true }, { key: '66', correct: false },
      { key: '67', correct: false }, { key: '68', correct: false }
    ]
  },

  // ---------- Gedächtnis (M) ----------
  {
    id: 'M1', domain: 'M', type: 'memory', ms: 1500,
    sequence: [1, 2, 3, 4, 27, 74],
    options: [
      { icon: 1, correct: true }, { icon: 2, correct: true }, { icon: 3, correct: true }, { icon: 4, correct: true },
      { icon: 51, correct: false }, { icon: 52, correct: false }, { icon: 53, correct: false }, { icon: 54, correct: false }
    ]
  },
  {
    id: 'M2', domain: 'M', type: 'memory', ms: 1000,
    sequence: [5, 6, 7, 29, 30, 75, 80],
    options: [
      { icon: 5, correct: true }, { icon: 6, correct: true }, { icon: 7, correct: true },
      { icon: 55, correct: false }, { icon: 56, correct: false }, { icon: 57, correct: false },
      { icon: 58, correct: false }, { icon: 59, correct: false }
    ]
  },
  {
    id: 'M3', domain: 'M', type: 'memory', ms: 900,
    sequence: [8, 9, 10, 11, 32, 33, 34, 76, 81],
    options: [
      { icon: 8, correct: true }, { icon: 9, correct: true }, { icon: 10, correct: true }, { icon: 11, correct: true },
      { icon: 60, correct: false }, { icon: 61, correct: false }, { icon: 62, correct: false }, { icon: 63, correct: false }
    ]
  },
  {
    id: 'M4', domain: 'M', type: 'memory', ms: 800,
    sequence: [12, 13, 14, 15, 16, 85, 37, 38, 39, 77, 82],
    options: [
      { icon: 12, correct: true }, { icon: 13, correct: true }, { icon: 14, correct: true }, { icon: 15, correct: true },
      { icon: 16, correct: true }, { icon: 64, correct: false }, { icon: 65, correct: false }, { icon: 66, correct: false }
    ]
  },
  {
    id: 'M5', domain: 'M', type: 'memory', ms: 700,
    sequence: [17, 18, 19, 20, 21, 40, 41, 42, 43, 44, 78, 83],
    options: [
      { icon: 17, correct: true }, { icon: 18, correct: true }, { icon: 19, correct: true }, { icon: 20, correct: true },
      { icon: 21, correct: true }, { icon: 67, correct: false }, { icon: 68, correct: false }, { icon: 69, correct: false }
    ]
  },
  {
    id: 'M6', domain: 'M', type: 'memory', ms: 600,
    sequence: [22, 23, 24, 25, 26, 45, 46, 47, 48, 49, 50, 79, 84],
    options: [
      { icon: 22, correct: true }, { icon: 23, correct: true }, { icon: 24, correct: true }, { icon: 25, correct: true },
      { icon: 26, correct: true }, { icon: 70, correct: false }, { icon: 71, correct: false }, { icon: 72, correct: false }
    ]
  }
];

export const IQ_ITEM_BY_ID = Object.fromEntries(IQ_ITEMS.map((item) => [item.id, item]));

export const IQ_META = {
  title: 'Kopfraum IQ-Test',
  shortTitle: 'IQ-Test',
  itemCount: 19,
  minutes: '10–15',
  maxRaw: 81,
  sourceName: 'Open-Source Psychometrics Project – Full Scale IQ Test (FSIQ 0.1)',
  sourceUrl: 'https://openpsychometrics.org/tests/FSIQ/',
  licenseName: 'CC BY-NC-SA 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  normN: 3194
};

export const REFERENCES = [
  {
    label: 'Testgrundlage & Normdaten',
    text: 'Open-Source Psychometrics Project (2019). Full Scale IQ Test (FSIQ 0.1). Daten und Demo: FSIQ_0.1_data.zip, n = 3.194.',
    url: 'https://openpsychometrics.org/tests/FSIQ/'
  },
  {
    label: 'Theoretischer Rahmen',
    text: 'Hampshire, A., Highfield, R. R., Parkin, B. L., & Owen, A. M. (2012). Fractionating human intelligence. Neuron, 76(6), 1225–1237.',
    url: 'https://doi.org/10.1016/j.neuron.2012.06.022'
  },
  {
    label: 'Lizenz der Vorlage',
    text: 'Creative Commons Namensnennung – Nicht kommerziell – Weitergabe unter gleichen Bedingungen 4.0 (CC BY-NC-SA 4.0).',
    url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/'
  }
];
