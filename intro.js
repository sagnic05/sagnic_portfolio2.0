// Cinematic opening v4: compositor-only CSS animation + one small half-resolution canvas.
// Page effects (starfield, nebula, hero loops) are paused while it plays; every loop stops when it ends.
(function () {
  const body = document.body, root = document.documentElement, $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = () => { try { return !!sessionStorage.getItem("introSeen"); } catch (e) { return false; } };
  const mark = () => { try { sessionStorage.setItem("introSeen", "1"); } catch (e) {} };
  const rb = document.getElementById("replay"); let busy = false;
  function restartHero() { const els = $$(".name .l,.hero-text>*,.stage"); els.forEach(e => e.style.animation = "none"); void body.offsetWidth; els.forEach(e => e.style.animation = ""); }
  function lock(on) { root.classList.toggle("intro-open", on); ["main", ".nav", ".foot"].forEach(s => { const e = document.querySelector(s); if (e) on ? e.setAttribute("inert", "") : e.removeAttribute("inert"); }); }

  function play(first) {
    if (busy) return; busy = true;
    if (!first) { scrollTo(0, 0); body.classList.remove("ready"); restartHero(); }
    const o = document.createElement("div"); o.id = "cine"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Portfolio introduction");
    const word = t => '<span class="w">' + [...t].map(ch => '<span class="c" aria-hidden="true">' + ch + "</span>").join("") + "</span>";
    o.innerHTML = '<canvas aria-hidden="true"></canvas><i class="lamp"></i><i class="cglow"></i><i class="edge e1"></i><i class="edge e2"></i><i class="edge e3"></i><i class="edge e4"></i>' +
      '<svg class="geo" viewBox="0 0 400 400" aria-hidden="true"><polygon pathLength="1" points="200,20 356,110 356,290 200,380 44,290 44,110"/><polygon pathLength="1" points="200,80 330,300 70,300"/><circle pathLength="1" cx="200" cy="200" r="150"/></svg><i class="beam"></i>' +
      '<div class="id"><div class="pwrap"><i class="pring"></i><div class="cport"><img src="assets/images/profile.jpg" alt="" decoding="async"><i class="curtain"></i></div></div>' +
      '<div class="nm"><h2 aria-label="Sagnic Bhattacharyya">' + "Sagnic Bhattacharyya".split(" ").map(word).join("") + '</h2><i class="nsweep"></i></div>' +
      '<p class="sub">Creative Developer<br>Building Digital Experiences.</p><p class="wel">Welcome to my digital world</p><button class="enter" type="button">ENTER EXPERIENCE →</button></div>' +
      '<i class="flash"></i><i class="ld" aria-hidden="true"></i><button class="skip" type="button">Skip intro</button>';
    let n = 0; o.querySelectorAll(".c").forEach(c => c.style.setProperty("--i", n++));
    body.append(o); lock(true); root.classList.remove("intro-pending");
    const enter = o.querySelector(".enter"), skip = o.querySelector(".skip"), pw = o.querySelector(".pwrap"), timers = []; let alive = true, mode = 0, raf = 0;
    const at = (ms, f) => timers.push(setTimeout(f, ms));

    // Particles: ~36 squares, half-resolution canvas, two batched fills per frame, one rAF loop.
    const cv = o.querySelector("canvas"), cx = cv.getContext("2d"); let W, H; const ps = [];
    const size = () => { W = cv.width = Math.ceil(innerWidth / 2); H = cv.height = Math.ceil(innerHeight / 2); }; size(); addEventListener("resize", size);
    const N = Math.round(Math.min(40, innerWidth / 30) * ((navigator.hardwareConcurrency || 8) <= 4 ? .6 : 1));
    for (let i = 0; i < N; i++) ps.push({ x: Math.random() * W, y: Math.random() * H, v: Math.random() * .25 + .08, s: Math.random() < .2 ? 2 : 1, c: i % 4 === 0 ? 1 : 0 });
    (function frame() {
      if (!alive) return; cx.clearRect(0, 0, W, H);
      for (let k = 0; k < 2; k++) { cx.fillStyle = k ? "rgba(96,165,250,.6)" : "rgba(196,181,253,.55)"; cx.beginPath();
        for (const p of ps) { if (p.c !== k) continue; p.y -= p.v; if (p.y < 0) p.y = H; if (mode) p.x += (W / 2 - p.x) * .003; cx.rect(p.x, p.y, p.s, p.s); } cx.fill(); }
      raf = requestAnimationFrame(frame);
    })();

    // Controls work from the very first frame.
    const ld = o.querySelector(".ld"), tLd = setTimeout(() => ld.classList.add("on"), 300);
    skip.focus({ preventScroll: true });
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) { enter.addEventListener("pointermove", e => { const r = enter.getBoundingClientRect(); enter.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; }); enter.addEventListener("pointerleave", () => enter.style.transform = ""); }

    function finish(fast) {
      if (!alive || o.dataset.done) return; o.dataset.done = 1; timers.forEach(clearTimeout); clearTimeout(tLd); mark(); removeEventListener("keydown", key); lock(false); o.style.pointerEvents = "none";
      const done = () => { alive = false; cancelAnimationFrame(raf); removeEventListener("resize", size); o.remove(); busy = false; if (window.wakeStars) window.wakeStars(); };
      if (fast) { body.classList.add("ready"); done(); return; }
      o.classList.add("go", "t5");
      // Portrait flies to its exact homepage position (FLIP); then the scene zooms through into the hero.
      const st = document.getElementById("stage"), tg = document.getElementById("profile"); st.style.animation = "none";
      const r = tg.getBoundingClientRect(), p = pw.getBoundingClientRect(), s = r.width / p.width;
      const fl = pw.animate([{ transform: "none" }, { transform: `translate(${r.left + r.width / 2 - (p.left + p.width / 2)}px,${r.top + r.height / 2 - (p.top + p.height / 2)}px) scale(${s})` }], { duration: 900, easing: "cubic-bezier(.2,.8,.2,1)", fill: "forwards" });
      const open = () => { body.classList.add("ready"); o.classList.add("out"); setTimeout(done, 950); };
      fl.finished.then(open, open);
    }
    function key(e) { if (e.key === "Escape") finish(true); }
    addEventListener("keydown", key); enter.onclick = () => finish(false); skip.onclick = () => finish(true);

    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1200))]).then(() => {
      clearTimeout(tLd); ld.classList.remove("on"); if (!alive || o.dataset.done) return;
      requestAnimationFrame(() => o.classList.add("t0")); // 1 darkness: lamp drifts in, lines and geometry draw
      at(1300, () => o.classList.add("t1"));               // 2 identity: name, frame
      at(2500, () => o.classList.add("t2"));               // 3 portrait: curtain lifts, light sweeps the name
      at(3500, () => { o.classList.add("t3"); mode = 1; }); // 4 heroic: beam, geometry aligns, subtitle
      at(4400, () => o.classList.add("t4"));               // 5 welcome
      at(5000, () => o.classList.add("t5"));               // enter
    });
  }

  if (reduce) { body.classList.add("ready"); root.classList.remove("intro-pending"); if (rb) rb.hidden = true; }
  else if (seen()) { body.classList.add("ready"); root.classList.remove("intro-pending"); }
  else play(true);
  if (rb) rb.onclick = () => { if (!reduce) play(false); };
})();
