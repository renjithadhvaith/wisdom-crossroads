(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Reading-level toggle ----------
  const setMode = m => {
    document.body.className = "mode-" + m;
    document.querySelectorAll(".mode button").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
    try { localStorage.setItem("bt-mode", m); } catch (e) {}
  };
  document.querySelectorAll(".mode button").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
  try { const saved = localStorage.getItem("bt-mode"); if (saved) setMode(saved); } catch (e) {}

  const both = (kid, adult) =>
    `<p class="adult"><span class="tag a">Adults</span>${esc(adult)}</p>` +
    `<p class="kid"><span class="tag k">Kids</span>${esc(kid)}</p>`;

  const bridgesList = links => `<ul>${links.map(l =>
    `<li><b>${esc(MODERN[l.to].name)}</b> <span class="muted">(${esc(MODERN[l.to].who)})</span>: ${esc(l.note)}</li>`).join("")}</ul>`;

  // ---------- Gita cards ----------
  $("#gitaCards").innerHTML = GITA.map(g => `
    <article class="card gita-card" id="c-${g.id}">
      <h3>${esc(g.name)}</h3>
      <div><span class="sk">${esc(g.sk)}</span> <span class="meta">· Gita ${esc(g.verse)}</span></div>
      ${both(g.kid, g.adult)}
      <div class="analogy">💡 ${esc(g.analogy)}</div>
      <details class="adult-open"><summary>Modern bridges (${g.links.length})</summary>${bridgesList(g.links)}</details>
      <button class="maplink" data-node="${g.id}">Show on map ↑</button>
    </article>`).join("");

  // ---------- School cards ----------
  $("#schoolCards").innerHTML = SCHOOLS.map(s => `
    <article class="card school-card" id="c-${s.id}">
      <h3>${esc(s.name)}</h3>
      <div class="meta">${esc(s.group)} · ${esc(s.founder)}</div>
      ${both(s.kid, s.core)}
      <details><summary>Modern bridges (${s.links.length})</summary>${bridgesList(s.links)}</details>
      <button class="maplink" data-node="${s.id}">Show on map ↑</button>
    </article>`).join("");

  // ---------- Comparison table ----------
  $("#compareTable").innerHTML =
    `<thead><tr><th></th>${COMPARE.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>` +
    `<tbody>${COMPARE.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;

  // ---------- Religion cards ----------
  $("#relCards").innerHTML = RELIGIONS.map(r => `
    <article class="card">
      <h3>${esc(r.name)}</h3>
      <div class="meta">${esc(r.origin)}</div>
      <div class="shared"><b>Common ground:</b> ${esc(r.shared)}</div>
      <dl class="diverge">${r.diverge.map(d => `<dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd>`).join("")}</dl>
      <p class="meta">${esc(r.note)}</p>
    </article>`).join("");

  // ---------- Bridge map ----------
  const svg = $("#bridgeMap");
  const NS = "http://www.w3.org/2000/svg";
  const left = [...GITA.map(g => ({ ...g, kind: "gita" })), ...SCHOOLS.map(s => ({ ...s, kind: "school" }))];
  const edges = [];
  left.forEach((n, i) => n.links.forEach(l => edges.push({ from: n.id, to: l.to, li: i, note: l.note })));

  // order modern nodes by the average position of what links to them (fewer crossings)
  const used = [...new Set(edges.map(e => e.to))];
  const bary = id => { const xs = edges.filter(e => e.to === id).map(e => e.li); return xs.reduce((a, b) => a + b, 0) / xs.length; };
  const right = used.sort((a, b) => bary(a) - bary(b)).map(id => ({ id, ...MODERN[id], kind: "modern" }));

  const W = 780, boxW = 250, boxH = 28, top = 40;
  const rows = Math.max(left.length, right.length);
  const H = top + rows * 38 + 10;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const yFor = (i, n) => top + i * ((rows * 38) / n) + ((rows * 38) / n - boxH) / 2;
  const pos = {};
  left.forEach((n, i) => pos[n.id] = { x: 10, y: yFor(i, left.length) });
  right.forEach((n, i) => pos[n.id] = { x: W - boxW - 10, y: yFor(i, right.length) });

  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  const t1 = el("text", { x: 10, y: 22, class: "col-title" }, svg); t1.textContent = "From India";
  const t2 = el("text", { x: W - boxW - 10, y: 22, class: "col-title" }, svg); t2.textContent = "Echoes elsewhere";

  const gLinks = el("g", {}, svg);
  edges.forEach(e => {
    const a = pos[e.from], b = pos[e.to];
    const x1 = a.x + boxW, y1 = a.y + boxH / 2, x2 = b.x, y2 = b.y + boxH / 2, mx = (x1 + x2) / 2;
    e.path = el("path", { d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, class: "link" }, gLinks);
  });

  const color = k => getComputedStyle(document.documentElement).getPropertyValue("--" + k).trim();
  const nodeEls = {};
  [...left, ...right].forEach(n => {
    const p = pos[n.id];
    const g = el("g", { class: "node", transform: `translate(${p.x},${p.y})`, tabindex: 0, role: "button", "aria-label": n.name }, svg);
    const c = color(n.kind);
    el("rect", { width: boxW, height: boxH, rx: 14, fill: c + "22", stroke: c }, g);
    const t = el("text", { x: 14, y: 18.5 }, g); t.textContent = n.name;
    g.addEventListener("click", () => select(n.id));
    g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(n.id); } });
    nodeEls[n.id] = g;
  });

  const detail = $("#mapDetail");
  let current = null;
  function select(id) {
    if (current === id) { current = null; svg.classList.remove("active"); Object.values(nodeEls).forEach(g => g.classList.remove("hi")); edges.forEach(e => e.path.classList.remove("hi")); detail.innerHTML = `<p class="muted">Select an idea on the map to see its bridges.</p>`; return; }
    current = id;
    svg.classList.add("active");
    const mine = edges.filter(e => e.from === id || e.to === id);
    const on = new Set([id, ...mine.flatMap(e => [e.from, e.to])]);
    Object.entries(nodeEls).forEach(([k, g]) => g.classList.toggle("hi", on.has(k)));
    edges.forEach(e => e.path.classList.toggle("hi", mine.includes(e)));

    const L = left.find(n => n.id === id);
    if (L) {
      const kidTxt = L.kid, adultTxt = L.adult || L.core;
      detail.innerHTML = `<h3>${esc(L.name)}</h3>
        <div class="meta">${L.kind === "gita" ? `<span class="sk">${esc(L.sk)}</span> · Gita ${esc(L.verse)}` : esc(L.group)}</div>
        ${both(kidTxt, adultTxt)}
        ${L.links.map(l => `<div class="bridge"><b>↔ ${esc(MODERN[l.to].name)}</b><span class="muted">${esc(MODERN[l.to].who)}, ${esc(MODERN[l.to].era)}</span><p>${esc(l.note)}</p></div>`).join("")}
        <button class="maplink" data-card="${L.id}">Read the full card ↓</button>`;
    } else {
      const M = MODERN[id];
      detail.innerHTML = `<h3>${esc(M.name)}</h3><div class="meta">${esc(M.who)} · ${esc(M.era)}</div>
        ${mine.map(e => { const s = left.find(n => n.id === e.from); return `<div class="bridge"><b>↔ ${esc(s.name)}</b><span class="muted">${s.kind === "gita" ? "Gita " + esc(s.verse) : esc(s.group)}</span><p>${esc(e.note)}</p></div>`; }).join("")}`;
    }
  }

  document.addEventListener("click", ev => {
    const b = ev.target.closest(".maplink");
    if (!b) return;
    if (b.dataset.node) { select(b.dataset.node === current ? (current = null, b.dataset.node) : b.dataset.node); $("#map").scrollIntoView(); }
    if (b.dataset.card) { const c = document.getElementById("c-" + b.dataset.card); c.scrollIntoView({ block: "center" }); c.querySelector("details")?.setAttribute("open", ""); }
  });

  // ---------- Quiz ----------
  const box = $("#quizBox");
  let qi = 0, score = 0;
  function renderQ() {
    if (qi >= QUIZ.length) {
      box.innerHTML = `<p class="q">You got ${score} out of ${QUIZ.length}! ${score >= 6 ? "🌟 Wonderful!" : "🙏 Every try teaches something."}</p><button class="next">Play again</button>`;
      $(".next", box).onclick = () => { qi = 0; score = 0; renderQ(); };
      return;
    }
    const q = QUIZ[qi];
    box.innerHTML = `<p class="q">${esc(q.q)}</p><div class="opts">${q.a.map((a, i) => `<button data-i="${i}">${esc(a)}</button>`).join("")}</div>
      <div class="bar"><span>Question ${qi + 1} of ${QUIZ.length} · Score ${score}</span><button class="next" hidden>Next →</button></div>`;
    box.querySelectorAll(".opts button").forEach(btn => btn.onclick = () => {
      if (box.dataset.done === "1") return;
      box.dataset.done = "1";
      const i = +btn.dataset.i;
      if (i === q.c) score++;
      box.querySelectorAll(".opts button").forEach((b, j) => { if (j === q.c) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
      const n = $(".next", box); n.hidden = false; n.onclick = () => { qi++; box.dataset.done = "0"; renderQ(); };
    });
  }
  box.dataset.done = "0";
  renderQ();
})();

// ---------- Timeline ----------
(function () {
  const svg = document.getElementById("tlSvg");
  if (!svg || typeof TIMELINE === "undefined") return;
  const NS = "http://www.w3.org/2000/svg";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = y => y < 0 ? `c. ${-y} BCE` : y < 1000 ? `c. ${y} CE` : (y < 1700 ? "c. " : "") + y;
  const MIN = -1600, MAX = 2060, laneH = 68, top = 50, pad = 20;
  let scale = 0.42, selLane = null, selPerson = null;
  const zoomSteps = [0.3, 0.42, 0.55, 0.75, 1, 1.4, 2];

  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    parent.appendChild(e); return e;
  }

  function draw() {
    const x = y => pad + (y - MIN) * scale;
    const W = x(MAX) + pad, H = top + TIMELINE.length * laneH + 10;
    svg.setAttribute("width", W); svg.setAttribute("height", H); svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = "";
    // eras
    TIMELINE_ERAS.forEach((e, i) => {
      el("rect", { x: x(e.from), y: 0, width: x(e.to) - x(e.from), height: H, fill: i % 2 ? "rgba(127,127,127,.06)" : "transparent" }, svg);
      el("text", { x: x(e.from) + 6, y: 16, class: "era-label" }, svg, e.name);
    });
    // axis
    const step = scale < 0.5 ? 500 : scale < 1 ? 250 : 100;
    for (let y = Math.ceil(MIN / step) * step; y <= 2000; y += step) {
      el("line", { x1: x(y), x2: x(y), y1: 24, y2: H, class: "grid" }, svg);
      el("text", { x: x(y) + 3, y: 38, class: "axis" }, svg, y === 0 ? "1 CE" : y < 0 ? `${-y} BCE` : `${y}`);
    }
    // lanes
    TIMELINE.forEach((L, i) => {
      const y0 = top + i * laneH, cy = y0 + 36;
      const dim = selLane && selLane !== L.id;
      const g = el("g", { class: "lane" + (dim ? " dim" : "") }, svg);
      const end = L.ongoing ? 2026 : L.to;
      el("rect", { x: x(L.from), y: cy - 4, width: x(end) - x(L.from), height: 8, rx: 4, fill: L.color, opacity: L.ongoing ? 0.9 : 0.5 }, g);
      if (!L.ongoing) el("text", { x: x(end) + 6, y: cy + 4, class: "plabel" }, g, "faded");
      el("text", { x: x(L.from), y: y0 + 12, class: "lane-name", fill: L.color }, g, L.name);
      g.addEventListener("click", () => select(L.id, null));
      // people with alternating labels to avoid overlap
      let lastEnd = -1e9, flip = false;
      [...L.people].sort((a, b) => a.y - b.y).forEach(p => {
        const px = x(p.y);
        const below = px < lastEnd + 4 ? (flip = !flip) : (flip = false);
        const c = el("circle", { cx: px, cy, r: 6.5, fill: L.color, class: "dot" + (selPerson === p ? " sel" : ""), tabindex: 0, role: "button", "aria-label": p.n }, g);
        c.addEventListener("click", ev => { ev.stopPropagation(); select(L.id, p); });
        c.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); select(L.id, p); } });
        el("text", { x: px + 8, y: below ? cy + 20 : cy - 9, class: "plabel" }, g, p.n);
        if (!below) lastEnd = px + 8 + p.n.length * 5.6;
      });
    });
  }

  const detail = document.getElementById("tlDetail");
  function select(id, person) {
    if (selLane === id && person === selPerson) { selLane = null; selPerson = null; detail.innerHTML = hint; draw(); return; }
    selLane = id; selPerson = person; draw();
    const L = TIMELINE.find(t => t.id === id);
    const span = `${fmt(L.from)} – ${L.ongoing ? "today" : "faded by " + fmt(L.to)}`;
    detail.innerHTML = `
      <div class="box">
        ${person ? `<h3>${esc(person.n)}</h3><div class="muted">${esc(fmt(person.y))} · ${esc(L.name)}</div><p>${esc(person.t)}</p><hr style="border:0;border-top:1px solid var(--line)">` : ""}
        <h3 style="color:${L.color}">${esc(L.name)}</h3><div class="muted">${esc(span)}</div>
        <div class="ins"><b>Everyday insight:</b> ${esc(L.everyday)}</div>
        <div class="tod"><b>Who follows it today:</b> ${esc(L.today)}</div>
      </div>
      <div class="box"><b>Key figures and moments</b>
        <ul class="who">${L.people.map(p => `<li><span class="yr">${esc(fmt(p.y))}</span><b>${esc(p.n)}</b>: ${esc(p.t)}</li>`).join("")}</ul>
      </div>`;
  }

  document.getElementById("tlIn").onclick = () => { const i = zoomSteps.indexOf(scale); if (i < zoomSteps.length - 1) { scale = zoomSteps[i + 1]; draw(); } };
  document.getElementById("tlOut").onclick = () => { const i = zoomSteps.indexOf(scale); if (i > 0) { scale = zoomSteps[i - 1]; draw(); } };
  const hint = `<div class="box muted">Tap any thread or dot above to see its everyday insight and who follows it today.</div>`;
  detail.innerHTML = hint;
  draw();
})();
