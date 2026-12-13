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
