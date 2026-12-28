"use strict";
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const SPEICHER = "ds-lehrgang-";
const lade = (k, d) => { try { const v = localStorage.getItem(SPEICHER + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
const speichere = (k, v) => { try { localStorage.setItem(SPEICHER + k, JSON.stringify(v)); } catch (e) {} };

function fit() {
  const w = document.documentElement.clientWidth, h = window.innerHeight, s = Math.min(w / 1180, h / 820), wr = $("#wrap");
  wr.style.transform = "scale(" + s + ")";
  wr.style.left = Math.max(0, (w - 1180 * s) / 2) + "px"; wr.style.top = Math.max(0, (h - 820 * s) / 2) + "px";
}

/* ---------- Sprache: ein einziges Audio-Element (nötig für iPad) ---------- */
const Ton = {
  a: new Audio(), an: lade("ton", true), token: 0,
  sprich(id, fertig) {
    this.stopp(); const t = ++this.token;
    if (!id) return;
    const ende = ok => { if (t === this.token) { this.token++; fertig && fertig(ok); } };
    this.a.onended = () => ende(true); this.a.onerror = () => ende(false);
    this.a.src = "sprache/" + id + ".mp3";
    const p = this.a.play(); if (p) p.catch(e => { if (e.name !== "AbortError") ende(false); });
  },
  stopp() { this.token++; this.a.onended = this.a.onerror = null; try { this.a.pause(); } catch (e) {} }
};

/* ---------- Zeichenfläche mit weichen Übergängen ---------- */
const FARBE = { rot: "#c22b1c", blau: "#1a6fd0", gruen: "#1B7F3B", "": "#333" };
class Buehne {
  constructor(el, sz, klick) { this.el = el; this.klick = klick; this.akt = null; if (sz) this.zeige(sz, true); }
  anker(m, r, seite, o) {
    if (Array.isArray(r)) return r;
    const b = m.get(r); if (!b) return [0, 0];
    return seite === "u" ? [b.x + b.w * o, b.y + b.h] : seite === "o" ? [b.x + b.w * o, b.y] : seite === "r" ? [b.x + b.w, b.y + b.h * o] : [b.x, b.y + b.h * o];
  }
  rechne(sz) {
    const m = new Map(sz.i.map(b => [b.k, { ...b, op: 1 }])), q = new Map();
    sz.p.forEach(p => { const v = this.anker(m, p.von, p.a, p.ao), z = this.anker(m, p.zu, p.b, p.bo); q.set(p.k, { ...p, x0: v[0], y0: v[1], x1: z[0], y1: z[1], op: 1 }); });
    return { m, q, w: sz.w, h: sz.h };
  }
  zeige(sz, sofort) {
    const neu = this.rechne(sz), alt = this.akt;
    cancelAnimationFrame(this.raf);
    if (sofort || !alt) { this.akt = neu; this.male(neu); return; }
    const t0 = performance.now(), D = 650, lin = (a, b, t) => a + (b - a) * t;
    const misch = (A, B, t, felder) => {
      const r = new Map();
      A.forEach((a, k) => { if (!B.has(k)) { const o = a.op * (1 - Math.min(1, t * 2)); if (o > 0.02) r.set(k, { ...a, op: o }); } });
      B.forEach((b, k) => {
        const a = A.get(k), c = { ...b };
        if (a) { felder.forEach(f => c[f] = lin(a[f], b[f], t)); c.op = lin(a.op, 1, t); } else c.op = Math.max(0, t * 1.6 - .6);
        r.set(k, c);
      });
      return r;
    };
    const schritt = jetzt => {
      const u = Math.min(1, (jetzt - t0) / D), t = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
      const z = u >= 1 ? neu : { m: misch(alt.m, neu.m, t, ["x", "y", "w", "h"]), q: misch(alt.q, neu.q, t, ["x0", "y0", "x1", "y1"]), w: neu.w, h: neu.h };
      this.akt = z; this.male(z);
      if (u < 1) this.raf = requestAnimationFrame(schritt);
    };
    this.raf = requestAnimationFrame(schritt);
  }
  male(z) {
    const o = [], idp = "s" + (this.id = this.id || (Buehne.nr = (Buehne.nr || 0) + 1));
    z.m.forEach(b => { if (b.t === "zelle") o.push(this.kasten(b)); });
    z.q.forEach(p => {
      const f = FARBE[p.c] || FARBE[""], d = p.eck ? `M${p.x0} ${p.y0}H${p.x1}V${p.y1 - 2}` : `M${p.x0} ${p.y0}L${p.x1} ${p.y1}`;
      o.push(`<g opacity="${p.op}"><path d="${d}" fill="none" stroke="${f}" stroke-width="${p.c ? 2.4 : 1.6}" marker-end="url(#${idp}${p.c || "n"})"/>`);
      if (p.l) {
        let x, y, a = "middle";
        if (p.eck) { const li = p.l === "current"; x = p.x1 + (li ? -6 : 6); y = p.y1 - 26; a = li ? "end" : "start"; }
        else if (Math.abs(p.x1 - p.x0) > Math.abs(p.y1 - p.y0)) { x = (p.x0 + p.x1) / 2 - 2; y = (p.y0 + p.y1) / 2 - 6; }
        else { x = p.x1 + 5; y = (p.y0 + p.y1) / 2 + 3 + (p.ld || 0) * .9 - (p.ld !== undefined ? 14 : 0); a = "start"; }
        o.push(`<text x="${x}" y="${y}" text-anchor="${a}" font-size="13.5" font-weight="${p.c ? 700 : 400}" style="fill:${f};paint-order:stroke;stroke:#fff;stroke-width:4px">${esc(p.l)}</text>`);
      }
      o.push("</g>");
    });
    z.m.forEach(b => { if (b.t !== "zelle") o.push(this.kasten(b)); });
    const mk = Object.entries(FARBE).map(([n, f]) => `<marker id="${idp}${n || "n"}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="${n ? 6 : 8}" markerHeight="${n ? 6 : 8}" orient="auto"><path d="M0 0L10 5L0 10z" fill="${f}"/></marker>`).join("");
    const alt = this.el.querySelector(":scope>svg"); if (alt) alt.remove();
    this.el.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 ${z.w} ${z.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Objektdiagramm"><defs>${mk}</defs>${o.join("")}</svg>`);
    if (this.klick) $$("[data-k]", this.el).forEach(g => { g.style.cursor = "pointer"; g.onclick = () => this.klick(g.dataset.k); });
  }
  kasten(b) {
    const c = b.c, mx = b.x + b.w / 2, G = `<g opacity="${b.op}" data-k="${esc(b.k)}">`;
    if (b.t === "txt") {
      const a = c === "links" || c === "gr" && b.x < 60 ? "start" : "middle";
      const st = c === "dame" ? 'font-size="54"' : c === "x" ? 'font-size="24" style="fill:#c22b1c"' : c === "gr" ? 'font-size="17" font-weight="600"' : c === "fett" ? 'font-size="16" font-weight="700"' : c === "grau" ? 'font-size="14" style="fill:#4d5560"' : 'font-size="16" font-weight="700"';
      return `${G}<text x="${b.x}" y="${b.y}" text-anchor="${a}" ${st}>${esc(b.titel)}</text></g>`;
    }
    if (b.t === "var") {
      const f = FARBE[c] || "#333";
      return `${G}<rect x="${b.x - 8}" y="${b.y - 10}" width="${b.w + 16}" height="${b.h + 20}" fill="transparent"/><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="16" fill="${c === "sel" ? "#FFD60A" : "#fff"}" stroke="${f}" stroke-width="2"/><text x="${mx}" y="${b.y + b.h / 2 + 5}" text-anchor="middle" font-size="15" font-weight="700" font-family="Menlo,Consolas,monospace" style="fill:${f}">${esc(b.titel)}</text></g>`;
    }
    const fuell = c.includes("dran") ? "#FFF1A6" : c.includes("neu") ? "#FFE766" : c.includes("mark") ? "#FFE766" : c.includes("gut") ? "#cdeccf" : c.includes("weg") ? "#f6cfc6" : c.includes("dunkel") ? "#dfe3e8" : c.includes("rahmen") ? "#f7f8fa" : "#fff";
    let s = `${G}<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.t === "zelle" ? 0 : 7}" fill="${fuell}" stroke="#222" stroke-width="1.4"/>`;
    let y = b.y + 17;
    if (b.titel) {
      const gr = Math.min(13.5, (b.w - 6) / (b.titel.length * .54));
      s += `<text x="${mx}" y="${y}" text-anchor="middle" font-size="${gr}">${esc(b.titel)}</text>`;
      if (b.z.length && b.z[0] !== "" || b.h > 38) s += `<path d="M${b.x} ${y + 6}H${b.x + b.w}" stroke="#222"/>`;
      y += 22;
    } else y = b.y + (b.h - (b.z.length - 1) * 17) / 2 + 5;
    b.z.forEach((t, j) => { const gr = Math.min(b.titel ? 14 : 16, (b.w - 8) / (Math.max(1, t.length) * .56)); s += `<text x="${mx}" y="${y + j * 17}" text-anchor="middle" font-size="${gr}" ${b.titel ? "" : 'font-weight="600"'}>${esc(t)}</text>`; });
    return s + "</g>";
  }
}

/* ---------- Bausteine ---------- */
const code = (zeilen, nr) => `<pre class="code">${(Array.isArray(zeilen) ? zeilen : zeilen.replace(/^\n|\n\s*$/g, "").split("\n")).map((z, i) => `<div data-z="${i}">${nr === false ? "" : `<i>${i + 1}</i>`}${esc(z) || " "}</div>`).join("")}</pre>`;
const klasse = (name, attr, meth) => `<div class="kl"><b>${esc(name)}</b><div>${attr.map(esc).join("\n")}</div><div>${meth.map(esc).join("\n")}</div></div>`;
const kopf = k => `<h1>${k.titel}${k.zusatz ? '<span class="badge">Zusatz</span>' : ""}</h1>`;
/* Struktogramm: ["a",Text] ["w",Kopf,[…]] ["d",Fuß,[…]] ["i",Frage,[ja],[nein]] */
const strukTeile = a => a.map(n => {
  if (n[0] === "a") return `<div class="a">${n[1]}</div>`;
  if (n[0] === "w") return `<div class="w"><div class="k">${n[1]}</div><div class="in">${strukTeile(n[2])}</div></div>`;
  if (n[0] === "d") return `<div class="w d"><div class="in">${strukTeile(n[2])}</div><div class="k">${n[1]}</div></div>`;
  return `<div class="v"><div class="k"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0L50 100L100 0" fill="none" stroke="#222" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg><span style="position:relative">${n[1]}</span><b style="left:8px">ja</b><b style="right:8px">nein</b></div><div class="sp"><div class="in">${strukTeile(n[2])}</div><div class="in">${strukTeile(n[3])}</div></div></div>`;
}).join("");
const struktogramm = a => `<div class="stk">${strukTeile(a)}</div>`;

function frageDialog(text, ja, nein, fertig) {
  const d = document.createElement("div"); d.className = "frage";
  d.innerHTML = `<div>${text}<div class="zeile"><button class="b n">${nein}</button><button class="b p j">${ja}</button></div></div>`;
  $(".karte").appendChild(d);
  $(".n", d).onclick = () => d.remove(); $(".j", d).onclick = () => { d.remove(); fertig(); };
}
function szenenFuellen(root, k) {
  $$("[data-szene]", root).forEach(e => { const f = (k.szenen || {})[e.dataset.szene]; if (f) new Buehne(e, f, null); });
}

/* Tipps einzeln, Lösung erst nach eigenem Versuch und Rückfrage */
function arbeitsteil(k, el, extra) {
  const tipps = k.tipps || [];
  el.innerHTML = `${extra || ""}<p class="t2">Deine Lösung</p><textarea spellcheck="false" autocapitalize="off" autocorrect="off" placeholder="${k.platz || "Schreibe hier deine Lösung oder Stichworte auf …"}"></textarea>
    <label><input type="checkbox"><span>Ich habe die Aufgabe auf Papier oder in BlueJ bearbeitet.</span></label>
    <div class="tippliste"></div><div class="zeile">${tipps.length ? `<button class="b tb"></button>` : ""}<button class="b lb">🔒 Lösung</button></div><p class="klein" style="margin:0"></p>`;
  const ta = $("textarea", el), cb = $("input", el), lb = $(".lb", el), tb = $(".tb", el), hin = $(".klein", el);
  let offen = 0; ta.value = lade("t-" + k.id, "");
  const frei = () => ta.value.trim().length >= 20 || cb.checked;
  const zeige = () => {
    lb.disabled = !frei(); lb.textContent = frei() ? "Lösung ansehen" : "🔒 Lösung";
    hin.textContent = frei() ? "" : "Die Lösung wird frei, sobald du selbst etwas notiert oder den Haken gesetzt hast.";
    if (tb) { tb.textContent = offen < tipps.length ? `💡 Tipp ${offen + 1} von ${tipps.length}` : "Alle Tipps gezeigt"; tb.disabled = offen >= tipps.length; }
  };
  ta.oninput = () => { speichere("t-" + k.id, ta.value); zeige(); }; cb.onchange = zeige;
  if (tb) tb.onclick = () => { $(".tippliste", el).insertAdjacentHTML("beforeend", `<div class="klappe"><b class="k">Tipp ${offen + 1}:</b> ${tipps[offen]}</div>`); offen++; zeige(); $(".tippliste", el).scrollTop = 9999; };
  lb.onclick = () => frageDialog(offen < tipps.length ? `Es gibt noch ${tipps.length - offen === 1 ? "einen Tipp" : tipps.length - offen + " Tipps"}. Möchtest du die Lösung trotzdem schon sehen?` : "Möchtest du deine Lösung jetzt mit der Musterlösung vergleichen?", "Lösung zeigen", "Noch nicht", () => loesungZeigen(k));
  zeige();
}
function loesungZeigen(k) {
  const d = document.createElement("div"); d.className = "loesraum";
  d.innerHTML = `<div class="lk"><b style="font-size:20px">Lösung</b><button class="b">✕ Schließen</button></div><div class="li"></div>`;
  $(".li", d).innerHTML = k.loesung; $(".karte").appendChild(d); $("button", d).onclick = () => d.remove(); szenenFuellen(d, k);
}

const TYPEN = {};

TYPEN.theorie = (k, el) => {
  el.innerHTML = kopf(k) + `<div class="def">${k.def}</div><div class="haupt"><div class="links txt ${k.scroll ? "scroll" : ""}">${k.links || ""}</div>${k.rechts ? `<div class="rechts ${k.breite || ""}"><div class="txt scroll">${k.rechts}</div>${k.sprich ? '<button class="b p anh">🔊 Erklärung anhören</button>' : ""}</div>` : ""}</div>`;
  const b = $(".anh", el);
  if (b) b.onclick = () => {
    if (b.dataset.an) { Ton.stopp(); b.dataset.an = ""; b.textContent = "🔊 Erklärung anhören"; return; }
    b.dataset.an = 1; b.textContent = "■ Stopp"; Ton.sprich(k.id, ok => { b.dataset.an = ""; b.textContent = ok ? "🔊 Erklärung anhören" : "Ton nicht verfügbar"; });
  };
  szenenFuellen(el, k);
};

TYPEN.uebersicht = (k, el) => {
  el.innerHTML = kopf(k) + `<div class="def">${k.def}</div><div class="uebersicht">${k.kapitel.map(c => { const n = lade("k-" + c.id, []).length; return `<a href="${c.href}" class="${c.exp ? "exp" : ""}"><b>${c.t}</b>${c.exp ? ' <span class="badge">Zusatz</span>' : ""}<span>${c.s}</span><span class="stand">${n ? `${Math.min(n, c.n)} von ${c.n} Karten angesehen` : ""}</span></a>`; }).join("")}</div><div style="flex:1"></div><div class="quelle" style="font-size:13px;line-height:1.4">${k.quelle}</div>`;
};

TYPEN.aufgabe = (k, el) => {
  el.innerHTML = kopf(k) + `<div class="aufg">${k.aufgabe}</div><div class="haupt"><div class="links txt scroll">${k.links || ""}</div><div class="rechts breit"><div class="arbeit"></div></div></div>`;
  arbeitsteil(k, $(".arbeit", el)); szenenFuellen(el, k);
};

/* Fragen mit Auswahl: falsche Antwort → Tipp und neuer Versuch, Erklärung erst nach der richtigen */
function frageBauen(q, el, fertig) {
  el.className = "mcf"; el.innerHTML = `<div class="f">${q.f}</div><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${o}</button>`).join("")}</div><div class="rueck"></div>`;
  let versuche = 0;
  $$(".opts button", el).forEach(b => b.onclick = () => {
    versuche++;
    if (+b.dataset.i === q.r) { $$(".opts button", el).forEach(x => x.disabled = true); b.classList.add("richtig"); $(".rueck", el).innerHTML = `<span class="gut">✓</span> ${q.e || "Richtig."}`; fertig(versuche === 1); }
    else { b.classList.add("falsch"); b.disabled = true; $(".rueck", el).innerHTML = `<span class="schlecht">Noch nicht.</span> ${q.t || "Versuche es noch einmal."}`; }
  });
}
TYPEN.quiz = (k, el) => {
  el.innerHTML = kopf(k) + `<div class="aufg">${k.aufgabe}</div><div class="haupt">${k.links ? `<div class="links txt" style="flex:0 0 ${k.lb || 430}px">${k.links}</div>` : ""}<div class="links"><div class="${k.eine ? "mc" : "q2"} liste"></div><div class="punkte2"></div></div></div>`;
  let da = 0, erst = 0;
  k.fragen.forEach(q => { const d = document.createElement("div"); $(".liste", el).appendChild(d); frageBauen(q, d, e => { da++; if (e) erst++; $(".punkte2", el).textContent = da === k.fragen.length ? `Geschafft! ${erst} von ${da} beim ersten Versuch richtig.` : `${da} von ${k.fragen.length} gelöst`; }); });
  szenenFuellen(el, k);
};

/* ---------- Lernfilm ---------- */
let filmStopp = null;
TYPEN.film = (k, el) => {
  const S = k.schritte, hatMem = S.some(s => s.mem), titel = k.titel.replace(/^Lernfilm: /, "");
  el.innerHTML = kopf(k) + `<div class="filmraum">${k.code ? `<div class="fcode">${code(k.code)}${S.some(s => s.k) ? '<div class="konsole"></div>' : ""}</div>` : ""}<div class="buehne"><div class="titelbild"></div><div class="speicher" hidden></div></div></div>
    <div class="unter" aria-live="polite"></div>
    <div class="leiste"><button class="b" data-a="anf" aria-label="Zum Anfang">⏮</button><button class="b" data-a="zur" aria-label="Schritt zurück">◀</button><button class="b p gross" data-a="play">▶ Abspielen</button><button class="b" data-a="vor" aria-label="Schritt weiter">▶</button><div class="balken"><i></i></div><span class="klein stand"></span>${hatMem ? '<button class="b" data-a="mem">Speicher zeigen</button>' : ""}<button class="b" data-a="ton"></button></div>`;
  const bu = new Buehne($(".buehne", el)), tb = $(".titelbild", el), un = $(".unter", el), N = S.length + 2;
  let i = 0, laeuft = false, timer = null, mem = false; const geloest = new Set();
  const A = a => $(`[data-a="${a}"]`, el), pause = () => { laeuft = false; clearTimeout(timer); Ton.stopp(); A("play").textContent = "▶ Abspielen"; };
  filmStopp = pause;
  const frei = () => { const s = S[i - 1]; return !s || !s.f || geloest.has(i); };
  const weiter = () => { if (i < N - 1) gehe(i + 1, true); else pause(); };
  function spreche() {
    const id = k.id + "_" + String(i).padStart(2, "0"), txt = un.textContent || "";
    const danach = () => { if (!laeuft) return; if (!frei()) return; timer = setTimeout(weiter, 350); };
    if (Ton.an) Ton.sprich(id, ok => { if (ok) danach(); else timer = setTimeout(danach, 1200 + txt.length * 55); });
    else timer = setTimeout(danach, 1200 + txt.length * 55);
  }
  function frage(s) {
    un.insertAdjacentHTML("beforeend", `<div style="margin-top:6px;font-weight:700">${s.f.f}</div><div class="opts">${s.f.o.map((o, j) => `<button data-j="${j}">${o}</button>`).join("")}</div><div class="rueck"></div>`);
    let falsch = 0;
    $$(".opts button", un).forEach(b => b.onclick = () => {
      if (+b.dataset.j === s.f.r) { geloest.add(i); $(".rueck", un).textContent = "✓ " + (s.f.e || "Richtig!"); $$(".opts button", un).forEach(x => x.disabled = true); A("vor").disabled = false; if (laeuft) { Ton.stopp(); clearTimeout(timer); timer = setTimeout(weiter, 2600); } }
      else { b.classList.add("falsch"); b.disabled = true; falsch++; $(".rueck", un).textContent = "Noch nicht. " + (s.f.t || "Sieh dir das Diagramm noch einmal an."); }
    });
  }
  function gehe(n, spr) {
    const vor = i; clearTimeout(timer); Ton.stopp(); i = Math.max(0, Math.min(N - 1, n));
    const s = S[i - 1];
    tb.hidden = !!s; $$(".code div", el).forEach(d => d.classList.remove("an"));
    if (i === 0) { tb.innerHTML = `<img src="assets/logo-rhein-gymnasium.gif" alt="Rhein-Gymnasium"><h2>${titel}</h2><p>${k.kurz}</p><p style="margin-top:24px;font-size:15px">Video erstellt mit Hilfe von KI durch C. Reinhardt</p>`; un.innerHTML = k.start; }
    else if (i === N - 1) { tb.innerHTML = `<h2>Das hast du gelernt</h2><ul>${k.ende.map(x => `<li>${x}</li>`).join("")}</ul>`; un.innerHTML = k.schluss; }
    else {
      bu.zeige(s.s, vor === 0 || vor === N - 1 || Math.abs(vor - i) > 1);
      un.innerHTML = `<div>${s.t}</div>`;
      [].concat(s.z === undefined ? [] : s.z).forEach(z => { const d = $(`.code [data-z="${z - 1}"]`, el); if (d) d.classList.add("an"); });
      if (s.f) { frage(s); if (geloest.has(i)) $$(".opts button", un)[s.f.r].style.background = "#cdeccf"; }
    }
    const kon = $(".konsole", el); if (kon) kon.textContent = S.slice(0, i).map(x => x.k).filter(Boolean).join("\n");
    const mb = $(".speicher", el), m = s && s.mem; mb.hidden = !(mem && m);
    if (m) mb.innerHTML = `<b>Speicher</b><table><tr><th>Adresse</th><th>Bedeutung</th><th>Wert</th></tr>${m.map(z => `<tr class="${z[3] ? "neu" : ""}"><td>${z[0]}</td><td>${z[1]}</td><td>${z[2]}</td></tr>`).join("")}</table>`;
    $(".balken i", el).style.width = 100 * i / (N - 1) + "%"; $(".stand", el).textContent = i + 1 + " / " + N;
    A("vor").disabled = i === N - 1 || !frei(); A("zur").disabled = i === 0;
    if (spr) spreche();
    if (i === N - 1 && laeuft) { laeuft = false; A("play").textContent = "↺ Noch einmal"; }
  }
  A("anf").onclick = () => { pause(); gehe(0); };
  A("zur").onclick = () => { pause(); gehe(i - 1, true); };
  A("vor").onclick = () => { pause(); gehe(i + 1, true); };
  A("play").onclick = () => {
    if (laeuft) return pause();
    laeuft = true; A("play").textContent = "⏸ Pause";
    if (i === N - 1) gehe(0, true); else if (i > 0 && S[i - 1] && S[i - 1].f && geloest.has(i)) weiter(); else spreche();
  };
  const tonText = () => { A("ton").textContent = Ton.an ? "🔊 Ton an" : "🔇 Ton aus"; }; tonText();
  A("ton").onclick = () => { Ton.an = !Ton.an; speichere("ton", Ton.an); tonText(); if (!Ton.an) { Ton.stopp(); if (laeuft && frei()) timer = setTimeout(weiter, 1500); } };
  if (hatMem) A("mem").onclick = () => { mem = !mem; A("mem").textContent = mem ? "Speicher ausblenden" : "Speicher zeigen"; const s = S[i - 1]; $(".speicher", el).hidden = !(mem && s && s.mem); };
  gehe(0);
};

/* ---------- Ablauf: Karten, Navigation ---------- */
const Lehrgang = {
  start(K) {
    this.K = K; document.title = K.titel;
    document.body.innerHTML = `<div class="wrap" id="wrap"><div class="kopf"><span>Informatik – Lineare Datenstrukturen</span><span>Datenstrukturen (Qualifikationsphase)</span></div>
      <div class="karte"><div class="inhalt" id="inhalt"></div><div class="nav"><button class="nb" id="zur"></button><div class="mitte"><span id="info"></span><span class="punkte" id="punkte"></span></div><button class="nb" id="vor"></button></div></div></div><div class="hoch">iPad bitte quer halten</div>`;
    window.addEventListener("resize", fit); window.addEventListener("orientationchange", () => setTimeout(fit, 200));
    if (window.visualViewport) window.visualViewport.addEventListener("resize", fit);
    fit();
    const h = K.karten.findIndex(k => "#" + k.id === location.hash);
    this.zeige(h >= 0 ? h : 0);
    $("#zur").onclick = () => this.nr > 0 ? this.zeige(this.nr - 1) : (location.href = K.zurueck);
    $("#vor").onclick = () => this.nr < K.karten.length - 1 ? this.zeige(this.nr + 1) : (location.href = K.weiter);
    window.addEventListener("hashchange", () => { const n = K.karten.findIndex(k => "#" + k.id === location.hash); if (n >= 0 && n !== this.nr) this.zeige(n); });
  },
  zeige(n) {
    const K = this.K, k = K.karten[n]; this.nr = n;
    if (filmStopp) { filmStopp(); filmStopp = null; } Ton.stopp();
    $$(".loesraum,.frage").forEach(x => x.remove());
    const gr = k.typ === "film" ? "film" : k.typ === "theorie" || k.typ === "uebersicht" ? "" : "orange";
    $("#wrap").className = "wrap " + gr;
    const el = $("#inhalt"); el.innerHTML = ""; TYPEN[k.typ](k, el);
    if (k.typ !== "uebersicht") { const s = lade("k-" + K.id, []); if (!s.includes(k.id)) { s.push(k.id); speichere("k-" + K.id, s); } }
    const ges = lade("k-" + K.id, []);
    $("#info").textContent = K.titel + " · Karte " + (n + 1) + " von " + K.karten.length;
    $("#punkte").innerHTML = K.karten.map((c, i) => `<i class="${c.typ === "theorie" ? "th" : ""} ${ges.includes(c.id) ? "erl" : ""} ${i === n ? "akt" : ""}"></i>`).join("");
    $("#zur").textContent = n ? "◀ zurück" : K.zurText || "◀ Übersicht"; $("#vor").textContent = n < K.karten.length - 1 ? "weiter ▶" : K.vorText || "Nächstes Kapitel ▶";
    if (K.karten.length > 1) history.replaceState(null, "", "#" + k.id);
  }
};
