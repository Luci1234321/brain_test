// Kopfraum quiz pool – part 3: additional question types per theme.
// truefalse: statement with Wahr/Falsch options
// cloze:     question text with ___ gap and four word options
// estimate:  numeric guess, correct inside a tolerance
// match:     four pairs to assign
// Questions and explanations are original to Kopfraum.

export const MIXED_QUESTIONS = {
  allgemein: [
    {
      type: 'truefalse',
      q: 'Köln liegt am Rhein.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'Köln liegt am Rhein in Nordrhein-Westfalen. Die Stadt ist für ihren Dom und den Karneval bekannt.'
    },
    {
      type: 'truefalse',
      q: 'Der Mount Everest ist der höchste Berg Afrikas.',
      options: ['Wahr', 'Falsch'],
      answer: 1,
      explain: 'Der Mount Everest liegt in Asien und ist der höchste Berg der Erde. Der höchste Berg Afrikas ist der Kilimandscharo.'
    },
    {
      type: 'cloze',
      q: 'Die Hauptstadt von Frankreich heißt ___.',
      options: ['Paris', 'Lyon', 'Marseille', 'Nizza'],
      answer: 0,
      explain: 'Paris ist die Hauptstadt Frankreichs. Lyon, Marseille und Nizza sind weitere große Städte des Landes.'
    },
    {
      type: 'estimate',
      q: 'Wie viele Einwohner hat Berlin ungefähr?',
      answer: 3900000,
      unit: 'Einwohner',
      tolerance: 0.15,
      explain: 'Berlin hat rund 3,9 Millionen Einwohner und ist damit die größte Stadt Deutschlands. Als richtig zählt eine Schätzung zwischen etwa 3,3 und 4,5 Millionen.'
    }
  ],
  sprache: [
    {
      type: 'cloze',
      q: 'Das Gegenteil von „langweilig“ ist ___.',
      options: ['spannend', 'eintönig', 'öde', 'träge'],
      answer: 0,
      explain: 'Spannend ist das Gegenteil von langweilig. Eintönig, öde und träge bedeuten eher das Gleiche wie langweilig.'
    },
    {
      type: 'cloze',
      q: 'Ein Wort mit derselben Bedeutung wie ein anderes heißt ___.',
      options: ['Synonym', 'Antonym', 'Homonym', 'Akronym'],
      answer: 0,
      explain: 'Ein Synonym ist ein bedeutungsgleiches Wort, etwa „Beginn“ und „Anfang“. Ein Antonym ist das Gegenteil, ein Akronym ein Kurzwort aus Anfangsbuchstaben.'
    },
    {
      type: 'match',
      q: 'Ordne jedem Wort seine Bedeutung zu.',
      pairs: [
        { left: 'obsolet', right: 'veraltet' },
        { left: 'evident', right: 'offensichtlich' },
        { left: 'lakonisch', right: 'kurz und knapp' },
        { left: 'redundant', right: 'doppelt vorhanden' }
      ],
      explain: 'Obsolet heißt veraltet, evident offensichtlich, lakonisch kurz und knapp und redundant doppelt oder überflüssig.'
    },
    {
      type: 'truefalse',
      q: 'Das Wort „Chaos“ stammt aus dem Griechischen und bezeichnete ursprünglich einen wirren Urzustand.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'Chaos geht auf griechisch „chaos“ zurück und meinte den leeren, wirren Urzustand vor der Ordnung der Welt. Heute steht es für großes Durcheinander.'
    }
  ],
  zahlen: [
    {
      type: 'truefalse',
      q: 'Die Winkelsumme in jedem Dreieck beträgt 180 Grad.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'In jedem ebenen Dreieck addieren sich die drei Innenwinkel zu 180 Grad – egal, wie das Dreieck aussieht.'
    },
    {
      type: 'truefalse',
      q: 'Die Zahl 0 ist eine gerade Zahl.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'Eine ganze Zahl ist gerade, wenn sie durch 2 teilbar ist. 0 ÷ 2 = 0, also ist 0 gerade.'
    },
    {
      type: 'estimate',
      q: 'Wie viel ist 48 × 52 ungefähr? (Tipp: 50² − 2²)',
      answer: 2496,
      tolerance: 0.05,
      explain: '48 × 52 = (50 − 2) × (50 + 2) = 50² − 2² = 2500 − 4 = 2496. Als richtig zählt eine Schätzung innerhalb von 5 Prozent.'
    },
    {
      type: 'match',
      q: 'Ordne jeder Rechnung das richtige Ergebnis zu.',
      pairs: [
        { left: '7 × 8', right: '56' },
        { left: '9 × 9', right: '81' },
        { left: '12 × 12', right: '144' },
        { left: '15 × 15', right: '225' }
      ],
      explain: '7 × 8 = 56, 9 × 9 = 81, 12 × 12 = 144 und 15 × 15 = 225. Die letzten beiden sind Quadratzahlen.'
    }
  ],
  natur: [
    {
      type: 'truefalse',
      q: 'Ein Lichtjahr ist eine Einheit der Zeit.',
      options: ['Wahr', 'Falsch'],
      answer: 1,
      explain: 'Ein Lichtjahr ist die Strecke, die Licht in einem Jahr zurücklegt – also eine Entfernung, keine Zeit. Sie beträgt rund 9,5 Billionen Kilometer.'
    },
    {
      type: 'cloze',
      q: 'Die Kraft, mit der die Erde Gegenstände anzieht, heißt ___.',
      options: ['Gravitation', 'Reibung', 'Trägheit', 'Magnetismus'],
      answer: 0,
      explain: 'Die Gravitation oder Schwerkraft zieht Gegenstände zur Erde. Reibung bremst Bewegungen, Trägheit hält Bewegungen aufrecht.'
    },
    {
      type: 'estimate',
      q: 'Wie viele Liter Blut hat ein erwachsener Mensch ungefähr?',
      answer: 5,
      unit: 'Liter',
      tolerance: 0.2,
      explain: 'Ein Erwachsener hat etwa 4,5 bis 6 Liter Blut – als Faustregel gelten 5 Liter. Frauen haben im Schnitt etwas weniger als Männer.'
    },
    {
      type: 'match',
      q: 'Ordne jedes Tier der richtigen Gruppe zu.',
      pairs: [
        { left: 'Wal', right: 'Säugetier' },
        { left: 'Krokodil', right: 'Reptil' },
        { left: 'Frosch', right: 'Amphibie' },
        { left: 'Hai', right: 'Fisch' }
      ],
      explain: 'Wale sind Säugetiere, Krokodile Reptilien, Frösche Amphibien und Haie Fische – obwohl sie alle im Wasser leben.'
    }
  ],
  welt: [
    {
      type: 'truefalse',
      q: 'Die Hauptstadt der Vereinigten Staaten ist New York City.',
      options: ['Wahr', 'Falsch'],
      answer: 1,
      explain: 'Die Hauptstadt der USA ist Washington, D.C. New York City ist zwar die größte Stadt des Landes, aber nicht die Hauptstadt.'
    },
    {
      type: 'cloze',
      q: 'Der höchste Berg Afrikas heißt ___.',
      options: ['Kilimandscharo', 'Mount Kenia', 'Ras Dashen', 'Atlas'],
      answer: 0,
      explain: 'Der Kilimandscharo in Tansania ist mit 5.895 Metern der höchste Berg Afrikas. Der Atlas ist ein Gebirge im Nordwesten des Kontinents.'
    },
    {
      type: 'estimate',
      q: 'Wie viele Einwohner hat die Metropolregion Tokio ungefähr?',
      answer: 37000000,
      unit: 'Einwohner',
      tolerance: 0.2,
      explain: 'Die Metropolregion Tokio ist mit rund 37 Millionen Einwohnern der größte Ballungsraum der Welt. Als richtig zählt eine Schätzung zwischen etwa 30 und 44 Millionen.'
    },
    {
      type: 'match',
      q: 'Ordne jedem Land seine Hauptstadt zu.',
      pairs: [
        { left: 'Frankreich', right: 'Paris' },
        { left: 'Japan', right: 'Tokio' },
        { left: 'Ägypten', right: 'Kairo' },
        { left: 'Kanada', right: 'Ottawa' }
      ],
      explain: 'Paris, Tokio, Kairo und Ottawa sind die Hauptstädte von Frankreich, Japan, Ägypten und Kanada. Toronto ist nicht die Hauptstadt Kanadas.'
    }
  ],
  geschichte: [
    {
      type: 'truefalse',
      q: 'Der Zweite Weltkrieg begann 1939.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'Mit dem deutschen Angriff auf Polen am 1. September 1939 begann der Zweite Weltkrieg in Europa.'
    },
    {
      type: 'cloze',
      q: 'Die Französische Revolution begann im Jahr ___.',
      options: ['1789', '1776', '1848', '1917'],
      answer: 0,
      explain: '1789 stürmten Pariser die Bastille. 1776 erklärten die USA ihre Unabhängigkeit, 1848 war das Jahr der Revolutionen in Europa, 1917 die Oktoberrevolution in Russland.'
    },
    {
      type: 'estimate',
      q: 'Wie viele Jahre lagen zwischen dem Beginn des Ersten Weltkriegs (1914) und dem Beginn des Zweiten Weltkriegs (1939)?',
      answer: 25,
      unit: 'Jahre',
      tolerance: 0.1,
      explain: 'Zwischen 1914 und 1939 liegen 25 Jahre. Als richtig zählt eine Schätzung zwischen 23 und 27 Jahren.'
    },
    {
      type: 'match',
      q: 'Ordne jedem Ereignis das richtige Jahr zu.',
      pairs: [
        { left: 'Mauerfall', right: '1989' },
        { left: 'Grundgesetz tritt in Kraft', right: '1949' },
        { left: 'Luthers 95 Thesen', right: '1517' },
        { left: 'Beginn des Ersten Weltkriegs', right: '1914' }
      ],
      explain: 'Der Mauerfall war 1989, das Grundgesetz trat 1949 in Kraft, Luther veröffentlichte seine Thesen 1517, und der Erste Weltkrieg begann 1914.'
    }
  ],
  kunst: [
    {
      type: 'truefalse',
      q: 'Die „Mona Lisa“ von Leonardo da Vinci hängt im Louvre in Paris.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'Die „Mona Lisa“ ist im Louvre in Paris ausgestellt. Sie gilt als eines der bekanntesten Gemälde der Welt.'
    },
    {
      type: 'cloze',
      q: 'Das Musikinstrument mit 88 Tasten ist das ___.',
      options: ['Klavier', 'Cembalo', 'Akkordeon', 'Orgel'],
      answer: 0,
      explain: 'Ein modernes Klavier hat 88 Tasten. Cembalo, Akkordeon und Orgel haben keine einheitliche Tastenzahl.'
    },
    {
      type: 'estimate',
      q: 'Wie schwer ist eine klassische Geige ungefähr? (in Gramm)',
      answer: 450,
      unit: 'Gramm',
      tolerance: 0.25,
      explain: 'Eine klassische Geige wiegt etwa 400 bis 500 Gramm, als Faustregel 450 Gramm. Bogen und Etui kommen noch dazu.'
    },
    {
      type: 'match',
      q: 'Ordne jedem Künstler sein Werk oder seine Wirkungsstätte zu.',
      pairs: [
        { left: 'Vincent van Gogh', right: 'Sternennacht' },
        { left: 'Edvard Munch', right: 'Der Schrei' },
        { left: 'Michelangelo', right: 'Sixtinische Kapelle' },
        { left: 'Wolfgang Amadeus Mozart', right: 'Zauberflöte' }
      ],
      explain: 'Van Gogh malte die „Sternennacht“, Munch den „Schrei“, Michelangelo die Decke der Sixtinischen Kapelle, und Mozart komponierte die „Zauberflöte“.'
    }
  ],
  film: [
    {
      type: 'truefalse',
      q: '„Titanic“ von James Cameron kam 1997 in die Kinos.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: '„Titanic“ lief 1997 an und wurde mit elf Oscars ausgezeichnet. Die Hauptrollen spielten Leonardo DiCaprio und Kate Winslet.'
    },
    {
      type: 'cloze',
      q: 'Der Regisseur von „Inception“ und „Interstellar“ heißt Christopher ___.',
      options: ['Nolan', 'Cameron', 'Spielberg', 'Villeneuve'],
      answer: 0,
      explain: 'Christopher Nolan drehte „Inception“ und „Interstellar“. Cameron drehte „Titanic“, Spielberg „Jurassic Park“.'
    },
    {
      type: 'estimate',
      q: 'Wie viele Oscars gewann der Film „Titanic“?',
      answer: 11,
      unit: 'Oscars',
      tolerance: 0.2,
      explain: '„Titanic“ gewann 1998 elf Oscars, unter anderem als bester Film. Als richtig zählt eine Schätzung zwischen 9 und 13 Oscars.'
    },
    {
      type: 'match',
      q: 'Ordne jedem Film den Regisseur zu.',
      pairs: [
        { left: 'Jurassic Park', right: 'Steven Spielberg' },
        { left: 'Inception', right: 'Christopher Nolan' },
        { left: 'Titanic', right: 'James Cameron' },
        { left: 'Parasite', right: 'Bong Joon-ho' }
      ],
      explain: 'Spielberg drehte „Jurassic Park“, Nolan „Inception“, Cameron „Titanic“ und Bong Joon-ho „Parasite“.'
    }
  ],
  denken: [
    {
      type: 'truefalse',
      q: 'Wenn alle A B sind und alle B C sind, dann sind alle A auch C.',
      options: ['Wahr', 'Falsch'],
      answer: 0,
      explain: 'Das ist ein gültiger Schluss: Gehört jedes A zu den B und jedes B zu den C, dann gehört jedes A auch zu den C.'
    },
    {
      type: 'cloze',
      q: 'Der Schluss vom Allgemeinen auf den Einzelfall heißt ___.',
      options: ['Deduktion', 'Induktion', 'Intuition', 'Reduktion'],
      answer: 0,
      explain: 'Deduktion schließt vom Allgemeinen auf den Einzelfall, etwa: Alle Menschen sind sterblich, Sokrates ist ein Mensch, also ist Sokrates sterblich. Induktion geht den umgekehrten Weg.'
    },
    {
      type: 'estimate',
      q: 'Wie viele Minuten hat eine Woche?',
      answer: 10080,
      unit: 'Minuten',
      tolerance: 0.15,
      explain: '7 Tage × 24 Stunden × 60 Minuten = 10.080 Minuten. Als richtig zählt eine Schätzung zwischen etwa 8.600 und 11.600 Minuten.'
    },
    {
      type: 'match',
      q: 'Ordne jeder Rechenregel das passende Beispiel zu.',
      pairs: [
        { left: 'Punkt vor Strich', right: '2 + 3 × 4 = 14' },
        { left: 'Klammern zuerst', right: '(2 + 3) × 4 = 20' },
        { left: 'Vertauschungsgesetz', right: '3 + 4 = 4 + 3' },
        { left: 'Verteilungsgesetz', right: '2 × (3 + 4) = 2 × 3 + 2 × 4' }
      ],
      explain: 'Punkt vor Strich ergibt 2 + 12 = 14, Klammern zuerst 5 × 4 = 20. Beim Vertauschungsgesetz darf man Summanden tauschen, beim Verteilungsgesetz wird ein Faktor auf beide Summanden verteilt.'
    }
  ]
};
