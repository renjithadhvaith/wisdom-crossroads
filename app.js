(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NS = "http://www.w3.org/2000/svg";
  const svgEl = (tag, attrs, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; parent.appendChild(e); return e; };
  const fmtYear = y => y < 0 ? `c. ${-y} BCE` : y < 1000 ? `c. ${y} CE` : (y < 1700 ? "c. " : "") + y;
  const KIND = { veda: "Vedas & Upanishads", gita: "Bhagavad Gita", school: "Indian school", modern: "Echo around the world", religion: "World religion", lane: "Tradition on the timeline", person: "Timeline" };

  // ---------- Reading-level toggle ----------
  let mode = "both";
  const setMode = m => {
    mode = m; document.body.className = "mode-" + m;
    $$(".mode button").forEach(b => b.classList.toggle("on", b.dataset.mode === m));
    try { localStorage.setItem("bt-mode", m); } catch (e) {}
  };
  $$(".mode button").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
  try { const saved = localStorage.getItem("bt-mode"); if (saved) setMode(saved); } catch (e) {}
  const both = (kid, adult) =>
    `<p class="adult"><span class="tag a">Adults</span>${esc(adult)}</p><p class="kid"><span class="tag k">Kids</span>${esc(kid)}</p>`;

  // ---------- Registry of everything that can open in the pop-up ----------
  const IDEAS = [...VEDA.map(x => ({ ...x, kind: "veda" })), ...GITA.map(x => ({ ...x, kind: "gita" })), ...SCHOOLS.map(x => ({ ...x, kind: "school" }))];
  const REG = {};
  const reg = (hid, kind, item, list) => { REG[hid] = { hid, kind, item, list }; };
  const ideaIds = IDEAS.map(x => "i-" + x.id);
  IDEAS.forEach(x => reg("i-" + x.id, x.kind, x, ideaIds));
  const backlinks = {};
  IDEAS.forEach(x => x.links.forEach(l => (backlinks[l.to] = backlinks[l.to] || []).push({ idea: x, link: l })));
  const relIds = RELIGIONS.map(r => "r-" + r.id);
  RELIGIONS.forEach(r => reg("r-" + r.id, "religion", r, relIds));
  const laneIds = TIMELINE.map(L => "t-" + L.id);
  TIMELINE.forEach(L => {
    reg("t-" + L.id, "lane", L, laneIds);
    const pids = L.people.map((p, i) => `p-${L.id}-${i}`);
    L.people.forEach((p, i) => reg(`p-${L.id}-${i}`, "person", { ...p, lane: L }, pids));
  });

  // ---------- Pop-up rendering ----------
  const bridgeBlock = (title, sub, l, open, extra = "") => `
    <details class="bridge" ${open ? "open" : ""}>
      <summary><b>${esc(title)}</b> <span class="muted">${esc(sub)}</span></summary>
      <div class="ad"><div class="alike"><h4>How they're alike</h4><p>${esc(l.same)}</p></div>
      <div class="differ"><h4>Where they differ</h4><p>${esc(l.differ)}</p></div></div>${extra}
    </details>`;

  function renderIdea(x) {
    return `
      <div class="kind k-${x.kind}">${KIND[x.kind]}</div>
      <h2 id="mTitle">${esc(x.name)}</h2>
      <div class="meta"><span class="sk">${esc(x.sk)}</span> · ${esc(x.src)}${x.group ? " · " + esc(x.group) : ""}</div>
      ${both(x.kid, x.adult)}
      <div class="analogy"><b>Analogy:</b> ${esc(x.analogy)}</div>
      <details class="sec" open><summary>The longer explanation</summary>${x.deep.map(p => `<p>${esc(p)}</p>`).join("")}</details>
      <details class="sec" open><summary>Then and now</summary>
        <div class="tn"><div><h4>Then</h4><p>${esc(x.then)}</p></div><div><h4>Now</h4><p>${esc(x.now)}</p></div></div></details>
      <div class="bhead"><h3>Bridges around the world (${x.links.length})</h3><button class="link expand">Expand all</button></div>
      ${x.links.map((l, i) => { const m = MODERN[l.to]; return bridgeBlock(m.name, `${m.region} · ${m.who}, ${m.era}`, l, i === 0, `<button class="link go" data-open="m-${l.to}">See everything linked to ${esc(m.name)} →</button>`); }).join("")}`;
  }
  function renderModern(id) {
    const m = MODERN[id], bl = backlinks[id] || [];
    return `
      <div class="kind k-modern">${KIND.modern} · ${esc(m.region)}</div>
      <h2 id="mTitle">${esc(m.name)}</h2>
      <div class="meta">${esc(m.who)} · ${esc(m.era)}</div>
      <div class="bhead"><h3>Linked Indian ideas (${bl.length})</h3><button class="link expand">Expand all</button></div>
      ${bl.map((b, i) => bridgeBlock(b.idea.name, `${KIND[b.idea.kind]} · ${b.idea.src}`, b.link, i === 0, `<button class="link go" data-open="i-${b.idea.id}">Open ${esc(b.idea.name)} →</button>`)).join("")}`;
  }
  function renderReligion(r) {
    return `
      <div class="kind k-religion">${KIND.religion}</div>
      <h2 id="mTitle">${esc(r.name)}</h2>
      <div class="meta">${esc(r.origin)}</div>
      <div class="shared"><b>Common ground with Indian philosophy:</b> ${esc(r.shared)}</div>
      <h3>Where it takes a different road</h3>
      <dl class="diverge">${r.diverge.map(d => `<dt>${esc(d[0])}</dt><dd>${esc(d[1])}</dd>`).join("")}</dl>
      <p class="meta">${esc(r.note)}</p>`;
  }
  const laneSpan = L => `${fmtYear(L.from)} – ${L.ongoing ? "today" : "faded by " + fmtYear(L.to)}`;
  function renderLane(L) {
    return `
      <div class="kind" style="color:${L.color}">${KIND.lane} · ${esc(laneSpan(L))}</div>
      <h2 id="mTitle" style="color:${L.color}">${esc(L.name)}</h2>
      <h3>In simple words</h3><p class="big">${esc(L.simple)}</p>
      <div class="analogy"><b>Everyday insight:</b> ${esc(L.everyday)}</div>
      <details class="sec" open><summary>Why it arose</summary><p>${esc(L.rise)}</p></details>
      <details class="sec" open><summary>A story from its history</summary><p class="story-p">${esc(L.story)}</p></details>
      <details class="sec" open><summary>Who follows it today</summary><p>${esc(L.today)}</p></details>
      <details class="sec" open><summary>Key figures and moments</summary>
        <ul class="who">${L.people.map(p => `<li><div><span class="yr">${esc(fmtYear(p.y))}</span> <b>${esc(p.n)}</b></div><p>${esc(p.t)} ${esc(p.m || "")}</p></li>`).join("")}</ul></details>`;
  }
  function renderPerson(p) {
    const L = p.lane;
    return `
      <div class="kind" style="color:${L.color}">${esc(L.name)} · ${esc(fmtYear(p.y))}</div>
      <h2 id="mTitle">${esc(p.n)}</h2>
      <p class="big">${esc(p.t)}</p>
      ${p.m ? `<p>${esc(p.m)}</p>` : ""}
      <details class="sec"><summary>About ${esc(L.name)}, in simple words</summary>
        <p>${esc(L.simple)}</p>
        <h4>Why it arose</h4><p>${esc(L.rise)}</p>
        <h4>A story from its history</h4><p class="story-p">${esc(L.story)}</p>
        <div class="analogy"><b>Everyday insight:</b> ${esc(L.everyday)}</div>
        <div class="shared"><b>Who follows it today:</b> ${esc(L.today)}</div>
      </details>`;
  }
  function render(e) {
    if (e.kind === "modern") return renderModern(e.item.id);
    if (e.kind === "religion") return renderReligion(e.item);
    if (e.kind === "lane") return renderLane(e.item);
    if (e.kind === "person") return renderPerson(e.item);
    return renderIdea(e.item);
  }

  // Plain text for Copy and Share
  const linkFor = hid => location.href.split("#")[0] + "#" + hid;
  function plain(e) {
    const x = e.item, out = [];
    if (["veda", "gita", "school"].includes(e.kind)) {
      out.push(`${x.name} (${x.sk}), ${x.src}`, "");
      if (mode !== "kid") out.push(x.adult);
      if (mode !== "adult") out.push("For kids: " + x.kid);
      out.push("Analogy: " + x.analogy, "", ...x.deep, "", "Then: " + x.then, "Now: " + x.now, "");
      x.links.forEach(l => { const m = MODERN[l.to]; out.push(`↔ ${m.name} (${m.region}; ${m.who})`, "  Alike: " + l.same, "  Differ: " + l.differ, ""); });
    } else if (e.kind === "modern") {
      const m = MODERN[x.id]; out.push(`${m.name}: ${m.who}, ${m.era} (${m.region})`, "");
      (backlinks[x.id] || []).forEach(b => out.push(`↔ ${b.idea.name} (${b.idea.src})`, "  Alike: " + b.link.same, "  Differ: " + b.link.differ, ""));
    } else if (e.kind === "religion") {
      out.push(`${x.name} (${x.origin})`, "", "Common ground: " + x.shared, "", ...x.diverge.map(d => `${d[0]}: ${d[1]}`), "", x.note, "");
    } else {
      const L = e.kind === "person" ? x.lane : x;
      if (e.kind === "person") out.push(`${x.n} (${fmtYear(x.y)})`, x.t, x.m || "", "");
      out.push(`${L.name} (${laneSpan(L)})`, "In simple words: " + L.simple, "Why it arose: " + L.rise, "A story: " + L.story, "Everyday insight: " + L.everyday, "Who follows it today: " + L.today, "");
      if (e.kind === "lane") L.people.forEach(p => out.push(`• ${p.n} (${fmtYear(p.y)}): ${p.t} ${p.m || ""}`));
      if (e.kind === "lane") out.push("");
    }
    out.push("From Bridges of Thought: " + linkFor(e.hid));
    return out.join("\n");
  }

  // ---------- Pop-up behaviour ----------
  const modal = $("#modal"), body = $("#mBody"), sheet = $(".sheet", modal);
  let cur = null, lastFocus = null;
  function open(hid, push = true) {
    const e = REG[hid]; if (!e) return;
    if (modal.hidden) lastFocus = document.activeElement;
    cur = e;
    body.innerHTML = render(e);
    if (modal.hidden) { modal.hidden = false; document.documentElement.classList.add("noscroll"); }
    body.scrollTop = 0;
    sheet.focus();
    if (push) try { history.replaceState(null, "", "#" + hid); } catch (err) {}
    highlight(e);
  }
  function close() {
    modal.hidden = true; cur = null; document.documentElement.classList.remove("noscroll");
    try { history.replaceState(null, "", location.pathname + location.search); } catch (err) {}
    highlight(null);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$("[data-close]", modal).forEach(b => b.addEventListener("click", close));
  document.addEventListener("keydown", ev => {
    if (modal.hidden) return;
    if (ev.key === "Escape") close();
  });
  body.addEventListener("click", ev => {
    const ex = ev.target.closest(".expand");
    if (ex) { const all = $$(".bridge", body), openAll = all.some(d => !d.open); all.forEach(d => d.open = openAll); ex.textContent = openAll ? "Collapse all" : "Expand all"; }
  });
  document.addEventListener("click", ev => {
    const t = ev.target.closest("[data-open]");
    if (t) { ev.preventDefault(); open(t.dataset.open); }
  });

  // Copy & share
  const toast = msg => { const t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.h); toast.h = setTimeout(() => t.hidden = true, 2000); };
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      sheet.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (e2) {} ta.remove(); return ok;
    }
  }
  $("#mCopy").onclick = async () => { if (cur) toast(await copy(plain(cur)) ? "Copied. Paste it anywhere." : "Couldn't copy here. Select the text instead."); };
  $("#mShare").onclick = async () => {
    if (!cur) return;
    const title = ($("#mTitle", body) || {}).textContent || "Bridges of Thought";
    if (navigator.share) { try { await navigator.share({ title, text: plain(cur), url: linkFor(cur.hid) }); return; } catch (e) { if (e.name === "AbortError") return; } }
    toast(await copy(linkFor(cur.hid)) ? "Link copied. Send it to anyone." : "Couldn't copy the link here.");
  };

  // ---------- Bridge map ----------
  const map = $("#bridgeMap");
  const edges = [];
  IDEAS.forEach((n, i) => n.links.forEach(l => edges.push({ from: n.id, to: l.to, li: i })));
  const used = [...new Set(edges.map(e => e.to))];
  const bary = id => { const xs = edges.filter(e => e.to === id).map(e => e.li); return xs.reduce((a, b) => a + b, 0) / xs.length; };
  const right = used.sort((a, b) => bary(a) - bary(b));
  const modIds = right.map(id => "m-" + id);
  right.forEach(id => reg("m-" + id, "modern", { id }, modIds));

  const W = 860, boxW = 300, boxH = 26, top = 40, rowH = 32;
  const rows = Math.max(IDEAS.length + 2, right.length);
  const H = top + rows * rowH + 10;
  map.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const pos = {};
  const leftStep = (rows * rowH) / (IDEAS.length + 2);
  let slot = 0, prevKind = IDEAS[0].kind;
  IDEAS.forEach(n => { if (n.kind !== prevKind) { slot++; prevKind = n.kind; } pos["i-" + n.id] = { x: 8, y: top + slot * leftStep + (leftStep - boxH) / 2 }; slot++; });
  const rStep = (rows * rowH) / right.length;
  right.forEach((id, i) => pos["m-" + id] = { x: W - boxW - 8, y: top + i * rStep + (rStep - boxH) / 2 });
  svgEl("text", { x: 8, y: 22, class: "col-title" }, map, "From India");
  svgEl("text", { x: W - boxW - 8, y: 22, class: "col-title" }, map, "Echoes around the world");
  const gLinks = svgEl("g", {}, map);
  edges.forEach(e => {
    const a = pos["i-" + e.from], b = pos["m-" + e.to];
    const x1 = a.x + boxW, y1 = a.y + boxH / 2, x2 = b.x, y2 = b.y + boxH / 2, mx = (x1 + x2) / 2;
    e.path = svgEl("path", { d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, class: "link" }, gLinks);
  });
  const cssv = k => getComputedStyle(document.documentElement).getPropertyValue("--" + k).trim();
  const nodeEls = {};
  const addNode = (hid, label, sub, kind) => {
    const p = pos[hid];
    const g = svgEl("g", { class: "node", transform: `translate(${p.x},${p.y})`, tabindex: 0, role: "button", "aria-label": label }, map);
    const c = cssv(kind);
    svgEl("rect", { width: boxW, height: boxH, rx: 13, fill: c + "22", stroke: c }, g);
    const t = svgEl("text", { x: 12, y: 17 }, g, label);
    if (sub) svgEl("tspan", { class: "sub", dx: 6 }, t, sub);
    // keep the label inside its bubble: drop the region first, then shrink the text
    const room = boxW - 22;
    try {
      if (sub && t.getComputedTextLength() > room) t.lastChild.remove();
      let fs = 13;
      while (t.getComputedTextLength() > room && fs > 9) { fs -= 0.5; t.style.fontSize = fs + "px"; }
    } catch (err) {}
    g.addEventListener("click", () => open(hid));
    g.addEventListener("mouseenter", () => hover(hid)); g.addEventListener("mouseleave", () => hover(null));
    g.addEventListener("keydown", ev => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); open(hid); } });
    nodeEls[hid] = g;
  };
  IDEAS.forEach(n => addNode("i-" + n.id, n.name, "", n.kind));
  right.forEach(id => addNode("m-" + id, MODERN[id].name, MODERN[id].region, "modern"));
  let pinned = null;
  function lightUp(hid) {
    if (!hid || !nodeEls[hid]) { map.classList.remove("active"); Object.values(nodeEls).forEach(g => g.classList.remove("hi")); edges.forEach(e => e.path.classList.remove("hi")); return; }
    const mine = edges.filter(e => "i-" + e.from === hid || "m-" + e.to === hid);
    const on = new Set([hid, ...mine.flatMap(e => ["i-" + e.from, "m-" + e.to])]);
    map.classList.add("active");
    Object.entries(nodeEls).forEach(([k, g]) => g.classList.toggle("hi", on.has(k)));
    edges.forEach(e => e.path.classList.toggle("hi", mine.includes(e)));
  }
  const hover = hid => lightUp(hid || pinned);
  function highlight(e) { pinned = e && nodeEls[e.hid] ? e.hid : null; lightUp(pinned); }

  // ---------- Idea cards with tabs ----------
  let tab = "veda";
  function renderCards() {
    const list = IDEAS.filter(x => x.kind === tab);
    $("#ideaCards").innerHTML = list.map(x => `
      <article class="card c-${x.kind}" data-open="i-${x.id}" tabindex="0">
        <h3>${esc(x.name)}</h3>
        <div class="meta"><span class="sk">${esc(x.sk)}</span> · ${esc(x.src)}</div>
        ${both(x.kid, x.adult)}
        <div class="analogy">${esc(x.analogy)}</div>
        <div class="more">Open the full explanation and ${x.links.length} bridges →</div>
      </article>`).join("");
    $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
    $$(".tabnote").forEach(p => p.hidden = p.dataset.for !== tab);
  }
  $$(".tabs button").forEach(b => b.onclick = () => { tab = b.dataset.tab; renderCards(); });
  renderCards();
  document.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.matches && ev.target.matches(".card[data-open]")) open(ev.target.dataset.open); });

  // ---------- Comparison table ----------
  $("#compareTable").innerHTML =
    `<thead><tr><th></th>${COMPARE.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>` +
    `<tbody>${COMPARE.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;

  // ---------- Religion cards ----------
  $("#relCards").innerHTML = RELIGIONS.map(r => `
    <article class="card c-rel" data-open="r-${r.id}" tabindex="0">
      <h3>${esc(r.name)}</h3><div class="meta">${esc(r.origin)}</div>
      <div class="shared"><b>Common ground:</b> ${esc(r.shared)}</div>
      <div class="more">See where it differs →</div>
    </article>`).join("");

  // ---------- Timeline (date row pinned at the top, like a frozen row) ----------
  (function () {
    const svg = $("#tlSvg"), head = $("#tlHead");
    const MIN = -1600, MAX = 2200, laneH = 68, top = 12, pad = 20, headH = 44;
    const zoomSteps = [0.3, 0.42, 0.55, 0.75, 1, 1.4, 2];
    let scale = 0.42;
    function draw() {
      const x = y => pad + (y - MIN) * scale;
      const W = x(MAX) + pad, H = top + TIMELINE.length * laneH + 10;
      for (const [s, h] of [[svg, H], [head, headH]]) { s.setAttribute("width", W); s.setAttribute("height", h); s.setAttribute("viewBox", `0 0 ${W} ${h}`); s.innerHTML = ""; }
      TIMELINE_ERAS.forEach((e, i) => {
        const fill = i % 2 ? "rgba(127,127,127,.07)" : "transparent";
        svgEl("rect", { x: x(e.from), y: 0, width: x(e.to) - x(e.from), height: H, fill }, svg);
        svgEl("rect", { x: x(e.from), y: 0, width: x(e.to) - x(e.from), height: headH, fill }, head);
        svgEl("text", { x: x(e.from) + 6, y: 16, class: "era-label" }, head, e.name);
      });
      const stepY = scale < 0.5 ? 500 : scale < 1 ? 250 : 100;
      for (let y = Math.ceil(MIN / stepY) * stepY; y <= 2000; y += stepY) {
        svgEl("line", { x1: x(y), x2: x(y), y1: 0, y2: H, class: "grid" }, svg);
        svgEl("line", { x1: x(y), x2: x(y), y1: 24, y2: headH, class: "grid" }, head);
        svgEl("text", { x: x(y) + 4, y: 38, class: "axis" }, head, y === 0 ? "1 CE" : y < 0 ? `${-y} BCE` : `${y}`);
      }
      TIMELINE.forEach((L, i) => {
        const y0 = top + i * laneH, cy = y0 + 36;
        const g = svgEl("g", { class: "lane", tabindex: 0, role: "button", "aria-label": L.name }, svg);
        const end = L.ongoing ? 2026 : L.to;
        svgEl("rect", { x: x(L.from), y: cy - 9, width: x(end) - x(L.from), height: 18, fill: "transparent" }, g);
        svgEl("rect", { x: x(L.from), y: cy - 4, width: x(end) - x(L.from), height: 8, rx: 4, fill: L.color, opacity: L.ongoing ? 0.9 : 0.5 }, g);
        if (!L.ongoing) svgEl("text", { x: x(end) + 6, y: cy + 4, class: "plabel" }, g, "faded");
        svgEl("text", { x: x(L.from), y: y0 + 12, class: "lane-name", fill: L.color }, g, L.name);
        g.addEventListener("click", () => open("t-" + L.id));
        g.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target === g) open("t-" + L.id); });
        let lastEnd = -1e9, flip = false;
        L.people.map((p, idx) => ({ p, idx })).sort((a, b) => a.p.y - b.p.y).forEach(({ p, idx }) => {
          const px = x(p.y);
          const below = px < lastEnd + 4 ? (flip = !flip) : (flip = false);
          const hid = `p-${L.id}-${idx}`;
          const c = svgEl("circle", { cx: px, cy, r: 7, fill: L.color, class: "dot", tabindex: 0, role: "button", "aria-label": p.n }, g);
          c.addEventListener("click", ev => { ev.stopPropagation(); open(hid); });
          c.addEventListener("keydown", ev => { if (ev.key === "Enter") { ev.stopPropagation(); open(hid); } });
          svgEl("text", { x: px + 8, y: below ? cy + 20 : cy - 9, class: "plabel" }, g, p.n);
          if (!below) lastEnd = px + 8 + p.n.length * 5.6;
        });
      });
    }
    $("#tlIn").onclick = () => { const i = zoomSteps.indexOf(scale); if (i < zoomSteps.length - 1) { scale = zoomSteps[i + 1]; draw(); } };
    $("#tlOut").onclick = () => { const i = zoomSteps.indexOf(scale); if (i > 0) { scale = zoomSteps[i - 1]; draw(); } };
    draw();
  })();

  // ---------- The story of the schools, and the comparison ----------
  $("#storyBox").innerHTML = STORY.map(c => `<h4>${esc(c.h)}</h4><p>${esc(c.p)}</p>`).join("");
  $("#glance").innerHTML =
    `<thead><tr>${GLANCE.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>` +
    `<tbody>${GLANCE.rows.map(r => `<tr><th>${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>`;

  // ---------- Search ----------
  const INDEX = Object.values(REG).map(e => {
    const x = e.item;
    let title, sub, text;
    if (e.kind === "modern") { const m = MODERN[x.id]; title = m.name; sub = `${m.region} · ${m.who}`; text = [m.name, m.who, m.region].join(" "); }
    else if (e.kind === "religion") { title = x.name; sub = "World religion"; text = [x.name, x.shared, x.note].join(" "); }
    else if (e.kind === "lane") { title = x.name; sub = "Timeline tradition"; text = [x.name, x.simple, x.rise, x.story, x.everyday, x.today].join(" "); }
    else if (e.kind === "person") { title = x.n; sub = `${x.lane.name} · ${fmtYear(x.y)}`; text = [x.n, x.t, x.m || ""].join(" "); }
    else { title = x.name; sub = `${KIND[e.kind]} · ${x.sk}`; text = [x.name, x.sk, x.src, x.adult, x.kid, ...x.deep].join(" "); }
    return { hid: e.hid, title, sub, t: title.toLowerCase(), text: text.toLowerCase() };
  });
  const q = $("#q"), res = $("#results");
  q.addEventListener("input", () => {
    const s = q.value.trim().toLowerCase();
    if (s.length < 2) { res.hidden = true; return; }
    const hits = INDEX.map(r => ({ r, score: r.t.includes(s) ? 2 : r.text.includes(s) ? 1 : 0 })).filter(h => h.score).sort((a, b) => b.score - a.score).slice(0, 10);
    res.innerHTML = hits.length ? hits.map(h => `<button data-open="${h.r.hid}"><b>${esc(h.r.title)}</b><span>${esc(h.r.sub)}</span></button>`).join("") : `<div class="none">No matches. Try "karma", "Stoic" or "Buddha".</div>`;
    res.hidden = false;
  });
  q.addEventListener("keydown", ev => { if (ev.key === "Enter") { const b = $("button", res); if (b) b.click(); } if (ev.key === "Escape") { res.hidden = true; q.blur(); } });
  document.addEventListener("click", ev => { if (!ev.target.closest(".search") || ev.target.closest("[data-open]")) res.hidden = true; });

  // ---------- Navigation helpers ----------
  const links = $$(".navlinks a");
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  $$("main section[id]").forEach(s => io.observe(s));
  const toTop = $("#toTop");
  window.addEventListener("scroll", () => { toTop.hidden = window.scrollY < 900; }, { passive: true });
  toTop.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Open a pop-up straight from a shared link
  const fromHash = () => { const h = decodeURIComponent(location.hash.slice(1)); if (REG[h]) open(h, false); };
  window.addEventListener("hashchange", fromHash);
  fromHash();

  // ---------- Quiz ----------
  const box = $("#quizBox");
  let qi = 0, score = 0, done = false;
  function renderQ() {
    if (qi >= QUIZ.length) {
      box.innerHTML = `<p class="q">You got ${score} out of ${QUIZ.length}! ${score >= 6 ? "Wonderful!" : "Every try teaches something."}</p><button class="next">Play again</button>`;
      $(".next", box).onclick = () => { qi = 0; score = 0; renderQ(); };
      return;
    }
    const item = QUIZ[qi]; done = false;
    box.innerHTML = `<p class="q">${esc(item.q)}</p><div class="opts">${item.a.map((a, i) => `<button data-i="${i}">${esc(a)}</button>`).join("")}</div>
      <div class="bar"><span>Question ${qi + 1} of ${QUIZ.length} · Score ${score}</span><button class="next" hidden>Next →</button></div>`;
    $$(".opts button", box).forEach(btn => btn.onclick = () => {
      if (done) return; done = true;
      const i = +btn.dataset.i; if (i === item.c) score++;
      $$(".opts button", box).forEach((b, j) => { if (j === item.c) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
      const n = $(".next", box); n.hidden = false; n.onclick = () => { qi++; renderQ(); };
    });
  }
  renderQ();
})();
