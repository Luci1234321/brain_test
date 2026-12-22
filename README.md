# Kopfraum – Quizzes & IQ-Test

Kopfraum ist eine installierbare Web-App (PWA) auf Deutsch. Sie verbindet zehn kurze Gelegenheits-Quizzes mit großem Fragenpool und Fehlertraining mit einem studienbasierten IQ-Test, der auf einer offenen, empirisch normierten Testbatterie beruht.

## Starten

Voraussetzung: Node.js 20 oder neuer. Es werden keine Pakete installiert.

```bash
npm start
```

Dann `http://127.0.0.1:4173` öffnen.

```bash
npm test
```

führt die Tests für Auswertung, Normumrechnung und Inhaltsprüfung aus (Node-eigener Test-Runner, keine Abhängigkeiten).

## Was die App kann

- **IQ-Test:** 19 Aufgaben in drei Bereichen (Sprache, räumliches Denken, Gedächtnis), 10–15 Minuten. Mehrfachauswahl mit +1 / −1, Auswertung an 3.194 Datensätzen, Perzentilrang, IQ-Schätzung (M = 100, SD = 15), 95%-Intervall und Bereichsprofil.
- **Antwort-Review:** Alle 19 Aufgaben mit der eigenen Auswahl, den richtigen Antworten und den Bildern.
- **Fortsetzen & Speichern:** Ein laufender Test wird lokal gespeichert und kann nach einer Unterbrechung fortgesetzt werden. Verlauf, Bestwerte und Serie bleiben im Browser.
- **Zehn Quizze mit großem Fragenpool:** Allgemeinwissen, Wortschatz & Sprache, Zahlen & Logik, Natur & Technik, Welt & Geografie, Kopfsprint (Kopfrechnen auf Zeit), Geschichte, Kunst & Musik, Film & Serien, Logik & Muster. 212 Fragen insgesamt; jede Runde zieht zufällig 8 Fragen (Kopfsprint 10) und mischt die Antworten (auch im Tagesmix). Sofortiges Feedback mit Erklärung.
- **Fünf Fragetypen:** Auswahlfragen, Wahr/Falsch, Lückentext, Schätzfragen (Zahl mit Toleranz, Komma oder Punkt erlaubt) und Zuordnungsaufgaben (Begriffe links und rechts paaren).
- **Schwierigkeitsstufen:** Jede Frage ist als leicht, mittel oder schwer eingestuft. Jede 8er-Runde enthält 3 leichte, 3 mittlere und 2 schwere Fragen, jede 10er-Runde 4/3/3 – so sind Runden ausgewogen.
- **Kopfsprint-Varianten:** Vor der Runde lässt sich die Zeit pro Frage wählen (10, 15 oder 20 Sekunden) und zwischen „10 Fragen“ und „Endlos“ wechseln. Im Endlosmodus geht es weiter, bis eine Antwort falsch ist oder die Zeit abläuft; der Endlos-Bestwert wird gespeichert.
- **Fehlertraining:** Jede Antwort wird pro Frage gespeichert. „Falsche Fragen wiederholen“ übt bis zu 10 Fragen, deren letzte Antwort falsch war; eine richtige Antwort im Training hakt sie ab.
- **Fortschritt & Statistik:** Wochenrückblick (letzte 7 Tage im Vergleich zu den 7 Tagen davor), Trefferquote pro Thema und pro Schwierigkeitsstufe, stärkste und wackeligste Fragen, Verlauf der letzten Quizrunden als Balkendiagramm (inkl. Endlos), Aktivitätskalender über 12 Wochen und längste Serie. Ein Filter wählt ein einzelnes Quiz für Verlauf, „Zuletzt gespielt“ und die Fragenübersicht.
- **Darstellung:** System, Hell, Dunkel, OLED-Schwarz (reines Schwarz für OLED-Displays) und Zeitplan (dunkel ab einer wählbaren Uhrzeit, z. B. 20:00 bis 07:00). Die Wahl bleibt lokal gespeichert.
- **Version & Update-Hinweis:** Version im Fußbereich und auf der Methodik-Seite; bei einer neuen Version erscheint ein Hinweis mit „Jetzt neu laden“.
- **Tagesmix:** Fünf Fragen aus fünf Themen, deterministisch pro Kalendertag, mit gemischten Antwortoptionen.
- **PWA:** Manifest, Service Worker und Icons. Nach dem ersten Laden offline nutzbar; auf Android über Chrome als App installierbar.
- **Datenschutz:** Kein Backend, kein Konto, kein Tracking. Alle Daten liegen in `localStorage` und lassen sich unter „Fortschritt“ löschen.

## Wissenschaftliche Grundlage

Der IQ-Test ist eine deutsche Anpassung des **Full Scale IQ Test (FSIQ 0.1)** des Open-Source Psychometrics Project (2019). Die Batterie orientiert sich an Hampshire, Highfield, Parkin und Owen (2012), *Fractionating human intelligence*, Neuron 76(6), 1225–1237.

- **Aufgaben:** 7 Wortaufgaben (Mehrfachauswahl unter 8 Begriffen), 6 mentale Rotationsaufgaben mit Würfelkörpern, 6 Gedächtnisaufgaben mit schnellen Symbolfolgen. Maximal 81 Rohpunkte.
- **Bewertung:** +1 pro richtig ausgewählter Option, −1 pro falsch ausgewählter Option, 0 für nicht ausgewählte Optionen. Leer lassen ergibt 0 Punkte. Dies entspricht der Originalregel.
- **Normstichprobe:** 3.194 Datensätze aus `FSIQ_0.1_data.zip` (Personen, die den Test nach eigenen Angaben erstmals bearbeitet haben und anonymen Forschungsdaten zugestimmt haben).
- **Umrechnung:** Mittlerer Rang (Midrank-Perzentil) im Rohwertverteilung → Perzentil → Normalverteilung → `IQ = 100 + 15 · z`. Die Ränder werden bei 0,5 % und 99,5 % gekappt. Im Test werden Rohwerte ab 73 bzw. bis 15 als „oberes/unteres Messende“ markiert.
- **Reliabilität:** Cronbachs α = 0,853 für alle 19 Aufgaben (Sprache 0,839; räumliches Denken 0,874; Gedächtnis 0,680). Standardmessfehler ≈ 5,8 IQ-Punkte, 95%-Intervall ≈ ±11 IQ-Punkte.
- **Deutsche Anpassung:** Die sieben Wortaufgaben wurden ins Deutsche übertragen und sprachlich angepasst. Die Bilder und Gedächtnisaufgaben sind unverändert. Die Normwerte stammen aus der englischsprachigen Originalfassung; die deutsche Fassung wurde nicht neu normiert.

### Grenzen

- Kein klinisches Diagnoseinstrument, kein Ersatz für WAIS/WISC oder eine Untersuchung durch Fachpersonal.
- Selbstselektierte Internetstichprobe, nicht repräsentativ für die Bevölkerung.
- Keine Alters-, Bildungs- oder Sprachnormen.
- Unbeaufsichtigte Bearbeitung; Hilfsmittel, Ablenkung und Pausen sind nicht kontrollierbar.
- 19 Aufgaben unterscheiden am oberen und unteren Ende nur grob.
- Übungseffekt: Wiederholungen können den Wert erhöhen. Der erste Durchgang zählt am meisten.
- Die kurzen Quizze sind eigene Inhalte und reine Unterhaltung, kein psychometrisches Verfahren.

## Projektstruktur

```text
index.html              App-Hülle, Meta-Tags, Boot-Bildschirm
styles.css              Designsystem und responsive Ansichten
app.js                  Routing, Ansichten, Testablauf, Speicherung, PWA-Logik
scoring.js              Reine Rechenfunktionen (IQ, Quiz, Tagesmix, Validierung)
data.js                 Kombiniert die Fragenpools, vergibt Fragen-IDs und Lookup-Tabellen
quiz-core.js            Fragenpool der sechs ursprünglichen Themen (114 Fragen)
quiz-extra.js           Fragenpool der vier neuen Themen (62 Fragen)
quiz-mixed.js           Zusätzliche Fragetypen: Wahr/Falsch, Lückentext, Schätzen, Zuordnung (40 Fragen)
quiz-difficulty.js      Schwierigkeitsstufen pro Frage (1 = leicht, 2 = mittel, 3 = schwer)
version.js              App-Version und Stand
version.json            Version für die Update-Prüfung im Browser
iq-data.js              IQ-Batterie: Aufgaben, Bereiche, Quellen, Metadaten
norms.js                Generierte Normtabellen (Perzentile, Kennwerte)
assets/iq/norms.json    Normtabellen als JSON (Transparenz)
assets/iq/shapes.json   Original-Bilddaten der Rotationsaufgaben
assets/iq/icons.json    Original-Bilddaten der Gedächtnisaufgaben
assets/fonts/           Selbst gehostete Schriftarten (Bricolage Grotesque, DM Sans)
assets/icons/           PWA- und Favicon-Dateien
manifest.webmanifest    PWA-Manifest
sw.js                   Service Worker (Precache, network-first mit Cache-Fallback)
server.mjs              Abhängigkeitsfreier lokaler Server
tests/                  Node-Tests für Logik und Inhalte
LICENSE.md              Lizenz- und Quellenhinweise
```

## PWA-Installation

- **Android (Chrome):** Menü ⋮ → „App installieren“ oder „Zum Startbildschirm hinzufügen“.
- **Desktop (Chrome/Edge):** Installationssymbol in der Adressleiste oder Menü → „App installieren“.
- **iPhone (Safari):** Teilen → „Zum Home-Bildschirm“ → „Hinzufügen“.

Für die Installation im Internet muss die App über HTTPS ausgeliefert werden. Lokal funktioniert sie auf `http://127.0.0.1` (Service Worker sind auf Loopback-Adressen erlaubt). Die App ist über GitHub Pages veröffentlicht: `https://luci1234321.github.io/brain_test/`.

## Updates veröffentlichen

1. Änderungen im Projektordner committen und pushen: `git add -A`, `git commit -m "…"`, `git push`.
2. GitHub Pages veröffentlicht den neuen Stand nach etwa einer Minute.
3. Beim nächsten Start mit Internet lädt die App die neuen Dateien (der Service Worker arbeitet network-first). Ist die Version in `version.json` höher als die laufende, zeigt die App „Neue Version verfügbar – Jetzt neu laden“.

Für ein neues Release: `package.json`, `version.js` und `version.json` auf dieselbe Version setzen und `CACHE_NAME` in `sw.js` erhöhen (z. B. `kopfraum-v4`). Neue Dateien, die offline verfügbar sein sollen, gehören zusätzlich in `PRECACHE` in `sw.js`.

## Lizenz

Die IQ-Batterie, die Aufgabenbilder und die Normdaten stammen vom Open-Source Psychometrics Project und stehen unter **CC BY-NC-SA 4.0**. Diese Anpassung wird unter derselben Lizenz bereitgestellt. Details siehe [LICENSE.md](LICENSE.md).
