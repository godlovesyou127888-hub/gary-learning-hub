(() => {
"use strict";
const D = window.STARTERS, A = window.ART;
const KEY = "gary_starters_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const L = "ABC";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = v => String(v || "").toLowerCase().replace(/[.,!?'"’]/g, "").replace(/\s+/g, " ").trim();

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, lines: {}, colours: {}, placed: [], sCheck: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "YLE-S1-" + Date.now() });
let st = blank(), history = [];
try { const raw = JSON.parse(localStorage.getItem(KEY) || "{}"); if (raw.st) st = Object.assign(blank(), raw.st); if (Array.isArray(raw.history)) history = raw.history; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ st, history })); } catch (e) {} };

/* ---------- pictures ---------- */
const P = {
  cat: () => A.cat(72, 86, 1.15), car: () => A.car(60, 82, 1.05), bananas: () => A.bananas(60, 56, 1.5), kite: () => A.kite(60, 40, 0.75),
  socks: () => A.socks(60, 84, 1.2), book: () => A.book(60, 52, 1.4), fish: () => A.fish(52, 52, 1.4), frog: () => A.frog(60, 84, 1.35),
  duck: () => A.duck(68, 84, 1.25), snake: () => A.snake(50, 72, 0.78), mouse: () => A.mouse(66, 84, 1.25), spider: () => A.spider(60, 84, 1.25),
  apple: () => A.apple(60, 58, 1.5), cake: () => A.cake(60, 88, 1.25),
  catBed: () => A.bed(60, 92, 0.72) + A.cat(66, 64, 0.62),
  catTable: () => A.table(60, 94, 0.95) + A.cat(66, 94, 0.55),
  catBox: () => A.cat(66, 66, 0.62) + A.box(60, 96, 1.05),
  bagBlue: () => A.bag(60, 84, 1.25, "#1e88e5", A.duck(6, -6, 0.42)), bagPink: () => A.bag(60, 84, 1.25, "#f06292"), bagGreen: () => A.bag(60, 84, 1.25, "#43a047"),
  swim: () => A.water(0, 46, 120, 54) + A.swimmer(74, 72, 1), bikeOnly: () => A.bike(60, 90, 1.05), guitar: () => A.guitar(60, 96, 1),
  elephant: () => A.elephant(72, 96, 0.9), giraffe: () => A.giraffe(76, 98, 0.62), monkey: () => A.monkey(56, 96, 1.05),
  tree: () => A.tree(60, 100, 0.55), tailPic: () => A.tailPic(64, 56, 1.15), hand: () => A.hand(56, 56, 1.15), friends: () => A.friends(60, 98, 0.95),
  zoo: () => A.zoo(60, 96, 0.95), boat: () => A.sailboat(60, 92, 0.85, "#e53935"), ballRed: () => A.ball(60, 52, 30, "#e53935")
};
const pic = (k, label) => A.card(P[k] ? P[k]() : "", label || k);

/* ---------- tabs ---------- */
function showTab(name) {
  $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  $$(".tab").forEach(t => t.classList.toggle("on", t.id === "tab-" + name));
  if (name === "report") renderReport();
  window.scrollTo({ top: 0 });
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) showTab(b.dataset.tab); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); showTab(g.dataset.go); } });
function markTabs() { $$(".tabs button").forEach(b => { b.classList.toggle("done", !!st.done[b.dataset.tab]); }); }
$("#stuName").value = st.name; $("#mode").value = st.mode;
$("#stuName").addEventListener("input", e => { st.name = e.target.value.trim(); save(); });
$("#mode").addEventListener("change", e => { st.mode = e.target.value; save(); renderListening(); });

/* ---------- shared bits ---------- */
const strat = s => `<div class="strategy"><b class="t">⭐ 高分策略 Strategy</b><p class="en">${esc(s.en)}</p><p>👧🧒 ${esc(s.zh)}</p><p>👨‍👩‍👧 ${esc(s.parent)}</p></div>`;
const shieldRow = (n, max = 5) => `<span class="shields" aria-label="${n} / ${max} shields">${Array.from({ length: max }, (_, i) => `<span class="sh ${i < n ? "on" : ""}">🛡️</span>`).join("")}</span>`;
function expBox(id, it, correct) {
  return `<div class="exp" id="exp-${id}"><div class="ans"></div><p class="en"><b>English:</b> ${esc(it.en)}</p><p class="zh"><b>中文：</b>${esc(it.zh)}</p><div class="tip"><b>💡 高分策略：</b>${esc(it.tip.en)}<br>${esc(it.tip.zh)}</div><p class="small">正確答案：${esc(correct)}</p></div>`;
}
const gapInput = (id, extra = "", cls = "") => `<input class="gapbox ${cls}" data-id="${id}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${id}" ${extra}>`;
function bindInputs(root) {
  root.addEventListener("change", e => { const t = e.target; if (t.type === "radio" && t.name) { st.ans[t.name] = t.value; save(); } });
  root.addEventListener("input", e => { const t = e.target; if (t.classList.contains("gapbox")) { st.ans[t.dataset.id] = t.value; save(); } });
}

/* ---------- items & grading ---------- */
const pid = (part, it) => part.id + "-" + it.n;
function itemsOf(paper) { const out = []; D[paper].parts.forEach(p => p.items.forEach(it => out.push({ part: p, it, id: pid(p, it) }))); return out; }
function answerOf(part, it, id) {
  if (part.type === "lines") return st.lines[it.name] || "";
  if (part.type === "colour") return st.colours[it.ball] || "";
  return st.ans[id] || "";
}
function isRight(part, it, v) { return it.accept ? it.accept.some(a => norm(a) === norm(v)) : v === it.a; }
function correctText(part, it) {
  if (part.type === "lines") return `${it.name} → ${part.people[it.a]}`;
  if (part.type === "colour") { const c = part.palette.find(x => x[0] === it.a); return `${it.a}（${c ? c[2] : ""}）`; }
  if (part.type === "pics") return it.a + "　" + it.pics[L.indexOf(it.a)][1];
  if (part.type === "tick") return it.a === "yes" ? "✓（對）" : "✗（不對）";
  if (it.accept) return it.accept.slice(0, 2).join(" / ");
  return it.a;
}
function shownAnswer(part, it, v) {
  if (!v) return "";
  if (part.type === "lines") return part.people[v] || v;
  if (part.type === "tick") return v === "yes" ? "✓" : "✗";
  return v;
}
function toShields(paper, raw) { const t = D.shields[paper]; for (const [min, sh] of t) if (raw >= min) return sh; return 1; }
function grade(paper) {
  const rec = itemsOf(paper).map(({ part, it, id }) => {
    const v = answerOf(part, it, id);
    return { question_id: id, part: part.id, skill: part.title.split("｜")[1] || part.title, prompt: it.q || it.text || it.name || it.ball || "Gap " + it.n, student_answer: v, correct_answer: it.accept ? it.accept.join(" / ") : it.a, is_correct: isRight(part, it, v), plays: paper === "listening" ? (st.plays[part.audio || it.audio] || 0) : undefined };
  });
  const raw = rec.filter(r => r.is_correct).length;
  st.results[paper] = { raw, max: rec.length, shields: toShields(paper, raw), items: rec, at: new Date().toISOString() };
  st.done[paper] = true; save(); markTabs(); archive();
  return st.results[paper];
}
function reveal(paper, box) {
  box.classList.add("show");
  itemsOf(paper).forEach(({ part, it, id }) => {
    const v = answerOf(part, it, id), ok = isRight(part, it, v);
    const ex = $("#exp-" + id, box); if (!ex) return;
    ex.classList.toggle("bad", !ok);
    $(".ans", ex).innerHTML = ok ? `✔ 答對了！${v ? "你的答案：" + esc(shownAnswer(part, it, v)) : ""}` : `✘ ${v ? "你的答案：" + esc(shownAnswer(part, it, v)) : "沒有作答"}　→　正確答案：${esc(correctText(part, it))}`;
    $$(`input[name="${id}"]`, box).forEach(inp => { const lab = inp.closest(".pic,.tickbtn"); if (!lab) return; lab.classList.toggle("right", inp.value === it.a); lab.classList.toggle("wrong", inp.checked && inp.value !== it.a); });
    const g = $(`.gapbox[data-id="${id}"]`, box); if (g) { g.classList.toggle("right", ok); g.classList.toggle("wrong", !ok); }
  });
  const r = st.results[paper], sb = $(".scorebox", box);
  if (sb && r) sb.innerHTML = `<div class="score">${paper === "rw" ? "Reading &amp; Writing" : "Listening"}：${r.raw} / ${r.max}　${shieldRow(r.shields)}</div><p class="small">盾牌數是 Gary 教練依答對比例估算的（劍橋沒有公布換算表）。下面每題都有中英對照詳解和高分策略，紅色是答錯的題目。</p>${wrongList(r)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="${paper}">清除這科答案重做</button></div>`;
}
function wrongList(r) { const w = r.items.filter(x => !x.is_correct); return w.length ? `<p class="small">答錯或沒作答：${w.map(x => `<a href="#q-${x.question_id}">${x.question_id.replace("-", " 第 ")} 題</a>`).join("、")}</p>` : `<p class="small">全對，太厲害了！🎉</p>`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".redo"); if (!b) return;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "再按一次確認清除"; return; }
  const paper = b.dataset.paper, pre = paper === "rw" ? "R" : "L";
  Object.keys(st.ans).forEach(k => { if (k[0] === pre) delete st.ans[k]; });
  if (paper === "listening") { st.plays = {}; st.lines = {}; st.colours = {}; } else delete st.timers.rw;
  delete st.results[paper]; delete st.done[paper]; save(); markTabs();
  paper === "rw" ? renderRW() : renderListening(); window.scrollTo({ top: 0 });
});
function submitBtn(box, paper, id, msgId) {
  $(id).onclick = () => {
    const blankN = itemsOf(paper).filter(x => !answerOf(x.part, x.it, x.id)).length, lbl = $(msgId);
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷看答案」就會直接交卷。`; return; }
    AUDIO.stop(); grade(paper); paper === "rw" ? renderRW() : renderListening(); window.scrollTo({ top: 0 });
  };
}

/* ---------- audio (mp3, played twice in exam mode like the real test) ---------- */
const AUDIO = {
  el: null, key: null, left: 0, timer: null,
  stop() { clearTimeout(this.timer); if (this.el) { this.el.pause(); } this.left = 0; },
  play(key, times, rate, onStatus, onDone) {
    this.stop();
    const el = this.el || (this.el = new Audio());
    this.key = key; this.left = times;
    el.src = `audio/${key}.mp3`; el.playbackRate = rate || 1;
    const once = n => { onStatus(`播放中…（第 ${n} 次，共 ${times} 次）`); el.currentTime = 0; const p = el.play(); if (p && p.catch) p.catch(() => onStatus("瀏覽器擋住了自動播放，請再按一次播放鍵。")); };
    let n = 1;
    el.onended = () => { if (this.key !== key) return; if (n < times) { n++; onStatus("第一次播完，準備播第二次…"); this.timer = setTimeout(() => once(n), 3000); } else { onStatus("播放完畢"); onDone && onDone(); } };
    el.onerror = () => onStatus("音檔載入失敗，請檢查網路後重新整理。");
    once(1);
  }
};
function playerHtml(key) {
  const exam = st.mode === "exam" && !st.done.listening, used = st.plays[key] || 0;
  return `<div class="play" data-key="${key}"><button class="primary pbtn" ${exam && used ? "disabled" : ""}>${exam ? (used ? "已播放（模考模式不能重播）" : "▶ 播放錄音（會播兩次）") : "▶ 播放錄音"}</button>${exam ? "" : `<select class="rate" aria-label="語速"><option value="1">正常速度</option><option value="0.85">慢一點</option><option value="0.7">很慢</option></select><button class="ghost sbtn">■ 停止</button>`}<span class="status">${used ? `已播放 ${used} 次` : ""}</span></div>`;
}
const SPK = { N: "", W: "Woman", M: "Man", G: "Girl", B: "Boy" };
function scriptHtml(lines) { return `<details class="script"><summary>逐字稿 Transcript</summary>${lines.filter(l => l[0] !== "P").map(([sp, t]) => `<p class="line">${SPK[sp] ? `<b>${SPK[sp]}:</b> ` : "<i>"}${esc(t)}${SPK[sp] ? "" : "</i>"}</p>`).join("")}</details>`; }

/* ---------- Listening ---------- */
const PARK = A.park(), BALLS = A.balls();
const chest = p => [p.x, p.y - 78 * (p.s || 1) - (p.sit ? 0 : 0)];
function parkSvg(part) {
  const names = part.names, top = names.slice(0, 4), bot = names.slice(4);
  const chip = (nm, i, row) => { const x = row === 0 ? 120 + i * 240 : 240 + i * 240, y = row === 0 ? 34 : 646; return { nm, x, y }; };
  const chips = top.map((n, i) => chip(n, i, 0)).concat(bot.map((n, i) => chip(n, i, 1)));
  const map = Object.assign({ [part.example.name]: part.example.person }, st.lines);
  let lines = "";
  chips.forEach(c => { const pidn = map[c.nm]; if (!pidn) return; const pp = PARK.P[pidn]; const [x, y] = chest(pp); lines += `<line x1="${c.x}" y1="${c.y + (c.y < 100 ? 18 : -18)}" x2="${x}" y2="${y + 60}" class="pline ${c.nm === part.example.name ? "ex" : ""}" stroke="#e85d2a" stroke-width="5"/>`; });
  const hits = Object.entries(PARK.P).map(([k, pp]) => { const s = pp.s || 1; return `<rect class="hit" fill="transparent" data-person="${k}" x="${pp.x - 34 * s}" y="${pp.y - 132 * s + 60}" width="${68 * s + (pp.sit ? 20 : 0)}" height="${132 * s}" rx="10"><title>${esc(part.people[k])}</title></rect>`; }).join("");
  const chipSvg = chips.map(c => `<g class="nchip ${c.nm === part.example.name ? "ex" : ""} ${map[c.nm] ? "used" : ""}" data-name="${c.nm}" tabindex="0" role="button" aria-label="${c.nm}"><rect x="${c.x - 54}" y="${c.y - 20}" width="108" height="40" rx="20" fill="#fff" stroke="#2b8fd6" stroke-width="3"/><text x="${c.x}" y="${c.y + 8}" text-anchor="middle" font-size="24" font-weight="800" font-family="Arial">${c.nm}</text></g>`).join("");
  return `<svg class="scene park" viewBox="0 0 960 680" role="img" aria-label="Park picture"><rect width="960" height="680" fill="#fff"/><g transform="translate(0 60)">${PARK.svg}</g>${hits}${lines}${chipSvg}</svg>`;
}
function ballsSvg(part) {
  const map = Object.assign({}, st.colours, { [part.example.ball]: part.example.colour });
  const hex = c => { const p = part.palette.find(x => x[0] === c); return p ? p[1] : "#fff"; };
  return `<svg class="scene" viewBox="0 0 960 560" role="img" aria-label="Picture with seven balls">${BALLS.svg}${BALLS.balls.map(b => A.ball(b.x, b.y, b.r + 2, hex(map[b.id]), `class="cball ${b.id === part.example.ball ? "ex" : ""}" data-ball="${b.id}" role="button" tabindex="0" aria-label="ball ${b.id}"`)).join("")}</svg>`;
}
let selName = null, selColour = null;
function renderListening() {
  const LS = D.listening, box = $("#listeningBox"), exam = st.mode === "exam" && !st.done.listening;
  let h = `<div class="paperbar"><h2>🎧 Listening　約 20 分鐘・20 題</h2></div><div class="scorebox"></div>
  <div class="card"><p>${st.done.listening ? "<b>已交卷</b>：現在可以自由重播、看逐字稿複習。<br>" : ""}現在是<b>${exam ? "模考模式" : "練習模式"}</b>：${exam ? "每段錄音按一次會像正式考試一樣播兩次，播完就不能重播。" : "可以重播、放慢速度，也可以隨時看逐字稿。"}（可在「開始」頁切換）</p><p class="small">請戴耳機或打開喇叭；手機沒有聲音時，請關閉靜音模式。家長可以坐在旁邊，但不要提示答案喔！</p></div>`;
  LS.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.audio) h += playerHtml(p.audio) + `<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(p.script)}</div>`;
    if (p.type === "lines") {
      h += `<p class="howto">👉 先點一個<b>名字</b>，再點圖裡的<b>人</b>，就會畫出一條線。連錯了，再點一次名字重新連。</p><div class="scenebox" id="parkBox">${parkSvg(p)}</div>`;
      h += `<details class="alt"><summary>畫面太小點不到？改用選單作答</summary>${p.items.map(it => `<label class="altrow">${it.name} 是：<select class="linesel" data-name="${it.name}"><option value="">選擇</option>${Object.entries(p.people).filter(([k]) => k !== p.example.person).map(([k, v]) => `<option value="${k}" ${st.lines[it.name] === k ? "selected" : ""}>${esc(v)}</option>`).join("")}</select></label>`).join("")}</details>`;
      p.items.forEach(it => { h += `<div class="q exponly" id="q-${pid(p, it)}"><span class="qn">${it.n}</span><b>${it.name}</b>${expBox(pid(p, it), it, correctText(p, it))}</div>`; });
    }
    if (p.type === "write") {
      h += `<div class="ex-row"><span class="qn ex">例</span>${esc(p.example.q)}　<span class="exans">${esc(p.example.a)}</span></div>`;
      p.items.forEach(it => { const id = pid(p, it); h += `<div class="q" id="q-${id}"><div class="gapin"><label for="g-${id}"><span class="qn">${it.n}</span>${esc(it.q)}</label>${gapInput(id, `id="g-${id}" inputmode="${/\d/.test(it.a) ? "numeric" : "text"}"`)}</div>${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.type === "pics") p.items.forEach(it => {
      const id = pid(p, it);
      h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b class="qq">${esc(it.q)}</b>${playerHtml(it.audio)}<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(it.script)}</div><div class="pics">${it.pics.map((pc, i) => `<label class="pic"><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}>${pic(pc[0], pc[1])}<span><b>${L[i]}</b> <span class="cap">${esc(pc[1])}</span></span></label>`).join("")}</div>${expBox(id, it, correctText(p, it))}</div>`;
    });
    if (p.type === "colour") {
      h += `<p class="howto">👉 先點下面的<b>顏色</b>，再點圖裡的<b>球</b>。塗錯了可以再塗一次，或選「橡皮擦」。</p><div class="palette" role="radiogroup" aria-label="colours">${p.palette.map(c => `<button class="sw ${selColour === c[0] ? "on" : ""}" data-colour="${c[0]}" style="--c:${c[1]}" aria-label="${c[0]}"><span></span>${c[0]}<small>${c[2]}</small></button>`).join("")}<button class="sw eraser ${selColour === "" ? "on" : ""}" data-colour="" aria-label="eraser"><span></span>橡皮擦</button></div><div class="scenebox" id="ballBox">${ballsSvg(p)}</div>`;
      p.items.forEach(it => { h += `<div class="q exponly" id="q-${pid(p, it)}"><span class="qn">${it.n}</span><b>${esc(BALL_ZH[it.ball])}</b>${expBox(pid(p, it), it, correctText(p, it))}</div>`; });
    }
    h += `</div>`;
  });
  h += `<div class="card"><p>做完了嗎？交卷後會看到分數、盾牌、逐字稿，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary big" id="subListening">交卷看答案</button><button class="ghost" data-go="rw">下一科：Reading &amp; Writing →</button></div><p class="small" id="leftListening"></p></div>`;
  box.innerHTML = h; bindInputs(box);
  box.onclick = e => {
    const pb = e.target.closest(".pbtn"), sb = e.target.closest(".sbtn");
    if (pb || sb) {
      const wrapEl = e.target.closest(".play"), key = wrapEl.dataset.key, status = $(".status", wrapEl);
      if (sb) { AUDIO.stop(); status.textContent = "已停止"; return; }
      const examNow = st.mode === "exam" && !st.done.listening;
      if (examNow && (st.plays[key] || 0) > 0) return;
      st.plays[key] = (st.plays[key] || 0) + (examNow ? 2 : 1); save();
      if (examNow) { pb.disabled = true; pb.textContent = "播放中（模考模式不能重播）"; }
      $$(".play .status", box).forEach(s => { if (s !== status && /播放中|準備/.test(s.textContent)) s.textContent = "已停止"; });
      const rate = examNow ? 1 : parseFloat(($(".rate", wrapEl) || {}).value || 1);
      AUDIO.play(key, examNow ? 2 : 1, rate, s => { status.textContent = s; }, () => { if (examNow) pb.textContent = "已播放（模考模式不能重播）"; });
      return;
    }
    const locked = st.done.listening;
    const chipEl = e.target.closest(".nchip");
    if (chipEl && !locked) { const nm = chipEl.dataset.name; if (nm === D.listening.parts[0].example.name) return; selName = nm; $$(".nchip", box).forEach(c => c.classList.toggle("sel", c === chipEl)); return; }
    const hit = e.target.closest(".hit");
    if (hit && selName && !locked) { const ex = D.listening.parts[0].example.person; if (hit.dataset.person === ex) return; st.lines[selName] = hit.dataset.person; selName = null; save(); redrawPark(); return; }
    const sw = e.target.closest(".sw");
    if (sw) { selColour = sw.dataset.colour; $$(".sw", box).forEach(x => x.classList.toggle("on", x === sw)); return; }
    const cb = e.target.closest(".cball");
    if (cb && !locked && selColour !== null && !cb.classList.contains("ex")) { if (selColour) st.colours[cb.dataset.ball] = selColour; else delete st.colours[cb.dataset.ball]; save(); redrawBalls(); }
  };
  box.onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && e.target.closest(".nchip,.cball")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); } };
  box.addEventListener("change", e => { const s = e.target.closest(".linesel"); if (s) { if (s.value) st.lines[s.dataset.name] = s.value; else delete st.lines[s.dataset.name]; save(); redrawPark(); } });
  submitBtn(box, "listening", "#subListening", "#leftListening");
  if (st.done.listening) { $$(".tscript", box).forEach(t => t.classList.remove("hidden")); reveal("listening", box); }
}
const BALL_ZH = { chair: "椅子下面的球 the ball under the chair", box: "箱子裡的球 the ball in the box", dog: "狗旁邊的球 the ball next to the dog", boy: "男孩手上的球 the ball in the boy's hands", table: "桌子上的球 the ball on the table" };
function redrawPark() { const p = D.listening.parts[0]; const b = $("#parkBox"); if (b) b.innerHTML = parkSvg(p); $$(".linesel").forEach(s => { s.value = st.lines[s.dataset.name] || ""; }); }
function redrawBalls() { const p = D.listening.parts.find(x => x.type === "colour"); const b = $("#ballBox"); if (b) b.innerHTML = ballsSvg(p); }

/* ---------- Reading & Writing ---------- */
const tick = {};
function bindTimer(paper, minutes) {
  const show = () => {
    const els = $$(`[data-timer="${paper}"]`); if (!els.length) return;
    const start = st.timers[paper]; let txt, warn = false;
    if (!start) txt = minutes + ":00";
    else { const left = Math.round((start + minutes * 60000 - Date.now()) / 1000); if (left <= 0) { txt = "時間到！"; warn = true; clearInterval(tick[paper]); } else { txt = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); warn = left < 180; } }
    els.forEach(el => { el.textContent = txt; el.classList.toggle("warn", warn); });
  };
  $$(`[data-timerbtn="${paper}"]`).forEach(btn => { btn.textContent = st.timers[paper] ? "重新計時" : "開始計時"; btn.onclick = () => { st.timers[paper] = Date.now(); save(); btn.textContent = "重新計時"; clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); show(); }; });
  if (st.timers[paper]) { clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); }
  show();
}
let lastGap = null;
function renderRW() {
  const R = D.rw, box = $("#rwBox"), done = !!st.done.rw;
  let h = `<div class="paperbar"><h2>📖 Reading &amp; Writing　20 分鐘・25 題</h2><div class="btnrow" style="margin:0;align-items:center"><span class="timer" data-timer="rw">${R.minutes}:00</span><button class="ghost" data-timerbtn="rw">開始計時</button></div></div><div class="scorebox"></div>
  <div class="card"><p class="small">正式考試要把答案寫在考卷上，<b>每個字都要拼對</b>才給分（大小寫沒關係）。這裡用打字作答，家長可以幫忙打字，但要照孩子拼的字母打喔！</p></div>`;
  R.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.type === "tick") {
      h += `<div class="tickgrid">${p.examples.map(x => `<div class="tcard exc"><span class="qn ex">例</span>${pic(x.pic, x.pic)}<p>${esc(x.text)}</p><div class="tickrow"><span class="tickbtn ${x.a === "yes" ? "right" : ""}">✓</span><span class="tickbtn ${x.a === "no" ? "right" : ""}">✗</span></div></div>`).join("")}`;
      h += p.items.map(it => { const id = pid(p, it); return `<div class="tcard q" id="q-${id}"><span class="qn">${it.n}</span>${pic(it.pic, it.pic)}<p>${esc(it.text)}</p><div class="tickrow"><label class="tickbtn"><input type="radio" name="${id}" value="yes" ${st.ans[id] === "yes" ? "checked" : ""}>✓</label><label class="tickbtn"><input type="radio" name="${id}" value="no" ${st.ans[id] === "no" ? "checked" : ""}>✗</label></div>${expBox(id, it, correctText(p, it))}</div>`; }).join("") + `</div>`;
    }
    if (p.type === "yesno") {
      h += `<div class="scenebox"><svg class="scene" viewBox="0 0 960 560" role="img" aria-label="Beach picture">${A.beach()}</svg></div>`;
      h += p.examples.map(x => `<div class="ex-row"><span class="qn ex">例</span>${esc(x.text)}　<span class="exans">${x.a}</span></div>`).join("");
      p.items.forEach(it => { const id = pid(p, it); h += `<div class="q" id="q-${id}"><div class="gapin"><label for="g-${id}"><span class="qn">${it.n}</span>${esc(it.text)}</label>${gapInput(id, `id="g-${id}" placeholder="yes / no"`, "short")}</div>${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.type === "spell") {
      h += `<div class="spellgrid"><div class="scard exc"><span class="qn ex">例</span>${pic(p.example.pic)}<p class="letters">${esc(p.example.letters)}</p><p class="exans big">${p.example.a}</p></div>`;
      h += p.items.map(it => { const id = pid(p, it); return `<div class="scard q" id="q-${id}"><span class="qn">${it.n}</span>${pic(it.pic)}<p class="letters">${esc(it.letters)}</p><p class="dashes" aria-hidden="true">${"_ ".repeat(it.a.length).trim()}</p>${gapInput(id, `maxlength="${it.a.length + 2}" style="max-width:${it.a.length * 1.2 + 3}em"`)}${expBox(id, it, correctText(p, it))}</div>`; }).join("") + `</div>`;
    }
    if (p.type === "gaps") {
      h += `<div class="wordbox">${p.box.map(b => `<button class="wchip ${b[0] === "tree" ? "ex" : ""}" data-word="${b[0]}" ${done ? "disabled" : ""}>${pic(b[1], b[0])}<b>${b[0]}</b><small>${b[2]}</small></button>`).join("")}</div><p class="howto">👉 點一下空格，再點上面的字，就會把字填進去；也可以直接打字。</p>`;
      let t = p.text; p.items.forEach(it => { const id = pid(p, it); t = t.replace("{" + it.n + "}", `<span class="qn sm">${it.n}</span>${gapInput(id, "", "inline")}`); });
      h += `<div class="passage"><h4>${esc(p.title2)}</h4><p>${t}</p></div>`;
      p.items.forEach(it => { h += `<div class="q exponly" id="q-${pid(p, it)}"><span class="qn">${it.n}</span>${expBox(pid(p, it), it, correctText(p, it))}</div>`; });
    }
    if (p.type === "story") {
      h += `<h4 class="storytitle">${esc(p.title2)}</h4><div class="story">${A.story.map((f, i) => `<div class="panel"><span class="pno">${i + 1}</span><svg viewBox="0 0 320 240" role="img" aria-label="Picture ${i + 1}">${f()}</svg></div>`).join("")}</div>`;
      h += `<div class="ex-row"><span class="qn ex">例</span>（圖 1）${esc(p.example.q)}　${esc(p.example.stem).replace("___", `<span class="exans">${p.example.a}</span>`)}</div>`;
      p.items.forEach(it => { const id = pid(p, it), parts = it.stem.split("___"); h += `<div class="q" id="q-${id}"><div class="gapin"><label for="g-${id}"><span class="qn">${it.n}</span><span class="small">（圖 ${it.pic + 1}）</span>${esc(it.q)}</label><span class="stem">${esc(parts[0])}${gapInput(id, `id="g-${id}"`, "short")}${esc(parts[1] || "")}</span></div>${expBox(id, it, correctText(p, it))}</div>`; });
    }
    h += `</div>`;
  });
  h += `<div class="card"><p>做完了嗎？交卷後會看到分數、盾牌，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary big" id="subRW">交卷看答案</button><button class="ghost" data-go="speaking">下一科：Speaking →</button></div><p class="small" id="leftRW"></p></div>`;
  box.innerHTML = h; bindInputs(box); bindTimer("rw", R.minutes);
  $$(".gapbox", box).forEach(g => { g.addEventListener("focus", () => { lastGap = g; }); if (done) g.readOnly = true; });
  if (done) $$("input[type=radio]", box).forEach(r => r.disabled = true);
  box.onclick = e => {
    const w = e.target.closest(".wchip"); if (!w || done || w.classList.contains("ex")) return;
    let g = lastGap && lastGap.closest("#part-R4") ? lastGap : $$("#part-R4 .gapbox", box).find(x => !x.value);
    if (!g) return; g.value = w.dataset.word; st.ans[g.dataset.id] = g.value; save();
    const all = $$("#part-R4 .gapbox", box), nxt = all.slice(all.indexOf(g) + 1).find(x => !x.value); lastGap = nxt || g; if (nxt) nxt.focus({ preventScroll: true });
  };
  submitBtn(box, "rw", "#subRW", "#leftRW");
  if (done) reveal("rw", box);
}

/* ---------- Speaking ---------- */
const TTS = { ok: "speechSynthesis" in window, say(t) { if (!this.ok) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t.replace(/\(.*?\)/g, "")); u.lang = "en-GB"; u.rate = 0.85; const v = speechSynthesis.getVoices().find(x => /^en[-_]GB/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.speak(u); } };
let selCard = null, rec = null, chunks = [], recUrl = "";
function roomSvg() {
  const cards = D.speaking.cards;
  return `<svg class="scene room" viewBox="0 0 960 560" role="img" aria-label="Living room picture">${A.livingRoom()}${st.placed.map(pl => { const c = cards.find(x => x[0] === pl.card); return c ? `<g transform="translate(${pl.x - 40} ${pl.y - 34}) scale(0.68)" class="placed"><rect width="120" height="100" rx="12" fill="#fff" stroke="#f0a500" stroke-width="4"/>${P[c[1]]()}</g>` : ""; }).join("")}<rect class="roomhit" width="960" height="560" fill="transparent"/></svg>`;
}
function renderSpeaking() {
  const S = D.speaking, box = $("#speakingBox");
  let h = `<div class="paperbar"><h2>🗣️ Speaking　約 3–5 分鐘・4 部分</h2><div class="btnrow" style="margin:0"><button class="ghost" id="recBtn">🎙️ 錄下孩子的回答</button><audio id="recAudio" controls class="hidden"></audio></div></div><div class="scorebox sscore"></div>
  <div class="card"><p>正式考試是<b>孩子一個人和一位考官</b>，大約 3–5 分鐘。請家長或老師當考官：按 🔊 讓網頁念題目，或自己念英文題目；孩子回答後，可以打開「範例回答」對照。</p><p class="small">錄音只存在這個瀏覽器分頁裡，不會上傳。</p></div>
  <div class="part"><h3>大圖和小卡片 The picture and the cards</h3><p class="howto">👉 Part 1 要用：點一張<b>小卡片</b>，再點大圖上的位置，就能把卡片放上去。<button class="ghost sm" id="clearCards">把卡片收回來</button></p><div class="cardrow">${S.cards.map(c => `<button class="scardbtn ${selCard === c[0] ? "on" : ""}" data-card="${c[0]}">${pic(c[1], c[0])}<b>${c[0]}</b><small>${c[2]}</small></button>`).join("")}</div><div class="scenebox" id="roomBox">${roomSvg()}</div></div>`;
  S.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instrzh">${esc(p.zh)}</p>${strat(p.strategy)}<ol class="qlist">${p.q.map(q => `<li><button class="say" data-say="${esc(q[0])}" aria-label="念出題目">🔊</button><span><b>${esc(q[0])}</b><br><span class="small">${esc(q[1])}</span></span></li>`).join("")}</ol><details class="script"><summary>看範例回答（中英對照）</summary><div class="dialog">${p.q.map(q => `<p><b>Q:</b> ${esc(q[0])}<br><b>A:</b> ${esc(q[2])}<br><span class="small">${esc(q[1])}</span></p>`).join("")}</div></details></div>`;
  });
  h += `<div class="card"><h3>家長／老師評分要點（勾一項＝一面盾牌）</h3><p class="small">正式考試由考官評分，這裡用 5 個要點估算盾牌數，至少 1 面。</p><div class="checks">${S.checklist.map((c, i) => `<label class="chk"><input type="checkbox" data-chk="${i}" ${st.sCheck[i] ? "checked" : ""}><span>${esc(c[0])}<br><small>${esc(c[1])}</small></span></label>`).join("")}</div><div class="btnrow"><button class="primary" id="saveSpeak">儲存口說評分</button><button class="ghost" data-go="report">看成績報告 →</button></div></div>`;
  box.innerHTML = h;
  box.onclick = e => {
    const s = e.target.closest(".say"); if (s) { TTS.say(s.dataset.say); return; }
    const cb = e.target.closest(".scardbtn"); if (cb) { selCard = cb.dataset.card; $$(".scardbtn", box).forEach(x => x.classList.toggle("on", x === cb)); return; }
    if (e.target.id === "clearCards") { st.placed = []; save(); $("#roomBox").innerHTML = roomSvg(); return; }
    const hit = e.target.closest(".roomhit");
    if (hit && selCard) { const svg = hit.ownerSVGElement, r = svg.getBoundingClientRect(); const x = (e.clientX - r.left) / (r.width || 1) * 960, y = (e.clientY - r.top) / (r.height || 1) * 560; st.placed = st.placed.filter(p => p.card !== selCard).concat([{ card: selCard, x: Math.round(x), y: Math.round(y) }]); save(); $("#roomBox").innerHTML = roomSvg(); }
  };
  box.addEventListener("change", e => { if (e.target.dataset.chk !== undefined) { st.sCheck[e.target.dataset.chk] = e.target.checked; save(); } });
  $("#saveSpeak").onclick = () => { scoreSpeaking(true); };
  $("#recBtn").onclick = async () => {
    const b = $("#recBtn"), au = $("#recAudio");
    if (rec && rec.state === "recording") { rec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { b.textContent = "這個瀏覽器不支援錄音"; return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = ev => chunks.push(ev.data);
      rec.onstop = () => { stream.getTracks().forEach(x => x.stop()); if (recUrl) URL.revokeObjectURL(recUrl); recUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })); au.src = recUrl; au.classList.remove("hidden"); b.textContent = "🎙️ 重新錄音"; };
      rec.start(); b.textContent = "⏹ 停止錄音";
    } catch (err) { b.textContent = "沒有取得麥克風權限"; }
  };
  scoreSpeaking(false);
}
function scoreSpeaking(commit) {
  const sb = $(".sscore"), n = D.speaking.checklist.filter((_, i) => st.sCheck[i]).length, sh = Math.max(1, n);
  if (commit) { st.results.speaking = { raw: n, max: 5, shields: sh, self: true, items: D.speaking.checklist.map((c, i) => ({ question_id: "S-" + (i + 1), criterion: c[1], met: !!st.sCheck[i] })), at: new Date().toISOString() }; st.done.speaking = true; save(); markTabs(); archive(); }
  if (!st.results.speaking) { if (sb) sb.style.display = "none"; return; }
  if (sb) { sb.style.display = "block"; const r = st.results.speaking; sb.innerHTML = `<div class="score">Speaking（家長評）：${shieldRow(r.shields)}　達成 ${r.raw} / 5 項</div><p class="small">改了勾選後，記得再按一次「儲存口說評分」。</p>`; }
}

/* ---------- report & history ---------- */
const PAPERS = [["listening", "Listening 聽力"], ["rw", "Reading & Writing 讀寫"], ["speaking", "Speaking 口說"]];
function total() { const got = PAPERS.filter(([k]) => st.results[k]); return got.length ? { sum: got.reduce((s, [k]) => s + st.results[k].shields, 0), n: got.length } : null; }
function verdict(t) {
  if (!t || t.n < 3) return "";
  const all45 = PAPERS.every(([k]) => st.results[k].shields >= 4);
  return all45 ? "三科都有 4–5 面盾牌：劍橋說明這樣的孩子可以開始準備下一級 A1 Movers 了！🎉" : t.sum >= 10 ? "表現不錯！把盾牌最少的那一科多練幾次，目標是每科 4 面以上。" : "繼續加油！先把每部分的高分策略讀熟，再做一次。";
}
function archive() {
  const t = total(); const entry = { id: st.attemptId, name: st.name, mode: st.mode, at: new Date().toISOString(), total: t ? t.sum : null, papers: {} };
  PAPERS.forEach(([k]) => { const r = st.results[k]; if (r) entry.papers[k] = { raw: r.raw, max: r.max, shields: r.shields, items: r.items }; });
  const i = history.findIndex(h => h.id === st.attemptId); if (i >= 0) history[i] = entry; else history.unshift(entry);
  history = history.slice(0, 30); save();
}
function reportText() {
  const t = total();
  let s = `劍橋 Pre A1 Starters 模擬考 Test 1 成績報告\n學生：${st.name || "（未填）"}\n日期：${new Date().toLocaleString("zh-TW")}\n作答模式：${st.mode === "exam" ? "模考模式" : "練習模式"}\n\n`;
  PAPERS.forEach(([k, n]) => { const r = st.results[k]; s += `${n}：${r ? `${r.shields} 面盾牌（${r.raw}/${r.max}${r.self ? "，家長評" : ""}）` : "尚未完成"}\n`; });
  if (t) s += `\n盾牌合計：${t.sum} / ${t.n * 5}\n${verdict(t)}\n`;
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (!r) return; const w = r.items.filter(x => !x.is_correct); s += `\n【${k === "rw" ? "Reading & Writing" : "Listening"} 答錯】${w.length ? "\n" + w.map(x => `${x.question_id}｜${x.prompt}｜你的答案：${x.student_answer || "（空白）"}｜正確：${x.correct_answer}`).join("\n") : "全對"}\n`; });
  return s;
}
function openGmail(subject, body, msgEl) {
  const short = body.length > 1800 ? body.slice(0, 1800) + "\n…（內容較長，請在這裡貼上完整報告）" : body;
  if (navigator.clipboard) navigator.clipboard.writeText(body).catch(() => {});
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(COACH) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(short), "_blank");
  if (msgEl) msgEl.textContent = "已開啟 Gmail 草稿（完整內容也已複製），確認後請自己按傳送。沒有 Gmail 可以直接寫信到 " + COACH + "。";
}
function csv() {
  const rows = [["attempt_id", "student", "paper", "question_id", "part", "skill", "prompt", "student_answer", "correct_answer", "is_correct", "plays"]];
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (r) r.items.forEach(x => rows.push([st.attemptId, st.name, k, x.question_id, x.part, x.skill, x.prompt, x.student_answer, x.correct_answer, x.is_correct, x.plays ?? ""])); });
  const sp = st.results.speaking; if (sp) sp.items.forEach(x => rows.push([st.attemptId, st.name, "speaking", x.question_id, "S", x.criterion, "", x.met ? "met" : "not yet", "", x.met, ""]));
  return "\ufeff" + rows.map(r => r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
}
function renderReport() {
  const box = $("#reportBox"), t = total();
  let h = `<div class="card"><h2>🏆 成績報告｜${esc(st.name || "（請到「開始」頁填名字）")}</h2><div class="reportgrid">${PAPERS.map(([k, n]) => { const r = st.results[k]; return `<div class="rcell">${n}<div>${r ? shieldRow(r.shields) : "—"}</div><span class="small">${r ? `${r.raw} / ${r.max}${r.self ? "（家長評）" : ""}` : "尚未完成"}</span></div>`; }).join("")}</div>`;
  h += t ? `<p style="margin-top:14px">${t.n === 3 ? "盾牌合計" : `已完成 ${t.n} 科`}：<span class="big">${t.sum}</span> / ${t.n * 5}</p><p>${verdict(t)}</p>` : `<p>還沒有完成任何一科。先從 <a href="#" data-go="listening">Listening</a> 開始吧！</p>`;
  h += `<p class="small">劍橋兒童英檢沒有「及格」，每科最多 5 面盾牌。這裡的盾牌數依答對比例估算，僅供參考：聽力 20 題答對 18 題以上約 5 面、15–17 題約 4 面；讀寫 25 題答對 23 題以上約 5 面、19–22 題約 4 面。</p>`;
  const rows = [];
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1]++; if (x.is_correct) by[x.part][0]++; }); Object.entries(by).forEach(([p, v]) => rows.push([(k === "rw" ? "讀寫 " : "聽力 ") + p.replace(/^[LR]/, "Part "), v[2], v[0], v[1]])); });
  if (rows.length) h += `<h3>各部分答對題數</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>答對</th></tr>${rows.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 多練這部分" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th><th>聽力</th><th>讀寫</th><th>口說</th><th>合計</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? `🛡️×${x.papers[k].shields}<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>` : "—"}</td>`).join("")}<td>${x.total ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[劍橋 Starters 模擬考 Test 1] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `Starters-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const keepName = st.name, keepMode = st.mode; st = blank(); st.name = keepName; st.mode = keepMode; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderListening(); renderRW(); renderSpeaking(); markTabs(); }
renderAll();
window.__STARTERS_TEST__ = { get st() { return st; }, grade, reportText, csv, toShields };
})();
