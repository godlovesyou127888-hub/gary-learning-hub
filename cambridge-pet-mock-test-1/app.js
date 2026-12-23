(() => {
"use strict";
const KEY = "gary_pet_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const L = "ABCDEFGH";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, writing: { choice: "W2a", W1: "", W2a: "", W2b: "" }, wRub: {}, sRub: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "PET1-" + Date.now() });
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
function timerHtml(paper, minutes) { return `<div class="btnrow" style="margin:0;align-items:center"><span class="timer" id="tm-${paper}">${minutes}:00</span><button class="ghost" id="tmb-${paper}">開始計時</button></div>`; }
function bindTimer(paper, minutes) {
  const show = () => {
    const el = $("#tm-" + paper); if (!el) return;
    const start = st.timers[paper]; if (!start) { el.textContent = minutes + ":00"; return; }
    let left = Math.round((start + minutes * 60000 - Date.now()) / 1000);
    if (left <= 0) { el.textContent = "時間到！"; el.classList.add("warn"); clearInterval(tick[paper]); return; }
    el.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); el.classList.toggle("warn", left < 300);
  };
  const btn = $("#tmb-" + paper);
  btn.textContent = st.timers[paper] ? "重新計時" : "開始計時";
  btn.onclick = () => { st.timers[paper] = Date.now(); save(); btn.textContent = "重新計時"; clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); show(); };
  if (st.timers[paper]) { clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); }
  show();
}

/* ---------- grading ---------- */
function itemsOf(paper) {
  const out = [];
  PET[paper].parts.forEach(p => p.items.forEach(it => out.push({ part: p, it, id: (paper === "reading" ? "R" : "L") + it.n })));
  return out;
}
function correctText(part, it) {
  if (it.accept) return it.accept[0];
  if (it.opts) return it.a + "　" + it.opts[L.indexOf(it.a)];
  if (it.pics) return it.a + "　" + it.pics[L.indexOf(it.a)][1];
  if (part.texts) return it.a + "　" + part.texts[L.indexOf(it.a)][1];
  if (part.sentences) return it.a + "　" + part.sentences[L.indexOf(it.a)][1];
  return it.a;
}
function isRight(it, v) { return it.accept ? it.accept.some(a => norm(a) === norm(v)) : v === it.a; }
function grade(paper) {
  const rec = itemsOf(paper).map(({ part, it, id }) => {
    const v = st.ans[id] || "";
    return { question_id: id, part: part.id, skill: part.title.split("｜")[1] || part.title, prompt: it.q || it.label || (it.person ? it.person.replace(/<[^>]+>/g, "") : "Gap " + it.n), student_answer: v, correct_answer: it.accept ? it.accept.join(" / ") : it.a, is_correct: isRight(it, v), plays: paper === "listening" ? (st.plays[playKey(part, it)] || 0) : undefined };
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
  delete st.results[paper]; delete st.done[paper]; delete st.timers[paper]; save(); markTabs();
  paper === "reading" ? renderReading() : renderListening(); window.scrollTo({ top: 0 });
});

/* ---------- scale ---------- */
function toScale(paper, raw) {
  const pts = PET.scale[paper];
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (raw <= x1) return Math.round(y0 + (raw - x0) * (y1 - y0) / (x1 - x0)); }
  return 170;
}
function band(s) { if (s >= 160) return "Grade A｜B2 程度"; if (s >= 153) return "Grade B｜B1"; if (s >= 140) return "Grade C｜B1 合格"; if (s >= 120) return "A2 程度"; return "低於 A2"; }

/* ---------- Reading ---------- */
function renderReading() {
  const R = PET.reading, box = $("#readingBox");
  let h = `<div class="paperbar"><h2>Reading　45 分鐘・32 題</h2>${timerHtml("reading", R.minutes)}</div><div class="scorebox"></div>`;
  R.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.id === "R1") p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${it.text}${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; });
    if (p.id === "R2") {
      h += `<div class="clubs">${p.texts.map(t => `<div class="club"><b>${t[0]}　${esc(t[1])}</b><br>${esc(t[2])}</div>`).join("")}</div>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${it.person}<div class="gapin"><label>最適合的社團：${letterSelect(id, 8)}</label></div>${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.id === "R3") { h += `<div class="passage">${p.passage}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; }); }
    if (p.id === "R4") { h += `<div class="passage">${p.passage}</div><div class="sentlist">${p.sentences.map(s => `<div><b>${s[0]}</b>　${esc(s[1])}</div>`).join("")}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><div class="gapin"><label><span class="qn">${it.n}</span>空格 (${it.n}) 放回句子：${letterSelect(id, 8)}</label></div>${expBox(id, it, correctText(p, it))}</div>`; }); }
    if (p.id === "R5") { h += `<div class="passage">${p.passage}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; }); }
    if (p.id === "R6") { h += `<div class="passage">${p.passage}</div>`; p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><div class="gapin"><label><span class="qn">${it.n}</span>空格 (${it.n})：<input class="gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}"></label></div>${expBox(id, it, correctText(p, it))}</div>`; }); }
    h += `</div>`;
  });
  h += `<div class="card"><p>寫完了嗎？交卷後會立刻看到分數，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subReading">交卷並看詳解</button><button class="ghost" data-go="writing">下一科：Writing →</button></div><p class="small" id="leftReading"></p></div>`;
  box.innerHTML = h; bindInputs(box); bindTimer("reading", R.minutes);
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
  const LS = PET.listening, box = $("#listeningBox"), exam = st.mode === "exam" && !st.done.listening;
  let h = `<div class="paperbar"><h2>Listening　約 30 分鐘・25 題</h2>${timerHtml("listening", LS.minutes)}</div><div class="scorebox"></div>
  <div class="card"><p>${st.done.listening ? "<b>已交卷</b>：現在可以自由重播、對照逐字稿複習。" : ""}目前是<b>${exam ? "正式模式" : "練習模式"}</b>：${exam ? "每段錄音按一次會像正式考試一樣連播兩次，播完不能重播。" : "可以重播、調慢速度，也可以隨時看逐字稿。"}（可在「總覽」切換）</p><p class="small">錄音由瀏覽器的英式英語語音朗讀，請戴耳機或打開喇叭。手機若沒聲音，請關閉靜音模式。</p></div>`;
  LS.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.intro) h += `<p><i>${esc(p.intro)}</i></p>`;
    if (p.script) h += playerHtml(p.id) + `<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(p.script, p.id)}</div>`;
    if (p.id === "L3") h += `<div class="passage">${p.notes}`;
    p.items.forEach(it => {
      const id = "L" + it.n;
      h += `<div class="q" id="q-${id}">`;
      if (it.pics) h += `<span class="qn">${it.n}</span><b>${esc(it.q)}</b>${playerHtml(id)}<div class="pics">${it.pics.map((pc, i) => `<label class="pic"><span class="emo" aria-hidden="true">${pc[0]}</span><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}> <b>${L[i]}</b> ${esc(pc[1])}</label>`).join("")}</div>`;
      else if (it.accept) h += `<div class="gapin"><label><span class="qn">${it.n}</span>${esc(it.label)}</label><input class="gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${it.n}"></div>`;
      else { h += `<span class="qn">${it.n}</span><b>${esc(it.q)}</b>`; if (it.script) h += playerHtml(id); h += radioOpts(id, it.opts); }
      if (it.script) h += `<div class="tscript ${exam ? "hidden" : ""}">${scriptHtml(it.script, id)}</div>`;
      h += expBox(id, it, correctText(p, it)) + `</div>`;
    });
    if (p.id === "L3") h += `</div>`;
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
  return `<div class="rub">${crit.map(c => `<div class="row"><div><b>${esc(c[1])}</b><small>${esc(c[3])}</small><small>${esc(c[2])}</small></div><select data-rub="${prefix}" data-c="${c[0]}"><option value="">自評 0–${max}</option>${PET.writingBands.map(b => `<option value="${b[0]}" ${String(store[c[0]]) === String(b[0]) ? "selected" : ""}>${b[0]} 分｜${esc(b[1].split("：")[0])}</option>`).join("")}</select></div>`).join("")}</div>`;
}
function taskBlock(t) {
  return `<div class="card"><p>${esc(t.promptZh)}</p><b>寫作檢查清單：</b><ul>${t.checklist.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>`;
}
function modelBlock(t) {
  return `<div class="wmodel ${st.done.writing ? "" : "hidden"}"><h4>範文 Model answer（${wc(t.model)} words）</h4><div class="model">${esc(t.model)}</div><h4>中文翻譯</h4><div class="modelzh">${esc(t.modelZh)}</div><h4>好用句型 Useful language</h4><table class="lang">${t.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table></div>`;
}
function renderWriting() {
  const W = PET.writing, box = $("#writingBox"), t1 = W.tasks[0], t2 = W.tasks[1];
  let h = `<div class="paperbar"><h2>Writing　45 分鐘・2 篇</h2>${timerHtml("writing", W.minutes)}</div><div class="scorebox wscore"></div>`;
  h += `<div class="part"><h3>${esc(t1.title)}</h3>${t1.prompt}${strat(t1.strategy)}${taskBlock(t1)}<label>你的 Email<textarea data-w="W1" spellcheck="false" placeholder="Hi Alex, ...">${esc(st.writing.W1)}</textarea></label><div class="wc" id="wc-W1"></div>${modelBlock(t1)}</div>`;
  h += `<div class="part"><h3>${esc(t2.title)}</h3><p class="instrzh">從下面兩題選一題寫。</p><div class="opts">${t2.options.map(o => `<label class="opt"><input type="radio" name="wchoice" value="${o.id}" ${st.writing.choice === o.id ? "checked" : ""}><span>${esc(o.label)}</span></label>`).join("")}</div>`;
  t2.options.forEach(o => { h += `<div class="wopt ${st.writing.choice === o.id ? "" : "hidden"}" data-opt="${o.id}">${o.prompt}${strat(o.strategy)}${taskBlock(o)}<label>你的${o.id === "W2a" ? "文章" : "故事"}<textarea data-w="${o.id}" spellcheck="false">${esc(st.writing[o.id])}</textarea></label><div class="wc" id="wc-${o.id}"></div>${modelBlock(o)}</div>`; });
  h += `</div>`;
  h += `<div class="card"><div class="btnrow"><button class="primary" id="subWriting">${st.done.writing ? "已完成，範文已打開" : "寫完了，看範文與評分表"}</button><button class="ghost" data-go="listening">下一科：Listening →</button></div>
  <div id="wrub" class="${st.done.writing ? "" : "hidden"}"><h3 style="margin-top:14px">對照範文自評（每項 0–5 分，兩篇共 40 分）</h3><p class="small">劍橋用這四項評分。建議請老師或同學一起評；也可以按下方按鈕把作文寄給 Gary 教練批改。</p><h4>Part 1 Email</h4>${rubricHtml("W1", PET.writingCriteria, st.wRub.W1 || {})}<h4>Part 2 ${st.writing.choice === "W2a" ? "Article" : "Story"}</h4>${rubricHtml("W2", PET.writingCriteria, st.wRub.W2 || {})}<div class="btnrow"><button class="ghost" id="wsend">把作文寄給 Gary 教練批改</button></div><p class="small" id="wmsg"></p></div></div>`;
  box.innerHTML = h; bindTimer("writing", W.minutes);
  const upd = id => { const el = $("#wc-" + id); if (el) { const n = wc(st.writing[id]); el.textContent = `目前 ${n} 字${n && n < 80 ? "（建議寫到 100 字左右）" : n > 140 ? "（超過不扣分，但要注意時間和錯誤）" : ""}`; } };
  ["W1", "W2a", "W2b"].forEach(upd);
  box.addEventListener("input", e => { const t = e.target.dataset.w; if (t) { st.writing[t] = e.target.value; save(); upd(t); } });
  box.addEventListener("change", e => {
    if (e.target.name === "wchoice") { st.writing.choice = e.target.value; save(); $$(".wopt", box).forEach(d => d.classList.toggle("hidden", d.dataset.opt !== st.writing.choice)); }
    if (e.target.dataset.rub) { const p = e.target.dataset.rub; st.wRub[p] = st.wRub[p] || {}; st.wRub[p][e.target.dataset.c] = e.target.value; save(); scoreWriting(); }
  });
  $("#subWriting").onclick = () => { st.done.writing = true; save(); markTabs(); $$(".wmodel", box).forEach(m => m.classList.remove("hidden")); $("#wrub").classList.remove("hidden"); $("#subWriting").textContent = "已完成，範文已打開"; scoreWriting(); $("#wrub").scrollIntoView({ behavior: "smooth" }); };
  $("#wsend").onclick = () => { const body = `學生：${st.name || "（未填）"}\n\n【Part 1 Email】\n${st.writing.W1}\n\n【Part 2 ${st.writing.choice === "W2a" ? "Article" : "Story"}】\n${st.writing[st.writing.choice]}`; openGmail(`[劍橋 PET 模擬考 Test 1] 作文批改 - ${st.name || "學生"}`, body, $("#wmsg")); };
  scoreWriting();
}
function scoreWriting() {
  const sb = $(".wscore"); const a = st.wRub.W1 || {}, b = st.wRub.W2 || {};
  const keys = PET.writingCriteria.map(c => c[0]); const filled = keys.every(k => a[k] !== undefined && a[k] !== "") && keys.every(k => b[k] !== undefined && b[k] !== "");
  if (!filled) { if (sb) { sb.style.display = "none"; } return; }
  const raw = keys.reduce((s, k) => s + (+a[k]) + (+b[k]), 0); const sc = toScale("writing", raw);
  st.results.writing = { raw, max: 40, self: true, items: [["W1", a], ["W2", b]].map(([tid, r]) => ({ question_id: tid, task: tid === "W1" ? "Email" : (st.writing.choice === "W2a" ? "Article" : "Story"), words: wc(tid === "W1" ? st.writing.W1 : st.writing[st.writing.choice]), response: tid === "W1" ? st.writing.W1 : st.writing[st.writing.choice], scores: r })), at: new Date().toISOString() };
  save(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Writing 自評：${raw} / 40　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考，正式考試由兩位考官評分。</p>`; }
}

/* ---------- Speaking ---------- */
function svgPhoto(kind) {
  if (kind === "kitchen") return `<svg class="photo" viewBox="0 0 520 320" role="img" aria-label="A family cooking together in a kitchen"><rect width="520" height="320" fill="#fdf3e4"/><rect x="340" y="28" width="150" height="110" fill="#bfe3ff" stroke="#8a6a4a" stroke-width="6"/><circle cx="450" cy="58" r="18" fill="#ffd34d"/><line x1="415" y1="28" x2="415" y2="138" stroke="#8a6a4a" stroke-width="4"/><rect x="20" y="30" width="90" height="60" rx="6" fill="#e9d8bd"/><circle cx="45" cy="60" r="10" fill="#c0504d"/><circle cx="80" cy="60" r="10" fill="#9bbb59"/><g><circle cx="140" cy="88" r="24" fill="#f1c7a3"/><path d="M116 84q24-34 48 0" fill="#3b2a20"/><circle cx="132" cy="88" r="2.5" fill="#333"/><circle cx="148" cy="88" r="2.5" fill="#333"/><path d="M132 98q8 6 16 0" stroke="#7a4a2a" stroke-width="2.5" fill="none"/><rect x="112" y="114" width="56" height="130" rx="20" fill="#2f6fa8"/><line x1="116" y1="140" x2="80" y2="178" stroke="#f1c7a3" stroke-width="10" stroke-linecap="round"/></g><g><circle cx="240" cy="96" r="22" fill="#e8c09a"/><path d="M218 90q22-28 44 0" fill="#ddd"/><circle cx="233" cy="97" r="2.5" fill="#333"/><circle cx="247" cy="97" r="2.5" fill="#333"/><path d="M232 106q8 7 16 0" stroke="#7a4a2a" stroke-width="2.5" fill="none"/><rect x="215" y="120" width="50" height="125" rx="20" fill="#7d5ba6"/></g><g><circle cx="335" cy="112" r="20" fill="#f1c7a3"/><path d="M313 109q22-30 44 0v20h-6v-16q-16-14-32 0v16h-6z" fill="#7a3b1f"/><circle cx="329" cy="113" r="2.3" fill="#333"/><circle cx="341" cy="113" r="2.3" fill="#333"/><rect x="312" y="134" width="46" height="110" rx="18" fill="#e86a92"/><line x1="352" y1="156" x2="380" y2="196" stroke="#f1c7a3" stroke-width="9" stroke-linecap="round"/></g><rect y="205" width="520" height="14" fill="#e8d2b0"/><rect y="219" width="520" height="101" fill="#c99b6d"/><rect x="40" y="240" width="90" height="60" rx="6" fill="#b3895c"/><rect x="180" y="240" width="90" height="60" rx="6" fill="#b3895c"/><rect x="320" y="240" width="90" height="60" rx="6" fill="#b3895c"/><rect x="40" y="168" width="70" height="38" rx="8" fill="#555"/><rect x="34" y="166" width="82" height="8" rx="4" fill="#444"/><path d="M58 158q8-14 0-28M76 158q8-14 0-28M94 158q8-14 0-28" stroke="#bbb" stroke-width="4" fill="none"/><rect x="360" y="194" width="100" height="12" rx="4" fill="#9c6b3d"/><circle cx="385" cy="189" r="9" fill="#e4572e"/><circle cx="408" cy="190" r="8" fill="#5fae4b"/><rect x="422" y="185" width="32" height="8" rx="3" fill="#f28c28"/></svg>`;
  return `<svg class="photo" viewBox="0 0 520 320" role="img" aria-label="Two students studying in a library"><rect width="520" height="320" fill="#eef3f8"/>${[30, 110, 190].map(y => `<rect x="20" y="${y}" width="480" height="8" fill="#8a6a4a"/>` + Array.from({ length: 22 }, (_, i) => `<rect x="${28 + i * 21}" y="${y - 52 + (i % 3) * 6}" width="16" height="${52 - (i % 3) * 6}" fill="${["#c0504d", "#4f81bd", "#9bbb59", "#f79646", "#8064a2"][i % 5]}"/>`).join("")).join("")}<rect x="60" y="230" width="400" height="16" fill="#a0764a"/><rect x="80" y="246" width="12" height="70" fill="#a0764a"/><rect x="428" y="246" width="12" height="70" fill="#a0764a"/><rect x="230" y="196" width="70" height="34" rx="3" fill="#333"/><rect x="222" y="226" width="86" height="6" fill="#666"/><rect x="330" y="214" width="56" height="16" fill="#fff" stroke="#999"/><g><circle cx="160" cy="170" r="22" fill="#f1c7a3"/><path d="M138 166q22-30 44 0" fill="#222"/><rect x="134" y="192" width="54" height="40" rx="14" fill="#2e8b57"/><line x1="185" y1="215" x2="235" y2="222" stroke="#f1c7a3" stroke-width="9" stroke-linecap="round"/></g><g><circle cx="410" cy="168" r="21" fill="#e8b892"/><path d="M388 164q22-30 44 0v26h-6v-22q-16-12-32 0v22h-6z" fill="#5a3015"/><rect x="386" y="190" width="50" height="42" rx="14" fill="#f0a830"/><line x1="388" y1="212" x2="362" y2="218" stroke="#e8b892" stroke-width="9" stroke-linecap="round"/></g></svg>`;
}
let rec = null, chunks = [], recUrl = "";
function renderSpeaking() {
  const S = PET.speaking, box = $("#speakingBox");
  let h = `<div class="paperbar"><h2>Speaking　約 12 分鐘・4 部分</h2><div class="btnrow" style="margin:0"><button class="ghost" id="recBtn">🎙️ 錄下我的回答</button><audio id="recAudio" controls class="hidden"></audio></div></div><div class="scorebox sscore"></div>
  <div class="card"><p>正式考試是兩位考生一組，和兩位考官面對面。建議和同學或家人一起練：一人當考官念題目，一人回答。也可以按 🔊 讓網頁念題目，自己對著手機錄音後重聽。</p><p class="small">錄音只存在這個瀏覽器分頁裡，不會上傳。</p></div>`;
  S.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}<div class="btnrow" style="align-items:center"><span class="timer" id="st-${p.id}">${Math.floor(p.seconds / 60)}:${String(p.seconds % 60).padStart(2, "0")}</span><button class="ghost stimer" data-p="${p.id}" data-s="${p.seconds}">開始計時</button></div>`;
    if (p.questions) h += `<ul class="qlist">${p.questions.map(q => `<li><button class="say" data-say="${esc(q)}" aria-label="念出題目">🔊</button><span>${esc(q)}</span></li>`).join("")}</ul>`;
    if (p.photos) h += p.photos.map((k, i) => `<p><button class="say" data-say="${esc(p.photoQ[i].split("(")[0])}">🔊</button> <b>${esc(p.photoQ[i])}</b></p>${svgPhoto(k)}`).join("") + `<p class="small">（插圖模擬正式考試的彩色照片）</p>`;
    if (p.situation) h += `<div class="notice"><button class="say" data-say="${esc(p.situation)}">🔊</button> ${esc(p.situation)}<p class="small">${esc(p.situationZh)}</p></div><div class="choices">${p.choices.map(c => `<div class="choice"><span aria-hidden="true">${c[0]}</span>${esc(c[1])}<br><small>${esc(c[2])}</small></div>`).join("")}</div><p><b>Which would be the best?</b></p>`;
    h += `<details class="script"><summary>看範例回答與好用句型（中英對照）</summary><div class="dialog">${p.model.map(m => `<p><b>${esc(m[0])}</b><br>${esc(m[1])}<br><span class="small">${esc(m[2])}</span></p>`).join("")}</div>${p.language ? `<table class="lang">${p.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table>` : ""}</details></div>`;
  });
  h += `<div class="card"><h3>口說自評（5 項，每項 0–5 分，換算成 30 分）</h3><p class="small">正式考試由一位考官評前四項、另一位考官給整體分。可以重聽錄音後自評，或請老師評分。</p>${rubricHtml("S", PET.speakingCriteria, st.sRub)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告 →</button></div></div>`;
  box.innerHTML = h;
  box.onclick = e => {
    const s = e.target.closest(".say"); if (s) { if (!TTS.ok) return; TTS.play([["N", s.dataset.say]], 1, 0.9); return; }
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
  const sb = $(".sscore"), keys = PET.speakingCriteria.map(c => c[0]);
  if (!keys.every(k => st.sRub[k] !== undefined && st.sRub[k] !== "")) { if (sb) sb.style.display = "none"; return; }
  const raw25 = keys.reduce((s, k) => s + (+st.sRub[k]), 0), raw = Math.round(raw25 * 30 / 25), sc = toScale("speaking", raw);
  st.results.speaking = { raw, max: 30, self: true, items: keys.map(k => ({ question_id: "S-" + k, criterion: k, score: +st.sRub[k] })), at: new Date().toISOString() };
  st.done.speaking = true; save(); markTabs(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Speaking 自評：${raw} / 30　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考。</p>`; }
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
  const o = overall(); let t = `劍橋 PET（B1 Preliminary）模擬考 Test 1 成績報告\n學生：${st.name || "（未填）"}\n作答編號：${st.attemptId}\n日期：${new Date().toLocaleString("zh-TW")}\n模式：${st.mode === "exam" ? "正式模式" : "練習模式"}\n\n`;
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
  h += `<p class="small">換算依劍橋官方練習測驗對照點估算（例如 Reading 23/32 ≈ 140 分、29/32 ≈ 160 分）。寫作與口說為自評，僅供參考。</p>`;
  const weak = [];
  ["reading", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1]++; if (x.is_correct) by[x.part][0]++; }); Object.entries(by).forEach(([p, v]) => weak.push([p, v[2], v[0], v[1]])); });
  if (weak.length) h += `<h3>各部分正確率</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>答對</th></tr>${weak.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 建議加強" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th><th>Reading</th><th>Writing</th><th>Listening</th><th>Speaking</th><th>平均</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? x.papers[k].scale + `<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>` : "—"}</td>`).join("")}<td>${x.overall ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[劍橋 PET 模擬考 Test 1] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `PET-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const keepName = st.name, keepMode = st.mode; st = blank(); st.name = keepName; st.mode = keepMode; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderReading(); renderWriting(); renderListening(); renderSpeaking(); markTabs(); }
renderAll();
window.__PET_TEST__ = { get st() { return st; }, toScale, grade, reportText, csv };
})();
