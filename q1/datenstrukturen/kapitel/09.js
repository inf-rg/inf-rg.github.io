"use strict";
const KURS = {
  id: "k9", titel: "Abschluss", zurueck: "index.html", weiter: "index.html", vorText: "Zur Übersicht",
  karten: [
    { id: "k9-1", typ: "quiz", titel: "Abi-Karte: Array, Queue, Stack oder Liste?",
      aufgabe: "Entscheide für jede Situation, welche Struktur am besten passt. <b>Formuliere zu jeder Antwort eine Begründung</b>, bevor du tippst.",
      fragen: [
        ["Anrufe in einem Callcenter werden der Reihe nach angenommen.", 1, "Wer zuerst anruft, kommt zuerst dran: FIFO.", "Wer soll als Erstes bedient werden?"],
        ["Temperaturen aller 24 Stunden eines Tages, oft wird Stunde i abgefragt.", 0, "Feste Anzahl und direkter Zugriff über den Index.", "Die Anzahl ist bekannt und ändert sich nicht."],
        ["Ein Texteditor soll Aktionen rückgängig machen.", 2, "Die letzte Aktion wird zuerst zurückgenommen: LIFO.", "Welche Aktion wird zuerst zurückgenommen?"],
        ["Eine Playlist, in der Lieder überall eingefügt und gelöscht werden.", 3, "Einfügen und Löschen an jeder Stelle ohne Verschieben.", "An welchen Stellen wird geändert?"],
        ["Ein Programm sucht den Weg aus einem Labyrinth.", 2, "Der Stack merkt sich den Weg für das Backtracking.", "Wie kommt man aus einer Sackgasse zurück?"],
        ["Ein Schachbrett mit 8 × 8 Feldern.", 0, "Ein 2D-Array: feste Größe, Zugriff über Zeile und Spalte.", "Ändert sich die Größe?"],
        ["Nachrichten eines Chats kommen an und werden in dieser Reihenfolge verarbeitet.", 1, "Die Reihenfolge bleibt erhalten.", "Welche Nachricht muss zuerst angezeigt werden?"],
        ["Eine alphabetische Kundenliste, in die ständig neue Kunden kommen.", 3, "Sortiertes Einfügen an der passenden Stelle.", "Neue Einträge landen mitten im Bestand."]].map(x => ({ f: x[0], o: ["Array", "Queue", "Stack", "Liste"], r: x[1], e: x[2], t: x[3] })) },
    { id: "k9-2", typ: "quiz", titel: "Abschlussquiz: Bist du fit?",
      aufgabe: "Acht Fragen quer durch alle Kapitel.",
      fragen: [
        { f: "<code>a = b;</code> bei zwei Referenzen bedeutet:", o: ["Das Objekt wird kopiert", "Beide zeigen auf dasselbe Objekt"], r: 1, e: "Kopiert wird nur der Zeiger.", t: "Siehe Kapitel 1, Film „Zeiger und Objekte“." },
        { f: "Was gibt <code>dequeue()</code> zurück?", o: ["das entfernte Objekt", "nichts"], r: 1, e: "Das Objekt musst du vorher mit front() holen.", t: "Siehe Kapitel 3, Methoden der Klasse Queue." },
        { f: "<code>new Sprite[10]</code> erzeugt:", o: ["10 Sprites", "ein Array mit 10-mal null"], r: 1, e: "Die Objekte musst du einzeln erzeugen.", t: "Siehe Kapitel 2, Array von Referenzen." },
        { f: "Nach <code>remove()</code> steht <code>current</code> auf …", o: ["dem Vorgänger", "dem Nachfolger", "dem ersten Element"], r: 1, e: "Gab es keinen Nachfolger, ist current null.", t: "Siehe Kapitel 6, Film „current wandert“." },
        { f: "<code>insert()</code> bei nicht leerer Liste ohne Zugriff:", o: ["fügt am Ende ein", "bewirkt nichts"], r: 1, e: "Und zwar ohne Fehlermeldung.", t: "Das war die Falle in Kapitel 6." },
        { f: "Welche Struktur dreht eine Reihenfolge um?", o: ["Queue", "Stack"], r: 1, e: "Was zuletzt kommt, geht zuerst.", t: "Denke an LIFO und FIFO." },
        { f: "Zwei Strings mit gleichem Inhalt vergleichst du mit …", o: ["==", "equals()"], r: 1, e: "== prüft nur, ob es dasselbe Objekt ist.", t: "Siehe Kapitel 1." },
        { f: "Wann endet Backtracking ohne Lösung?", o: ["bei der ersten Sackgasse", "wenn der Stack leer und nichts mehr übrig ist"], r: 1, e: "Dann wurden alle Möglichkeiten geprüft.", t: "Siehe Kapitel 5." }] },
    { id: "k9-3", typ: "theorie", titel: "Quellen und Lizenz", scroll: 1,
      def: "Dieser Lehrgang ist eine <b>Bearbeitung</b> der Unterrichtsreihe „Lineare Datenstrukturen“ von <b>Christian Pothmann</b> (cpothmann.de), veröffentlicht unter der Lizenz <b>CC BY-NC-SA 4.0</b>. Der Lehrgang steht unter derselben Lizenz.",
      links: `<p><b>Was bedeutet das?</b> Du darfst das Material verwenden, verändern und weitergeben, wenn du die Autoren nennst, es nicht kommerziell nutzt und deine Fassung unter derselben Lizenz weitergibst. Lizenztext: <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de">creativecommons.org/licenses/by-nc-sa/4.0</a></p>
      <p><b>Bearbeitung:</b> C. Reinhardt, Rhein-Gymnasium Köln, 2026, mit Hilfe von KI (Claude)</p>
      <p><b>Was wurde geändert?</b></p><ul><li>Aus Präsentationen und Arbeitsblättern wurden Lernkarten, Lernfilme und interaktive Karten. Texte wurden gekürzt, Diagramme neu gezeichnet, Beispiele teilweise ersetzt.</li><li>Neu sind die Lernfilme, die interaktiven Karten, Tipps, Quizfragen und alle Lösungen.</li><li>Korrigiert wurden unter anderem die Wochentagsformel (Januar), der Konstruktor im Programm zum Wartezimmer, die Aussage zu <code>equals()</code> bei eigenen Klassen und die Beispiele zu Wrapper-Klassen. Die Methode <code>toLast()</code> wurde ergänzt.</li></ul>
      <p><b>Weitere Quellen:</b> Die Klassen <code>Queue</code>, <code>Stack</code> und <code>List</code> folgen den Materialien zu den zentralen Abiturprüfungen in NRW (QUA-LiS NRW). Die Klasse <code>Console</code> stammt aus <code>console.jar</code> von C. Pothmann nach IOTools von Jens Scheffler (GPL). Die Idee zur Aufgabe „Rangierbahnhof“ geht laut C. Pothmann auf M. Kowalski zurück.</p><p><b>Sprecherin:</b> synthetische Stimme (Microsoft, de-DE-KatjaNeural)</p>` }
  ]
};

Lehrgang.start(KURS);
