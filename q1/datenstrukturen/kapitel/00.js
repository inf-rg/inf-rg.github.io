"use strict";
const ANZ = {"k9":3,"k8":10,"k7":6,"k6":9,"k5":7,"k4":7,"k3":10,"k2":6,"k1":10};
const KURS = {
  id: "k0", titel: "Lehrgang Lineare Datenstrukturen", zurueck: "../", zurText: "← Zurück zur Q1", weiter: "01_referenzen.html", vorText: "Los geht’s ▶",
  karten: [{ id: "start", typ: "uebersicht", titel: "Lehrgang: Lineare Datenstrukturen",
    def: "Lerne Schritt für Schritt, wie Referenzen, Queue, Stack und Liste funktionieren. <b>Blaue</b> Karten erklären, <b>grüne</b> sind Lernfilme, <b>orange</b> sind Aufgaben und interaktive Karten. Lösungen werden erst nach deinem eigenen Versuch frei.",
    kapitel: [
      ["k1", "01_referenzen.html", "1 · Referenzen", "Zeiger, null, == und equals, Speicher"], ["k2", "02_dynamisch.html", "2 · Vom Array zur Kette", "Array von Objekten, dynamische Strukturen"], ["k3", "03_queue.html", "3 · Queue", "FIFO, Projekt Wartezimmer"],
      ["k4", "04_stack.html", "4 · Stack", "LIFO, Rangierbahnhof, Containerhafen"], ["k5", "05_backtracking.html", "5 · Backtracking", "Damenproblem, Labyrinth, Landkarte"], ["k6", "06_liste.html", "6 · Liste", "current, Methoden, Projekt Adressbuch"],
      ["k7", "07_listenalgorithmen.html", "7 · Listenalgorithmen", "sortiert einfügen, suchen, sortieren"], ["k8", "08_vertiefung.html", "8 · Vertiefung", "Verschachtelung, switch, Struktogramm, Wrapper", 1], ["k9", "09_abschluss.html", "Abschluss", "Abi-Karte, Quiz, Quellen"]].map(x => ({ id: x[0], href: x[1], t: x[2], s: x[3], exp: x[4], n: ANZ[x[0]] })),
    quelle: 'Bearbeitung der Unterrichtsreihe „Lineare Datenstrukturen“ von Christian Pothmann (cpothmann.de), <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de">CC BY-NC-SA 4.0</a>. Bearbeitet von C. Reinhardt, Rhein-Gymnasium Köln, mit Hilfe von KI. Dieser Lehrgang steht unter derselben Lizenz.<br>Dein Fortschritt und deine Notizen bleiben nur auf diesem Gerät gespeichert.' }]
};

Lehrgang.start(KURS);
