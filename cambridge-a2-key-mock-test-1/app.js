(() => {
"use strict";
const KEY = "gary_ket_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const L = "ABCDEFGH";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, writing: { W6: "", W7: "" }, wRub: {}, sRub: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "KET1-" + Date.now() });
let st = blank(), history = [];
try { const raw = JSON.parse(localStorage.getItem(KEY) || "{}"); if (raw.st) st = Object.assign(blank(), raw.st); if (Array.isArray(raw.history)) history = raw.history; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ st, history })); } catch (e) {} };

/* ---------- tabs ---------- */
function showTab(name) {
  $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  $$(".tab").forEach(t => t.classList.toggle("on", t.id === "tab-" + name));
  if (name === "report") renderReport();
  window.scrollTo({ top: 0 });
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) showTab(b.dataset.tab); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) showTab(g.dataset.go); });
function markTabs() { $$(".tabs button").forEach(b => { const d = st.done[b.dataset.tab]; b.innerHTML = b.textContent.replace(/\s*$/, "") + (d ? "<span class='dot' title='已完成'></span>" : ""); }); }

$("#stuName").value = st.name; $("#mode").value = st.mode;
$("#stuName").addEventListener("input", e => { st.name = e.target.value.trim(); save(); });
$("#mode").addEventListener("change", e => { st.mode = e.target.value; save(); renderListening(); });

/* ---------- helpers ---------- */
const RW_MIN = 60;
const strat = s => s ? `<div class="strategy"><b class="t">高分策略｜Strategy</b><p>${esc(s.en)}</p><p>${esc(s.zh)}</p></div>` : "";
const norm = v => String(v || "").toLowerCase().replace(/[£$.,!?'"’]/g, "").replace(/\s+/g, " ").trim();
function expBox(id, item, correctText) {
  return `<div class="exp" id="exp-${id}"><div class="ans"></div><p class="en"><b>English:</b> ${esc(item.en)}</p><p class="zh"><b>中文：</b>${esc(item.zh)}</p>${item.tip ? `<div class="tip"><b>💡 高分策略：</b>${esc(item.tip.en)}<br>${esc(item.tip.zh)}</div>` : ""}<p class="small">正確答案：${esc(correctText)}</p></div>`;
}
function radioOpts(id, opts) { return `<div class="opts">${opts.map((o, i) => `<label class="opt" data-l="${L[i]}"><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}><span><b>${L[i]}</b>　${esc(o)}</span></label>`).join("")}</div>`; }
function letterSelect(id, n) { return `<select data-id="${id}" class="lsel" aria-label="Question ${id}"><option value="">選擇</option>${L.slice(0, n).split("").map(x => `<option ${st.ans[id] === x ? "selected" : ""}>${x}</option>`).join("")}</select>`; }
function bindInputs(root) {
  root.addEventListener("change", e => { const t = e.target; if (t.type === "radio" && t.name) { st.ans[t.name] = t.value; save(); } if (t.classList.contains("lsel")) { st.ans[t.dataset.id] = t.value; save(); } });
  root.addEventListener("input", e => { const t = e.target; if (t.classList.contains("gapbox")) { st.ans[t.dataset.id] = t.value; save(); } });
}

/* ---------- timers ---------- */
const tick = {};
/* Reading & Writing share one 60-minute paper, so the same timer ("rw") appears on both tabs. */
function timerHtml(paper, minutes) { return `<div class="btnrow" style="margin:0;align-items:center"><span class="timer" data-timer="${paper}">${minutes}:00</span><button class="ghost" data-timerbtn="${paper}">開始計時</button></div>`; }
function bindTimer(paper, minutes) {
  const show = () => {
    const els = $$(`[data-timer="${paper}"]`); if (!els.length) return;
    const start = st.timers[paper];
    let txt, warn = false;
    if (!start) txt = minutes + ":00";
    else {
      const left = Math.round((start + minutes * 60000 - Date.now()) / 1000);
      if (left <= 0) { txt = "時間到！"; warn = true; clearInterval(tick[paper]); }
      else { txt = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); warn = left < 300; }
    }
    els.forEach(el => { el.textContent = txt; el.classList.toggle("warn", warn); });
  };
  const btns = $$(`[data-timerbtn="${paper}"]`);
  btns.forEach(btn => {
    btn.textContent = st.timers[paper] ? "重新計時" : "開始計時";
    btn.onclick = () => { st.timers[paper] = Date.now(); save(); $$(`[data-timerbtn="${paper}"]`).forEach(b => b.textContent = "重新計時"); clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); show(); };
  });
  if (st.timers[paper]) { clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); }
  show();
}

/* ---------- grading ---------- */
function itemsOf(paper) {
  const out = [];
  KET[paper].parts.forEach(p => p.items.forEach(it => out.push({ part: p, it, id: (paper === "reading" ? "R" : "L") + it.n })));
  return out;
}
function correctText(part, it) {
  if (it.accept) return it.accept[0];
  if (it.opts) return it.a + "　" + it.opts[L.indexOf(it.a)];
  if (it.pics) return it.a + "　" + it.pics[L.indexOf(it.a)][1];
  if (part.texts) return it.a + "　" + part.texts[L.indexOf(it.a)][1];
  if (part.options) return it.a + "　" + part.options[L.indexOf(it.a)][1];
  return it.a;
}
function isRight(it, v) { return it.accept ? it.accept.some(a => norm(a) === norm(v)) : v === it.a; }
function grade(paper) {
  const rec = itemsOf(paper).map(({ part, it, id }) => {
    const v = st.ans[id] || "";
    return { question_id: id, part: part.id, skill: part.title.split("｜")[1] || part.title, prompt: it.q || it.label || (it.person ? it.person.replace(/<[^>]+>/g, "") : it.text ? it.text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 90) : "Gap " + it.n), student_answer: v, correct_answer: it.accept ? it.accept.join(" / ") : it.a, is_correct: isRight(it, v), plays: paper === "listening" ? (st.plays[playKey(part, it)] || 0) : undefined };
  });
  const raw = rec.filter(r => r.is_correct).length;
  st.results[paper] = { raw, max: rec.length, items: rec, at: new Date().toISOString() };
  st.done[paper] = true; save(); markTabs(); archive();
  return st.results[paper];
}
function reveal(paper, box) {
  box.classList.add("show");
  itemsOf(paper).forEach(({ part, it, id }) => {
    const v = st.ans[id] || "", ok = isRight(it, v);
    const ex = $("#exp-" + id, box); if (!ex) return;
    ex.classList.toggle("bad", !ok);
    $(".ans", ex).innerHTML = ok ? `✔ 答對了！你的答案：${esc(v)}` : `✘ ${v ? "你的答案：" + esc(v) : "沒有作答"}　→　正確答案：${esc(it.accept ? it.accept[0] : it.a)}`;
    $$(`input[name="${id}"]`, box).forEach(inp => { const lab = inp.closest(".opt,.pic"); if (!lab) return; lab.classList.toggle("right", inp.value === it.a); lab.classList.toggle("wrong", inp.checked && inp.value !== it.a); });
    const g = $(`.gapbox[data-id="${id}"]`, box); if (g) { g.classList.toggle("right", ok); g.classList.toggle("wrong", !ok); }
  });
  const r = st.results[paper];
  const sb = $(".scorebox", box);
  if (sb && r) { const sc = toScale(paper, r.raw); sb.innerHTML = `<div class="score">${paper === "reading" ? "Reading" : "Listening"}：${r.raw} / ${r.max}　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">下面每題都有中英對照詳解和高分策略，紅色是答錯的題目。</p>${wrongList(r)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="${paper}">清除這科答案重做</button></div>`; }
}
function wrongList(r) { const w = r.items.filter(x => !x.is_correct); return w.length ? `<p class="small">答錯或未作答：${w.map(x => `<a href="#q-${x.question_id}">${x.question_id.slice(1)}</a>`).join("、")}</p>` : `<p class="small">全對，太厲害了！</p>`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".redo"); if (!b) return;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "再按一次確認清除"; return; }
  const paper = b.dataset.paper, pre = paper === "reading" ? "R" : "L";
  Object.keys(st.ans).forEach(k => { if (k[0] === pre) delete st.ans[k]; });
  if (paper === "listening") st.plays = {};
  delete st.results[paper]; delete st.done[paper]; if (paper === "listening") delete st.timers.listening; save(); markTabs();
  paper === "reading" ? renderReading() : renderListening(); window.scrollTo({ top: 0 });
});

/* ---------- scale ---------- */
function toScale(paper, raw) {
  const pts = KET.scale[paper];
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (raw <= x1) return Math.round(y0 + (raw - x0) * (y1 - y0) / (x1 - x0)); }
  return 150;
}
function band(s) { if (s >= 140) return "Grade A｜達 B1 程度"; if (s >= 133) return "Grade B｜A2"; if (s >= 120) return "Grade C｜A2 合格"; if (s >= 100) return "A1 程度"; return "低於 A1"; }

/* ---------- Reading ---------- */
function renderReading() {
  const R = KET.reading, box = $("#readingBox");
  let h = `<div class="paperbar"><h2>Reading（Parts 1–5）・30 題</h2>${timerHtml("rw", RW_MIN)}</div><div class="scorebox"></div>
  <div class="card"><p class="small">正式考試的 Reading 和 Writing 是同一張考卷，共 <b>60 分鐘</b>（Parts 1–5 閱讀＋Parts 6–7 寫作）。這裡的計時器和 Writing 頁共用，建議閱讀用約 40 分鐘，留 20 分鐘寫作。</p></div>`;
  R.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.id === "R1") p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${it.text}${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; });
    if (p.id === "R2") {
      h += `<div class="clubs three">${p.texts.map(t => `<div class="club"><b>${t[0]}　${esc(t[1])}</b><br>${esc(t[2])}</div>`).join("")}</div>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, p.texts.map(t => t[1]))}${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.id === "R3") { h += `<div class="passage">${p.passage}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; }); }
    if (p.id === "R4") { h += `<div class="passage">${p.passage}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>空格 (${it.n})</b>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; }); }
    if (p.id === "R5") { h += `<div class="passage">${p.passage}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><div class="gapin"><label><span class="qn">${it.n}</span>空格 (${it.n})：<input class="gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${it.n}"></label></div>${expBox(id, it, correctText(p, it))}</div>`; }); }
    h += `</div>`;
  });
  h += `<div class="card"><p>寫完了嗎？交卷後會立刻看到分數，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subReading">交卷並看詳解</button><button class="ghost" data-go="writing">下一步：Writing Parts 6–7 →</button></div><p class="small" id="leftReading"></p></div>`;
  box.innerHTML = h; bindInputs(box); bindTimer("rw", RW_MIN);
  $("#subReading").onclick = () => {
    const blankN = itemsOf("reading").filter(x => !st.ans[x.id]).length, lbl = $("#leftReading");
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    grade("reading"); reveal("reading", box); box.scrollIntoView(); window.scrollTo({ top: 0 });
  };
  if (st.done.reading) reveal("reading", box);
}

/* ---------- TTS ---------- */
const TTS = {
  ok: "speechSynthesis" in window, voices: [], busy: false, stopFlag: false,
  load() { if (!this.ok) return; const v = speechSynthesis.getVoices(); this.voices = v.filter(x => /^en[-_]GB/i.test(x.lang)); if (!this.voices.length) this.voices = v.filter(x => /^en/i.test(x.lang)); },
  pick(sp) {
    const v = this.voices; if (!v.length) return null;
    const fem = /female|serena|kate|libby|sonia|maisie|martha|susan|hazel|fiona|moira|tessa|karen|samantha|amy|emma|zira|aria|jenny/i, mal = /\bmale|daniel|arthur|george|ryan|oliver|thomas|rishi|alfie|fred|guy|david|mark|james|brian/i;
    if (sp === "F") return v.find(x => fem.test(x.name)) || v[0];
    if (sp === "M") return v.find(x => mal.test(x.name)) || v[v.length > 1 ? 1 : 0];
    return v[0];
  },
  stop() { this.stopFlag = true; if (this.ok) speechSynthesis.cancel(); this.busy = false; },
  async speakLine(sp, text, rate) {
    const parts = text.match(/[^.!?–]+[.!?–]*\s*/g) || [text];
    for (const chunk of parts) {
      if (this.stopFlag) return;
      await new Promise(res => { const u = new SpeechSynthesisUtterance(chunk.trim()); const vo = this.pick(sp); if (vo) u.voice = vo; u.lang = vo ? vo.lang : "en-GB"; u.rate = rate; const sameVoice = this.pick("F") === this.pick("M"); u.pitch = sameVoice ? (sp === "M" ? 0.8 : sp === "F" ? 1.2 : 1) : 1; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 30000); });
    }
  },
  async play(lines, times, rate, onStatus) {
    this.stop(); await new Promise(r => setTimeout(r, 60)); this.stopFlag = false; this.busy = true;
    for (let t = 1; t <= times; t++) {
      onStatus && onStatus(`播放中…（第 ${t} 次，共 ${times} 次）`);
      for (const [sp, text] of lines) { if (this.stopFlag) return; await this.speakLine(sp, text, rate); await new Promise(r => setTimeout(r, 350)); }
      if (t < times && !this.stopFlag) { onStatus && onStatus("第一次播完，準備再播一次…"); await new Promise(r => setTimeout(r, 2500)); }
    }
    this.busy = false; onStatus && onStatus("播放完畢");
  }
};
if (TTS.ok) { TTS.load(); speechSynthesis.onvoiceschanged = () => TTS.load(); }
const playKey = (part, it) => part.script ? part.id : "L" + it.n;
function playerHtml(key) {
  const exam = st.mode === "exam" && !st.done.listening, used = st.plays[key] || 0;
  return `<div class="play" data-key="${key}"><button class="primary pbtn" ${exam && used ? "disabled" : ""}>${exam ? (used ? "已播放（正式模式不能重播）" : "▶ 播放錄音（會連播兩次）") : "▶ 播放錄音"}</button>${exam ? "" : `<select class="rate" aria-label="語速"><option value="0.95">正常速度</option><option value="0.8">慢速</option><option value="0.7">很慢</option></select><button class="ghost sbtn">■ 停止</button>`}<span class="status">${TTS.ok ? (used ? `已播放 ${used} 次` : "") : "這個瀏覽器不支援語音播放，請改用練習模式看逐字稿，或換用 Chrome、Safari、Edge。"}</span></div>`;
}
function scriptHtml(lines, key, label) { return `<details class="script" data-script="${key}"><summary>${label || "逐字稿 Transcript"}</summary>${lines.map(([sp, t]) => `<p class="line"><b>${sp === "M" ? "Man" : sp === "F" ? "Woman" : ""}${sp === "N" ? "" : ":"}</b> ${esc(t)}</p>`).join("")}</details>`; }

/* ---------- Listening ---------- */
function renderListening() {
  const LS = KET.listening, box = $("#listeningBox"), exam = st.mode === "exam" && !st.done.listening;
  let h = `<div class="paperbar"><h2>Listening　約 30 分鐘・25 題</h2>${timerHtml("listening", LS.minutes)}</div><div class="scorebox"></div>
  <div class="card"><p>${st.done.listening ? "<b>已交卷</b>：現在可以自由重播、對照逐字稿複習。" : ""}目前是<b>${exam ? "正式模式" : "練習模式"}</b>：${exam ? "每段錄音按一次會像正式考試一樣連播兩次，播完不能重播。" : "可以重播、調慢速度，也可以隨時看逐字稿。"}（可在「總覽」切換）</p><p class="small">錄音由瀏覽器的英式英語語音朗讀，請戴耳機或打開喇叭。手機若沒聲音，請關閉靜音模式。</p></div>`;
  LS.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.intro) h += `<p><i>${esc(p.intro)}</i></p>`;
    if (p.script) h += playerHtml(p.id) + `<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(p.script, p.id)}</div>`;
    if (p.notes) h += `<div class="passage">${p.notes}`;
    if (p.options) h += `<div class="choices opts8">${p.options.map(o => `<div class="choice"><span aria-hidden="true">${o[2]}</span><b>${o[0]}</b>　${esc(o[1])}</div>`).join("")}</div>`;
    p.items.forEach(it => {
      const id = "L" + it.n;
      h += `<div class="q" id="q-${id}">`;
      if (it.pics) h += `<span class="qn">${it.n}</span><b>${esc(it.q)}</b>${playerHtml(id)}<div class="pics">${it.pics.map((pc, i) => `<label class="pic"><span class="emo" aria-hidden="true">${pc[0]}</span><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}> <b>${L[i]}</b> ${esc(pc[1])}</label>`).join("")}</div>`;
      else if (it.accept) h += `<div class="gapin"><label><span class="qn">${it.n}</span>${esc(it.label)}</label><input class="gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${it.n}"></div>`;
      else if (it.person) h += `<div class="gapin"><label><span class="qn">${it.n}</span>${esc(it.person)} 會帶：${letterSelect(id, p.options.length)}</label></div>`;
      else { h += `<span class="qn">${it.n}</span><b>${esc(it.q)}</b>`; if (it.script) h += playerHtml(id); h += radioOpts(id, it.opts); }
      if (it.script) h += `<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(it.script, id)}</div>`;
      h += expBox(id, it, correctText(p, it)) + `</div>`;
    });
    if (p.notes) h += `</div>`;
    h += `</div>`;
  });
  h += `<div class="card"><p>交卷後會看到分數、逐字稿，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subListening">交卷並看詳解</button><button class="ghost" data-go="speaking">下一科：Speaking →</button></div><p class="small" id="leftListening"></p></div>`;
  box.innerHTML = h; bindInputs(box); bindTimer("listening", LS.minutes);
  box.onclick = e => {
    const pb = e.target.closest(".pbtn"), sb = e.target.closest(".sbtn"); if (!pb && !sb) return;
    const wrapEl = e.target.closest(".play"), key = wrapEl.dataset.key, status = $(".status", wrapEl);
    if (sb) { TTS.stop(); status.textContent = "已停止"; return; }
    if (!TTS.ok) { status.textContent = "這個瀏覽器不支援語音播放，請改用練習模式看逐字稿。"; return; }
    const part = LS.parts.find(p => p.id === key) || LS.parts.find(p => p.items.some(i => "L" + i.n === key));
    const lines = part.script && part.id === key ? part.script : part.items.find(i => "L" + i.n === key).script;
    const examNow = st.mode === "exam" && !st.done.listening;
    if (examNow && (st.plays[key] || 0) > 0) return;
    st.plays[key] = (st.plays[key] || 0) + (examNow ? 2 : 1); save();
    if (examNow) { pb.disabled = true; pb.textContent = "播放中（正式模式不能重播）"; }
    const rate = examNow ? 0.95 : parseFloat(($(".rate", wrapEl) || {}).value || 0.95);
    TTS.play(lines, examNow ? 2 : 1, rate, s => { status.textContent = s; if (s === "播放完畢" && examNow) pb.textContent = "已播放（正式模式不能重播）"; });
  };
  $("#subListening").onclick = () => {
    const blankN = itemsOf("listening").filter(x => !st.ans[x.id]).length, lbl = $("#leftListening");
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    TTS.stop(); grade("listening"); renderListening(); window.scrollTo({ top: 0 });
  };
  if (st.done.listening) afterListening(box);
}
function afterListening(box) { $$(".tscript", box).forEach(t => t.classList.remove("hidden")); reveal("listening", box); }

/* ---------- Writing ---------- */
const wc = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
function rubricHtml(prefix, crit, store, max = 5) {
  return `<div class="rub">${crit.map(c => `<div class="row"><div><b>${esc(c[1])}</b><small>${esc(c[3])}</small><small>${esc(c[2])}</small></div><select data-rub="${prefix}" data-c="${c[0]}"><option value="">自評 0–${max}</option>${KET.writingBands.map(b => `<option value="${b[0]}" ${String(store[c[0]]) === String(b[0]) ? "selected" : ""}>${b[0]} 分｜${esc(b[1].split("：")[0])}</option>`).join("")}</select></div>`).join("")}</div>`;
}
function taskBlock(t) {
  return `<div class="card"><p>${esc(t.promptZh)}</p><b>寫作檢查清單：</b><ul>${t.checklist.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>`;
}
function modelBlock(t) {
  return `<div class="wmodel ${st.done.writing ? "" : "hidden"}"><h4>範文 Model answer（${wc(t.model)} words）</h4><div class="model">${esc(t.model)}</div><h4>中文翻譯</h4><div class="modelzh">${esc(t.modelZh)}</div><h4>好用句型 Useful language</h4><table class="lang">${t.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table></div>`;
}
function storyHtml(t) {
  return `<div class="story">${t.panels.map((pn, i) => `<div class="panel"><span class="pno">${i + 1}</span><div class="scene" aria-hidden="true">${pn[0]}</div><div class="who" aria-hidden="true">${pn[1]}</div><span class="sr">Picture ${i + 1}: ${esc(pn[2])}</span></div>`).join("")}</div><p class="small">（插圖模擬正式考試的三格圖）</p>`;
}
function renderWriting() {
  const W = KET.writing, box = $("#writingBox");
  let h = `<div class="paperbar"><h2>Writing（Parts 6–7）・2 題</h2>${timerHtml("rw", RW_MIN)}</div><div class="scorebox wscore"></div>
  <div class="card"><p class="small">Parts 6 和 7 都要寫，和 Reading 共用 60 分鐘。字數是「最少」字數：Part 6 至少 25 字、Part 7 至少 35 字，寫太少會扣分。</p></div>`;
  W.tasks.forEach(t => {
    h += `<div class="part" id="part-${t.id}"><h3>${esc(t.title)}</h3>${t.prompt}${t.panels ? storyHtml(t) : ""}${strat(t.strategy)}${taskBlock(t)}<label>${t.id === "W6" ? "你的 Email" : "你的故事"}<textarea data-w="${t.id}" spellcheck="false" placeholder="${t.id === "W6" ? "Hi Pat, ..." : "One day, ..."}">${esc(st.writing[t.id])}</textarea></label><div class="wc" id="wc-${t.id}"></div>${modelBlock(t)}</div>`;
  });
  h += `<div class="card"><div class="btnrow"><button class="primary" id="subWriting">${st.done.writing ? "已完成，範文已打開" : "寫完了，看範文與評分表"}</button><button class="ghost" data-go="listening">下一科：Listening →</button></div>
  <div id="wrub" class="${st.done.writing ? "" : "hidden"}"><h3 style="margin-top:14px">對照範文自評（每項 0–5 分，每篇 15 分，兩篇共 30 分）</h3><p class="small">A2 Key 寫作用這三項評分（Content、Organisation、Language）。建議請老師或同學一起評；也可以按下方按鈕把作文寄給 Gary 教練批改。</p><h4>Part 6 Email</h4>${rubricHtml("W6", KET.writingCriteria, st.wRub.W6 || {})}<h4>Part 7 Story</h4>${rubricHtml("W7", KET.writingCriteria, st.wRub.W7 || {})}<div class="btnrow"><button class="ghost" id="wsend">把作文寄給 Gary 教練批改</button></div><p class="small" id="wmsg"></p></div></div>`;
  box.innerHTML = h; bindTimer("rw", RW_MIN);
  const upd = id => {
    const el = $("#wc-" + id); if (!el) return;
    const min = W.tasks.find(t => t.id === id).minWords, n = wc(st.writing[id]);
    el.textContent = `目前 ${n} 字` + (n && n < min ? `（還不到 ${min} 字，會被扣分）` : n >= min ? "（字數達標 ✔）" : "");
  };
  ["W6", "W7"].forEach(upd);
  box.addEventListener("input", e => { const t = e.target.dataset.w; if (t) { st.writing[t] = e.target.value; save(); upd(t); } });
  box.addEventListener("change", e => {
    if (e.target.dataset.rub) { const p = e.target.dataset.rub; st.wRub[p] = st.wRub[p] || {}; st.wRub[p][e.target.dataset.c] = e.target.value; save(); scoreWriting(); }
  });
  $("#subWriting").onclick = () => { st.done.writing = true; save(); markTabs(); $$(".wmodel", box).forEach(m => m.classList.remove("hidden")); $("#wrub").classList.remove("hidden"); $("#subWriting").textContent = "已完成，範文已打開"; scoreWriting(); $("#wrub").scrollIntoView({ behavior: "smooth" }); };
  $("#wsend").onclick = () => {
    const body = `學生：${st.name || "（未填）"}\n\n【Part 6 Email】（${wc(st.writing.W6)} 字）\n${st.writing.W6}\n\n【Part 7 Story】（${wc(st.writing.W7)} 字）\n${st.writing.W7}`;
    openGmail(`[劍橋 A2 Key 模擬考 Test 1] 作文批改 - ${st.name || "學生"}`, body, $("#wmsg"));
  };
  scoreWriting();
}
function scoreWriting() {
  const sb = $(".wscore"); const a = st.wRub.W6 || {}, b = st.wRub.W7 || {};
  const keys = KET.writingCriteria.map(c => c[0]);
  const filled = keys.every(k => a[k] !== undefined && a[k] !== "") && keys.every(k => b[k] !== undefined && b[k] !== "");
  if (!filled) { if (sb) { sb.style.display = "none"; } return; }
  const raw = keys.reduce((s, k) => s + (+a[k]) + (+b[k]), 0); const sc = toScale("writing", raw);
  st.results.writing = { raw, max: 30, self: true, items: [["W6", a], ["W7", b]].map(([tid, r]) => ({ question_id: tid, task: tid === "W6" ? "Email" : "Picture story", words: wc(st.writing[tid]), response: st.writing[tid], scores: r })), at: new Date().toISOString() };
  save(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Writing 自評：${raw} / 30　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考，正式考試由考官評分。</p>`; }
}

/* ---------- Speaking ---------- */
let rec = null, chunks = [], recUrl = "";
function renderSpeaking() {
  const S = KET.speaking, box = $("#speakingBox");
  let h = `<div class="paperbar"><h2>Speaking　約 8–10 分鐘・2 部分</h2><div class="btnrow" style="margin:0"><button class="ghost" id="recBtn">🎙️ 錄下我的回答</button><audio id="recAudio" controls class="hidden"></audio></div></div><div class="scorebox sscore"></div>
  <div class="card"><p>正式考試是兩位考生一組，和兩位考官面對面：一位考官問問題，另一位只聽和評分。建議和同學或家人一起練：一人當考官念題目，一人回答。也可以按 🔊 讓網頁念題目，自己對著手機錄音後重聽。</p><p class="small">錄音只存在這個瀏覽器分頁裡，不會上傳。</p></div>`;
  S.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}<div class="btnrow" style="align-items:center"><span class="timer" id="st-${p.id}">${Math.floor(p.seconds / 60)}:${String(p.seconds % 60).padStart(2, "0")}</span><button class="ghost stimer" data-p="${p.id}" data-s="${p.seconds}">開始計時</button></div>`;
    if (p.questions) h += `<ul class="qlist">${p.questions.map(q => `<li><button class="say" data-say="${esc(q.replace(/^Phase 2[^:]*:\s*/, ""))}" aria-label="念出題目">🔊</button><span>${esc(q)}</span></li>`).join("")}</ul>`;
    if (p.situation) h += `<div class="notice"><button class="say" data-say="${esc(p.situation)}">🔊</button> ${esc(p.situation)}<p class="small">${esc(p.situationZh)}</p></div><div class="choices">${p.choices.map(c => `<div class="choice"><span aria-hidden="true">${c[0]}</span>${esc(c[1])}<br><small>${esc(c[2])}</small></div>`).join("")}</div><p class="small">（插圖模擬正式考試的彩色圖片）</p>`;
    if (p.followUp) h += `<p><b>考官追問 Follow-up questions</b></p><ul class="qlist">${p.followUp.map(q => `<li><button class="say" data-say="${esc(q.replace(/^Phase 2[^:]*:\s*/, ""))}" aria-label="念出題目">🔊</button><span>${esc(q)}</span></li>`).join("")}</ul>`;
    h += `<details class="script"><summary>看範例回答與好用句型（中英對照）</summary><div class="dialog">${p.model.map(m => `<p><b>${esc(m[0])}</b><br>${esc(m[1])}<br><span class="small">${esc(m[2])}</span></p>`).join("")}</div>${p.language ? `<table class="lang">${p.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table>` : ""}</details></div>`;
  });
  h += `<div class="card"><h3>口說自評（4 項，每項 0–5 分，換算成 45 分）</h3><p class="small">正式考試：旁聽的考官評前三項（各加倍計分），問問題的考官給整體表現（乘 3），合計 45 分。可以重聽錄音後自評，或請老師評分。</p>${rubricHtml("S", KET.speakingCriteria, st.sRub)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告 →</button></div></div>`;
  box.innerHTML = h;
  box.onclick = e => {
    const s = e.target.closest(".say"); if (s) { if (!TTS.ok) return; TTS.play([["N", s.dataset.say]], 1, 0.9); return; }
    const t = e.target.closest(".stimer");
    if (t) {
      const el = $("#st-" + t.dataset.p); let left = +t.dataset.s; clearInterval(t._iv); t.textContent = "重新計時";
      const f = () => { el.textContent = left <= 0 ? "時間到！" : Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); el.classList.toggle("warn", left <= 10); if (left-- <= 0) clearInterval(t._iv); };
      f(); t._iv = setInterval(f, 1000);
    }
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
  const sb = $(".sscore"), crit = KET.speakingCriteria, keys = crit.map(c => c[0]);
  if (!keys.every(k => st.sRub[k] !== undefined && st.sRub[k] !== "")) { if (sb) sb.style.display = "none"; return; }
  const raw = crit.reduce((s, c) => s + (+st.sRub[c[0]]) * c[4], 0), sc = toScale("speaking", raw);
  st.results.speaking = { raw, max: 45, self: true, items: keys.map(k => ({ question_id: "S-" + k, criterion: k, score: +st.sRub[k] })), at: new Date().toISOString() };
  st.done.speaking = true; save(); markTabs(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Speaking 自評：${raw} / 45　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考。</p>`; }
}

/* ---------- report & history ---------- */
const PAPERS = [["reading", "Reading 閱讀"], ["writing", "Writing 寫作"], ["listening", "Listening 聽力"], ["speaking", "Speaking 口說"]];
function overall() { const got = PAPERS.filter(([k]) => st.results[k]); if (!got.length) return null; const avg = Math.round(got.reduce((s, [k]) => s + toScale(k, st.results[k].raw), 0) / got.length); return { avg, n: got.length }; }
function archive() {
  const o = overall(); const entry = { id: st.attemptId, name: st.name, mode: st.mode, at: new Date().toISOString(), overall: o ? o.avg : null, papers: {} };
  PAPERS.forEach(([k]) => { if (st.results[k]) entry.papers[k] = { raw: st.results[k].raw, max: st.results[k].max, scale: toScale(k, st.results[k].raw), items: st.results[k].items }; });
  const i = history.findIndex(h => h.id === st.attemptId); if (i >= 0) history[i] = entry; else history.unshift(entry);
  history = history.slice(0, 30); save();
}
function reportText() {
  const o = overall(); let t = `劍橋 A2 Key（KET）模擬考 Test 1 成績報告\n學生：${st.name || "（未填）"}\n作答編號：${st.attemptId}\n日期：${new Date().toLocaleString("zh-TW")}\n模式：${st.mode === "exam" ? "正式模式" : "練習模式"}\n\n`;
  PAPERS.forEach(([k, n]) => { const r = st.results[k]; t += r ? `${n}：${r.raw}/${r.max}，量尺約 ${toScale(k, r.raw)}${r.self ? "（自評）" : ""}\n` : `${n}：尚未完成\n`; });
  if (o) t += `\n${o.n === 4 ? "總分" : "已完成科目平均"}：約 ${o.avg}（${band(o.avg)}）\n`;
  ["reading", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; t += `\n【${k === "reading" ? "Reading" : "Listening"} 逐題作答】\n`; r.items.forEach(x => { t += `${x.question_id}｜${x.skill}｜你的答案：${x.student_answer || "（空白）"}｜正確：${x.correct_answer}｜${x.is_correct ? "✔" : "✘"}${x.plays !== undefined ? "｜播放 " + x.plays + " 次" : ""}\n`; }); });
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
  const rows = [["attempt_id", "student", "paper", "question_id", "part", "skill", "prompt", "student_answer", "correct_answer", "is_correct", "plays"]];
  ["reading", "listening"].forEach(k => { const r = st.results[k]; if (r) r.items.forEach(x => rows.push([st.attemptId, st.name, k, x.question_id, x.part, x.skill, x.prompt, x.student_answer, x.correct_answer, x.is_correct, x.plays ?? ""])); });
  return "\ufeff" + rows.map(r => r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
}
function renderReport() {
  const box = $("#reportBox"), o = overall();
  let h = `<div class="card"><h2>成績報告｜${esc(st.name || "（請到總覽填名字）")}</h2><div class="reportgrid">${PAPERS.map(([k, n]) => { const r = st.results[k]; return `<div class="rcell">${n}<b>${r ? toScale(k, r.raw) : "—"}</b><span class="small">${r ? `${r.raw} / ${r.max}${r.self ? "（自評）" : ""}` : "尚未完成"}</span></div>`; }).join("")}</div>`;
  h += o ? `<p style="margin-top:14px">${o.n === 4 ? "總分" : `已完成 ${o.n} 科的平均`}：<span class="big">${o.avg}</span>　<span class="grade">${band(o.avg)}</span></p>` : `<p>還沒有完成任何一科。先從 <a href="#" data-go="reading">Reading</a> 開始吧！</p>`;
  h += `<p class="small">換算依劍橋官方練習測驗對照點估算（例如 Reading 20/30 ≈ 120 分、28/30 ≈ 140 分；Listening 17/25 ≈ 120 分）。四科平均就是總分。寫作與口說為自評，僅供參考。</p>`;
  const weak = [];
  ["reading", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1]++; if (x.is_correct) by[x.part][0]++; }); Object.entries(by).forEach(([p, v]) => weak.push([p, v[2], v[0], v[1]])); });
  if (weak.length) h += `<h3>各部分正確率</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>答對</th></tr>${weak.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 建議加強" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th><th>Reading</th><th>Writing</th><th>Listening</th><th>Speaking</th><th>平均</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? x.papers[k].scale + `<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>` : "—"}</td>`).join("")}<td>${x.overall ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[劍橋 A2 Key 模擬考 Test 1] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `KET-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const keepName = st.name, keepMode = st.mode; st = blank(); st.name = keepName; st.mode = keepMode; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderReading(); renderWriting(); renderListening(); renderSpeaking(); markTabs(); }
renderAll();
window.__KET_TEST__ = { get st() { return st; }, toScale, grade, reportText, csv };
})();
