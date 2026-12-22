// Kopfraum quiz pool – part 1: the six original themes, each expanded to a larger pool.
// Questions and explanations are original to Kopfraum. Rounds draw from these pools at random.

export const CORE_QUIZZES = [
  {
    id: 'allgemein',
    title: 'Bunt gemischt',
    subtitle: 'Allgemeinwissen',
    description: 'Die Klassiker unter den Quizfragen – von Chemie bis Weltgeschichte.',
    icon: 'sparkles',
    accent: 'lime',
    minutes: 3,
    timer: 0,
    roundSize: 8,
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
      },
      {
        q: 'Welche Einheit misst die elektrische Spannung?',
        options: ['Volt', 'Ampere', 'Watt', 'Ohm'],
        answer: 0,
        explain: 'Die Spannung wird in Volt gemessen. Ampere steht für die Stromstärke, Watt für die Leistung und Ohm für den Widerstand.'
      },
      {
        q: 'Wer malte das Porträt der „Mona Lisa“?',
        options: ['Michelangelo', 'Raffael', 'Leonardo da Vinci', 'Vincent van Gogh'],
        answer: 2,
        explain: 'Leonardo da Vinci malte die „Mona Lisa“ Anfang des 16. Jahrhunderts. Das Bild hängt heute im Louvre in Paris.'
      },
      {
        q: 'Welches ist das kleinste Land der Welt nach Fläche?',
        options: ['Monaco', 'Vatikanstadt', 'San Marino', 'Liechtenstein'],
        answer: 1,
        explain: 'Vatikanstadt ist mit rund 0,44 Quadratkilometern das kleinste Land der Welt. Monaco folgt auf Platz zwei.'
      },
      {
        q: 'Wie viele Saiten hat eine klassische Geige?',
        options: ['Vier', 'Fünf', 'Sechs', 'Sieben'],
        answer: 0,
        explain: 'Eine Geige hat vier Saiten: G, D, A und E. Bei einer fünfsaitigen Geige handelt es sich um eine Sonderform.'
      },
      {
        q: 'Welche Farbe entsteht, wenn man Blau und Gelb mischt?',
        options: ['Orange', 'Violett', 'Grün', 'Braun'],
        answer: 2,
        explain: 'Beim Mischen von Farben ergibt Blau plus Gelb ein Grün. Orange entsteht aus Rot und Gelb, Violett aus Rot und Blau.'
      },
      {
        q: 'Welcher Vogel schwimmt, kann aber nicht fliegen und lebt in der Antarktis?',
        options: ['Pinguin', 'Albatros', 'Strauß', 'Möwe'],
        answer: 0,
        explain: 'Pinguine leben vor allem auf der Südhalbkugel; mehrere Arten sind in der Antarktis heimisch. Sie schwimmen geschickt, können aber nicht fliegen.'
      },
      {
        q: 'Wie viele Zähne hat ein erwachsener Mensch normalerweise, einschließlich der Weisheitszähne?',
        options: ['28', '30', '32', '34'],
        answer: 2,
        explain: 'Ein vollständiges Erwachsenengebiss hat 32 Zähne: je 16 im Ober- und Unterkiefer. Ohne die vier Weisheitszähne sind es 28.'
      },
      {
        q: 'Welches Metall ist bei Raumtemperatur flüssig?',
        options: ['Eisen', 'Aluminium', 'Quecksilber', 'Zinn'],
        answer: 2,
        explain: 'Quecksilber ist das einzige Metall, das bei Zimmertemperatur flüssig ist. Deshalb wurde es früher in Thermometern verwendet.'
      },
      {
        q: 'Welche Sprache wird in Brasilien gesprochen?',
        options: ['Spanisch', 'Portugiesisch', 'Französisch', 'Englisch'],
        answer: 1,
        explain: 'Brasilien war eine portugiesische Kolonie. Deshalb ist Portugiesisch die Amtssprache – anders als im spanischsprachigen übrigen Südamerika.'
      },
      {
        q: 'Wer schrieb die Tragödie „Faust“?',
        options: ['Friedrich Schiller', 'Johann Wolfgang von Goethe', 'William Shakespeare', 'Heinrich Heine'],
        answer: 1,
        explain: 'Johann Wolfgang von Goethe schrieb „Faust“. Der erste Teil erschien 1808, der zweite Teil 1832 – kurz nach Goethes Tod.'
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
    roundSize: 8,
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
      },
      {
        q: 'Was bedeutet „prokrastinieren“?',
        options: ['etwas aufschieben', 'etwas beschleunigen', 'etwas zerreden', 'etwas vergessen'],
        answer: 0,
        explain: 'Prokrastinieren heißt, wichtige Aufgaben immer wieder aufzuschieben – oft zugunsten angenehmerer Tätigkeiten.'
      },
      {
        q: 'Was bedeutet „kryptisch“?',
        options: ['sehr laut', 'rätselhaft und schwer verständlich', 'übertrieben freundlich', 'feierlich'],
        answer: 1,
        explain: 'Kryptisch bedeutet rätselhaft oder dunkel. Eine kryptische Nachricht lässt sich kaum entschlüsseln.'
      },
      {
        q: 'Was ist ein Antonym?',
        options: ['ein Wort mit gleicher Bedeutung', 'ein Gegenwort', 'ein Oberbegriff', 'ein Lautzeichen'],
        answer: 1,
        explain: 'Ein Antonym ist das Gegenteil eines Wortes: hell und dunkel, alt und jung. Gleichbedeutende Wörter heißen Synonyme.'
      },
      {
        q: 'Was bedeutet „lakonisch“?',
        options: ['kurz und knapp', 'ausführlich und lebhaft', 'unhöflich und grob', 'unklar und schwammig'],
        answer: 0,
        explain: 'Lakonisch bedeutet kurz angebunden, knapp und trocken – oft mit einem Hauch von Humor. Der Ausdruck geht auf die sparsame Sprechweise in Sparta (Lakonien) zurück.'
      },
      {
        q: 'Was bedeutet „diskurieren“?',
        options: ['laut widersprechen', 'ausgiebig erörtern', 'etwas aufschreiben', 'einen Streit beenden'],
        answer: 1,
        explain: 'Diskurieren heißt, ein Thema gründlich zu besprechen und verschiedene Standpunkte zu erörtern.'
      },
      {
        q: 'Welches Wort passt nicht in die Reihe: Apfel, Birne, Kirsche, Karotte?',
        options: ['Apfel', 'Birne', 'Kirsche', 'Karotte'],
        answer: 3,
        explain: 'Apfel, Birne und Kirsche sind Obst. Die Karotte ist ein Wurzelgemüse und passt deshalb nicht in die Reihe.'
      },
      {
        q: 'Was bedeutet „dezidiert“?',
        options: ['entschieden und bestimmt', 'zögerlich', 'geheim', 'gleichgültig'],
        answer: 0,
        explain: 'Dezidiert heißt bestimmt, nachdrücklich und klar Stellung beziehend – etwa eine dezidierte Meinung.'
      },
      {
        q: 'Was bedeutet „minutiös“?',
        options: ['eilig und oberflächlich', 'sehr sorgfältig und genau', 'kleinlich und geizig', 'winzig klein'],
        answer: 1,
        explain: 'Minutiös bedeutet bis ins kleinste Detail genau und sorgfältig. Trotz der Ähnlichkeit zu „Minute“ hat es nichts mit Eile zu tun.'
      },
      {
        q: 'Welcher Begriff bezeichnet die Lehre vom Satzbau?',
        options: ['Syntax', 'Semantik', 'Orthografie', 'Etymologie'],
        answer: 0,
        explain: 'Die Syntax untersucht, wie Wörter zu Sätzen zusammengesetzt werden. Semantik ist die Bedeutungslehre, Orthografie die Rechtschreibung, Etymologie die Herkunftslehre.'
      },
      {
        q: 'Was bedeutet „redundant“?',
        options: ['überflüssig, weil doppelt vorhanden', 'notwendig und unverzichtbar', 'widersprüchlich', 'sehr knapp'],
        answer: 0,
        explain: 'Redundant heißt doppelt oder überflüssig. Eine redundante Information wurde bereits an anderer Stelle gesagt.'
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
    roundSize: 8,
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
      },
      {
        q: 'Welche Zahl folgt? 100 · 50 · 25 · 12,5 · …',
        options: ['5', '6', '6,25', '7,5'],
        answer: 2,
        explain: 'Jede Zahl ist die Hälfte der vorherigen. Die Hälfte von 12,5 ist 6,25.'
      },
      {
        q: 'Welche Zahl folgt? 1, 3, 6, 10, 15, …',
        options: ['18', '20', '21', '25'],
        answer: 2,
        explain: 'Die Abstände sind 2, 3, 4, 5. Als Nächstes kommt +6: 15 + 6 = 21. Diese Zahlen heißen Dreieckszahlen.'
      },
      {
        q: 'Welche Zahl folgt? 2, 5, 10, 17, 26, …',
        options: ['35', '36', '37', '40'],
        answer: 2,
        explain: 'Die Abstände sind 3, 5, 7, 9 – also die ungeraden Zahlen. Der nächste Abstand ist 11: 26 + 11 = 37.'
      },
      {
        q: 'Zwei Zahlen ergeben zusammen 20. Ihre Differenz beträgt 6. Wie groß ist die größere Zahl?',
        options: ['12', '13', '14', '16'],
        answer: 1,
        explain: 'Die kleinere Zahl ist x, die größere x + 6. Also gilt x + x + 6 = 20, daraus folgt 2x = 14 und x = 7. Die größere Zahl ist 13. Probe: 13 + 7 = 20 und 13 − 7 = 6.'
      },
      {
        q: 'Wie viele Minuten sind 0,75 Stunden?',
        options: ['35 Minuten', '40 Minuten', '45 Minuten', '50 Minuten'],
        answer: 2,
        explain: 'Eine Stunde hat 60 Minuten. Dreiviertel davon sind 60 × 0,75 = 45 Minuten.'
      },
      {
        q: 'Wie viel sind 20 % von 250?',
        options: ['25', '40', '50', '75'],
        answer: 2,
        explain: '10 % von 250 sind 25. 20 % sind das Doppelte, also 50.'
      },
      {
        q: 'Welche Zahl folgt? 31, 28, 31, 30, 31, 30, 31, … (kein Schaltjahr)',
        options: ['28', '29', '30', '31'],
        answer: 3,
        explain: 'Das sind die Tage der Monate ab Januar: Januar 31, Februar 28, März 31, April 30, Mai 31, Juni 30, Juli 31. Als Nächstes kommt der August mit 31 Tagen.'
      },
      {
        q: 'Ein Zug fährt 180 Kilometer in 2 Stunden. Wie schnell ist er im Durchschnitt?',
        options: ['60 km/h', '80 km/h', '90 km/h', '120 km/h'],
        answer: 2,
        explain: 'Geschwindigkeit ist Strecke geteilt durch Zeit: 180 ÷ 2 = 90 km/h.'
      },
      {
        q: 'Drei Freunde teilen sich 4 Pizzen gleichmäßig. Wie viel Pizza bekommt jeder?',
        options: ['1 1/4 Pizzen', '1 1/3 Pizzen', '1 1/2 Pizzen', '1 3/4 Pizzen'],
        answer: 1,
        explain: 'Vier Pizzen durch drei Personen: 4 ÷ 3 = 1 1/3. Jeder bekommt also eine ganze Pizza und ein Drittel der vierten.'
      },
      {
        q: 'Welcher Bruch ist größer: 2/3 oder 3/5?',
        options: ['2/3', '3/5', 'Beide sind gleich groß', 'Das lässt sich nicht vergleichen'],
        answer: 0,
        explain: 'Auf den Hauptnenner 15 gebracht: 2/3 = 10/15 und 3/5 = 9/15. Also ist 2/3 größer. Als Dezimalzahlen: 0,667 gegen 0,6.'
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
    roundSize: 8,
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
      },
      {
        q: 'Welcher Planet im Sonnensystem ist für seine auffälligen Ringe bekannt?',
        options: ['Mars', 'Jupiter', 'Saturn', 'Neptun'],
        answer: 2,
        explain: 'Der Saturn hat das auffälligste Ringsystem. Auch Jupiter, Uranus und Neptun besitzen Ringe, sie sind aber viel schwächer.'
      },
      {
        q: 'Wie heißt der Übergang von flüssigem Wasser zu Wasserdampf?',
        options: ['Kondensation', 'Verdampfung', 'Gefrieren', 'Schmelzen'],
        answer: 1,
        explain: 'Beim Verdampfen geht Wasser vom flüssigen in den gasförmigen Zustand über. Umgekehrt wird aus Dampf beim Kondensieren wieder Flüssigkeit.'
      },
      {
        q: 'Welche Blutgefäße führen Blut in der Regel vom Herzen weg?',
        options: ['Venen', 'Arterien', 'Kapillaren', 'Lymphgefäße'],
        answer: 1,
        explain: 'Arterien transportieren Blut vom Herzen in den Körper. Venen führen es zurück zum Herzen, Kapillaren sind die feinsten Gefäße.'
      },
      {
        q: 'Welches Element hat das chemische Symbol O?',
        options: ['Gold', 'Osmium', 'Sauerstoff', 'Silber'],
        answer: 2,
        explain: 'O steht für Sauerstoff (lateinisch oxygenium). Gold ist Au, Osmium Os und Silber Ag.'
      },
      {
        q: 'Wie lautet die chemische Formel von Wasser?',
        options: ['CO₂', 'H₂O', 'O₂', 'H₂O₂'],
        answer: 1,
        explain: 'Ein Wassermolekül besteht aus zwei Wasserstoffatomen und einem Sauerstoffatom: H₂O. H₂O₂ ist Wasserstoffperoxid.'
      },
      {
        q: 'Welche Kraft hält die Planeten auf ihren Bahnen um die Sonne?',
        options: ['Magnetismus', 'Reibung', 'Gravitation', 'Auftrieb'],
        answer: 2,
        explain: 'Die Gravitation – die Schwerkraft – zieht die Planeten zur Sonne und krümmt ihre Bahnen. Magnete spielen dabei keine Rolle.'
      },
      {
        q: 'Welches Sinnesorgan enthält die Gleichgewichtsorgane?',
        options: ['Auge', 'Innenohr', 'Nase', 'Haut'],
        answer: 1,
        explain: 'Im Innenohr liegen die Bogengänge und die Gleichgewichtsorgane. Sie melden dem Gehirn, wie der Kopf geneigt und beschleunigt wird.'
      },
      {
        q: 'Wie nennt man Tiere, die ihre Körpertemperatur nicht selbst regeln können und deshalb von der Umgebung abhängen?',
        options: ['wechselwarm', 'gleichwarm', 'winterfest', 'wasserlebend'],
        answer: 0,
        explain: 'Wechselwarme Tiere wie Fische, Amphibien und Reptilien nehmen die Temperatur ihrer Umgebung an. Gleichwarme Tiere wie Vögel und Säugetiere halten ihre Temperatur selbst stabil.'
      },
      {
        q: 'Welcher dieser Stoffe leitet bei Raumtemperatur den elektrischen Strom am besten?',
        options: ['Glas', 'trockenes Holz', 'Kupfer', 'destilliertes Wasser'],
        answer: 2,
        explain: 'Kupfer ist ein sehr guter Leiter und wird deshalb für Kabel verwendet. Glas, Holz und destilliertes Wasser leiten elektrischen Strom kaum.'
      },
      {
        q: 'Welche Schicht der Erde liegt direkt unter der Erdkruste?',
        options: ['der Erdmantel', 'der äußere Erdkern', 'der innere Erdkern', 'die Atmosphäre'],
        answer: 0,
        explain: 'Unter der dünnen Erdkruste folgt der Erdmantel aus zähflüssigem Gestein. Darunter liegen der äußere und der innere Erdkern.'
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
    roundSize: 8,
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
      },
      {
        q: 'Welche heiße Wüste ist die größte der Welt?',
        options: ['Gobi', 'Sahara', 'Kalahari', 'Atacama'],
        answer: 1,
        explain: 'Die Sahara in Nordafrika ist mit rund 9 Millionen Quadratkilometern die größte heiße Wüste. Die größte Wüste insgesamt ist die Antarktis.'
      },
      {
        q: 'Welches Land ist flächenmäßig das größte der Welt?',
        options: ['Kanada', 'China', 'Russland', 'USA'],
        answer: 2,
        explain: 'Russland ist mit rund 17 Millionen Quadratkilometern das größte Land der Erde. Kanada folgt auf Platz zwei.'
      },
      {
        q: 'Wie heißt die Hauptstadt von Kanada?',
        options: ['Toronto', 'Vancouver', 'Ottawa', 'Montreal'],
        answer: 2,
        explain: 'Ottawa ist die Hauptstadt Kanadas. Toronto und Montreal sind größer, liegen aber nicht an der Spitze der Verwaltung.'
      },
      {
        q: 'Welcher Kontinent ist der kleinste?',
        options: ['Europa', 'Australien', 'Antarktis', 'Südamerika'],
        answer: 1,
        explain: 'Australien ist mit rund 7,7 Millionen Quadratkilometern der kleinste Kontinent. Die Antarktis ist größer, Europa ebenfalls.'
      },
      {
        q: 'Welches Gebirge gilt traditionell als Grenze zwischen Europa und Asien?',
        options: ['Ural', 'Alpen', 'Anden', 'Atlas'],
        answer: 0,
        explain: 'Der Ural in Russland trennt Europa von Asien. Die Alpen liegen in Europa, die Anden in Südamerika, der Atlas in Nordafrika.'
      },
      {
        q: 'Welcher Ozean ist der größte?',
        options: ['Atlantischer Ozean', 'Indischer Ozean', 'Pazifischer Ozean', 'Arktischer Ozean'],
        answer: 2,
        explain: 'Der Pazifische Ozean ist der größte und tiefste Ozean. Er bedeckt etwa ein Drittel der Erdoberfläche.'
      },
      {
        q: 'In welchem Land liegen die Ruinen von Machu Picchu?',
        options: ['Mexiko', 'Peru', 'Bolivien', 'Chile'],
        answer: 1,
        explain: 'Machu Picchu liegt in den Anden Perus und stammt von den Inka. Es wurde im 15. Jahrhundert erbaut.'
      },
      {
        q: 'Wie viele Menschen leben ungefähr auf der Erde?',
        options: ['rund 4 Milliarden', 'rund 6 Milliarden', 'rund 8 Milliarden', 'rund 11 Milliarden'],
        answer: 2,
        explain: 'Seit 2022 leben mehr als 8 Milliarden Menschen auf der Erde. Die Zahl wächst weiter, aber langsamer als früher.'
      },
      {
        q: 'Welche Farbe hat der Kreis auf der japanischen Flagge?',
        options: ['Rot', 'Blau', 'Gelb', 'Schwarz'],
        answer: 0,
        explain: 'Die Flagge Japans ist weiß mit einem roten Kreis in der Mitte. Der Kreis steht für die Sonne.'
      },
      {
        q: 'Welcher Fluss fließt durch London?',
        options: ['Themse', 'Seine', 'Donau', 'Tiber'],
        answer: 0,
        explain: 'London liegt an der Themse. Die Seine fließt durch Paris, der Tiber durch Rom.'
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
    roundSize: 10,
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
      },
      {
        q: '13 × 7 = ?',
        options: ['84', '91', '98', '101'],
        answer: 1,
        explain: '13 × 7 = (10 × 7) + (3 × 7) = 70 + 21 = 91.'
      },
      {
        q: '96 ÷ 8 = ?',
        options: ['10', '11', '12', '14'],
        answer: 2,
        explain: '8 × 12 = 96. Also ist 96 ÷ 8 = 12.'
      },
      {
        q: '20 % von 150 = ?',
        options: ['20', '25', '30', '35'],
        answer: 2,
        explain: '10 % von 150 sind 15. 20 % sind das Doppelte: 30.'
      },
      {
        q: '14² = ?',
        options: ['186', '194', '196', '204'],
        answer: 2,
        explain: '14 × 14 = 14 × 10 + 14 × 4 = 140 + 56 = 196.'
      },
      {
        q: '60 − 7 × 6 = ?',
        options: ['18', '24', '28', '318'],
        answer: 0,
        explain: 'Punkt vor Strich: erst 7 × 6 = 42, dann 60 − 42 = 18.'
      },
      {
        q: '1/4 + 1/2 = ?',
        options: ['0,5', '0,6', '0,75', '1,25'],
        answer: 2,
        explain: '1/2 sind 2/4. Zusammen mit 1/4 ergibt das 3/4, also 0,75.'
      },
      {
        q: '0,25 × 8 = ?',
        options: ['1', '2', '2,5', '4'],
        answer: 1,
        explain: '0,25 ist ein Viertel. Ein Viertel von 8 ist 2.'
      },
      {
        q: '7 × 9 + 11 = ?',
        options: ['70', '74', '76', '84'],
        answer: 1,
        explain: 'Punkt vor Strich: 7 × 9 = 63. Dann 63 + 11 = 74.'
      },
      {
        q: '35 % von 200 = ?',
        options: ['60', '65', '70', '75'],
        answer: 2,
        explain: '10 % von 200 sind 20, also 30 % = 60. 5 % sind 10. Zusammen: 60 + 10 = 70.'
      },
      {
        q: '1000 − 375 = ?',
        options: ['615', '625', '635', '675'],
        answer: 1,
        explain: '1000 − 300 = 700, dann 700 − 75 = 625. Oder: 375 + 625 = 1000.'
      },
      {
        q: '18 ÷ 3 × 4 = ?',
        options: ['1,5', '12', '24', '36'],
        answer: 2,
        explain: 'Division und Multiplikation sind gleichrangig, also von links nach rechts: erst 18 ÷ 3 = 6, dann 6 × 4 = 24.'
      },
      {
        q: '2,5 × 4 = ?',
        options: ['8', '9', '10', '12,5'],
        answer: 2,
        explain: '2 × 4 = 8 und 0,5 × 4 = 2. Zusammen ergibt das 10.'
      },
      {
        q: '240 ÷ 6 = ?',
        options: ['30', '36', '40', '48'],
        answer: 2,
        explain: '24 ÷ 6 = 4. Also ist 240 ÷ 6 = 40.'
      },
      {
        q: '11 × 12 = ?',
        options: ['121', '126', '132', '144'],
        answer: 2,
        explain: '11 × 12 = (10 × 12) + (1 × 12) = 120 + 12 = 132.'
      }
    ]
  }
];
