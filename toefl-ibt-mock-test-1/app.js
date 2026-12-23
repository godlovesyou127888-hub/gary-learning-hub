/* TOEFL iBT Mock Test 1 — Gary Learning Hub. No sign-up; everything stays in this browser. */
(function(){
"use strict";
const B = window.TOEFL, $ = s => document.querySelector(s), app = $("#app");
const EMAIL = "godlovesyou127888@gmail.com", KEY = "toefl1_state_v1", HKEY = "toefl1_history_v1";
const L = "ABCD";
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nl = s => esc(s).replace(/\n/g, "<br>");
const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
const put = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const SEC = {
  reading:  { zh:"閱讀 Reading",   min:30, items:50 },
  listening:{ zh:"聽力 Listening", min:29, items:47 },
  writing:  { zh:"寫作 Writing",   min:23, items:12 },
  speaking: { zh:"口說 Speaking",  min:8,  items:11 }
};
const ORDER = ["reading","listening","writing","speaking"];
const CLOCKS = { R:1800, L:1740, WB:360, WE:420, WD:600 };
const R = B.reading, LI = B.listening, W = B.writing, S = B.speaking, ST = B.strategy;

/* ---------- pages ---------- */
function buildPages(sec){
  const p = [];
  if (sec === "reading"){
    R.ctw.forEach(x => p.push({ t:"ctw", x, clock:"R" }));
    R.daily.forEach(x => p.push({ t:"daily", x, clock:"R" }));
    R.academic.forEach(x => p.push({ t:"acad", x, clock:"R" }));
  } else if (sec === "listening"){
    LI.lcr.forEach(x => p.push({ t:"lcr", x, clock:"L" }));
    LI.conv.forEach(x => p.push({ t:"lset", kind:"conv", x, clock:"L" }));
    LI.ann.forEach(x => p.push({ t:"lset", kind:"ann", x, clock:"L" }));
    LI.talk.forEach(x => p.push({ t:"lset", kind:"talk", x, clock:"L" }));
  } else if (sec === "writing"){
    W.bas.forEach(x => p.push({ t:"bas", x, clock:"WB" }));
    p.push({ t:"email", x:W.email, clock:"WE" });
    p.push({ t:"disc", x:W.disc, clock:"WD" });
  } else {
    p.push({ t:"sintro", kind:"repeat" });
    S.repeat.items.forEach((x, i) => p.push({ t:"repeat", x, i }));
    p.push({ t:"sintro", kind:"interview" });
    S.interview.items.forEach((x, i) => p.push({ t:"interview", x, i }));
  }
  return p;
}

/* ---------- state ---------- */
let st = null;      // {mode, secs, si, pi, ans:{}, clocks:{}, played:{}, done:[], name, start}
let tick = null, media = {};
function save(){ if (st) put(KEY, st); }
function newState(mode, secs){
  st = { mode, secs, si:0, pi:-1, ans:{}, clocks:{}, played:{}, rates:{}, done:[], start:Date.now() };
  Object.keys(CLOCKS).forEach(k => st.clocks[k] = CLOCKS[k]);
  save();
}
const curSec = () => st.secs[st.si];
let pages = [];

/* ---------- home ---------- */
function home(){
  stopAll(); $("#bar").classList.add("hide"); $("#hdr").classList.remove("hide");
  const saved = get(KEY), hist = get(HKEY) || [];
  let mode = "exam", pick = ORDER.slice();
  app.innerHTML = `
  ${saved && !saved.finished ? `<section class="card"><b>你有一份做到一半的模考。</b><p class="note" style="margin:6px 0 10px">錄音不會保留，其餘答案都在。</p><div class="seg"><button class="pri" id="resume">繼續作答</button><button id="drop">放棄，重新開始</button></div></section>` : ""}
  <section class="card">
   <h2 class="serif" style="font-size:24px;margin-bottom:10px">2026 新制 iBT 托福考什麼</h2>
   <table class="struct"><thead><tr><th>科目</th><th>題型</th><th>題數</th><th>時間</th></tr></thead><tbody>
    <tr><td>閱讀</td><td>Complete the Words 單字填空・Read in Daily Life 日常閱讀・Read an Academic Passage 學術文章</td><td>50</td><td>30 分</td></tr>
    <tr><td>聽力</td><td>Listen and Choose a Response 選擇回應・Conversation 對話・Announcement 公告・Academic Talk 學術講座</td><td>47</td><td>29 分</td></tr>
    <tr><td>寫作</td><td>Build a Sentence 句子重組（6 分）・Write an Email（7 分）・Academic Discussion 學術討論（10 分）</td><td>12</td><td>23 分</td></tr>
    <tr><td>口說</td><td>Listen and Repeat 聽後複述・Take an Interview 模擬訪談（每題 45 秒）</td><td>11</td><td>約 8 分</td></tr>
   </tbody></table>
   <p class="note" style="margin-top:10px">正式考試的閱讀和聽力會依你的表現調整難度（適性測驗），這份模考是固定題目、題數與時間照正式考試配置。成績換算為 1–6 級分，並附舊制 0–120 分對照，僅供估算。</p>
  </section>
  <section class="card grid2">
   <div>
    <h3 style="margin-bottom:10px">1. 選擇模式</h3>
    <div class="seg" id="modes"><button aria-pressed="true" data-m="exam">正式模考</button><button aria-pressed="false" data-m="practice">練習模式</button></div>
    <p class="note" id="modeNote">照正式考試計時，聽力每段只能播一次、不能回上一題，全部做完才看詳解。</p>
    <h3 style="margin:16px 0 10px">2. 選擇科目</h3>
    <div class="seg" id="secs">${ORDER.map(s => `<button aria-pressed="true" data-s="${s}">${SEC[s].zh}</button>`).join("")}</div>
    <p class="note">預設四科全考，約 1.5 小時。也可以只選一科。口說要用麥克風，建議用 Chrome 並戴耳機。</p>
    <p style="margin-top:16px"><button class="pri" id="go" style="min-width:220px">開始模考（免註冊）</button></p>
   </div>
   <div>
    <h3 style="margin-bottom:10px">高分策略總覽</h3>
    ${["ctw","lcr","bas","interview"].map(k => `<div class="tip"><b>${ {ctw:"閱讀・單字填空",lcr:"聽力・選擇回應",bas:"寫作・句子重組",interview:"口說・模擬訪談"}[k]}</b>${esc(ST.task[k].zh)}</div>`).join("")}
    ${hist.length ? `<h3 style="margin:16px 0 6px">最近成績</h3><ul class="hist">${hist.slice(0,5).map(h => `<li>${esc(new Date(h.at).toLocaleString("zh-TW"))}：${h.overall != null ? "總級分 " + h.overall : ""}${Object.keys(h.bands).map(s => "・" + SEC[s].zh.split(" ")[0] + " " + h.bands[s]).join("")}</li>`).join("")}</ul>` : ""}
   </div>
  </section>
  <section class="card"><p style="margin:0">對題目或托福準備有任何問題，隨時寫信給 Gary 教練：<a href="mailto:${EMAIL}?subject=${encodeURIComponent("TOEFL iBT 模擬考 Test 1 問題")}">${EMAIL}</a></p></section>`;
  const ms = app.querySelectorAll("#modes button");
  ms.forEach(b => b.onclick = () => { mode = b.dataset.m; ms.forEach(x => x.setAttribute("aria-pressed", x === b)); $("#modeNote").textContent = mode === "exam" ? "照正式考試計時，聽力每段只能播一次、不能回上一題，全部做完才看詳解。" : "時間只提醒不強制，音檔可重播、可回上一題，每科做完立刻看詳解。"; });
  app.querySelectorAll("#secs button").forEach(b => b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); pick = ORDER.filter(s => app.querySelector(`#secs [data-s=${s}]`).getAttribute("aria-pressed") === "true"); });
  $("#go").onclick = () => { if (!pick.length) { alertMsg("請至少選一科。"); return; } newState(mode, pick); sectionIntro(); };
  if ($("#resume")) { $("#resume").onclick = () => { st = saved; pages = buildPages(curSec()); st.pi < 0 ? sectionIntro() : render(); }; $("#drop").onclick = () => { put(KEY, null); home(); }; }
  window.scrollTo(0, 0);
}
function alertMsg(t){ const d = document.createElement("div"); d.className = "tip"; d.setAttribute("role","alert"); d.textContent = t; app.prepend(d); setTimeout(() => d.remove(), 4000); }

/* ---------- section intro ---------- */
function sectionIntro(){
  stopAll(); const s = curSec(); pages = buildPages(s); st.pi = -1; save();
  $("#hdr").classList.add("hide"); showBar(s, "準備開始", "");
  const tips = { reading:["ctw","daily","academic"], listening:["lcr","conv","ann","talk"], writing:["bas","email","disc"], speaking:["repeat","interview"] }[s];
  app.innerHTML = `<div class="page one" style="margin-top:20px"><div class="panel">
   <div class="kicker">第 ${st.si + 1} 科，共 ${st.secs.length} 科</div>
   <h2 class="serif" style="font-size:28px;margin-bottom:8px">${SEC[s].zh}</h2>
   <p>${SEC[s].items} 題・約 ${SEC[s].min} 分鐘。${s === "writing" ? "三個題型各自計時：句子重組 6 分、Email 7 分、學術討論 10 分。" : s === "speaking" ? "每題播完後會自動開始錄音，聽後複述約 12 秒、訪談每題 45 秒。" : st.mode === "exam" ? "時間到會自動進入下一科。" : ""}</p>
   ${s === "speaking" ? `<div class="tip"><b>先測試麥克風</b>按下面的按鈕，瀏覽器問你是否允許使用麥克風時選「允許」。沒有麥克風也能作答，做完再自己評分。<p style="margin:8px 0 0"><button id="mic">測試麥克風</button> <span id="micSt" class="note"></span></p></div>` : ""}
   ${tips.map(k => `<div class="tip"><b>高分策略</b>${esc(ST.task[k].zh)}<br><span class="note">${esc(ST.task[k].en)}</span></div>`).join("")}
   <p style="margin-top:16px"><button class="pri" id="begin">開始${SEC[s].zh.split(" ")[0]}</button></p>
  </div></div>`;
  if ($("#mic")) $("#mic").onclick = async () => { try { const m = await navigator.mediaDevices.getUserMedia({ audio:true }); m.getTracks().forEach(t => t.stop()); $("#micSt").textContent = "麥克風可以使用。"; } catch (e) { $("#micSt").textContent = "沒有取得麥克風，口說會改成自評。"; } };
  $("#begin").onclick = () => { st.pi = 0; save(); render(); };
  window.scrollTo(0, 0);
}
function showBar(s, prog, clock){ const b = $("#bar"); b.classList.remove("hide"); $("#barSec").textContent = SEC[s].zh; $("#barProg").textContent = prog; $("#barClock").textContent = clock; $("#barQuit").onclick = () => { if (confirmLeave()) { save(); home(); } }; }
function confirmLeave(){ return window.confirm("要離開嗎？答案會保留，之後可以從首頁繼續。"); }

/* ---------- timers ---------- */
function startClock(){
  clearInterval(tick); const pg = pages[st.pi]; const c = pg && pg.clock; const el = $("#barClock");
  if (!c) { el.textContent = ""; el.classList.remove("low"); return; }
  const show = () => { const v = Math.max(0, st.clocks[c]); el.textContent = (v <= 0 ? "時間到 " : "") + Math.floor(v / 60) + ":" + String(v % 60).padStart(2, "0"); el.classList.toggle("low", v <= 60); };
  show();
  tick = setInterval(() => {
    st.clocks[c]--; show(); if (st.clocks[c] % 10 === 0) save();
    if (st.clocks[c] <= 0 && st.mode === "exam") { clearInterval(tick); timeUp(c); }
  }, 1000);
}
function timeUp(c){
  let j = st.pi; while (j < pages.length && pages[j].clock === c) j++;
  alertMsg("這部分時間到了，自動進入下一部分。");
  if (j >= pages.length) endSection(); else { st.pi = j; save(); render(); }
}

/* ---------- render a page ---------- */
function render(){
  stopAll(); const s = curSec(), pg = pages[st.pi];
  const n = st.pi + 1, tot = pages.length;
  showBar(s, `第 ${n} / ${tot} 頁`, ""); $("#barTrack").style.width = (st.pi / tot * 100) + "%";
  const f = { ctw:pCtw, daily:pDaily, acad:pAcad, lcr:pLcr, lset:pLset, bas:pBas, email:pEmail, disc:pDisc, sintro:pSintro, repeat:pRepeat, interview:pInterview }[pg.t];
  app.innerHTML = f(pg) + navHtml(pg);
  wire(pg); startClock(); window.scrollTo(0, 0);
}
function navHtml(pg){
  const back = st.mode === "practice" && st.pi > 0 && !["repeat","interview"].includes(pg.t);
  return `<div class="nav">${back ? `<button id="prev">← 上一頁</button>` : "<span></span>"}<button class="pri" id="next">${st.pi === pages.length - 1 ? "完成這一科" : "下一頁 →"}</button></div>`;
}
function next(){
  const pg = pages[st.pi];
  if (st.mode === "exam" && pg.t !== "sintro" && unanswered(pg) && !window.confirm("這一頁還有題目沒作答，確定要繼續嗎？考試模式不能回來修改。")) return;
  if (st.pi >= pages.length - 1) endSection(); else { st.pi++; save(); render(); }
}
function unanswered(pg){
  if (pg.t === "ctw") return ctwWords(pg.x).some(w => !st.ans[pg.x.id + ":" + w.w]);
  if (["daily","acad","lset"].includes(pg.t)) return pg.x.qs.some((q, i) => st.ans[pg.x.id + "-" + (i + 1)] == null);
  if (pg.t === "lcr") return st.ans[pg.x.id] == null;
  if (pg.t === "bas") return (st.ans[pg.x.id] || []).filter(v => v != null).length < basTiles(pg.x).length;
  if (pg.t === "email" || pg.t === "disc") return !(st.ans[pg.x.id] || "").trim();
  return false;
}

/* ---------- Reading ---------- */
function ctwWords(x){ return [...x.text.matchAll(/\{([^}]+)\}/g)].map(m => { const w = m[1], k = Math.floor(w.length / 2); return { w, stem:w.slice(0, k), miss:w.slice(k) }; }); }
function pCtw(pg){
  const x = pg.x;
  const html = esc(x.text).replace(/\{([^}]+)\}/g, (m, w) => { const k = Math.floor(w.length / 2), key = x.id + ":" + w; return `<span class="wd"><span class="stem">${esc(w.slice(0, k))}</span><input data-k="${esc(key)}" maxlength="${w.length - k}" style="--n:${w.length - k}" placeholder="${"_".repeat(w.length - k)}" value="${esc(st.ans[key] || "")}" aria-label="填入 ${esc(w.slice(0, k))} 後面缺少的 ${w.length - k} 個字母" autocomplete="off" autocapitalize="off" spellcheck="false"></span>`; });
  return `<div class="page one"><div class="panel"><div class="kicker">Complete the Words</div><p class="dir">Fill in the missing letters in the paragraph. 在空格補上缺少的字母（底線數＝缺幾個字母）。</p><h3 style="margin-bottom:8px">${esc(x.title)}</h3><div class="ctw">${html}</div></div></div>`;
}
function qsHtml(x){
  return x.qs.map((q, i) => { const key = x.id + "-" + (i + 1); return `<div class="q"><div class="qt">${i + 1}. ${esc(q.q)}</div>${q.opts.map((o, j) => `<button class="opt" data-k="${key}" data-v="${j}" aria-pressed="${st.ans[key] === j}"><span class="l">${L[j]}</span><span>${esc(o)}</span></button>`).join("")}</div>`; }).join("");
}
function dailyText(x){
  if (x.kind === "email") return `<div class="mail"><div class="meta">${x.meta.map(esc).join("<br>")}</div>${x.body.map(p => `<p style="margin:0 0 8px">${esc(p)}</p>`).join("")}</div>`;
  if (x.kind === "chat") { const first = x.chat[0][0]; return `<div class="chat">${x.chat.map(m => `<div class="m ${m[0] === first ? "" : "r"}"><div class="who">${esc(m[0])} · ${esc(m[1])}</div>${esc(m[2])}</div>`).join("")}</div>`; }
  return `<div class="notice"><h3>${esc(x.head)}</h3><ul>${x.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ul></div>`;
}
function pDaily(pg){ return `<div class="page"><div class="panel"><div class="kicker">Read in Daily Life</div><p class="dir">Read the text and answer the questions.</p>${dailyText(pg.x)}</div><div class="panel">${qsHtml(pg.x)}</div></div>`; }
function pAcad(pg){ return `<div class="page"><div class="panel passage"><div class="kicker">Read an Academic Passage</div><h3 style="margin-bottom:10px">${esc(pg.x.title)}</h3>${pg.x.paras.map((p, i) => `<p><b style="color:var(--mute)">${i + 1}</b>　${esc(p)}</p>`).join("")}</div><div class="panel">${qsHtml(pg.x)}</div></div>`; }

/* ---------- Listening ---------- */
const AUD = id => "audio/" + id + ".mp3?v=1";
function playerHtml(id, label){
  const used = st.played[id] && st.mode === "exam";
  return `<div class="player"><button class="pri" id="play" ${used ? "disabled" : ""}>${used ? "已播放" : "▶ " + label}</button><span class="st" id="pst">${st.mode === "exam" ? "考試模式只能播放一次。" : "練習模式可重播。"}</span></div>`;
}
function pLcr(pg){
  const x = pg.x, key = x.id, show = st.mode === "practice" || st.played[key] === "ended";
  return `<div class="page one"><div class="panel"><div class="kicker">Listen and Choose a Response</div><p class="dir">You will hear a person speak. Choose the best response. 聽完一句話，選出最適當的回應。</p>${playerHtml(key, "播放")}
   <div id="qs" class="${show ? "" : "hide"}"><div class="q">${x.opts.map((o, j) => `<button class="opt" data-k="${key}" data-v="${j}" aria-pressed="${st.ans[key] === j}"><span class="l">${L[j]}</span><span>${esc(o)}</span></button>`).join("")}</div></div>
   ${show ? "" : `<div class="listen-art" id="wait">按「播放」後仔細聽，播完會出現選項。</div>`}</div></div>`;
}
function pLset(pg){
  const x = pg.x, show = st.mode === "practice" || st.played[x.id] === "ended";
  const kname = { conv:"Listen to a Conversation", ann:"Listen to an Announcement", talk:"Listen to an Academic Talk" }[pg.kind];
  return `<div class="page"><div class="panel"><div class="kicker">${kname}</div><h3 style="margin-bottom:8px">${esc(x.title)}</h3><p class="dir">Listen, then answer the questions. You may take notes. 可以邊聽邊做筆記。</p>${playerHtml(x.id, "播放音檔")}<div class="listen-art">🎧 ${pg.kind === "talk" ? "注意講者的結構：主題 → 例子 → 結論" : pg.kind === "ann" ? "注意目的、改變、要你做的事" : "注意問題 → 建議 → 決定"}</div></div>
   <div class="panel"><div id="qs" class="${show ? "" : "hide"}">${qsHtml(x)}</div>${show ? "" : `<p class="note" id="wait">播放完畢後會出現題目。</p>`}</div></div>`;
}

/* ---------- Writing ---------- */
function basTiles(x){ return [...x.resp.matchAll(/\{([^}]+)\}/g)].map(m => m[1]); }
function basOrder(x){ // stable shuffled display order per item
  let h = 0; for (const c of x.id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const idx = basTiles(x).map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (idx.every((v, i) => v === i)) idx.reverse(); return idx;
}
function pBas(pg){
  const x = pg.x, tiles = basTiles(x), a = st.ans[x.id] || [];
  let slot = 0;
  const line = esc(x.resp).replace(/\{([^}]+)\}/g, () => { const i = slot++, t = a[i]; return `<button class="slot ${t != null ? "full" : ""}" data-slot="${i}" aria-label="第 ${i + 1} 格">${t != null ? esc(tiles[t]) : "&nbsp;"}</button>`; });
  const used = new Set(a.filter(v => v != null));
  return `<div class="page one"><div class="panel bas"><div class="kicker">Build a Sentence・${W.bas.indexOf(x) + 1} / ${W.bas.length}</div><p class="dir">Make an appropriate sentence by putting the words in the correct order. 點選字塊排出正確的句子，點已放好的字可以拿回來。</p>
   <div class="ctx"><b>A：</b>${esc(x.ctx)}</div><div><b>B：</b></div><div class="line">${line}</div>
   <div class="tiles">${basOrder(x).map(i => `<button class="tile" data-tile="${i}" ${used.has(i) ? "disabled" : ""}>${esc(tiles[i])}</button>`).join("")}</div>
   <p style="margin-top:12px"><button id="clr">全部清除</button></p></div></div>`;
}
const wc = t => (t.trim().match(/[A-Za-z0-9'’-]+/g) || []).length;
function pEmail(pg){
  const x = pg.x;
  return `<div class="page"><div class="panel"><div class="kicker">Write an Email・7 分鐘</div><p>${esc(x.scenario)}</p><p><b>${esc(x.task)}</b></p><ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul><p class="note">Write as much as you can and in complete sentences.</p></div>
   <div class="panel"><div class="mail"><div class="meta">To: Ms. Rivera<br>Subject: Résumé workshop</div><textarea id="ta" data-k="${x.id}" spellcheck="false" aria-label="寫信內容">${esc(st.ans[x.id] || "")}</textarea><div class="wc" id="wc"></div></div></div></div>`;
}
function pDisc(pg){
  const x = pg.x;
  return `<div class="page"><div class="panel"><div class="kicker">Write for an Academic Discussion・10 分鐘</div><p class="dir">Your professor is teaching a class on ${esc(x.course.replace(/ \d+$/, "").toLowerCase())}. Write a post responding to the professor's question. Express and support your opinion and make a contribution to the discussion. An effective response will contain at least 100 words.</p>
   <div class="post"><div class="who">${esc(x.prof)}</div>${esc(x.post)}</div>
   <div class="post"><div class="who">${esc(x.s1[0])}</div>${esc(x.s1[1])}</div>
   <div class="post"><div class="who">${esc(x.s2[0])}</div>${esc(x.s2[1])}</div></div>
   <div class="panel"><textarea id="ta" data-k="${x.id}" spellcheck="false" aria-label="討論區回應">${esc(st.ans[x.id] || "")}</textarea><div class="wc" id="wc"></div></div></div>`;
}

/* ---------- Speaking ---------- */
function pSintro(pg){
  const r = pg.kind === "repeat" ? S.repeat : S.interview;
  return `<div class="page one"><div class="panel"><div class="kicker">${pg.kind === "repeat" ? "Listen and Repeat" : "Take an Interview"}</div><p>${esc(r.setting)}</p><p class="note">${esc(r.zhSetting)}</p><div class="tip"><b>高分策略</b>${esc(ST.task[pg.kind].zh)}</div></div></div>`;
}
function recHtml(id, secs){
  return `<div class="player"><button class="pri" id="play">▶ 播放題目</button><span class="st" id="pst">播完後會「嗶」一聲，接著自動錄音 ${secs} 秒。</span></div>
   <div class="rec" id="recBox"></div><div id="after"></div>`;
}
function pRepeat(pg){ return `<div class="page one"><div class="panel"><div class="kicker">Listen and Repeat・${pg.i + 1} / ${S.repeat.items.length}</div><p class="dir">Listen and repeat exactly what you hear. 聽完後一字不漏複述。</p><div class="listen-art">🏛️ Science museum guide training</div>${recHtml(pg.x.id, repeatSecs(pg.x))}</div></div>`; }
function pInterview(pg){ return `<div class="page one"><div class="panel"><div class="kicker">Take an Interview・${pg.i + 1} / ${S.interview.items.length}</div><p class="dir">Listen to the interviewer's question and answer it. You have ${S.interview.seconds} seconds. 聽完問題立刻回答，45 秒。</p><div class="listen-art">🎙️ Research study: How students use their free time</div>${recHtml(pg.x.id, S.interview.seconds)}</div></div>`; }
const repeatSecs = x => Math.min(14, Math.max(8, Math.round(x.text.split(" ").length * 0.75) + 4));

/* ---------- wiring ---------- */
function wire(pg){
  if ($("#prev")) $("#prev").onclick = () => { st.pi--; save(); render(); };
  $("#next").onclick = next;
  app.querySelectorAll(".ctw input").forEach(inp => inp.oninput = () => { st.ans[inp.dataset.k] = inp.value.trim(); save(); });
  app.querySelectorAll(".opt").forEach(b => b.onclick = () => { const k = b.dataset.k; st.ans[k] = +b.dataset.v; app.querySelectorAll(`.opt[data-k="${k}"]`).forEach(o => o.setAttribute("aria-pressed", o === b)); save(); });
  if (pg.t === "lcr" || pg.t === "lset") wireListen(pg.x.id);
  if (pg.t === "bas") wireBas(pg.x);
  const ta = $("#ta"); if (ta) { const upd = () => { $("#wc").textContent = "字數：" + wc(ta.value) + (pg.t === "disc" ? "（建議 100 字以上）" : ""); }; upd(); ta.oninput = () => { st.ans[ta.dataset.k] = ta.value; upd(); save(); }; }
  if (pg.t === "repeat" || pg.t === "interview") wireSpeak(pg);
}
function wireListen(id){
  const btn = $("#play"); if (!btn) return;
  btn.onclick = () => {
    const a = new Audio(AUD(id)); media.audio = a; btn.disabled = true; btn.textContent = "播放中…";
    if (st.mode === "exam") { st.played[id] = "started"; save(); }
    a.onended = () => { st.played[id] = "ended"; save(); $("#qs").classList.remove("hide"); const w = $("#wait"); if (w) w.remove(); if (st.mode === "practice") { btn.disabled = false; btn.textContent = "▶ 再聽一次"; } else btn.textContent = "已播放"; };
    a.onerror = () => { $("#pst").textContent = "音檔載入失敗，請重新整理頁面。"; btn.disabled = false; btn.textContent = "▶ 再試一次"; };
    a.play().catch(() => { btn.disabled = false; btn.textContent = "▶ 播放"; });
  };
}
function wireBas(x){
  const tiles = basTiles(x); let a = st.ans[x.id] || Array(tiles.length).fill(null);
  const set = () => { st.ans[x.id] = a; save(); render(); };
  app.querySelectorAll(".tile").forEach(t => t.onclick = () => { const i = a.indexOf(null); if (i < 0) return; a[i] = +t.dataset.tile; set(); });
  app.querySelectorAll(".slot").forEach(s => s.onclick = () => { const i = +s.dataset.slot; if (a[i] == null) return; a[i] = null; set(); });
  $("#clr").onclick = () => { a = Array(tiles.length).fill(null); set(); };
}
function beep(){ try { const c = new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + .25); setTimeout(() => c.close(), 500); } catch (e) {} }
function wireSpeak(pg){
  const x = pg.x, secs = pg.t === "repeat" ? repeatSecs(x) : S.interview.seconds, btn = $("#play");
  btn.onclick = () => {
    if (st.mode === "exam" && st.played[x.id]) return;
    btn.disabled = true; btn.textContent = "播放中…"; st.played[x.id] = true; save();
    const a = new Audio(AUD(x.id)); media.audio = a;
    a.onended = () => { beep(); setTimeout(() => record(x, secs, pg), 350); };
    a.onerror = () => { $("#pst").textContent = "音檔載入失敗，請重新整理頁面。"; btn.disabled = false; };
    a.play().catch(() => { btn.disabled = false; btn.textContent = "▶ 播放題目"; });
  };
}
async function record(x, secs, pg){
  const box = $("#recBox"); let stream = null, rec = null, chunks = [], heard = [];
  try { stream = await navigator.mediaDevices.getUserMedia({ audio:true }); media.stream = stream; rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data); rec.start(); media.rec = rec; } catch (e) { rec = null; }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let sr = null;
  if (SR && rec) { try { sr = new SR(); sr.lang = "en-US"; sr.continuous = true; sr.interimResults = false; sr.onresult = ev => { for (let i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) heard.push(ev.results[i][0].transcript); }; sr.onerror = () => {}; sr.start(); media.sr = sr; } catch (e) { sr = null; } }
  let left = secs;
  box.innerHTML = rec ? `<span class="dot"></span><b>錄音中</b><span class="big-count" id="cd">${left}</span><button id="stopRec">提早結束</button>` : `<b>${pg.t === "repeat" ? "請現在大聲複述" : "請現在開始回答"}（沒有取得麥克風，不會錄音）</b><span class="big-count" id="cd">${left}</span><button id="stopRec">結束</button>`;
  let finished = false;
  const finish = () => {
    if (finished) return; finished = true; clearInterval(media.cd);
    const done = () => {
      const k = x.id; st.ans[k] = st.ans[k] || {}; st.ans[k].heard = heard.join(" ").trim(); st.ans[k].recorded = !!rec;
      if (pg.t === "repeat" && st.ans[k].heard) st.ans[k].auto = repeatScore(x.text, st.ans[k].heard);
      save();
      const url = chunks.length ? URL.createObjectURL(new Blob(chunks, { type:(rec && rec.mimeType) || "audio/webm" })) : "";
      if (url) media.urls = (media.urls || []).concat(url);
      box.innerHTML = `<b style="color:var(--ok)">✓ 這題完成</b>`;
      $("#after").innerHTML = (url ? `<p style="margin:10px 0 4px">聽聽自己的回答：</p><audio controls src="${url}" style="width:100%"></audio>` : "") +
        (st.mode === "practice" && pg.t === "repeat" ? `<p class="note">${st.ans[k].heard ? "系統聽到：「" + esc(st.ans[k].heard) + "」，相符度約 " + st.ans[k].auto.pct + "%" : "這個瀏覽器沒有語音辨識，請在成績頁自己評分。"}</p><p>原句：${esc(x.text)}</p>` : "");
      if (stream) stream.getTracks().forEach(t => t.stop());
    };
    try { if (sr) sr.stop(); } catch (e) {}
    if (rec && rec.state !== "inactive") { rec.onstop = () => setTimeout(done, sr ? 700 : 0); rec.stop(); } else setTimeout(done, sr ? 700 : 0);
  };
  $("#stopRec").onclick = finish;
  media.cd = setInterval(() => { left--; const c = $("#cd"); if (c) c.textContent = left; if (left <= 0) finish(); }, 1000);
}
function words(s){ return s.toLowerCase().replace(/[’']/g, "'").match(/[a-z0-9']+/g) || []; }
function repeatScore(target, heard){
  const a = words(target), b = words(heard); const dp = Array(a.length + 1).fill(0).map(() => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  const pct = Math.round(dp[a.length][b.length] / a.length * 100);
  const score = pct >= 100 ? 5 : pct >= 85 ? 4 : pct >= 70 ? 3 : pct >= 50 ? 2 : pct > 0 ? 1 : 0;
  return { pct, score };
}
function stopAll(){
  clearInterval(tick); clearInterval(media.cd);
  try { media.audio && media.audio.pause(); } catch (e) {}
  try { media.sr && media.sr.abort(); } catch (e) {}
  try { media.rec && media.rec.state !== "inactive" && media.rec.stop(); } catch (e) {}
  try { media.stream && media.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
  const urls = media.urls; media = {}; if (urls) media.urls = urls;
}

/* ---------- section end, self-rating ---------- */
function endSection(){
  stopAll(); const s = curSec(); if (!st.done.includes(s)) st.done.push(s); save();
  if (s === "writing" || s === "speaking") return selfRate(s);
  afterSection();
}
function afterSection(){
  const s = curSec();
  if (st.mode === "practice") return showReview([s], true);
  goNext();
}
function goNext(){ if (st.si < st.secs.length - 1) { st.si++; save(); sectionIntro(); } else results(); }
function rubricBox(id, title, rub, extra){
  const r = st.rates[id] || [];
  return `<div class="panel" style="margin-bottom:14px"><h3 style="margin-bottom:6px">${esc(title)}</h3>${extra || ""}<div class="rate">${rub.map((x, i) => `<label><input type="checkbox" data-r="${id}" data-i="${i}" ${r[i] ? "checked" : ""}><span>${esc(x[0])}<br><span class="note">${esc(x[1])}</span></span></label>`).join("")}</div><p class="note">每勾一項 1 分，滿分 5 分。不確定時寧可少勾，分數比較準。</p></div>`;
}
function selfRate(s){
  $("#barClock").textContent = ""; showBar(s, "自我評分", "");
  let h = `<div class="page one" style="margin-top:20px"><div><div class="panel" style="margin-bottom:14px"><div class="kicker">自我評分</div><h2 class="serif" style="font-size:24px">${SEC[s].zh}：對照評分標準打分數</h2><p class="note">寫作和口說沒有標準答案，請對照範例和每一項標準，誠實勾選你做到的部分。想要老師批改，可以把作答寄給 Gary 教練。</p></div>`;
  if (s === "writing") {
    h += rubricBox("W-E", "Write an Email", W.email.rubric, `<details class="script"><summary>看你寫的 Email（${wc(st.ans["W-E"] || "")} 字）</summary><div>${esc(st.ans["W-E"] || "（沒有作答）")}</div></details><details class="script"><summary>看範文</summary><div>${esc(W.email.model)}</div></details>`);
    h += rubricBox("W-D", "Academic Discussion", W.disc.rubric, `<details class="script"><summary>看你的回應（${wc(st.ans["W-D"] || "")} 字）</summary><div>${esc(st.ans["W-D"] || "（沒有作答）")}</div></details><details class="script"><summary>看範文</summary><div>${esc(W.disc.model)}</div></details>`);
  } else {
    h += `<div class="panel" style="margin-bottom:14px"><h3 style="margin-bottom:6px">Listen and Repeat</h3><p class="note">有語音辨識的題目已自動打分，你可以調整。0＝沒說、5＝完全一樣。</p>${S.repeat.items.map(x => { const a = st.ans[x.id] || {}; const v = st.rates[x.id] != null ? st.rates[x.id] : a.auto ? a.auto.score : ""; return `<div style="margin:10px 0"><b>${esc(x.text)}</b><br><span class="note">${a.heard ? "系統聽到：" + esc(a.heard) + "（相符 " + a.auto.pct + "%）" : "沒有辨識結果，請回想自己說得如何"}</span><br><label>分數 <select data-sr="${x.id}"><option value="">請選</option>${[5,4,3,2,1,0].map(n => `<option ${String(v) === String(n) ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>`; }).join("")}</div>`;
    S.interview.items.forEach((x, i) => { h += rubricBox(x.id, `Interview ${i + 1}`, S.interview.rubric, `<p style="margin:0 0 6px">${esc(x.q)}</p><details class="script"><summary>看範例回答</summary><div>${esc(x.model)}</div></details>`); });
  }
  h += `<div class="nav"><span></span><button class="pri" id="rateDone">完成評分</button></div></div></div>`;
  app.innerHTML = h; window.scrollTo(0, 0);
  app.querySelectorAll("[data-r]").forEach(c => c.onchange = () => { const id = c.dataset.r; st.rates[id] = st.rates[id] || []; st.rates[id][+c.dataset.i] = c.checked; save(); });
  app.querySelectorAll("[data-sr]").forEach(c => c.onchange = () => { st.rates[c.dataset.sr] = c.value === "" ? null : +c.value; save(); });
  $("#rateDone").onclick = () => {
    if (s === "speaking") S.repeat.items.forEach(x => { if (st.rates[x.id] == null) { const a = st.ans[x.id] || {}; st.rates[x.id] = a.auto ? a.auto.score : 0; } });
    save(); afterSection();
  };
}

/* ---------- scoring ---------- */
const norm = t => String(t || "").trim().toLowerCase();
function itemList(sec){ // [{key, set, q, ok, your, right, type}]
  const out = [];
  if (sec === "reading") {
    R.ctw.forEach(x => ctwWords(x).forEach(w => { const k = x.id + ":" + w.w; out.push({ key:k, type:"ctw", set:x, w, ok:norm(st.ans[k]) === norm(w.miss), your:(st.ans[k] || ""), right:w.miss }); }));
    [...R.daily, ...R.academic].forEach(x => x.qs.forEach((q, i) => mc(out, x, q, i, R.daily.includes(x) ? "daily" : "academic")));
  } else if (sec === "listening") {
    LI.lcr.forEach(q => { const k = q.id; out.push({ key:k, type:"lcr", set:q, q, ok:st.ans[k] === q.a, your:st.ans[k], right:q.a }); });
    LI.conv.forEach(x => x.qs.forEach((q, i) => mc(out, x, q, i, "conv"))); LI.ann.forEach(x => x.qs.forEach((q, i) => mc(out, x, q, i, "ann"))); LI.talk.forEach(x => x.qs.forEach((q, i) => mc(out, x, q, i, "talk")));
  } else if (sec === "writing") {
    W.bas.forEach(x => { const t = basTiles(x), a = st.ans[x.id] || []; out.push({ key:x.id, type:"bas", set:x, ok:t.every((_, i) => a[i] === i) || basText(x, a) === basText(x, t.map((_, i) => i)), your:a, right:null }); });
  }
  return out;
}
function mc(out, x, q, i, type){ const k = x.id + "-" + (i + 1); out.push({ key:k, type, set:x, q, n:i + 1, ok:st.ans[k] === q.a, your:st.ans[k], right:q.a }); }
function basText(x, a){ const t = basTiles(x); let i = 0; return x.resp.replace(/\{([^}]+)\}/g, () => { const v = a[i++]; return v == null ? "___" : t[v]; }); }
const rubricPts = id => (st.rates[id] || []).filter(Boolean).length;
const BAND = { reading:[29,27,24,22,18,12,6,4,3,2], listening:[28,26,22,20,17,13,9,6,4,2], writing:[29,27,24,21,17,15,13,11,7,3], speaking:[28,27,25,23,20,18,16,13,10,5] };
const BANDS = [6,5.5,5,4.5,4,3.5,3,2.5,2,1.5];
function band(sec, s30){ const t = BAND[sec]; for (let i = 0; i < t.length; i++) if (s30 >= t[i]) return BANDS[i]; return 1; }
function scoreSec(sec){
  let raw, max;
  if (sec === "reading" || sec === "listening") { const it = itemList(sec); raw = it.filter(x => x.ok).length; max = it.length; }
  else if (sec === "writing") { raw = itemList(sec).filter(x => x.ok).length + rubricPts("W-E") + rubricPts("W-D"); max = 20; }
  else { raw = S.repeat.items.reduce((a, x) => a + (+st.rates[x.id] || 0), 0) + S.interview.items.reduce((a, x) => a + rubricPts(x.id), 0); max = 55; }
  const s30 = Math.round(raw / max * 30);
  return { raw, max, s30, band:band(sec, s30) };
}

/* ---------- results ---------- */
function results(){
  stopAll(); st.finished = true; save(); $("#bar").classList.add("hide"); $("#hdr").classList.remove("hide");
  const sc = {}; st.done.forEach(s => sc[s] = scoreSec(s));
  const secs = Object.keys(sc), avg = secs.reduce((a, s) => a + sc[s].band, 0) / (secs.length || 1);
  const overall = secs.length === 4 ? Math.round(avg * 2) / 2 : null, total = secs.length === 4 ? secs.reduce((a, s) => a + sc[s].s30, 0) : null;
  const hist = get(HKEY) || [];
  if (!st.logged) {
    const items = []; ["reading","listening","writing"].filter(s => sc[s]).forEach(s => itemList(s).forEach(x => items.push({ question_id:x.key, section:s, skill:x.q ? x.q.skill || x.type : x.type, student_answer:ansText(x, true), correct_answer:ansText(x, false), is_correct:x.ok })));
    hist.unshift({ at:Date.now(), mode:st.mode, bands:Object.fromEntries(secs.map(s => [s, sc[s].band])), raw:Object.fromEntries(secs.map(s => [s, sc[s].raw + "/" + sc[s].max])), overall, total, items });
    put(HKEY, hist.slice(0, 10)); st.logged = true; save();
  }
  const wrong = []; ["reading","listening","writing"].filter(s => sc[s]).forEach(s => itemList(s).filter(x => !x.ok).forEach(x => wrong.push(x.key)));
  const body = `TOEFL iBT 模擬考 Test 1 成績（${st.mode === "exam" ? "正式模考" : "練習模式"}）\n` + secs.map(s => `${SEC[s].zh}：${sc[s].band} 級分（${sc[s].raw}/${sc[s].max}）`).join("\n") + (overall != null ? `\n總級分：${overall}（約舊制 ${total}/120）` : "") + `\n錯題：${wrong.join(", ") || "無"}` + (st.ans["W-E"] ? `\n\n【Email】\n${st.ans["W-E"]}` : "") + (st.ans["W-D"] ? `\n\n【Academic Discussion】\n${st.ans["W-D"]}` : "");
  app.innerHTML = `<section class="card"><div class="kicker">模考完成</div><h2 class="serif" style="font-size:28px;margin-bottom:12px">${overall != null ? "總級分 " + overall + "（約舊制 " + total + " / 120）" : "這次的成績"}</h2>
   <div class="bands">${secs.map(s => `<div class="band"><div class="s">${SEC[s].zh}</div><div class="n">${sc[s].band}</div><div class="s">${s === "writing" || s === "speaking" ? "含自評，" : ""}${sc[s].raw} / ${sc[s].max} 分・約 ${sc[s].s30}/30</div></div>`).join("")}</div>
   <p class="note" style="margin-top:12px">級分依 ETS 公布的 1–6 級與 0–30 分對照表換算，這份模考是固定題目，結果只能當作估算。寫作與口說的分數包含你的自評。</p>
   <div class="seg noprint" style="margin-top:12px"><button class="pri" id="rvAll">看全部詳解</button><button id="rvWrong">只看錯題</button><button id="print">列印／存成 PDF</button><a class="btn" style="display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border:1.5px solid var(--line);border-radius:10px;text-decoration:none" href="mailto:${EMAIL}?subject=${encodeURIComponent("TOEFL iBT 模擬考 Test 1 成績")}&body=${encodeURIComponent(body.slice(0, 1800))}">把成績寄給 Gary 教練</a><button id="again">回首頁</button></div></section><div id="rv"></div>`;
  $("#rvAll").onclick = () => showReview(secs, false, false, true); $("#rvWrong").onclick = () => showReview(secs, false, true, true);
  $("#print").onclick = () => { showReview(secs, false, false, true); setTimeout(() => window.print(), 300); };
  $("#again").onclick = () => { put(KEY, null); home(); };
  window.scrollTo(0, 0);
}
function ansText(x, your){
  const v = your ? x.your : x.right;
  if (x.type === "ctw") return your ? (x.w.stem + (v || "")) : x.w.w;
  if (x.type === "bas") return basText(x.set, your ? (v || []) : basTiles(x.set).map((_, i) => i));
  return v == null ? "" : L[v];
}

/* ---------- review ---------- */
function tipBox(task, skill){
  const a = ST.task[task], b = skill && ST.skill[skill];
  return `<div class="tip"><b>高分策略提醒</b>${b ? esc(b.zh) + "<br><span class='note'>" + esc(b.en) + "</span><br>" : ""}${esc(a.zh)}<br><span class="note">${esc(a.en)}</span></div>`;
}
function expBox(zh, en){ return `<div class="exp zh"><b>中文詳解</b>${esc(zh)}</div><div class="exp en"><b>English explanation</b>${esc(en)}</div>`; }
function scriptOf(x){
  if (x.say) return x.say;
  if (x.lines) return x.lines.map(l => (l[0] === "W" ? "Woman: " : "Man: ") + l[2]).join("\n");
  return x.text;
}
function showReview(secs, practiceGate, wrongOnly, keepTop){
  const box = keepTop ? $("#rv") : app; let h = "";
  if (!keepTop) { $("#hdr").classList.add("hide"); showBar(curSec(), "詳解", ""); h += `<div class="card"><div class="kicker">練習模式</div><h2 class="serif" style="font-size:24px">${SEC[secs[0]].zh}：${scoreSec(secs[0]).band} 級分（${scoreSec(secs[0]).raw}/${scoreSec(secs[0]).max}）</h2><p class="note">看完詳解後按最下面的按鈕繼續。</p></div>`; }
  for (const s of secs) {
    h += `<section class="card"><h2 class="serif" style="font-size:22px;margin-bottom:6px">${SEC[s].zh} 詳解</h2>`;
    if (s === "reading" || s === "listening") {
      const it = itemList(s); let lastSet = null;
      it.forEach(x => {
        if (wrongOnly && x.ok) return;
        if (x.set !== lastSet && x.type !== "lcr") {
          lastSet = x.set;
          if (x.type === "ctw") h += `<h3 style="margin-top:16px">${esc(x.set.title)}</h3><details class="script"><summary>看完整段落與中譯</summary><div>${esc(x.set.text.replace(/[{}]/g, ""))}\n\n${esc(x.set.zh)}</div></details>${tipBox("ctw")}`;
          else if (x.type === "daily") h += `<h3 style="margin-top:16px">${esc(x.set.title)}</h3><details class="script"><summary>看原文</summary><div>${dailyText(x.set)}</div></details>`;
          else if (x.type === "academic") h += `<h3 style="margin-top:16px">${esc(x.set.title)}</h3><details class="script"><summary>看文章</summary><div>${esc(x.set.paras.join("\n\n"))}</div></details>`;
          else h += `<h3 style="margin-top:16px">${esc(x.set.title)}</h3><details class="script"><summary>看逐字稿</summary><div>${esc(scriptOf(x.set))}</div></details>`;
        }
        if (x.type === "ctw") h += `<div class="rv"><span class="res ${x.ok ? "ok" : "bad"}">${x.ok ? "✓" : "✗"} ${esc(x.w.w)}</span>　你填：${esc(x.w.stem)}<u>${esc(x.your || "（空白）")}</u>${expBox(x.set.notes[x.w.w], x.set.notesEn[x.w.w])}</div>`;
        else {
          const q = x.q;
          h += `<div class="rv"><div><span class="res ${x.ok ? "ok" : "bad"}">${x.ok ? "✓ 答對" : "✗ 答錯"}</span>　${x.type === "lcr" ? "<b>" + esc(q.id) + "</b>　" : x.n + ". "}${esc(q.q || "")}</div>
           ${x.type === "lcr" ? `<details class="script"><summary>看逐字稿</summary><div>${esc(q.say)}</div></details>` : ""}
           <ol type="A" style="margin:6px 0;padding-left:26px">${q.opts.map((o, j) => `<li style="${j === q.a ? "color:var(--ok);font-weight:700" : j === x.your ? "color:var(--bad);text-decoration:line-through" : ""}">${esc(o)}</li>`).join("")}</ol>
           <div class="note">正確答案 ${L[q.a]}・你的答案 ${x.your == null ? "未作答" : L[x.your]}</div>${expBox(q.zh, q.en)}${tipBox(x.type, q.skill)}</div>`;
        }
      });
    } else if (s === "writing") {
      itemList("writing").forEach((x, i) => {
        if (wrongOnly && x.ok) return;
        h += `<div class="rv"><div><span class="res ${x.ok ? "ok" : "bad"}">${x.ok ? "✓ 答對" : "✗ 答錯"}</span>　Build a Sentence ${i + 1}</div><p style="margin:6px 0">A：${esc(x.set.ctx)}<br>你的句子：${esc(basText(x.set, x.your))}<br><b style="color:var(--ok)">正確：${esc(basText(x.set, basTiles(x.set).map((_, k) => k)))}</b></p>${expBox(x.set.zh, x.set.en)}${i === 0 || !x.ok ? tipBox("bas") : ""}</div>`;
      });
      [["W-E", W.email, "email", "Write an Email"], ["W-D", W.disc, "disc", "Academic Discussion"]].forEach(([id, t, k, name]) => {
        h += `<div class="rv"><h3>${name}（自評 ${rubricPts(id)} / 5）</h3><details class="script"><summary>你的作答（${wc(st.ans[id] || "")} 字）</summary><div>${esc(st.ans[id] || "（沒有作答）")}</div></details><details class="script" open><summary>範文 Model response</summary><div>${esc(t.model)}</div></details><details class="script"><summary>範文中譯</summary><div>${esc(t.zhModel)}</div></details>${expBox(t.zh, t.en)}${tipBox(k)}</div>`;
      });
    } else {
      S.repeat.items.forEach(x => { const a = st.ans[x.id] || {}; h += `<div class="rv"><b>${esc(x.text)}</b>（${st.rates[x.id] != null ? st.rates[x.id] : "–"} / 5）<p class="note" style="margin:4px 0">${a.heard ? "系統聽到：" + esc(a.heard) : ""}</p>${expBox(x.zh + "　發音重點：" + x.tip[0], "Pronunciation focus: " + x.tip[1])}</div>`; });
      h += tipBox("repeat");
      S.interview.items.forEach((x, i) => { h += `<div class="rv"><h3>Interview ${i + 1}（自評 ${rubricPts(x.id)} / 5）</h3><p style="margin:4px 0">${esc(x.q)}</p><details class="script" open><summary>範例回答 Sample answer</summary><div>${esc(x.model)}</div></details>${expBox(x.zh, x.en)}</div>`; });
      h += tipBox("interview");
    }
    h += `</section>`;
  }
  if (practiceGate) h += `<div class="nav"><span></span><button class="pri" id="cont">${st.si < st.secs.length - 1 ? "繼續下一科 →" : "看總成績"}</button></div>`;
  box.innerHTML = h;
  if (practiceGate) { $("#cont").onclick = goNext; window.scrollTo(0, 0); }
  else if (keepTop) box.scrollIntoView({ behavior:"smooth" });
}

window.addEventListener("beforeunload", save);
home();
})();
