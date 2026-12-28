/* Szenen: reine Funktionen, die Objektdiagramme als Liste von Kästen (i) und Pfeilen (p) beschreiben.
   Läuft im Browser und in Node (für die Prüfung und das Auslesen der Sprechtexte). */
"use strict";
const SZ = (() => {
  const kasten = (k, x, y, w, h, titel, z, c, t) => ({ k, x, y, w, h, titel, z: z || [], c: c || "", t: t || "obj" });
  /* Variable (Referenz) mit Pfeil auf ein Objekt */
  const variable = (k, x, y, name, c) => ({ k, x, y, w: Math.max(78, name.length * 9.4 + 22), h: 32, titel: name, z: [], c: c || "", t: "var" });
  const text = (k, x, y, s, c, gr) => ({ k, x, y, w: 0, h: 0, titel: s, z: [], c: c || "", t: "txt", gr });
  const pfeil = (k, von, zu, o) => Object.assign({ k, von, zu, a: "u", b: "o", ao: .5, bo: .5, l: "", c: "" }, o || {});

  /* Kette: Queue oder List waagerecht. o: {typ,name,zeiger:[[name,index|null,farbe]],kn:[{id,z}],inhalt,nodeTyp,vars:[[name,id]],frei:[{id,z}],neu:id} */
  function kette(o) {
    const i = [], p = [], n = o.kn.length, W = n > 5 ? 86 : 100, G = n > 5 ? 28 : 36, x0 = 18, yN = o.yN || 150, yI = yN + 106;
    const nullen = o.zeiger.filter(z => z[1] === null || z[1] === undefined).map(z => z[0] + " = null");
    i.push(kasten("struktur", 18, 12, 150, 34 + Math.max(1, nullen.length) * 17 + 6, ": " + o.typ, nullen));
    const h = i[0].h, xs = {};
    o.kn.forEach((k, j) => {
      const x = x0 + j * (W + G); xs[j] = x;
      i.push(kasten("n_" + k.id, x, yN, W, 40, ": " + (o.nodeTyp || "Node"), [], o.neu === k.id ? "neu" : ""));
      i.push(kasten("c_" + k.id, x, yI, W, 30 + (k.z.length) * 17, o.inhalt ? ": " + o.inhalt : "", k.z, (o.neu === k.id ? "neu " : "") + (o.mark === k.id ? "mark" : "")));
      p.push(pfeil("pc_" + k.id, "n_" + k.id, "c_" + k.id, { l: j === 0 || n < 5 ? "content" : "" }));
      if (j < n - 1) p.push(pfeil("nx_" + k.id, "n_" + k.id, "n_" + o.kn[j + 1].id, { a: "r", b: "l", l: "next" }));
      else { i.push(text("null", x + W + 40, yN + 26, "null", "grau")); p.push(pfeil("nx_" + k.id, "n_" + k.id, [x + W + 22, yN + 20], { a: "r", l: "" })); }
    });
    const m = o.zeiger.length;
    o.zeiger.forEach((z, j) => {
      if (z[1] === null || z[1] === undefined) return;
      const ziel = "n_" + o.kn[z[1]].id, bo = m === 1 ? .5 : .18 + .64 * j / (m - 1), xz = xs[z[1]] + W * bo;
      if (xz < 160) p.push(pfeil("z_" + z[0], "struktur", ziel, { ao: (xz - 18) / 150, bo, l: z[0], c: z[2] || "", ld: j * 17 }));
      else p.push(pfeil("z_" + z[0], "struktur", ziel, { a: "r", ao: .22 + j * (m > 2 ? .3 : .45), bo, l: z[0], c: z[2] || "", eck: 1 }));
    });
    (o.frei || []).forEach((f, j) => i.push(kasten("c_" + f.id, 30 + j * 130, yI + 96, 104, 30 + f.z.length * 17, o.inhalt ? ": " + o.inhalt : "", f.z, f.c || "")));
    (o.vars || []).forEach((v, j) => {
      const ix = o.kn.findIndex(k => k.id === v[1]), fr = (o.frei || []).findIndex(k => k.id === v[1]);
      const x = ix >= 0 ? xs[ix] + 8 : fr >= 0 ? 170 + fr * 130 : 330 + j * 100, y = ix >= 0 ? yI + 100 : fr >= 0 ? yI + 106 : yI + 100;
      i.push(variable("v_" + v[0], x, y, v[0], "blau"));
      if (ix >= 0) p.push(pfeil("pv_" + v[0], "v_" + v[0], "c_" + v[1], { a: "o", b: "u", c: "blau" }));
      else if (fr >= 0) p.push(pfeil("pv_" + v[0], "v_" + v[0], "c_" + v[1], { a: "l", b: "r", c: "blau" }));
      else { p.push(pfeil("pv_" + v[0], "v_" + v[0], [x + 100, y + 16], { a: "r", c: "blau" })); i.push(text("t_" + v[0], x + 120, y + 21, "null", "grau")); }
    });
    return { i, p, w: 720, h: 430 };
  }

  /* Stapel senkrecht: kn[0] liegt oben */
  function stapel(o) {
    const i = [], p = [], leer = !o.kn.length;
    i.push(kasten("struktur", 18, 30, 130, 57, ": Stack", [leer ? "head = null" : ""]));
    o.kn.forEach((k, j) => {
      const y = 38 + j * 80;
      i.push(kasten("n_" + k.id, 270, y, 120, 42, ": StackNode", [], o.neu === k.id ? "neu" : ""));
      i.push(kasten("c_" + k.id, 490, y - 6, 170, 54, ": String", ["\"" + k.z + "\""], o.neu === k.id ? "neu" : ""));
      p.push(pfeil("pc_" + k.id, "n_" + k.id, "c_" + k.id, { a: "r", b: "l", l: "content" }));
      if (j < o.kn.length - 1) p.push(pfeil("nx_" + k.id, "n_" + k.id, "n_" + o.kn[j + 1].id, { l: "next" }));
      else { p.push(pfeil("nx_" + k.id, "n_" + k.id, [330, y + 66], {})); i.push(text("null", 330, y + 84, "null", "grau")); }
    });
    if (!leer) p.push(pfeil("z_head", "struktur", "n_" + o.kn[0].id, { a: "r", b: "l", l: "head", c: "rot" }));
    if (o.notiz) i.push(text("notiz", 90, 400, o.notiz, "grau"));
    return { i, p, w: 720, h: 430 };
  }

  /* freie Szene mit Variablen links und Objekten rechts.
     vars: [[name, objId|null]], obj: [{id, titel, z, c}] ; zahl: [[name,wert]] */
  function zeiger(o) {
    const i = [], p = [];
    (o.zahl || []).forEach((z, j) => { i.push(variable("w_" + z[0], 40, 20 + j * 54, z[0] + " = " + z[1], z[2] || "")); });
    const off = (o.zahl || []).length * 62;
    o.vars.forEach((v, j) => {
      const y = 34 + off + j * (o.schritt || 84);
      i.push(variable("v_" + v[0], 40, y, v[0], v[2] || ""));
      if (v[1] === undefined) return;
      if (v[1] === null) { p.push(pfeil("pv_" + v[0], "v_" + v[0], [190, y + 16], { a: "r", c: v[2] || "" })); i.push(text("t_" + v[0], 212, y + 21, "null", "grau")); }
      else p.push(pfeil("pv_" + v[0], "v_" + v[0], "o_" + v[1], { a: "r", b: "l", c: v[2] || "", bo: .3 + .16 * j % .6 }));
    });
    (o.obj || []).forEach((b, j) => i.push(kasten("o_" + b.id, 400, 24 + (b.p !== undefined ? b.p : j) * (o.oschritt || 122), 200, 34 + b.z.length * 19, b.titel, b.z, b.c)));
    return { i, p, w: 720, h: 430 };
  }

  /* Array von Kontakten: zellen: [id|null], obj {id:z} */
  function array(o) {
    const i = [], p = [], n = o.zellen.length, W = 78, x0 = (720 - n * W) / 2;
    i.push(text("name", x0, 36, o.name || "", "links"));
    o.zellen.forEach((id, j) => {
      i.push(kasten("z_" + j, x0 + j * W, 74, W, 42, "", [], (o.mark || []).includes(j) ? "neu" : "", "zelle"));
      i.push(text("ix_" + j, x0 + j * W + W / 2, 66, String(j), "grau"));
      if (id) { p.push(pfeil("pz_" + id, [x0 + j * W + W / 2, 98], "c_" + id, { b: "o" })); }
      else i.push(text("nl_" + j, x0 + j * W + W / 2, 100, "null", "grau"));
    });
    const reihen = o.obj;
    reihen.forEach(b => i.push(kasten("c_" + b.id, b.x !== undefined ? b.x : x0 + o.zellen.indexOf(b.id) * W + 2, b.y || 190, W - 4, 52, "", [b.z], b.c, "obj")));
    if (o.unten) o.unten.forEach((s, j) => i.push(text("u" + j, 360, 330 + j * 28, s, "gr")));
    return { i, p, w: 720, h: 430 };
  }

  /* Reihe von Namen mit Zeigern (Liste kompakt). o: {n:[...], current, min, a} */
  function reihe(o) {
    const i = [], p = [], n = o.n.length, W = 112, G = 22, x0 = (720 - n * W - (n - 1) * G) / 2, y = o.y || 150;
    const mitte = nm => x0 + o.n.indexOf(nm) * (W + G) + W / 2;
    o.n.forEach((nm, j) => {
      i.push(kasten("k_" + nm, x0 + j * (W + G), y, W, 46, "", [nm], (o.a !== undefined && j < o.a ? "gut " : "") + (o.min === nm ? "mark" : ""), "obj"));
      if (j) p.push(pfeil("g_" + j, [x0 + j * (W + G) - G + 1, y + 23], [x0 + j * (W + G) - 2, y + 23], {}));
    });
    if (o.current !== undefined) {
      const da = o.current !== null, x = da ? mitte(o.current) : 660;
      i.push(variable("v_current", x - 39, y - 100, "current", "blau"));
      if (da) p.push(pfeil("p_current", "v_current", "k_" + o.current, { c: "blau" }));
      else { p.push(pfeil("p_current", "v_current", [x, y - 38], { c: "blau" })); i.push(text("cn", x, y - 20, "null", "grau")); }
    }
    if (o.min !== undefined && o.min !== null) {
      const drin = o.n.includes(o.min), x = drin ? mitte(o.min) : 360;
      if (!drin) i.push(kasten("k_" + o.min, x - W / 2, y + 108, W, 46, "", [o.min], "mark", "obj"));
      i.push(variable("v_min", x - 39, drin ? y + 100 : y + 200, "min", "rot"));
      p.push(pfeil("p_min", "v_min", "k_" + o.min, { a: "o", b: "u", c: "rot" }));
    }
    if (o.a !== undefined) i.push(variable("v_a", 30, 380, "a = " + o.a, ""));
    if (o.notiz) i.push(text("notiz", 400, 402, o.notiz, "gr"));
    return { i, p, w: 720, h: 430 };
  }

  /* Schachbrett n×n mit Damen und Stapel. damen: [spalte je Zeile], akt: [spalte, zeile, "x"|"ok"] */
  function bedroht(damen, s, z) { return damen.some((d, r) => d === s || Math.abs(d - s) === Math.abs(r - z)); }
  function brett(o) {
    const N = o.n || 4, F = 82, x0 = 56, y0 = 44, i = [], p = [];
    for (let z = 0; z < N; z++) {
      i.push(text("r" + z, x0 - 18, y0 + z * F + F / 2 + 6, String(z + 1), "grau"));
      for (let s = 0; s < N; s++) {
        const dran = z === o.zeile, b = bedroht(o.damen, s, z) && z >= o.damen.length;
        i.push(kasten("f" + s + z, x0 + s * F, y0 + z * F, F, F, "", [], ((s + z) % 2 ? "dunkel" : "hell") + (dran ? " dran" : ""), "zelle"));
        if (b) i.push(text("x" + s + z, x0 + s * F + F / 2, y0 + z * F + F / 2 + 9, "✕", "x"));
      }
    }
    for (let s = 0; s < N; s++) i.push(text("s" + s, x0 + s * F + F / 2, y0 - 12, "ABCD"[s], "grau"));
    o.damen.forEach((s, z) => i.push(text("dame" + z, x0 + s * F + F / 2, y0 + z * F + F / 2 + 19, "♛", "dame")));
    i.push(text("st", 550, 32, "Stack", "fett"));
    i.push(kasten("rahmen", 470, 44, 160, 328, "", [], "rahmen", "zelle"));
    o.damen.forEach((s, z) => i.push(kasten("e" + z, 482, 318 - z * 54, 136, 44, "", ["ABCD"[s] + (z + 1)], z === o.damen.length - 1 ? "neu" : "", "obj")));
    if (o.notiz) i.push(text("notiz", 360, 414, o.notiz, "gr"));
    return { i, p, w: 720, h: 430 };
  }

  /* Liste in der Liste. v: [{b, u:[...]}], aussen: Index|null, innen: Index|null|undefined */
  function schachtel(o) {
    const i = [], p = [];
    i.push(kasten("v", 14, 60, 104, 50, ": List", ["vListe"]));
    o.v.forEach((v, j) => {
      const x = 190 + j * 280, akt = o.aussen === j;
      i.push(kasten("b" + j, x, 56, 150, 58, ": Vokabel", ["\"" + v.b + "\""], akt ? "mark" : ""));
      p.push(pfeil("a" + j, j ? "b" + (j - 1) : "v", "b" + j, { a: "r", b: "l", l: "" }));
      i.push(kasten("l" + j, x + 22, 158, 106, 50, ": List", ["üListe"]));
      p.push(pfeil("c" + j, "b" + j, "l" + j, {}));
      v.u.forEach((u, q) => {
        i.push(kasten("u" + j + q, x + 40, 246 + q * 78, 100, 36, "", ["\"" + u + "\""], akt && o.innen === q ? "mark" : ""));
        p.push(pfeil("d" + j + q, q ? "u" + j + (q - 1) : "l" + j, "u" + j + q, { ao: q ? .5 : .64 }));
      });
      if (akt && o.innen !== undefined) {
        const da = o.innen !== null, y = da ? 248 + o.innen * 78 : 390;
        i.push(variable("vi", x - 72, y, "current", "rot"));
        if (da) p.push(pfeil("pi", "vi", "u" + j + o.innen, { a: "r", b: "l", c: "rot" }));
        else { p.push(pfeil("pi", "vi", [x + 40, y + 16], { a: "r", c: "rot" })); i.push(text("tin", x + 62, y + 21, "null", "grau")); }
      }
    });
    if (o.aussen !== undefined) {
      const da = o.aussen !== null, x = da ? 226 + o.aussen * 280 : 634;
      i.push(variable("va", x, 4, "current", "blau"));
      if (da) p.push(pfeil("pa", "va", "b" + o.aussen, { c: "blau" }));
      else { p.push(pfeil("pa", "va", [673, 62], { c: "blau" })); i.push(text("tan", 673, 80, "null", "grau")); }
    }
    return { i, p, w: 720, h: 430 };
  }
  return { kasten, variable, text, pfeil, kette, stapel, zeiger, array, reihe, brett, bedroht, schachtel };
})();
if (typeof module !== "undefined") module.exports = SZ;
