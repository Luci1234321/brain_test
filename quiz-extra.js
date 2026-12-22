// Kopfraum quiz pool – part 2: four additional themes.
// Questions and explanations are original to Kopfraum.

export const EXTRA_QUIZZES = [
  {
    id: 'geschichte',
    title: 'Zeitreise',
    subtitle: 'Geschichte',
    description: 'Von Rom bis zur Wiedervereinigung: Ereignisse, die die Welt verändert haben.',
    icon: 'landmark',
    accent: 'yellow',
    minutes: 3,
    timer: 0,
    roundSize: 8,
    questions: [
      {
        q: 'In welchem Jahr fiel die Berliner Mauer?',
        options: ['1961', '1975', '1989', '1991'],
        answer: 2,
        explain: 'Am 9. November 1989 wurde die Berliner Mauer geöffnet. 1961 war sie gebaut worden, 1990 folgte die Wiedervereinigung.'
      },
      {
        q: 'Wer war der erste Bundeskanzler der Bundesrepublik Deutschland?',
        options: ['Konrad Adenauer', 'Willy Brandt', 'Helmut Schmidt', 'Ludwig Erhard'],
        answer: 0,
        explain: 'Konrad Adenauer war von 1949 bis 1963 Bundeskanzler. Willy Brandt folgte 1969, Helmut Schmidt 1974.'
      },
      {
        q: 'Welcher römische Feldherr überschritt 49 v. Chr. den Rubikon?',
        options: ['Augustus', 'Julius Caesar', 'Pompeius', 'Nero'],
        answer: 1,
        explain: 'Julius Caesar überschritt 49 v. Chr. mit seinem Heer den Fluss Rubikon und begann damit einen Bürgerkrieg. Daher stammt die Redewendung „den Rubikon überschreiten“.'
      },
      {
        q: 'In welchem Jahr endete der Zweite Weltkrieg in Europa?',
        options: ['1918', '1943', '1945', '1949'],
        answer: 2,
        explain: 'Mit der bedingungslosen Kapitulation Deutschlands am 8. Mai 1945 endete der Zweite Weltkrieg in Europa. In Asien dauerte er bis September 1945.'
      },
      {
        q: 'Welche Revolution begann 1789 mit dem Sturm auf die Bastille?',
        options: ['die Französische Revolution', 'die Amerikanische Revolution', 'die Industrielle Revolution', 'die Oktoberrevolution'],
        answer: 0,
        explain: 'Am 14. Juli 1789 stürmten Pariser die Bastille. Das gilt als Beginn der Französischen Revolution.'
      },
      {
        q: 'Wer entwickelte in Europa den Buchdruck mit beweglichen Metalllettern?',
        options: ['Johannes Gutenberg', 'Galileo Galilei', 'Isaac Newton', 'Leonardo da Vinci'],
        answer: 0,
        explain: 'Johannes Gutenberg druckte um 1450 in Mainz mit beweglichen Metalllettern. Das machte Bücher deutlich günstiger und schneller verfügbar.'
      },
      {
        q: 'Welche Stadt war das Zentrum des Byzantinischen Reiches?',
        options: ['Rom', 'Athen', 'Konstantinopel', 'Alexandria'],
        answer: 2,
        explain: 'Konstantinopel – das heutige Istanbul – war die Hauptstadt des Byzantinischen Reiches. 1453 wurde sie von den Osmanen erobert.'
      },
      {
        q: 'Wer war die erste Frau im Weltraum?',
        options: ['Valentina Tereschkowa', 'Sally Ride', 'Svetlana Sawizkaja', 'Mae Jemison'],
        answer: 0,
        explain: 'Die Sowjetin Valentina Tereschkowa flog 1963 als erste Frau ins All. Sally Ride war 1983 die erste US-Amerikanerin im Weltraum.'
      },
      {
        q: 'In welchem Jahr wurde die Bundesrepublik Deutschland gegründet?',
        options: ['1945', '1948', '1949', '1955'],
        answer: 2,
        explain: 'Die Bundesrepublik Deutschland entstand 1949: Das Grundgesetz trat am 23. Mai in Kraft. Im selben Jahr wurde die DDR gegründet.'
      },
      {
        q: 'Welcher Entdecker erreichte 1492 mit spanischen Schiffen die Karibik?',
        options: ['Christoph Kolumbus', 'Vasco da Gama', 'Ferdinand Magellan', 'James Cook'],
        answer: 0,
        explain: 'Christoph Kolumbus landete 1492 auf einer Insel der Karibik. Bis zu seinem Tod glaubte er, einen Seeweg nach Indien gefunden zu haben.'
      },
      {
        q: 'Wozu wurde die Chinesische Mauer in erster Linie gebaut?',
        options: ['als Schutz vor Angriffen aus dem Norden', 'als Handelsstraße', 'zur Bewässerung der Felder', 'als Grenze zu Indien'],
        answer: 0,
        explain: 'Die Chinesische Mauer sollte das Reich vor Angriffen nomadischer Völker aus dem Norden schützen. Sie wurde über viele Jahrhunderte hinweg gebaut und verstärkt.'
      },
      {
        q: 'Wer krönte sich 1804 zum Kaiser der Franzosen?',
        options: ['Ludwig XIV.', 'Napoleon Bonaparte', 'Robespierre', 'Karl der Große'],
        answer: 1,
        explain: 'Napoleon Bonaparte krönte sich 1804 selbst zum Kaiser. Sein Gesetzbuch, der Code civil, prägte das Recht in vielen Ländern Europas.'
      },
      {
        q: 'Welche Entwicklung löste die Ermordung von Franz Ferdinand im Juni 1914 aus?',
        options: ['den Ersten Weltkrieg', 'den Zweiten Weltkrieg', 'die Französische Revolution', 'die deutsche Wiedervereinigung'],
        answer: 0,
        explain: 'Die Ermordung des österreichischen Thronfolgers in Sarajevo war der Auslöser des Ersten Weltkriegs, der im August 1914 begann.'
      },
      {
        q: 'Welcher Bundeskanzler wurde als „Kanzler der Einheit“ bezeichnet?',
        options: ['Helmut Kohl', 'Gerhard Schröder', 'Konrad Adenauer', 'Willy Brandt'],
        answer: 0,
        explain: 'Helmut Kohl war von 1982 bis 1998 Bundeskanzler und prägte die deutsche Wiedervereinigung 1990. Deshalb wird er „Kanzler der Einheit“ genannt.'
      },
      {
        q: 'In welchem Jahr schlug Martin Luther seine 95 Thesen an?',
        options: ['1492', '1517', '1521', '1546'],
        answer: 1,
        explain: '1517 veröffentlichte Martin Luther seine 95 Thesen gegen den Ablasshandel. Das gilt als Beginn der Reformation.'
      },
      {
        q: 'Welches Reich wurde 1806 aufgelöst, als Franz II. die Kaiserkrone niederlegte?',
        options: ['das Heilige Römische Reich', 'das Deutsche Kaiserreich', 'das Osmanische Reich', 'das Byzantinische Reich'],
        answer: 0,
        explain: '1806 legte Kaiser Franz II. die Krone des Heiligen Römischen Reiches nieder. Das Deutsche Kaiserreich entstand erst 1871.'
      }
    ]
  },
  {
    id: 'kunst',
    title: 'Farbklang',
    subtitle: 'Kunst & Musik',
    description: 'Gemälde, Komponisten, Instrumente: ein Rundgang durch die Welt der Künste.',
    icon: 'palette',
    accent: 'lilac',
    minutes: 3,
    timer: 0,
    roundSize: 8,
    questions: [
      {
        q: 'Wer malte „Die Sternennacht“?',
        options: ['Vincent van Gogh', 'Claude Monet', 'Pablo Picasso', 'Edvard Munch'],
        answer: 0,
        explain: 'Vincent van Gogh malte „Die Sternennacht“ 1889 in einer Nervenheilanstalt in Saint-Rémy. Das Bild hängt heute im Museum of Modern Art in New York.'
      },
      {
        q: 'Welcher Komponist schrieb die Oper „Die Zauberflöte“?',
        options: ['Ludwig van Beethoven', 'Wolfgang Amadeus Mozart', 'Joseph Haydn', 'Johann Sebastian Bach'],
        answer: 1,
        explain: 'Wolfgang Amadeus Mozart komponierte „Die Zauberflöte“. Sie wurde 1791 kurz vor seinem Tod uraufgeführt.'
      },
      {
        q: 'Welche sind die Primärfarben beim Malen?',
        options: ['Rot, Gelb und Blau', 'Rot, Grün und Blau', 'Gelb, Grün und Violett', 'Schwarz, Weiß und Grau'],
        answer: 0,
        explain: 'Als klassische Primärfarben gelten Rot, Gelb und Blau. Aus ihnen lassen sich die meisten anderen Farbtöne mischen.'
      },
      {
        q: 'Welcher Maler schnitt sich einen Teil seines Ohres ab?',
        options: ['Vincent van Gogh', 'Claude Monet', 'Rembrandt', 'Salvador Dalí'],
        answer: 0,
        explain: 'Vincent van Gogh verletzte sich 1888 in Arles am Ohr, nach einem Streit mit Paul Gauguin. Die genauen Umstände sind bis heute umstritten.'
      },
      {
        q: 'Wer komponierte die „Mondscheinsonate“?',
        options: ['Ludwig van Beethoven', 'Franz Schubert', 'Richard Wagner', 'Frédéric Chopin'],
        answer: 0,
        explain: 'Die „Mondscheinsonate“ ist Beethovens Klaviersonate Nr. 14 von 1801. Der Beiname stammt nicht von ihm, sondern von einem Dichter.'
      },
      {
        q: 'In welcher Epoche schufen Leonardo da Vinci und Michelangelo?',
        options: ['im Mittelalter', 'in der Renaissance', 'im Barock', 'in der Romantik'],
        answer: 1,
        explain: 'Leonardo und Michelangelo gehören zur Renaissance. Sie löste im 14. bis 16. Jahrhundert die Wiederentdeckung der antiken Kunst aus.'
      },
      {
        q: 'Wie viele Tasten hat ein Standard-Klavier?',
        options: ['76', '81', '88', '92'],
        answer: 2,
        explain: 'Ein modernes Klavier hat 88 Tasten: 52 weiße und 36 schwarze. Der Tonumfang reicht von A0 bis C8.'
      },
      {
        q: 'Welches dieser Instrumente ist ein Blechblasinstrument?',
        options: ['Trompete', 'Klarinette', 'Querflöte', 'Fagott'],
        answer: 0,
        explain: 'Die Trompete wird aus Blech gefertigt und mit den Lippen angeblasen. Klarinette, Querflöte und Fagott sind Holzblasinstrumente.'
      },
      {
        q: 'Wer malte „Der Schrei“?',
        options: ['Edvard Munch', 'Gustav Klimt', 'Wassily Kandinsky', 'Paul Cézanne'],
        answer: 0,
        explain: 'Der Norweger Edvard Munch schuf „Der Schrei“ 1893. Das Bild zeigt eine verzerrte Figur vor einem blutroten Himmel.'
      },
      {
        q: 'Welcher Komponist schrieb die „Brandenburgischen Konzerte“?',
        options: ['Johann Sebastian Bach', 'Georg Friedrich Händel', 'Antonio Vivaldi', 'Joseph Haydn'],
        answer: 0,
        explain: 'Johann Sebastian Bach schrieb die sechs Brandenburgischen Konzerte zwischen 1718 und 1721 und widmete sie dem Markgrafen von Brandenburg.'
      },
      {
        q: 'Welche Künstlerin ist für ihre Selbstporträts mit Dornenkette und Kolibri bekannt?',
        options: ['Frida Kahlo', 'Georgia O’Keeffe', 'Tamara de Lempicka', 'Paula Modersohn-Becker'],
        answer: 0,
        explain: 'Frida Kahlo malte 1940 ihr „Selbstbildnis mit Dornenkette und Kolibri“. Die mexikanische Künstlerin verarbeitete darin körperlichen Schmerz und ihre Herkunft.'
      },
      {
        q: 'Was bezeichnet der Begriff „Aquarell“?',
        options: ['eine Maltechnik mit wasserlöslichen Farben', 'eine Drucktechnik mit Steinplatten', 'ein Wandgemälde aus Kalkputz', 'eine Skulptur aus Marmor'],
        answer: 0,
        explain: 'Beim Aquarell werden wasserlösliche Farben mit viel Wasser aufgetragen. Der Untergrund – meist Papier – scheint durch die Farbschichten hindurch.'
      },
      {
        q: 'Wer schuf die Deckenfresken der Sixtinischen Kapelle?',
        options: ['Michelangelo', 'Raffael', 'Sandro Botticelli', 'Tizian'],
        answer: 0,
        explain: 'Michelangelo malte die Decke der Sixtinischen Kapelle im Vatikan zwischen 1508 und 1512. Im Zentrum steht die „Erschaffung Adams“.'
      },
      {
        q: 'Welche ist die höchste der vier klassischen Gesangsstimmen?',
        options: ['Sopran', 'Alt', 'Tenor', 'Bass'],
        answer: 0,
        explain: 'Der Sopran ist die höchste Stimmlage. Es folgen Alt, Tenor und Bass, wobei Alt und Sopran meist von Frauen, Tenor und Bass meist von Männern gesungen werden.'
      },
      {
        q: 'Wie viele Saiten hat eine klassische Gitarre?',
        options: ['Vier', 'Fünf', 'Sechs', 'Acht'],
        answer: 2,
        explain: 'Eine klassische Gitarre hat sechs Saiten. Sie sind von der tiefsten zur höchsten Saite auf E, A, D, G, H und E gestimmt.'
      },
      {
        q: 'Welcher Künstler ist für seine Papierschnitt-Collagen und Gemälde tanzender Figuren bekannt?',
        options: ['Henri Matisse', 'Pablo Picasso', 'Claude Monet', 'Wassily Kandinsky'],
        answer: 0,
        explain: 'Henri Matisse, ein Hauptvertreter des Fauvismus, schuf in seinen späten Jahren große Collagen aus bemaltem Papier. In seinen Bildern tauchen immer wieder Tanz und Bewegung auf.'
      }
    ]
  },
  {
    id: 'film',
    title: 'Leinwand',
    subtitle: 'Film & Serien',
    description: 'Regisseure, Klassiker und Zitate: Wie sicher kennst du dich im Kino aus?',
    icon: 'film',
    accent: 'coral',
    minutes: 3,
    timer: 0,
    roundSize: 8,
    questions: [
      {
        q: 'Welcher Regisseur drehte „Titanic“ und „Avatar“?',
        options: ['James Cameron', 'Steven Spielberg', 'Christopher Nolan', 'Quentin Tarantino'],
        answer: 0,
        explain: 'James Cameron drehte „Titanic“ (1997) und „Avatar“ (2009). Beide gehörten lange zu den erfolgreichsten Filmen aller Zeiten.'
      },
      {
        q: 'Welche Filmreihe beginnt mit „Der Stein der Weisen“?',
        options: ['Harry Potter', 'Der Herr der Ringe', 'Die Chroniken von Narnia', 'Star Wars'],
        answer: 0,
        explain: '„Harry Potter und der Stein der Weisen“ von 2001 eröffnet die Filmreihe. „Der Herr der Ringe“ beginnt mit „Die Gefährten“.'
      },
      {
        q: 'Wer spielte die Rolle des Jack in „Titanic“?',
        options: ['Leonardo DiCaprio', 'Brad Pitt', 'Matt Damon', 'Johnny Depp'],
        answer: 0,
        explain: 'Leonardo DiCaprio spielte Jack Dawson an der Seite von Kate Winslet als Rose. Der Film kam 1997 in die Kinos.'
      },
      {
        q: 'Welcher Film gewann 2020 den Oscar als bester Film?',
        options: ['Parasite', 'Joker', '1917', 'Once Upon a Time in Hollywood'],
        answer: 0,
        explain: '„Parasite“ von Bong Joon-ho gewann 2020 als erster nicht englischsprachiger Film den Oscar als bester Film. Er erhielt den Preis für vier Kategorien.'
      },
      {
        q: 'In welcher Filmreihe sagt man „Möge die Macht mit dir sein“?',
        options: ['Star Wars', 'Star Trek', 'Matrix', 'Avatar'],
        answer: 0,
        explain: 'Der Wunsch „Möge die Macht mit dir sein“ stammt aus „Star Wars“. Dort ist die Macht eine alles verbindende Energie.'
      },
      {
        q: 'Welche Schauspielerin spielte Hermione Granger in den Harry-Potter-Filmen?',
        options: ['Emma Watson', 'Emma Stone', 'Emma Thompson', 'Bonnie Wright'],
        answer: 0,
        explain: 'Emma Watson spielte Hermione Granger in allen acht Harry-Potter-Filmen. Ihren ersten Auftritt hatte sie als Kind im Jahr 2001.'
      },
      {
        q: 'Welcher Animationsfilm handelt von einem Clownfisch, der seinen Sohn sucht?',
        options: ['Findet Nemo', 'Die Unglaublichen', 'Oben', 'Ratatouille'],
        answer: 0,
        explain: 'In „Findet Nemo“ von Pixar durchquert der Clownfisch Marlin den Ozean, um seinen Sohn Nemo zu finden. Der Film kam 2003 in die Kinos.'
      },
      {
        q: 'Wer führte bei „Inception“ und „Interstellar“ Regie?',
        options: ['Christopher Nolan', 'Denis Villeneuve', 'Ridley Scott', 'David Fincher'],
        answer: 0,
        explain: 'Christopher Nolan drehte „Inception“ (2010) und „Interstellar“ (2014). Bekannt ist er auch für die „Dark Knight“-Trilogie.'
      },
      {
        q: 'Welcher Schauspieler verkörpert im Marvel-Universum Iron Man?',
        options: ['Robert Downey Jr.', 'Chris Evans', 'Chris Hemsworth', 'Mark Ruffalo'],
        answer: 0,
        explain: 'Robert Downey Jr. spielte Tony Stark alias Iron Man. Chris Evans ist Captain America, Chris Hemsworth Thor.'
      },
      {
        q: 'Was bezeichnet der Begriff „Sequel“?',
        options: ['eine Fortsetzung', 'eine Vorgeschichte', 'eine Neuverfilmung', 'einen Trailer'],
        answer: 0,
        explain: 'Ein Sequel ist die Fortsetzung eines Films. Eine Vorgeschichte heißt Prequel, eine Neuverfilmung Remake.'
      },
      {
        q: 'Welches Studio produzierte „Toy Story“ – den ersten vollständig computeranimierten Spielfilm?',
        options: ['Pixar', 'DreamWorks', 'Illumination', 'Ghibli'],
        answer: 0,
        explain: '„Toy Story“ entstand 1995 bei Pixar zusammen mit Disney. Er war der erste abendfüllende Film, der komplett am Computer animiert wurde.'
      },
      {
        q: 'Welcher Regisseur ist für „Der weiße Hai“, „E.T.“ und „Jurassic Park“ bekannt?',
        options: ['Steven Spielberg', 'George Lucas', 'Martin Scorsese', 'Francis Ford Coppola'],
        answer: 0,
        explain: 'Steven Spielberg drehte alle drei Filme: „Der weiße Hai“ (1975), „E.T.“ (1982) und „Jurassic Park“ (1993).'
      },
      {
        q: 'Welche Filmpreise werden jährlich in Hollywood vergeben?',
        options: ['die Oscars', 'die Grammys', 'die Emmys', 'die Tonys'],
        answer: 0,
        explain: 'Die Oscars sind die Preise der Filmakademie in Hollywood. Grammys werden für Musik vergeben, Emmys für Fernsehen, Tonys für Theater.'
      },
      {
        q: 'Welche Serie beginnt 1983 in der Kleinstadt Hawkins?',
        options: ['Stranger Things', 'Dark', 'The Crown', 'Breaking Bad'],
        answer: 0,
        explain: '„Stranger Things“ spielt ab 1983 in Hawkins und verbindet Mystery mit Anspielungen auf die Achtzigerjahre. „Dark“ spielt in einer deutschen Kleinstadt.'
      }
    ]
  },
  {
    id: 'denken',
    title: 'Querdenker',
    subtitle: 'Logik & Muster',
    description: 'Knobeleien, Schlussfolgerungen und kleine Fallen für den Kopf.',
    icon: 'puzzle',
    accent: 'blue',
    minutes: 3,
    timer: 0,
    roundSize: 8,
    questions: [
      {
        q: 'Alle Rosen sind Blumen. Einige Blumen welken schnell. Folgt daraus zwingend, dass einige Rosen schnell welken?',
        options: ['Ja, das folgt zwingend', 'Nein, das folgt nicht zwingend', 'Nur im Sommer', 'Das ist ein Widerspruch'],
        answer: 1,
        explain: 'Nein. Die Blumen, die schnell welken, müssen keine Rosen sein. Aus „einige Blumen“ lässt sich nicht auf Rosen schließen.'
      },
      {
        q: 'Welche Figur passt nicht in die Reihe: Quadrat, Rechteck, Raute, Kreis?',
        options: ['Quadrat', 'Rechteck', 'Raute', 'Kreis'],
        answer: 3,
        explain: 'Quadrat, Rechteck und Raute sind Vierecke mit vier Ecken und geraden Seiten. Der Kreis hat keine Ecken.'
      },
      {
        q: 'Wenn A größer ist als B und B größer als C, was gilt dann sicher?',
        options: ['A ist größer als C', 'C ist größer als A', 'A und C sind gleich groß', 'Das lässt sich nicht sagen'],
        answer: 0,
        explain: 'Aus A > B und B > C folgt A > C. Diese Regel heißt Transitivität und gilt für jede Größenordnung.'
      },
      {
        q: 'Ein Schäfer hat 17 Schafe. Alle bis auf 8 laufen weg. Wie viele bleiben?',
        options: ['8', '9', '15', '17'],
        answer: 0,
        explain: '„Alle bis auf 8“ bedeutet: 8 bleiben übrig. Die Zahl 17 ist nur eine Falle für schnelles Rechnen.'
      },
      {
        q: 'Welche Zahl folgt? 1, 4, 2, 5, 3, 6, …',
        options: ['4', '5', '7', '8'],
        answer: 0,
        explain: 'Das Muster wechselt: +3, dann −2. Auf die 6 folgt also 6 − 2 = 4.'
      },
      {
        q: 'Ein üblicher Spielwürfel zeigt oben die 1, vorn die 2 und rechts die 3. Welche Zahl liegt unten?',
        options: ['4', '5', '6', '3'],
        answer: 2,
        explain: 'Bei einem Spielwürfel ergeben gegenüberliegende Seiten immer 7. Gegenüber der 1 liegt daher die 6.'
      },
      {
        q: 'Arzt : Krankenhaus = Lehrer : ?',
        options: ['Schule', 'Schüler', 'Buch', 'Tafel'],
        answer: 0,
        explain: 'Ein Arzt arbeitet im Krankenhaus, ein Lehrer arbeitet in der Schule. Gesucht ist der Arbeitsort, nicht die Person oder das Werkzeug.'
      },
      {
        q: 'Du überholst den Zweiten eines Rennens. Auf welchem Platz liegst du jetzt?',
        options: ['Platz 1', 'Platz 2', 'Platz 3', 'Platz 4'],
        answer: 1,
        explain: 'Wenn du den Zweiten überholst, nimmst du seinen Platz ein – du bist jetzt Zweiter. Hinter dir liegt der, den du überholt hast.'
      },
      {
        q: 'Welche Zahl folgt? 3, 7, 15, 31, …',
        options: ['47', '55', '63', '64'],
        answer: 2,
        explain: 'Die Regel lautet: verdoppeln und 1 addieren. 31 × 2 + 1 = 63.'
      },
      {
        q: 'Ein Vater und sein Sohn haben einen Unfall. Im Krankenhaus sagt der Chirurg: „Ich kann nicht operieren, das ist mein Sohn.“ Wer ist der Chirurg?',
        options: ['die Mutter des Jungen', 'der Großvater', 'der Onkel', 'ein Bruder'],
        answer: 0,
        explain: 'Die Chirurgin ist die Mutter des Jungen. Viele denken zuerst an einen Mann, weil sie „Chirurg“ mit einem Mann verbinden – ein klassisches Denkmuster.'
      },
      {
        q: 'Wie viele Monate im Jahr haben 28 Tage?',
        options: ['Nur der Februar', 'Zwei Monate', 'Alle zwölf Monate', 'Sechs Monate'],
        answer: 2,
        explain: 'Jeder Monat hat mindestens 28 Tage, also haben alle zwölf Monate 28 Tage. Der Februar hat sogar nur 28 oder 29.'
      },
      {
        q: 'Welches Zeichen folgt? ○ △ ○ △ ○ …',
        options: ['○', '△', '□', '◇'],
        answer: 1,
        explain: 'Die Reihe wechselt immer zwischen Kreis und Dreieck. Auf den Kreis folgt also das Dreieck.'
      },
      {
        q: 'Zwei Münzen ergeben zusammen 30 Cent. Eine von ihnen ist keine 10-Cent-Münze. Welche Münzen sind es?',
        options: ['10 und 20 Cent', '15 und 15 Cent', '5 und 25 Cent', 'Das ist unmöglich'],
        answer: 0,
        explain: 'Die Münze, die keine 10-Cent-Münze ist, ist die 20-Cent-Münze. Die andere ist sehr wohl eine 10-Cent-Münze. Zusammen: 30 Cent.'
      },
      {
        q: 'Welche Zahl ist kleiner: −7 oder −3?',
        options: ['−7', '−3', 'Beide sind gleich groß', 'Das lässt sich nicht vergleichen'],
        answer: 0,
        explain: 'Auf der Zahlengeraden liegt −7 weiter links als −3. Bei negativen Zahlen ist die mit dem größeren Betrag die kleinere.'
      },
      {
        q: 'Fünf Maschinen stellen in fünf Minuten fünf Teile her. Wie lange brauchen 100 Maschinen für 100 Teile?',
        options: ['5 Minuten', '20 Minuten', '100 Minuten', '500 Minuten'],
        answer: 0,
        explain: 'Jede Maschine stellt in fünf Minuten ein Teil her. 100 Maschinen stellen in derselben Zeit also 100 Teile her – die Zeit bleibt 5 Minuten.'
      },
      {
        q: 'Welcher Buchstabe folgt? A, C, E, G, …',
        options: ['H', 'I', 'J', 'K'],
        answer: 1,
        explain: 'Es werden immer zwei Buchstaben übersprungen: A, (B), C, (D), E, (F), G, (H), I. Also folgt das I.'
      }
    ]
  }
];
