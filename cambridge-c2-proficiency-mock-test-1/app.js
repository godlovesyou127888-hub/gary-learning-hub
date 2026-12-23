(() => {
"use strict";
const CPE = window.CPE;
CPE.scale = {
  /* Cambridge English, C2 Proficiency practice-test conversion points (raw score -> Cambridge English Scale).
     162 = lowest score reported; 180 = C1; 200 = C2; 220 = Grade A. Points below 162 and at 230 are estimates. */
  reading: [[0, 130], [14, 162], [22, 180], [28, 200], [36, 220], [44, 230]],
  uoe: [[0, 130], [9, 162], [13, 180], [17, 200], [22, 220], [28, 230]],
  writing: [[0, 130], [10, 162], [16, 180], [24, 200], [34, 220], [40, 230]],
  listening: [[0, 130], [10, 162], [14, 180], [18, 200], [24, 220], [30, 230]],
  speaking: [[0, 130], [17, 162], [30, 180], [45, 200], [66, 220], [75, 230]]
};
CPE.ruoe = (CPE.ruoeA || []).concat(CPE.ruoeB || []);
const KEY = "gary_cpe_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const L = "ABCDEFGH";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, writing: { choice: "W2a", W1: "", W2a: "", W2b: "", W2c: "" }, wRub: {}, sRub: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "CPE1-" + Date.now() });
let st = blank(), history = [];
try { const raw = JSON.parse(localStorage.getItem(KEY) || "{}"); if (raw.st) { st = Object.assign(blank(), raw.st); st.writing = Object.assign(blank().writing, st.writing || {}); } if (Array.isArray(raw.history)) history = raw.history; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ st, history })); } catch (e) {} };

/* ---------- tabs ---------- */
function showTab(name) {
  $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  $$(".tab").forEach(t => t.classList.toggle("on", t.id === "tab-" + name));
  if (name === "report") renderReport();
  if (name !== "listening") Player.stop();
  window.scrollTo({ top: 0 });
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) showTab(b.dataset.tab); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); showTab(g.dataset.go); } });
function markTabs() { $$(".tabs button").forEach(b => { const d = st.done[b.dataset.tab === "reading" ? "ruoe" : b.dataset.tab]; b.innerHTML = esc(b.textContent.trim()) + (d ? "<span class='dot' title='已完成'></span>" : ""); }); }

$("#stuName").value = st.name; $("#mode").value = st.mode;
$("#stuName").addEventListener("input", e => { st.name = e.target.value.trim(); save(); });
$("#mode").addEventListener("change", e => { st.mode = e.target.value; save(); renderListening(); });

/* ---------- helpers ---------- */
const strat = s => s ? `<div class="strategy"><b class="t">高分策略｜Strategy</b><p>${esc(s.en)}</p><p>${esc(s.zh)}</p></div>` : "";
const gist = g => g ? `<details class="gist"><summary><b>文章大意 Gist（中英對照，作答後再看效果更好）</b></summary><p>${esc(g.en)}</p><p>${esc(g.zh)}</p></details>` : "";
const norm = v => String(v || "").toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"“”()]/g, " ").replace(/\s+/g, " ").trim();
function expBox(id, item, correctText) {
  return `<div class="exp" id="exp-${id}"><div class="ans"></div><p class="en"><b>English:</b> ${esc(item.en)}</p><p class="zh"><b>中文：</b>${esc(item.zh)}</p>${item.tip ? `<div class="tip"><b>💡 高分策略：</b>${esc(item.tip.en)}<br>${esc(item.tip.zh)}</div>` : ""}<p class="small">正確答案：${esc(correctText)}</p></div>`;
}
function radioOpts(id, opts) { return `<div class="opts">${opts.map((o, i) => `<label class="opt" data-l="${L[i]}"><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}><span><b>${L[i]}</b>　${esc(o)}</span></label>`).join("")}</div>`; }
function letterSelect(id, n) { return `<select data-id="${id}" class="lsel" aria-label="Question ${id.slice(1)}"><option value="">選擇</option>${L.slice(0, n).split("").map(x => `<option ${st.ans[id] === x ? "selected" : ""}>${x}</option>`).join("")}</select>`; }
const gapInput = (id, wide) => `<input class="gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${id.slice(1)}"${wide ? " style='max-width:none'" : ""}>`;
function bindInputs(root) {
  root.addEventListener("change", e => { const t = e.target; if (t.type === "radio" && t.name && /^[RL]\d+$/.test(t.name)) { st.ans[t.name] = t.value; save(); } if (t.classList.contains("lsel")) { st.ans[t.dataset.id] = t.value; save(); } });
  root.addEventListener("input", e => { const t = e.target; if (t.classList.contains("gapbox")) { st.ans[t.dataset.id] = t.value; save(); } });
}
function fillGaps(html, part) {
  return html.replace(/\{\{(\d+)\}\}/g, (m, n) => {
    const it = part.items.find(x => x.n === +n);
    if (part.paras) return `<span class="gapslot" id="slot-${n}">（${n}）這裡缺一段，請從下方 A–${L[part.paras.length - 1]} 選出</span>`;
    return `<span class="gap">(${n})${part.id === "R1" ? "" : " ______"}</span>${it && it.stem ? `<span class="stem">${esc(it.stem)}</span>` : ""}`;
  }).replace(/<p><span class="gapslot"([^>]*)>([^<]*)<\/span><\/p>/g, `<div class="gapslot"$1>$2</div>`);
}

/* ---------- timers ---------- */
const tick = {};
function timerHtml(paper, minutes) { return `<div class="btnrow" style="margin:0;align-items:center"><span class="timer" id="tm-${paper}">${minutes}:00</span><button class="ghost" id="tmb-${paper}">開始計時</button></div>`; }
function bindTimer(paper, minutes) {
  const show = () => {
    const el = $("#tm-" + paper); if (!el) return;
    const start = st.timers[paper]; if (!start) { el.textContent = minutes + ":00"; return; }
    let left = Math.round((start + minutes * 60000 - Date.now()) / 1000);
    if (left <= 0) { el.textContent = "時間到！"; el.classList.add("warn"); clearInterval(tick[paper]); return; }
    el.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); el.classList.toggle("warn", left < 600);
  };
  const btn = $("#tmb-" + paper);
  btn.textContent = st.timers[paper] ? "重新計時" : "開始計時";
  btn.onclick = () => { st.timers[paper] = Date.now(); save(); btn.textContent = "重新計時"; clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); show(); };
  if (st.timers[paper]) { clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); }
  show();
}

/* ---------- grading ---------- */
function listeningParts() { return CPE.listening.parts; }
function itemsOf(paper) {
  const out = [];
  if (paper === "ruoe") CPE.ruoe.forEach(p => p.items.forEach(it => out.push({ part: p, it, id: "R" + it.n })));
  else listeningParts().forEach(p => { (p.extracts ? p.extracts.flatMap(x => x.items) : p.items).forEach(it => out.push({ part: p, it, id: "L" + it.n })); });
  return out;
}
const optsFor = (part, it) => it.opts || (part.tasks ? part.tasks[it.task].opts : null);
function correctText(part, it) {
  if (it.halves) return it.model;
  if (it.accept) return it.accept.join(" / ");
  const o = optsFor(part, it); if (o) return it.a + "　" + o[L.indexOf(it.a)];
  if (part.texts) return it.a + "　" + part.texts[L.indexOf(it.a)][1];
  if (part.sections) return it.a + "　" + part.sections[L.indexOf(it.a)][1];
  if (part.paras) return it.a + "　" + part.paras[L.indexOf(it.a)][1].slice(0, 70) + "…";
  return it.a;
}
const countWords = s => norm(s).split(" ").filter(Boolean).reduce((n, w) => n + (/n't$|'(ll|ve|re|d|m)$/.test(w) ? 2 : /'s$/.test(w) ? 1 : 1), 0);
function kwtMarks(it, v) {
  const a = " " + norm(v) + " ";
  if (!norm(v)) return 0;
  if (!a.includes(" " + it.key.toLowerCase())) return 0;
  const w = countWords(v); if (w > 8 || w < 2) return 0;
  return it.halves.reduce((s, h) => s + (h.some(x => a.includes(" " + norm(x) + " ")) ? 1 : 0), 0);
}
function marksFor(part, it, v) {
  if (it.halves) return kwtMarks(it, v);
  const ok = it.accept ? it.accept.some(x => norm(x) === norm(v)) : v === it.a;
  return ok ? (part.marks || 1) : 0;
}
const maxFor = part => part.marks || 1;
function grade(paper) {
  const rec = itemsOf(paper).map(({ part, it, id }) => {
    const v = st.ans[id] || "", m = marksFor(part, it, v), mx = it.halves ? 2 : maxFor(part);
    return { question_id: id, part: part.id, skill: part.title.split("｜")[1] || part.title, prompt: (it.q || it.label || it.first || (it.stem ? it.stem : "Gap " + it.n)).replace(/<[^>]+>/g, ""), student_answer: v, correct_answer: correctText(part, it), marks: m, max: mx, is_correct: m === mx, score_to: paper === "ruoe" ? part.scoreTo : "listening", plays: paper === "listening" ? (st.plays[playKeyOf(part, it)] || 0) : undefined };
  });
  if (paper === "ruoe") {
    ["reading", "uoe"].forEach(k => { const r = rec.filter(x => x.score_to === k); st.results[k] = { raw: r.reduce((s, x) => s + x.marks, 0), max: r.reduce((s, x) => s + x.max, 0), items: r, at: new Date().toISOString() }; });
  } else st.results.listening = { raw: rec.reduce((s, x) => s + x.marks, 0), max: rec.reduce((s, x) => s + x.max, 0), items: rec, at: new Date().toISOString() };
  st.done[paper] = true; save(); markTabs(); archive();
}
function reveal(paper, box) {
  box.classList.add("show");
  itemsOf(paper).forEach(({ part, it, id }) => {
    const v = st.ans[id] || "", m = marksFor(part, it, v), mx = it.halves ? 2 : maxFor(part), ok = m === mx;
    const ex = $("#exp-" + id, box); if (!ex) return;
    ex.classList.toggle("bad", !ok);
    const right = it.halves ? it.model : it.accept ? it.accept[0] : it.a;
    $(".ans", ex).innerHTML = ok ? `✔ 答對了！你的答案：${esc(v)}（${m} 分）` : `✘ ${v ? "你的答案：" + esc(v) : "沒有作答"}${it.halves ? `（得 ${m} / 2 分）` : ""}　→　正確答案：${esc(right)}`;
    $$(`input[name="${id}"]`, box).forEach(inp => { const lab = inp.closest(".opt"); if (!lab) return; lab.classList.toggle("right", inp.value === it.a); lab.classList.toggle("wrong", inp.checked && inp.value !== it.a); });
    const g = $(`.gapbox[data-id="${id}"]`, box); if (g) { g.classList.toggle("right", ok); g.classList.toggle("wrong", !ok); }
    const s = $(`.lsel[data-id="${id}"]`, box); if (s) { s.classList.toggle("right", ok); s.style.borderColor = ok ? "var(--ok)" : "var(--bad)"; }
  });
  const sb = $(".scorebox", box); if (!sb) return;
  const line = k => { const r = st.results[k]; if (!r) return ""; const sc = toScale(k, r.raw); return `<div class="score">${NAMES[k]}：${r.raw} / ${r.max}　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div>`; };
  const all = paper === "ruoe" ? st.results.reading && st.results.uoe && { items: st.results.reading.items.concat(st.results.uoe.items) } : st.results.listening;
  sb.innerHTML = (paper === "ruoe" ? line("reading") + line("uoe") + `<p class="small">正式成績單上，Reading（Part 1、5–7，滿分 44）和 Use of English（Part 2–4，滿分 28）分開計分。Part 5、6 每題 2 分；Part 4 每題 2 分，可得部分分數。</p>` : line("listening")) + `<p class="small">下面每題都有中英對照詳解和高分策略，紅色是答錯或沒拿滿分的題目。</p>${all ? wrongList(all) : ""}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="${paper}">清除這科答案重做</button></div>`;
}
function wrongList(r) { const w = r.items.filter(x => !x.is_correct); return w.length ? `<p class="small">答錯、部分得分或未作答：${w.map(x => `<a href="#q-${x.question_id}">${x.question_id.slice(1)}</a>`).join("、")}</p>` : `<p class="small">全部滿分，太厲害了！</p>`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".redo"); if (!b) return;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "再按一次確認清除"; return; }
  const paper = b.dataset.paper, pre = paper === "ruoe" ? "R" : "L";
  Object.keys(st.ans).forEach(k => { if (k[0] === pre) delete st.ans[k]; });
  if (paper === "listening") { st.plays = {}; Player.stop(); delete st.results.listening; } else { delete st.results.reading; delete st.results.uoe; }
  delete st.done[paper]; delete st.timers[paper]; save(); markTabs();
  paper === "ruoe" ? renderReading() : renderListening(); window.scrollTo({ top: 0 });
});

/* ---------- scale ---------- */
const NAMES = { reading: "Reading 閱讀", uoe: "Use of English 語言運用", writing: "Writing 寫作", listening: "Listening 聽力", speaking: "Speaking 口說" };
function toScale(paper, raw) {
  const pts = CPE.scale[paper];
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (raw <= x1) return Math.round(y0 + (raw - x0) * (y1 - y0) / (x1 - x0)); }
  return 230;
}
function band(s) { if (s >= 220) return "Grade A｜C2"; if (s >= 213) return "Grade B｜C2"; if (s >= 200) return "Grade C｜C2 合格"; if (s >= 180) return "C1 程度（拿到 C1 證書）"; if (s >= 162) return "低於 C1（成績單只列分數）"; return "低於 162（不列入成績單）"; }

/* ---------- Reading and Use of English ---------- */
function renderReading() {
  const box = $("#readingBox");
  let h = `<div class="paperbar"><h2>Reading and Use of English　90 分鐘・53 題</h2>${timerHtml("ruoe", 90)}</div><div class="scorebox"></div>`;
  CPE.ruoe.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.intro && !p.instr.startsWith(p.intro.replace(/\.$/, ""))) h += `<p><i>${esc(p.intro)}</i></p>`;
    if (p.passage) h += `<div class="passage">${p.textTitle ? `<h4>${esc(p.textTitle)}</h4>` : ""}${fillGaps(p.passage, p)}</div>`;
    if (p.texts) h += `<div class="texts">${p.texts.map(t => `<div class="tx"><h5>${t[0]}　${esc(t[1])}</h5>${t[2]}</div>`).join("")}</div>`;
    if (p.sections) h += `<div class="passage">${p.textTitle ? `<h4>${esc(p.textTitle)}</h4>` : ""}${p.sections.map(s => `<h4>${s[0]}　<small>${esc(s[1])}</small></h4>${s[2]}`).join("")}</div>`;
    if (p.paras) h += `<p class="subhead">可選段落 A–${L[p.paras.length - 1]}（有一段用不到）</p><div class="paras">${p.paras.map(x => `<div><b>${x[0]}</b>　${esc(x[1])}</div>`).join("")}</div>`;
    h += gist(p.gist);
    p.items.forEach(it => {
      const id = "R" + it.n;
      h += `<div class="q" id="q-${id}">`;
      if (p.id === "R1") h += `<span class="qn">${it.n}</span>${radioOpts(id, it.opts)}`;
      else if (p.id === "R2") h += `<div class="gapin"><label><span class="qn">${it.n}</span>空格 (${it.n}) 填一個字</label>${gapInput(id)}</div>`;
      else if (p.id === "R3") h += `<div class="gapin"><label><span class="qn">${it.n}</span>用 <b>${esc(it.stem)}</b> 變化成正確詞形</label>${gapInput(id)}</div>`;
      else if (p.id === "R4") h += `<div class="kwt"><span class="qn">${it.n}</span>${esc(it.first)}<br><span class="key">${esc(it.key)}</span><div class="gapin"><label style="flex:0 1 auto">${esc(it.before)}</label>${gapInput(id, true)}<label style="flex:0 1 auto">${esc(it.after)}</label></div><p class="small">寫 3–8 個字（縮寫如 can't 算兩個字），必須使用粗體關鍵字且不能改變它。</p></div>`;
      else if (it.opts) h += `<span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, it.opts)}`;
      else if (p.paras) h += `<div class="gapin"><label><span class="qn">${it.n}</span>空格 (${it.n}) 放回段落：${letterSelect(id, p.paras.length)}</label></div>`;
      else h += `<div class="gapin"><label><span class="qn">${it.n}</span>${esc(it.q)}</label>${letterSelect(id, (p.texts || p.sections).length)}</div>`;
      h += expBox(id, it, correctText(p, it)) + `</div>`;
    });
    if (p.extra) h += `<div class="exp"><b>多出來的段落：${esc(p.extra)}</b><p class="en">${esc(p.extraWhy.en)}</p><p class="zh">${esc(p.extraWhy.zh)}</p></div>`;
    h += `</div>`;
  });
  h += `<div class="card"><p>寫完了嗎？交卷後會立刻看到 Reading 和 Use of English 兩個分數，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subReading">交卷並看詳解</button><button class="ghost" data-go="writing">下一科：Writing →</button></div><p class="small" id="leftReading"></p></div>`;
  box.innerHTML = h; bindInputs(box); bindTimer("ruoe", 90);
  $("#subReading").onclick = () => {
    const blankN = itemsOf("ruoe").filter(x => !st.ans[x.id]).length, lbl = $("#leftReading");
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    grade("ruoe"); reveal("ruoe", box); window.scrollTo({ top: 0 });
  };
  if (st.done.ruoe) reveal("ruoe", box);
}

/* ---------- audio ---------- */
const TTS = {
  ok: "speechSynthesis" in window, voices: [],
  load() { if (!this.ok) return; const v = speechSynthesis.getVoices(); this.voices = v.filter(x => /^en[-_]GB/i.test(x.lang)); if (!this.voices.length) this.voices = v.filter(x => /^en/i.test(x.lang)); },
  pick(sp) { const v = this.voices; if (!v.length) return null; return /^M/.test(sp) ? (v[1] || v[0]) : v[0]; },
  say(text, rate = 0.92) { if (!this.ok) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); const vo = this.pick("F"); if (vo) u.voice = vo; u.lang = vo ? vo.lang : "en-GB"; u.rate = rate; speechSynthesis.speak(u); }
};
if (TTS.ok) { TTS.load(); speechSynthesis.onvoiceschanged = () => TTS.load(); }
const Player = {
  au: null, token: 0,
  stop() { this.token++; if (this.au) { this.au.pause(); this.au = null; } if (TTS.ok) speechSynthesis.cancel(); },
  async playList(keys, times, rate, onStatus) {
    this.stop(); const my = ++this.token;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    for (let t = 1; t <= times; t++) {
      for (let i = 0; i < keys.length; i++) {
        if (my !== this.token) return;
        onStatus(`播放中…${times > 1 ? `（第 ${t} 次，共 ${times} 次）` : ""}${keys.length > 1 ? `　Speaker ${i + 1}` : ""}`);
        const ok = await new Promise(res => {
          const a = new Audio("audio/" + keys[i] + ".mp3?v=1"); this.au = a; a.playbackRate = rate;
          a.onended = () => res(true); a.onerror = () => res(false);
          a.play().catch(() => res(false));
        });
        if (!ok && my === this.token) { onStatus("音檔無法播放，請檢查網路或改用 Chrome、Safari、Edge，也可以在練習模式看逐字稿。"); return; }
        if (i < keys.length - 1) await wait(1500);
      }
      if (t < times && my === this.token) { onStatus("第一次播完，5 秒後再播一次…"); await wait(5000); }
    }
    if (my === this.token) { this.au = null; onStatus("播放完畢"); }
  }
};
const playKeyOf = (part, it) => part.extracts ? part.extracts.find(x => x.items.includes(it)).key : part.id;
const recKeys = key => key === "L4" ? [1, 2, 3, 4, 5].map(i => "L4S" + i) : [key];
function playerHtml(key) {
  const exam = st.mode === "exam" && !st.done.listening, used = st.plays[key] || 0;
  return `<div class="play" data-key="${key}"><button class="primary pbtn" ${exam && used ? "disabled" : ""}>${exam ? (used ? "已播放（正式模式不能重播）" : "▶ 播放錄音（會連播兩次）") : "▶ 播放錄音"}</button>${exam ? "" : `<select class="rate" aria-label="語速"><option value="1">正常速度</option><option value="0.9">稍慢</option><option value="0.8">慢速</option></select><button class="ghost sbtn">■ 停止</button>`}<span class="status">${used ? `已播放 ${used} 次` : ""}</span></div>`;
}
const spName = { M: "Man", F: "Woman", M2: "Man 2", F2: "Woman 2", N: "Interviewer" };
function scriptHtml(lines, label) { return `<details class="script"><summary>${label || "逐字稿 Transcript"}</summary>${lines.map(([sp, t]) => `<p class="line"><b>${spName[sp] || sp}:</b> ${esc(t)}</p>`).join("")}</details>`; }

/* ---------- Listening ---------- */
function renderListening() {
  const LS = CPE.listening, box = $("#listeningBox"), exam = st.mode === "exam" && !st.done.listening;
  let h = `<div class="paperbar"><h2>Listening　約 40 分鐘・30 題</h2>${timerHtml("listening", LS.minutes)}</div><div class="scorebox"></div>
  <div class="card"><p>${st.done.listening ? "<b>已交卷</b>：現在可以自由重播、對照逐字稿複習。" : ""}目前是<b>${exam ? "正式模式" : "練習模式"}</b>：${exam ? "每段錄音按一次會像正式考試一樣連播兩次，播完不能重播。" : "可以重播、調慢速度，也可以隨時看逐字稿。"}（可在「總覽」切換）</p><p class="small">錄音以英式英語語音合成製作，請戴耳機或打開喇叭。手機沒聲音時，請關閉靜音模式。</p></div>`;
  LS.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    const itemHtml = it => {
      const id = "L" + it.n; let s = `<div class="q" id="q-${id}">`;
      if (it.accept) s += `<div class="gapin"><label><span class="qn">${it.n}</span>${esc(it.label)}</label>${gapInput(id)}</div>`;
      else if (p.tasks) s += `<div class="gapin"><label><span class="qn">${it.n}</span>Speaker ${it.speaker}</label>${letterSelect(id, 8)}</div>`;
      else s += `<span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, it.opts)}`;
      return s + expBox(id, it, correctText(p, it)) + `</div>`;
    };
    if (p.extracts) p.extracts.forEach((x, i) => { h += `<p class="subhead">Extract ${i + 1}</p><p><i>${esc(x.intro)}</i></p>${playerHtml(x.key)}<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(x.script)}</div>` + x.items.map(itemHtml).join(""); });
    else {
      if (p.intro && !p.instr.startsWith(p.intro.replace(/\.$/, ""))) h += `<p><i>${esc(p.intro)}</i></p>`;
      h += playerHtml(p.id);
      if (p.speakers) h += `<div class="tscript ${exam ? "hidden" : ""}">${p.speakers.map((s, i) => scriptHtml(s.script, `逐字稿 Speaker ${i + 1}`)).join("")}</div>`;
      else h += `<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(p.script)}</div>`;
      if (p.tasks) p.tasks.forEach((t, ti) => { h += `<p class="subhead">${esc(t.title)}</p><p>${esc(t.q)}</p><div class="optlist">${t.opts.map((o, i) => `<div><b>${L[i]}</b>　${esc(o)}</div>`).join("")}</div>` + p.items.filter(x => x.task === ti).map(itemHtml).join(""); });
      else h += p.items.map(itemHtml).join("");
    }
    h += gist(p.gist) + `</div>`;
  });
  h += `<div class="card"><p>交卷後會看到分數、逐字稿，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subListening">交卷並看詳解</button><button class="ghost" data-go="speaking">下一科：Speaking →</button></div><p class="small" id="leftListening"></p></div>`;
  box.innerHTML = h; bindInputs(box); bindTimer("listening", LS.minutes);
  box.onclick = e => {
    const pb = e.target.closest(".pbtn"), sb = e.target.closest(".sbtn"); if (!pb && !sb) return;
    const wrapEl = e.target.closest(".play"), key = wrapEl.dataset.key, status = $(".status", wrapEl);
    if (sb) { Player.stop(); status.textContent = "已停止"; return; }
    const examNow = st.mode === "exam" && !st.done.listening;
    if (examNow && (st.plays[key] || 0) > 0) return;
    st.plays[key] = (st.plays[key] || 0) + (examNow ? 2 : 1); save();
    $$(".play .status", box).forEach(x => { if (x !== status && /播放中/.test(x.textContent)) x.textContent = "已停止"; });
    if (examNow) { pb.disabled = true; pb.textContent = "播放中（正式模式不能重播）"; }
    const rate = examNow ? 1 : parseFloat(($(".rate", wrapEl) || {}).value || 1);
    Player.playList(recKeys(key), examNow ? 2 : 1, rate, s => { status.textContent = s; if (s === "播放完畢" && examNow) pb.textContent = "已播放（正式模式不能重播）"; });
  };
  $("#subListening").onclick = () => {
    const blankN = itemsOf("listening").filter(x => !st.ans[x.id]).length, lbl = $("#leftListening");
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    Player.stop(); grade("listening"); renderListening(); window.scrollTo({ top: 0 });
  };
  if (st.done.listening) { $$(".tscript", box).forEach(t => t.classList.remove("hidden")); reveal("listening", box); }
}

/* ---------- Writing ---------- */
const wc = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
function rubricHtml(prefix, crit, store, bands) {
  return `<div class="rub">${crit.map(c => `<div class="row"><div><b>${esc(c[1])}</b><small>${esc(c[3])}</small><small>${esc(c[2])}</small></div><select data-rub="${prefix}" data-c="${c[0]}"><option value="">自評 0–5</option>${bands.map(b => `<option value="${b[0]}" ${String(store[c[0]]) === String(b[0]) ? "selected" : ""}>${b[0]} 分｜${esc(b[1].split(/[：；，、]/)[0])}</option>`).join("")}</select></div>`).join("")}</div>`;
}
function taskBlock(t) { return `<div class="card"><p>${esc(t.promptZh)}</p><b>寫作檢查清單：</b><ul>${t.checklist.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>`; }
function modelBlock(t) {
  return `<div class="wmodel ${st.done.writing ? "" : "hidden"}"><h4>範文 Model answer（${wc(t.model)} words）</h4><div class="model">${esc(t.model)}</div><h4>中文翻譯</h4><div class="modelzh" style="white-space:pre-wrap">${esc(t.modelZh)}</div><h4>好用句型 Useful language</h4><table class="lang">${t.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table></div>`;
}
const choiceLabel = () => { const o = CPE.writing.tasks[1].options.find(x => x.id === st.writing.choice); return o ? o.label.split("｜").slice(1).join("｜") : ""; };
function renderWriting() {
  const W = CPE.writing, box = $("#writingBox"), t1 = W.tasks[0], t2 = W.tasks[1];
  let h = `<div class="paperbar"><h2>Writing　90 分鐘・2 篇</h2>${timerHtml("writing", W.minutes)}</div><div class="scorebox wscore"></div>`;
  h += `<div class="part"><h3>${esc(t1.title)}</h3>${t1.prompt}${strat(t1.strategy)}${taskBlock(t1)}<label>你的 Essay<textarea data-w="W1" spellcheck="false">${esc(st.writing.W1)}</textarea></label><div class="wc" id="wc-W1"></div>${modelBlock(t1)}</div>`;
  h += `<div class="part"><h3>${esc(t2.title)}</h3><p class="instrzh">從下面三題選一題寫。</p><div class="opts">${t2.options.map(o => `<label class="opt"><input type="radio" name="wchoice" value="${o.id}" ${st.writing.choice === o.id ? "checked" : ""}><span>${esc(o.label)}</span></label>`).join("")}</div>`;
  t2.options.forEach(o => { h += `<div class="wopt ${st.writing.choice === o.id ? "" : "hidden"}" data-opt="${o.id}">${o.prompt}${strat(o.strategy)}${taskBlock(o)}<label>你的${esc({ article: " Article", letter: " Letter", report: " Report", review: " Review" }[o.type] || "作文")}<textarea data-w="${o.id}" spellcheck="false">${esc(st.writing[o.id])}</textarea></label><div class="wc" id="wc-${o.id}"></div>${modelBlock(o)}</div>`; });
  h += `</div>`;
  h += `<div class="card"><div class="btnrow"><button class="primary" id="subWriting">${st.done.writing ? "已完成，範文已打開" : "寫完了，看範文與評分表"}</button><button class="ghost" data-go="listening">下一科：Listening →</button></div>
  <div id="wrub" class="${st.done.writing ? "" : "hidden"}"><h3 style="margin-top:14px">對照範文自評（每項 0–5 分，每篇 20 分，兩篇共 40 分）</h3><p class="small">劍橋用這四項評分。建議請老師或同學一起評；也可以按下方按鈕把作文寄給 Gary 教練批改。</p><h4>Part 1 Essay</h4>${rubricHtml("W1", CPE.writingCriteria, st.wRub.W1 || {}, CPE.writingBands)}<h4 id="w2h">Part 2 ${esc(choiceLabel())}</h4>${rubricHtml("W2", CPE.writingCriteria, st.wRub.W2 || {}, CPE.writingBands)}<div class="btnrow"><button class="ghost" id="wsend">把作文寄給 Gary 教練批改</button></div><p class="small" id="wmsg"></p></div></div>`;
  box.innerHTML = h; bindTimer("writing", W.minutes);
  const upd = id => { const el = $("#wc-" + id); if (el) { const n = wc(st.writing[id]), lo = id === "W1" ? 240 : 280, hi = id === "W1" ? 280 : 320; el.textContent = `目前 ${n} 字${n && n < lo ? `（要求 ${lo}–${hi} 字）` : n > hi ? `（超過 ${hi} 字，注意切題和時間）` : n ? "（字數剛好）" : ""}`; } };
  ["W1", "W2a", "W2b", "W2c"].forEach(upd);
  box.addEventListener("input", e => { const t = e.target.dataset.w; if (t) { st.writing[t] = e.target.value; save(); upd(t); } });
  box.addEventListener("change", e => {
    if (e.target.name === "wchoice") { st.writing.choice = e.target.value; save(); $$(".wopt", box).forEach(d => d.classList.toggle("hidden", d.dataset.opt !== st.writing.choice)); $("#w2h").textContent = "Part 2 " + choiceLabel(); }
    if (e.target.dataset.rub) { const p = e.target.dataset.rub; st.wRub[p] = st.wRub[p] || {}; st.wRub[p][e.target.dataset.c] = e.target.value; save(); scoreWriting(); }
  });
  $("#subWriting").onclick = () => { st.done.writing = true; save(); markTabs(); $$(".wmodel", box).forEach(m => m.classList.remove("hidden")); $("#wrub").classList.remove("hidden"); $("#subWriting").textContent = "已完成，範文已打開"; scoreWriting(); $("#wrub").scrollIntoView({ behavior: "smooth" }); };
  $("#wsend").onclick = () => { const body = `學生：${st.name || "（未填）"}\n\n【Part 1 Essay】（${wc(st.writing.W1)} 字）\n${st.writing.W1}\n\n【Part 2 ${choiceLabel()}】（${wc(st.writing[st.writing.choice])} 字）\n${st.writing[st.writing.choice]}`; openGmail(`[劍橋 C2 Proficiency 模擬考 Test 1] 作文批改 - ${st.name || "學生"}`, body, $("#wmsg")); };
  scoreWriting();
}
function scoreWriting() {
  const sb = $(".wscore"), a = st.wRub.W1 || {}, b = st.wRub.W2 || {}, keys = CPE.writingCriteria.map(c => c[0]);
  const filled = keys.every(k => a[k] !== undefined && a[k] !== "") && keys.every(k => b[k] !== undefined && b[k] !== "");
  if (!filled) { if (sb) sb.style.display = "none"; return; }
  const raw = keys.reduce((s, k) => s + (+a[k]) + (+b[k]), 0), sc = toScale("writing", raw);
  st.results.writing = { raw, max: 40, self: true, items: [["W1", a], ["W2", b]].map(([tid, r]) => ({ question_id: tid, task: tid === "W1" ? "Essay" : choiceLabel(), words: wc(tid === "W1" ? st.writing.W1 : st.writing[st.writing.choice]), response: tid === "W1" ? st.writing.W1 : st.writing[st.writing.choice], scores: r })), at: new Date().toISOString() };
  save(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Writing 自評：${raw} / 40　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考，正式考試由受過訓練的考官評分。</p>`; }
}

/* ---------- Speaking ---------- */
let rec = null, chunks = [], recUrl = "";
function renderSpeaking() {
  const S = CPE.speaking, box = $("#speakingBox");
  const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="念出題目">🔊</button>`;
  const langTable = l => l ? `<table class="lang">${l.map(x => `<tr><td>${esc(x[0])}</td><td>${esc(x[1])}</td></tr>`).join("")}</table>` : "";
  const dialog = m => `<div class="dialog">${m.map(x => `<p><b>${esc(x[0])}</b><br>${esc(x[1])}<br><span class="small">${esc(x[2])}</span></p>`).join("")}</div>`;
  let h = `<div class="paperbar"><h2>Speaking　約 16 分鐘・3 部分</h2><div class="btnrow" style="margin:0"><button class="ghost" id="recBtn">🎙️ 錄下我的回答</button><audio id="recAudio" controls class="hidden"></audio></div></div><div class="scorebox sscore"></div>
  <div class="card"><p>正式考試是兩位考生一組（或三人一組），一位考官提問、另一位考官在旁評分。建議和同學或家人一起練：一人當考官念題目，一人回答。也可以按 🔊 讓網頁念題目，自己錄音後重聽。</p><p class="small">錄音只存在這個瀏覽器分頁裡，不會上傳。</p></div>`;
  S.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}<div class="btnrow" style="align-items:center"><span class="timer" id="st-${p.id}">${Math.floor(p.seconds / 60)}:${String(p.seconds % 60).padStart(2, "0")}</span><button class="ghost stimer" data-p="${p.id}" data-s="${p.seconds}">開始計時</button>${p.cards ? `<span class="small">每位考生的長回答約 2 分鐘</span>` : ""}</div>`;
    if (p.questions) h += `<ul class="qlist">${p.questions.map(q => `<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join("")}</ul>`;
    if (p.pictures) h += `<div class="choices">${p.pictures.map((c, i) => `<div class="choice"><span aria-hidden="true">${c[0]}</span><b>${L[i]}</b>　${esc(c[1])}<br><small>${esc(c[2])}</small></div>`).join("")}</div><div class="notice">${sayBtn(p.q1)} <b>第一題（約 1 分鐘）：</b>${esc(p.q1)}<p class="small">${esc(p.q1Zh)}</p></div><div class="notice">${sayBtn(p.q2)} <b>第二題（約 3 分鐘）：</b>${esc(p.q2)}<p class="small">${esc(p.q2Zh)}</p></div>`;
    if (p.cards) h += p.cards.map(c => `<p class="subhead">${esc(c.who)}｜Prompt card</p><div class="notice">${sayBtn(c.q)} <b>${esc(c.q)}</b><ul>${c.prompts.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div><p class="small">長回答結束後，考官問另一位考生：${sayBtn(c.followUp)} ${esc(c.followUp)}</p>`).join("") + `<p class="subhead">Discussion｜三人一起討論（約 6 分鐘）</p><ul class="qlist">${p.discussion.map(q => `<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join("")}</ul>`;
    h += `<details class="script"><summary>看範例回答與好用句型（中英對照）</summary>`;
    if (p.model) h += dialog(p.model);
    if (p.cards) h += p.cards.map(c => `<p><b>${esc(c.who)} 範例長回答</b></p><div class="model">${esc(c.model)}</div><div class="modelzh" style="white-space:pre-wrap">${esc(c.modelZh)}</div>`).join("") + (p.discussionModel ? `<p><b>Discussion 範例</b></p>` + dialog(p.discussionModel) : "");
    h += langTable(p.language) + `</details></div>`;
  });
  const sb = ["Excellent：非常流暢精準", "Good：流暢，偶有小錯", "Satisfactory：能完成 C2 任務", "Limited：常停頓或用字有限", "Weak：很難完成任務", "沒有回答"];
  h += `<div class="card"><h3>口說自評（6 項，每項 0–5 分，換算成 75 分）</h3><p class="small">正式考試由評分考官給前五項分析分數（各乘以 2），提問考官給整體分 Global Achievement（乘以 5），滿分 75。可以重聽錄音後自評，或請老師評分。</p>${rubricHtml("S", CPE.speakingCriteria, st.sRub, [5, 4, 3, 2, 1, 0].map(n => [n, sb[5 - n]]))}<div class="btnrow"><button class="ghost" data-go="report">看成績報告 →</button></div></div>`;
  box.innerHTML = h;
  box.onclick = e => {
    const s = e.target.closest(".say"); if (s) { TTS.say(s.dataset.say); return; }
    const t = e.target.closest(".stimer"); if (t) { const el = $("#st-" + t.dataset.p); let left = +t.dataset.s; clearInterval(t._iv); t.textContent = "重新計時"; const f = () => { el.textContent = left <= 0 ? "時間到！" : Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); el.classList.toggle("warn", left <= 10); if (left-- <= 0) clearInterval(t._iv); }; f(); t._iv = setInterval(f, 1000); }
  };
  box.addEventListener("change", e => { if (e.target.dataset.rub === "S") { st.sRub[e.target.dataset.c] = e.target.value; save(); scoreSpeaking(); } });
  $("#recBtn").onclick = async () => {
    const b = $("#recBtn"), au = $("#recAudio");
    if (rec && rec.state === "recording") { rec.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { b.textContent = "此瀏覽器不支援錄音"; return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunks = []; rec = new MediaRecorder(stream);
      rec.ondataavailable = ev => chunks.push(ev.data);
      rec.onstop = () => { stream.getTracks().forEach(x => x.stop()); if (recUrl) URL.revokeObjectURL(recUrl); recUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })); au.src = recUrl; au.classList.remove("hidden"); b.textContent = "🎙️ 重新錄音"; };
      rec.start(); b.textContent = "⏹ 停止錄音";
    } catch (err) { b.textContent = "沒有取得麥克風權限"; }
  };
  scoreSpeaking();
}
function scoreSpeaking() {
  const sb = $(".sscore"), keys = CPE.speakingCriteria.map(c => c[0]);
  if (!keys.every(k => st.sRub[k] !== undefined && st.sRub[k] !== "")) { if (sb) sb.style.display = "none"; return; }
  const raw = keys.reduce((s, k) => s + (+st.sRub[k]) * (k === "ga" ? 5 : 2), 0), sc = toScale("speaking", raw);
  st.results.speaking = { raw, max: 75, self: true, items: keys.map(k => ({ question_id: "S-" + k, criterion: k, score: +st.sRub[k] })), at: new Date().toISOString() };
  st.done.speaking = true; save(); markTabs(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Speaking 自評：${raw} / 75　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考。</p>`; }
}

/* ---------- report & history ---------- */
const PAPERS = ["reading", "uoe", "writing", "listening", "speaking"].map(k => [k, NAMES[k]]);
function overall() { const got = PAPERS.filter(([k]) => st.results[k]); if (!got.length) return null; const avg = Math.round(got.reduce((s, [k]) => s + toScale(k, st.results[k].raw), 0) / got.length); return { avg, n: got.length }; }
function archive() {
  const o = overall(); const entry = { id: st.attemptId, name: st.name, mode: st.mode, at: new Date().toISOString(), overall: o ? o.avg : null, papers: {} };
  PAPERS.forEach(([k]) => { if (st.results[k]) entry.papers[k] = { raw: st.results[k].raw, max: st.results[k].max, scale: toScale(k, st.results[k].raw), items: st.results[k].items }; });
  const i = history.findIndex(h => h.id === st.attemptId); if (i >= 0) history[i] = entry; else history.unshift(entry);
  history = history.slice(0, 30); save();
}
function reportText() {
  const o = overall(); let t = `劍橋 C2 Proficiency（CPE）模擬考 Test 1 成績報告\n學生：${st.name || "（未填）"}\n作答編號：${st.attemptId}\n日期：${new Date().toLocaleString("zh-TW")}\n模式：${st.mode === "exam" ? "正式模式" : "練習模式"}\n\n`;
  PAPERS.forEach(([k, n]) => { const r = st.results[k]; t += r ? `${n}：${r.raw}/${r.max}，量尺約 ${toScale(k, r.raw)}${r.self ? "（自評）" : ""}\n` : `${n}：尚未完成\n`; });
  if (o) t += `\n${o.n === 5 ? "總分" : "已完成科目平均"}：約 ${o.avg}（${band(o.avg)}）\n`;
  ["reading", "uoe", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; t += `\n【${NAMES[k]} 逐題作答】\n`; r.items.forEach(x => { t += `${x.question_id}｜${x.part}｜你的答案：${x.student_answer || "（空白）"}｜正確：${x.correct_answer}｜${x.marks}/${x.max}${x.plays !== undefined ? "｜播放 " + x.plays + " 次" : ""}\n`; }); });
  if (st.results.writing) { t += `\n【Writing 自評】\n`; st.results.writing.items.forEach(x => { t += `${x.question_id} ${x.task}（${x.words} 字）：${Object.entries(x.scores).map(([a, b]) => a + " " + b).join("、")}\n`; }); }
  if (st.results.speaking) t += `\n【Speaking 自評】\n${st.results.speaking.items.map(x => x.criterion + " " + x.score).join("、")}\n`;
  return t;
}
function openGmail(subject, body, msgEl) {
  const short = body.length > 1800 ? body.slice(0, 1800) + "\n…（內容較長，請在這裡貼上完整報告）" : body;
  if (navigator.clipboard) navigator.clipboard.writeText(body).catch(() => {});
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(COACH) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(short), "_blank");
  if (msgEl) msgEl.textContent = "已開啟 Gmail 草稿（完整內容也已複製），確認後請自己按傳送。沒有 Gmail 可直接寫信到 " + COACH + "。";
}
function csv() {
  const rows = [["attempt_id", "student", "paper", "question_id", "part", "skill", "prompt", "student_answer", "correct_answer", "marks", "max", "is_correct", "plays"]];
  ["reading", "uoe", "listening"].forEach(k => { const r = st.results[k]; if (r) r.items.forEach(x => rows.push([st.attemptId, st.name, k, x.question_id, x.part, x.skill, x.prompt, x.student_answer, x.correct_answer, x.marks, x.max, x.is_correct, x.plays ?? ""])); });
  return "\ufeff" + rows.map(r => r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
}
function renderReport() {
  const box = $("#reportBox"), o = overall();
  let h = `<div class="card"><h2>成績報告｜${esc(st.name || "（請到總覽填名字）")}</h2><div class="reportgrid">${PAPERS.map(([k, n]) => { const r = st.results[k]; return `<div class="rcell">${n}<b>${r ? toScale(k, r.raw) : "—"}</b><span class="small">${r ? `${r.raw} / ${r.max}${r.self ? "（自評）" : ""}` : "尚未完成"}</span></div>`; }).join("")}</div>`;
  h += o ? `<p style="margin-top:14px">${o.n === 5 ? "總分（五項平均）" : `已完成 ${o.n} 項的平均`}：<span class="big">${o.avg}</span>　<span class="grade">${band(o.avg)}</span></p>` : `<p>還沒有完成任何一科。先從 <a href="#" data-go="reading">Reading and Use of English</a> 開始吧！</p>`;
  h += `<p class="small">換算依劍橋官方 C2 Proficiency 練習測驗對照點估算（例如 Reading 28/44 ≈ 200、Use of English 17/28 ≈ 200、Listening 18/30 ≈ 200），低於 162 分和 230 分的部分為推估。寫作與口說為自評，僅供參考。</p>`;
  const weak = [];
  ["reading", "uoe", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1] += x.max; by[x.part][0] += x.marks; }); Object.entries(by).forEach(([p, v]) => weak.push([p, v[2], v[0], v[1]])); });
  weak.sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true }));
  if (weak.length) h += `<h3>各部分得分率</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>得分</th></tr>${weak.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 建議加強" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th>${PAPERS.map(([, n]) => `<th>${n.split(" ")[0]}${n.includes("Use") ? " of English" : ""}</th>`).join("")}<th>平均</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? x.papers[k].scale + `<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>` : "—"}</td>`).join("")}<td>${x.overall ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[劍橋 C2 Proficiency 模擬考 Test 1] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `CPE-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const keepName = st.name, keepMode = st.mode; st = blank(); st.name = keepName; st.mode = keepMode; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderReading(); renderWriting(); renderListening(); renderSpeaking(); markTabs(); }
renderAll();
window.__CPE_TEST__ = { get st() { return st; }, toScale, grade, reportText, csv, kwtMarks, itemsOf };
})();
