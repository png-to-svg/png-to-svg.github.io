import type { ToolCopy } from '../types';

export const copy: Record<string, ToolCopy> = {
  'png-to-svg': {
    metaTitle: 'PNG zu SVG Konverter - kostenlos und im Browser',
    metaDescription:
      'Wandle PNG kostenlos online in SVG um. Vektorisiere flache Grafiken zu sauberen Pfaden oder bette das Bild verlustfrei ein. Alles läuft im Browser, ohne Upload.',
    h1: 'PNG zu SVG Konverter',
    lead: [
      'Verwandle ein PNG in ein skalierbares SVG, ohne etwas zu installieren. Datei ablegen, Modus wählen und das Ergebnis in wenigen Sekunden herunterladen.',
      'Der gesamte Vorgang läuft in deinem Browser. Das Bild wird nie an einen Server gesendet, sodass auch sensible Grafiken privat bleiben.',
    ],
    sections: [
      {
        h2: 'Zwei Wege der Umwandlung',
        p: [
          'Der Vektor-Trace zeichnet die Formen als echte SVG-Pfade neu. Er glänzt bei Logos, Icons und flacher Grafik, und das Ergebnis lässt sich ohne Qualitätsverlust umfärben und skalieren.',
          'Das Einbetten legt die Originalpixel in einen SVG-Container. Es wird nichts neu gezeichnet, sodass Fotos jedes Detail behalten. Dieser Modus ist verlustfrei und nahezu sofort fertig.',
        ],
      },
      {
        h2: 'Wann ein SVG die richtige Wahl ist',
        p: [
          'Vektordateien bleiben in jeder Auflösung scharf, ideal für responsive Websites, Druck und hochauflösende Bildschirme. Ein einziges SVG ersetzt einen ganzen Stapel PNG-Größen.',
          'Bei einfacher Grafik ist ein SVG oft kleiner als das PNG, und da es Text ist, lässt es sich gut komprimieren und mit CSS gestalten.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ist der Konverter wirklich kostenlos?',
        a: 'Ja. Keine Limits, keine Wasserzeichen, keine Anmeldung. Du kannst so viele Dateien umwandeln, wie du willst.',
      },
      {
        q: 'Werden meine Dateien irgendwohin hochgeladen?',
        a: 'Nein. Die Umwandlung läuft lokal in deinem Browser, sodass die Bilddaten auf deinem Gerät bleiben.',
      },
      {
        q: 'Warum wirkt mein getractes Foto wie ein Plakat?',
        a: 'Der Trace fasst nahe Farben zu flachen Flächen zusammen, was zu Logos passt, nicht zu Fotos. Wähle für ein Foto den Einbett-Modus.',
      },
    ],
  },
  'jpg-to-svg': {
    metaTitle: 'JPG zu SVG Konverter - kostenloser Online-Vektorisierer',
    metaDescription:
      'Wandle JPG und JPEG kostenlos in SVG um. Vektorisiere sie zu bearbeitbaren Pfaden oder bette sie verlustfrei ein. Alles läuft im Browser, ohne Upload.',
    h1: 'JPG zu SVG Konverter',
    lead: [
      'Vektorisiere ein JPG direkt im Browser. Das Werkzeug liest ein JPG oder JPEG und tract es zu sauberen Pfaden oder legt es in ein SVG, ohne ein Pixel zu verändern.',
      'Nichts wird hochgeladen. Die Umwandlung läuft auf deinem Gerät, was sie schnell und völlig privat macht.',
    ],
    sections: [
      {
        h2: 'Tracen oder einbetten',
        p: [
          'Der Trace-Modus ist für grafische Inhalte gemacht. Enthält dein JPG ein Logo oder eine einfache Illustration, baut der Trace sie aus Vektorformen neu auf, die endlos skalieren.',
          'Der Einbett-Modus behält das JPG genau so, wie es ist, in einem SVG-Rahmen. Wähle ihn, wenn du eine SVG-Datei brauchst, aber kein Detail verlieren darfst, etwa bei einem Foto.',
        ],
      },
      {
        h2: 'Hinweis zu JPG-Artefakten',
        p: [
          'JPG ist verlustbehaftet, daher tragen die meisten Fotos schon leichtes Rauschen an Kanten. Der Trace kann dieses Rauschen zu ausgefransten Konturen verstärken.',
          'Für den saubersten Trace nimm ein in hoher Qualität gespeichertes JPG oder eine Grafik mit großen Flächen einheitlicher Farbe.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wird jedes JPG zu einem sauberen Vektor?',
        a: 'Grafische JPGs mit flachen Farben tracen gut. Detailreiche Fotos sind im Einbett-Modus besser aufgehoben, der sie verlustfrei im SVG hält.',
      },
      {
        q: 'Lädt das Werkzeug mein Foto erneut hoch?',
        a: 'Nein. Das JPG wird vollständig im Browser dekodiert und umgewandelt, sodass es dein Gerät nie verlässt.',
      },
      {
        q: 'Welchen Modus soll ich wählen?',
        a: 'Nutze Trace für Logos und flache Grafik zum Skalieren oder Umfärben und Einbetten für Fotos oder wenn jedes Pixel zählt.',
      },
    ],
  },
  'jpg-to-png': {
    metaTitle: 'JPG zu PNG Konverter - kostenlos, ohne Upload',
    metaDescription:
      'Wandle JPG und JPEG kostenlos in PNG um. Erhalte ein verlustfreies PNG, bereit für Transparenz und Bearbeitung. Funktioniert offline im Browser.',
    h1: 'JPG zu PNG Konverter',
    lead: [
      'Wandle ein JPG oder JPEG in einem Schritt in ein PNG um. Foto ablegen, kurz warten und ein frisches PNG speichern, das du bearbeiten oder auf jeden Hintergrund legen kannst.',
      'Da es im Browser läuft, wird nichts hochgeladen und es gibt keine Warteschlange.',
    ],
    sections: [
      {
        h2: 'Warum JPG zu PNG umwandeln',
        p: [
          'PNG nutzt verlustfreie Kompression, sodass spätere Bearbeitungen und Speicherungen nicht die Blockartefakte hinzufügen, die wiederholtes JPG-Speichern verursacht.',
          'PNG unterstützt außerdem einen echten Alphakanal. Das frühe Umwandeln gibt dir ein Format, das Transparenz halten kann, wenn du später einen Hintergrund freistellst.',
        ],
      },
      {
        h2: 'So funktioniert es',
        p: [
          'Wähle die JPG-Datei, die du ändern willst. Das Werkzeug dekodiert sie, zeichnet sie auf eine Leinwand und kodiert ein PNG, das Größe und Farben beibehält.',
          'Lade das PNG herunter, sobald es erscheint. Brauchst du eine leichtere Datei, ist der Kompressor nur einen Klick entfernt.',
        ],
      },
    ],
    faq: [
      {
        q: 'Sieht das PNG besser aus als das JPG?',
        a: 'Es fügt keine Details hinzu, die das JPG verloren hat, verhindert aber weiteren Qualitätsverlust bei künftigen Bearbeitungen.',
      },
      {
        q: 'Hat das PNG einen transparenten Hintergrund?',
        a: 'Das umgewandelte Bild behält den vollen Hintergrund des JPG. PNG kann Transparenz speichern, sodass du den Hintergrund später im Editor entfernen kannst.',
      },
      {
        q: 'Gibt es eine Größenbeschränkung?',
        a: 'Die einzige Grenze ist der Speicher deines Geräts, da alles lokal verarbeitet wird. Sehr große Bilder brauchen einfach etwas länger.',
      },
    ],
  },
  'webp-to-png': {
    metaTitle: 'WebP zu PNG Konverter - kostenlos, behält Transparenz',
    metaDescription:
      'Wandle WebP-Bilder kostenlos online in PNG um. Transparenz bleibt erhalten und die Datei wird lokal dekodiert, sodass nichts an einen Server geht.',
    h1: 'WebP zu PNG Konverter',
    lead: [
      'Manche Apps und ältere Programme lehnen WebP-Dateien noch ab. Dieser Konverter macht aus einem WebP ein breit unterstütztes PNG und behält die Transparenz.',
      'Alles läuft auf deinem Gerät, was den Vorgang schnell und privat hält.',
    ],
    sections: [
      {
        h2: 'Warum PNG statt WebP',
        p: [
          'WebP ist im Web effizient, aber nicht jedes Programm liest es. Designsoftware, Dokumenteditoren und einige Messenger erwarten PNG.',
          'Die Umwandlung in PNG gibt dir eine Datei, die fast überall öffnet, mit übernommenem Alphakanal, damit Freisteller sauber bleiben.',
        ],
      },
      {
        h2: 'So funktioniert es',
        p: [
          'Lege ein WebP-Bild ab. Der Browser dekodiert es samt Transparenz und kodiert ein verlustfreies PNG in derselben Auflösung neu.',
          'Speichere das PNG sofort und komprimiere es danach, wenn du einen kleineren Download möchtest.',
        ],
      },
    ],
    faq: [
      {
        q: 'Bleibt die Transparenz erhalten?',
        a: 'Ja. Transparente Bereiche im WebP werden zu transparenten Bereichen im PNG.',
      },
      {
        q: 'Kann es animiertes WebP verarbeiten?',
        a: 'Es wandelt das erste Bild in ein Standbild-PNG um. Für Animation bräuchtest du ein GIF- oder APNG-Werkzeug.',
      },
      {
        q: 'Ist die Umwandlung verlustfrei?',
        a: 'Die PNG-Kodierung ist verlustfrei. War das Quell-WebP bereits verlustbehaftet, bleibt dieser Verlust, es kommt aber nichts Neues hinzu.',
      },
    ],
  },
  'svg-compressor': {
    metaTitle: 'SVG Kompressor - SVG kostenlos optimieren und verkleinern',
    metaDescription:
      'Komprimiere SVG-Dateien kostenlos online. Entferne Editor-Metadaten, Kommentare und Leerraum und runde große Koordinaten. Läuft im Browser.',
    h1: 'SVG Kompressor',
    lead: [
      'Aus Designprogrammen exportierte Vektordateien tragen viel verstecktes Gewicht. Dieser Kompressor räumt es weg und liefert ein leichteres SVG, das genauso aussieht.',
      'Die Optimierung läuft lokal, sodass dein Markup nie hochgeladen wird.',
    ],
    sections: [
      {
        h2: 'Was entfernt wird',
        p: [
          'Editor-Kommentare, Metadaten-Blöcke und ungenutzte Namensräume werden entfernt, da Browser sie ohnehin ignorieren. Zusätzlicher Leerraum zwischen Tags wird zusammengefasst.',
          'Lange Koordinatenzahlen werden auf eine sinnvolle Genauigkeit gerundet, was allein bei detaillierten Pfaden einen spürbaren Teil der Größe spart.',
        ],
      },
      {
        h2: 'So funktioniert es',
        p: [
          'Lege ein SVG ab, und die bereinigte Version erscheint neben dem Original samt Größenersparnis in Prozent.',
          'Lade die optimierte Datei herunter oder füge das Ergebnis in deinen Code ein. Die Darstellung bleibt identisch zum Original.',
        ],
      },
    ],
    faq: [
      {
        q: 'Ändert die Kompression das Aussehen des SVG?',
        a: 'Nein. Es wird nur entfernt, was die Darstellung nicht beeinflusst, und Koordinaten werden innerhalb sicherer Genauigkeit gerundet.',
      },
      {
        q: 'Kann es meine Animationen oder Skripte zerstören?',
        a: 'Inline-Stile und IDs bleiben erhalten, sodass die meisten Animationen weiterlaufen. Behalte das Original stets als Sicherung.',
      },
      {
        q: 'Wie viel kleiner wird meine Datei?',
        a: 'Das hängt von der Quelle ab. Dateien aus Design-Apps schrumpfen oft um ein Drittel oder mehr, ordentliche SVGs ändern sich kaum.',
      },
    ],
  },
  'png-compressor': {
    metaTitle: 'PNG Kompressor - PNG-Dateigröße kostenlos reduzieren',
    metaDescription:
      'Komprimiere PNG-Bilder kostenlos online. Verkleinere die Datei mit einem Qualitätsregler und behalte die Transparenz. Alles läuft lokal im Browser.',
    h1: 'PNG Kompressor',
    lead: [
      'Große PNG-Dateien bremsen Seiten und füllen den Speicher. Dieser Kompressor verkleinert die Datei und lässt dich entscheiden, wie viel Qualität du gegen Gewicht tauschst.',
      'Das Bild wird auf deinem Gerät verarbeitet und daher nie irgendwohin gesendet.',
    ],
    sections: [
      {
        h2: 'Wie die Kompression hier arbeitet',
        p: [
          'Ein Qualitätsregler steuert das Gleichgewicht zwischen Größe und Treue. Hohe Werte bleiben nah am Original, niedrige reduzieren die Farbpalette, um stärker zu komprimieren.',
          'Die Transparenz bleibt durchgehend erhalten, sodass Logos und Freisteller ihre sauberen Kanten behalten.',
        ],
      },
      {
        h2: 'So funktioniert es',
        p: [
          'Lege ein PNG ab, passe bei Bedarf die Qualität an und beobachte die Ersparnis. Die Vorschau zeigt, dass das Ergebnis noch stimmt.',
          'Wenn du zufrieden bist, lade das kleinere PNG herunter. Eine andere Qualität kannst du ohne Neuladen der Seite testen.',
        ],
      },
    ],
    faq: [
      {
        q: 'Bleibt die Transparenz erhalten?',
        a: 'Ja. Der Alphakanal bleibt erhalten, sodass transparente Hintergründe transparent bleiben.',
      },
      {
        q: 'Warum ist meine komprimierte Datei manchmal größer?',
        a: 'Fotografische PNGs mit Millionen Farben widersetzen sich der Kompression. Dafür ist ein JPG oder WebP meist das bessere Zielformat.',
      },
      {
        q: 'Ist der Qualitätsverlust umkehrbar?',
        a: 'Nein, die Kompression verwirft Daten, um Platz zu sparen. Behalte das Original, falls du später volle Qualität brauchst.',
      },
    ],
  },
  'jpg-compressor': {
    metaTitle: 'JPG Kompressor - JPEG-Dateigröße kostenlos reduzieren',
    metaDescription:
      'Komprimiere JPG- und JPEG-Fotos kostenlos online. Balanciere Größe und Schärfe mit einem Qualitätsregler. Läuft im Browser, ohne Upload und ohne Limits.',
    h1: 'JPG Kompressor',
    lead: [
      'Fotos direkt aus Kamera oder Handy sind schwerer, als das Web braucht. Dieser Kompressor bringt ein JPG auf eine Größe, die schnell lädt und weiterhin gut aussieht.',
      'Die Verarbeitung läuft lokal, sodass deine Fotos auf deinem Gerät bleiben.',
    ],
    sections: [
      {
        h2: 'Das richtige Gleichgewicht',
        p: [
          'JPG ist verlustbehaftet, kleinere Dateien geben also etwas Detail ab. Der Qualitätsregler legt diesen Tausch in deine Hände.',
          'Für die meisten Web-Bilder nimmt ein mittlerer bis hoher Wert Gewicht weg, das du nie bemerkst, und hält Kanten und Hauttöne weich.',
        ],
      },
      {
        h2: 'So funktioniert es',
        p: [
          'Lege ein JPG ab und stelle die Qualität ein. Ersparnis und Vorschau aktualisieren sich, damit du das Ergebnis vor dem Speichern beurteilst.',
          'Lade das leichtere JPG herunter, wenn es gut aussieht. Anpassen und erneut ausführen kannst du beliebig oft, kostenlos.',
        ],
      },
    ],
    faq: [
      {
        q: 'Wie klein sollte ich gehen?',
        a: 'Fürs Web ziele auf die niedrigste Qualität, die auf deinem Bildschirm noch sauber aussieht. Rund drei Viertel Qualität ist ein üblicher Punkt.',
      },
      {
        q: 'Schadet zweimaliges Komprimieren dem Bild?',
        a: 'Wiederholtes verlustbehaftetes Speichern summiert sich, also komprimiere einmal vom Original statt eine bereits komprimierte Datei erneut.',
      },
      {
        q: 'Entfernt es die Foto-Metadaten?',
        a: 'Das Neukodieren verwirft die meisten eingebetteten Daten wie Kamerainfos, was der Privatsphäre hilft und etwas Größe spart.',
      },
    ],
  },
};
