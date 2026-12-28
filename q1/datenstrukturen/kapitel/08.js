"use strict";
const JAVA = {
 "k8a/Vokabeltrainer.java#ausgeben": "public void ausgeben()\n{\n    vListe.toFirst();\n    while (vListe.hasAccess())                 // äußere Liste\n    {\n        Vokabel v = vListe.getContent();\n        Console.println(v.getBegriff() + \":\");\n        List<String> liste = v.getÜbersetzungen();\n        liste.toFirst();\n        while (liste.hasAccess())              // innere Liste\n        {\n            Console.println(\"  - \" + liste.getContent());\n            liste.next();\n        }\n        vListe.next();\n    }\n}",
 "k8b/Wochentage.java#wochentag": "public String wochentag(int tag, int monat, int jahr)\n{\n    int m = monat, j = jahr;\n    if (m <= 2)          // Januar und Februar zählen zum Vorjahr\n    {\n        m = m + 10;\n        j = j - 1;\n    }\n    else\n    {\n        m = m - 2;\n    }\n    int c = j / 100;\n    int y = j % 100;\n    int h = ((26 * m - 2) / 10 + tag + y + y / 4 + c / 4 - 2 * c) % 7;\n    if (h < 0)\n    {\n        h = h + 7;\n    }\n    switch (h)\n    {\n        case 0:  return \"Sonntag\";\n        case 1:  return \"Montag\";\n        case 2:  return \"Dienstag\";\n        case 3:  return \"Mittwoch\";\n        case 4:  return \"Donnerstag\";\n        case 5:  return \"Freitag\";\n        default: return \"Samstag\";\n    }\n}",
 "k8c/ZahlenListe.java#fibonacci": "public void fibonacci(int laenge)\n{\n    int a = 1, b = 1;\n    for (int i = 0; i < laenge; i++)\n    {\n        zl.append(a);          // int wird zu Integer (Autoboxing)\n        int neu = a + b;\n        a = b;\n        b = neu;\n    }\n}\n\npublic void ausgabe()\n{\n    zl.toFirst();\n    while (zl.hasAccess())\n    {\n        System.out.println(zl.getContent());\n        zl.next();\n    }\n}"
};
const java = k => code(JAVA[k]);
const VK = [{ b: "laufen", u: ["run", "jog"] }, { b: "schauen", u: ["look", "watch"] }];
const H = (aussen, innen) => SZ.schachtel({ v: VK, aussen, innen });
const KURS = {
  id: "k8", titel: "Kapitel 8: Vertiefung", zurueck: "index.html", weiter: "09_abschluss.html", vorText: "Abschluss ▶",
  karten: [
    { id: "k8-1", typ: "theorie", titel: "Grundlagen: Verschachtelte Datenstrukturen", breite: "breit", zusatz: 1,
      def: "Der Inhalt einer Liste darf selbst Objekte mit eigenen Listen enthalten. Solche Strukturen heißen <b>verschachtelt</b>. Beispiel: Ein Vokabeltrainer hat eine Liste von Vokabeln, und jede Vokabel hat eine Liste von Übersetzungen.",
      links: '<div class="szene" data-szene="a" style="height:400px"></div><p class="klein">Vereinfachtes Objektdiagramm ohne die Knoten (ListNode)</p>', szenen: { get a() { return H(undefined, undefined); } },
      rechts: `${klasse("Vokabeltrainer", ["- vListe: List<Vokabel>"], ["+ hinzufügen()", "+ ausgeben()", "+ main()"])}${klasse("Vokabel", ["- begriff: String", "- üListe: List<String>"], ["+ Vokabel(pb: String)", "+ getBegriff(): String", "+ übersHinzufügen(pü: String)", "+ getÜbersetzungen(): List<String>"])}<p>Die Verschachtelung erkennst du am <b>ContentType</b>: <code>List&lt;Vokabel&gt;</code> und darin <code>List&lt;String&gt;</code>.</p><p>Jede Liste hat ihren <b>eigenen</b> Zeiger <code>current</code>.</p>`,
      sprich: "Eine Liste kann Objekte enthalten, die selbst wieder eine Liste besitzen. So hat jede Vokabel ihre eigenen Übersetzungen. Wichtig ist: Jede Liste hat ihren eigenen aktuellen Zeiger. Die äußere Liste merkt sich also ihre Stelle, während du die innere durchläufst." },
    { id: "k8-f", typ: "film", titel: "Lernfilm: Liste in der Liste", kurz: "Zwei Schleifen, zwei Zeiger", zusatz: 1,
      start: "Der Vokabeltrainer soll alle Vokabeln mit ihren Übersetzungen ausgeben. Dafür brauchen wir zwei Schleifen.",
      code: ["vListe.toFirst();", "while (vListe.hasAccess())", "{", "  Vokabel v = vListe.getContent();", "  System.out.println(v.getBegriff());", "  List<String> l = v.getÜbersetzungen();", "  l.toFirst();", "  while (l.hasAccess())", "  {", '    System.out.println("- "', "        + l.getContent());", "    l.next();", "  }", "  vListe.next();", "}"],
      schritte: [
        { z: 1, s: H(0, undefined), t: "Der blaue Zeiger der äußeren Liste steht auf der ersten Vokabel." },
        { z: [4, 5], k: "laufen", s: H(0, undefined), t: "Zuerst wird der Begriff ausgegeben." },
        { z: [6, 7], s: H(0, 0), t: "Jetzt holen wir die innere Liste. Sie hat ihren eigenen, roten Zeiger." },
        { z: [10, 11], k: "- run", s: H(0, 0), t: "Die erste Übersetzung wird ausgegeben.", f: { f: "Wohin zeigt der blaue Zeiger, während die innere Schleife läuft?", o: ["Er wandert mit", "Er bleibt auf „laufen“", "Er ist null"], r: 1, e: "Nur die innere Liste bewegt sich. Die äußere wartet.", t: "Welche der beiden Listen führt gerade next aus?" }, sp: "Die erste Übersetzung wird ausgegeben. Und wohin zeigt der blaue Zeiger, während die innere Schleife läuft?" },
        { z: [12, 10, 11], k: "- jog", s: H(0, 1), t: "Die innere Schleife geht weiter zur zweiten Übersetzung." },
        { z: [12, 8], s: H(0, null), t: "Die innere Liste ist durchlaufen. Die innere Schleife endet." },
        { z: 14, s: H(1, undefined), t: "Erst jetzt rückt der blaue Zeiger zur nächsten Vokabel." },
        { z: [4, 5, 6, 7], k: "schauen", s: H(1, 0), t: "Alles beginnt von vorn, nun mit der inneren Liste der zweiten Vokabel." },
        { z: [10, 11, 12], k: "- look\n- watch", s: H(1, null), t: "Auch ihre Übersetzungen werden nacheinander ausgegeben." },
        { z: [14, 2], s: H(null, undefined), t: "Der blaue Zeiger ist am Ende angekommen. Alle Vokabeln sind ausgegeben." }],
      ende: ["Für jede Ebene brauchst du eine eigene Schleife.", "Jede Liste hat ihren eigenen Zeiger current.", "Die innere Schleife läuft für jede Vokabel vollständig durch."], schluss: "Implementiere die Methode auf der nächsten Karte.", schlussSp: "Für jede Ebene brauchst du eine eigene Schleife, und jede Liste hat ihren eigenen Zeiger. Die innere Schleife läuft für jede Vokabel einmal komplett durch." },
    { id: "k8-2", typ: "aufgabe", titel: "Aufgabe 8.1: Vokabeln ausgeben", zusatz: 1,
      aufgabe: "<b>a)</b> Zeichne ein vollständiges Objektdiagramm mit den Vokabeln laufen (run, jog) und schauen (look, watch), <b>mit allen ListNode-Objekten</b>. <b>b)</b> Implementiere <code>ausgeben()</code> der Klasse <code>Vokabeltrainer</code>. <b>c)</b> Was passiert, wenn man <code>liste.toFirst()</code> für die innere Liste vergisst?",
      links: `<p>Gewünschte Ausgabe:</p><div class="konsole" style="max-height:none">laufen:
  - run
  - jog
schauen:
  - look
  - watch</div>`,
      tipps: ["a) Zähle zuerst: Wie viele Listen, wie viele Knoten, wie viele Vokabeln, wie viele Strings?", "b) Das Standardmuster kommt zweimal vor, einmal innerhalb des anderen.", "b) Hole die innere Liste mit <code>getÜbersetzungen()</code> in eine eigene Variable."],
      loesung: `<p><b>a)</b> Das Diagramm enthält 1 Vokabeltrainer, 3 List-Objekte, 6 ListNode-Objekte, 2 Vokabeln und 6 Strings (2 Begriffe, 4 Übersetzungen). Jeder Knoten zeigt mit <code>content</code> auf seinen Inhalt und mit <code>next</code> auf den Nachfolger oder auf <code>null</code>.</p><p><b>b)</b></p>${java("k8a/Vokabeltrainer.java#ausgeben")}<p><b>c)</b> Nach dem Befüllen ist <code>current</code> der inneren Liste <code>null</code>. Die innere Schleife liefe gar nicht, es erschienen nur die Begriffe.</p>` },
    { id: "k8-3", typ: "theorie", titel: "Grundlagen: Die switch-Anweisung", breite: "breit", zusatz: 1,
      def: "<code>switch</code> wählt anhand des <b>Werts einer Variablen</b> einen von mehreren Fällen aus. Das ist übersichtlicher als eine lange Kette aus <code>if … else if</code>.",
      links: `<div style="display:flex;gap:10px"><div style="flex:1">${code(`switch (wahl)
{
    case 1:
        aufnehmen();
        break;
    case 2:
        aufrufen();
        break;
    case 3:
        break;
    default:
        System.out.println("Falsch");
        break;
}`, false)}</div><div style="flex:1">${code(`if (wahl == 1)
{
    aufnehmen();
}
else if (wahl == 2)
{
    aufrufen();
}
else if (wahl != 3)
{
    System.out.println("Falsch");
}`, false)}</div></div><p style="margin-top:10px">Beide Programmteile tun dasselbe.</p>`,
      rechts: `<ul><li>Erlaubt sind unter anderem <code>int</code>, <code>char</code> und <code>String</code>, nicht aber <code>double</code> oder <code>boolean</code>.</li><li>Jeder Fall endet mit <code>break</code> (oder <code>return</code>).</li><li><code>default</code> gilt, wenn kein Fall passt.</li></ul><p><b>Vorsicht:</b> Fehlt das <code>break</code>, läuft das Programm in den <b>nächsten Fall weiter</b>. Manchmal ist das gewollt, meistens ist es ein Fehler.</p><p><b>Probiere es aus:</b> Baue das Menü deines Adressbuchs auf <code>switch</code> um.</p>`,
      sprich: "Mit switsch wählst du zwischen mehreren Fällen. Jeder Fall beginnt mit einem Wert und endet mit brehk. Vergisst du das brehk, läuft das Programm einfach in den nächsten Fall hinein. Der Standardfall am Ende fängt alles auf, was sonst nicht passt." },
    { id: "k8-4", typ: "aufgabe", titel: "Aufgabe 8.2: An welchem Tag bist du geboren?", zusatz: 1,
      aufgabe: "Die <b>Gaußsche Wochentagsformel</b> berechnet den Wochentag zu jedem Datum ab dem 15.10.1582. Implementiere <code>String wochentag(int tag, int monat, int jahr)</code>. Verwende <code>switch</code>, um aus der Zahl h den Namen des Tages zu machen.",
      links: `<p><b>Algorithmus</b> (t = Tag, m = Monat, j = Jahr, alles ganze Zahlen)</p><ol><li>Falls <b>m ≤ 2</b>: Erhöhe m um 10 und verringere j um 1. Sonst verringere m um 2.</li><li>c = j / 100 und y = j % 100</li><li>h = ((26·m − 2) / 10 + t + y + y/4 + c/4 − 2·c) % 7</li><li>Falls h &lt; 0 ist, erhöhe h um 7.</li></ol><p>0 bedeutet Sonntag, 1 Montag und so weiter. <code>/</code> ist die ganzzahlige Division, <code>%</code> der Rest.</p><p><b>Teste:</b> Der 24.12.2026 ist ein Donnerstag, der 1.1.2000 war ein Samstag.</p>`,
      tipps: ["Arbeite mit eigenen Variablen für m und j, damit die Parameter unverändert bleiben.", "In einer Methode mit Rückgabewert darf im <code>case</code> direkt <code>return</code> stehen. Dann ist kein <code>break</code> nötig."],
      loesung: `${java("k8b/Wochentage.java#wochentag")}<p>Schritt 1 gilt für Januar <b>und</b> Februar: Das Jahr beginnt in dieser Rechnung im März, damit ein Schalttag ganz am Ende liegt.</p>` },
    { id: "k8-5", typ: "theorie", titel: "Grundlagen: Struktogramme", breite: "breit", zusatz: 1,
      def: "Ein <b>Struktogramm</b> (Nassi-Shneiderman-Diagramm) stellt einen Algorithmus durch ineinander geschachtelte Rechtecke dar. Es kann neben dem Aktivitätsdiagramm in Prüfungen vorkommen.",
      links: `<p class="t2">Alle Patienten einer Queue ausgeben</p>${struktogramm([["i", "Queue leer?", [["a", "Ausgabe: „leer“"]], [["a", "erster = front"], ["d", "solange front ≠ erster", [["a", "p = front"], ["a", "Ausgabe: Name von p"], ["a", "enqueue(p)"], ["a", "dequeue"]]]]]])}`,
      rechts: `<p>Bausteine:</p>${[[["a", "einfache Anweisung"]], [["w", "solange Bedingung (while, for)", [["a", "Schleifenkörper"]]]], [["d", "solange Bedingung (do-while)", [["a", "Schleifenkörper"]]]], [["i", "Bedingung?", [["a", "ja-Zweig"]], [["a", "nein-Zweig"]]]]].map(x => `<div style="margin-bottom:8px">${struktogramm(x)}</div>`).join("")}<p style="margin-top:10px">Bei <code>while</code> steht die Bedingung <b>oben</b>, bei <code>do-while</code> <b>unten</b>. Ein leerer Zweig wird mit ∅ gekennzeichnet.</p>`,
      sprich: "Ein Struktogramm zeigt einen Algorithmus als Rechteck, das aus weiteren Rechtecken besteht. Schleifen erkennst du am Balken an der linken Seite. Steht die Bedingung oben, wird vor jedem Durchlauf geprüft. Steht sie unten, wird danach geprüft." },
    { id: "k8-6", typ: "aufgabe", titel: "Aufgabe 8.3: Struktogramme lesen und zeichnen", zusatz: 1,
      aufgabe: "<b>a)</b> Stelle den Quellcode links als Struktogramm dar. <b>b)</b> Beschreibe den Algorithmus im rechten Struktogramm mit eigenen Worten.",
      links: `<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:1">${code(`public void kontaktEinfügen(Kontakt pNeu)
{
  liste.toFirst();
  while (liste.hasAccess())
  {
    Kontakt k = liste.getContent();
    if (pNeu.getNachname().compareTo(
          k.getNachname()) < 0)
    {
      liste.insert(pNeu);
      break;
    }
    liste.next();
  }
  if (!liste.hasAccess())
  {
    liste.append(pNeu);
  }
}`, false).replace("<pre", '<pre style="font-size:12px"')}</div><div style="width:270px">${struktogramm([["a", "Eingabe: name"], ["a", "toFirst"], ["w", "solange hasAccess", [["a", "k = getContent"], ["i", "Name von k = name?", [["a", "break"]], [["a", "next"]]]]], ["i", "hasAccess?", [["a", "Ausgabe: Daten von k"]], [["a", "Ausgabe: „nicht gefunden“"]]]]).replace("stk", 'stk" style="min-width:0;width:100%;font-size:13px')}</div></div>`,
      tipps: ["a) <code>break</code> beendet die Schleife sofort. Schreibe es als eigene Anweisung in den ja-Zweig.", "a) Der nein-Zweig der ersten Verzweigung ist leer. Kennzeichne ihn mit ∅.", "b) Wann ist <code>hasAccess</code> nach der Schleife noch wahr?"],
      loesung: `<p><b>a)</b></p>${struktogramm([["a", "toFirst"], ["w", "solange hasAccess", [["a", "k = getContent"], ["i", "pNeu alphabetisch vor k?", [["a", "insert(pNeu)"], ["a", "break"]], [["a", "∅"]]], ["a", "next"]]], ["i", "hasAccess?", [["a", "∅"]], [["a", "append(pNeu)"]]]])}<p style="margin-top:10px"><b>b)</b> Der Benutzer gibt einen Namen ein. Die Liste wird vom Anfang an durchlaufen, bis ein Kontakt mit diesem Namen gefunden oder das Ende erreicht ist. Wurde er gefunden, gibt es nach dem Abbruch noch ein aktuelles Element, und die Daten des Kontakts werden ausgegeben. Sonst erscheint „nicht gefunden“.</p>` },
    { id: "k8-7", typ: "theorie", titel: "Grundlagen: Entwurfs- und Implementationsdiagramm", breite: "schmal", zusatz: 1,
      def: "Beim <b>Entwurf</b> modellierst du die Situation, unabhängig von der Programmiersprache. Das <b>Implementationsdiagramm</b> ergänzt alles, was man zum Programmieren in Java braucht.",
      links: `<table class="tab" style="font-size:16px;width:100%"><tr><th></th><th>Entwurfsdiagramm</th><th>Implementationsdiagramm</th></tr><tr><td>Datentypen</td><td>allgemein: Text, Zahl, Wahrheitswert</td><td>Java: <code>String</code>, <code>int</code>, <code>double</code>, <code>boolean</code></td></tr><tr><td>Sammlungen</td><td><code>Datensammlung&lt;Produkt&gt;</code></td><td>konkret: Array, <code>List&lt;Produkt&gt;</code> …</td></tr><tr><td>Methoden</td><td>nur die wichtigen, ohne Parameter</td><td>alle, mit Parametern, Rückgabetypen, Konstruktoren, get- und set-Methoden</td></tr><tr><td>Sichtbarkeit</td><td>fehlt</td><td><code>+</code> öffentlich, <code>-</code> privat</td></tr></table><div class="pfeilz" style="margin-top:14px">${klasse("Lager", ["kapazität: Zahl", "Datensammlung<Produkt>"], ["einlagern", "auslagern", "inventur"])}<span>wird zu →</span>${klasse("Lager", ["- kapazität: double", "- produkte: List<Produkt>"], ["+ Lager(pk: double)", "+ getKapazität(): double", "+ einlagern(pp: Produkt)", "+ auslagern(pName: String, pa: int): Produkt", "+ inventur()"])}</div>`,
      rechts: `<p><b>Warum zwei Diagramme?</b></p><p>Zu Beginn stehen die Fragen: Welche Daten gibt es? Was gehört zusammen? Was soll möglich sein?</p><p>Ob du ein Array oder eine Liste verwendest, entscheidest du erst danach.</p>`,
      sprich: "Im Entwurf klärst du zuerst, welche Daten es gibt und was man damit tun kann. Java spielt dabei noch keine Rolle. Danach triffst du die technischen Entscheidungen, zum Beispiel für eine Liste. Diese Einzelheiten stehen im Implementationsdiagramm." },
    { id: "k8-8", typ: "theorie", titel: "Grundlagen: Wrapper-Klassen", breite: "breit", zusatz: 1,
      def: "Einfache Datentypen wie <code>int</code> sind keine Klassen und dürfen nicht als ContentType stehen: <code>List&lt;int&gt;</code> ist <b>nicht möglich</b>. <b>Wrapper-Klassen</b> verpacken einen einfachen Wert in ein Objekt: <code>Integer</code>, <code>Double</code>, <code>Boolean</code>, <code>Character</code>.",
      links: code(`List<Double> zahlen = new List<Double>();

zahlen.append(4.0);             // double wird zu Double
zahlen.append(9.0);

double summe = 0.0;
zahlen.toFirst();
while (zahlen.hasAccess())
{
    summe = summe + zahlen.getContent();   // Double zu double
    zahlen.next();
}
System.out.println(Math.sqrt(summe));      // Wurzel aus 13`),
      rechts: `<p>Java wandelt automatisch um. Das heißt <b>Autoboxing</b> (einpacken) und <b>Unboxing</b> (auspacken).</p><p>Ausdrücklich ginge es so:</p>${code(`Double z = Double.valueOf(4.0);
double d = z.doubleValue();`, false)}<p style="margin-top:8px"><b>Zwei Fallen</b></p><ul><li>Vergleiche Wrapper-Objekte mit <code>equals()</code>. <code>==</code> vergleicht die Referenzen.</li><li>Ist das Objekt <code>null</code>, bricht das Auspacken mit einer NullPointerException ab.</li></ul>`,
      sprich: "Eine Liste kann nur Objekte aufnehmen, keine einfachen Zahlen. Deshalb gibt es Verpackungen: Wrapper-Klassen. Aus einer Zahl wird ein Objekt mit einer Zahl darin. Java packt für dich automatisch ein und aus." },
    { id: "k8-9", typ: "aufgabe", titel: "Aufgabe 8.4: Eine Liste voller Fibonacci-Zahlen", zusatz: 1,
      aufgabe: "Die Fibonacci-Folge beginnt mit 1, 1. Jede weitere Zahl ist die Summe der beiden vorigen. Implementiere in der Klasse <code>ZahlenListe</code> mit dem Attribut <code>List&lt;Integer&gt; zl</code> die Methoden <b>a)</b> <code>fibonacci(int laenge)</code>, die die Liste mit so vielen Folgengliedern füllt, und <b>b)</b> <code>ausgabe()</code>. <b>c)</b> Was passiert ab dem 47. Folgenglied?",
      links: `<p style="font-size:20px">1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …</p><p>f<sub>n</sub> = f<sub>n−1</sub> + f<sub>n−2</sub></p>`,
      tipps: ["Merke dir immer die letzten beiden Zahlen in <code>int</code>-Variablen.", "Prüfe die Sonderfälle: Länge 0, 1 und 2.", "c) Der größte <code>int</code>-Wert ist 2 147 483 647."],
      loesung: `${java("k8c/ZahlenListe.java#fibonacci")}<p><b>c)</b> f<sub>46</sub> = 1 836 311 903 passt noch in <code>int</code>. f<sub>47</sub> = 2 971 215 073 ist zu groß. Es gibt keine Fehlermeldung, sondern einen <b>Überlauf</b>: Das Ergebnis wird negativ. Mit <code>long</code> und <code>Long</code> kommt man bis f<sub>92</sub>, darüber hinaus hilft die Klasse <code>BigInteger</code>.</p>` }
  ]
};

Lehrgang.start(KURS);
