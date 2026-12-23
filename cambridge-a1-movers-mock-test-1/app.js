(() => {
"use strict";
const KEY = "gary_movers_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const L = "ABCDEFGH";
const A = window.MOVERS_ART;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, colours: { umbrella: "yellow" }, self: {}, sRub: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "MOV1-" + Date.now() });
let st = blank(), history = [];
try { const raw = JSON.parse(localStorage.getItem(KEY) || "{}"); if (raw.st) st = Object.assign(blank(), raw.st); if (Array.isArray(raw.history)) history = raw.history; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ st, history })); } catch (e) {} };

/* ---------- tabs ---------- */
function showTab(name) {
  $$(".tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === name));
  $$(".tab").forEach(t => t.classList.toggle("on", t.id === "tab-" + name));
  if (name === "report") renderReport();
  if (name !== "listening") stopAudio();
  window.scrollTo({ top: 0 });
}
$("#tabs").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (b) showTab(b.dataset.tab); });
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); showTab(g.dataset.go); } });
function markTabs() { $$(".tabs button").forEach(b => { const d = st.done[b.dataset.tab]; b.innerHTML = b.textContent.replace(/\s*$/, "") + (d ? "<span class='dot' title='已完成'></span>" : ""); }); }
$("#stuName").value = st.name; $("#mode").value = st.mode;
$("#stuName").addEventListener("input", e => { st.name = e.target.value.trim(); save(); });
$("#mode").addEventListener("change", e => { st.mode = e.target.value; save(); renderListening(); });

/* ---------- helpers ---------- */
const strat = s => s ? `<div class="strategy"><b class="t">💡 高分策略｜Strategy</b><p>${esc(s.en)}</p><p>${esc(s.zh)}</p></div>` : "";
const norm = v => String(v || "").toLowerCase().replace(/[’‘]/g, "'").replace(/[.,!?"]/g, "").replace(/\s+/g, " ").trim();
function expBox(id, it, correct) {
  return `<div class="exp" id="exp-${id}"><div class="ans"></div><p><b>English:</b> ${esc(it.en)}</p><p><b>中文：</b>${esc(it.zh)}</p>${it.tip ? `<div class="tip"><b>💡 高分策略：</b>${esc(it.tip.en)}<br>${esc(it.tip.zh)}</div>` : ""}<p class="small">正確答案：${esc(correct)}</p></div>`;
}
const gapInput = (id, w) => `<input class="gapbox" data-id="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" value="${esc(st.ans[id] || "")}" aria-label="Question ${id}"${w ? ` style="width:${w}"` : ""}>`;
function radios(id, opts, cls) { return `<div class="opts ${cls || ""}">${opts.map((o, i) => `<label class="opt"><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}><span><b>${L[i]}</b>　${esc(o)}</span></label>`).join("")}</div>`; }
function letterSelect(id, letters) { return `<select data-id="${id}" class="lsel" aria-label="${id}"><option value="">？</option>${letters.split("").map(x => `<option ${st.ans[id] === x ? "selected" : ""}>${x}</option>`).join("")}</select>`; }
function bindInputs(root) {
  if (root._bi) return; root._bi = true;
  root.addEventListener("change", e => { const t = e.target; if (t.type === "radio" && t.name) { st.ans[t.name] = t.value; save(); } if (t.classList.contains("lsel")) { st.ans[t.dataset.id] = t.value; save(); } });
  root.addEventListener("input", e => { const t = e.target; if (t.classList.contains("gapbox")) { st.ans[t.dataset.id] = t.value; save(); } });
}
const shieldsOf = frac => { for (const [min, s] of MV.shieldBands) if (frac >= min) return s; return 1; };
const shieldHtml = n => `<span class="shields" aria-label="${n} shields">${"🛡️".repeat(n)}<span class="off">${"🛡️".repeat(5 - n)}</span></span>`;

/* ---------- timers ---------- */
const tick = {};
function timerHtml(paper, minutes) { return `<div class="btnrow" style="margin:0"><span class="timer" data-timer="${paper}">${minutes}:00</span><button class="ghost" data-timerbtn="${paper}">開始計時</button></div>`; }
function bindTimer(paper, minutes) {
  const show = () => {
    const els = $$(`[data-timer="${paper}"]`); if (!els.length) return;
    const start = st.timers[paper]; let txt, warn = false;
    if (!start) txt = minutes + ":00";
    else { const left = Math.round((start + minutes * 60000 - Date.now()) / 1000); if (left <= 0) { txt = "時間到！"; warn = true; clearInterval(tick[paper]); } else { txt = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); warn = left < 300; } }
    els.forEach(el => { el.textContent = txt; el.classList.toggle("warn", warn); });
  };
  $$(`[data-timerbtn="${paper}"]`).forEach(btn => { btn.textContent = st.timers[paper] ? "重新計時" : "開始計時"; btn.onclick = () => { st.timers[paper] = Date.now(); save(); btn.textContent = "重新計時"; clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); show(); }; });
  if (st.timers[paper]) { clearInterval(tick[paper]); tick[paper] = setInterval(show, 1000); }
  show();
}

/* ---------- item list + grading ---------- */
function itemsOf(paper) {
  const out = [], P = paper === "listening" ? MV.listening : MV.rw;
  P.parts.forEach(p => p.items.forEach(it => out.push({ part: p, it, id: p.id + "-" + it.n })));
  return out;
}
function correctText(part, it) {
  if (part.kind === "colour") return it.write ? `寫 ${it.write.toUpperCase()}` : `${part.objects[it.obj]} → ${it.colour}`;
  if (it.accept) return it.accept[0];
  if (it.keys) return it.a;
  if (it.free) return "（自評）範例：" + it.model;
  if (part.kind === "lines" || part.kind === "match") return it.a;
  if (it.pics) return it.a + "　" + it.pics[L.indexOf(it.a)][1];
  if (it.opts) return it.a + "　" + it.opts[L.indexOf(it.a)];
  return it.a;
}
function studentText(part, it, id) {
  if (part.kind === "colour") return it.write ? (st.ans[id] || "") : (st.colours[it.obj] || "");
  if (it.free) return st.ans[id] || "";
  return st.ans[id] || "";
}
function isRight(part, it, id) {
  const v = st.ans[id];
  if (part.kind === "colour") return it.write ? norm(v) === norm(it.write) : st.colours[it.obj] === it.colour;
  if (it.free) return st.self[id] === "ok";
  if (it.keys) { const n = norm(v); return !!n && it.keys.every(group => group.some(k => n.includes(k))); }
  if (it.accept) { const n = norm(v); return it.accept.some(a => norm(a) === n); }
  return v === it.a;
}
function grade(paper) {
  const rec = itemsOf(paper).map(({ part, it, id }) => ({ question_id: id, part: part.id, skill: part.title.split("｜")[1] || part.title, prompt: it.q || it.text || it.name || it.person || it.label || (it.obj ? part.objects[it.obj] : "") || "", student_answer: studentText(part, it, id), correct_answer: correctText(part, it), is_correct: isRight(part, it, id), self_marked: !!it.free, plays: paper === "listening" ? (st.plays[audioKey(part, it)] || 0) : undefined }));
  const raw = rec.filter(r => r.is_correct).length;
  st.results[paper] = { raw, max: rec.length, items: rec, at: new Date().toISOString() };
  st.done[paper] = true; save(); markTabs(); archive();
  return st.results[paper];
}
function reveal(paper, box) {
  box.classList.add("show");
  itemsOf(paper).forEach(({ part, it, id }) => {
    const ex = $("#exp-" + id, box); if (!ex) return;
    const ok = isRight(part, it, id), v = studentText(part, it, id);
    ex.classList.toggle("bad", !ok);
    $(".ans", ex).innerHTML = it.free ? (st.self[id] ? (ok ? "✔ 自評：寫得對" : "✘ 自評：還要修改") : "✍️ 請對照範例自評（下方選「寫得對」或「還要修改」）") : ok ? `✔ 答對了！你的答案：${esc(v)}` : `✘ ${v ? "你的答案：" + esc(v) : "沒有作答"}　→　正確答案：${esc(correctText(part, it))}`;
    $$(`input[name="${id}"]`, box).forEach(inp => { const lab = inp.closest(".opt,.pic"); if (!lab) return; lab.classList.toggle("right", inp.value === it.a); lab.classList.toggle("wrong", inp.checked && inp.value !== it.a); });
    const g = $(`.gapbox[data-id="${id}"]`, box); if (g && !it.free) { g.classList.toggle("right", ok); g.classList.toggle("wrong", !ok); }
    const sm = $(`.selfmark[data-id="${id}"]`, box); if (sm) sm.classList.remove("hidden");
  });
  const r = st.results[paper], sb = $(".scorebox", box);
  if (sb && r) {
    const sh = shieldsOf(r.raw / r.max), name = paper === "listening" ? "Listening 聽力" : "Reading & Writing 讀寫";
    const pending = paper === "rw" ? itemsOf("rw").filter(x => x.it.free && !st.self[x.id]).length : 0;
    sb.innerHTML = `<div class="score">${name}：${r.raw} / ${r.max}　${shieldHtml(sh)}</div><p class="small">約 ${sh} 個盾牌（練習估算）。下面每題都有中英對照詳解和高分策略，紅色是答錯的題目。${pending ? `<b>Part 6 第 5、6 題還沒自評</b>，自評後分數會自動更新。` : ""}</p>${wrongList(r)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="${paper}">清除這科答案重做</button></div>`;
  }
}
function wrongList(r) { const w = r.items.filter(x => !x.is_correct); return w.length ? `<p class="small">答錯或未作答：${w.map(x => `<a href="#q-${x.question_id}">${x.question_id.replace("-", " 第 ")} 題</a>`).join("、")}</p>` : `<p class="small">全對，太厲害了！🎉</p>`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".redo"); if (!b) return;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "再按一次確認清除"; return; }
  const paper = b.dataset.paper, pre = paper === "listening" ? "L" : "R";
  Object.keys(st.ans).forEach(k => { if (k[0] === pre) delete st.ans[k]; });
  if (paper === "listening") { st.plays = {}; st.colours = { umbrella: "yellow" }; delete st.timers.listening; }
  else { st.self = {}; delete st.timers.rw; }
  delete st.results[paper]; delete st.done[paper]; save(); markTabs();
  paper === "listening" ? renderListening() : renderRW(); window.scrollTo({ top: 0 });
});
function submitBtn(paper, label) {
  return `<div class="card"><p>做完了嗎？交卷後會立刻看到分數和盾牌，以及每題的中英對照詳解和高分策略。</p><div class="btnrow"><button class="primary" id="sub-${paper}">交卷並看詳解</button>${label}</div><p class="small" id="left-${paper}"></p></div>`;
}
function bindSubmit(paper, box, after) {
  $("#sub-" + paper).onclick = () => {
    const blankN = itemsOf(paper).filter(({ part, it, id }) => !it.free && !(part.kind === "colour" ? (it.write ? st.ans[id] : st.colours[it.obj]) : st.ans[id])).length, lbl = $("#left-" + paper);
    if (blankN && !lbl.dataset.warned) { lbl.dataset.warned = "1"; lbl.textContent = `還有 ${blankN} 題沒作答。再按一次「交卷並看詳解」就會直接交卷。`; return; }
    stopAudio(); grade(paper); after(); window.scrollTo({ top: 0 });
  };
}

/* ---------- audio ---------- */
let cur = null;
function stopAudio() { if (cur) { cur.onended = null; cur.pause(); clearTimeout(cur._t); cur = null; } }
const audioKey = (part, it) => part.audio || it.audio;
function playerHtml(key, script) {
  const exam = st.mode === "exam" && !st.done.listening, used = st.plays[key] || 0;
  return `<div class="play" data-key="${key}"><button class="primary pbtn" ${exam && used ? "disabled" : ""}>${exam ? (used ? "已播放（正式模式不能重播）" : "▶ 播放錄音（會連播兩次）") : "▶ 播放錄音"}</button>${exam ? "" : `<button class="ghost sbtn">■ 停止</button><select class="rate" aria-label="語速"><option value="1">正常速度</option><option value="0.85">慢一點</option><option value="0.7">很慢</option></select>`}<span class="status">${used ? `已播放 ${used} 次` : ""}</span></div>${scriptHtml(script, key, exam)}`;
}
const SPK = { W: "Woman", M: "Man", G: "Girl", B: "Boy", N: "" };
function scriptHtml(lines, key, exam) { return `<details class="script ${exam ? "hidden" : ""}" data-script="${key}"><summary>逐字稿 Transcript</summary>${lines.map(([sp, t]) => `<p class="line">${sp === "N" ? `<i>${esc(t)}</i>` : `<b>${SPK[sp]}:</b> ${esc(t)}`}</p>`).join("")}</details>`; }
function bindPlayers(box) {
  if (box._bp) return; box._bp = true;
  box.addEventListener("click", e => {
    const pb = e.target.closest(".pbtn"), sb = e.target.closest(".sbtn"); if (!pb && !sb) return;
    const wrap = e.target.closest(".play"), key = wrap.dataset.key, status = $(".status", wrap);
    if (sb) { stopAudio(); status.textContent = "已停止"; return; }
    const examNow = st.mode === "exam" && !st.done.listening;
    if (examNow && (st.plays[key] || 0) > 0) return;
    stopAudio();
    const au = new Audio("audio/" + key + ".mp3"); cur = au;
    au.playbackRate = examNow ? 1 : parseFloat(($(".rate", wrap) || {}).value || 1);
    let round = 1; const total = examNow ? 2 : 1;
    st.plays[key] = (st.plays[key] || 0) + total; save();
    if (examNow) { pb.disabled = true; pb.textContent = "播放中（正式模式不能重播）"; }
    status.textContent = `播放中…（第 1 次，共 ${total} 次）`;
    au.onended = () => {
      if (round < total) { round++; status.textContent = "第一次播完，5 秒後再播一次…"; au._t = setTimeout(() => { if (cur !== au) return; au.currentTime = 0; au.play(); status.textContent = `播放中…（第 2 次，共 2 次）`; }, 5000); }
      else { status.textContent = "播放完畢"; if (examNow) pb.textContent = "已播放（正式模式不能重播）"; cur = null; }
    };
    au.onerror = () => { status.textContent = "音檔無法播放，請檢查網路，或改用練習模式看逐字稿。"; };
    const p = au.play(); if (p && p.catch) p.catch(() => { status.textContent = "瀏覽器擋住了自動播放，請再按一次播放。"; st.plays[key] = Math.max(0, (st.plays[key] || 0) - total); save(); pb.disabled = false; pb.textContent = "▶ 播放錄音"; });
  });
}

/* ---------- Listening ---------- */
let brush = "red";
function renderListening() {
  stopAudio();
  const LS = MV.listening, box = $("#listeningBox"), exam = st.mode === "exam" && !st.done.listening;
  let h = `<div class="paperbar"><h2>🎧 Listening　約 25 分鐘・25 題</h2>${timerHtml("listening", LS.minutes)}</div><div class="scorebox"></div>
  <div class="card"><p>${st.done.listening ? "<b>已交卷</b>：現在可以自由重播、對照逐字稿複習。" : ""}目前是<b>${exam ? "正式模式" : "練習模式"}</b>：${exam ? "每段錄音按一次會像正式考試一樣連播兩次，播完不能重播。" : "可以重播、調慢速度，也可以打開逐字稿。"}（可在「總覽」切換）</p><p class="small">錄音是英式英語語音，請戴耳機或打開喇叭；手機請關閉靜音模式。每一部分都有一題示範（灰色），先看示範再作答。</p></div>`;
  LS.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    if (p.script) h += playerHtml(p.audio, p.script);
    if (p.kind === "lines") {
      h += `<div class="scene">${A.S[p.scene]}</div><p class="small">圖中每個人旁邊有字母。聽到名字時，選出那個人的字母（有一個名字不會用到）。</p><div class="namerow"><div class="namecard ex">Example：${esc(p.example.name)} → <b>${p.example.a}</b></div>${p.items.map(it => { const id = p.id + "-" + it.n; return `<div class="namecard q" id="q-${id}"><span class="qn">${it.n}</span>${esc(it.name)} → ${letterSelect(id, p.letters)}</div>`; }).join("")}<div class="namecard ex">${esc(p.names.find(n => n !== p.example.name && !p.items.some(i => i.name === n)))}</div></div>${p.items.map(it => expBox(p.id + "-" + it.n, it, correctText(p, it))).join("")}`;
    }
    if (p.kind === "write") {
      h += `<div class="form"><h4>${esc(p.form)}</h4><div class="formrow"><span class="qn ex">Ex</span><span class="lbl">${esc(p.example.label)}</span><span class="gapmark ex">${esc(p.example.a)}</span></div>${p.items.map(it => { const id = p.id + "-" + it.n; return `<div class="formrow q" id="q-${id}"><span class="qn">${it.n}</span><span class="lbl">${esc(it.label)}</span>${gapInput(id)}${it.suffix ? `<span>${esc(it.suffix)}</span>` : ""}</div>`; }).join("")}</div>${p.items.map(it => expBox(p.id + "-" + it.n, it, correctText(p, it))).join("")}`;
    }
    if (p.kind === "match") {
      h += `<div class="icons">${p.options.map(o => `<div class="icon">${A.I[o[2]]}<span class="let">${o[0]}</span>${esc(o[1])}</div>`).join("")}</div><div class="namerow"><div class="namecard ex">Example：${esc(p.example.name)} → <b>${p.example.a}</b></div>${p.items.map(it => { const id = p.id + "-" + it.n; return `<div class="namecard q" id="q-${id}"><span class="qn">${it.n}</span>${esc(it.person)} → ${letterSelect(id, "ABCDEFGH")}</div>`; }).join("")}</div>${p.items.map(it => expBox(p.id + "-" + it.n, it, correctText(p, it))).join("")}`;
    }
    if (p.kind === "tick") p.items.forEach(it => {
      const id = p.id + "-" + it.n;
      h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${playerHtml(it.audio, it.script)}<div class="pics">${it.pics.map((pc, i) => `<label class="pic">${A.I[pc[0]]}<input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}> ${L[i]}<br><span class="small">${esc(pc[1])}</span></label>`).join("")}</div>${expBox(id, it, correctText(p, it))}</div>`;
    });
    if (p.kind === "colour") {
      h += `<div class="palette" role="toolbar" aria-label="選顏色">${p.colours.map(c => `<button class="sw ${brush === c[0] ? "on" : ""}" data-c="${c[0]}" style="background:${c[1]}" aria-label="${c[0]}">${c[0]}</button>`).join("")}<button class="sw erase ${brush === "" ? "on" : ""}" data-c="" aria-label="eraser">擦掉</button></div>
      <p class="small">先點上面的顏色，再點圖中的東西就會塗上顏色（雨傘是示範，已經塗好黃色）。</p><div class="scene" id="beach">${A.beach(fills())}</div>
      <div class="formrow q" id="q-${p.id}-3"><span class="qn">3</span><span class="lbl">在招牌上寫字 Write on the board：</span>${gapInput(p.id + "-3")}</div>
      <p class="colourlog" id="colourlog">${colourLog()}</p>${p.items.map(it => `<div id="${it.write ? "" : "q-" + p.id + "-" + it.n}">${expBox(p.id + "-" + it.n, it, correctText(p, it))}</div>`).join("")}`;
    }
    h += `</div>`;
  });
  h += submitBtn("listening", `<button class="ghost" data-go="rw">下一科：Reading &amp; Writing →</button>`);
  box.innerHTML = h; box.classList.remove("show"); bindInputs(box); bindPlayers(box); bindTimer("listening", LS.minutes); bindColour(box);
  bindSubmit("listening", box, () => renderListening());
  if (st.done.listening) reveal("listening", box);
}
function fills() {
  const cmap = Object.fromEntries(MV.listening.parts.find(p => p.kind === "colour").colours);
  const f = {}; Object.entries(st.colours).forEach(([k, v]) => { if (v) f[k] = cmap[v]; });
  const w = st.ans["L5-3"]; if (w) f.signText = esc(String(w).toUpperCase().slice(0, 10));
  return f;
}
function colourLog() {
  const p = MV.listening.parts.find(x => x.kind === "colour");
  const list = Object.entries(st.colours).filter(([k, v]) => v && k !== "umbrella").map(([k, v]) => `${p.objects[k]}：${v}`);
  return list.length ? "目前塗了：" + list.join("、") : "還沒有塗顏色。";
}
function bindColour(box) {
  const pal = $(".palette", box); if (!pal) return;
  pal.onclick = e => { const b = e.target.closest(".sw"); if (!b) return; brush = b.dataset.c; $$(".sw", pal).forEach(x => x.classList.toggle("on", x === b)); };
  const redraw = () => { $("#beach", box).innerHTML = A.beach(fills()); $("#colourlog", box).textContent = colourLog(); };
  const paint = g => { const id = g.dataset.obj; if (id === "sign") { const inp = $('.gapbox[data-id="L5-3"]', box); if (inp) inp.focus(); return; } if (id === "umbrella") return; if (st.done.listening) return; st.colours[id] = brush; save(); redraw(); };
  $("#beach", box).addEventListener("click", e => { const g = e.target.closest(".cobj"); if (g) paint(g); });
  $("#beach", box).addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { const g = e.target.closest(".cobj"); if (g) { e.preventDefault(); paint(g); } } });
  if (!box._bc) { box._bc = true; box.addEventListener("input", e => { if (e.target.dataset && e.target.dataset.id === "L5-3" && $("#beach", box)) { $("#beach", box).innerHTML = A.beach(fills()); } }); }
}

/* ---------- Reading & Writing ---------- */
function renderRW() {
  const R = MV.rw, box = $("#rwBox");
  let h = `<div class="paperbar"><h2>📖 Reading &amp; Writing　30 分鐘・35 題</h2>${timerHtml("rw", R.minutes)}</div><div class="scorebox"></div>
  <div class="card"><p class="small">寫答案時，<b>拼字一定要正確</b>，大小寫沒有關係。每一部分都有一題示範（灰色）。</p></div>`;
  R.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}`;
    const exp = it => expBox(p.id + "-" + it.n, it, correctText(p, it));
    if (p.kind === "words") {
      h += `<div class="icons">${p.words.map(w => `<div class="icon">${A.I[w[1]]}${esc(w[0])}</div>`).join("")}</div>
      <div class="q"><span class="qn ex">Ex</span>${esc(p.example.text)}　<span class="gapmark ex">${esc(p.example.a)}</span></div>`;
      p.items.forEach(it => { const id = p.id + "-" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${esc(it.text)}<br>${gapInput(id, "260px")}${exp(it)}</div>`; });
    }
    if (p.kind === "dialogue") {
      h += `<p><i>${esc(p.intro)}</i></p><div class="q"><span class="qn ex">Ex</span><b>${esc(p.example.q)}</b>${p.example.opts.map((o, i) => `<div class="small">${L[i]}　${esc(o)}${L[i] === p.example.a ? "　✔" : ""}</div>`).join("")}</div>`;
      p.items.forEach(it => { const id = p.id + "-" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b><div class="small">Sally:</div>${radios(id, it.opts)}${exp(it)}</div>`; });
    }
    if (p.kind === "story") {
      h += `<div class="icons">${p.bank.map(w => `<div class="icon">${A.I[w[1]]}${esc(w[0])}${w[0] === p.exampleWord ? "（示範）" : ""}</div>`).join("")}</div>`;
      h += `<div class="passage">${p.text.map(t => typeof t === "string" ? esc(t) : t.ex ? `<span class="gapmark ex">${esc(t.ex)}</span>` : `<span class="gapmark">(${t.n})</span>`).join("")}</div>`;
      p.items.forEach(it => { const id = p.id + "-" + it.n; h += it.title ? `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><b>${esc(it.q)}</b>${radios(id, it.opts)}${exp(it)}</div>` : `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>空格 (${it.n})：${gapInput(id)}${exp(it)}</div>`; });
    }
    if (p.kind === "cloze") {
      h += `<div class="passage"><b>${esc(p.title)}</b>\n${p.text.map(t => typeof t === "string" ? esc(t) : t.ex ? `<span class="gapmark ex">${esc(t.ex)}</span>` : `<span class="gapmark">(${t.n})</span>`).join("")}</div><div class="q"><span class="qn ex">Ex</span>${p.example.opts.map((o, i) => `${L[i]} ${esc(o)}${L[i] === p.example.a ? " ✔" : ""}`).join("　")}</div>`;
      p.items.forEach(it => { const id = p.id + "-" + it.n; h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>空格 (${it.n})${radios(id, it.opts, "row")}${exp(it)}</div>`; });
    }
    if (p.kind === "complete") {
      h += `<div class="q"><span class="qn ex">Ex</span>${esc(p.example.text.replace("___", "______"))}　→　<span class="gapmark ex">${esc(p.example.a)}</span></div>`;
      p.pictures.forEach((pic, i) => {
        h += `<div class="storytext"><div class="scene" style="max-width:480px">${A.S[pic]}</div><p>${esc(p.story[i])}</p></div>`;
        p.items.filter(it => it.pic === i + 1).forEach(it => { const id = p.id + "-" + it.n; const [a, b] = it.text.split("___"); h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span>${esc(a)}${gapInput(id, "230px")}${esc(b)}${exp(it)}</div>`; });
      });
    }
    if (p.kind === "picture") {
      h += `<div class="scene">${A.S[p.picture]}</div>${p.examples.map(e => `<div class="q"><span class="qn ex">Ex</span><span class="small">${esc(e[0])}</span><br>${esc(e[1].replace("___", "______"))}　→　<span class="gapmark ex">${esc(e[2])}</span></div>`).join("")}`;
      p.items.forEach(it => {
        const id = p.id + "-" + it.n;
        if (it.free) h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><span class="small">${esc(it.type)}</span><br><b>${esc(it.text)}</b><textarea class="gapbox" data-id="${id}" spellcheck="false" style="min-height:60px">${esc(st.ans[id] || "")}</textarea><div class="selfmark hidden" data-id="${id}"><span class="small">範例：${esc(it.model)}（${esc(it.modelZh)}）　家長或老師請判斷：</span><label><input type="radio" name="self-${id}" value="ok" ${st.self[id] === "ok" ? "checked" : ""}> ✔ 寫得對</label><label><input type="radio" name="self-${id}" value="no" ${st.self[id] === "no" ? "checked" : ""}> ✘ 還要修改</label></div>${exp(it)}</div>`;
        else { const parts = it.text.split("___"); h += `<div class="q" id="q-${id}"><span class="qn">${it.n}</span><span class="small">${esc(it.type)}</span><br>${parts.length > 1 ? esc(parts[0]) + gapInput(id, "200px") + esc(parts[1]) : esc(it.text) + "<br>" + gapInput(id, "100%")}${exp(it)}</div>`; }
      });
      h += `<p class="small">第 5、6 題沒有標準答案：交卷後請對照範例判斷是否「符合圖片、是完整的句子、拼字正確」，選「寫得對」才會計分。</p>`;
    }
    h += `</div>`;
  });
  h += submitBtn("rw", `<button class="ghost" data-go="speaking">下一科：Speaking →</button>`);
  box.innerHTML = h; box.classList.remove("show"); bindInputs(box); bindTimer("rw", R.minutes);
  if (!box._bs) box._bs = true, box.addEventListener("change", e => { const t = e.target; if (t.name && t.name.startsWith("self-")) { st.self[t.name.slice(5)] = t.value; save(); if (st.done.rw) { grade("rw"); reveal("rw", box); } } });
  bindSubmit("rw", box, () => reveal("rw", box));
  if (st.done.rw) reveal("rw", box);
}

/* ---------- Speaking ---------- */
let rec = null, chunks = [];
function sayBtn(t) { return `<button class="say" data-say="${esc(t)}" aria-label="念出這句">🔊</button>`; }
function renderSpeaking() {
  const S = MV.speaking, box = $("#speakingBox");
  let h = `<div class="paperbar"><h2>🗣️ Speaking　5–7 分鐘・4 部分</h2><div class="btnrow" style="margin:0"><button class="ghost" id="recBtn">🎙️ 錄下回答</button><audio id="recAudio" controls class="hidden"></audio></div></div><div class="scorebox sscore"></div>
  <div class="card"><p>${esc(S.introZh)}</p><p class="small">按 🔊 可以讓網頁用英文念考官的話。錄音只存在這個瀏覽器分頁裡，不會上傳。</p></div>`;
  S.parts.forEach(p => {
    h += `<div class="part" id="part-${p.id}"><h3>${esc(p.title)}</h3><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}<div class="btnrow"><span class="timer" id="st-${p.id}">${Math.floor(p.seconds / 60)}:${String(p.seconds % 60).padStart(2, "0")}</span><button class="ghost stimer" data-p="${p.id}" data-s="${p.seconds}">開始計時</button></div>`;
    if (p.id === "S1") h += `<div class="diff"><figure><div class="scene">${A.S.diffA}</div><figcaption>考官的圖 Picture A</figcaption></figure><figure><div class="scene">${A.S.diffB}</div><figcaption>孩子的圖 Picture B</figcaption></figure></div>`;
    if (p.id === "S2") h += `<div class="story4">${p.pictures.map((pc, i) => `<figure><div class="scene">${A.S[pc]}</div><figcaption>${i + 1}</figcaption></figure>`).join("")}</div>`;
    if (p.id === "S3") p.sets.forEach((s, i) => { h += `<p><b>${s.ex ? "示範 Example" : "第 " + i + " 組"}</b></p><div class="oddset">${s.pics.map(pc => `<div class="icon">${A.I[pc]}</div>`).join("")}</div>`; });
    if (p.examiner) h += `<div class="examiner"><b>考官台詞 Examiner</b><ul class="qlist">${p.examiner.map(q => `<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join("")}</ul></div>`;
    if (p.prompts) h += `<p class="small">孩子說不出來時，考官可以提示：${p.prompts.map(esc).join("　")}</p>`;
    if (p.questions) h += `<div class="examiner"><b>考官提問 Questions</b><ul class="qlist">${p.questions.map(q => `<li>${sayBtn(q)}<span>${esc(q)}</span></li>`).join("")}</ul></div>`;
    h += `<details class="script"><summary>看參考答案與好用句型（中英對照）</summary>`;
    if (p.answers) h += `<ol>${p.answers.map(a => `<li><b>${esc(a[0])}</b><br><span class="small">${esc(a[1])}</span></li>`).join("")}</ol>`;
    if (p.model) h += p.model.map(m => `<p><b>${esc(m[0])}</b><br>${esc(m[1])}<br><span class="small">${esc(m[2])}</span></p>`).join("");
    if (p.sets) h += p.sets.map((s, i) => `<p><b>${s.ex ? "示範" : "第 " + i + " 組"}：</b>${esc(s.model)}<br><span class="small">${esc(s.modelZh)}</span></p>`).join("");
    if (p.language) h += `<table class="lang">${p.language.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join("")}</table>`;
    h += `</details></div>`;
  });
  h += `<div class="card"><h3>家長／老師評分（3 項，每項 1–5 分）</h3><p class="small">正式考試由考官依這三項評分，結果換成 1–5 個盾牌。做完四個部分後，請依孩子的表現選分數，系統會算出盾牌數（取平均）。</p><div class="rub">${S.criteria.map(c => `<div class="row"><div><b>${esc(c[1])}</b><small>${esc(c[2])}</small><small>${esc(c[3])}</small></div><select data-rub="${c[0]}"><option value="">選分數</option>${[5, 4, 3, 2, 1].map(n => `<option ${String(st.sRub[c[0]]) === String(n) ? "selected" : ""}>${n}</option>`).join("")}</select></div>`).join("")}</div><div class="btnrow"><button class="ghost" data-go="report">看成績報告 →</button></div></div>`;
  box.innerHTML = h;
  box.onclick = e => {
    const s = e.target.closest(".say"); if (s) { speak(s.dataset.say); return; }
    const t = e.target.closest(".stimer");
    if (t) { const el = $("#st-" + t.dataset.p); let left = +t.dataset.s; clearInterval(t._iv); t.textContent = "重新計時"; const f = () => { el.textContent = left <= 0 ? "時間到！" : Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); el.classList.toggle("warn", left <= 15); if (left-- <= 0) clearInterval(t._iv); }; f(); t._iv = setInterval(f, 1000); }
  };
  if (!box._br) box._br = true, box.addEventListener("change", e => { const c = e.target.dataset.rub; if (c) { st.sRub[c] = e.target.value; save(); scoreSpeaking(); } });
  $("#recBtn").onclick = toggleRec;
  scoreSpeaking();
}
function speak(t) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); const v = speechSynthesis.getVoices().find(x => /^en[-_]GB/i.test(x.lang)) || speechSynthesis.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v; u.lang = v ? v.lang : "en-GB"; u.rate = 0.85; speechSynthesis.speak(u);
}
async function toggleRec() {
  const btn = $("#recBtn"), au = $("#recAudio");
  if (rec && rec.state === "recording") { rec.stop(); btn.textContent = "🎙️ 再錄一次"; return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) { btn.textContent = "這個瀏覽器不支援錄音"; return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = []; rec = new MediaRecorder(stream);
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => { au.src = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })); au.classList.remove("hidden"); stream.getTracks().forEach(t => t.stop()); };
    rec.start(); btn.textContent = "⏹ 停止錄音";
  } catch (e) { btn.textContent = "沒有麥克風權限"; }
}
function scoreSpeaking() {
  const sb = $(".sscore"), keys = MV.speaking.criteria.map(c => c[0]), r = st.sRub;
  if (!keys.every(k => r[k])) { if (sb) sb.classList.remove("on"); return; }
  const avg = keys.reduce((s, k) => s + +r[k], 0) / keys.length, sh = Math.max(1, Math.min(5, Math.round(avg)));
  st.results.speaking = { raw: sh, max: 5, self: true, avg, items: MV.speaking.criteria.map(c => ({ criterion: c[1], score: r[c[0]] })), at: new Date().toISOString() };
  st.done.speaking = true; save(); markTabs(); archive();
  if (sb) { sb.classList.add("on"); sb.innerHTML = `<div class="score">Speaking 口說：${shieldHtml(sh)}</div><p class="small">三項平均 ${avg.toFixed(1)} 分，約 ${sh} 個盾牌（家長／老師評分，僅供參考）。</p>`; }
}

/* ---------- report ---------- */
const PAPERS = [["listening", "Listening 聽力"], ["rw", "Reading & Writing 讀寫"], ["speaking", "Speaking 口說"]];
const shOf = k => { const r = st.results[k]; return r ? (k === "speaking" ? r.raw : shieldsOf(r.raw / r.max)) : null; };
function totals() { const s = PAPERS.map(([k]) => shOf(k)).filter(x => x != null); return s.length ? { n: s.length, sum: s.reduce((a, b) => a + b, 0) } : null; }
function archive() {
  const t = totals(); const entry = { id: st.attemptId, name: st.name, mode: st.mode, at: new Date().toISOString(), total: t ? t.sum : null, papers: {} };
  PAPERS.forEach(([k]) => { const r = st.results[k]; if (r) entry.papers[k] = { raw: r.raw, max: r.max, shields: shOf(k), items: r.items }; });
  const i = history.findIndex(x => x.id === st.attemptId); if (i >= 0) history[i] = entry; else history.unshift(entry);
  history = history.slice(0, 30); save();
}
function reportText() {
  const t = totals(); let s = `劍橋 A1 Movers 模擬考 Test 1 成績報告\n學生：${st.name || "（未填）"}\n作答編號：${st.attemptId}\n日期：${new Date().toLocaleString("zh-TW")}\n模式：${st.mode === "exam" ? "正式模式" : "練習模式"}\n\n`;
  PAPERS.forEach(([k, n]) => { const r = st.results[k]; s += r ? `${n}：${k === "speaking" ? "評分平均 " + r.avg.toFixed(1) : r.raw + "/" + r.max}，約 ${shOf(k)} 個盾牌${r.self ? "（自評）" : ""}\n` : `${n}：尚未完成\n`; });
  if (t) s += `\n盾牌合計：${t.sum} / ${t.n * 5}（練習估算）\n`;
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (!r) return; s += `\n【${k === "listening" ? "Listening" : "Reading & Writing"} 逐題作答】\n`; r.items.forEach(x => { s += `${x.question_id}｜${x.skill}｜你的答案：${x.student_answer || "（空白）"}｜正確：${x.correct_answer}｜${x.is_correct ? "✔" : "✘"}${x.plays !== undefined ? "｜播放 " + x.plays + " 次" : ""}\n`; }); });
  if (st.results.speaking) s += `\n【Speaking 評分】\n${st.results.speaking.items.map(x => x.criterion + " " + x.score).join("、")}\n`;
  return s;
}
function openGmail(subject, body, msgEl) {
  const short = body.length > 1800 ? body.slice(0, 1800) + "\n…（內容較長，請在這裡貼上完整報告）" : body;
  if (navigator.clipboard) navigator.clipboard.writeText(body).catch(() => {});
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(COACH) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(short), "_blank");
  if (msgEl) msgEl.textContent = "已開啟 Gmail 草稿（完整內容也已複製），確認後請自己按傳送。沒有 Gmail 可直接寫信到 " + COACH + "。";
}
function csv() {
  const rows = [["attempt_id", "student", "paper", "question_id", "part", "skill", "prompt", "student_answer", "correct_answer", "is_correct", "self_marked", "plays"]];
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (r) r.items.forEach(x => rows.push([st.attemptId, st.name, k, x.question_id, x.part, x.skill, x.prompt, x.student_answer, x.correct_answer, x.is_correct, x.self_marked, x.plays ?? ""])); });
  if (st.results.speaking) st.results.speaking.items.forEach(x => rows.push([st.attemptId, st.name, "speaking", "", "", x.criterion, "", x.score, "", "", true, ""]));
  return "\ufeff" + rows.map(r => r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
}
function renderReport() {
  const box = $("#reportBox"), t = totals();
  let h = `<div class="card"><h2>成績報告｜${esc(st.name || "（請到總覽填名字）")}</h2><div class="reportgrid">${PAPERS.map(([k, n]) => { const r = st.results[k], s = shOf(k); return `<div class="rcell">${n}${s ? shieldHtml(s) : "<b>—</b>"}<span class="small">${r ? (k === "speaking" ? "評分平均 " + r.avg.toFixed(1) : `${r.raw} / ${r.max} 題`) : "尚未完成"}</span></div>`; }).join("")}</div>`;
  h += t ? `<p style="margin-top:14px">盾牌合計：<span class="big">${t.sum}</span> / ${t.n * 5}${t.n < 3 ? `（已完成 ${t.n} 科）` : ""}</p>` : `<p>還沒有完成任何一科。先從 <a href="#" data-go="listening">Listening</a> 開始吧！</p>`;
  h += `<p class="small">劍橋官方每科給 1–5 個盾牌，但沒有公布答對幾題換幾個盾牌。這裡依答對比例估算：90% 以上 5 個、75% 以上 4 個、55% 以上 3 個、35% 以上 2 個，其餘 1 個。口說由家長或老師評分。</p>`;
  const rows = [];
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1]++; if (x.is_correct) by[x.part][0]++; }); Object.entries(by).forEach(([p, v]) => rows.push([p, v[2], v[0], v[1]])); });
  if (rows.length) h += `<h3>各部分答對題數</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>答對</th></tr>${rows.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 建議多練習" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th><th>聽力</th><th>讀寫</th><th>口說</th><th>合計</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? "🛡️×" + x.papers[k].shields + (k === "speaking" ? "" : `<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>`) : "—"}</td>`).join("")}<td>${x.total ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[劍橋 A1 Movers 模擬考 Test 1] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `Movers-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const n = st.name, m = st.mode; st = blank(); st.name = n; st.mode = m; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderListening(); renderRW(); renderSpeaking(); markTabs(); }
renderAll();
window.__MV_TEST__ = { get st() { return st; }, grade, reportText, csv, shieldsOf, isRight };
})();
