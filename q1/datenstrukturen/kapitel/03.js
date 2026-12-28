"use strict";
const JAVA = {
 "k3/WartezimmerUI.java#uimain": "public void main()\n{\n    int wahl;\n    do\n    {\n        Console.println(\"--- Menü ---\");\n        Console.println(\"1. Neuen Patienten aufnehmen\");\n        Console.println(\"2. Nächsten Patienten aufrufen\");\n        Console.println(\"3. Status anzeigen\");\n        Console.println(\"4. Patienten entfernen\");\n        Console.println(\"5. Ende\");\n        Console.print(\"Bitte wählen: \");\n        wahl = Console.readInt();\n\n        if (wahl == 1)      { aufnehmen(); }\n        else if (wahl == 2) { aufrufen(); }\n        else if (wahl == 3) { status(); }\n        else if (wahl == 4) { entfernen(); }\n        else if (wahl == 5) { beenden(); }\n        else { Console.println(\"Falsche Eingabe.\"); }\n    } while (wahl != 5);\n}",
 "k3/Wartezimmer.java#grund": "public void einfuegen(Patient pPat)\n{\n    queue.enqueue(pPat);\n}\n\npublic Patient naechsterPatient()\n{\n    Patient p = queue.front();   // null, falls die Queue leer ist\n    queue.dequeue();             // tut nichts, falls sie leer ist\n    return p;\n}",
 "k3/WartezimmerUI.java#uigrund": "public void aufnehmen()\n{\n    Console.print(\"Name: \");\n    String name = Console.readln();\n    Console.print(\"Krankenkasse: \");\n    String kasse = Console.readln();\n    wz.einfuegen(new Patient(name, kasse));\n}\n\npublic void aufrufen()\n{\n    Patient p = wz.naechsterPatient();\n    if (p == null)\n    {\n        Console.println(\"Das Wartezimmer ist leer.\");\n    }\n    else\n    {\n        Console.println(\"Bitte eintreten: \" + p.getName()\n            + \" (\" + p.getKasse() + \")\");\n    }\n}",
 "k3/Wartezimmer.java#alle": "public void alleLoeschen()\n{\n    while (!queue.isEmpty())\n    {\n        queue.dequeue();\n    }\n}",
 "k3/Wartezimmer.java#anzahl": "public int anzahl()\n{\n    if (queue.isEmpty())\n    {\n        return 0;\n    }\n    int zaehler = 0;\n    Patient erster = queue.front();\n    do\n    {\n        // vorderstes Element hinten wieder anstellen\n        queue.enqueue(queue.front());\n        queue.dequeue();\n        zaehler++;\n    } while (queue.front() != erster);\n    return zaehler;\n}",
 "k3/WartezimmerUI.java#uistatus": "public void status()\n{\n    Console.println(\"Es warten \" + wz.anzahl() + \" Personen.\");\n}\n\npublic void beenden()\n{\n    wz.alleLoeschen();\n    Console.println(\"Alle Patienten wurden aus der \"\n        + \"Warteschlange gelöscht. Programmende.\");\n}",
 "k3/Wartezimmer.java#loeschen": "public boolean loeschen(String pName)\n{\n    boolean gefunden = false;\n    int n = anzahl();\n    // Jedes Element kommt genau einmal nach vorn.\n    for (int i = 0; i < n; i++)\n    {\n        Patient p = queue.front();\n        queue.dequeue();\n        if (p.getName().equals(pName))\n        {\n            gefunden = true;       // nicht wieder anstellen\n        }\n        else\n        {\n            queue.enqueue(p);\n        }\n    }\n    return gefunden;\n}",
 "k3/WartezimmerUI.java#uientfernen": "public void entfernen()\n{\n    Console.print(\"Name: \");\n    String name = Console.readln();\n    if (wz.loeschen(name))\n    {\n        Console.println(name + \" wurde entfernt.\");\n    }\n    else\n    {\n        Console.println(name + \" steht nicht in der Schlange.\");\n    }\n}"
};
const java = k => code(JAVA[k]);
const Q = (l, o) => { o = o || {}; return SZ.kette({ typ: "Queue", nodeTyp: "QueueNode", inhalt: "Patient", kn: l.map(n => ({ id: n, z: [n] })), zeiger: [["head", l.length ? 0 : null, "rot"], ["tail", l.length ? l.length - 1 : null, "blau"]], vars: o.p !== undefined ? [["p", o.p]] : [], frei: (o.frei || []).map(n => ({ id: n, z: [n], c: o.fc || "" })), neu: o.neu }); };
const KURS = {
  id: "k3", titel: "Kapitel 3: Queue", zurueck: "index.html", weiter: "04_stack.html",
  karten: [
    { id: "k3-1", typ: "theorie", titel: "Grundlagen: Die Queue (Schlange)", breite: "breit",
      def: "Eine <b>Queue</b> verwaltet Objekte nach dem Prinzip <b>First In, First Out (FIFO)</b>: Neue Elemente kommen <b>ans Ende</b>, entnommen wird immer <b>am Anfang</b>.",
      links: '<div class="szene" data-szene="a" style="height:380px"></div><p class="klein" style="margin-top:6px">Objektdiagramm einer Queue mit drei Patienten</p>', szenen: { get a() { return { ...Q(["Meier", "Peters", "Schmidt"]), h: 330 }; } },
      rechts: `<p>Beteiligte Objekte:</p><ul><li>Das <b>Queue-Objekt</b> kennt nur den ersten Knoten (<code>head</code>) und den letzten (<code>tail</code>).</li><li>Jeder <b>Knoten</b> (<code>QueueNode</code>) kennt seinen Inhalt (<code>content</code>) und seinen Nachfolger (<code>next</code>).</li><li>Das <b>Inhaltsobjekt</b>, hier ein Patient, weiß nichts von der Schlange.</li></ul><p><b>Warum der Knoten dazwischen?</b> So muss die Klasse <code>Patient</code> keinen Nachfolger kennen. Dieselbe Queue passt für Patienten, Anrufe oder Druckaufträge.</p>`,
      sprich: "Eine Queue arbeitet wie die Warteschlange beim Arzt. Wer zuerst kommt, ist zuerst dran. Die Queue selbst kennt nur den Anfang und das Ende. Dazwischen hängen Knoten, und an jedem Knoten hängt ein Patient." },
    { id: "k3-f", typ: "film", titel: "Lernfilm: Im Wartezimmer", kurz: "enqueue, dequeue und front im Objektdiagramm",
      start: "Drei Patienten kommen in die Praxis. Beobachte, wohin head und tail zeigen.",
      code: ["queue = new Queue<Patient>();", "", 'p = new Patient("Meier", "AOK");', "queue.enqueue(p);", 'p = new Patient("Peters", "TK");', "queue.enqueue(p);", 'p = new Patient("Schmidt", "DAK");', "queue.enqueue(p);", "", "p = queue.front();", "queue.dequeue();", "System.out.println(p.getName()", '    + " ist dran.");', "p = null;"],
      schritte: [
        { z: 1, s: Q([], { p: null }), t: "Die Queue ist erzeugt, aber leer. <code>head</code> und <code>tail</code> sind null.", sp: "Die Queue ist erzeugt, aber leer. Anfang und Ende zeigen beide auf null." },
        { z: 3, s: Q([], { p: "Meier", frei: ["Meier"], fc: "neu" }), t: "Der erste Patient entsteht. Er steht noch nicht in der Schlange." },
        { z: 4, s: Q(["Meier"], { p: "Meier", neu: "Meier" }), t: "<code>enqueue</code> erzeugt einen Knoten und hängt den Patienten daran. Bei nur einem Knoten zeigen <code>head</code> und <code>tail</code> auf denselben.", sp: "Die Methode enqueue erzeugt einen Knoten und hängt den Patienten daran. Bei nur einem Knoten zeigen head und tail auf denselben." },
        { z: [5, 6], s: Q(["Meier", "Peters"], { p: "Peters", neu: "Peters" }), t: "Peters stellt sich hinten an. Nur <code>tail</code> wandert, <code>head</code> bleibt stehen.", sp: "Peters stellt sich hinten an. Nur tail wandert, head bleibt stehen." },
        { z: [7, 8], s: Q(["Meier", "Peters", "Schmidt"], { p: "Schmidt", neu: "Schmidt" }), t: "Schmidt kommt dazu.", f: { f: "Wen liefert jetzt queue.front()?", o: ["Meier", "Peters", "Schmidt"], r: 0, e: "front liefert den Inhalt am Anfang. Meier wartet am längsten.", t: "Denke an FIFO: Wer kam zuerst?" }, sp: "Schmidt kommt dazu. Wen liefert jetzt die Methode front?" },
        { z: 10, s: Q(["Meier", "Peters", "Schmidt"], { p: "Meier" }), t: "<code>front</code> gibt die Referenz auf den ersten Patienten zurück. Die Schlange ändert sich dabei nicht.", sp: "Die Methode front gibt die Referenz auf den ersten Patienten zurück. Die Schlange ändert sich dabei nicht." },
        { z: 11, s: Q(["Peters", "Schmidt"], { p: "Meier", frei: ["Meier"] }), t: "<code>dequeue</code> entfernt den ersten Knoten. <code>head</code> zeigt auf den Nachfolger.", f: { f: "Warum gibt es das Objekt Meier noch?", o: ["Weil p noch darauf zeigt", "Weil dequeue nichts löscht", "Weil tail darauf zeigt"], r: 0, e: "Solange eine Referenz auf das Objekt zeigt, bleibt es erhalten.", t: "Welcher Pfeil führt noch zu Meier?" }, sp: "Die Methode dequeue entfernt den ersten Knoten. Head zeigt jetzt auf den Nachfolger. Aber warum gibt es das Objekt Meier noch?" },
        { z: [12, 13], k: "Meier ist dran.", s: Q(["Peters", "Schmidt"], { p: "Meier", frei: ["Meier"] }), t: "Darum können wir den Namen auch nach dem Entfernen noch ausgeben." },
        { z: 14, s: Q(["Peters", "Schmidt"], { p: null }), t: "Jetzt zeigt keine Referenz mehr auf Meier. Der Garbage Collector räumt das Objekt weg." }],
      ende: ["enqueue hängt hinten an, tail wandert.", "dequeue entfernt vorn, head wandert.", "front liest nur. Zum Entnehmen brauchst du front und dequeue."], schluss: "Probiere die Methoden im Queue-Labor selbst aus.", schlussSp: "Merke dir: enqueue hängt hinten an. Dequeue entfernt vorn. Und front liest nur. Zum Entnehmen brauchst du also beide Methoden, erst front, dann dequeue." },
    { id: "k3-2", typ: "theorie", titel: "Grundlagen: Methoden der Klasse Queue", breite: "schmal",
      def: "Die Klasse <code>Queue&lt;ContentType&gt;</code> ist <b>generisch</b>: Für <code>ContentType</code> setzt du die Klasse deiner Inhalte ein, zum Beispiel <code>Queue&lt;Patient&gt;</code>.",
      links: `<table class="tab" style="font-size:16.5px"><tr><th>Methode</th><th>Wirkung</th></tr><tr><td><code>Queue&lt;Patient&gt; q = new Queue&lt;Patient&gt;();</code></td><td>erzeugt eine leere Schlange</td></tr><tr><td><code>boolean isEmpty()</code></td><td><code>true</code>, wenn die Schlange leer ist</td></tr><tr><td><code>void enqueue(ContentType pContent)</code></td><td>hängt das Objekt hinten an. Ist es <code>null</code>, passiert nichts.</td></tr><tr><td><code>void dequeue()</code></td><td>entfernt das vorderste Element. Ist die Schlange leer, passiert nichts.</td></tr><tr><td><code>ContentType front()</code></td><td>liefert das vorderste Objekt, ohne es zu entfernen, oder <code>null</code></td></tr></table>${code(`while (!q.isEmpty())
{
    Patient p = q.front();       // ansehen
    q.dequeue();                 // entfernen
    System.out.println(p.getName());
}`).replace("<pre", '<pre style="margin-top:12px"')}`,
      rechts: `<p><b>Wichtig:</b> <code>dequeue()</code> gibt nichts zurück. Merke dir das Objekt vorher mit <code>front()</code>.</p><p>Die Schlange hat <b>keine Methode</b>, um die Elemente zu zählen oder in die Mitte zu greifen.</p><p class="klein">to enqueue: sich anstellen<br>front: vorn</p>`,
      sprich: "Fünf Befehle reichen für die Queue. Besonders wichtig: Dequeue gibt nichts zurück. Wenn du das vorderste Objekt noch brauchst, hole es dir vorher mit front. Und eine Methode zum Zählen gibt es nicht. Die baust du gleich selbst." },
    { id: "k3-3", typ: "queuelabor", titel: "Interaktive Karte 3.1: Queue-Labor", aufgabe: "Rufe die Methoden auf und beobachte das Diagramm. Löse danach die beiden Aufträge. Sie bereiten dich auf die Methoden <code>anzahl()</code> und <code>loeschen()</code> vor." },
    { id: "k3-4", typ: "aufgabe", titel: "Aufgabe 3.2: Objektdiagramme zeichnen",
      aufgabe: "<b>a)</b> Zeichne je ein Objektdiagramm nach Zeile 5, nach Zeile 14 und nach Zeile 28. <b>b)</b> Warum wird das Objekt des ersten Patienten nach Zeile 18 nicht sofort gelöscht? <b>c)</b> Gib die Ausgabe des Programms an.",
      links: code(`private Queue<Patient> queue;

public Wartezimmer()
{
    queue = new Queue<Patient>();        // 1. Diagramm
}

public void main()
{
    Patient p;
    p = new Patient("Yilmaz", "AOK");
    queue.enqueue(p);
    p = new Patient("Krüger", "TK");
    queue.enqueue(p);                    // 2. Diagramm
    if (!queue.isEmpty())
    {
        p = queue.front();
        queue.dequeue();
        System.out.println(p.getName() + " wird behandelt");
    }

    p = new Patient("Nowak", "DAK");
    queue.enqueue(p);

    if (!queue.isEmpty())
    {
        p = queue.front();
        queue.dequeue();                 // 3. Diagramm
        System.out.println(p.getName() + " wird behandelt");
    }
}`).replace("<pre", '<pre style="font-size:13px"'),
      platz: "Notiere b) und c). Die Diagramme zeichnest du auf Papier.",
      tipps: ["Zeichne immer zuerst das Queue-Objekt mit <code>head</code> und <code>tail</code>, dann die Knoten, dann die Patienten.", "Die lokale Variable <code>p</code> gehört auch ins Diagramm. Worauf zeigt sie jeweils?", "Zähle für das dritte Diagramm mit: dreimal <code>enqueue</code>, zweimal <code>dequeue</code>."],
      szenen: { get a() { return { ...Q([]), h: 110 }; }, get b() { return { ...Q(["Yilmaz", "Krüger"], { p: "Krüger" }), h: 400 }; }, get c() { return { ...Q(["Nowak"], { p: "Krüger", frei: ["Krüger"] }), h: 430 }; } },
      loesung: `<p><b>a) 1. Diagramm:</b> leere Queue</p><div class="szene" data-szene="a" style="height:100px"></div><p><b>2. Diagramm</b></p><div class="szene" data-szene="b" style="height:330px"></div><p><b>3. Diagramm</b></p><div class="szene" data-szene="c" style="height:350px"></div><p><b>b)</b> Die Variable <code>p</code> zeigt noch auf das Objekt. Erst wenn <code>p</code> in Zeile 22 den nächsten Patienten bekommt, ist das erste Objekt nicht mehr erreichbar.</p><p><b>c)</b> <code>Yilmaz wird behandelt</code><br><code>Krüger wird behandelt</code></p>` },
    { id: "k3-5", typ: "theorie", titel: "Projekt Wartezimmer: Anforderungen und Entwurf", breite: "breit",
      def: "Du entwickelst schrittweise ein Programm, mit dem die Angestellten am Empfang einer Praxis die Wartenden verwalten. <b>Funktionen und Benutzerschnittstelle bleiben getrennt.</b>",
      links: `<div class="pfeilz">${klasse("WartezimmerUI", ["- wz: Wartezimmer"], ["+ WartezimmerUI()", "+ aufnehmen()", "+ aufrufen()", "+ status()", "+ entfernen()", "+ beenden()", "+ main()"])}<span>→</span>${klasse("Wartezimmer", ["- queue: Queue<Patient>"], ["+ Wartezimmer()", "+ einfuegen(pPat: Patient)", "+ naechsterPatient(): Patient", "+ alleLoeschen()", "+ anzahl(): int", "+ loeschen(pName: String): boolean"])}<span>→</span>${klasse("Patient", ["- name: String", "- kasse: String"], ["+ Patient(pName: String,", "    pKasse: String)", "+ getName(): String", "+ getKasse(): String"])}</div>`,
      rechts: `<p><b>Anwendungsfälle</b></p><ul><li><b>Aufnehmen:</b> Name und Krankenkasse eingeben</li><li><b>Aufrufen:</b> zeigt, wer als Nächstes dran ist</li><li><b>Status:</b> Anzahl der Wartenden</li><li><b>Entfernen:</b> Jemand geht vorzeitig</li><li><b>Beenden:</b> Schlange leeren</li></ul><p><b>WartezimmerUI</b> übernimmt alle Ein- und Ausgaben. <b>Wartezimmer</b> enthält nur die Algorithmen. So kann man später eine andere Oberfläche anschließen, ohne die Algorithmen zu ändern.</p>`,
      sprich: "In diesem Projekt baust du ein Programm für den Empfang einer Arztpraxis. Achte auf die Aufteilung: Eine Klasse spricht mit dem Benutzer, eine andere enthält die Algorithmen. Arbeite in kleinen Schritten, und teste nach jedem Schritt." },
    { id: "k3-6", typ: "aufgabe", titel: "Aufgabe 3.3: Menü mit do-while",
      aufgabe: "Implementiere die <b>main-Methode</b> der Klasse <code>WartezimmerUI</code>. Sie zeigt ein Menü, liest die Wahl ein und ruft die passende Methode auf. Das wiederholt sich, bis der Benutzer „Ende“ wählt. Beginne mit den Punkten Aufnehmen, Aufrufen und Ende.",
      links: `<p>Die <b>while-Schleife</b> prüft <b>vor</b> jedem Durchlauf (kopfgesteuert). Die <b>do-while-Schleife</b> prüft <b>danach</b> (fußgesteuert) und läuft deshalb mindestens einmal.</p>${code(`int wahl;
do
{
    // Menü ausgeben, Wahl einlesen, Methode aufrufen
} while (wahl != 3);`)}<p style="margin-top:10px">Das passt zum Menü: Es soll auf jeden Fall einmal erscheinen.</p>`,
      tipps: ["Deklariere <code>wahl</code> <b>vor</b> der Schleife. Sonst kennt die Bedingung am Ende die Variable nicht.", "Lies die Wahl mit <code>Console.readInt()</code> ein und unterscheide die Fälle mit <code>if … else if</code>."],
      loesung: `<p>So sieht das Menü nach allen Ausbaustufen aus. Für den ersten Schritt genügen die Punkte 1, 2 und Ende.</p>${java("k3/WartezimmerUI.java#uimain")}` },
    { id: "k3-7", typ: "aufgabe", titel: "Aufgabe 3.4: Aufnehmen und Aufrufen",
      aufgabe: "<b>a)</b> Implementiere in <code>Wartezimmer</code> die Methoden <code>einfuegen(Patient pPat)</code> und <code>naechsterPatient()</code>. Die zweite entfernt den vordersten Patienten und gibt ihn zurück, bei leerer Schlange <code>null</code>. <b>b)</b> Implementiere in <code>WartezimmerUI</code> die Methoden <code>aufnehmen()</code> und <code>aufrufen()</code>.",
      links: `<p><b>aufnehmen()</b> fragt nach Name und Krankenkasse, erzeugt ein Patienten-Objekt und übergibt es an <code>einfuegen()</code>.</p><p><b>aufrufen()</b> holt den nächsten Patienten und gibt seine Daten aus. Denke an das leere Wartezimmer.</p><p>Texteingaben liest du mit <code>Console.readln()</code>.</p>`,
      tipps: ["In <code>naechsterPatient()</code> ist die Reihenfolge entscheidend: erst merken, dann entfernen, dann zurückgeben.", "Was liefert <code>front()</code> bei einer leeren Queue? Brauchst du dann überhaupt ein <code>if</code>?"],
      loesung: `<p class="t2">a) Klasse Wartezimmer</p>${java("k3/Wartezimmer.java#grund")}<p class="t2">b) Klasse WartezimmerUI</p>${java("k3/WartezimmerUI.java#uigrund")}` },
    { id: "k3-8", typ: "aufgabe", titel: "Aufgabe 3.5: Zählen und Leeren",
      aufgabe: "<b>a)</b> <code>alleLoeschen()</code> leert die Schlange. <b>b)</b> <code>anzahl()</code> gibt die Zahl der Wartenden zurück. Danach muss die Schlange <b>genau so aussehen wie vorher</b>. Entwickle zuerst einen Algorithmus (Aktivitätsdiagramm oder Umgangssprache). <b>c)</b> Ergänze <code>status()</code> und <code>beenden()</code> in der Oberfläche.",
      links: `<p>Die Schwierigkeit: Du kommst immer nur an das <b>vorderste</b> Element heran. Im Queue-Labor (Auftrag 1) hast du die Idee schon ausprobiert.</p><div class="szene" data-szene="a" style="height:300px"></div>`, szenen: { get a() { return { ...Q(["Meier", "Peters", "Schmidt"]), h: 330 }; } },
      tipps: ["Stelle das vorderste Element hinten wieder an und zähle dabei mit.", "Woran erkennst du, dass die Runde vollständig ist? Merke dir vorher, wer vorn stand.", "Behandle die leere Schlange zuerst. Danach passt eine do-while-Schleife."],
      loesung: `<p><b>Algorithmus:</b> Falls die Schlange leer ist, gib 0 zurück. Sonst merke dir den ersten Patienten. Wiederhole: Stelle den vordersten hinten an, entferne ihn vorn, erhöhe den Zähler, bis der gemerkte Patient wieder vorn steht.</p>${java("k3/Wartezimmer.java#alle")}${java("k3/Wartezimmer.java#anzahl")}<p>Hier ist <code>!=</code> richtig: Es soll geprüft werden, ob es <b>dasselbe Objekt</b> ist.</p>${java("k3/WartezimmerUI.java#uistatus")}` },
    { id: "k3-9", typ: "aufgabe", titel: "Aufgabe 3.6: Jemand geht vorzeitig",
      aufgabe: "<code>boolean loeschen(String pName)</code> entfernt den Patienten mit diesem Namen. Alle anderen behalten ihre Reihenfolge. Die Methode gibt <code>true</code> zurück, falls jemand entfernt wurde, sonst <code>false</code>. Namen kommen nicht doppelt vor. <b>a)</b> Algorithmus, <b>b)</b> Implementierung, <b>c)</b> Methode <code>entfernen()</code> und neuer Menüpunkt.",
      links: `<p>Das entspricht Auftrag 2 im Queue-Labor.</p><p><b>Teste diese Fälle:</b></p><ul><li>Der Name steht vorn, in der Mitte oder hinten.</li><li>Der Name kommt nicht vor.</li><li>Die Schlange ist leer.</li><li>Nur diese eine Person wartet.</li></ul>`,
      tipps: ["Drehe wieder eine volle Runde. Wer den gesuchten Namen hat, wird nicht wieder angestellt.", "Der Trick mit dem gemerkten Ersten ist hier riskant: Was ist, wenn gerade er entfernt wird? Einfacher: Bestimme vorher <code>anzahl()</code> und verwende eine for-Schleife.", "Namen vergleichst du mit <code>equals()</code>."],
      loesung: `<p>Die for-Schleife läuft genau so oft, wie Elemente in der Schlange sind. So funktioniert die Methode auch dann, wenn der erste Patient entfernt wird.</p>${java("k3/Wartezimmer.java#loeschen")}${java("k3/WartezimmerUI.java#uientfernen")}` }
  ]
};

Lehrgang.start(KURS);
