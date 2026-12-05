// LeetCode stats: real data only. Order of trust: your own data/leetcode.json (refreshed by the GitHub Action),
// then free public community APIs, all raced in parallel. Nothing is ever invented.
(function () {
  const C = window.CONFIG.leetcode, box = document.getElementById("lc-stats"), KEY = "lc-v2-" + C.user;
  const get = (u, ms) => { const k = new AbortController(), t = setTimeout(() => k.abort(), ms); return fetch(u, { signal: k.signal, cache: "no-cache" }).then(r => { clearTimeout(t); if (!r.ok) throw new Error(r.status); return r.json(); }); };
  function norm(d, src) { const e = +d.easySolved, m = +d.mediumSolved, h = +d.hardSolved; if ([e, m, h].some(n => !Number.isFinite(n))) throw new Error("bad data");
    const c = d.contest && Number.isFinite(+d.contest.rating) ? d.contest : null; return { e, m, h, rank: +d.ranking > 0 ? +d.ranking : 0, contest: c, at: d.updated ? Date.parse(d.updated) : Date.now(), src }; }
  const sources = () => { const u = C.user; return [
    get("data/leetcode.json", 6000).then(d => norm(d, "your GitHub Action")),
    get("https://leetcode-api-faisalshohag.vercel.app/" + u, 15000).then(d => norm(d, "leetcode-api-faisalshohag")),
    get("https://alfa-leetcode-api.onrender.com/" + u + "/solved", 25000).then(d => norm(d, "alfa-leetcode-api")),
    get("https://leetcode-stats-api.herokuapp.com/" + u, 15000).then(d => norm(d, "leetcode-stats-api")) ]; };
  async function load(force) {
    if (!force) try { const c = JSON.parse(localStorage.getItem(KEY) || "null"); if (c && Date.now() - c.t < 36e5) return c.d; } catch (e) {}
    const d = await Promise.any(sources()); try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d })); } catch (e) {} return d;
  }
  const num = n => { const b = document.createElement("b"); (window.countUp || ((e, v) => e.textContent = v))(b, n); return b; };
  function mk(t, c, x) { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  const when = t => new Date(t).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  function show(d) {
    const t = d.e + d.m + d.h; box.textContent = "";
    const top = mk("div", "lc-total"); top.append(num(t), mk("span", "", "problems solved")); box.append(top);
    if (t > 0) { const bar = mk("div", "lc-seg"); [["e", d.e], ["m", d.m], ["h", d.h]].forEach(([k, v]) => { if (v) { const s = mk("i", k); s.style.flex = v; bar.append(s); } }); box.append(bar); }
    const row = mk("ul", "lc-list"); [["Easy", d.e, "e"], ["Medium", d.m, "m"], ["Hard", d.h, "h"]].forEach(([n, v, k]) => { const li = mk("li", k); li.append(mk("span", "", n), num(v)); row.append(li); });
    if (d.rank) { const li = mk("li", "r"); li.append(mk("span", "", "Global ranking"), num(d.rank)); row.append(li); }
    if (d.contest) { const li = mk("li", "r"); li.append(mk("span", "", "Contest rating"), num(Math.round(+d.contest.rating))); row.append(li); if (+d.contest.attended > 0) { const l2 = mk("li", "r"); l2.append(mk("span", "", "Contests attended"), num(+d.contest.attended)); row.append(l2); } }
    box.append(row, mk("p", "muted src", "Public data via " + d.src + ", updated " + when(d.at) + ". Badges and submission history are on the profile."));
  }
  function fail() { box.textContent = ""; const p = mk("p", "muted", "Live statistics are not available right now. The public LeetCode data services did not respond."); const b = mk("button", "btn", "Try again"); b.type = "button"; b.onclick = () => run(true); box.append(p, b); }
  function run(force) { box.textContent = ""; box.append(mk("p", "muted", "Fetching public statistics…")); load(force).then(show).catch(fail); }
  run(false);
})();
