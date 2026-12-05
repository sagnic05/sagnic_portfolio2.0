(function () {
  const C = window.CONFIG, $ = id => document.getElementById(id), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt) e.textContent = txt; return e; };

  // Original assets: local copy first, then the live copy of the existing portfolio. Never altered.
  function withFallback(img, file) { img.src = "assets/images/" + file; img.onerror = () => { img.onerror = null; img.src = REMOTE + file; }; }
  $("profile").src = "assets/images/profile.jpg";
  $("gh-link").href = $("gh2").href = C.github; $("li").href = C.linkedin;
  $("mail").href = "mailto:" + C.email; $("mail").textContent = C.email;
  ["resume-hero", "resume-dl2", "resume-view"].forEach(i => $(i).href = C.resume);
  $("graph").src = "https://ghchart.rshah.org/8b5cf6/" + C.user; $("graph").onerror = e => e.target.remove(); $("graph-link").href = C.github;
  if (location.protocol.startsWith("http")) fetch(C.resume, { method: "HEAD" }).then(r => { if (!r.ok) throw 0; }).then(() => { $("resume-view").onclick = e => { e.preventDefault(); openPv({ title: "Resume", live: C.resume }); }; $("resume-prev").onclick = () => openPv({ title: "Resume", live: C.resume }); }).catch(() => { $("resume-prev").hidden = true;
    ["resume-hero", "resume-dl2", "resume-view"].forEach(i => { const a = $(i); a.removeAttribute("download"); a.target = ""; a.href = "mailto:" + C.email + "?subject=Resume request"; a.textContent = "Request resume by email"; });
  });

  // Animated counters: start when visible, only ever fed real data
  window.countUp = (e, n, suf = "") => { if (reduce || !("IntersectionObserver" in window)) { e.textContent = n + suf; return; } e.textContent = "0" + suf;
    const o = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now(), D = 1100;
      (function f(t) { const p = Math.min(1, (t - t0) / D); e.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(f); })(t0); }); o.observe(e); };

  // At-a-glance counters (genuine counts from config; repositories filled by github.js)
  [["st-projects", C.projects.length], ["st-xp", C.experience.length], ["st-cred", C.credentials.length]].forEach(([id, n]) => window.countUp($(id), n));
  const t2 = $("track2"); for (let k = 0; k < 4; k++) C.projects.forEach(p => t2.append(el("span", "", p.title)));
  // Spotlight that follows the pointer inside glass panels
  if (fine && !reduce) addEventListener("pointermove", e => { const p = e.target.closest && e.target.closest(".panel"); if (!p) return; const r = p.getBoundingClientRect(); p.style.setProperty("--mx", e.clientX - r.left + "px"); p.style.setProperty("--my", e.clientY - r.top + "px"); }, { passive: true });
  // Toast + copy
  function toast(m) { const t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); }
  $("copy").onclick = async () => { try { await navigator.clipboard.writeText(C.email); toast("Email copied to clipboard"); } catch (e) { toast("Copy failed. Select the address instead."); } };

  // Theme
  const tb = $("theme"), root = document.documentElement;
  function setTheme(t) { root.classList.add("theming"); setTimeout(() => root.classList.remove("theming"), 700); root.dataset.theme = t; tb.textContent = t === "light" ? "Dark" : "Light"; tb.setAttribute("aria-label", "Switch to " + (t === "light" ? "dark" : "light") + " mode"); try { localStorage.setItem("theme", t); } catch (e) {} }
  setTheme(root.dataset.theme === "light" ? "light" : "dark"); tb.onclick = () => setTheme(root.dataset.theme === "light" ? "dark" : "light");

  // Hero: split name into letters, rotate titles
  let n = 0; $$("#name>span").forEach(s => { const t = s.textContent; s.textContent = ""; [...t].forEach(ch => { const l = el("span", "l", ch); l.style.setProperty("--i", n++); l.setAttribute("aria-hidden", "true"); s.append(l); }); });
  const titles = ["Creative Developer", "Software Engineer", "B.Tech CSE Student"], ty = $("typed");
  if (!reduce) { let i = 0, k = 0, del = false; (function tick() { const w = titles[i]; k += del ? -1 : 1; ty.textContent = w.slice(0, k);
    let d = del ? 35 : 75; if (!del && k === w.length) { del = true; d = 1600; } else if (del && k === 0) { del = false; i = (i + 1) % titles.length; d = 300; } setTimeout(tick, d); })(); }
  const mq = $("track"); [...Object.values(C.skills).flat(), ...Object.values(C.skills).flat()].forEach(s => mq.append(el("span", "", s)));

  // Skill constellation
  const cats = Object.keys(C.skills), box = $("const"), svg = $("lines"), nodes = [], tabs = document.querySelector(".tabs"); let active = null;
  function layout() {
    const W = box.clientWidth, H = box.clientHeight; svg.textContent = "";
    nodes.forEach(o => {
      const ci = cats.indexOf(o.cat), a = ci / cats.length * 6.283 - 1.57, cx = W / 2 + Math.cos(a) * W * .3, cy = H / 2 + Math.sin(a) * H * .3;
      if (o.hub) { o.x = cx; o.y = cy; } else { const b = a + (o.i + 1) / (C.skills[o.cat].length + 1) * 3.4 - 1.7 + 0.0, r = Math.min(W, H) * (.16 + (o.i % 2) * .08); o.x = cx + Math.cos(b) * r * 1.5; o.y = cy + Math.sin(b) * r; }
      o.x = Math.max(60, Math.min(W - 60, o.x)); o.y = Math.max(24, Math.min(H - 24, o.y)); o.e.style.left = o.x + "px"; o.e.style.top = o.y + "px";
    });
    nodes.filter(o => !o.hub).forEach(o => { const h = nodes.find(m => m.hub && m.cat === o.cat); const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
      l.setAttribute("x1", h.x); l.setAttribute("y1", h.y); l.setAttribute("x2", o.x); l.setAttribute("y2", o.y); l.dataset.cat = o.cat; svg.append(l); });
    focus(active);
  }
  function focus(cat) { active = cat; $$(".tabs button").forEach(b => b.classList.toggle("on", b.textContent === cat));
    nodes.forEach(o => o.e.classList.toggle("dim", !!cat && o.cat !== cat)); $$("#lines line").forEach(l => l.classList.toggle("dim", !!cat && l.dataset.cat !== cat)); }
  cats.forEach((cat, ci) => {
    const b = el("button", "", cat); b.onclick = () => focus(active === cat ? null : cat); tabs.append(b);
    [cat, ...C.skills[cat]].forEach((s, i) => { const e = el("span", "node" + (i ? "" : " hub")); e.style.setProperty("--n", ci * 3 + i); if (i) e.append(el("i", "mono", ({HTML:"‹›",CSS:"{}",JavaScript:"JS",TypeScript:"TS",React:"⚛","Next.js":"N",Java:"J",Kotlin:"K",C:"C","C++":"C+",Python:"Py","Node.js":"No","Spring Boot":"Sp","REST APIs":"↔",SQL:"DB",Firebase:"Fb",Supabase:"Sb",Git:"⑂",GitHub:"Gh","VS Code":"VS"})[s] || s.slice(0, 2))); e.append(document.createTextNode(s)); e.style.animationDelay = -(ci * 1.3 + i * .7) + "s";
      e.onmouseenter = () => focus(cat); e.onmouseleave = () => focus(null); box.append(e); nodes.push({ e, cat, hub: !i, i: i - 1 }); });
  });
  layout(); addEventListener("resize", layout);

  // Projects
  C.projects.forEach((p, idx) => {
    const art = el("article", "proj reveal"), pad = String(idx + 1).padStart(2, "0");
    art.innerHTML = '<span class="pnum" aria-hidden="true">' + pad + '</span><div class="frame"></div><div class="info panel"><h3></h3><p></p><ul class="tags"></ul><div class="cta"></div></div>';
    art.id = "p" + (idx + 1); art.classList.add("l-" + (p.layout || "split")); art.style.setProperty("--acc", ["#8b5cf6", "#3b82f6", "#a855f7", "#60a5fa", "#7c3aed", "#6366f1"][idx % 6]);
    const a = el("a", "shot"); a.href = p.live || p.repo; a.setAttribute("aria-label", "Preview " + p.title);
    if (p.img) { const img = el("img"); img.loading = "lazy"; img.alt = p.title + " project screenshot"; withFallback(img, p.img); a.append(img); } else { a.classList.add("none"); a.textContent = p.title; }
    a.onclick = e => { if (!p.live) return; e.preventDefault(); openPv(p); };
    if (p.layout === "browser") { const bw = el("div", "bw"); bw.innerHTML = "<div class='bar'><i></i><i></i><i></i><em></em></div>"; bw.querySelector("em").textContent = p.live; bw.append(a); art.querySelector(".frame").append(bw); } else art.querySelector(".frame").append(a);
    if (p.feats) { const f = el("ul", "feats"); p.feats.forEach(x => f.append(el("li", "", x))); art.querySelector("p").after(f); } art.querySelector("h3").textContent = p.title; art.querySelector("p").textContent = p.text;
    p.tech.forEach((t, k) => { const li = el("li", "", t); li.style.setProperty("--t", k); art.querySelector(".tags").append(li); });
    const cta = art.querySelector(".cta");
    if (p.live) { const b = el("button", "btn primary", "Preview live"); b.onclick = () => openPv(p); cta.append(b); }
    [["Source", p.repo]].forEach(([t, h]) => { const l = el("a", "btn", t); l.href = h; l.target = "_blank"; l.rel = "noopener"; cta.append(l); });
    $("projects").append(art);
    if (!reduce && fine) a.addEventListener("pointermove", e => { const r = a.getBoundingClientRect(); a.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 8 + "deg"); a.style.setProperty("--rx", ((e.clientY - r.top) / r.height - .5) * -8 + "deg"); });
    a.addEventListener("pointerleave", () => { a.style.setProperty("--rx", "0deg"); a.style.setProperty("--ry", "0deg"); });
  });
  function openPv(p) { $("pv-title").textContent = p.title; $("pv-open").href = p.live; $("pv-frame").src = p.live; $("pv").showModal(); }
  $("pv-close").onclick = () => $("pv").close(); $("pv").addEventListener("close", () => $("pv-frame").src = "about:blank");
  $("pv").addEventListener("click", e => { if (e.target === $("pv")) $("pv").close(); });

  // Experience timeline, credentials, SIH photo (no certificate files, viewers or downloads)
  C.experience.forEach(x => {
    const li = el("li", "panel reveal"); li.append(el("small", "", x.period), el("h3", "", x.org), el("b", "role", x.role));
    if (x.meta) { const d = el("dl", "meta"); x.meta.forEach(([k, v]) => d.append(el("dt", "", k), el("dd", "", v))); li.append(d); }
    if (x.text) li.append(el("p", "muted", x.text));
    if (x.doc) { const dm = el("button", "docprev"); dm.type = "button"; dm.tabIndex = -1; dm.setAttribute("aria-hidden", "true"); const im = el("img"); im.src = x.doc; im.alt = ""; im.loading = "lazy"; im.decoding = "async"; dm.append(im); dm.onclick = () => openDoc(x);
      const vb = el("button", "btn primary", "View Certificate"); vb.type = "button"; vb.setAttribute("aria-label", "View certificate: " + x.org); vb.onclick = () => openDoc(x); li.append(el("small", "kind", x.kind), dm, vb); }
    if (x.chips) { const u = el("ul", "tags"); x.chips.forEach(t => u.append(el("li", "", t))); li.append(u); }
    $("timeline").append(li);
  });
  // Certificate viewer (view only: image preview, no download actions)
  const dv = $("docv"), dimg = dv.querySelector("img");
  function openDoc(x) { dimg.src = x.doc; dimg.alt = x.docAlt; $("docv-cap").textContent = x.org + " · " + x.kind; dv.showModal(); dv.querySelector(".docv-body").scrollTop = 0; }
  $("docv-close").onclick = () => dv.close(); dv.addEventListener("click", e => { if (e.target === dv) dv.close(); });
  C.credentials.forEach(x => { const d = el("div", "cred panel reveal"); d.append(el("i", "", "◈")); const t = el("div"); t.append(el("b", "", x.name), el("span", "", x.org + " · " + x.date)); d.append(t); $("creds").append(d); });
  const sp = new Image(); sp.alt = "Poster of the SIH 2025 institute-level hackathon at Hooghly Engineering & Technology College"; sp.decoding = "async";
  sp.onload = () => { $("sih-ph").remove(); $("sih-img").append(sp); }; sp.src = C.sihPhoto;
  // Project navigation (sticky numbered index)
  const pn = el("nav", "pnav"); pn.setAttribute("aria-label", "Project navigation");
  C.projects.forEach((p, i) => { const a = el("a"); a.href = "#p" + (i + 1); a.append(el("b", "", String(i + 1).padStart(2, "0")), el("span", "", p.title)); pn.append(a); }); $("projects").before(pn);
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) [...pn.children].forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-40% 0px -40% 0px" }).observe && $$("#projects .proj").forEach(x => { if (!pn.io) pn.io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) [...pn.children].forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-40% 0px -40% 0px" }); pn.io.observe(x); });
  // Project filter
  const pf = $("pf"), cats2 = ["All", ...new Set(C.projects.map(p => p.cat))];
  cats2.forEach((c, i) => { const b = el("button", i ? "" : "on", c); b.type = "button"; b.onclick = () => { $$("#pf button").forEach(x => x.classList.toggle("on", x === b)); $$("#projects .proj").forEach((a, k) => a.classList.toggle("gone", c !== "All" && C.projects[k].cat !== c)); [...pn.children].forEach((a, k) => a.classList.toggle("gone", c !== "All" && C.projects[k].cat !== c)); onScroll(); }; pf.append(b); });
  // Back to top + pause offscreen animations
  const tt = $("to-top"); tt.onclick = () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  const po = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("paused", !e.isIntersecting)), { rootMargin: "100px" });
  $$(".hero,.const,.marquee,#contact").forEach(x => po.observe(x));
  // About: words light up with scroll
  const big = $("big"), words = big.textContent.split(" "); big.textContent = ""; const ws = words.map(w => { const s = el("span", "w", w + " "); big.append(s); return s; });

  $$(".reveal").forEach(n => { if (n.classList.contains("proj")) return; const k = [...n.parentElement.children].filter(c => c.classList.contains("reveal")).indexOf(n); n.style.setProperty("--k", Math.min(k, 3)); });
  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .2 });
  $$(".reveal,.sh,.const,.lc,.ccards,.pnav").forEach(x => io.observe(x));

  // Scroll: progress, word scrub, timeline fill, parallax
  const bar = document.querySelector(".progress"), tl = $("timeline"); let ticking = false;
  const word = document.querySelector(".hero-word"), ht = document.querySelector(".hero-text"), vis = new Set(); let lastN = -1;
  const sio = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? vis.add(e.target) : vis.delete(e.target)), { rootMargin: "100px" });
  sio.observe(big); sio.observe(tl); $$(".shot").forEach(x => sio.observe(x));
  let sT = 0;
  function onScroll() { // all layout reads first, then all writes; only visible elements are touched
    ticking = false; if (!root.classList.contains("scrolling")) root.classList.add("scrolling"); clearTimeout(sT); sT = setTimeout(() => { root.classList.remove("scrolling"); if (window.wakeStars) window.wakeStars(); }, 160);
    const y = scrollY, H = innerHeight, max = document.documentElement.scrollHeight - H;
    const bR = vis.has(big) ? big.getBoundingClientRect() : null, tR = vis.has(tl) ? tl.getBoundingClientRect() : null;
    const shots = reduce ? [] : [...vis].filter(n => n.classList.contains("shot")).map(n => [n.querySelector("img"), n.getBoundingClientRect()]);
    bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")"; tt.hidden = y < 900;
    if (!reduce && y < H * 1.2) { const hp = Math.min(1, y / H); ht.style.opacity = hp < 1 ? 1 - hp * 1.1 : 0; ht.style.transform = "translateY(" + hp * 60 + "px)"; word.style.transform = "translateY(" + y * .12 + "px)"; }
    if (bR) { const p = Math.min(1, Math.max(0, (H * .85 - bR.top) / (H * .55 + bR.height))), n = Math.min(ws.length, Math.ceil(p * 1.1 * ws.length)); if (n !== lastN) { lastN = n; ws.forEach((w, i) => w.classList.toggle("on", i < n)); } }
    if (tR) tl.style.setProperty("--fill", Math.min(1, Math.max(0, (H * .6 - tR.top) / tR.height)));
    shots.forEach(([i, q]) => { if (i) i.style.setProperty("--py", (q.top + q.height / 2 - H / 2) * -.05 + "px"); });
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();

  // Section progress rail
  const rail = el("nav", "rail"); rail.setAttribute("aria-label", "Section progress"); const rl = {};
  [["top", "Home"], ["about", "About"], ["skills", "Skills"], ["work", "Projects"], ["coding", "Coding"], ["archive", "Archive"], ["journey", "Experience"], ["resume", "Resume"], ["contact", "Contact"]].forEach(([id, t]) => { const a = el("a", "", ""); a.href = "#" + id; a.setAttribute("aria-label", t); a.dataset.t = t; rail.append(a); rl[id] = a; });
  document.body.append(rail); const railMark = id => Object.keys(rl).forEach(k => rl[k].classList.toggle("on", k === id));
  // Nav: active section + sliding indicator, mobile menu
  const links = $$("#links a"), ind = document.querySelector(".ind"), ul = $("links"), mb = document.querySelector(".menu-btn");
  function mark(a) { links.forEach(l => l.classList.toggle("active", l === a)); if (a) { ind.style.left = a.offsetLeft + "px"; ind.style.width = a.offsetWidth + "px"; } else ind.style.width = 0; }
  $$("main section[id]").forEach(s => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) mark(links.find(a => a.hash === "#" + e.target.id)); railMark(e.target.id); }), { rootMargin: "-45% 0px -50% 0px" }).observe(s));
  mb.onclick = () => mb.setAttribute("aria-expanded", ul.classList.toggle("open"));
  links.forEach(a => a.addEventListener("click", () => { ul.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); }));

  // Magnetic buttons, portrait parallax, custom cursor (desktop only)
  if (!reduce && fine) {
    $$(".magnetic").forEach(b => { b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; }); b.addEventListener("pointerleave", () => b.style.transform = ""); });
    const st = $("stage"); addEventListener("pointermove", e => { if (scrollY < innerHeight) st.style.transform = `translate(${(e.clientX / innerWidth - .5) * -22}px,${(e.clientY / innerHeight - .5) * -16}px)`; });
  }
  // Cursor: your normal pointer stays; a short comet trail follows it and clicks send out a ripple + sparks
  if (fine && !reduce) {
    const NT = 9, dots = [], pos = []; for (let i = 0; i < NT; i++) { const d = el("i", "trail"); d.setAttribute("aria-hidden", "true"); d.style.background = i < 3 ? "radial-gradient(circle,#f8f7ff,#a855f7 55%,transparent)" : "radial-gradient(circle,#60a5fa,#8b5cf6 55%,transparent)"; d.style.opacity = .6 - i * .06; d.style.transform = "translate(-50px,-50px)"; document.body.append(d); dots.push(d); pos.push({ x: -50, y: -50 }); }
    let tx = -50, ty = -50, hot = false, going = false;
    const step = () => { let moving = false, px = tx, py = ty;
      pos.forEach((p, i) => { const k = i ? .42 : .55; p.x += (px - p.x) * k; p.y += (py - p.y) * k; if (Math.abs(px - p.x) + Math.abs(py - p.y) > .4) moving = true; px = p.x; py = p.y;
        dots[i].style.transform = "translate(" + p.x + "px," + p.y + "px) scale(" + (1 - i / NT) * (hot ? 1.35 : 1) + ")"; });
      if (moving) requestAnimationFrame(step); else going = false; };
    addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; tx = e.clientX; ty = e.clientY; if (!going) { going = true; requestAnimationFrame(step); } }, { passive: true });
    document.addEventListener("pointerover", e => { hot = !!(e.target.closest && e.target.closest("a,button,input,select,.node")); });
    document.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return;
      const r = el("i", "ripple"); r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px"; document.body.append(r); r.addEventListener("animationend", () => r.remove());
      for (let k = 0; k < 7; k++) { const sp = el("i", "spark"); sp.style.left = e.clientX + "px"; sp.style.top = e.clientY + "px"; document.body.append(sp);
        const a = Math.random() * 6.283, d = 28 + Math.random() * 34; sp.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(.2)`, opacity: 0 }], { duration: 520 + Math.random() * 200, easing: "cubic-bezier(.2,.8,.2,1)" }).onfinish = () => sp.remove(); } });
  }
  // Pointer-responsive light (one transform per frame)
  if (fine && !reduce) { const sp = document.querySelector(".spot"); let qx = 0, qy = 0, q = false; addEventListener("pointermove", e => { qx = e.clientX; qy = e.clientY; if (!q) { q = true; requestAnimationFrame(() => { sp.style.transform = "translate(" + qx + "px," + qy + "px)"; q = false; }); } }, { passive: true }); }
  // Starfield with mouse parallax and occasional shooting star
  const cv = $("stars"), cx = cv.getContext("2d"); let W, H, st = [], sh = null, px = 0, py = 0;
  function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; st = Array.from({ length: Math.min(60, W / 20) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .2, s: Math.random() * .2 + .03, z: Math.random() * .04 + .01, t: Math.random() * 6 })); }
  addEventListener("pointermove", e => { px = e.clientX / W - .5; py = e.clientY / H - .5; });
  let on = true, skipF = false; const blocked = () => root.classList.contains("intro-open") || root.classList.contains("intro-pending") || root.classList.contains("scrolling");
  window.wakeStars = () => { if (!on && !document.hidden && !blocked() && !reduce) { on = true; draw(); } };
  function draw() {
    if (!reduce && (skipF = !skipF)) { if (!document.hidden && !blocked()) requestAnimationFrame(draw); else on = false; return; }
    cx.clearRect(0, 0, W, H);
    st.forEach(s => { s.t += .02; cx.fillStyle = "rgba(196,181,253," + (.3 + .35 * Math.sin(s.t) * s.r / 1.6 + s.r / 4) + ")"; cx.beginPath(); cx.arc((s.x + px * s.r * -30 + W) % W, (s.y + py * s.r * -30 + H) % H, s.r, 0, 7); cx.fill(); s.y -= s.s; if (s.y < 0) s.y = H; });
    if (!sh && Math.random() < .004) sh = { x: Math.random() * W, y: Math.random() * H * .4, l: 0 };
    if (sh) { const g = cx.createLinearGradient(sh.x, sh.y, sh.x - 90, sh.y - 45); g.addColorStop(0, "rgba(248,247,255,.9)"); g.addColorStop(1, "transparent"); cx.strokeStyle = g; cx.beginPath(); cx.moveTo(sh.x, sh.y); cx.lineTo(sh.x - 90, sh.y - 45); cx.stroke(); sh.x += 14; sh.y += 7; if (++sh.l > 50) sh = null; }
    if (!document.hidden && !blocked()) requestAnimationFrame(draw); else on = false;
  }
  size(); addEventListener("resize", size);
  if (reduce) { px = py = 0; draw = (d => () => { d(); })(draw); cx.clearRect(0, 0, W, H); st.forEach(s => { cx.fillStyle = "rgba(196,181,253,.5)"; cx.fillRect(s.x, s.y, s.r, s.r); }); }
  else { draw(); document.addEventListener("visibilitychange", () => { if (!document.hidden) draw(); }); }
})();
