// Casual quiz content. All questions and explanations are original to Kopfraum.

export const QUIZZES = [
  {
    id: 'allgemein',
    title: 'Bunt gemischt',
    subtitle: 'Allgemeinwissen',
    description: 'Die Klassiker unter den Quizfragen – von Chemie bis Weltgeschichte.',
    icon: 'sparkles',
    accent: 'lime',
    minutes: 3,
    timer: 0,
    questions: [
      {
        q: 'Welches chemische Symbol steht für Gold?',
        options: ['Ag', 'Au', 'Go', 'Gd'],
        answer: 1,
        explain: 'Gold heißt auf Lateinisch „aurum“. Daher kommt das Symbol Au. Ag steht für Silber (argentum).'
      },
      {
        q: 'Wie viele Bundesländer hat Deutschland?',
        options: ['14', '15', '16', '17'],
        answer: 2,
        explain: 'Seit der Wiedervereinigung 1990 hat Deutschland 16 Bundesländer – darunter die drei Stadtstaaten Berlin, Hamburg und Bremen.'
      },
      {
        q: 'Wer schrieb die Erzählung „Die Verwandlung“?',
        options: ['Thomas Mann', 'Franz Kafka', 'Hermann Hesse', 'Bertolt Brecht'],
        answer: 1,
        explain: 'Franz Kafka veröffentlichte „Die Verwandlung“ 1915. Darin erwacht Gregor Samsa eines Morgens als riesiges Ungeziefer.'
      },
      {
        q: 'Welcher Planet ist der Sonne am nächsten?',
        options: ['Venus', 'Erde', 'Merkur', 'Mars'],
        answer: 2,
        explain: 'Merkur umrundet die Sonne in nur 88 Tagen. Venus ist der zweitnächste Planet, obwohl sie der heißeste ist.'
      },
      {
        q: 'Welche Sprache hat weltweit die meisten Muttersprachler?',
        options: ['Englisch', 'Mandarin-Chinesisch', 'Spanisch', 'Hindi'],
        answer: 1,
        explain: 'Mandarin-Chinesisch wird von rund 940 Millionen Menschen als Muttersprache gesprochen und liegt damit vor Spanisch und Englisch.'
      },
      {
        q: 'Welches ist das größte lebende Landtier?',
        options: ['Giraffe', 'Nashorn', 'Flusspferd', 'Afrikanischer Elefant'],
        answer: 3,
        explain: 'Der Afrikanische Elefant wird bis zu vier Meter hoch und wiegt mehrere Tonnen. Kein anderes Landtier ist schwerer.'
      },
      {
        q: 'Welcher Kontinent hat die meisten Staaten?',
        options: ['Asien', 'Afrika', 'Europa', 'Südamerika'],
        answer: 1,
        explain: 'Afrika hat 54 allgemein anerkannte Staaten und damit mehr als jeder andere Kontinent.'
      },
      {
        q: 'In welchem Jahrhundert begann der Erste Weltkrieg?',
        options: ['18. Jahrhundert', '19. Jahrhundert', '20. Jahrhundert', '21. Jahrhundert'],
        answer: 2,
        explain: 'Der Erste Weltkrieg begann 1914 – also im 20. Jahrhundert. Er endete 1918.'
      }
    ]
  },
  {
    id: 'sprache',
    title: 'Wortklauber',
    subtitle: 'Wortschatz & Sprache',
    description: 'Feine Unterschiede, klare Begriffe: Teste, wie sicher du mit Wörtern jonglierst.',
    icon: 'book',
    accent: 'lilac',
    minutes: 3,
    timer: 0,
    questions: [
      {
        q: 'Was bedeutet das Wort „obsolet“?',
        options: ['veraltet', 'unausweichlich', 'wohlklingend', 'unentschieden'],
        answer: 0,
        explain: 'Obsolet bedeutet „nicht mehr gebräuchlich“ oder „überholt“ – etwa ein obsoletes Verfahren.'
      },
      {
        q: 'Welches Wort ist ein Synonym für „pragmatisch“?',
        options: ['schwärmerisch', 'sachbezogen', 'streitsüchtig', 'zurückhaltend'],
        answer: 1,
        explain: 'Pragmatisch heißt: am praktischen Nutzen orientiert, sachbezogen und nüchtern.'
      },
      {
        q: 'Was bedeutet „ambivalent“?',
        options: ['eindeutig', 'gleichgültig', 'zwiespältig', 'wohlwollend'],
        answer: 2,
        explain: 'Ambivalent beschreibt etwas, das zwei widersprüchliche Seiten hat oder Gefühle in zwei Richtungen auslöst.'
      },
      {
        q: 'Was ist das Gegenteil von „transparent“?',
        options: ['undurchsichtig', 'nachvollziehbar', 'offen', 'deutlich'],
        answer: 0,
        explain: 'Transparent bedeutet durchsichtig oder nachvollziehbar. Das Gegenteil ist undurchsichtig – wörtlich und im übertragenen Sinn.'
      },
      {
        q: 'Was bedeutet die Redewendung „etwas auf die lange Bank schieben“?',
        options: ['etwas heimlich verraten', 'etwas gründlich planen', 'etwas aufschieben', 'etwas schnell erledigen'],
        answer: 2,
        explain: 'Wer etwas auf die lange Bank schiebt, zögert es hinaus. Die Redewendung steht für Aufschieben.'
      },
      {
        q: 'Welches Wort passt nicht in die Reihe: Löwe, Tiger, Leopard, Wolf?',
        options: ['Löwe', 'Tiger', 'Leopard', 'Wolf'],
        answer: 3,
        explain: 'Löwe, Tiger und Leopard sind Großkatzen. Der Wolf gehört zu den Hundeartigen.'
      },
      {
        q: 'Was bedeutet „evident“?',
        options: ['fragwürdig', 'offensichtlich', 'zurückhaltend', 'vorläufig'],
        answer: 1,
        explain: 'Evident bedeutet „klar ersichtlich“ oder „offensichtlich“.'
      },
      {
        q: 'Welcher Fachbegriff bezeichnet die Lehre von der Bedeutung sprachlicher Zeichen?',
        options: ['Syntax', 'Rhetorik', 'Semantik', 'Phonetik'],
        answer: 2,
        explain: 'Semantik ist die Lehre von der Bedeutung. Syntax beschreibt den Satzbau, Phonetik die Laute, Rhetorik die Kunst der Rede.'
      }
    ]
  },
  {
    id: 'zahlen',
    title: 'Zahlenjongleur',
    subtitle: 'Zahlen & Logik',
    description: 'Reihen, Rechenkniffe und kleine Denkfallen – ganz ohne Taschenrechner.',
    icon: 'calculator',
    accent: 'orange',
    minutes: 4,
    timer: 0,
    questions: [
      {
        q: 'Welche Zahl folgt? 2, 6, 12, 20, 30, …',
        options: ['36', '40', '42', '44'],
        answer: 2,
        explain: 'Die Abstände wachsen: +4, +6, +8, +10. Der nächste Schritt ist +12. Also: 30 + 12 = 42.'
      },
      {
        q: 'Welche Zahl folgt? 81, 27, 9, 3, …',
        options: ['0', '1', '2', '3'],
        answer: 1,
        explain: 'Jede Zahl wird durch 3 geteilt: 81 → 27 → 9 → 3 → 1.'
      },
      {
        q: 'Welche Zahl folgt? 3, 6, 12, 24, …',
        options: ['30', '36', '42', '48'],
        answer: 3,
        explain: 'Jede Zahl ist doppelt so groß wie die vorherige. 24 × 2 = 48.'
      },
      {
        q: 'Welche Zahl folgt? 1, 4, 9, 16, 25, …',
        options: ['30', '32', '36', '49'],
        answer: 2,
        explain: 'Das sind die Quadratzahlen: 1², 2², 3², 4², 5². Als Nächstes kommt 6² = 36.'
      },
      {
        q: 'Welche Zahl folgt? 5, 8, 14, 26, 50, …',
        options: ['74', '88', '96', '98'],
        answer: 3,
        explain: 'Die Regel lautet: verdoppeln und 2 abziehen. 50 × 2 − 2 = 98.'
      },
      {
        q: 'Welche Zahl folgt? 2, 3, 5, 8, 13, 21, …',
        options: ['29', '32', '34', '42'],
        answer: 2,
        explain: 'Jede Zahl ist die Summe der beiden Vorgänger (Fibonacci-Folge): 13 + 21 = 34.'
      },
      {
        q: 'Ein Vater ist 30 Jahre älter als seine Tochter. In 10 Jahren ist er doppelt so alt wie sie. Wie alt ist die Tochter heute?',
        options: ['10 Jahre', '15 Jahre', '20 Jahre', '25 Jahre'],
        answer: 2,
        explain: 'Heute ist die Tochter x und der Vater x + 30. In 10 Jahren gilt: x + 40 = 2 · (x + 10). Aufgelöst ergibt das x = 20. Zur Probe: Tochter 20, Vater 50; in 10 Jahren 30 und 60.'
      },
      {
        q: 'In einer Tasche sind 5 rote und 3 blaue Kugeln. Wie viele Kugeln musst du mindestens ziehen, um sicher zwei gleiche Farben zu haben?',
        options: ['2', '3', '4', '6'],
        answer: 1,
        explain: 'Es gibt nur zwei Farben. Nach zwei Zügen könnten die Kugeln verschiedenfarbig sein. Die dritte Kugel muss dann zu einer der beiden passen – also 3.'
      }
    ]
  },
  {
    id: 'natur',
    title: 'Entdeckerfieber',
    subtitle: 'Natur & Technik',
    description: 'Körper, Kosmos, Atome: Wie gut kennst du die Regeln der Welt?',
    icon: 'flask',
    accent: 'blue',
    minutes: 3,
    timer: 0,
    questions: [
      {
        q: 'Welches Organ produziert Insulin?',
        options: ['Leber', 'Bauchspeicheldrüse', 'Niere', 'Schilddrüse'],
        answer: 1,
        explain: 'Insulin entsteht in den Beta-Zellen der Bauchspeicheldrüse. Es senkt den Blutzuckerspiegel.'
      },
      {
        q: 'Wie schnell bewegt sich Licht im Vakuum ungefähr?',
        options: ['300 km/s', '3.000 km/s', '30.000 km/s', '300.000 km/s'],
        answer: 3,
        explain: 'Licht ist im Vakuum rund 300.000 Kilometer pro Sekunde schnell – etwa 1,08 Milliarden km/h.'
      },
      {
        q: 'Welches ist das härteste natürliche Mineral?',
        options: ['Quarz', 'Granit', 'Diamant', 'Korund'],
        answer: 2,
        explain: 'Diamant erreicht Härte 10 auf der Mohs-Skala. Korund kommt auf 9, Quarz auf 7. Granit ist übrigens ein Gestein, kein Mineral.'
      },
      {
        q: 'Wie viele Knochen hat ein erwachsener Mensch ungefähr?',
        options: ['106', '156', '206', '306'],
        answer: 2,
        explain: 'Ein erwachsener Mensch hat 206 Knochen. Babys haben mehr, weil einige Knochen später zusammenwachsen.'
      },
      {
        q: 'Was misst die Einheit Hertz?',
        options: ['die Frequenz', 'die elektrische Spannung', 'die Energie', 'den Druck'],
        answer: 0,
        explain: 'Ein Hertz bedeutet eine Schwingung pro Sekunde. Die Einheit beschreibt also die Frequenz.'
      },
      {
        q: 'Welches Teilchen trägt in einem Atom eine negative Ladung?',
        options: ['Proton', 'Neutron', 'Elektron', 'Photon'],
        answer: 2,
        explain: 'Elektronen sind negativ geladen. Protonen sind positiv, Neutronen neutral, Photonen sind Lichtteilchen.'
      },
      {
        q: 'Welches Gas macht den größten Teil der Erdatmosphäre aus?',
        options: ['Sauerstoff', 'Stickstoff', 'Kohlenstoffdioxid', 'Argon'],
        answer: 1,
        explain: 'Stickstoff macht etwa 78 Prozent der Luft aus. Sauerstoff folgt mit rund 21 Prozent.'
      },
      {
        q: 'Welcher Vorgang beschreibt die Photosynthese am besten?',
        options: [
          'Pflanzen wandeln Lichtenergie in chemische Energie um.',
          'Pflanzen verbrennen Zucker mit Sauerstoff.',
          'Pflanzen nehmen Nährstoffe aus dem Boden auf.',
          'Pflanzen geben gespeicherte Wärme an die Luft ab.'
        ],
        answer: 0,
        explain: 'Bei der Photosynthese nutzen Pflanzen Licht, Wasser und Kohlenstoffdioxid, um Zucker und Sauerstoff zu bilden. Lichtenergie wird so in chemische Energie umgewandelt.'
      }
    ]
  },
  {
    id: 'welt',
    title: 'Weltreise',
    subtitle: 'Welt & Geografie',
    description: 'Hauptstädte, Flüsse, Rekorde: eine kleine Rundreise über den Globus.',
    icon: 'globe',
    accent: 'yellow',
    minutes: 3,
    timer: 0,
    questions: [
      {
        q: 'Wie heißt die Hauptstadt von Australien?',
        options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
        answer: 2,
        explain: 'Canberra ist die Hauptstadt Australiens. Sydney und Melbourne sind deutlich größer, aber nicht die Hauptstadt.'
      },
      {
        q: 'Welcher Fluss ist der längste Afrikas?',
        options: ['Kongo', 'Nil', 'Niger', 'Sambesi'],
        answer: 1,
        explain: 'Der Nil ist mit rund 6.650 Kilometern der längste Fluss Afrikas. Der Kongo folgt mit etwa 4.700 Kilometern.'
      },
      {
        q: 'Welches Land hat derzeit die meisten Einwohner?',
        options: ['China', 'Indien', 'USA', 'Indonesien'],
        answer: 1,
        explain: 'Indien hat seit 2023 mehr Einwohner als China und ist damit das bevölkerungsreichste Land der Erde.'
      },
      {
        q: 'Welcher Berg ist der höchste der Erde?',
        options: ['K2', 'Kilimandscharo', 'Mount Everest', 'Mont Blanc'],
        answer: 2,
        explain: 'Der Mount Everest ist mit 8.849 Metern der höchste Berg über dem Meeresspiegel.'
      },
      {
        q: 'Durch welches Land fließt der Amazonas überwiegend?',
        options: ['Peru', 'Kolumbien', 'Brasilien', 'Venezuela'],
        answer: 2,
        explain: 'Der größte Teil des Amazonas liegt in Brasilien. Er entspringt in Peru und mündet in den Atlantik.'
      },
      {
        q: 'Welche Meerenge trennt Europa und Afrika?',
        options: ['Straße von Gibraltar', 'Bosporus', 'Dardanellen', 'Straße von Messina'],
        answer: 0,
        explain: 'Die Straße von Gibraltar liegt zwischen Spanien und Marokko und verbindet Atlantik und Mittelmeer.'
      },
      {
        q: 'Welcher See ist der tiefste der Erde?',
        options: ['Kaspisches Meer', 'Victoriasee', 'Baikalsee', 'Oberer See'],
        answer: 2,
        explain: 'Der Baikalsee in Sibirien ist bis zu 1.642 Meter tief. Das Kaspische Meer ist zwar größer, aber mit gut 1.000 Metern nicht so tief.'
      },
      {
        q: 'Welche Stadt liegt am Bosporus und gehört teils zu Europa, teils zu Asien?',
        options: ['Athen', 'Kairo', 'Beirut', 'Istanbul'],
        answer: 3,
        explain: 'Istanbul liegt auf beiden Seiten des Bosporus. Der Wasserweg trennt hier Europa von Asien.'
      }
    ]
  },
  {
    id: 'tempo',
    title: 'Kopfsprint',
    subtitle: 'Kopfrechnen auf Zeit',
    description: 'Zehn kurze Rechnungen, 15 Sekunden pro Frage. Fit im Kopf?',
    icon: 'bolt',
    accent: 'coral',
    minutes: 3,
    timer: 15,
    questions: [
      {
        q: '17 × 6 = ?',
        options: ['92', '96', '102', '112'],
        answer: 2,
        explain: '17 × 6 = (10 × 6) + (7 × 6) = 60 + 42 = 102.'
      },
      {
        q: '144 ÷ 12 = ?',
        options: ['10', '11', '12', '14'],
        answer: 2,
        explain: '12 × 12 = 144. Also ist 144 ÷ 12 = 12.'
      },
      {
        q: '25 % von 84 = ?',
        options: ['16', '21', '24', '28'],
        answer: 1,
        explain: '25 % sind ein Viertel. 84 ÷ 4 = 21.'
      },
      {
        q: '15² = ?',
        options: ['215', '225', '235', '250'],
        answer: 1,
        explain: '15 × 15 = 225. Mit der Endziffer-5-Regel: 1 × 2 = 2, dahinter 25 → 225.'
      },
      {
        q: '0,2 × 0,5 = ?',
        options: ['0,01', '0,1', '0,25', '1'],
        answer: 1,
        explain: '0,2 ist ein Fünftel. Ein Fünftel von 0,5 ist 0,1.'
      },
      {
        q: '48 + 37 − 19 = ?',
        options: ['56', '64', '66', '68'],
        answer: 2,
        explain: '48 + 37 = 85. Dann 85 − 19 = 66.'
      },
      {
        q: '3/5 von 45 = ?',
        options: ['18', '24', '27', '30'],
        answer: 2,
        explain: '45 ÷ 5 = 9. Drei Fünftel sind 3 × 9 = 27.'
      },
      {
        q: '12,5 % von 64 = ?',
        options: ['6', '8', '10', '12'],
        answer: 1,
        explain: '12,5 % sind ein Achtel. 64 ÷ 8 = 8.'
      },
      {
        q: '9 × 8 − 6 × 7 = ?',
        options: ['24', '30', '36', '42'],
        answer: 1,
        explain: 'Punkt vor Strich: 9 × 8 = 72 und 6 × 7 = 42. Dann 72 − 42 = 30.'
      },
      {
        q: '7/8 + 5/8 = ?',
        options: ['1,25', '1,5', '1,75', '2'],
        answer: 1,
        explain: 'Gleicher Nenner, also Zähler addieren: 7/8 + 5/8 = 12/8. Gekürzt sind das 3/2, also 1,5.'
      }
    ]
  }
];

export const QUIZ_BY_ID = Object.fromEntries(QUIZZES.map((quiz) => [quiz.id, quiz]));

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
