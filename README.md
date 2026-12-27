# Spanisch lernen nach Gehör

*Español de oído*

Ein kostenloser Kurs für **mexikanisches Spanisch**, das man **durch Hören und Sprechen lernt, ohne am Anfang lesen zu
müssen**. Wie Pimsleur und Anki in einem. Der Erzähler spricht Deutsch; die Stimmen sprechen Spanisch, und
**719 Sätze spricht ein echter Muttersprachler aus Mexiko**.

Er ist aus [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) von NewhopeLaw entstanden: dieselbe Methode
und derselbe Motor, mit einer App auf Deutsch und Spanisch als Lernsprache.

## So benutzt du ihn

1. **Jeden Tag: Wörter.** Tippe auf Starten. Etwa 15 Minuten.
2. **Nach jeder Einheit: Sprechen.** Ihre Lektion bringt die Wörter in ein Gespräch. Freihändig, 20 bis 30 Minuten.
3. **Ab der zweiten Woche: Laute.** Wie man Spanisch schreibt und spricht, ein paar Minuten am Tag.
4. **Ein paar Minuten, wenn du kannst: Hören › Schwierige Laute und Neue Sätze.**

Die Karte **Heute** unter Wörter sagt immer, was als Nächstes kommt. Siehe [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Die Aussprache

- **Eine Aussprachehilfe mit deutschen Buchstaben,** die betonte Silbe in GROSSBUCHSTABEN: *gracias* ist *GRA-ßjas*,
  *mucho gusto* ist *MU-tscho GUS-to*. *ch* ist das ch von *Bach*, *ß* das scharfe s, *rr* das gerollte r.
- **Mexikanisches Spanisch:** *z*, *ce* und *ci* sind ein s, *ll* klingt wie j. *Tú* und *ustedes*, kein *vosotros*.
- **Zu ihm oder zu ihr:** Der Kurs bringt dir deine eigene Form bei (*cansado*, *cansada*) und die für die Person, mit
  der du sprichst.
- **Hören › Schwierige Laute:** Paare wie *pero / perro*, *peso / beso*, *papa / papá*.
- **Tippe auf ein beliebiges Wort** im leuchtenden Text: Seine Karte zeigt, wie man es sagt und was es bedeutet.

### Die Stimmen

Echte Aufnahmen eines Muttersprachlers, wo es sie gibt (719 Sätze). Den Rest sprechen die neuronalen Stimmen von
Microsoft für mexikanisches Spanisch, Jorge (hier Diego) und Dalia (Sofía), gemacht mit
[edge-tts](https://github.com/rany2/edge-tts). Der deutsche Erzähler ist die Stimme des Browsers. Neue Aufnahmen macht man
in [record.html](record.html), siehe [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Stand

- **50 Einheiten, A1, A2 und B1:** 551 Sätze, 50 Gespräche, 145 neue Hörsätze, 12 kurze Texte, 6 Lieder.
- Jeden Satz sollte ein Muttersprachler prüfen: [docs/REVIEW.md](docs/REVIEW.md).

## Anki-Stapel

Der ganze Kurs (außer den Liedern) ist auch ein Anki-Stapel mit denselben Aufnahmen. `.github/workflows/anki.yml` baut
ihn neu, wenn sich der Kurs oder seine Aufnahmen ändern, und hängt ihn an die [Version anki](../../releases/tag/anki).

## Sätze ergänzen

Füge einer Einheit in `app/course.js` einen Eintrag hinzu. Dann:

```sh
node tools/check_course.js          # Fehler: fehlende Bedeutungen, Aussprache Wort für Wort
python3 tools/generate_audio.py     # die Stimmen für jeden neuen Satz (pip install edge-tts)
node tools/recording_list.js        # die Listen zum Aufnehmen
sh tools/bump.sh                    # neue Version, damit sich installierte Apps aktualisieren
```

## Lizenz

CC BY-SA 4.0, wie der Thai-Kurs, aus dem er entstanden ist. Siehe [LICENSE](LICENSE).
