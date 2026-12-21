# Lizenz & Namensnennung – Kopfraum

Kopfraum ist eine deutsche Anpassung des **Full Scale IQ Test (FSIQ 0.1)** des Open-Source Psychometrics Project und wird unter der Lizenz **Creative Commons Namensnennung – Nicht kommerziell – Weitergabe unter gleichen Bedingungen 4.0 International (CC BY-NC-SA 4.0)** bereitgestellt.

- Lizenztext: https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.de
- Quelle der IQ-Batterie und der Normdaten: https://openpsychometrics.org/tests/FSIQ/
- Datensatz: `FSIQ_0.1_data.zip` (Open-Source Psychometrics Project, 2019), 3.194 Datensätze

## Was übernommen wurde

- Die Struktur der Batterie mit 19 Aufgaben in drei Bereichen (Sprache, räumliches Denken, Gedächtnis)
- Die Aufgabenbilder der sechs Rotationsaufgaben (`shapes.json`) und die Symbole der Gedächtnisaufgaben (`icons.json`)
- Die Bewertungsregel (+1 für richtige Auswahl, −1 für falsche Auswahl)
- Die empirischen Antwortdaten als Grundlage der Perzentil-Normtabellen in `norms.js` und `assets/iq/norms.json`

## Was geändert wurde

- Übersetzung und Anpassung der sieben Wortaufgaben ins Deutsche
- Neue Benutzeroberfläche, Navigation, Fortschrittsspeicherung und PWA-Installation
- Eigene Auswertung (Perzentilrang, Umrechnung in die IQ-Skala, 95%-Intervall, Profildarstellung)
- Zufällige Reihenfolge der Antwortoptionen pro Person und Aufgabe
- Die sechs kurzen Quizze (`data.js`) sind eigene Inhalte von Kopfraum

## Wichtige Hinweise

- Die Normwerte stammen aus der englischsprachigen Originalfassung. Die deutsche Fassung der Wortaufgaben wurde nicht separat neu normiert.
- Die Normstichprobe ist eine selbstselektierte Internetstichprobe und nicht repräsentativ für die Bevölkerung.
- Dies ist kein klinisches Diagnoseinstrument. Es besteht keine Verbindung zum Open-Source Psychometrics Project.
- Die kurzen Quizze dienen ausschließlich der Unterhaltung und sind kein psychometrisches Verfahren.

## Quellen

- Open-Source Psychometrics Project (2019). *Full Scale IQ Test (FSIQ 0.1)*. https://openpsychometrics.org/tests/FSIQ/
- Hampshire, A., Highfield, R. R., Parkin, B. L., & Owen, A. M. (2012). Fractionating human intelligence. *Neuron, 76*(6), 1225–1237. https://doi.org/10.1016/j.neuron.2012.06.022

Die Schriftarten Bricolage Grotesque und DM Sans stehen unter der SIL Open Font License 1.1.
