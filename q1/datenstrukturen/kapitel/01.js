"use strict";
const JAVA = {
 "k1/Kunde.java#kunde": "public class Kunde\n{\n    private String name;\n    private Konto kto;\n    private Depot dep;\n\n    public Kunde(String pn)\n    {\n        name = pn;\n    }\n\n    public String getName()\n    {\n        return name;\n    }\n\n    public void setKonto(Konto pk)\n    {\n        kto = pk;\n    }\n\n    public Konto getKonto()\n    {\n        return kto;\n    }\n\n    public void setDepot(Depot pd)\n    {\n        dep = pd;\n    }\n\n    public Depot getDepot()\n    {\n        return dep;\n    }\n\n    public boolean hatDepot()\n    {\n        return dep != null;\n    }\n}",
 "k1/Bank.java#start": "private Kunde kd1, kd2, kd3;\nprivate Konto kto1, kto2, kto3;\nprivate Depot dep1, dep2;\n\npublic Bank()\n{\n    kd1 = new Kunde(\"Albers\");\n    kd2 = new Kunde(\"Becker\");\n    kd3 = new Kunde(\"Cohn\");\n    kto1 = new Konto(1001);\n    kto2 = new Konto(1002);\n    kto3 = new Konto(1003);\n    dep1 = new Depot(\"Bosch\");\n    dep2 = new Depot(\"VW\");\n}\n\npublic void anfangsWerte()\n{\n    kd1.setKonto(kto1);\n    kd2.setKonto(kto2);\n    kd3.setKonto(kto3);\n    kd1.setDepot(dep1);\n    kd2.setDepot(dep2);\n    // kd3 hat kein Depot: Die Referenz bleibt null.\n\n    dep1.setKurs(25.0);\n    dep2.setKurs(110.0);\n    kto1.einzahlen(1000.0);\n    kto2.einzahlen(500.0);\n    kto3.einzahlen(250.0);\n}",
 "k1/Bank.java#konto": "public void kontoBearbeiten(Kunde kd)\n{\n    Konto k = kd.getKonto();\n    if (k == null)\n    {\n        Console.println(kd.getName() + \" hat kein Konto.\");\n        return;\n    }\n    Console.println(kd.getName() + \", Konto \" + k.getNummer()\n        + \": \" + k.getStand() + \" Euro\");\n    Console.println(\"1: Einzahlen   2: Auszahlen\");\n    int wahl = Console.readInt();\n    if (wahl != 1 && wahl != 2)\n    {\n        Console.println(\"Falsche Eingabe.\");\n        return;\n    }\n    Console.print(\"Betrag: \");\n    double betrag = Console.readDouble();\n\n    if (betrag <= 0.0)\n    {\n        Console.println(\"Der Betrag muss positiv sein.\");\n    }\n    else if (wahl == 1)\n    {\n        k.einzahlen(betrag);\n    }\n    else if (betrag <= k.getStand())\n    {\n        k.abheben(betrag);\n    }\n    else\n    {\n        Console.println(\"Nicht genug Geld auf dem Konto.\");\n    }\n    Console.println(\"Neuer Stand: \" + k.getStand() + \" Euro\");\n}",
 "k1/Bank.java#depot": "public void depotBearbeiten(Kunde kd)\n{\n    Konto k = kd.getKonto();\n    Depot d = kd.getDepot();\n    if (k == null || d == null)\n    {\n        Console.println(\"Konto oder Depot fehlt.\");\n        return;\n    }\n    Console.println(kd.getName() + \", Konto \" + k.getNummer()\n        + \": \" + k.getStand() + \" Euro\");\n    Console.println(d.getAktie() + \", Kurs \" + d.getKurs()\n        + \", Anteile: \" + d.getAnzahl());\n    Console.println(\"1: Kaufen   2: Verkaufen\");\n    int wahl = Console.readInt();\n    Console.print(\"Anzahl: \");\n    int anz = Console.readInt();\n    double preis = anz * d.getKurs();\n\n    if (anz <= 0)\n    {\n        Console.println(\"Die Anzahl muss positiv sein.\");\n    }\n    else if (wahl == 1 && preis <= k.getStand())\n    {\n        k.abheben(preis);\n        d.kaufen(anz);\n    }\n    else if (wahl == 2 && anz <= d.getAnzahl())\n    {\n        d.verkaufen(anz);\n        k.einzahlen(preis);\n    }\n    else\n    {\n        Console.println(\"Das ist nicht möglich.\");\n    }\n    Console.println(\"Stand: \" + k.getStand()\n        + \" Euro, Anteile: \" + d.getAnzahl());\n}",
 "k1/Bank.java#main": "public Kunde kundeWaehlen()\n{\n    Kunde gefunden = null;\n    while (gefunden == null)\n    {\n        Console.print(\"Name: \");\n        String name = Console.readln();\n        if (name.equals(kd1.getName()))      { gefunden = kd1; }\n        else if (name.equals(kd2.getName())) { gefunden = kd2; }\n        else if (name.equals(kd3.getName())) { gefunden = kd3; }\n        else { Console.println(\"Unbekannter Name.\"); }\n    }\n    return gefunden;\n}\n\npublic void main()\n{\n    String weiter;\n    anfangsWerte();\n    do\n    {\n        Kunde kd = kundeWaehlen();\n        int wahl = 1;\n        if (kd.hatDepot())\n        {\n            Console.println(\"1: Konto   2: Depot\");\n            wahl = Console.readInt();\n        }\n        if (wahl == 2) { depotBearbeiten(kd); }\n        else           { kontoBearbeiten(kd); }\n\n        Console.print(\"Weiterer Kunde? (j/n) \");\n        weiter = Console.readln();\n    } while (weiter.equals(\"j\"));\n}"
};
const java = k => code(JAVA[k]);
const R = (id, gr, c) => ({ id, titel: ": Raumschiff", z: ["groesse = " + gr], c });
const F1 = (anz, a, b, ak, obj, neu) => SZ.zeiger({ zahl: [["anzahl", anz, neu === "anzahl" ? "blau" : ""]], vars: [["rs1", a, neu === "rs1" ? "blau" : ""], ["rs2", b, neu === "rs2" ? "blau" : ""], ["aktuell", ak, neu === "aktuell" ? "blau" : ""]], obj, schritt: 96, oschritt: 150 });
const M1 = (anz, a, b, ak, g1, g2, n) => [["1000", "anzahl", anz], ["1004", "rs1", a], ["1008", "rs2", b], ["1012", "aktuell", ak]].concat(g1 !== null ? [["1040", "groesse (1. Raumschiff)", g1]] : [], g2 !== null ? [["1060", "groesse (2. Raumschiff)", g2]] : []).map(z => z.concat([z[1] === n]));
const SX = (id, t, c) => ({ id, titel: ": String", z: ['"' + t + '"'], c });
const KURS = {
  id: "k1", titel: "Kapitel 1: Referenzen", zurueck: "index.html", weiter: "02_dynamisch.html",
  karten: [
    { id: "k1-1", typ: "theorie", titel: "Grundlagen: Referenz und Objekt", breite: "breit",
      def: "Eine Variable mit <b>einfachem Datentyp</b> (<code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code> …) enthält direkt einen <b>Wert</b>. Eine Variable, deren Typ eine <b>Klasse</b> ist, enthält eine <b>Referenz</b>: einen Verweis (Zeiger) auf ein Objekt.",
      links: code(`public class WeltraumSim
{
    private int anzahl;          // einfacher Datentyp
    private Raumschiff rs1;      // Referenz

    public WeltraumSim()
    {
        rs1 = new Raumschiff();  // Objekt erzeugen
    }
}`) + '<div class="szene" data-szene="a" style="height:240px;margin-top:10px"></div>',
      szenen: { get a() { return { ...SZ.zeiger({ zahl: [["anzahl", 0]], vars: [["rs1", "a"], ["rs2", null]], obj: [R("a", "0.0")], schritt: 80 }), h: 250 }; } },
      rechts: `<p>Attribute bekommen einen Anfangswert: Zahlen sind <code>0</code>, Referenzen sind <code>null</code>, sie zeigen also auf <b>kein Objekt</b>.</p>
        <p><code>new</code> erzeugt ein Objekt. Die Zuweisung lässt die Variable darauf zeigen.</p>
        <p><b>Vorsicht:</b> Ein Methodenaufruf über eine Referenz, die <code>null</code> ist, beendet das Programm mit einer <b>NullPointerException</b>.</p>
        <p>Der <b>Garbage Collector</b> gibt den Speicher von Objekten frei, die über keine Referenz mehr erreichbar sind.</p>`,
      sprich: "Eine Zahl steht direkt in ihrer Variablen. Bei Objekten ist das anders. Die Variable enthält nur eine Referenz, also einen Zeiger auf das Objekt. Solange du noch kein Objekt zugewiesen hast, zeigt die Referenz auf null, also ins Leere. Erst mit new entsteht ein Objekt." },
    { id: "k1-f", typ: "film", titel: "Lernfilm: Zeiger und Objekte", kurz: "Was passiert bei new, bei einer Zuweisung und bei null?",
      start: "In diesem Film siehst du, wie Referenzen auf Objekte zeigen. An zwei Stellen bist du gefragt.",
      code: ["private int anzahl;", "private Raumschiff rs1, rs2, aktuell;", "", "anzahl = 2;", "rs1 = new Raumschiff();", "rs2 = new Raumschiff();", "aktuell = rs1;", "aktuell.setGroesse(200.0);", "aktuell = rs2;", "aktuell.setGroesse(350.0);", "rs1 = null;"],
      schritte: [
        { z: [1, 2], s: F1(0, null, null, null, []), mem: M1(0, "null", "null", "null", null, null), t: "Die Attribute sind deklariert. Die Zahl hat den Wert 0. Die drei Referenzen zeigen noch auf kein Objekt." },
        { z: 4, s: F1(2, null, null, null, [], "anzahl"), mem: M1(2, "null", "null", "null", null, null, "anzahl"), t: "Eine Zahl wird direkt in der Variablen gespeichert.", f: { f: "Was würde jetzt bei rs1.setGroesse(200.0) passieren?", o: ["Es entsteht ein Raumschiff", "Das Programm bricht ab", "Nichts"], r: 1, e: "rs1 ist null. Ohne Objekt gibt es auch keine Methode: NullPointerException.", t: "Worauf zeigt rs1 im Moment?" }, sp: "Eine Zahl wird direkt in der Variablen gespeichert. Und jetzt du: Was würde passieren, wenn wir für das erste Raumschiff schon eine Methode aufrufen?" },
        { z: 5, s: F1(2, "a", null, null, [R("a", "0.0", "neu")], "rs1"), mem: M1(2, "1040", "null", "null", "0.0", null, "rs1"), t: "<code>new</code> erzeugt ein Raumschiff. Die Referenz <code>rs1</code> zeigt jetzt auf dieses Objekt.", sp: "Mit new entsteht ein Raumschiff. Die erste Referenz zeigt jetzt auf dieses Objekt." },
        { z: 6, s: F1(2, "a", "b", null, [R("a", "0.0"), R("b", "0.0", "neu")], "rs2"), mem: M1(2, "1040", "1060", "null", "0.0", "0.0", "rs2"), t: "Jedes weitere <code>new</code> erzeugt ein eigenes, neues Objekt.", sp: "Jedes weitere new erzeugt ein eigenes, neues Objekt." },
        { z: 7, s: F1(2, "a", "b", "a", [R("a", "0.0"), R("b", "0.0")], "aktuell"), mem: M1(2, "1040", "1060", "1040", "0.0", "0.0", "aktuell"), t: "Die Zuweisung kopiert nur den Zeiger, nicht das Objekt. Zwei Referenzen zeigen auf dasselbe Raumschiff." },
        { z: 8, s: F1(2, "a", "b", "a", [R("a", "200.0", "neu"), R("b", "0.0")]), mem: M1(2, "1040", "1060", "1040", "200.0", "0.0", "groesse (1. Raumschiff)"), t: "Die Methode ändert das Objekt, auf das <code>aktuell</code> zeigt.", f: { f: "Welchen Wert liefert jetzt rs1.getGroesse()?", o: ["0.0", "200.0", "null"], r: 1, e: "rs1 und aktuell zeigen auf dasselbe Objekt, also sieht man die Änderung über beide.", t: "Verfolge die beiden Pfeile. Wie viele Objekte sind betroffen?" }, sp: "Die Methode ändert das Objekt, auf das aktuell zeigt. Welche Größe bekommst du nun, wenn du über die erste Referenz fragst?" },
        { z: 9, s: F1(2, "a", "b", "b", [R("a", "200.0"), R("b", "0.0")], "aktuell"), mem: M1(2, "1040", "1060", "1060", "200.0", "0.0", "aktuell"), t: "Jetzt wird die Referenz umgehängt. Das erste Raumschiff bleibt unverändert." },
        { z: 10, s: F1(2, "a", "b", "b", [R("a", "200.0"), R("b", "350.0", "neu")]), mem: M1(2, "1040", "1060", "1060", "200.0", "350.0", "groesse (2. Raumschiff)"), t: "Derselbe Methodenaufruf wirkt nun auf das zweite Raumschiff." },
        { z: 11, s: F1(2, null, "b", "b", [R("a", "200.0", "weg"), R("b", "350.0")], "rs1"), mem: M1(2, "null", "1060", "1060", "200.0", "350.0", "rs1"), t: "Auf das erste Raumschiff zeigt keine Referenz mehr. Es ist nicht mehr erreichbar." },
        { z: 11, s: (() => { const s = F1(2, null, "b", "b", [R("a", "200.0"), R("b", "350.0")]); s.i = s.i.filter(x => x.k !== "o_a"); return s; })(), mem: M1(2, "null", "1060", "1060", "frei", "350.0"), t: "Der Garbage Collector darf den Speicher jetzt wieder freigeben.", sp: "Der Garbage Collector darf den Speicher jetzt wieder freigeben." }],
      ende: ["Referenzen zeigen auf Objekte oder auf null.", "Eine Zuweisung kopiert den Zeiger, nicht das Objekt.", "Was niemand mehr erreicht, wird aufgeräumt."], schluss: "Tippe auf „Speicher zeigen“ und sieh dir den Film noch einmal mit Adressen an." , schlussSp: "Referenzen zeigen auf Objekte oder auf null. Eine Zuweisung kopiert nur den Zeiger. Und was niemand mehr erreicht, wird aufgeräumt." },
    { id: "k1-2", typ: "theorie", titel: "Grundlagen: Vergleichen mit == und equals()", breite: "breit",
      def: "<code>==</code> prüft bei Referenzen, ob beide auf <b>dasselbe Objekt</b> zeigen. <code>equals()</code> vergleicht bei <code>String</code> den <b>Inhalt</b>, also die Zeichen.",
      links: code(`String a = new String("Heute");
String b = new String("Heute");
String c = a;

System.out.println(a == b);        // false
System.out.println(a == c);        // true
System.out.println(a.equals(b));   // true`) + '<div class="szene" data-szene="a" style="height:270px;margin-top:10px"></div>',
      szenen: { get a() { return { ...SZ.zeiger({ vars: [["a", "x"], ["b", "y"], ["c", "x"]], obj: [SX("x", "Heute"), SX("y", "Heute")], schritt: 74 }), h: 260 }; } },
      rechts: `<p>Strings vergleichst du immer mit <code>equals()</code>:</p>${code('if (name.equals("Ada")) { … }', false)}
        <p style="margin-top:8px"><b>Achtung bei eigenen Klassen:</b> <code>equals()</code> vergleicht den Inhalt nicht von selbst. Ohne eigene Implementierung arbeitet es wie <code>==</code>. Für zwei Objekte der Klasse <code>Raumschiff</code> musst du die Attribute selbst vergleichen oder <code>equals()</code> überschreiben.</p>
        <p>Bei einfachen Datentypen wie <code>int</code> vergleicht <code>==</code> die Werte.</p>`,
      sprich: "Zwei gleiche Gleichheitszeichen fragen: Ist es dasselbe Objekt? Die Methode ihkwels fragt bei Texten: Ist es der gleiche Inhalt? Zwei verschiedene Objekte können also den gleichen Text enthalten. Bei eigenen Klassen musst du selbst festlegen, was gleich bedeutet." },
    { id: "k1-3", typ: "zeiger", titel: "Interaktive Karte 1.1: Zeiger setzen",
      aufgabe: "Führe das Programm Zeile für Zeile aus. Tippe jeweils <b>die Variable</b> an, die sich ändert, und dann <b>das Objekt</b>, auf das sie danach zeigt.",
      code: ["String s1, s2, s3, s4;", 's1 = new String("ABC");', 's1 = new String("XYZ");', 's2 = new String("ABC");', "s3 = s1;", 's4 = new String("XYZ");'],
      vars: ["s1", "s2", "s3", "s4"],
      zeilen: [
        { z: 2, v: "s1", o: "a", obj: SX("a", "ABC"), t: "new erzeugt ein neues Objekt. Darauf soll s1 zeigen." },
        { z: 3, v: "s1", o: "b", obj: SX("b", "XYZ"), t: "Wieder steht new da: s1 zeigt auf das neueste Objekt." },
        { z: 4, v: "s2", o: "c", obj: SX("c", "ABC"), t: "Auch bei gleichem Text erzeugt new ein eigenes Objekt." },
        { z: 5, v: "s3", o: "b", t: "Kein new: s3 bekommt denselben Zeiger wie s1." },
        { z: 6, v: "s4", o: "d", obj: SX("d", "XYZ"), t: "new erzeugt ein viertes Objekt." }],
      schluss: "Auf das erste Objekt „ABC“ zeigt keine Referenz mehr. Präge dir das Diagramm ein, du brauchst es für die nächste Karte." },
    { id: "k1-4", typ: "quiz", titel: "Aufgabe 1.2: true oder false?", lb: 420,
      aufgabe: "Zeichne das Objektdiagramm am Ende des Programms auf Papier. Entscheide dann, welchen Wert die Ausdrücke haben.",
      links: code(['s1 = new String("ABC");', 's1 = new String("XYZ");', 's2 = new String("ABC");', "s3 = s1;", 's4 = new String("XYZ");']),
      fragen: [["s1 == s2", 1, "Verschiedene Objekte."], ["s1 == s3", 0, "Beide zeigen auf dasselbe Objekt."], ["s1 == s4", 1, "Gleicher Text, aber zwei Objekte."], ["s1.equals(s2)", 1, "„XYZ“ und „ABC“ sind verschiedene Texte."], ["s1.equals(s3)", 0, "Dasselbe Objekt hat erst recht den gleichen Inhalt."], ["s1.equals(s4)", 0, "Beide enthalten „XYZ“."]].map(x => ({ f: `<code>${x[0]}</code>`, o: ["true", "false"], r: x[1], e: x[2], t: x[0].includes("==") ? "Zeigen beide Pfeile auf dasselbe Objekt?" : "Welche Texte stehen in den Objekten?" })) },
    { id: "k1-5", typ: "theorie", titel: "Grundlagen: Objekte im Speicher", breite: "breit",
      def: "Der Arbeitsspeicher ist eine lange Reihe von Zellen zu je <b>1 Byte</b>. Jede Zelle hat eine <b>Adresse</b>. Eine Referenz kann man sich als <b>gespeicherte Adresse</b> des Objekts vorstellen.",
      links: `<table class="tab" style="font-size:17px"><tr><th>Adresse</th><th>Bedeutung</th><th>Inhalt</th></tr><tr><td>1000</td><td><code>rs1</code></td><td style="background:#FFE766">1012</td></tr><tr><td>1004</td><td><code>aktuell</code></td><td style="background:#FFE766">1012</td></tr><tr><td>1008</td><td>(frei)</td><td></td></tr><tr><td>1012</td><td>Raumschiff-Objekt: <code>groesse</code></td><td>200.0</td></tr><tr><td>1020</td><td>Raumschiff-Objekt: <code>pil</code></td><td>null</td></tr></table>
        <p style="margin-top:14px"><code>aktuell = rs1;</code> kopiert die Zahl 1012. Danach steht in beiden Variablen dieselbe Adresse, und beide führen zum selben Objekt.</p><p class="klein">Vereinfachtes Modell. Java zeigt die echten Adressen nicht an.</p>`,
      rechts: `<p>Was die Bytes bedeuten, legt das Programm fest:</p><ul><li>2 Byte: ein <code>char</code></li><li>4 Byte: ein <code>int</code></li><li>8 Byte: ein <code>double</code></li></ul><p>In 1 GB passen rund 250 Millionen <code>int</code>-Werte.</p><p>Programme und Daten liegen im selben Speicher. Diesen Aufbau beschrieb <b>John von Neumann</b> 1945. Die meisten heutigen Rechner folgen dieser <b>Von-Neumann-Architektur</b>.</p>`,
      sprich: "Stell dir den Speicher als lange Reihe nummerierter Zellen vor. Ein Objekt belegt einige davon. Die Referenz merkt sich nur die Nummer, bei der das Objekt beginnt. Kopierst du die Referenz, kopierst du also nur diese Nummer." },
    { id: "k1-6", typ: "theorie", titel: "Grundlagen: Referenzen als Parameter und Rückgabewert", breite: "breit",
      def: "Objekte können sich gegenseitig kennen: Ein Attribut speichert die <b>Referenz auf ein anderes Objekt</b>. Mit einer set-Methode wird sie übergeben, mit einer get-Methode abgefragt.",
      links: code(`public class Raumschiff
{
    private Pilot pil;

    public void setPilot(Pilot pp) { pil = pp; }
    public Pilot getPilot()        { return pil; }
}`) + code(`rs1.setPilot(p1);          // p1 wird an pp übergeben
Pilot p = rs1.getPilot();
if (p != null)             // erst prüfen!
{
    System.out.println(p.getName());
}`).replace("<pre", '<pre style="margin-top:8px"') + '<div class="szene" data-szene="a" style="height:150px;margin-top:8px"></div>',
      szenen: { get a() { const K = SZ.kasten; return { w: 720, h: 150, i: [SZ.variable("v", 16, 54, "rs1"), K("r", 170, 40, 160, 62, ": Raumschiff", ['typ = "X1"']), K("p", 470, 40, 160, 62, ": Pilot", ['name = "Mia"'])], p: [SZ.pfeil("a", "v", "r", { a: "r", b: "l" }), SZ.pfeil("b", "r", "p", { a: "r", b: "l", l: "pil", c: "blau" })] }; } },
      rechts: `<p>Beim Aufruf <code>rs1.setPilot(p1)</code> wird <b>nur die Referenz</b> kopiert. Der Pilot wird nicht verdoppelt.</p><p>Der Rückgabewert von <code>getPilot()</code> kann <code>null</code> sein, wenn noch niemand zugeordnet wurde.</p><p><b>Regel:</b> Prüfe eine erhaltene Referenz auf <code>null</code>, bevor du Methoden damit aufrufst.</p>`,
      sprich: "Ein Raumschiff kann seinen Piloten kennen. Dazu speichert es eine Referenz auf ihn. Beim Übergeben wird nur der Zeiger kopiert, der Pilot bleibt einmalig. Und denk daran: Der Rückgabewert kann null sein. Prüfe das, bevor du damit weiterarbeitest." },
    { id: "k1-7", typ: "aufgabe", titel: "Aufgabe 1.3: Die Klasse Kunde",
      aufgabe: "Eine Bank verwaltet Kunden, Konten und Depots. <b>Implementiere die Klasse <code>Kunde</code></b> mit allen Methoden aus dem Diagramm. Ein Kunde hat höchstens ein Konto und höchstens ein Depot. <code>hatDepot()</code> gibt <code>true</code> zurück, falls er ein Depot besitzt.",
      links: `<div class="pfeilz">${klasse("Kunde", ["- name: String"], ["+ Kunde(pn: String)", "+ getName(): String", "+ setKonto(pk: Konto)", "+ getKonto(): Konto", "+ setDepot(pd: Depot)", "+ getDepot(): Depot", "+ hatDepot(): boolean"])}<span>kto, dep<br>→</span>${klasse("Konto", ["- nummer: int", "- stand: double"], ["+ Konto(pn: int)", "+ getNummer(): int", "+ einzahlen(pb: double)", "+ abheben(pb: double)", "+ getStand(): double"])}${klasse("Depot", ["- aktie: String", "- kurs: double", "- anzahl: int"], ["+ Depot(pa: String)", "+ getAktie(): String", "+ setKurs(pk: double)", "+ getKurs(): double", "+ kaufen(pa: int)", "+ verkaufen(pa: int)", "+ getAnzahl(): int"])}</div><p class="klein">Konto und Depot sind in der BlueJ-Vorlage schon fertig. Den Namen setzt nur der Konstruktor.</p>`,
      tipps: ["Du brauchst drei Attribute: einen String und zwei Referenzen.", "Die Referenz auf das Depot ist am Anfang <code>null</code>. Woran erkennt <code>hatDepot()</code> also, ob es ein Depot gibt?"],
      loesung: `<p><code>hatDepot()</code> erkennt am Wert der Referenz, ob ein Depot zugewiesen wurde: Ohne Zuweisung ist sie <code>null</code>.</p>${java("k1/Kunde.java#kunde")}` },
    { id: "k1-8", typ: "aufgabe", titel: "Aufgabe 1.4: Die Bank nimmt den Betrieb auf",
      aufgabe: "<b>a)</b> Deklariere in der Klasse <code>Bank</code> drei Kunden, drei Konten und zwei Depots und erzeuge die Objekte im Konstruktor. <b>b)</b> <code>anfangsWerte()</code> ordnet jedem Kunden ein Konto und zweien ein Depot zu, setzt Aktienkurse und zahlt Geld ein. <b>c)</b> <code>kontoBearbeiten(Kunde kd)</code> zeigt Name, Kontonummer und Stand, fragt nach Ein- oder Auszahlung und Betrag und gibt den neuen Stand aus. Behandle Sonderfälle.",
      links: `<p class="t2">Klasse Bank</p>${klasse("Bank", ["- kd1, kd2, kd3: Kunde", "- kto1, kto2, kto3: Konto", "- dep1, dep2: Depot"], ["+ Bank()", "+ anfangsWerte()", "+ kundeWaehlen(): Kunde", "+ kontoBearbeiten(kd: Kunde)", "+ depotBearbeiten(kd: Kunde)", "+ main()"])}<p>Eingaben liest du mit <code>Console.readInt()</code>, <code>Console.readDouble()</code> und <code>Console.readln()</code>. Die Klasse <code>Console</code> gehört zur BlueJ-Vorlage und wird mit <code>import console.*;</code> eingebunden.</p>`,
      tipps: ["Das Objekt erzeugst du mit <code>new</code>, die Zuordnung machst du mit den set-Methoden des Kunden.", "Hole dir in <code>kontoBearbeiten</code> zuerst das Konto: <code>Konto k = kd.getKonto();</code>", "Sonderfälle: kein Konto, falsche Menüwahl, Betrag nicht positiv, zu wenig Geld auf dem Konto."],
      loesung: `<p class="t2">a) und b)</p>${java("k1/Bank.java#start")}<p class="t2">c)</p>${java("k1/Bank.java#konto")}` },
    { id: "k1-9", typ: "aufgabe", titel: "Aufgabe 1.5: Depot, Kundenwahl und Hauptprogramm", zusatz: 1,
      aufgabe: "<b>a)</b> <code>depotBearbeiten(Kunde kd)</code>: Kauf und Verkauf von Anteilen, das Geld wird vom Konto abgehoben oder eingezahlt. <b>b)</b> <code>kundeWaehlen()</code> fragt nach einem Namen und gibt den passenden Kunden zurück. Bei unbekanntem Namen wird erneut gefragt. <b>c)</b> <code>main()</code> ruft <code>anfangsWerte()</code> auf und bearbeitet Kunden, bis der Benutzer aufhört.",
      links: `<p><b>Ablauf von main:</b></p><ol><li>Anfangswerte setzen</li><li>Kunden wählen</li><li>Hat der Kunde ein Depot, fragt das Programm: Konto oder Depot? Sonst wird sofort das Konto bearbeitet.</li><li>Frage: Weiterer Kunde? Bei „j“ geht es bei 2. weiter.</li></ol>`,
      tipps: ["Der Preis ist Anzahl mal Kurs. Kaufen geht nur, wenn das Konto reicht.", "<code>kundeWaehlen()</code> hat den Rückgabetyp <code>Kunde</code>. Du gibst eine <b>Referenz</b> zurück.", "Vergleiche Namen mit <code>equals()</code>, nicht mit <code>==</code>."],
      loesung: `<p class="t2">a)</p>${java("k1/Bank.java#depot")}<p class="t2">b) und c)</p>${java("k1/Bank.java#main")}` }
  ]
};

Lehrgang.start(KURS);
