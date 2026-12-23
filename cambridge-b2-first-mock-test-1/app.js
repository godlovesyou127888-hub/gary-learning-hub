(() => {
"use strict";
const KEY = "gary_fce_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const TITLE = "劍橋 B2 First（FCE）模擬考 Test 1";
const L = "ABCDEFGH";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const F = window.FCE;
const RUE = F.readingA.concat(F.readingB); // Parts 1–7 in order
const LS = F.listening;

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, writing: { choice: "W2a", W1: "", W2a: "", W2b: "", W2c: "", W2d: "" }, wRub: {}, sRub: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "FCE1-" + Date.now() });
let st = blank(), history = [];
try { const raw = JSON.parse(localStorage.getItem(KEY) || "{}"); if (raw.st) { st = Object.assign(blank(), raw.st); st.writing = Object.assign(blank().writing, st.writing || {}); } if (Array.isArray(raw.history)) history = raw.history; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ st, history })); } catch (e) {} };

/* ---------- tabs ---------- */
function showTab(name) {
  $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  $$(".tab").forEach(t => t.classList.toggle("on", t.id === "tab-" + name));
  if (name === "report") renderReport();
  window.scrollTo({ top: 0 });
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) showTab(b.dataset.tab); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); showTab(g.dataset.go); } });
function markTabs() {
  const doneOf = { reading: st.done.reading, writing: st.done.writing, listening: st.done.listening, speaking: st.done.speaking };
  $$(".tabs button").forEach(b => { b.innerHTML = esc(b.textContent.trim()) + (doneOf[b.dataset.tab] ? "<span class='dot' title='已完成'></span>" : ""); });
}
$("#stuName").value = st.name; $("#mode").value = st.mode;
$("#stuName").addEventListener("input", e => { st.name = e.target.value.trim(); save(); });
$("#mode").addEventListener("change", e => { st.mode = e.target.value; save(); renderListening(); });

/* ---------- helpers ---------- */
const strat = s => s ? `<div class="strategy"><b class="t">高分策略｜Strategy</b><p>${esc(s.en)}</p><p>${esc(s.zh)}</p></div>` : "";
const norm = v => String(v || "").toLowerCase().replace(/[’']/g, "").replace(/[£$.,!?"“”‘;:()]/g, " ").replace(/%/g, " per cent ").replace(/\bpercent\b/g, "per cent").replace(/\s+/g, " ").trim();
function expBox(id, item, correctText) {
  const ev = item.evidence ? `<p class="small"><b>關鍵句 Evidence：</b>“${esc(item.evidence)}”</p>` : "";
  return `<div class="exp" id="exp-${id}"><div class="ans"></div>${ev}<p class="en"><b>English:</b> ${esc(item.en)}</p><p class="zh"><b>中文：</b>${esc(item.zh)}</p>${item.tip ? `<div class="tip"><b>💡 高分策略：</b>${esc(item.tip.en)}<br>${esc(item.tip.zh)}</div>` : ""}<p class="small">正確答案：${esc(correctText)}</p></div>`;
}
function radioOpts(id, opts) { return `<div class="opts">${opts.map((o, i) => `<label class="opt" data-l="${L[i]}"><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}><span><b>${L[i]}</b>　${esc(o)}</span></label>`).join("")}</div>`; }
function letterSelect(id, n, cls = "lsel") { return `<select data-id="${id}" class="${cls}" aria-label="Question ${id.slice(1)}"><option value="">選擇</option>${L.slice(0, n).split("").map(x => `<option ${st.ans[id] === x ? "selected" : ""}>${x}</option>`).join("")}</select>`; }
const gapInput = (id, wide) => `<input class="ingap gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${id.slice(1)}"${wide ? ' style="min-width:260px"' : ""}>`;
function bindInputs(root) {
  root.onchange = e => { const t = e.target; if (t.type === "radio" && t.name) { st.ans[t.name] = t.value; save(); } if (t.classList.contains("lsel")) { st.ans[t.dataset.id] = t.value; save(); } };
  root.oninput = e => { const t = e.target; if (t.classList.contains("gapbox")) { st.ans[t.dataset.id] = t.value; save(); const k = $("#kw-" + t.dataset.id); if (k) { const n = kwtWords(t.value); k.textContent = n ? `目前 ${n} 個字${n > 5 ? "（超過 5 個字會 0 分）" : ""}` : ""; } } };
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
  clearInterval(tick[paper]); if (st.timers[paper]) tick[paper] = setInterval(show, 1000);
  show();
}

/* ---------- marking ---------- */
const PAPER_OF = { R1: "reading", R5: "reading", R6: "reading", R7: "reading", R2: "useofenglish", R3: "useofenglish", R4: "useofenglish" };
const MARKS = { R1: 1, R2: 1, R3: 1, R4: 2, R5: 2, R6: 2, R7: 1 };
function itemsOf(paper) {
  const out = [];
  if (paper === "listening") LS.parts.forEach(p => p.items.forEach(it => out.push({ part: p, it, id: "L" + it.n, max: 1 })));
  else RUE.forEach(p => { if (PAPER_OF[p.id] === paper) p.items.forEach(it => out.push({ part: p, it, id: "R" + it.n, max: MARKS[p.id] })); });
  return out;
}
function kwtWords(v) { return String(v || "").trim().split(/\s+/).filter(Boolean).reduce((s, w) => s + (/[’']/.test(w) ? 2 : 1), 0); }
function kwtCheck(it, v) {
  const n = norm(v), words = kwtWords(v), key = it.key.toLowerCase();
  if (!n) return { marks: 0, note: "" };
  if (!new RegExp("\\b" + key + "\\b").test(n)) return { marks: 0, note: `沒有用到關鍵字 ${it.key}（或改變了它的形式）` };
  if (words < 2 || words > 5) return { marks: 0, note: `字數 ${words} 個，不在 2–5 個之間（縮寫算兩個字）` };
  if (it.accept.some(a => norm(a) === n)) return { marks: 2, note: "" };
  const m = it.halves.filter(h => new RegExp(h).test(n)).length;
  return { marks: m, note: m === 1 ? "部分正確（1 分）" : m === 2 ? "可能是可接受的寫法（請老師確認）" : "" };
}
function marksFor(part, it, v) {
  if (part.id === "R4") return kwtCheck(it, v).marks;
  const ok = it.accept ? it.accept.some(a => norm(a) === norm(v)) : v === it.a;
  return ok ? (MARKS[part.id] || 1) : 0;
}
function correctText(part, it) {
  if (part.id === "R4") return it.show;
  if (it.accept) return it.accept.join(" / ");
  if (it.opts) return it.a + "　" + it.opts[L.indexOf(it.a)];
  if (part.sentences) return it.a + "　" + part.sentences[L.indexOf(it.a)][1];
  if (part.texts) return it.a + "　" + part.texts[L.indexOf(it.a)][1];
  if (part.options) return it.a + "　" + part.options[L.indexOf(it.a)][1];
  return it.a;
}
const shortAns = (part, it) => part.id === "R4" ? it.show : it.accept ? it.accept[0] : it.a;
function grade(paper) {
  const rec = itemsOf(paper).map(({ part, it, id, max }) => {
    const v = st.ans[id] || "", m = marksFor(part, it, v);
    return { question_id: id, part: part.id, skill: (part.title.split("｜")[1] || part.title), prompt: it.q || it.first || (it.before ? it.before + " ___ " + (it.after || "") : "Gap " + it.n), student_answer: v, correct_answer: part.id === "R4" ? it.show : it.accept ? it.accept.join(" / ") : it.a, marks: m, max, is_correct: m === max, plays: paper === "listening" ? (st.plays[playKeyOf(part, it)] || 0) : undefined };
  });
  const raw = rec.reduce((s, r) => s + r.marks, 0), max = rec.reduce((s, r) => s + r.max, 0);
  st.results[paper] = { raw, max, items: rec, at: new Date().toISOString() };
  return st.results[paper];
}
function reveal(papers, box) {
  box.classList.add("show");
  papers.forEach(paper => itemsOf(paper).forEach(({ part, it, id, max }) => {
    const v = st.ans[id] || "", m = marksFor(part, it, v), ok = m === max;
    const ex = $("#exp-" + id, box); if (!ex) return;
    ex.classList.toggle("bad", !ok);
    const note = part.id === "R4" ? kwtCheck(it, v).note : "";
    $(".ans", ex).innerHTML = ok ? `✔ 答對了！你的答案：${esc(v)}${max > 1 ? `（${m} 分）` : ""}` : `${m ? "◐" : "✘"} ${v ? "你的答案：" + esc(v) : "沒有作答"}　→　正確答案：${esc(shortAns(part, it))}${max > 1 ? `　得 ${m} / ${max} 分` : ""}${note ? `<br><span class="small">${esc(note)}</span>` : ""}`;
    $$(`input[name="${id}"]`, box).forEach(inp => { const lab = inp.closest(".opt"); if (!lab) return; lab.classList.toggle("right", inp.value === it.a); lab.classList.toggle("wrong", inp.checked && inp.value !== it.a); });
    $$(`[data-id="${id}"]`, box).forEach(g => { if (g.tagName === "BUTTON") return; g.classList.toggle("right", ok); g.classList.toggle("wrong", !ok); });
  }));
}
function wrongList(r, pre) { const w = r.items.filter(x => !x.is_correct); return w.length ? `<p class="small">答錯或未作答：${w.map(x => `<a href="#q-${x.question_id}">${x.question_id.slice(1)}</a>`).join("、")}</p>` : `<p class="small">全對，太厲害了！</p>`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".redo"); if (!b) return;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "再按一次確認清除"; return; }
  const tab = b.dataset.paper, pre = tab === "reading" ? "R" : "L";
  Object.keys(st.ans).forEach(k => { if (k[0] === pre) delete st.ans[k]; });
  if (tab === "listening") { st.plays = {}; delete st.results.listening; }
  else { delete st.results.reading; delete st.results.useofenglish; }
  delete st.done[tab]; delete st.timers[tab]; st.attemptId = st.attemptId; save(); markTabs();
  tab === "reading" ? renderReading() : renderListening(); window.scrollTo({ top: 0 });
});

/* ---------- scale ---------- */
function toScale(paper, raw) {
  const pts = F.scale[paper];
  for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; if (raw <= x1) return Math.round(y0 + (raw - x0) * (y1 - y0) / (x1 - x0)); }
  return 190;
}
function band(s) { if (s >= 180) return "Grade A｜C1 程度"; if (s >= 173) return "Grade B｜B2"; if (s >= 160) return "Grade C｜B2 合格"; if (s >= 140) return "B1 程度（未達 B2）"; if (s >= 122) return "低於 B1"; return "低於 122（成績不列出）"; }

/* ---------- Reading and Use of English ---------- */
const markGap = (html, fn) => html.replace(/\[\[(\d+)\]\]/g, (_, n) => fn(+n));
function renderReading() {
  const box = $("#readingBox");
  let h = `<div class="paperbar"><h2>Reading and Use of English　75 分鐘・52 題</h2>${timerHtml("reading", 75)}</div><div class="scorebox"></div>`;
  RUE.forEach(p => {
    const scoreLabel = PAPER_OF[p.id] === "reading" ? "Reading" : "Use of English";
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="small">計入 ${scoreLabel}・每題 ${MARKS[p.id]} 分</p><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.id === "R1") {
      h += `<div class="passage"><h4>${esc(p.passageTitle)}</h4>${markGap(p.passage, n => `<span class="gap">(${n}) ______</span>`)}</div>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.id === "R2" || p.id === "R3") {
      h += `<div class="passage"><h4>${esc(p.passageTitle)}</h4>${markGap(p.passage, n => `<span class="gn">(${n})</span>${gapInput("R" + n)}`)}</div>`;
      h += `<details class="script"><summary>這部分的詳解（交卷後顯示對錯）</summary>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${it.stem ? `<b>${esc(it.stem)}</b>` : ""}${expBox(id, it, correctText(p, it))}</div>`; });
      h += `</details>`;
    }
    if (p.id === "R4") {
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${esc(it.first)}<div class="kwt"><span class="key">${esc(it.key)}</span><br>${esc(it.before)} ${gapInput(id, true)} ${esc(it.after)}<div class="small" id="kw-${id}"></div></div>${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.id === "R5") {
      h += `<div class="passage"><h4>${esc(p.passageTitle)}</h4>${p.passage}</div>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; });
    }
    if (p.id === "R6") {
      h += `<div class="passage"><h4>${esc(p.passageTitle)}</h4>${markGap(p.passage, n => `<span class="gn">(${n})</span>${letterSelect("R" + n, 7, "lsel ingap")}`)}</div><div class="sentlist">${p.sentences.map(s => `<div><b>${s[0]}</b>　${esc(s[1])}</div>`).join("")}</div>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q exponly" id="q-${id}"><span class="qn">${it.n}</span><span class="small">空格 (${it.n})</span>${expBox(id, it, correctText(p, it))}</div>`; });
      if (p.extra) h += `<div class="exp" style="border-left-color:#8a5a00"><b>多出來的句子：${esc(p.extra.letter)}</b><p class="en">${esc(p.extra.en)}</p><p class="zh">${esc(p.extra.zh)}</p></div>`;
    }
    if (p.id === "R7") {
      h += `<div class="passage"><h4>${esc(p.passageTitle)}</h4><div class="texts7">${p.texts.map(t => `<div class="t7"><h5>${t[0]}　${esc(t[1])}</h5>${t[2]}</div>`).join("")}</div></div>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${esc(it.q)}<div class="gapin"><label>選擇：${letterSelect(id, p.texts.length)}</label></div>${expBox(id, it, correctText(p, it))}</div>`; });
    }
    h += `</div>`;
  });
  h += `<div class="card"><p>寫完了嗎？交卷後會立刻看到 Reading 和 Use of English 兩個分數，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subReading">交卷並看詳解</button><button class="ghost" data-go="writing">下一科：Writing →</button></div><p class="small" id="leftReading"></p></div>`;
  box.innerHTML = h; box.classList.remove("show"); bindInputs(box); bindTimer("reading", 75);
  $("#subReading").onclick = () => {
    const blankN = itemsOf("reading").concat(itemsOf("useofenglish")).filter(x => !st.ans[x.id]).length, lbl = $("#leftReading");
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    grade("reading"); grade("useofenglish"); st.done.reading = true; save(); markTabs(); archive(); afterReading(box); window.scrollTo({ top: 0 });
  };
  if (st.done.reading) afterReading(box);
}
function afterReading(box) {
  $$("details.script", box).forEach(d => d.open = true);
  reveal(["reading", "useofenglish"], box);
  const r = st.results.reading, u = st.results.useofenglish, sb = $(".scorebox", box);
  if (r && u) sb.innerHTML = `<div class="score">Reading：${r.raw} / ${r.max}　→　劍橋量尺約 ${toScale("reading", r.raw)} 分（${band(toScale("reading", r.raw))}）</div><div class="score">Use of English：${u.raw} / ${u.max}　→　約 ${toScale("useofenglish", u.raw)} 分（${band(toScale("useofenglish", u.raw))}）</div><p class="small">Part 1、5、6、7 算 Reading（Part 5、6 每題 2 分）；Part 2、3、4 算 Use of English（Part 4 每題 2 分，可得部分分數）。Part 4 若系統判 1 分但你覺得寫法也通，請拿給老師確認。</p>${wrongList({ items: r.items.concat(u.items) })}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="reading">清除這科答案重做</button></div>`;
}

/* ---------- audio (mp3 recorded with British voices; browser speech as backup) ---------- */
const TTS = {
  ok: "speechSynthesis" in window, voices: [],
  load() { if (!this.ok) return; const v = speechSynthesis.getVoices(); this.voices = v.filter(x => /^en[-_]GB/i.test(x.lang)); if (!this.voices.length) this.voices = v.filter(x => /^en/i.test(x.lang)); },
  pick(sp) { const v = this.voices; if (!v.length) return null; return sp[0] === "M" ? (v.find(x => /\bmale|daniel|arthur|george|ryan|oliver|thomas/i.test(x.name)) || v[v.length > 1 ? 1 : 0]) : v[0]; },
  say(sp, text, rate) { return new Promise(res => { const u = new SpeechSynthesisUtterance(text); const vo = this.pick(sp); if (vo) u.voice = vo; u.lang = vo ? vo.lang : "en-GB"; u.rate = rate; u.pitch = sp[0] === "M" && this.pick("M") === this.pick("F") ? 0.8 : 1; u.onend = u.onerror = () => res(); speechSynthesis.speak(u); setTimeout(res, 60000); }); }
};
if (TTS.ok) { TTS.load(); speechSynthesis.onvoiceschanged = () => TTS.load(); }
const Player = {
  audio: new Audio(), token: 0,
  stop() { this.token++; this.audio.pause(); if (TTS.ok) speechSynthesis.cancel(); },
  playFile(src, rate, tok) {
    return new Promise((res, rej) => {
      const a = this.audio; a.src = src; a.playbackRate = rate; a.preservesPitch = true;
      a.onended = () => res(); a.onerror = () => rej(new Error("audio"));
      a.play().catch(rej);
    });
  },
  async speakLines(lines, rate, tok) { for (const [sp, t] of lines) { if (tok !== this.token) return; await TTS.say(sp, t, rate); } },
  async run(clips, times, rate, onStatus) {
    this.stop(); const tok = ++this.token;
    for (let t = 1; t <= times; t++) {
      for (let i = 0; i < clips.length; i++) {
        if (tok !== this.token) return;
        onStatus(`播放中…${times > 1 ? `（第 ${t} 次，共 ${times} 次）` : ""}${clips.length > 1 ? `　${clips[i].label}` : ""}`);
        try { await this.playFile(clips[i].src, rate, tok); }
        catch (e) { if (tok !== this.token) return; if (!TTS.ok) { onStatus("音檔無法播放，請在練習模式看逐字稿。"); return; } onStatus("音檔載入失敗，改用瀏覽器語音朗讀…"); await this.speakLines(clips[i].lines, rate, tok); }
        if (clips.length > 1 && i < clips.length - 1) await new Promise(r => setTimeout(r, 1500));
      }
      if (t < times && tok === this.token) { onStatus("第一次播完，5 秒後再播一次…"); await new Promise(r => setTimeout(r, 5000)); }
    }
    if (tok === this.token) onStatus("播放完畢");
  }
};
const playKeyOf = (part, it) => part.script ? part.id : part.id === "L3" ? "L3" : "L1-" + it.n;
function clipsFor(key) {
  const P = id => LS.parts.find(p => p.id === id);
  if (key === "L2" || key === "L4") return [{ src: `audio/${key}.mp3`, lines: P(key).script, label: "" }];
  if (key === "L3") return P("L3").items.map(it => ({ src: `audio/L3-${it.n}.mp3`, lines: it.script, label: it.speaker }));
  if (key.startsWith("L3-")) { const it = P("L3").items.find(i => "L3-" + i.n === key); return [{ src: `audio/${key}.mp3`, lines: it.script, label: it.speaker }]; }
  const it = P("L1").items.find(i => "L1-" + i.n === key); return [{ src: `audio/${key}.mp3`, lines: it.script, label: "" }];
}
function playerHtml(key, label) {
  const exam = st.mode === "exam" && !st.done.listening, used = st.plays[key] || 0;
  return `<div class="play" data-key="${key}"><button class="primary pbtn" ${exam && used ? "disabled" : ""}>${exam ? (used ? "已播放（正式模式不能重播）" : `▶ ${label || "播放錄音"}（會連播兩次）`) : `▶ ${label || "播放錄音"}`}</button>${exam ? "" : `<select class="rate" aria-label="語速"><option value="1">正常速度</option><option value="0.85">稍慢</option><option value="0.75">慢速</option></select><button class="ghost sbtn">■ 停止</button>`}<span class="status">${used ? `已播放 ${used} 次` : ""}</span></div>`;
}
const spName = sp => ({ M: "Man", F: "Woman", M2: "Man 2", F2: "Woman 2", N: "" }[sp] ?? sp);
function scriptHtml(lines, label) { return `<details class="script"><summary>${label || "逐字稿 Transcript"}</summary>${lines.map(([sp, t]) => `<p class="line"><b>${spName(sp)}${sp === "N" ? "" : ":"}</b> ${esc(t)}</p>`).join("")}</details>`; }

/* ---------- Listening ---------- */
function renderListening() {
  const box = $("#listeningBox"), exam = st.mode === "exam" && !st.done.listening, hid = exam ? "hidden" : "";
  let h = `<div class="paperbar"><h2>Listening　約 40 分鐘・30 題</h2>${timerHtml("listening", LS.minutes)}</div><div class="scorebox"></div>
  <div class="card"><p>${st.done.listening ? "<b>已交卷</b>：現在可以自由重播、對照逐字稿複習。" : ""}目前是<b>${exam ? "正式模式" : "練習模式"}</b>：${exam ? "每段錄音按一次會像正式考試一樣連播兩次，播完不能重播。" : "可以重播、調慢速度，也可以隨時看逐字稿。"}（可在「總覽」切換）</p><p class="small">錄音是英式英語語音，請戴耳機或打開喇叭。手機沒有聲音時，請關閉靜音模式。</p></div>`;
  LS.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.id === "L1") p.items.forEach(it => { const id = "L" + it.n, key = "L1-" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><span class="ctx">${esc(it.context)}</span><br><b>${esc(it.q)}</b>${playerHtml(key)}${radioOpts(id, it.opts)}<div class="tscript ${hid}">${scriptHtml(it.script)}</div>${expBox(id, it, correctText(p, it))}</div>`; });
    if (p.id === "L2") {
      h += playerHtml("L2") + `<div class="tscript ${hid}">${scriptHtml(p.script)}</div><div class="passage"><h4>${esc(p.notesTitle || "")}</h4>`;
      p.items.forEach(it => { const id = "L" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${esc(it.before)} ${gapInput(id)} ${esc(it.after || "")}${expBox(id, it, correctText(p, it))}</div>`; });
      h += `</div>`;
    }
    if (p.id === "L3") {
      h += playerHtml("L3", "播放 Part 3 全部五位說話者") + `<div class="optlist">${p.options.map(o => `<div><b>${o[0]}</b>　${esc(o[1])}</div>`).join("")}</div>`;
      p.items.forEach(it => { const id = "L" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.speaker)}</b>　${letterSelect(id, 8, "lsel ingap")}${exam ? "" : playerHtml("L3-" + it.n, "只聽 " + it.speaker)}<div class="tscript ${hid}">${scriptHtml(it.script)}</div>${expBox(id, it, correctText(p, it))}</div>`; });
      if (p.extras) h += `<div class="exp" style="border-left-color:#8a5a00"><b>沒用到的選項</b><p class="en">${esc(p.extras.en)}</p><p class="zh">${esc(p.extras.zh)}</p></div>`;
    }
    if (p.id === "L4") {
      h += playerHtml("L4") + `<div class="tscript ${hid}">${scriptHtml(p.script)}</div>`;
      p.items.forEach(it => { const id = "L" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radioOpts(id, it.opts)}${expBox(id, it, correctText(p, it))}</div>`; });
    }
    h += `</div>`;
  });
  h += `<div class="card"><p>交卷後會看到分數、逐字稿，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="subListening">交卷並看詳解</button><button class="ghost" data-go="speaking">下一科：Speaking →</button></div><p class="small" id="leftListening"></p></div>`;
  box.innerHTML = h; box.classList.remove("show"); bindInputs(box); bindTimer("listening", LS.minutes);
  box.onclick = e => {
    const pb = e.target.closest(".pbtn"), sb = e.target.closest(".sbtn"); if (!pb && !sb) return;
    const w = e.target.closest(".play"), key = w.dataset.key, status = $(".status", w);
    if (sb) { Player.stop(); status.textContent = "已停止"; return; }
    const examNow = st.mode === "exam" && !st.done.listening;
    if (examNow && (st.plays[key] || 0) > 0) return;
    st.plays[key] = (st.plays[key] || 0) + (examNow ? 2 : 1); save();
    if (examNow) { pb.disabled = true; pb.textContent = "播放中（正式模式不能重播）"; }
    const rate = examNow ? 1 : parseFloat(($(".rate", w) || {}).value || 1);
    $$(".play .status", box).forEach(s => { if (s !== status && /播放中/.test(s.textContent)) s.textContent = "已停止"; });
    Player.run(clipsFor(key), examNow ? 2 : 1, rate, s => { status.textContent = s; if (s === "播放完畢" && examNow) pb.textContent = "已播放（正式模式不能重播）"; });
  };
  $("#subListening").onclick = () => {
    const blankN = itemsOf("listening").filter(x => !st.ans[x.id]).length, lbl = $("#leftListening");
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    Player.stop(); grade("listening"); st.done.listening = true; save(); markTabs(); archive(); renderListening(); window.scrollTo({ top: 0 });
  };
  if (st.done.listening) {
    $$(".tscript", box).forEach(t => t.classList.remove("hidden"));
    reveal(["listening"], box);
    const r = st.results.listening, sc = toScale("listening", r.raw);
    $(".scorebox", box).innerHTML = `<div class="score">Listening：${r.raw} / ${r.max}　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">下面每題都有逐字稿、中英對照詳解和高分策略，紅色是答錯的題目。</p>${wrongList(r)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="listening">清除這科答案重做</button></div>`;
  }
}

/* ---------- Writing ---------- */
const wc = t => (String(t).trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
function rubricHtml(prefix, store) {
  return `<div class="rub">${F.writingCriteria.map(c => `<div class="row"><div><b>${esc(c[1])}</b><small>${esc(c[3])}</small><small>${esc(c[2])}</small></div><select data-rub="${prefix}" data-c="${c[0]}" aria-label="${esc(c[1])}"><option value="">自評 0–5</option>${F.writingBands.map(b => `<option value="${b[0]}" ${String(store[c[0]]) === String(b[0]) ? "selected" : ""}>${b[0]} 分｜${esc(b[1].split("：")[0])}</option>`).join("")}</select></div>`).join("")}</div>`;
}
const taskBlock = t => `<div class="card"><p>${esc(t.promptZh)}</p><b>寫作檢查清單：</b><ul>${t.checklist.map(c => `<li>${esc(c)}</li>`).join("")}</ul></div>`;
const modelBlock = t => `<div class="wmodel ${st.done.writing ? "" : "hidden"}"><h4>範文 Model answer（${wc(t.model)} words）</h4><div class="model">${esc(t.model)}</div><h4>中文翻譯</h4><div class="modelzh" style="white-space:pre-wrap">${esc(t.modelZh)}</div><h4>好用句型 Useful language</h4><table class="lang">${t.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table></div>`;
const typeOf = id => (F.writing.part2.find(o => o.id === id) || {}).type || "";
function renderWriting() {
  const W = F.writing, box = $("#writingBox"), t1 = W.part1;
  let h = `<div class="paperbar"><h2>Writing　80 分鐘・2 篇</h2>${timerHtml("writing", W.minutes)}</div><div class="scorebox wscore"></div>`;
  h += `<div class="part"><h3>${esc(t1.title)}</h3>${t1.prompt}${strat(t1.strategy)}${taskBlock(t1)}<label>你的 Essay<textarea data-w="W1" spellcheck="false">${esc(st.writing.W1)}</textarea></label><div class="wc" id="wc-W1"></div>${modelBlock(t1)}</div>`;
  h += `<div class="part"><h3>Part 2｜選一題寫（140–190 字）</h3><p class="instrzh">正式考試是三題選一題（B2 First 另有一題指定讀本題，這裡不考）。這裡多給一題，四種文體都能練。</p><div class="opts">${W.part2.map(o => `<label class="opt"><input type="radio" name="wchoice" value="${o.id}" ${st.writing.choice === o.id ? "checked" : ""}><span>${esc(o.label)}</span></label>`).join("")}</div>`;
  W.part2.forEach(o => { h += `<div class="wopt ${st.writing.choice === o.id ? "" : "hidden"}" data-opt="${o.id}">${o.prompt}${strat(o.strategy)}${taskBlock(o)}<label>你的 ${esc(o.type)}<textarea data-w="${o.id}" spellcheck="false">${esc(st.writing[o.id])}</textarea></label><div class="wc" id="wc-${o.id}"></div>${modelBlock(o)}</div>`; });
  h += `</div><div class="card"><div class="btnrow"><button class="primary" id="subWriting">${st.done.writing ? "已完成，範文已打開" : "寫完了，看範文與評分表"}</button><button class="ghost" data-go="listening">下一科：Listening →</button></div>
  <div id="wrub" class="${st.done.writing ? "" : "hidden"}"><h3 style="margin-top:14px">對照範文自評（每項 0–5 分，兩篇共 40 分）</h3><p class="small">劍橋用這四項評分，B2 First 的「3 分」就是達到 B2 標準。建議請老師或同學一起評，也可以把作文寄給 Gary 教練批改。</p><h4>Part 1 Essay</h4>${rubricHtml("W1", st.wRub.W1 || {})}<h4 id="w2h">Part 2 ${esc(typeOf(st.writing.choice))}</h4>${rubricHtml("W2", st.wRub.W2 || {})}<div class="btnrow"><button class="ghost" id="wsend">把作文寄給 Gary 教練批改</button></div><p class="small" id="wmsg"></p></div></div>`;
  box.innerHTML = h; bindTimer("writing", W.minutes);
  const upd = id => { const el = $("#wc-" + id); if (el) { const n = wc(st.writing[id]); el.textContent = n ? `目前 ${n} 字${n < 140 ? "（要求 140–190 字）" : n > 190 ? "（超過 190 字，注意時間和錯誤）" : "（字數剛好）"}` : ""; } };
  ["W1"].concat(W.part2.map(o => o.id)).forEach(upd);
  box.oninput = e => { const t = e.target.dataset.w; if (t) { st.writing[t] = e.target.value; save(); upd(t); } };
  box.onchange = e => {
    if (e.target.name === "wchoice") { st.writing.choice = e.target.value; save(); $$(".wopt", box).forEach(d => d.classList.toggle("hidden", d.dataset.opt !== st.writing.choice)); $("#w2h").textContent = "Part 2 " + typeOf(st.writing.choice); }
    if (e.target.dataset.rub) { const p = e.target.dataset.rub; st.wRub[p] = st.wRub[p] || {}; st.wRub[p][e.target.dataset.c] = e.target.value; save(); scoreWriting(); }
  };
  $("#subWriting").onclick = () => { st.done.writing = true; save(); markTabs(); $$(".wmodel", box).forEach(m => m.classList.remove("hidden")); $("#wrub").classList.remove("hidden"); $("#subWriting").textContent = "已完成，範文已打開"; scoreWriting(); $("#wrub").scrollIntoView({ behavior: "smooth" }); };
  $("#wsend").onclick = () => openGmail(`[${TITLE}] 作文批改 - ${st.name || "學生"}`, `學生：${st.name || "（未填）"}\n\n【Part 1 Essay】（${wc(st.writing.W1)} words）\n${st.writing.W1}\n\n【Part 2 ${typeOf(st.writing.choice)}】（${wc(st.writing[st.writing.choice])} words）\n${st.writing[st.writing.choice]}`, $("#wmsg"));
  scoreWriting();
}
function scoreWriting() {
  const sb = $(".wscore"), a = st.wRub.W1 || {}, b = st.wRub.W2 || {}, keys = F.writingCriteria.map(c => c[0]);
  const filled = keys.every(k => a[k] !== undefined && a[k] !== "") && keys.every(k => b[k] !== undefined && b[k] !== "");
  if (!filled) { if (sb) sb.style.display = "none"; return; }
  const raw = keys.reduce((s, k) => s + (+a[k]) + (+b[k]), 0), sc = toScale("writing", raw);
  st.results.writing = { raw, max: 40, self: true, items: [["W1", a], ["W2", b]].map(([tid, r]) => { const txt = tid === "W1" ? st.writing.W1 : st.writing[st.writing.choice]; return { question_id: tid, task: tid === "W1" ? "Essay" : typeOf(st.writing.choice), words: wc(txt), response: txt, scores: r }; }), at: new Date().toISOString() };
  save(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Writing 自評：${raw} / 40　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考，正式考試由考官評分。</p>`; }
}

/* ---------- Speaking ---------- */
function svgPhoto(kind) {
  const P = {
    market: { alt: "A woman buying vegetables at a busy outdoor street market", body: `<rect width="520" height="320" fill="#e8f4ff"/><rect y="230" width="520" height="90" fill="#c9b79c"/><polygon points="30,80 250,80 230,40 50,40" fill="#d9534f"/><polygon points="270,80 490,80 470,40 290,40" fill="#3b8f5a"/>${[60, 100, 140, 180, 220].map((x, i) => `<rect x="${x - 20}" y="40" width="20" height="40" fill="#fff" opacity="${i % 2 ? 0.35 : 0}"/>`).join("")}<rect x="40" y="80" width="200" height="110" fill="#a0764a"/><rect x="280" y="80" width="200" height="110" fill="#a0764a"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${60 + (i % 5) * 40}" cy="${108 + Math.floor(i / 5) * 32}" r="14" fill="${["#e74c3c", "#f39c12", "#27ae60", "#8e44ad", "#e67e22"][i % 5]}"/>`).join("")}${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${300 + (i % 5) * 40}" cy="${108 + Math.floor(i / 5) * 32}" rx="16" ry="11" fill="${["#2ecc71", "#c0392b", "#f1c40f", "#16a085", "#d35400"][i % 5]}"/>`).join("")}<g><circle cx="150" cy="200" r="22" fill="#f1c9a5"/><path d="M128 198 q22 -40 44 0" fill="#5a3825"/><rect x="128" y="222" width="44" height="70" rx="14" fill="#2c7fb8"/><rect x="170" y="240" width="34" height="26" rx="4" fill="#d4a373"/></g><g><circle cx="360" cy="206" r="20" fill="#d9a877"/><rect x="340" y="226" width="40" height="64" rx="12" fill="#7f8c8d"/><rect x="335" y="226" width="50" height="10" fill="#ecf0f1"/></g><text x="260" y="312" font-size="16" text-anchor="middle" fill="#5b6b7d">Photo 1</text>` },
    online: { alt: "A man on a sofa ordering something online with a laptop", body: `<rect width="520" height="320" fill="#f6efe6"/><rect x="330" y="30" width="150" height="110" fill="#bfe3ff" stroke="#8a6a4a" stroke-width="6"/><line x1="405" y1="30" x2="405" y2="140" stroke="#8a6a4a" stroke-width="4"/><rect x="40" y="170" width="300" height="90" rx="22" fill="#6c5b7b"/><rect x="40" y="140" width="300" height="50" rx="20" fill="#7d6b8d"/><rect x="60" y="260" width="16" height="30" fill="#4a3b55"/><rect x="304" y="260" width="16" height="30" fill="#4a3b55"/><g><circle cx="170" cy="120" r="24" fill="#e0b48f"/><path d="M146 116 q24 -36 48 0" fill="#2d2d2d"/><rect x="146" y="144" width="48" height="60" rx="14" fill="#e67e22"/></g><rect x="190" y="180" width="80" height="6" fill="#555"/><polygon points="196,180 264,180 256,130 204,130" fill="#34495e"/><rect x="210" y="138" width="38" height="30" fill="#5dade2"/><rect x="214" y="144" width="12" height="10" fill="#fff"/><rect x="230" y="144" width="14" height="4" fill="#fff"/><rect x="230" y="152" width="10" height="4" fill="#f1c40f"/><rect x="370" y="220" width="70" height="50" fill="#c8a97e" stroke="#8a6a4a" stroke-width="3"/><line x1="370" y1="236" x2="440" y2="236" stroke="#8a6a4a" stroke-width="3"/><text x="260" y="312" font-size="16" text-anchor="middle" fill="#5b6b7d">Photo 2</text>` },
    cycling: { alt: "Two friends cycling on a country road on a sunny day", body: `<rect width="520" height="320" fill="#cfeaff"/><circle cx="450" cy="60" r="30" fill="#ffd34d"/><path d="M0 190 Q130 120 260 180 T520 170 V320 H0Z" fill="#8bc66a"/><path d="M0 240 Q260 200 520 250 V320 H0Z" fill="#6aa84f"/><path d="M0 290 Q260 250 520 280 L520 300 Q260 270 0 310Z" fill="#9e9e9e"/>${[[150, 250], [320, 240]].map(([x, y], i) => `<g><circle cx="${x - 28}" cy="${y + 20}" r="20" fill="none" stroke="#333" stroke-width="5"/><circle cx="${x + 30}" cy="${y + 20}" r="20" fill="none" stroke="#333" stroke-width="5"/><path d="M${x - 28} ${y + 20} L${x} ${y - 6} L${x + 30} ${y + 20} M${x} ${y - 6} L${x - 8} ${y - 20}" stroke="${i ? "#c0392b" : "#2980b9"}" stroke-width="5" fill="none"/><rect x="${x - 10}" y="${y - 60}" width="22" height="40" rx="8" fill="${i ? "#f39c12" : "#16a085"}"/><circle cx="${x + 2}" cy="${y - 72}" r="13" fill="#f1c9a5"/><path d="M${x - 12} ${y - 76} q14 -18 28 0" fill="${i ? "#e74c3c" : "#2c3e50"}"/></g>`).join("")}<text x="260" y="314" font-size="16" text-anchor="middle" fill="#fff">Photo 1</text>` },
    gym: { alt: "People exercising on running machines in a busy indoor gym", body: `<rect width="520" height="320" fill="#eceff3"/><rect y="250" width="520" height="70" fill="#b0b8c4"/><rect x="20" y="20" width="480" height="60" fill="#dfe6ee"/>${[60, 180, 300, 420].map(x => `<rect x="${x - 30}" y="30" width="60" height="40" fill="#bfe3ff"/>`).join("")}${[110, 260, 410].map((x, i) => `<g><rect x="${x - 60}" y="236" width="120" height="16" rx="6" fill="#2d3436"/><rect x="${x + 40}" y="150" width="10" height="90" fill="#2d3436"/><rect x="${x + 26}" y="146" width="38" height="16" rx="4" fill="#636e72"/><rect x="${x - 12}" y="150" width="26" height="50" rx="10" fill="${["#e84393", "#0984e3", "#00b894"][i]}"/><circle cx="${x + 1}" cy="138" r="14" fill="${["#f1c9a5", "#c68b59", "#e0b48f"][i]}"/><path d="M${x - 6} 200 l-14 34 M${x + 8} 200 l12 34" stroke="#2d3436" stroke-width="7"/><path d="M${x - 10} 160 l-14 22 M${x + 12} 160 l18 14" stroke="${["#f1c9a5", "#c68b59", "#e0b48f"][i]}" stroke-width="6"/></g>`).join("")}<text x="260" y="312" font-size="16" text-anchor="middle" fill="#5b6b7d">Photo 2</text>` }
  }[kind];
  return `<svg class="photo" viewBox="0 0 520 320" role="img" aria-label="${esc(P.alt)}">${P.body}</svg>`;
}
let rec = null, chunks = [], recUrl = "";
const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="念出題目">🔊</button>`;
function renderSpeaking() {
  const S = F.speaking, box = $("#speakingBox");
  let h = `<div class="paperbar"><h2>Speaking　約 14 分鐘・4 部分</h2><div class="btnrow" style="margin:0"><button class="ghost" id="recBtn">🎙️ 錄下我的回答</button><audio id="recAudio" controls class="hidden"></audio></div></div><div class="scorebox sscore"></div>
  <div class="card"><p>正式考試是兩位考生一組，面對兩位考官（一位主考官提問、一位評分）。建議和同學或家人一起練：一人當考官念題目，一人回答。也可以按 🔊 讓網頁念題目，自己錄音後重聽。</p><p class="small">錄音只存在這個瀏覽器分頁裡，不會上傳。</p></div>`;
  S.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}<div class="btnrow" style="align-items:center"><span class="timer" id="st-${p.id}">${Math.floor(p.seconds / 60)}:${String(p.seconds % 60).padStart(2, "0")}</span><button class="ghost stimer" data-p="${p.id}" data-s="${p.seconds}">開始計時</button></div>`;
    if (p.questions) h += `<ul class="qlist">${p.questions.map(q => `<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join("")}</ul>`;
    if (p.sets) p.sets.forEach(s => { h += `<div class="card"><h4>${esc(s.who)}</h4><p>${sayBtn(s.q)} <b>${esc(s.q)}</b></p>${s.photos.map(svgPhoto).join("")}<p class="small">（插圖模擬正式考試的彩色照片）</p><p>${sayBtn(s.follow.split(": ")[1].replace(/\s*\(.*\)/, ""))} ${esc(s.follow)}<br><span class="small">${esc(s.followZh)}</span></p></div>`; });
    if (p.central) h += `<div class="mmap"><div class="center">${sayBtn(p.central)}　${esc(p.central)}</div></div><div class="choices">${p.prompts.map(c => `<div class="choice"><span aria-hidden="true">${c[0]}</span>${esc(c[1])}<br><small>${esc(c[2])}</small></div>`).join("")}</div><p>${sayBtn(p.decision)} <b>${esc(p.decision)}</b><br><span class="small">${esc(p.decisionZh)}</span></p>`;
    h += `<details class="script"><summary>看範例回答與好用句型（中英對照）</summary><div class="dialog">${p.model.map(m => `<p><b>${esc(m[0])}</b><br>${esc(m[1])}<br><span class="small">${esc(m[2])}</span></p>`).join("")}</div>${p.language ? `<table class="lang">${p.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table>` : ""}</details></div>`;
  });
  h += `<div class="card"><h3>口說自評（5 項，每項 0–5 分，換算成 60 分）</h3><p class="small">正式考試由評分考官評前四項、主考官評整體表現。B2 First 的「3 分」就是達到 B2 標準。</p><div class="rub">${F.speakingCriteria.map(c => `<div class="row"><div><b>${esc(c[1])}</b><small>${esc(c[3])}</small><small>${esc(c[2])}</small></div><select data-srub="${c[0]}" aria-label="${esc(c[1])}"><option value="">自評 0–5</option>${[5, 4, 3, 2, 1, 0].map(v => `<option value="${v}" ${String(st.sRub[c[0]]) === String(v) ? "selected" : ""}>${v} 分</option>`).join("")}</select></div>`).join("")}</div></div>`;
  box.innerHTML = h;
  box.onchange = e => { const c = e.target.dataset.srub; if (c) { st.sRub[c] = e.target.value; save(); scoreSpeaking(); } };
  box.onclick = e => {
    const s = e.target.closest(".say"); if (s) { Player.stop(); if (TTS.ok) TTS.say("F", s.dataset.say, 0.95); return; }
    const t = e.target.closest(".stimer"); if (t) {
      const id = t.dataset.p, secs = +t.dataset.s, el = $("#st-" + id), end = Date.now() + secs * 1000; clearInterval(tick["s" + id]);
      tick["s" + id] = setInterval(() => { const left = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); el.classList.toggle("warn", left <= 10); if (!left) { clearInterval(tick["s" + id]); el.textContent = "時間到！"; } }, 250);
      t.textContent = "重新計時";
    }
  };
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
  const sb = $(".sscore"), keys = F.speakingCriteria.map(c => c[0]);
  if (!keys.every(k => st.sRub[k] !== undefined && st.sRub[k] !== "")) { if (sb) sb.style.display = "none"; return; }
  const raw25 = keys.reduce((s, k) => s + (+st.sRub[k]), 0), raw = Math.round(raw25 * 60 / 25), sc = toScale("speaking", raw);
  st.results.speaking = { raw, max: 60, self: true, items: keys.map(k => ({ question_id: "S-" + k, criterion: k, score: +st.sRub[k] })), at: new Date().toISOString() };
  st.done.speaking = true; save(); markTabs(); archive();
  if (sb) { sb.style.display = "block"; sb.innerHTML = `<div class="score">Speaking 自評：${raw} / 60　→　劍橋量尺約 ${sc} 分（${band(sc)}）</div><p class="small">自評分數僅供參考。</p>`; }
}

/* ---------- report & history ---------- */
const PAPERS = [["reading", "Reading 閱讀"], ["useofenglish", "Use of English 語言運用"], ["writing", "Writing 寫作"], ["listening", "Listening 聽力"], ["speaking", "Speaking 口說"]];
function overall() { const got = PAPERS.filter(([k]) => st.results[k]); if (!got.length) return null; const avg = Math.round(got.reduce((s, [k]) => s + toScale(k, st.results[k].raw), 0) / got.length); return { avg, n: got.length }; }
function archive() {
  const o = overall(), entry = { id: st.attemptId, name: st.name, mode: st.mode, at: new Date().toISOString(), overall: o ? o.avg : null, papers: {} };
  PAPERS.forEach(([k]) => { if (st.results[k]) entry.papers[k] = { raw: st.results[k].raw, max: st.results[k].max, scale: toScale(k, st.results[k].raw), items: st.results[k].items }; });
  const i = history.findIndex(h => h.id === st.attemptId); if (i >= 0) history[i] = entry; else history.unshift(entry);
  history = history.slice(0, 30); save();
}
function reportText() {
  const o = overall(); let t = `${TITLE} 成績報告\n學生：${st.name || "（未填）"}\n作答編號：${st.attemptId}\n日期：${new Date().toLocaleString("zh-TW")}\n模式：${st.mode === "exam" ? "正式模式" : "練習模式"}\n\n`;
  PAPERS.forEach(([k, n]) => { const r = st.results[k]; t += r ? `${n}：${r.raw}/${r.max}，量尺約 ${toScale(k, r.raw)}${r.self ? "（自評）" : ""}\n` : `${n}：尚未完成\n`; });
  if (o) t += `\n${o.n === 5 ? "總分" : "已完成科目平均"}：約 ${o.avg}（${band(o.avg)}）\n`;
  ["reading", "useofenglish", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; t += `\n【${k === "reading" ? "Reading" : k === "listening" ? "Listening" : "Use of English"} 逐題作答】\n`; r.items.forEach(x => { t += `${x.question_id}｜${x.skill}｜你的答案：${x.student_answer || "（空白）"}｜正確：${x.correct_answer}｜${x.marks}/${x.max}${x.plays !== undefined ? "｜播放 " + x.plays + " 次" : ""}\n`; }); });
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
  const rows = [["attempt_id", "student", "paper", "question_id", "part", "skill", "prompt", "student_answer", "correct_answer", "marks", "max", "plays"]];
  ["reading", "useofenglish", "listening"].forEach(k => { const r = st.results[k]; if (r) r.items.forEach(x => rows.push([st.attemptId, st.name, k, x.question_id, x.part, x.skill, x.prompt, x.student_answer, x.correct_answer, x.marks, x.max, x.plays ?? ""])); });
  return "\ufeff" + rows.map(r => r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
}
function renderReport() {
  const box = $("#reportBox"), o = overall();
  let h = `<div class="card"><h2>成績報告｜${esc(st.name || "（請到總覽填名字）")}</h2><div class="reportgrid">${PAPERS.map(([k, n]) => { const r = st.results[k]; return `<div class="rcell">${n}<b>${r ? toScale(k, r.raw) : "—"}</b><span class="small">${r ? `${r.raw} / ${r.max}${r.self ? "（自評）" : ""}` : "尚未完成"}</span></div>`; }).join("")}</div>`;
  h += o ? `<p style="margin-top:14px">${o.n === 5 ? "總分" : `已完成 ${o.n} 科的平均`}：<span class="big">${o.avg}</span>　<span class="grade">${band(o.avg)}</span></p>` : `<p>還沒有完成任何一科。先從 <a href="#" data-go="reading">Reading and Use of English</a> 開始吧！</p>`;
  h += `<p class="small">換算依劍橋官方 B2 First 練習測驗對照點估算（例如 Reading 24/42 ≈ 160、Listening 18/30 ≈ 160）。總分是五科量尺分數的平均。寫作與口說為自評，僅供參考。</p>`;
  const rows = [];
  ["reading", "useofenglish", "listening"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1] += x.max; by[x.part][0] += x.marks; }); Object.entries(by).forEach(([p, v]) => rows.push([p, v[2], v[0], v[1]])); });
  if (rows.length) h += `<h3>各部分得分</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>得分</th></tr>${rows.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 建議加強" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th>${PAPERS.map(([, n]) => `<th>${n.split(" ")[0]}${n.includes("Use") ? " of English" : ""}</th>`).join("")}<th>平均</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? x.papers[k].scale + `<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>` : "—"}</td>`).join("")}<td>${x.overall ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[${TITLE}] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `FCE-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const keepName = st.name, keepMode = st.mode; st = blank(); st.name = keepName; st.mode = keepMode; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderReading(); renderWriting(); renderListening(); renderSpeaking(); markTabs(); }
renderAll();
window.__FCE_TEST__ = { get st() { return st; }, toScale, grade, kwtCheck, reportText, csv, clipsFor };
})();
