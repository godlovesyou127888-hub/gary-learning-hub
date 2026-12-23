(() => {
"use strict";
const KEY = "gary_flyers_mock_test1_v1";
const COACH = "godlovesyou127888@gmail.com";
const L = "ABCDEFGH";
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LP = FLY.listening.parts, RP = FLY.rw.parts, SP = FLY.speaking;
const COLOURS = { red: "#e5483f", blue: "#3d7fd8", green: "#45a85a", yellow: "#f4cf38", orange: "#f08a2c", purple: "#8b5cc8", pink: "#ef7fb0", brown: "#8a5a35", black: "#2b2b2b" };

/* ---------- state ---------- */
const blank = () => ({ name: "", mode: "exam", ans: {}, w7: "", w7score: null, sRub: {}, done: {}, plays: {}, timers: {}, results: {}, attemptId: "FLY1-" + Date.now() });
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
document.addEventListener("click", e => { const g = e.target.closest("[data-go]"); if (g) { e.preventDefault(); showTab(g.dataset.go); } });
function markTabs() { $$(".tabs button").forEach(b => { const d = st.done[b.dataset.tab]; b.innerHTML = b.textContent.replace(/\s*$/, "") + (d ? "<span class='dot' title='已完成'></span>" : ""); }); }
$("#stuName").value = st.name; $("#mode").value = st.mode;
$("#stuName").addEventListener("input", e => { st.name = e.target.value.trim(); save(); });
$("#mode").addEventListener("change", e => { st.mode = e.target.value; save(); renderListening(); });

/* ---------- helpers ---------- */
const strat = s => s ? `<div class="strategy"><b class="t">💡 高分策略｜Strategy</b><p>${esc(s.en)}</p><p>${esc(s.zh)}</p></div>` : "";
const norm = v => String(v || "").toLowerCase().replace(/[£$.,!?'"’:]/g, " ").replace(/-/g, " ").replace(/\s+/g, " ").trim();
const normNum = v => norm(v).replace(/\s/g, "");
function partHead(p) { return `<div class="parthead"><h3>${esc(p.title)}</h3><p class="instr">${esc(p.instr)}</p><p class="instrzh">${esc(p.instrZh)}</p>${strat(p.strategy)}</div>`; }
function expBox(id, it) {
  return `<div class="exp" id="exp-${id}"><div class="ans"></div><p class="en"><b>English:</b> ${esc(it.en)}</p><p class="zh"><b>中文：</b>${esc(it.zh)}</p>${it.tip ? `<div class="tip"><b>⭐ 高分策略：</b>${esc(it.tip.en)}<br>${esc(it.tip.zh)}</div>` : ""}</div>`;
}
const sel = (id, list, labels) => `<select data-id="${id}" class="lsel" aria-label="${id}"><option value="">選擇</option>${list.map((x, i) => `<option value="${esc(x)}" ${st.ans[id] === x ? "selected" : ""}>${esc(labels ? labels[i] : x)}</option>`).join("")}</select>`;
const gap = (id, w) => `<input class="gapbox" data-id="${id}" value="${esc(st.ans[id] || "")}" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:${w || 9}em" aria-label="${id}">`;
function bindInputs(root, after) {
  root.addEventListener("change", e => { const t = e.target; if (t.type === "radio" && t.name) { st.ans[t.name] = t.value; save(); } if (t.classList.contains("lsel")) { st.ans[t.dataset.id] = t.value; save(); } if (after) after(t); });
  root.addEventListener("input", e => { const t = e.target; if (t.classList.contains("gapbox")) { st.ans[t.dataset.id] = t.value; save(); if (after) after(t); } });
}
function pic(spec, label) {
  const [k, a, b] = spec.split(":");
  if (k === "icon") return FLY.icon(a, label);
  if (k === "bike") return FLY.bike({ c: COLOURS[a], basket: b === "basket", bell: b === "bell" });
  if (k === "clock") return FLY.clock(+a, +b);
  if (k === "phone") return FLY.phoneWhere(a);
  return "";
}

/* ---------- audio ---------- */
let current = null;
function stopAudio() { if (current) { current.pause(); current = null; } $$(".player.playing").forEach(p => p.classList.remove("playing")); if ("speechSynthesis" in window) speechSynthesis.cancel(); }
function playSeq(files, times, rate, onEnd, el) {
  stopAudio(); let i = 0, round = 0; el && el.classList.add("playing");
  const next = () => {
    if (i >= files.length) { round++; i = 0; if (round >= times) { el && el.classList.remove("playing"); current = null; onEnd && onEnd(); return; } setTimeout(next, 2500); return; }
    const a = new Audio("audio/" + files[i++] + ".mp3"); a.playbackRate = rate || 1; current = a;
    a.onended = next; a.onerror = () => { el && (el.querySelector(".pmsg").textContent = "音檔載入失敗，請檢查網路後重新整理。"); };
    a.play().catch(() => { el && (el.querySelector(".pmsg").textContent = "請再按一次播放（瀏覽器需要你先點一下）。"); el && el.classList.remove("playing"); });
  };
  next();
}
function playerHtml(key, files) {
  const exam = st.mode === "exam", used = st.plays[key] || 0;
  return `<div class="player" data-key="${key}" data-files="${files.join(",")}">${exam ? `<button class="primary pbtn" ${used ? "disabled" : ""}>${used ? "✔ 已播放（正式模式只能播一輪，每段兩次）" : "▶ 播放錄音（播兩次）"}</button>` : `<button class="primary pbtn">▶ 播放</button><button class="ghost pslow">🐢 慢速播放</button><button class="ghost pstop">■ 停止</button>`}<span class="pmsg small"></span></div>`;
}
document.addEventListener("click", e => {
  const p = e.target.closest(".player"); if (!p) return;
  const files = p.dataset.files.split(","), key = p.dataset.key;
  if (e.target.closest(".pstop")) { stopAudio(); return; }
  const slow = e.target.closest(".pslow"), b = e.target.closest(".pbtn");
  if (!slow && !b) return;
  st.plays[key] = (st.plays[key] || 0) + 1; save();
  if (st.mode === "exam" && b) { b.disabled = true; b.textContent = "♪ 播放中…"; playSeq(files, 2, 1, () => { b.textContent = "✔ 已播放（正式模式只能播一輪，每段兩次）"; }, p); }
  else playSeq(files, 1, slow ? 0.8 : 1, null, p);
});
function voiceBtn(file, label) { return `<button class="ghost vbtn" data-file="${file}">🔊 ${esc(label || "聽口試官說")}</button>`; }
document.addEventListener("click", e => { const b = e.target.closest(".vbtn"); if (!b) return; playSeq(b.dataset.file.split(","), 1, 1, null, null); });
function scriptHtml(lines) {
  const who = { W: "Woman", M: "Man", G: "Girl", B: "Boy", N: "", X: "Examiner" };
  return `<details class="script"><summary>逐字稿 Transcript</summary>${lines.map(([s, t]) => `<p class="line">${who[s] ? `<b>${who[s]}:</b> ` : "<i>"}${esc(t)}${who[s] ? "" : "</i>"}</p>`).join("")}</details>`;
}

/* ---------- timers (Reading & Writing 40 min) ---------- */
let tick = null;
function bindTimer(minutes) {
  const show = () => {
    const els = $$("[data-timer]"); const start = st.timers.rw; let txt, warn = false;
    if (!start) txt = minutes + ":00";
    else { const left = Math.round((start + minutes * 60000 - Date.now()) / 1000); if (left <= 0) { txt = "時間到！"; warn = true; clearInterval(tick); } else { txt = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0"); warn = left < 300; } }
    els.forEach(el => { el.textContent = txt; el.classList.toggle("warn", warn); });
  };
  $$("[data-timerbtn]").forEach(btn => { btn.textContent = st.timers.rw ? "重新計時" : "開始計時"; btn.onclick = () => { st.timers.rw = Date.now(); save(); btn.textContent = "重新計時"; clearInterval(tick); tick = setInterval(show, 1000); show(); }; });
  if (st.timers.rw) { clearInterval(tick); tick = setInterval(show, 1000); }
  show();
}

/* ---------- grading ---------- */
function lItems() { const o = []; LP.forEach(p => p.items.forEach(it => o.push({ part: p, it, id: "L" + it.n }))); return o; }
function rItems() { const o = []; RP.forEach(p => p.items.forEach(it => o.push({ part: p, it, id: "R" + it.n }))); return o; }
function keyText(part, it) {
  if (it.kind === "colour") return `${FLY.L5LAB[it.obj]}｜${it.colour}`;
  if (it.kind === "write") return `${FLY.L5LAB[it.obj]}｜${it.word}`;
  if (it.accept) return it.accept[0];
  if (it.opts) return it.a + "　" + it.opts[L.indexOf(it.a)];
  if (part.options) return it.a + "　" + part.options[L.indexOf(it.a)];
  if (part.pics) return it.a + "　" + part.pics[L.indexOf(it.a)][1];
  if (it.pics) return it.a + "　" + it.pics[L.indexOf(it.a)][1];
  return it.a;
}
function shownAns(part, it, v) {
  if (!v) return "";
  if (it.kind) { const [o, x] = v.split("|"); return `${FLY.L5LAB[o] || "?"}｜${x || "?"}`; }
  return v;
}
function isRight(it, v) {
  v = v || "";
  if (it.kind === "colour") return v === it.obj + "|" + it.colour;
  if (it.kind === "write") { const [o, w] = v.split("|"); return o === it.obj && norm(w) === norm(it.word); }
  if (it.accept) return it.accept.some(a => norm(a) === norm(v) || (/\d/.test(a) && normNum(a) === normNum(v)));
  return v === it.a;
}
function grade(paper) {
  const list = paper === "listening" ? lItems() : rItems();
  const rec = list.map(({ part, it, id }) => {
    const v = st.ans[id] || "";
    return { question_id: id, part: part.id, skill: part.title.split("｜")[1] || part.title, prompt: (it.q || it.name || it.label || it.person || it.text || (it.before ? it.before + " ___ " + (it.after || "") : "") || (it.title ? "Best title" : "Gap " + it.n)).replace(/<[^>]+>/g, ""), student_answer: shownAns(part, it, v), correct_answer: it.accept ? it.accept.join(" / ") : keyText(part, it), is_correct: isRight(it, v), plays: paper === "listening" ? (st.plays[it.audio || part.id] || 0) : undefined };
  });
  let raw = rec.filter(r => r.is_correct).length, max = rec.length;
  const res = { raw, max, items: rec, at: new Date().toISOString() };
  if (paper === "rw") { res.auto = raw; res.w7 = st.w7score; res.raw = raw + (st.w7score || 0); res.max = max + 5; }
  st.results[paper] = res; st.done[paper] = true; save(); markTabs(); archive();
  return res;
}
function shields(raw, max) { const p = raw / max; return p >= .9 ? 5 : p >= .75 ? 4 : p >= .6 ? 3 : p >= .4 ? 2 : 1; }
const shieldHtml = n => `<span class="shields" aria-label="${n} shields">${"🛡️".repeat(n)}<span class="off">${"🛡️".repeat(5 - n)}</span></span>`;
function reveal(paper, box) {
  box.classList.add("show");
  (paper === "listening" ? lItems() : rItems()).forEach(({ part, it, id }) => {
    const v = st.ans[id] || "", ok = isRight(it, v);
    const ex = $("#exp-" + id, box); if (!ex) return;
    ex.classList.toggle("bad", !ok);
    $(".ans", ex).innerHTML = ok ? `✔ 答對了！你的答案：${esc(shownAns(part, it, v))}` : `✘ ${v ? "你的答案：" + esc(shownAns(part, it, v)) : "沒有作答"}　→　正確答案：${esc(keyText(part, it))}`;
    $$(`input[name="${id}"]`, box).forEach(inp => { const lab = inp.closest(".pic"); if (!lab) return; lab.classList.toggle("right", inp.value === it.a); lab.classList.toggle("wrong", inp.checked && inp.value !== it.a); });
    $$(`[data-id="${id}"],[data-id="${id}o"],[data-id="${id}x"]`, box).forEach(g => { g.classList.toggle("right", ok); g.classList.toggle("wrong", !ok); });
  });
  const r = st.results[paper], sb = $(".scorebox", box);
  if (sb && r) {
    const n = shields(r.raw, r.max);
    sb.innerHTML = `<div class="score">${paper === "rw" ? "Reading &amp; Writing" : "Listening"}：${r.raw} / ${r.max}　${shieldHtml(n)}（約 ${n} 個盾牌）</div>${paper === "rw" ? `<p class="small">Part 1–6 自動評分 ${r.auto} / 43${r.w7 == null ? "，Part 7 還沒評分（到 Part 7 下方請家長或老師打分數，再按一次交卷）" : `，Part 7 評分 ${r.w7} / 5`}。</p>` : ""}<p class="small">下面每題都有中英對照詳解和高分策略，紅色是答錯的題目。</p>${wrongList(r)}<div class="btnrow"><button class="ghost" data-go="report">看成績報告</button><button class="ghost redo" data-paper="${paper}">清除這科答案重做</button></div>`;
  }
}
function wrongList(r) { const w = r.items.filter(x => !x.is_correct); return w.length ? `<p class="small">答錯或沒作答：第 ${w.map(x => `<a href="#q-${x.question_id}">${x.question_id.slice(1)}</a>`).join("、")} 題</p>` : `<p class="small">全對，太厲害了！🎉</p>`; }
document.addEventListener("click", e => {
  const b = e.target.closest(".redo"); if (!b) return;
  if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = "再按一次確認清除"; return; }
  const paper = b.dataset.paper, pre = paper === "rw" ? "R" : "L";
  Object.keys(st.ans).forEach(k => { if (k[0] === pre) delete st.ans[k]; });
  if (paper === "listening") st.plays = {}; else { st.w7 = ""; st.w7score = null; delete st.timers.rw; }
  delete st.results[paper]; delete st.done[paper]; save(); markTabs();
  paper === "rw" ? renderRW() : renderListening(); window.scrollTo({ top: 0 });
});

/* ---------- Listening ---------- */
function renderListening() {
  const box = $("#listeningBox");
  let h = `<div class="card"><h2>Listening 聽力（約 ${FLY.listening.minutes} 分鐘，5 個部分，25 題）</h2><p>${st.mode === "exam" ? "<b>正式模式：</b>每段錄音按一次會連續播放兩次，跟正式考試一樣，播完就不能重播。" : "<b>練習模式：</b>可以重播、可以慢速播放。"}　模式可以在「總覽」切換。</p><p class="small">先戴上耳機或把音量調好。每部分開始前，先花 10 秒看圖和題目。</p></div>`;
  LP.forEach(p => {
    h += `<div class="card part" id="part-${p.id}">${partHead(p)}`;
    if (p.audio) h += playerHtml(p.id, p.audio);
    if (p.ui === "lines") {
      h += `<div class="picbox big">${FLY.sceneL1()}</div><p class="small swipe">👉 圖可以左右滑動看完整</p><p class="names">名字：${p.names.map(n => `<span class="chip">${n}</span>`).join(" ")}</p>`;
      h += `<div class="rows"><div class="row ex"><b>例</b> ${p.example.name} → <b>${p.example.a}</b> <span class="small">（${p.example.note}）</span></div>`;
      p.items.forEach(it => { const id = "L" + it.n; h += `<div class="row" id="q-${id}"><b class="qn">${it.n}</b> <span class="nm">${it.name}</span> 是圖中的 ${sel(id, L.split(""))} ${expBox(id, it)}</div>`; });
      h += `</div>`;
    }
    if (p.ui === "write") {
      h += `<div class="notebook"><h4>📒 ${esc(p.noteTitle)}</h4><div class="nrow ex"><span>${p.example.label}</span> <u>${p.example.answer}</u> <span class="small">（例）</span></div>`;
      p.items.forEach(it => { const id = "L" + it.n; h += `<div class="nrow" id="q-${id}"><b class="qn">${it.n}</b> <span>${esc(it.label)}</span> ${gap(id, 9)}${expBox(id, it)}</div>`; });
      h += `</div>`;
    }
    if (p.ui === "match") {
      h += `<div class="picgrid">${p.pics.map((x, i) => `<figure><b>${L[i]}</b>${FLY.icon(x[0], x[1])}</figure>`).join("")}</div>`;
      h += `<div class="rows"><div class="row ex"><b>例</b> ${p.example.person} → <b>${p.example.a}</b></div>`;
      p.items.forEach(it => { const id = "L" + it.n; h += `<div class="row" id="q-${id}"><b class="qn">${it.n}</b> <span class="nm">${esc(it.person)}</span> 送的是 ${sel(id, L.split(""))} ${expBox(id, it)}</div>`; });
      h += `</div>`;
    }
    if (p.ui === "tick") {
      p.items.forEach(it => {
        const id = "L" + it.n;
        h += `<div class="q" id="q-${id}"><p class="qtext"><b class="qn">${it.n}</b> ${esc(it.q)}</p>${playerHtml(it.audio, [it.audio])}<div class="pics">${it.pics.map((x, i) => `<label class="pic"><input type="radio" name="${id}" value="${L[i]}" ${st.ans[id] === L[i] ? "checked" : ""}><span class="pl">${L[i]}</span>${pic(x[0], x[1])}</label>`).join("")}</div><div class="tscript">${scriptHtml(it.script)}</div>${expBox(id, it)}</div>`;
      });
    }
    if (p.ui === "colour") {
      const objs = Object.keys(FLY.L5LAB), labs = objs.map(o => FLY.L5LAB[o]);
      h += `<div class="picbox big" id="l5pic"></div><p class="small swipe">👉 圖可以左右滑動看完整</p><div class="rows"><div class="row ex"><b>例</b> ${esc(p.example.text)}</div>`;
      p.items.forEach(it => {
        const id = "L" + it.n, [o, x] = (st.ans[id] || "|").split("|");
        h += `<div class="row l5" id="q-${id}" data-q="${id}"><b class="qn">${it.n}</b> ${it.kind === "colour" ? "🖍️ 塗色" : "✏️ 寫字"}：物品 <select class="l5o" data-id="${id}o"><option value="">選擇</option>${objs.map((ob, i) => `<option value="${ob}" ${o === ob ? "selected" : ""}>${labs[i]}</option>`).join("")}</select> ${it.kind === "colour" ? `顏色 <select class="l5x" data-id="${id}x"><option value="">選擇</option>${p.colours.map(c => `<option value="${c[0]}" ${x === c[0] ? "selected" : ""}>${c[1]}</option>`).join("")}</select>` : `寫上 <input class="l5x gapbox2" data-id="${id}x" value="${esc(x || "")}" autocomplete="off" style="width:7em">`}${expBox(id, it)}</div>`;
      });
      h += `</div>`;
    }
    if (p.script) h += `<div class="tscript">${scriptHtml(p.script)}</div>`;
    h += `</div>`;
  });
  h += `<div class="card"><div class="btnrow"><button class="primary" id="lSubmit">交卷，看分數和詳解</button></div><div class="scorebox"></div></div>`;
  box.innerHTML = h;
  const paintL5 = () => {
    const paint = { boat: COLOURS.blue }, words = {};
    LP[4].items.forEach(it => { const [o, x] = (st.ans["L" + it.n] || "|").split("|"); if (!o || !x) return; if (it.kind === "colour" && COLOURS[x]) paint[o] = COLOURS[x]; if (it.kind === "write") words[o] = esc(x.toUpperCase().slice(0, 10)); });
    $("#l5pic").innerHTML = FLY.sceneL5(paint, words);
  };
  paintL5();
  bindInputs(box, t => {
    const row = t.closest(".l5"); if (!row) return;
    const id = row.dataset.q; st.ans[id] = ($(".l5o", row).value || "") + "|" + ($(".l5x", row).value || ""); save(); paintL5();
  });
  $("#lSubmit").onclick = () => { stopAudio(); grade("listening"); reveal("listening", box); $(".scorebox", box).scrollIntoView({ behavior: "smooth", block: "center" }); };
  if (st.results.listening) reveal("listening", box);
}

/* ---------- Reading & Writing ---------- */
function fillGaps(text, fn) { return text.replace(/\{(\d+)\}/g, (_, k) => fn(+k)); }
function renderRW() {
  const box = $("#rwBox"), W = FLY.rw.writing;
  let h = `<div class="card"><h2>Reading &amp; Writing 讀寫（${FLY.rw.minutes} 分鐘，7 個部分，44 題）</h2><div class="btnrow" style="align-items:center"><span class="timer" data-timer>${FLY.rw.minutes}:00</span><button class="ghost" data-timerbtn>開始計時</button></div><p class="small">劍橋兒童英檢的讀寫「每個字都要拼對」才給分。大小寫不影響分數。</p></div>`;
  RP.forEach(p => {
    h += `<div class="card part" id="part-${p.id}">${partHead(p)}`;
    if (p.ui === "words") {
      h += `<div class="bank">${p.bank.map(w => `<span class="chip">${esc(w)}</span>`).join("")}</div><p class="ex">例：${esc(p.example.text)}　<u>${esc(p.example.answer)}</u></p>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><p><b class="qn">${it.n}</b> ${esc(it.text)}</p><p>✏️ ${gap(id, 11)}</p>${expBox(id, it)}</div>`; });
    }
    if (p.ui === "dialogue") {
      h += `<div class="optlist">${p.options.map((o, i) => `<p><b>${L[i]}</b>　${esc(o)}</p>`).join("")}</div><div class="dlg"><p class="ex"><b>Paul:</b> ${esc(p.example.q)}<br><b>Sarah:</b> <u>${esc(p.example.a)}</u>（例）</p>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><p><b>Paul:</b> ${esc(it.q)}</p><p><b>Sarah:</b> <b class="qn">${it.n}</b> ${sel(id, L.split(""))}</p>${expBox(id, it)}</div>`; });
      h += `</div>`;
    }
    if (p.ui === "storybox") {
      h += `<div class="bank">${p.box.map(w => `<span class="chip ${w === p.exampleWord ? "used" : ""}">${esc(w)}</span>`).join("")}</div>`;
      const gaps = p.items.filter(i => !i.title);
      h += `<div class="passage">${fillGaps(p.text, k => { const it = gaps[k - 1], id = "R" + it.n; return `<b class="qn">${it.n}</b>${sel(id, p.box.filter(w => w !== p.exampleWord))}`; })}</div>`;
      const t = p.items.find(i => i.title), tid = "R" + t.n;
      h += `<div class="q" id="q-${tid}"><p><b class="qn">${t.n}</b> Now choose the best name for the story. 選出最好的故事標題：</p><div class="opts">${t.opts.map((o, i) => `<label class="opt"><input type="radio" name="${tid}" value="${L[i]}" ${st.ans[tid] === L[i] ? "checked" : ""}><span><b>${L[i]}</b>　${esc(o)}</span></label>`).join("")}</div>${expBox(tid, t)}</div>`;
      h += `<div class="explist">${gaps.map(it => `<div id="q-R${it.n}"><b>第 ${it.n} 題</b>${expBox("R" + it.n, it)}</div>`).join("")}</div>`;
    }
    if (p.ui === "cloze") {
      h += `<h4 class="texttitle">${esc(p.heading)}</h4><div class="passage">${fillGaps(p.text, k => { const it = p.items[k - 1], id = "R" + it.n; return `<b class="qn">${it.n}</b>${sel(id, L.slice(0, 3).split(""), it.opts)}`; })}</div>`;
      h += `<div class="explist">${p.items.map(it => `<div id="q-R${it.n}"><b>第 ${it.n} 題</b>（${it.opts.join(" / ")}）${expBox("R" + it.n, it)}</div>`).join("")}</div>`;
    }
    if (p.ui === "sentences") {
      h += `<h4 class="texttitle">${esc(p.storyTitle)}</h4><div class="passage">${p.story.map(s => `<p>${esc(s)}</p>`).join("")}</div><p class="ex">例：${esc(p.example.text)} <u>${esc(p.example.answer)}</u>.</p>`;
      p.items.forEach(it => { const id = "R" + it.n; h += `<div class="q" id="q-${id}"><p><b class="qn">${it.n}</b> ${esc(it.before)} ${gap(id, 11)} ${esc(it.after)}</p>${expBox(id, it)}</div>`; });
    }
    if (p.ui === "diary") {
      h += `<div class="diary"><h4>📔 ${esc(p.heading)}</h4><p>${fillGaps(p.text, k => { const it = p.items[k - 1]; return `<b class="qn">${it.n}</b>${gap("R" + it.n, 5)}`; })}</p></div>`;
      h += `<div class="explist">${p.items.map(it => `<div id="q-R${it.n}"><b>第 ${it.n} 題</b>${expBox("R" + it.n, it)}</div>`).join("")}</div>`;
    }
    h += `</div>`;
  });
  // Part 7
  h += `<div class="card part" id="part-P7"><div class="parthead"><h3>${esc(W.title)}</h3><p class="instr">${esc(W.instr)}</p><p class="instrzh">${esc(W.instrZh)}</p>${strat(W.strategy)}</div><div class="story3">${FLY.storyW7.map((f, i) => `<figure><b>${i + 1}</b>${f()}</figure>`).join("")}</div><details class="small"><summary>看不懂圖？看中文說明</summary><p>${esc(W.picturesZh)}</p></details><textarea id="w7" rows="6" placeholder="Write your story here. 在這裡寫你的故事（至少 20 個字）。">${esc(st.w7)}</textarea><p class="small">字數：<b id="w7n">0</b>（至少 ${W.minWords} 字）</p>`;
  h += `<details class="model"><summary>寫完再看：檢查清單、範文、好用句型</summary><ul>${W.checklist.map(c => `<li>☐ ${esc(c)}</li>`).join("")}</ul><h4>範文 Model story</h4><p class="modeltext">${esc(W.model)}</p><p class="zh">${esc(W.modelZh)}</p><h4>好用句型</h4><ul>${W.language.map(([a, b]) => `<li><b>${esc(a)}</b>　${esc(b)}</li>`).join("")}</ul></details>`;
  h += `<div class="rubric"><h4>家長／老師評分（0–5 分）</h4>${W.rubric.map(([s, zh, en]) => `<label class="opt"><input type="radio" name="w7score" value="${s}" ${st.w7score === s ? "checked" : ""}><span><b>${s} 分</b>　${esc(zh)}<br><span class="small">${esc(en)}</span></span></label>`).join("")}</div></div>`;
  h += `<div class="card"><div class="btnrow"><button class="primary" id="rSubmit">交卷，看分數和詳解</button></div><div class="scorebox"></div></div>`;
  box.innerHTML = h;
  bindInputs(box);
  const wc = () => { const n = (st.w7.match(/[A-Za-z']+/g) || []).length; $("#w7n").textContent = n; $("#w7n").classList.toggle("warn", n < W.minWords); };
  $("#w7").addEventListener("input", e => { st.w7 = e.target.value; save(); wc(); }); wc();
  $$('input[name="w7score"]', box).forEach(r => r.addEventListener("change", () => { st.w7score = +r.value; save(); }));
  bindTimer(FLY.rw.minutes);
  $("#rSubmit").onclick = () => { grade("rw"); reveal("rw", box); $(".scorebox", box).scrollIntoView({ behavior: "smooth", block: "center" }); };
  if (st.results.rw) reveal("rw", box);
}

/* ---------- Speaking ---------- */
let rec = null;
function recBtn(id) { return `<span class="recwrap" data-rec="${id}"><button class="ghost recbtn">🎙️ 錄下我的回答</button><span class="recout"></span></span>`; }
document.addEventListener("click", async e => {
  const b = e.target.closest(".recbtn"); if (!b) return;
  const wrap = b.closest(".recwrap");
  if (rec && rec.state === "recording") { rec.stop(); return; }
  if (!navigator.mediaDevices || !window.MediaRecorder) { $(".recout", wrap).textContent = "這個瀏覽器不能錄音，可以直接大聲說出來。"; return; }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true }); const chunks = [];
    rec = new MediaRecorder(stream); rec.ondataavailable = ev => chunks.push(ev.data);
    rec.onstop = () => { stream.getTracks().forEach(t => t.stop()); const u = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); $(".recout", wrap).innerHTML = `<audio controls src="${u}"></audio>`; b.textContent = "🎙️ 重新錄"; b.classList.remove("on"); };
    rec.start(); b.textContent = "■ 停止錄音"; b.classList.add("on");
  } catch (err) { $(".recout", wrap).textContent = "沒有取得麥克風權限，可以直接大聲說出來。"; }
});
function modelLine(en, zh) { return `<details class="model"><summary>看範例回答</summary><p class="modeltext">${esc(en)}</p><p class="zh">${esc(zh)}</p></details>`; }
function renderSpeaking() {
  const box = $("#speakingBox"), [s1, s2, s3, s4] = SP.parts;
  let h = `<div class="card"><h2>Speaking 口說（約 7–9 分鐘，4 個部分）</h2><p>${esc(SP.intro.zh)}</p><p class="small">${esc(SP.intro.en)}</p><p class="small">在家練習：請家長或老師陪在旁邊。按「聽口試官說」播放問題，孩子用英文回答，可以錄音回聽，再打開範例比較。全部做完由家長或老師在最下面評分。</p></div>`;
  h += `<div class="card"><h3>暖身｜Name and age</h3>${SP.warmup.lines.map((l, i) => `<div class="q"><p>${voiceBtn("S0-" + (i + 1), l)}</p>${modelLine(SP.warmup.model[i], SP.warmup.modelZh[i])}</div>`).join("")}</div>`;
  // S1
  h += `<div class="card part">${partHead(s1)}<div class="two"><figure><figcaption>你的圖 Your picture</figcaption>${FLY.room(s1.yourPic)}</figure></div><p>${voiceBtn("S1-ex", "聽說明和例題")}　<span class="small">例：${esc(s1.example.examiner)} → <b>${esc(s1.example.you)}</b></span></p>`;
  s1.items.forEach(it => h += `<div class="q"><p><b class="qn">${it.n}</b> ${voiceBtn("S1-" + it.n)} ${recBtn("S1-" + it.n)}</p><details class="small"><summary>看口試官說的句子</summary><p>${esc(it.examiner)}</p></details>${modelLine(it.model, it.modelZh)}</div>`);
  h += `<details><summary>練習完再看：口試官的圖 Examiner's picture</summary><div class="two"><figure>${FLY.room(s1.examinerPic)}</figure></div></details><ul class="tips">${s1.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
  // S2
  const card = (c, ask) => `<div class="infocard"><h4>${esc(c.title)}</h4>${c.rows.map(r => `<p><b>${esc(r[0])}</b> ${ask ? "？" : esc(r[1])}</p>`).join("")}</div>`;
  h += `<div class="card part">${partHead(s2)}<h4>① 回答口試官（用你的卡片）</h4>${card(s2.yourCard)}<p>${voiceBtn("S2-intro", "聽說明")}</p>`;
  s2.answerQs.forEach((q, i) => h += `<div class="q"><p><b class="qn">${i + 1}</b> ${voiceBtn("S2a-" + (i + 1), "聽問題")} ${recBtn("S2a-" + (i + 1))}</p>${modelLine(q[1], "題目：" + q[0])}</div>`);
  h += `<h4>② 換你問口試官（看提示說出問句）</h4>${card(s2.askCard, true)}<p>${voiceBtn("S2-intro2", "聽說明")}</p>`;
  s2.askCard.rows.forEach((r, i) => h += `<div class="q"><p><b class="qn">${i + 6}</b> 提示：<b>${esc(r[0])}</b>　${recBtn("S2b-" + (i + 1))}</p><details class="model"><summary>看範例問句，再聽口試官回答</summary><p class="modeltext">${esc(r[1])}</p><p>${voiceBtn("S2b-" + (i + 1), "聽口試官回答")} <span class="small">${esc(r[2])}</span></p></details></div>`);
  h += `<ul class="tips">${s2.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
  // S3
  h += `<div class="card part">${partHead(s3)}<div class="story4">${FLY.storyS3.map((f, i) => `<figure><b>${i + 1}</b>${f()}</figure>`).join("")}</div><p>${voiceBtn("S3", "聽口試官說第 1 張圖")} ${recBtn("S3")}</p><details class="small"><summary>看口試官說的話</summary><p>${esc(s3.examinerStart)}</p></details>`;
  s3.models.forEach(m => h += `<div class="q"><p><b>圖 ${m.pic}</b></p>${modelLine(m.en, m.zh)}</div>`);
  h += `<ul class="tips">${s3.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
  // S4
  h += `<div class="card part">${partHead(s4)}<p>${voiceBtn("S4-intro", "聽說明")}</p>`;
  s4.items.forEach((it, i) => h += `<div class="q"><p><b class="qn">${i + 1}</b> ${voiceBtn("S4-" + (i + 1), "聽問題")} ${recBtn("S4-" + (i + 1))}</p><details class="small"><summary>看題目文字</summary><p>${esc(it.q)}</p></details>${modelLine(it.model, it.modelZh)}</div>`);
  h += `<ul class="tips">${s4.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>`;
  // rubric
  h += `<div class="card"><h3>家長／老師評分要點</h3><p class="small">每一項選 1–5 分，三項平均就是口說的盾牌估計。</p>${SP.criteria.map(([k, n, en, zh]) => `<div class="crit"><p><b>${esc(n)}</b><br><span class="small">${esc(zh)}　${esc(en)}</span></p><div class="stars">${SP.bands.map(([s, d]) => `<label title="${esc(d)}"><input type="radio" name="s-${k}" value="${s}" ${st.sRub[k] === s ? "checked" : ""}><span>${s}</span></label>`).join("")}</div></div>`).join("")}<ul class="small">${SP.bands.map(([s, d]) => `<li><b>${s}</b>　${esc(d)}</li>`).join("")}</ul><div class="btnrow"><button class="primary" id="sSubmit">算出口說盾牌</button></div><p id="sMsg"></p></div>`;
  box.innerHTML = h;
  SP.criteria.forEach(([k]) => $$(`input[name="s-${k}"]`, box).forEach(r => r.addEventListener("change", () => { st.sRub[k] = +r.value; save(); })));
  $("#sSubmit").onclick = () => {
    const vals = SP.criteria.map(([k]) => st.sRub[k]);
    if (vals.some(v => !v)) { $("#sMsg").textContent = "請三項都選好分數。"; return; }
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length, n = Math.max(1, Math.min(5, Math.round(avg)));
    st.results.speaking = { raw: n, max: 5, self: true, items: SP.criteria.map(([k, nm]) => ({ criterion: nm, score: st.sRub[k] })), at: new Date().toISOString() };
    st.done.speaking = true; save(); markTabs(); archive();
    $("#sMsg").innerHTML = `口說：${shieldHtml(n)}（約 ${n} 個盾牌，家長／老師評分）　<a href="#" data-go="report">看成績報告</a>`;
  };
}

/* ---------- report & history ---------- */
const PAPERS = [["listening", "Listening 聽力"], ["rw", "Reading & Writing 讀寫"], ["speaking", "Speaking 口說"]];
const sh = k => { const r = st.results[k]; return r ? (k === "speaking" ? r.raw : shields(r.raw, r.max)) : null; };
function total() { const got = PAPERS.filter(([k]) => st.results[k]); return got.length ? { sum: got.reduce((s, [k]) => s + sh(k), 0), n: got.length } : null; }
function verdict() {
  const v = PAPERS.map(([k]) => sh(k)); if (v.some(x => x == null)) return "";
  return v.every(x => x >= 4) ? "三科都有 4 個盾牌以上：可以開始準備下一級 A2 Key（KET）了！" : "有科目還不到 4 個盾牌：先針對下面「建議加強」的部分多練習。";
}
function archive() {
  const t = total(), entry = { id: st.attemptId, name: st.name, mode: st.mode, at: new Date().toISOString(), total: t ? t.sum : null, papers: {} };
  PAPERS.forEach(([k]) => { const r = st.results[k]; if (r) entry.papers[k] = { raw: r.raw, max: r.max, shields: sh(k), items: r.items }; });
  const i = history.findIndex(h => h.id === st.attemptId); if (i >= 0) history[i] = entry; else history.unshift(entry);
  history = history.slice(0, 30); save();
}
function reportText() {
  const t = total(); let s = `劍橋 A2 Flyers 模擬考 Test 1 成績報告\n學生：${st.name || "（未填）"}\n作答編號：${st.attemptId}\n日期：${new Date().toLocaleString("zh-TW")}\n聽力模式：${st.mode === "exam" ? "正式模式" : "練習模式"}\n\n`;
  PAPERS.forEach(([k, n]) => { const r = st.results[k]; s += r ? `${n}：${k === "speaking" ? "家長評分" : r.raw + "/" + r.max}，約 ${sh(k)} 個盾牌\n` : `${n}：尚未完成\n`; });
  if (t) s += `\n盾牌合計：${t.sum} / ${t.n * 5}\n${verdict()}\n`;
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (!r) return; s += `\n【${k === "rw" ? "Reading & Writing" : "Listening"} 逐題作答】\n`; r.items.forEach(x => { s += `${x.question_id}｜${x.skill}｜你的答案：${x.student_answer || "（空白）"}｜正確：${x.correct_answer}｜${x.is_correct ? "✔" : "✘"}${x.plays !== undefined ? "｜播放 " + x.plays + " 次" : ""}\n`; }); if (k === "rw") s += `Part 7 故事（${(st.w7.match(/[A-Za-z']+/g) || []).length} 字，評分 ${r.w7 ?? "未評"} / 5）：${st.w7 || "（空白）"}\n`; });
  if (st.results.speaking) s += `\n【Speaking 家長評分】\n${st.results.speaking.items.map(x => x.criterion + " " + x.score).join("、")}\n`;
  return s;
}
function openGmail(subject, body, msgEl) {
  const short = body.length > 1800 ? body.slice(0, 1800) + "\n…（內容較長，請在這裡貼上完整報告）" : body;
  if (navigator.clipboard) navigator.clipboard.writeText(body).catch(() => {});
  window.open("https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(COACH) + "&su=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(short), "_blank");
  if (msgEl) msgEl.textContent = "已開啟 Gmail 草稿（完整內容也已複製），確認後請自己按傳送。沒有 Gmail 可直接寫信到 " + COACH + "。";
}
function csv() {
  const rows = [["attempt_id", "student", "paper", "question_id", "part", "skill", "prompt", "student_answer", "correct_answer", "is_correct", "plays"]];
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (r) r.items.forEach(x => rows.push([st.attemptId, st.name, k, x.question_id, x.part, x.skill, x.prompt, x.student_answer, x.correct_answer, x.is_correct, x.plays ?? ""])); });
  return "\ufeff" + rows.map(r => r.map(c => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
}
function renderReport() {
  const box = $("#reportBox"), t = total();
  let h = `<div class="card"><h2>成績報告｜${esc(st.name || "（請到總覽填名字）")}</h2><div class="reportgrid">${PAPERS.map(([k, n]) => { const r = st.results[k]; return `<div class="rcell">${n}<b>${r ? shieldHtml(sh(k)) : "—"}</b><span class="small">${r ? (k === "speaking" ? "家長／老師評分" : `${r.raw} / ${r.max}`) : "尚未完成"}</span></div>`; }).join("")}</div>`;
  h += t ? `<p style="margin-top:14px">盾牌合計：<span class="big">${t.sum}</span> / ${t.n * 5}${t.n < 3 ? `（已完成 ${t.n} 科）` : ""}</p><p class="grade">${verdict()}</p>` : `<p>還沒有完成任何一科。先從 <a href="#" data-go="listening">Listening</a> 開始吧！</p>`;
  h += `<p class="small">正式 Flyers 每科最多 5 個盾牌、最少 1 個；劍橋官方說明「每科都拿到 4–5 個盾牌，就可以開始準備下一級考試」。本站盾牌是依答對比例估算（90% 以上 5 個、75% 以上 4 個、60% 以上 3 個、40% 以上 2 個），不是官方換算；口說和寫作 Part 7 由家長或老師評分。</p>`;
  const weak = [];
  ["listening", "rw"].forEach(k => { const r = st.results[k]; if (!r) return; const by = {}; r.items.forEach(x => { by[x.part] = by[x.part] || [0, 0, x.skill]; by[x.part][1]++; if (x.is_correct) by[x.part][0]++; }); Object.entries(by).forEach(([p, v]) => weak.push([k === "rw" ? "R&W " + p : p, v[2], v[0], v[1]])); });
  if (weak.length) h += `<h3>各部分答對題數</h3><div class="tablebox"><table><tr><th>部分</th><th>題型</th><th>答對</th></tr>${weak.map(w => `<tr><td>${w[0]}</td><td>${esc(w[1])}</td><td>${w[2]} / ${w[3]}${w[2] / w[3] < 0.6 ? "　⚠️ 建議加強" : ""}</td></tr>`).join("")}</table></div>`;
  h += `<div class="btnrow"><button class="primary" id="rpMail">寄給 Gary 教練看</button><button class="ghost" id="rpCopy">複製完整報告</button><button class="ghost" id="rpPdf">列印／存成 PDF</button><button class="ghost" id="rpCsv">下載逐題 CSV</button><button class="ghost" id="rpNew">開始新的一次作答</button></div><p class="small" id="rpMsg"></p></div>`;
  h += `<div class="card"><h3>作答紀錄（存在這台裝置）</h3>${history.length ? `<div class="tablebox"><table><tr><th>日期</th><th>名字</th><th>聽力</th><th>讀寫</th><th>口說</th><th>盾牌合計</th></tr>${history.map(x => `<tr><td>${new Date(x.at).toLocaleDateString("zh-TW")}</td><td>${esc(x.name || "")}</td>${PAPERS.map(([k]) => `<td>${x.papers[k] ? x.papers[k].shields + " 🛡️" + (k === "speaking" ? "" : `<br><span class="small">${x.papers[k].raw}/${x.papers[k].max}</span>`) : "—"}</td>`).join("")}<td>${x.total ?? "—"}</td></tr>`).join("")}</table></div>` : `<p class="small">還沒有紀錄。</p>`}</div>`;
  box.innerHTML = h;
  $("#rpMail").onclick = () => openGmail(`[劍橋 A2 Flyers 模擬考 Test 1] 成績報告 - ${st.name || "學生"}`, reportText(), $("#rpMsg"));
  $("#rpCopy").onclick = async () => { try { await navigator.clipboard.writeText(reportText()); $("#rpMsg").textContent = "已複製完整報告。"; } catch (e) { $("#rpMsg").textContent = "瀏覽器不允許自動複製，請改用列印／存成 PDF。"; } };
  $("#rpPdf").onclick = () => window.print();
  $("#rpCsv").onclick = () => { const u = URL.createObjectURL(new Blob([csv()], { type: "text/csv;charset=utf-8" })); const a = document.createElement("a"); a.href = u; a.download = `Flyers-Test1-${st.name || "student"}-${st.attemptId}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 10000); };
  $("#rpNew").onclick = e => { const b = e.target; if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "再按一次確認（舊成績會留在紀錄裡）"; return; } const keepName = st.name, keepMode = st.mode; st = blank(); st.name = keepName; st.mode = keepMode; save(); renderAll(); showTab("home"); };
}

function renderAll() { renderListening(); renderRW(); renderSpeaking(); markTabs(); }
renderAll();
window.__FLY_TEST__ = { get st() { return st; }, grade, reportText, csv, shields, isRight };
})();
