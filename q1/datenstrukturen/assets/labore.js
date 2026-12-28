"use strict";
/* ===== Interaktive Karten ===== */
const meld = (el, t, art) => { const m = $(".meld", el); m.innerHTML = t; m.className = "meld " + (art || ""); };
const mische = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const labRahmen = (k, links, rechts, br) => kopf(k) + `<div class="aufg">${k.aufgabe}</div><div class="haupt"><div class="links">${links}</div><div class="rechts ${br || ""}">${rechts}</div></div>`;

/* Zeiger ziehen: Zeile für Zeile Referenzen setzen */
TYPEN.zeiger = (k, el) => {
  el.innerHTML = labRahmen(k, '<div class="buehne"></div>', `<p class="t2">Programm</p>${code(k.code)}<div class="meld"></div><div class="zeile"><button class="b neu">↺ Von vorn</button></div>`, "breit");
  const n = k.zeilen; let i, ziel, sel, objs;
  const bu = new Buehne($(".buehne", el), null, key => tipp(key));
  const male = sof => { bu.zeige(SZ.zeiger({ vars: Object.keys(ziel).map(v => [v, ziel[v], v === sel ? "sel" : ""]), obj: objs, schritt: 92 }), sof); $$(".code div", el).forEach((d, j) => d.classList.toggle("an", i < n.length && j === n[i].z - 1)); };
  const zeileAn = () => {
    if (i >= n.length) { meld(el, "✓ Geschafft! " + k.schluss, "ok"); male(); return; }
    if (n[i].obj) objs = objs.concat([n[i].obj]);
    meld(el, `Zeile ${n[i].z}: Tippe zuerst die Variable an, die sich ändert, dann das Objekt, auf das sie zeigen soll.`); male();
  };
  const tipp = key => {
    if (i >= n.length) return;
    if (key.startsWith("v_")) { sel = key.slice(2); meld(el, `<code>${sel}</code> ausgewählt. Auf welches Objekt soll die Referenz zeigen?`); male(); }
    else if (key.startsWith("o_") && sel) {
      const o = key.slice(2), z = n[i];
      if (sel === z.v && o === z.o) { ziel[sel] = o; sel = null; i++; zeileAn(); }
      else { meld(el, sel !== z.v ? `Zeile ${z.z} ändert eine andere Variable. Links vom Gleichheitszeichen steht, welche.` : z.t, "bad"); sel = null; male(); }
    } else if (key.startsWith("o_")) meld(el, "Tippe zuerst eine Variable an.", "bad");
  };
  const neu = () => { i = 0; sel = null; objs = []; ziel = {}; k.vars.forEach(v => ziel[v] = null); male(true); zeileAn(); };
  $(".neu", el).onclick = neu; neu();
};

/* Array gegen Kette: Aufwand zählen */
TYPEN.schiebe = (k, el) => {
  el.innerHTML = labRahmen(k, `<p class="t2">Array mit 10 Plätzen</p><div class="zellen ar" style="padding-top:20px"></div><p class="klein ta" style="min-height:20px;margin:0"></p>
    <p class="t2" style="margin-top:12px">Kette aus Knoten</p><div class="zellen ke"></div><p class="klein tk" style="min-height:20px;margin:0"></p><table class="tab" style="margin-top:14px"><tr><th></th><th>letzte Aktion</th><th>insgesamt</th></tr><tr><td>Array: verschobene Elemente</td><td class="a1">0</td><td class="a2">0</td></tr><tr><td>Kette: geänderte Zeiger</td><td class="b1">0</td><td class="b2">0</td></tr><tr><td>Kette: Schritte bis zur Stelle</td><td class="c1">0</td><td class="c2">0</td></tr></table>`,
    `<p class="t2">Position wählen</p><div class="ops po"></div><div class="ops"><button class="b p" data-o="e">Einfügen</button><button class="b" data-o="l">Löschen</button><button class="b" data-o="n">↺ Neu</button></div><div class="meld"></div><p class="t2">Erkläre</p><div class="scroll fr" style="display:flex;flex-direction:column;gap:7px"></div>`);
  let a, pos, zl, sum;
  const male = (mark, neuI, pf) => {
    $(".ar", el).innerHTML = Array.from({ length: 10 }, (_, i) => `<div class="ze ${i >= a.length ? "leer" : ""} ${mark.includes(i) ? "bew" : ""} ${i === neuI ? "neu" : ""}"><small>${i}</small>${a[i] || ""}</div>`).join("");
    $(".ke", el).innerHTML = a.map((c, i) => `<div class="ze ${i === neuI ? "neu" : ""}" style="width:46px">${c}</div><div class="pf ${pf.includes(i) ? "neu" : ""}">→</div>`).join("") + '<div class="ze leer" style="width:46px;font-size:13px">null</div>';
    $(".po", el).innerHTML = Array.from({ length: Math.max(1, Math.min(10, a.length + 1)) }, (_, i) => `<button class="b ${i === pos ? "p" : ""}" data-p="${i}">${i}</button>`).join("");
    $$("[data-p]", el).forEach(b => b.onclick = () => { pos = +b.dataset.p; $$("[data-p]", el).forEach(x => x.classList.toggle("p", x === b)); });
  };
  const zahl = (x, y, z) => { [["a", x], ["b", y], ["c", z]].forEach(([n, v], i) => { sum[i] += v; $("." + n + "1", el).textContent = v; $("." + n + "2", el).textContent = sum[i]; }); };
  const neu = () => { a = ["A", "B", "C", "D", "E", "F"]; pos = 0; zl = 0; sum = [0, 0, 0]; male([], -1, []); zahl(0, 0, 0); meld(el, "Wähle eine Position und füge ein Element ein."); };
  $$("[data-o]", el).forEach(b => b.onclick = () => {
    const o = b.dataset.o; if (o === "n") return neu();
    if (o === "e") {
      if (a.length >= 10) return meld(el, "Das Array ist voll! Es müsste ein größeres Array erzeugt und alles umkopiert werden. Die Kette könnte einfach weiterwachsen.", "bad");
      const v = a.length - pos; a.splice(pos, 0, "GHIJKLMNOPQRSTUVWXYZ"[zl++ % 20]); male(a.map((_, i) => i).filter(i => i > pos), pos, [pos - 1, pos]); zahl(v, 2, pos); meld(el, `Eingefügt an Position ${pos}.`, "ok");
    } else {
      if (pos >= a.length) return meld(el, "An dieser Position steht kein Element.", "bad");
      const v = a.length - 1 - pos; a.splice(pos, 1); male(a.map((_, i) => i).filter(i => i >= pos), -1, [pos - 1]); zahl(v, 1, pos); meld(el, `Gelöscht an Position ${pos}.`, "ok"); pos = Math.min(pos, a.length);
    }
  });
  k.fragen.forEach(q => { const d = document.createElement("div"); $(".fr", el).appendChild(d); frageBauen(q, d, () => {}); });
  neu();
};

/* Queue-Labor */
TYPEN.queuelabor = (k, el) => {
  const NAMEN = ["Ada", "Alan", "Grace", "Cem", "Mia", "Noah"];
  el.innerHTML = labRahmen(k, '<div class="reiter"></div><div class="buehne"></div>', '<p class="t2 at"></p><div class="ops"></div><div class="log"></div><div class="meld"></div>');
  const M = [
    { t: "Frei probieren", a: "Rufe Methoden auf und beobachte <code>head</code> und <code>tail</code>." },
    { t: "Auftrag 1: Zählen", a: "Zähle die Wartenden. Am Ende muss die Reihenfolge dieselbe sein wie am Anfang. Du siehst nur, was ein Programm sieht: das vorderste Element.", mask: 1 },
    { t: "Auftrag 2: Cem geht", a: "Entferne Cem aus der Schlange. Alle anderen behalten ihre Reihenfolge.", mask: 1 }];
  let m = 0, q, p, z, start, nr, akt, fertig;
  const bu = new Buehne($(".buehne", el));
  $(".reiter", el).innerHTML = M.map((x, i) => `<button data-m="${i}">${x.t}</button>`).join("");
  $$("[data-m]", el).forEach(b => b.onclick = () => { m = +b.dataset.m; neu(); });
  const log = t => { const l = $(".log", el); l.textContent += t + "\n"; l.scrollTop = 1e5; };
  const male = s => {
    const kn = q.map((x, i) => ({ id: x.id, z: [M[m].mask && !fertig && i ? "?" : x.n] })), frei = p && !q.includes(p) ? [{ id: p.id, z: [p.n] }] : [];
    bu.zeige(SZ.kette({ typ: "Queue", nodeTyp: "Node", inhalt: "Patient", kn, zeiger: [["head", q.length ? 0 : null, "rot"], ["tail", q.length ? q.length - 1 : null, "blau"]], vars: p ? [["p", p.id]] : [], frei }), s);
  };
  const OPS = {
    "enqueue": () => { if (q.length > 5) return meld(el, "Für die Anzeige sind höchstens sechs Patienten vorgesehen.", "bad"); const n = NAMEN[nr % 6]; q.push({ id: "p" + nr++, n }); log(`queue.enqueue(${n});`); },
    "p = front()": () => { p = q[0] || null; log("p = queue.front();   // " + (p ? p.n : "null")); },
    "dequeue()": () => { const x = q.shift(); log("queue.dequeue();" + (x ? "" : "   // leer: nichts passiert")); },
    "enqueue(p)": () => { if (!p) return meld(el, "p ist null. enqueue(null) fügt nichts ein.", "bad"); if (q.includes(p)) q.push({ id: "p" + nr++, n: p.n, k: p.k }); else q.push(p); log(`queue.enqueue(p);    // ${p.n}`); },
    "isEmpty()": () => log("queue.isEmpty()      // " + !q.length),
    "zaehler++": () => { z++; log("zaehler++;           // " + z); }
  };
  function neu() {
    akt = M[m]; p = null; z = 0; nr = 0; fertig = false; $(".log", el).textContent = "";
    const l = m === 0 ? ["Ada", "Alan"] : m === 1 ? mische(NAMEN).slice(0, 4 + Math.floor(Math.random() * 2)) : (() => { const r = mische(NAMEN.filter(x => x !== "Cem")).slice(0, 4); r.splice(1 + Math.floor(Math.random() * 3), 0, "Cem"); return r; })();
    q = l.map(n => ({ id: "p" + nr++, n })); start = l;
    $$("[data-m]", el).forEach((b, i) => b.classList.toggle("an", i === m)); $(".at", el).textContent = akt.t;
    const o = m === 0 ? ["enqueue", "p = front()", "dequeue()", "enqueue(p)", "isEmpty()"] : ["p = front()", "dequeue()", "enqueue(p)"].concat(m === 1 ? ["zaehler++"] : []);
    $(".ops", el).innerHTML = o.map(x => `<button class="b" data-op="${x}">${x === "enqueue" ? "enqueue(neu)" : x}</button>`).join("") + (m ? '<button class="b p" data-pr>Prüfen</button>' : "") + '<button class="b" data-n>↺ Neu</button>';
    $$("[data-op]", el).forEach(b => b.onclick = () => { if (fertig) return; meld(el, ""); OPS[b.dataset.op](); male(); });
    $("[data-n]", el).onclick = neu; if (m) $("[data-pr]", el).onclick = pruefe;
    meld(el, akt.a); male(true);
  }
  function pruefe() {
    const soll = m === 1 ? start : start.filter(n => n !== "Cem"), ist = q.map(x => x.n), gl = soll.join() === ist.join();
    if (m === 1 && gl && z === start.length) { fertig = true; meld(el, `✓ Richtig: ${z} Personen, Reihenfolge unverändert. Merke: Eine volle Runde aus front, enqueue und dequeue stellt alles wieder her.`, "ok"); }
    else if (m === 1) meld(el, !gl ? "Die Schlange ist nicht wie am Anfang. Merke dir, wer zuerst vorn stand, und drehe weiter, bis diese Person wieder vorn ist." : "Die Reihenfolge stimmt, aber der Zähler noch nicht.", "bad");
    else if (gl) { fertig = true; meld(el, "✓ Cem ist weg, alle anderen stehen richtig. Auch nach dem Fund musst du die Runde zu Ende drehen.", "ok"); }
    else meld(el, ist.includes("Cem") ? "Cem steht noch in der Schlange." : ist.length < soll.length ? "Es fehlt jemand. Wer nicht Cem ist, muss hinten wieder angestellt werden." : "Cem ist weg, aber die Reihenfolge stimmt noch nicht. Drehe die Runde zu Ende.", "bad");
    male();
  }
  neu();
};

/* Stapelspiel: Rangierbahnhof und Containerhafen */
TYPEN.stapelspiel = (k, el) => {
  el.innerHTML = labRahmen(k, '<div class="stapel3">' + k.namen.map((n, i) => `<button data-s="${i}"></button>`).join("") + "</div>", `<p class="punkte2"></p><div class="log"></div><div class="meld"></div><div class="zeile"><button class="b un">↶ Rückgängig</button><button class="b ne">↺ Neu</button></div>${k.fragen ? '<div class="scroll fr" style="display:flex;flex-direction:column;gap:6px;flex:2"></div>' : ""}`);
  let st, sel, zuege, verlauf;
  const male = () => {
    $$("[data-s]", el).forEach((b, i) => { b.className = sel === i ? "sel" : ""; b.innerHTML = `<em>${k.namen[i]}</em>` + st[i].slice().reverse().map(x => `<i class="${k.ziel === "farbe" ? x : ""}">${x}</i>`).join(""); });
    $(".punkte2", el).textContent = "Züge: " + zuege; $(".log", el).textContent = verlauf.map(v => `${k.vn[v[0]]} → ${k.vn[v[1]]}: ${v[2]}`).join("\n"); $(".log", el).scrollTop = 1e5;
  };
  const fertig = () => k.ziel === "farbe" ? !st[0].length && st[1].every(x => x === "rot") && st[2].every(x => x === "blau") : !st[1].length && !st[2].length && st[0].every((x, i) => !i || st[0][i - 1] > x);
  const neu = () => { st = [k.ziel === "farbe" ? mische(["rot", "rot", "rot", "blau", "blau", "blau", Math.random() < .5 ? "rot" : "blau"]) : mische([1, 2, 3, 4, 5]), [], []]; sel = null; zuege = 0; verlauf = []; if (fertig()) return neu(); meld(el, k.hinweis); male(); };
  $$("[data-s]", el).forEach(b => b.onclick = () => {
    const i = +b.dataset.s;
    if (sel === null) { if (!st[i].length) return meld(el, "Dieser Stapel ist leer: <code>top()</code> liefert <code>null</code>.", "bad"); sel = i; meld(el, `Oben liegt: ${st[i][st[i].length - 1]}. Wohin damit?`); }
    else if (sel === i) { sel = null; meld(el, "Auswahl aufgehoben."); }
    else { const x = st[sel].pop(); st[i].push(x); zuege++; verlauf.push([sel, i, x]); sel = null; if (fertig()) meld(el, `✓ Geschafft in ${zuege} Zügen. ${k.schluss}`, "ok"); else meld(el, ""); }
    male();
  });
  $(".un", el).onclick = () => { const v = verlauf.pop(); if (!v) return; st[v[1]].pop(); st[v[0]].push(v[2]); zuege--; sel = null; meld(el, "Der letzte Zug wurde zurückgenommen. Auch der Verlauf ist ein Stack!"); male(); };
  $(".ne", el).onclick = neu;
  (k.fragen || []).forEach(q => { const d = document.createElement("div"); $(".fr", el).appendChild(d); frageBauen(q, d, () => {}); });
  neu();
};

/* Labyrinth: Wände als Durchgänge; festes Labyrinth ohne Kreise */
const LABY = (() => {
  const N = 7, offen = new Set(); let s = 17; const r = () => (s = s * 48271 % 2147483647) / 2147483647;
  const RI = [["→", 1, 0], ["↓", 0, 1], ["←", -1, 0], ["↑", 0, -1]], bes = new Set(["3,3"]), st = [[3, 3]];
  const key = (a, b) => [a, b].map(p => p.join()).sort().join("|");
  while (st.length) { const [x, y] = st[st.length - 1], w = RI.map(d => [x + d[1], y + d[2]]).filter(p => p[0] >= 0 && p[1] >= 0 && p[0] < N && p[1] < N && !bes.has(p.join())); if (!w.length) { st.pop(); continue; } const p = w[Math.floor(r() * w.length)]; bes.add(p.join()); offen.add(key([x, y], p)); st.push(p); }
  return { N, RI, frei: (a, b) => offen.has(key(a, b)) };
})();
TYPEN.labyrinth = (k, el) => {
  const { N, RI, frei } = LABY, F = 62, nm = p => "ABCDEFG"[p[0]] + (p[1] + 1);
  el.innerHTML = labRahmen(k, '<div class="buehne"></div>', `<div style="display:flex;gap:12px;flex:1;min-height:0"><div style="width:110px;display:flex;flex-direction:column"><p class="t2">Stack</p><div class="stapelbox"></div></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><div style="display:grid;grid-template-columns:repeat(3,58px);gap:6px;justify-content:center"><span></span><button class="b" data-r="3">↑</button><span></span><button class="b" data-r="2">←</button><button class="b" data-r="1">↓</button><button class="b" data-r="0">→</button></div><button class="b p po">Zurück: pop()</button><div class="meld" style="flex:1"></div></div></div><div class="zeile"><button class="b ne">↺ Neu</button><button class="b au" disabled>🔒 Algorithmus</button></div>`);
  let st, bes, ende, timer;
  const nachb = p => RI.map(d => [p[0] + d[1], p[1] + d[2]]).filter(q => q[0] >= 0 && q[1] >= 0 && q[0] < N && q[1] < N && frei(p, q));
  const male = () => {
    const x0 = 34, y0 = 26, o = [], P = p => [x0 + p[0] * F, y0 + p[1] * F], auf = new Set(st.map(p => p.join()));
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [a, b] = P([x, y]), kk = [x, y].join(); o.push(`<rect x="${a}" y="${b}" width="${F}" height="${F}" fill="${auf.has(kk) ? "#cfe3f7" : bes.has(kk) ? "#eadfd8" : "#fff"}"/>`); if (bes.has(kk) && !auf.has(kk)) o.push(`<text x="${a + F / 2}" y="${b + F / 2 + 6}" text-anchor="middle" font-size="16" style="fill:#9a6a55">✕</text>`); }
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const [a, b] = P([x, y]); if (x < N - 1 && !frei([x, y], [x + 1, y])) o.push(`<path d="M${a + F} ${b}v${F}" stroke="#222" stroke-width="4" stroke-linecap="round"/>`); if (y < N - 1 && !frei([x, y], [x, y + 1])) o.push(`<path d="M${a} ${b + F}h${F}" stroke="#222" stroke-width="4" stroke-linecap="round"/>`); }
    o.push(`<rect x="${x0}" y="${y0}" width="${N * F}" height="${N * F}" fill="none" stroke="#222" stroke-width="4"/>`);
    for (let i = 0; i < N; i++) o.push(`<text x="${x0 + i * F + F / 2}" y="18" text-anchor="middle" font-size="14">${"ABCDEFG"[i]}</text><text x="16" y="${y0 + i * F + F / 2 + 5}" text-anchor="middle" font-size="14">${i + 1}</text>`);
    const [zx, zy] = P([N - 1, N - 1]); o.push(`<text x="${zx + F / 2}" y="${zy + F / 2 + 10}" text-anchor="middle" font-size="28">🏁</text>`);
    const [a, b] = P(st[st.length - 1]); o.push(`<circle cx="${a + F / 2}" cy="${b + F / 2}" r="17" fill="#E07B2E" stroke="#7a3d0d" stroke-width="2"/><circle cx="${a + F / 2 - 6}" cy="${b + F / 2 - 3}" r="3" fill="#111"/><circle cx="${a + F / 2 + 6}" cy="${b + F / 2 - 3}" r="3" fill="#111"/>`);
    $(".buehne", el).innerHTML = `<svg viewBox="0 0 ${N * F + 44} ${N * F + 36}">${o.join("")}</svg>`;
    const sb = $(".stapelbox", el); sb.innerHTML = st.map(p => `<div>${nm(p)}</div>`).join(""); sb.scrollTop = -1e5;
  };
  const lage = () => {
    const p = st[st.length - 1];
    if (p[0] === N - 1 && p[1] === N - 1) { ende = true; $(".au", el).disabled = false; $(".au", el).textContent = "▶ Algorithmus"; meld(el, `✓ Ausgang gefunden! Der Stack enthält genau deinen Weg: ${st.length} Felder ohne Sackgassen.`, "ok"); return; }
    meld(el, nachb(p).some(q => !bes.has(q.join())) ? "Hier gibt es noch einen neuen Weg." : "Sackgasse: kein neues Feld mehr. Gehe mit pop() zurück.", "");
  };
  const geh = q => { bes.add(q.join()); st.push(q); };
  $$("[data-r]", el).forEach(b => b.onclick = () => {
    if (ende || timer) return; const p = st[st.length - 1], d = RI[b.dataset.r], q = [p[0] + d[1], p[1] + d[2]];
    if (!nachb(p).some(x => x.join() === q.join())) return meld(el, "Da ist eine Wand.", "bad");
    if (bes.has(q.join())) return meld(el, "Dort warst du schon. Zurück geht es nur mit pop().", "bad");
    geh(q); male(); lage();
  });
  $(".po", el).onclick = () => { if (ende || timer) return; if (st.length === 1) return meld(el, "Du stehst am Start.", "bad"); st.pop(); male(); lage(); };
  const neu = () => { clearInterval(timer); timer = null; st = [[0, 0]]; bes = new Set(["0,0"]); ende = false; male(); meld(el, "Finde den Weg zur Fahne. Jeder Schritt wird auf den Stack gelegt."); };
  $(".ne", el).onclick = neu;
  $(".au", el).onclick = () => { neu(); meld(el, "Reihenfolge der Versuche: rechts, unten, links, oben."); timer = setInterval(() => { if (!el.isConnected || !$(".laby,.buehne", el)) return clearInterval(timer); const p = st[st.length - 1], q = nachb(p).find(x => !bes.has(x.join())); if (q) geh(q); else st.pop(); male(); const e = st[st.length - 1]; if (e[0] === N - 1 && e[1] === N - 1) { clearInterval(timer); timer = null; lage(); } }, 320); };
  neu();
};

/* Landkarte färben */
const KARTE_L = { 1: [100, 210, 320, 80], 2: [0, 0, 100, 290], 3: [310, 80, 110, 130], 4: [100, 0, 320, 80], 5: [100, 80, 100, 130], 6: [200, 80, 110, 130] };
const NACHB = { 1: [2, 3, 5, 6], 2: [1, 4, 5], 3: [1, 4, 6], 4: [2, 3, 5, 6], 5: [1, 2, 4, 6], 6: [1, 3, 4, 5] };
TYPEN.farben = (k, el) => {
  const ALLE = [["rot", "#e0604f"], ["grün", "#74c07e"], ["blau", "#6aa5e0"], ["gelb", "#f5d24a"]];
  el.innerHTML = labRahmen(k, '<div class="reiter"><button data-f="4">4 Farben</button><button data-f="3">Nur 3 Farben</button></div><div class="buehne"></div>', '<div style="display:flex;gap:12px;flex:1;min-height:0"><div style="width:130px;display:flex;flex-direction:column"><p class="t2">Stack</p><div class="stapelbox"></div></div><div style="flex:1;display:flex;flex-direction:column;gap:8px"><p class="t2 fr"></p><div class="ops"></div><button class="b p po">Zurück: pop()</button><button class="b ne">↺ Neu</button><div class="meld" style="flex:1"></div></div></div>');
  let nF = 4, st, ab, pops;
  const male = () => {
    const f = {}; st.forEach((c, i) => f[i + 1] = c); const akt = st.length + 1;
    $(".buehne", el).innerHTML = `<svg viewBox="-14 -14 448 318">${Object.entries(KARTE_L).map(([n, [x, y, w, h]]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f[n] !== undefined ? ALLE[f[n]][1] : "#fff"}" stroke="#222" stroke-width="${+n === akt ? 5 : 2}"/><text x="${x + w / 2}" y="${y + h / 2 + 9}" text-anchor="middle" font-size="26" font-weight="700">${n}</text>`).join("")}</svg>`;
    $(".stapelbox", el).innerHTML = st.map((c, i) => `<div style="background:${ALLE[c][1]}">${i + 1}: ${ALLE[c][0]}</div>`).join("");
    $(".fr", el).textContent = akt <= 6 ? "Farbe für Land " + akt : "Alle Länder gefärbt";
    $(".ops", el).innerHTML = akt <= 6 ? ALLE.slice(0, nF).map((c, i) => `<button class="b" data-c="${i}" style="background:${c[1]}" ${i < ab ? "disabled" : ""}>${c[0]}</button>`).join("") : "";
    $$("[data-c]", el).forEach(b => b.onclick = () => {
      const c = +b.dataset.c, n = st.length + 1, streit = NACHB[n].find(m => m < n && st[m - 1] === c);
      if (streit) return meld(el, `Nicht erlaubt: Nachbarland ${streit} ist schon ${ALLE[c][0]}.`, "bad");
      st.push(c); ab = 0; male(); meld(el, st.length === 6 ? `✓ Fertig! ${nF === 3 ? `Mit nur drei Farben hast du ${pops}-mal pop() gebraucht.` : "Probiere es nun mit nur drei Farben. Dann brauchst du Backtracking."}` : "", "ok");
    });
  };
  $(".po", el).onclick = () => { if (!st.length) return meld(el, "Der Stack ist leer.", "bad"); const c = st.pop(); pops++; ab = c + 1; male(); meld(el, ab < nF ? `Land ${st.length + 1}: ${ALLE[c][0]} ist verworfen. Probiere die nächste Farbe.` : `Land ${st.length + 1} hat keine Farbe mehr übrig. Gehe noch weiter zurück.`); };
  const neu = () => { st = []; ab = 0; pops = 0; $$("[data-f]", el).forEach(b => b.classList.toggle("an", +b.dataset.f === nF)); male(); meld(el, "Färbe die Länder der Reihe nach. Probiere die Farben immer von links nach rechts."); };
  $$("[data-f]", el).forEach(b => b.onclick = () => { nF = +b.dataset.f; neu(); }); $(".ne", el).onclick = neu; neu();
};

/* Liste als Modell nach den Abiturklassen */
class ListeSim {
  constructor(a) { this.a = a.map((n, i) => ({ id: "l" + i, n })); this.c = null; this.z = a.length; }
  get zugriff() { return this.c !== null; }
  toFirst() { this.c = this.a.length ? 0 : null; } toLast() { this.c = this.a.length ? this.a.length - 1 : null; }
  next() { if (this.c !== null) this.c = this.c + 1 < this.a.length ? this.c + 1 : null; }
  append(n) { this.a.push({ id: "l" + this.z++, n }); }
  insert(n) { if (this.c !== null) { this.a.splice(this.c, 0, { id: "l" + this.z++, n }); this.c++; } else if (!this.a.length) this.append(n); else return false; return true; }
  remove() { if (this.c === null) return false; this.a.splice(this.c, 1); if (this.c >= this.a.length) this.c = null; return true; }
  szene(inh) { const n = this.a.length; return SZ.kette({ typ: "List", nodeTyp: "ListNode", inhalt: inh || "String", kn: this.a.map(x => ({ id: x.id, z: [x.n] })), zeiger: [["first", n ? 0 : null], ["current", this.c, "blau"], ["last", n ? n - 1 : null]], mark: this.c !== null ? this.a[this.c].id : null }); }
  text() { return this.a.map(x => x.n).join(","); }
}
const LISTENAUFTRAEGE = [
  { t: "Auftrag 1", s: ["Rot", "Blau", "Gelb"], z: ["Rot", "Gelb"], min: 3 },
  { t: "Auftrag 2", s: ["Rot", "Blau", "Gelb"], z: ["Rot", "Grün", "Blau", "Gelb"], min: 3 },
  { t: "Auftrag 3", s: ["Rot", "Blau"], z: ["Blau", "Rot"], min: 3 },
  { t: "Auftrag 4", s: ["Rot", "Blau", "Gelb"], z: ["Rot", "Grün", "Gelb", "Orange"], min: 5 }];
TYPEN.listenlabor = (k, el) => {
  const F = ["Rot", "Blau", "Gelb", "Grün", "Orange"];
  el.innerHTML = labRahmen(k, '<div class="reiter"></div><div class="meld" style="min-height:26px"></div><div class="buehne"></div>', '<p class="klein" style="margin:0">Inhalt für insert und append:</p><div class="ops wa"></div><div class="ops op"></div><p class="punkte2" style="margin:0"></p><div class="log"></div><div class="zeile"><button class="b ne">↺ Neu</button></div>');
  let m = -1, L, w = 3, n, fertig; const bu = new Buehne($(".buehne", el));
  $(".reiter", el).innerHTML = `<button data-m="-1">Frei</button>` + LISTENAUFTRAEGE.map((x, i) => `<button data-m="${i}">${x.t}</button>`).join("");
  $$("[data-m]", el).forEach(b => b.onclick = () => { m = +b.dataset.m; neu(); });
  $(".wa", el).innerHTML = F.map((f, i) => `<button class="b" data-w="${i}">${f}</button>`).join("");
  const wahl = () => $$("[data-w]", el).forEach((b, i) => b.classList.toggle("p", i === w)); $$("[data-w]", el).forEach(b => b.onclick = () => { w = +b.dataset.w; wahl(); }); wahl();
  const ops = ["toFirst()", "next()", "toLast()", "insert(…)", "append(…)", "remove()", "hasAccess()"];
  $(".op", el).innerHTML = ops.map(o => `<button class="b" data-o="${o}">${o}</button>`).join("");
  $$("[data-o]", el).forEach(b => b.onclick = () => {
    if (fertig) return; const o = b.dataset.o.split("(")[0], arg = o === "insert" || o === "append" ? F[w] : null;
    if (arg && L.a.length > 5) return meld(el, "Für die Anzeige sind höchstens sechs Elemente vorgesehen.", "bad");
    let r = o === "hasAccess" ? L.zugriff : L[o](arg); if (o !== "hasAccess") n++;
    const l = $(".log", el); l.textContent += `liste.${o}(${arg ? '"' + arg + '"' : ""});${o === "hasAccess" ? "  // " + r : r === false ? "  // wirkungslos: current ist null" : ""}\n`; l.scrollTop = 1e5;
    bu.zeige(L.szene()); $(".punkte2", el).textContent = "Aufrufe: " + n;
    if (m >= 0) { const a = LISTENAUFTRAEGE[m]; if (L.text() === a.z.join()) { fertig = true; meld(el, `✓ Ziel erreicht mit ${n} Aufrufen. ${n <= a.min ? "Kürzer geht es nicht!" : "Es geht auch mit " + a.min + "."}`, "ok"); } }
  });
  function neu() { fertig = false; n = 0; const a = LISTENAUFTRAEGE[m]; L = new ListeSim(a ? a.s : ["Rot", "Blau", "Gelb"]); $$("[data-m]", el).forEach(b => b.classList.toggle("an", +b.dataset.m === m)); $(".log", el).textContent = ""; $(".punkte2", el).textContent = "Aufrufe: 0"; meld(el, a ? "Ziel: " + a.z.join(" → ") + ". Zu Beginn ist current null." : "Probiere alle Methoden aus. Wann ist insert wirkungslos?"); bu.zeige(L.szene(), true); }
  $(".ne", el).onclick = neu; neu();
};

/* Algorithmus-Puzzle mit anschließendem Ausführen */
TYPEN.puzzle = (k, el) => {
  const L = k.bausteine;
  el.innerHTML = labRahmen(k, '<div class="puz ziel"></div><div class="buehne" hidden></div>', '<p class="t2">Bausteine</p><div class="puz vorrat" style="flex:1"></div><div class="meld"></div><div class="zeile"><button class="b p pr">Prüfen</button><button class="b ne">↺ Neu</button></div><div class="ops aus" hidden></div>', "breit");
  let plaetze, vorrat; const bu = new Buehne($(".buehne", el));
  const male = marke => {
    $(".ziel", el).innerHTML = plaetze.map((b, i) => `<button data-i="${i}" class="${b === null ? "leer" : ""} ${marke ? (b === i || b !== null && L[b].t === L[i].t ? "gut" : "schl") : ""}" style="margin-left:${L[i].e * 34}px">${b === null ? "hier einsetzen" : L[b].t}</button>`).join("");
    $(".vorrat", el).innerHTML = vorrat.map(b => `<button data-b="${b}">${L[b].t}</button>`).join("");
    $$("[data-b]", el).forEach(x => x.onclick = () => { const f = plaetze.indexOf(null); if (f < 0) return; plaetze[f] = +x.dataset.b; vorrat = vorrat.filter(b => b !== +x.dataset.b); male(); });
    $$("[data-i]", el).forEach(x => x.onclick = () => { const i = +x.dataset.i; if (plaetze[i] === null) return; vorrat.push(plaetze[i]); plaetze[i] = null; male(); });
  };
  const neu = () => { plaetze = L.map(() => null); vorrat = mische(L.map((_, i) => i)); $(".ziel", el).hidden = false; $(".buehne", el).hidden = true; $(".aus", el).hidden = true; $(".pr", el).hidden = false; meld(el, "Tippe die Bausteine in der richtigen Reihenfolge an. Die Einrückung zeigt, was zur Schleife oder Verzweigung gehört."); male(); };
  $(".pr", el).onclick = () => {
    if (plaetze.includes(null)) return meld(el, "Es sind noch Plätze frei.", "bad");
    male(true);
    if (plaetze.every((b, i) => L[b].t === L[i].t)) { meld(el, "✓ Der Algorithmus stimmt. Führe ihn mit einem Namen aus:", "ok"); $(".pr", el).hidden = true; $(".aus", el).hidden = false; $(".aus", el).innerHTML = ["Becker", "Adler", "Zorn"].map(n => `<button class="b">${n}</button>`).join(""); $$(".aus button", el).forEach(b => b.onclick = () => lauf(b.textContent)); }
    else meld(el, "Die roten Bausteine stehen noch falsch. Tippe sie an, um sie zurückzulegen.", "bad");
  };
  let t; const lauf = neuN => {
    clearInterval(t); $(".ziel", el).hidden = true; $(".buehne", el).hidden = false; $(".vorrat", el).innerHTML = "";
    const S = new ListeSim(["Albers", "Cohn", "Peters"]), sz = () => SZ.kette({ typ: "List", nodeTyp: "ListNode", inhalt: "Kontakt", kn: S.a.map(x => ({ id: x.id, z: [x.n] })), zeiger: [["first", 0], ["current", S.c, "blau"], ["last", S.a.length - 1]], mark: S.c !== null ? S.a[S.c].id : null });
    bu.zeige(sz(), true); S.toFirst(); let ph = 0;
    const tick = () => {
      if (!bu.el.isConnected) return clearInterval(t);
      if (ph === 0) { bu.zeige(sz()); if (S.zugriff && S.a[S.c].n < neuN) { meld(el, `${S.a[S.c].n} steht vor ${neuN}: weiter zum nächsten Kontakt.`); S.next(); } else ph = 1, meld(el, S.zugriff ? `${S.a[S.c].n} steht hinter ${neuN}: Schleife endet.` : "current ist null: Schleife endet."); }
      else { if (S.zugriff) { S.insert(neuN); meld(el, `insert: ${neuN} steht jetzt vor ${S.a[S.c].n}.`, "ok"); } else { S.append(neuN); meld(el, `append: ${neuN} steht jetzt am Ende.`, "ok"); } bu.zeige(sz()); clearInterval(t); }
    };
    tick(); t = setInterval(tick, 1700);
  };
  $(".ne", el).onclick = () => { clearInterval(t); neu(); }; neu();
};
if (typeof module !== "undefined") module.exports = { ListeSim, LISTENAUFTRAEGE, KARTE_L, NACHB };
