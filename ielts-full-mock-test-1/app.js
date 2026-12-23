(()=>{"use strict";
const KEY="ielts_full_mock_test_1_v1";
const L=window.IELTS_LISTENING,R=window.IELTS_READING,W=window.IELTS_WRITING,SP=window.IELTS_SPEAKING;
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const TYPE_ZH={gap:"填空（表格／筆記／句子完成）",mcq:"單選題",multi:"複選題 Choose TWO",matching:"配對題",headings:"段落標題配對",tfng:"是非題 T／F／NG",ynng:"作者觀點 Y／N／NG"};
const AUDIO_V="1";

/* ---------- state ---------- */
const blank=()=>({profile:{student:"",email:"",mode:"exam",target:"7.0"},ans:{L:{},R:{}},L:{started:false,submitted:false,part:0,played:[],plays:{}},R:{started:false,submitted:false,passage:1},W:{started:false,submitted:false,t1:"",t2:"",self:{}},S:{done:{},self:{}},timer:null,results:{},history:[],tab:"home"});
let S;try{S=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch{S=blank()}
for(const k of ["ans","L","R","W","S","results","profile"])S[k]=Object.assign(blank()[k],S[k]||{});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}};

/* ---------- scoring helpers ---------- */
const norm=s=>String(s||"").toLowerCase().replace(/[‘’]/g,"'").replace(/[“”"]/g,"").replace(/\s+/g," ").replace(/^[\s.,;:!?]+|[\s.,;:!?]+$/g,"").trim();
const normLoose=s=>norm(s).replace(/^£\s*/,"").replace(/\s*(pounds|pound)$/,"").replace(/\s+/g,"");
function gapOK(given,answers){const g=norm(given);if(!g)return false;const gl=normLoose(given);return answers.some(a=>norm(a)===g||normLoose(a)===gl)}
const L_TABLE=[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1],[0,0]];
const R_TABLE=[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3],[4,2.5],[2,2],[1,1],[0,0]];
const band=(raw,t)=>{for(const [m,b] of t)if(raw>=m)return b;return 0};
function roundBand(x){const n=Math.floor(x*4)/4,f=n%1;if(Math.abs(f-.25)<1e-9)return Math.floor(n)+.5;if(Math.abs(f-.75)<1e-9)return Math.ceil(n);return n}
const b1=x=>x==null?"—":Number(x).toFixed(1);

function allGroups(sec){const out=[];if(sec==="L")L.parts.forEach(p=>p.groups.forEach(g=>out.push({g,unit:p.part})));else R.passages.forEach(p=>p.groups.forEach(g=>out.push({g,unit:p.passage})));return out}
function score(sec){
  const A=S.ans[sec],items=[];
  for(const {g,unit} of allGroups(sec)){
    if(g.type==="multi"){
      const sel=(A["m"+g.numbers[0]]||[]).slice().sort();const hit=sel.filter(x=>g.answers.includes(x)).length;
      g.numbers.forEach((n,i)=>items.push({question_id:sec+n,n,unit,type:g.type,prompt:g.prompt,student_answer:sel.join(", "),correct_answer:g.answers.slice().sort().join(", "),is_correct:hit>i}));
      continue;}
    for(const it of g.items){
      const given=A[it.n]||"";let ok,correct;
      if(g.type==="gap"){ok=gapOK(given,it.answers);correct=it.answers[0]}
      else{ok=!!given&&String(given).toUpperCase()===String(it.answer).toUpperCase();correct=it.answer}
      items.push({question_id:sec+it.n,n:it.n,unit,type:g.type,prompt:it.prompt,student_answer:given,correct_answer:correct,is_correct:ok});
    }}
  items.sort((a,b)=>a.n-b.n);
  const raw=items.filter(i=>i.is_correct).length;
  return {raw,total:items.length,band:band(raw,sec==="L"?L_TABLE:R_TABLE),items,at:new Date().toISOString()};
}

/* ---------- tabs ---------- */
function setTab(t){S.tab=t;save();document.querySelectorAll("#tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===t?"true":"false"));
  document.querySelectorAll(".panel").forEach(p=>p.hidden=p.id!=="tab-"+t);
  if(t==="report")renderReport();window.scrollTo({top:0,behavior:"smooth"});updateTabDots()}
function updateTabDots(){const m={L:S.results.L,R:S.results.R,W:S.results.W,S:S.results.S};
  document.querySelectorAll("#tabs button").forEach(b=>{const r=m[b.dataset.tab];b.querySelector(".dot")?.remove();if(r){const d=document.createElement("span");d.className="dot";d.textContent="✓ "+b1(r.band);b.append(d)}})}
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-tab]");if(b)setTab(b.dataset.tab)});
document.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){e.preventDefault();setTab(g.dataset.go)}});

/* ---------- profile ---------- */
["student","email","mode","target"].forEach(id=>{const el=$(id);el.value=S.profile[id]||el.value;el.addEventListener("input",()=>{S.profile[id]=el.value;save()});el.addEventListener("change",()=>{S.profile[id]=el.value;save();if(id==="mode")renderL()})});

/* ---------- timer ---------- */
let tickH=null;
function startTimer(sec,label,seconds,onEnd){S.timer={sec,label,end:Date.now()+seconds*1000};save();runTimer(onEnd)}
const timerEnds={};
function runTimer(onEnd){if(onEnd&&S.timer)timerEnds[S.timer.sec]=onEnd;clearInterval(tickH);const bar=$("timerBar");
  const tick=()=>{if(!S.timer){bar.hidden=true;clearInterval(tickH);return}const left=(S.timer.end-Date.now())/1000;bar.hidden=false;$("timerLabel").textContent=S.timer.label;$("timerClock").textContent=fmt(left);bar.classList.toggle("low",left<300);
    if(left<=0){const s=S.timer.sec;S.timer=null;save();bar.hidden=true;clearInterval(tickH);(timerEnds[s]||(()=>{}))()}};
  tick();tickH=setInterval(tick,500)}
function stopTimer(sec){if(S.timer&&S.timer.sec===sec){S.timer=null;save();$("timerBar").hidden=true;clearInterval(tickH)}}
function showElapsed(label,txt){const bar=$("timerBar");bar.hidden=false;bar.classList.remove("low");$("timerLabel").textContent=label;$("timerClock").textContent=txt}

/* ---------- question rendering (shared) ---------- */
function control(sec,g,it,review){
  const A=S.ans[sec],dis=review?" disabled":"";
  if(g.type==="gap")return `<input class="gapIn" data-sec="${sec}" data-key="${it.n}" value="${esc(A[it.n]||"")}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Question ${it.n}"${dis}>`;
  if(g.type==="matching"||g.type==="headings"){const o=Object.keys(g.options).map(k=>`<option value="${k}"${A[it.n]===k?" selected":""}>${k}</option>`).join("");return `<select class="match" data-sec="${sec}" data-key="${it.n}" aria-label="Question ${it.n}"${dis}><option value="">選擇</option>${o}</select>`}
  return "";
}
function radios(sec,n,opts,review,withText){const A=S.ans[sec];return `<div class="opts">`+opts.map(([k,t])=>`<label><input type="radio" name="${sec}q${n}" data-sec="${sec}" data-key="${n}" value="${esc(k)}"${A[n]===k?" checked":""}${review?" disabled":""}><span>${withText?`<b>${esc(k)}</b>&nbsp; ${esc(t)}`:esc(k)}</span></label>`).join("")+`</div>`}
function tipBlock(o){return `<div class="ex"><b>中文詳解：</b>${esc(o.explain_zh)}</div><div class="exen"><b>English explanation:</b> ${esc(o.explain_en||"")}</div>`+(o.tip_zh?`<div class="tip"><b>高分策略提醒：</b>${esc(o.tip_zh)}<br><span class="en"><b>Strategy:</b> ${esc(o.tip_en||"")}</span></div>`:"")}
function fb(rec,o,alts){return `<div class="fb ${rec.is_correct?"ok":"bad"}"><div class="res">${rec.is_correct?"✓ 答對":"✗ 答錯"}｜你的答案：${esc(rec.student_answer||"（未作答）")}｜正確答案：${esc(rec.correct_answer)}${alts&&alts.length>1?`<span class="note">（也接受：${esc(alts.slice(1).join(" / "))}）</span>`:""}</div>${tipBlock(o)}</div>`}
function renderGroup(sec,g,review,recs){
  let h=`<div class="group" data-type="${g.type}">`;
  const range=g.range||(g.numbers?g.numbers.join("–"):"");
  h+=`<p class="instr">Questions ${esc(range)}</p><p class="instr" style="font-weight:400">${esc(g.instruction)}</p>`;
  if(g.heading)h+=`<p class="ghead">${esc(g.heading)}</p>`;
  if(g.type==="matching"||g.type==="headings")h+=`<div class="box">${g.type==="headings"?"<b>List of Headings</b>":""}${Object.entries(g.options).map(([k,v])=>`<div><b>${esc(k)}</b>&nbsp; ${esc(v)}</div>`).join("")}</div>`;
  if(g.type==="multi"){const sel=S.ans[sec]["m"+g.numbers[0]]||[];
    h+=`<div class="q"><span class="qn">${g.numbers.join("–")}</span>${esc(g.prompt)}<div class="opts">`+Object.entries(g.options).map(([k,t])=>`<label><input type="checkbox" data-sec="${sec}" data-multi="${g.numbers[0]}" value="${k}"${sel.includes(k)?" checked":""}${review?" disabled":""}><span><b>${k}</b>&nbsp; ${esc(t)}</span></label>`).join("")+`</div>`;
    if(review){const r=recs.filter(x=>g.numbers.includes(x.n));const hit=r.filter(x=>x.is_correct).length;
      h+=`<div class="fb ${hit===2?"ok":"bad"}"><div class="res">${hit===2?"✓ 兩個都對（2 分）":hit===1?"△ 對一個（1 分）":"✗ 都沒選對（0 分）"}｜你的答案：${esc(r[0].student_answer||"（未作答）")}｜正確答案：${esc(r[0].correct_answer)}（順序不拘）</div>${tipBlock(g)}</div>`}
    return h+`</div></div>`}
  for(const it of g.items){
    h+=`<div class="q" id="${sec}q${it.n}"><span class="qn">${it.n}</span>`;
    const ctrl=control(sec,g,it,review);
    if(g.type==="tfng")h+=esc(it.prompt)+radios(sec,it.n,[["TRUE"],["FALSE"],["NOT GIVEN"]],review);
    else if(g.type==="ynng")h+=esc(it.prompt)+radios(sec,it.n,[["YES"],["NO"],["NOT GIVEN"]],review);
    else if(g.type==="mcq")h+=esc(it.prompt)+radios(sec,it.n,Object.entries(it.options),review,true);
    else if(String(it.prompt).includes("___")){const [a,...b]=String(it.prompt).split("___");h+=esc(a)+ctrl+esc(b.join("___"))}
    else h+=esc(it.prompt)+" "+ctrl;
    if(review){const rec=recs.find(x=>x.n===it.n);h+=fb(rec,it,g.type==="gap"?it.answers:null)}
    h+=`</div>`}
  return h+`</div>`;
}
document.addEventListener("input",onAnswer);document.addEventListener("change",onAnswer);
function onAnswer(e){const t=e.target;const sec=t.dataset&&t.dataset.sec;if(!sec||!S.ans[sec])return;if(S[sec]&&S[sec].submitted)return;
  if(t.dataset.multi){const k="m"+t.dataset.multi;const boxes=[...document.querySelectorAll(`input[data-sec="${sec}"][data-multi="${t.dataset.multi}"]`)];let sel=boxes.filter(b=>b.checked).map(b=>b.value);
    if(sel.length>2){t.checked=false;sel=sel.filter(v=>v!==t.value);flash(t,"這題只能選兩個")}S.ans[sec][k]=sel}
  else if(t.type==="radio"){if(t.checked)S.ans[sec][t.dataset.key]=t.value}
  else S.ans[sec][t.dataset.key]=t.value;
  save();if(sec==="R")updateRCount()}
function flash(el,msg){const p=document.createElement("span");p.className="note";p.style.color="#b42318";p.textContent=" "+msg;el.closest("label").append(p);setTimeout(()=>p.remove(),2000)}
function answeredCount(sec){const A=S.ans[sec];let c=0;for(const {g} of allGroups(sec)){if(g.type==="multi")c+=Math.min(2,(A["m"+g.numbers[0]]||[]).length);else g.items.forEach(it=>{if(String(A[it.n]||"").trim())c++})}return c}

/* ---------- LISTENING ---------- */
let audio=null;
const partAudio=p=>`audio/part${p}.mp3?v=${AUDIO_V}`;
function transcriptHtml(p){return `<details><summary>Part ${p.part} 逐字稿 Transcript</summary><div class="transcript">${p.script.filter(s=>s.text).map(s=>`<p><span class="sp">${esc(s.speaker)}：</span>${esc(s.text)}</p>`).join("")}</div></details>`}
function renderL(){
  const el=$("tab-L"),st=S.L,exam=S.profile.mode!=="practice",review=st.submitted,res=S.results.L;
  let h=`<div class="card"><h2>IELTS Listening｜4 個 Part・40 題</h2>
  <p>${exam?"<b>正式模式：</b>按下開始後，四段音檔會依序自動播放，每段只播一次，不能暫停或倒轉。每段開始前有讀題時間，最後有 2 分鐘檢查答案。":"<b>練習模式：</b>每個 Part 都有自己的播放器，可以暫停、倒轉、重播。"}</p>
  <p class="note">請戴耳機、先調好音量。答案可以直接打在題目空格裡（電腦考的作法），拼字錯誤不給分。${esc(L.transcript_note_zh||"")}</p>`;
  if(review)h+=`<div class="scoreCard"><div class="metric main"><span>Listening Band（估算）</span><b>${b1(res.band)}</b></div><div class="metric"><span>答對題數</span><b>${res.raw}/40</b></div></div><div class="actions"><button class="secondary" data-go="report">看成績報告</button><button class="secondary" id="lRedo">清除聽力作答重考</button></div>`;
  else if(!st.started)h+=`<div class="actions"><button class="bigStart" id="lStart">▶ 開始聽力測驗</button><button class="secondary" id="lVol">🔊 音量測試</button></div><audio id="volAudio" src="audio/volume.mp3?v=${AUDIO_V}" preload="none"></audio>`;
  else if(exam)h+=`<div class="audioBox"><span id="lNow" class="statusLine"></span><button class="secondary" id="lResume" hidden></button></div>`;
  h+=`</div>`;
  if(st.started||review){
    for(const p of L.parts){
      h+=`<div class="card part"><div class="partHead"><div><p class="eyebrow" style="color:var(--p)">LISTENING · PART ${p.part}</p><h3 style="margin-top:0">${esc(p.title_en)}</h3></div></div><p class="context">${esc(p.context_zh)}</p>`;
      if(!exam||review)h+=`<div class="audioBox"><audio controls preload="none" src="${partAudio(p.part)}"></audio></div>`;
      if(review&&p.strategy_zh)h+=`<div class="strategy"><b>Part ${p.part} 高分策略：</b>${esc(p.strategy_zh)}<br><span class="en">${esc(p.strategy_en||"")}</span></div>`;
      h+=`<div class="${review?"locked":""}">`+p.groups.map(g=>renderGroup("L",g,review,res?res.items:[])).join("")+`</div>`;
      if(review)h+=transcriptHtml(p);
      h+=`</div>`}
    if(!review)h+=`<div class="card"><h3>交卷</h3><p class="note">已作答 <b id="lCount">${answeredCount("L")}</b>／40 題。正式模式在四段播完、2 分鐘檢查時間結束後會自動交卷。</p><div class="actions"><button class="green" id="lSubmit">交出聽力答案</button></div></div>`;
  }
  el.innerHTML=h;
  $("lStart")&&($("lStart").onclick=()=>{st.started=true;st.part=0;st.played=[];save();if(exam)playPart(1);renderL()});
  $("lVol")&&($("lVol").onclick=()=>{const a=$("volAudio");a.currentTime=0;a.play().catch(()=>alert("無法播放音檔，請檢查網路或改用其他瀏覽器。"))});
  $("lSubmit")&&($("lSubmit").onclick=()=>{const n=answeredCount("L");if(n<40&&!confirm(`還有 ${40-n} 題沒作答，確定要交卷嗎？`))return;submitL()});
  $("lRedo")&&($("lRedo").onclick=()=>{if(!confirm("確定要清除聽力作答與成績，重新考一次嗎？"))return;S.ans.L={};S.L={started:false,submitted:false,part:0,played:[],plays:{}};delete S.results.L;save();renderL();updateTabDots()});
  el.querySelectorAll("audio[controls]").forEach(a=>a.addEventListener("play",()=>{const m=a.src.match(/part(\d)/);if(m){st.plays[m[1]]=(st.plays[m[1]]||0)+1;save()}}));
  if(st.started&&!review&&exam){
    if(audio&&!audio.paused)updateNow();
    else if(S.timer&&S.timer.sec==="L")runTimer(submitL);
    else{const next=(st.played.length?Math.max(...st.played):0)+1;const b=$("lResume");
      if(next<=4){b.hidden=false;b.textContent=`▶ ${st.part&&!st.played.includes(st.part)?"上次播放中斷，從 Part "+next+" 開頭重新播放":"播放 Part "+next}`;b.onclick=()=>{b.hidden=true;playPart(next)};$("lNow").textContent="音檔尚未播放或已中斷。"}
      else{startTimer("L","Listening 檢查答案時間",120,submitL)}}
  }
}
function updateNow(){const n=$("lNow");if(!n||!audio)return;n.textContent=`Part ${S.L.part} 播放中… ${fmt(audio.currentTime)} / ${fmt(audio.duration||0)}`;showElapsed(`Listening Part ${S.L.part} 播放中（不能暫停）`,fmt(audio.currentTime))}
function playPart(n){
  const st=S.L;st.part=n;save();if(audio){audio.pause()}
  audio=new Audio(partAudio(n));audio.preload="auto";
  st.plays[n]=(st.plays[n]||0)+1;save();
  audio.addEventListener("timeupdate",updateNow);
  audio.addEventListener("ended",()=>{st.played.push(n);save();audio=null;
    if(n<4)setTimeout(()=>playPart(n+1),2500);
    else{startTimer("L","Listening 檢查答案時間",120,submitL);renderLStatus("四段音檔已播完，請在 2 分鐘內檢查答案。時間到會自動交卷。")}});
  audio.addEventListener("error",()=>{renderLStatus("音檔載入失敗。請檢查網路後重新整理，或在『開始』把模式改成練習模式。")});
  audio.play().catch(()=>{renderLStatus("瀏覽器擋住了自動播放，請按下方按鈕播放。");const b=$("lResume");if(b){b.hidden=false;b.textContent="▶ 播放 Part "+n;b.onclick=()=>{b.hidden=true;audio.play()}}});
  const sec=document.querySelectorAll("#tab-L .part")[n-1];if(sec&&n>1)sec.scrollIntoView({behavior:"smooth"});
}
function renderLStatus(t){const n=$("lNow");if(n)n.textContent=t}
function submitL(){if(audio){audio.pause();audio=null}stopTimer("L");S.L.submitted=true;S.results.L=Object.assign(score("L"),{mode:S.profile.mode,plays:S.L.plays});save();renderL();updateTabDots();$("tab-L").scrollIntoView()}

/* ---------- READING ---------- */
function renderR(){
  const el=$("tab-R"),st=S.R,review=st.submitted,res=S.results.R;
  let h=`<div class="card"><h2>IELTS Academic Reading｜3 篇・40 題・60 分鐘</h2><p>三篇文章難度遞增。正式考試沒有額外的謄寫時間，60 分鐘內要把答案都寫好。${review?"":"按下開始後計時 60 分鐘，時間到會自動交卷。"}</p><p class="note">${esc(R.note_zh||"")}</p>`;
  if(review)h+=`<div class="scoreCard"><div class="metric main"><span>Reading Band（估算）</span><b>${b1(res.band)}</b></div><div class="metric"><span>答對題數</span><b>${res.raw}/40</b></div></div><div class="actions"><button class="secondary" data-go="report">看成績報告</button><button class="secondary" id="rTrans">${st.showZh?"隱藏":"顯示"}文章中文翻譯</button><button class="secondary" id="rRedo">清除閱讀作答重考</button></div>`;
  else if(!st.started)h+=`<div class="actions"><button class="bigStart" id="rStart">▶ 開始閱讀測驗（60 分鐘）</button></div>`;
  h+=`</div>`;
  if(st.started||review){
    h+=`<div class="pnav">`+R.passages.map(p=>`<button class="${st.passage===p.passage?"":"secondary"}" data-pass="${p.passage}">Passage ${p.passage}｜Q${esc(p.range)}</button>`).join("")+`${review?"":`<span class="note" style="align-self:center">已作答 <b id="rCount">${answeredCount("R")}</b>／40</span>`}</div>`;
    const p=R.passages.find(x=>x.passage===st.passage)||R.passages[0];
    h+=`<div class="rwrap"><div class="card passage"><p class="eyebrow" style="color:var(--p)">READING PASSAGE ${p.passage}</p><h3 style="margin-top:4px">${esc(p.title)}</h3>${p.subtitle?`<p><i>${esc(p.subtitle)}</i></p>`:""}`+
      p.paragraphs.map((x,i)=>`<p><span class="pl">${esc(x.label)}</span>${esc(x.text)}${review&&st.showZh&&p.translation_zh?`<span class="zh">${esc(p.translation_zh[i]||"")}</span>`:""}</p>`).join("")+`</div>`;
    h+=`<div class="card rq ${review?"locked":""}"><p class="eyebrow" style="color:var(--p)">QUESTIONS ${esc(p.range)}</p>`;
    if(review&&p.strategy_zh)h+=`<div class="strategy"><b>Passage ${p.passage} 高分策略：</b>${esc(p.strategy_zh)}<br><span class="en">${esc(p.strategy_en||"")}</span></div>`;
    h+=p.groups.map(g=>renderGroup("R",g,review,res?res.items:[])).join("");
    const nxt=R.passages.find(x=>x.passage===p.passage+1);
    h+=`<div class="actions">${nxt?`<button class="secondary" data-pass="${nxt.passage}">下一篇 Passage ${nxt.passage} →</button>`:""}${review?"":`<button class="green" id="rSubmit">交出閱讀答案</button>`}</div></div></div>`;
  }
  el.innerHTML=h;
  el.querySelectorAll("[data-pass]").forEach(b=>b.onclick=()=>{st.passage=Number(b.dataset.pass);save();renderR();el.scrollIntoView()});
  $("rStart")&&($("rStart").onclick=()=>{st.started=true;st.passage=1;save();startTimer("R","Reading 剩餘時間",3600,submitR);renderR()});
  $("rSubmit")&&($("rSubmit").onclick=()=>{const n=answeredCount("R");if(n<40&&!confirm(`還有 ${40-n} 題沒作答，確定要交卷嗎？`))return;submitR()});
  $("rTrans")&&($("rTrans").onclick=()=>{st.showZh=!st.showZh;save();renderR()});
  $("rRedo")&&($("rRedo").onclick=()=>{if(!confirm("確定要清除閱讀作答與成績，重新考一次嗎？"))return;S.ans.R={};S.R={started:false,submitted:false,passage:1};delete S.results.R;save();renderR();updateTabDots()});
  if(st.started&&!review&&S.timer&&S.timer.sec==="R")runTimer(submitR);
}
function updateRCount(){const c=$("rCount");if(c)c.textContent=answeredCount("R")}
function submitR(){stopTimer("R");S.R.submitted=true;S.results.R=score("R");save();renderR();updateTabDots()}
setInterval(()=>{const c=$("lCount");if(c)c.textContent=answeredCount("L")},1500);

/* ---------- WRITING ---------- */
const wcount=t=>(String(t).trim().match(/[A-Za-z0-9’'£%.-]+/g)||[]).filter(w=>/[A-Za-z0-9]/.test(w)).length;
function chartSvg(c){
  const Wd=640,Ht=360,ml=48,mb=56,mt=40,mr=10,max=60,cols=["#0f5c7a","#14866d","#e0a526","#b8487a"];
  const gw=(Wd-ml-mr)/c.years.length,bw=(gw-28)/c.series.length;
  let s=`<svg viewBox="0 0 ${Wd} ${Ht}" role="img" aria-label="${esc(c.title)}" style="width:100%;height:auto;font-family:system-ui,sans-serif"><text x="${Wd/2}" y="20" text-anchor="middle" font-size="16" font-weight="700" fill="#1d2939">${esc(c.title)}</text>`;
  for(let v=0;v<=max;v+=10){const y=Ht-mb-(v/max)*(Ht-mb-mt);s+=`<line x1="${ml}" x2="${Wd-mr}" y1="${y}" y2="${y}" stroke="#e4e7ec"/><text x="${ml-8}" y="${y+4}" text-anchor="end" font-size="12" fill="#5d6b7a">${v}%</text>`}
  c.years.forEach((yr,i)=>{const x0=ml+i*gw+14;c.series.forEach((se,j)=>{const v=se.values[i],h=(v/max)*(Ht-mb-mt),x=x0+j*bw,y=Ht-mb-h;s+=`<rect x="${x}" y="${y}" width="${bw-4}" height="${h}" fill="${cols[j]}" rx="2"/><text x="${x+(bw-4)/2}" y="${y-4}" text-anchor="middle" font-size="11" fill="#1d2939">${v}</text>`});s+=`<text x="${ml+i*gw+gw/2}" y="${Ht-mb+18}" text-anchor="middle" font-size="13" fill="#1d2939">${esc(yr)}</text>`});
  c.series.forEach((se,j)=>{const x=ml+j*140;s+=`<rect x="${x}" y="${Ht-22}" width="14" height="14" fill="${cols[j]}"/><text x="${x+20}" y="${Ht-10}" font-size="13" fill="#1d2939">${esc(se.name)}</text>`});
  return s+`</svg><p class="note" style="text-align:center">${esc(c.note||"")}</p>`;
}
const SCORE_OPTS=["","4.0","4.5","5.0","5.5","6.0","6.5","7.0","7.5","8.0","8.5","9.0"];
function selfRate(prefix,criteria,store){return `<div class="selfRate">`+criteria.map(c=>`<label>${esc(c.name_zh)}<br><span class="en">${esc(c.name_en)}</span><select data-self="${prefix}" data-crit="${c.key}">${SCORE_OPTS.map(o=>`<option value="${o}"${(store[c.key]||"")===o?" selected":""}>${o||"自評分數"}</option>`).join("")}</select><span class="note">${esc(c.desc_zh)}</span></label>`).join("")+`</div>`}
function renderW(){
  const el=$("tab-W"),st=S.W,review=st.submitted;
  let h=`<div class="card"><h2>IELTS Academic Writing｜Task 1＋Task 2・60 分鐘</h2><p>建議 Task 1 用 20 分鐘、Task 2 用 40 分鐘。字數不足會被扣分（Task 1 至少 150 字、Task 2 至少 250 字）。${review?"":"按下開始後計時 60 分鐘，時間到會自動交卷。"}</p>`;
  if(!st.started&&!review)h+=`<div class="actions"><button class="bigStart" id="wStart">▶ 開始寫作測驗（60 分鐘）</button></div>`;
  if(review)h+=`<div class="actions"><button class="secondary" data-go="report">看成績報告</button><button class="secondary" id="wRedo">清除寫作重寫</button></div>`;
  h+=`</div>`;
  if(st.started||review){
    for(const t of W.tasks){const key="t"+t.task,txt=st[key]||"",n=wcount(txt);
      h+=`<div class="card part"><p class="eyebrow" style="color:var(--p)">WRITING TASK ${t.task}｜建議 ${t.minutes} 分鐘</p><div class="prompt">${esc(t.prompt_en)}</div><details><summary>題目中文說明</summary><p>${esc(t.prompt_zh)}</p></details>`;
      if(t.chart)h+=`<div class="chartWrap">${chartSvg(t.chart)}</div>`;
      h+=`<label>你的答案 Task ${t.task}<textarea class="essay" data-w="${key}" ${review?"readonly":""} spellcheck="false" placeholder="Write your answer here...">${esc(txt)}</textarea></label><p>字數：<span class="wc ${n>=t.min_words?"okc":"low"}" id="wc-${key}">${n}</span>／至少 ${t.min_words} 字</p>`;
      if(review){
        h+=`<h3>評分重點與範文分析</h3><ul>${t.points.map(p=>`<li>${esc(p.zh)}<br><span class="en">${esc(p.en)}</span></li>`).join("")}</ul>`;
        h+=`<h3>高分策略提醒</h3><ul>${t.tips.map(p=>`<li>${esc(p.zh)}<br><span class="en">${esc(p.en)}</span></li>`).join("")}</ul>`;
        h+=`<h3>Band 8 範文（${wcount(t.model_en)} 字）中英對照</h3><div class="twoCol"><div class="model">${esc(t.model_en)}</div><div class="model">${esc(t.model_zh)}</div></div>`;
        h+=`<h3>自評 Task ${t.task}</h3><p class="note">對照範文和下面四項，替自己打分數。想要準確分數，可以把作文寄給 Gary 教練批改。</p>${selfRate(key,W.criteria,(st.self[key]||{}))}`;
      }
      h+=`</div>`}
    if(!review)h+=`<div class="card"><div class="actions"><button class="green" id="wSubmit">交出寫作，查看範文與評分重點</button></div></div>`;
    else h+=`<div class="card"><h3>寫作估算</h3><div id="wBand"></div></div>`;
  }
  el.innerHTML=h;
  $("wStart")&&($("wStart").onclick=()=>{st.started=true;save();startTimer("W","Writing 剩餘時間",3600,submitW);renderW()});
  $("wSubmit")&&($("wSubmit").onclick=()=>{const a=wcount(st.t1||""),b=wcount(st.t2||"");if((a<150||b<250)&&!confirm(`Task 1 目前 ${a} 字、Task 2 目前 ${b} 字，有字數不足。確定要交卷嗎？`))return;submitW()});
  $("wRedo")&&($("wRedo").onclick=()=>{if(!confirm("確定要清除兩篇作文和自評，重新寫一次嗎？"))return;S.W={started:false,submitted:false,t1:"",t2:"",self:{}};delete S.results.W;save();renderW();updateTabDots()});
  el.querySelectorAll("textarea[data-w]").forEach(ta=>ta.addEventListener("input",()=>{st[ta.dataset.w]=ta.value;save();const n=wcount(ta.value),t=W.tasks.find(x=>"t"+x.task===ta.dataset.w),c=$("wc-"+ta.dataset.w);c.textContent=n;c.className="wc "+(n>=t.min_words?"okc":"low")}));
  el.querySelectorAll("select[data-self]").forEach(s=>s.onchange=()=>{const k=s.dataset.self;st.self[k]=st.self[k]||{};st.self[k][s.dataset.crit]=s.value;save();calcW()});
  if(review)calcW();
  if(st.started&&!review&&S.timer&&S.timer.sec==="W")runTimer(submitW);
}
function taskBand(o){const v=["TA","CC","LR","GRA"].map(k=>Number(o&&o[k]));if(v.some(x=>!x))return null;return roundBand(v.reduce((a,b)=>a+b,0)/4)}
function calcW(){const st=S.W,t1=taskBand(st.self.t1),t2=taskBand(st.self.t2),box=$("wBand");
  const words={t1:wcount(st.t1||""),t2:wcount(st.t2||"")};
  if(t1==null||t2==null){if(box)box.innerHTML=`<p class="note">兩個 Task 的四項都自評後，會算出寫作估算 Band（Task 2 權重是 Task 1 的兩倍）。</p>`;delete S.results.W;save();updateTabDots();return}
  const b=roundBand((t1+2*t2)/3);S.results.W={band:b,task1:t1,task2:t2,self:st.self,words,essays:{task1:st.t1||"",task2:st.t2||""},self_assessed:true,at:new Date().toISOString()};save();updateTabDots();
  if(box)box.innerHTML=`<div class="scoreCard"><div class="metric main"><span>Writing Band（自評估算）</span><b>${b1(b)}</b></div><div class="metric"><span>Task 1</span><b>${b1(t1)}</b></div><div class="metric"><span>Task 2</span><b>${b1(t2)}</b></div></div>`}
function submitW(){stopTimer("W");S.W.submitted=true;save();renderW();updateTabDots()}

/* ---------- SPEAKING ---------- */
let rec=null,recChunks=[],recUrls={},spTimer=null;
function spQuestions(part){const p=SP.parts.find(x=>x.part===part);const out=[];(p.topics||[]).forEach((t,ti)=>t.questions.forEach((q,qi)=>out.push(Object.assign({topic:t.topic,id:`p${part}_${ti}_${qi}`},q))));return out}
const spAudio=id=>`audio/sp_${id}.mp3?v=${AUDIO_V}`;
function renderS(){
  const el=$("tab-S"),st=S.S;
  let h=`<div class="card"><h2>IELTS Speaking｜Part 1–3・11–14 分鐘</h2><p>${esc(SP.note_zh)}</p><p class="note">每題可以先按「🔊 聽考官提問」，再按錄音開始回答。錄音只存在這個分頁，重新整理就會消失；想給 Gary 教練聽，請下載錄音檔再傳給他。</p><div class="actions"><button class="secondary" data-go="report">看成績報告</button></div></div>`;
  for(const p of SP.parts){
    h+=`<div class="card part"><p class="eyebrow" style="color:var(--p)">SPEAKING · PART ${p.part}</p><h3 style="margin-top:0">${esc(p.title)}</h3><p>${esc(p.intro_zh)}</p><div class="strategy"><b>高分策略：</b>${esc(p.strategy_zh)}<br><span class="en">${esc(p.strategy_en)}</span></div>`;
    if(p.part===2){
      const c=p.cue_card;
      h+=`<div class="cue"><b>${esc(c.task)}</b><p style="margin:4px 0">You should say:</p><ul>${c.prompts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="note" style="margin:0">You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.</p></div>
      <div class="recBar"><button class="secondary" data-say="p2_cue">🔊 聽考官說明</button><button id="p2go">▶ 開始：準備 1 分鐘 → 說 2 分鐘</button><span class="countdown" id="p2clock"></span><span id="p2label" class="statusLine"></span></div>
      <label>準備筆記（只寫關鍵字）<textarea id="p2notes" rows="3" style="width:100%">${esc(st.notes||"")}</textarea></label>
      ${recControls("p2")}
      <p class="note">追問：${esc(p.followup.join(" "))}</p>
      <details><summary>看範例回答（中英對照）與評分重點</summary><div class="twoCol"><div class="model">${esc(p.sample_en)}</div><div class="model">${esc(p.sample_zh)}</div></div><ul>${p.points.map(x=>`<li>${esc(x.zh)}<br><span class="en">${esc(x.en)}</span></li>`).join("")}</ul></details>`;
    }else{
      for(const q of spQuestions(p.part)){
        h+=`<div class="spq"><p style="margin:2px 0"><span class="note">${esc(q.topic)}</span><br><b>${esc(q.q)}</b></p><div class="recBar"><button class="secondary" data-say="${q.id}">🔊 聽考官提問</button>${recControls(q.id,p.seconds_per_q)}</div>
        <details><summary>看範例回答（中英對照）＋高分策略</summary><div class="twoCol"><div>${esc(q.sample_en)}</div><div>${esc(q.sample_zh)}</div></div><div class="fb ok" style="margin-left:0"><div class="tip"><b>高分策略提醒：</b>${esc(q.tip_zh)}<br><span class="en"><b>Strategy:</b> ${esc(q.tip_en)}</span></div></div></details></div>`}
    }
    h+=`</div>`}
  h+=`<div class="card"><h3>口說自評</h3><p class="note">聽自己的錄音，對照範例回答和四個評分項目打分數。</p>${selfRate("sp",SP.criteria,st.self||{})}<div id="sBand"></div></div>`;
  el.innerHTML=h;
  el.querySelectorAll("[data-say]").forEach(b=>b.onclick=()=>{const a=new Audio(spAudio(b.dataset.say));a.play().catch(()=>speakFallback(b.dataset.say))});
  el.querySelectorAll("[data-rec]").forEach(b=>b.onclick=()=>toggleRec(b.dataset.rec,Number(b.dataset.secs||0)));
  $("p2go").onclick=p2flow;$("p2notes").oninput=e=>{st.notes=e.target.value;save()};
  el.querySelectorAll("select[data-self]").forEach(s=>s.onchange=()=>{st.self[s.dataset.crit]=s.value;save();calcS()});
  for(const id in recUrls)showRec(id);calcS();
}
function speakFallback(id){if(!("speechSynthesis" in window))return;let text="";const p2=SP.parts.find(p=>p.part===2);if(id==="p2_cue")text="Now I'm going to give you a topic, and I'd like you to talk about it for one to two minutes. "+p2.cue_card.task;else{for(const pt of [1,3]){const q=spQuestions(pt).find(x=>x.id===id);if(q)text=q.q}}const u=new SpeechSynthesisUtterance(text);u.lang="en-GB";speechSynthesis.cancel();speechSynthesis.speak(u)}
function recControls(id,secs){return `<button data-rec="${id}" data-secs="${secs||0}" id="rb-${id}">● 錄音</button><span class="recDot" id="rd-${id}"></span><span class="statusLine" id="rs-${id}">${secs?`建議 ${secs} 秒內`:""}</span><span id="ra-${id}"></span>`}
async function toggleRec(id,secs){
  if(rec&&rec.state==="recording"){const same=rec._id===id;rec.stop();if(same)return}
  if(!navigator.mediaDevices||!window.MediaRecorder){$("rs-"+id).textContent="這個瀏覽器不支援錄音，可改用手機錄音 App。";return}
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});recChunks=[];rec=new MediaRecorder(stream);rec._id=id;const t0=Date.now();
    rec.ondataavailable=e=>recChunks.push(e.data);
    rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());clearInterval(spTimer);const blob=new Blob(recChunks,{type:rec.mimeType||"audio/webm"});if(recUrls[id])URL.revokeObjectURL(recUrls[id].url);recUrls[id]={url:URL.createObjectURL(blob),sec:Math.round((Date.now()-t0)/1000),type:blob.type};S.S.done[id]=recUrls[id].sec;save();$("rd-"+id).classList.remove("on");$("rb-"+id).textContent="● 重錄";showRec(id)};
    rec.start();$("rd-"+id).classList.add("on");$("rb-"+id).textContent="■ 停止";
    clearInterval(spTimer);spTimer=setInterval(()=>{const s=Math.round((Date.now()-t0)/1000);$("rs-"+id).textContent=`錄音中 ${fmt(s)}${secs?`／建議 ${secs} 秒`:""}`;if(secs&&s>=secs+15&&rec.state==="recording")rec.stop()},500);
  }catch(e){$("rs-"+id).textContent="無法使用麥克風，請在瀏覽器允許麥克風權限。"}
}
function showRec(id){const r=recUrls[id],box=$("ra-"+id);if(!r||!box)return;const ext=/mp4/.test(r.type)?"m4a":/ogg/.test(r.type)?"ogg":"webm";box.innerHTML=`<audio controls src="${r.url}"></audio> <a href="${r.url}" download="ielts-speaking-${id}.${ext}">下載</a>`;$("rs-"+id).textContent=`已錄 ${r.sec} 秒`}
function p2flow(){const clock=$("p2clock"),lab=$("p2label"),btn=$("p2go");btn.disabled=true;let left=60;lab.textContent="準備時間：寫關鍵字";clock.textContent=fmt(left);
  const t=setInterval(()=>{left--;clock.textContent=fmt(left);if(left<=0){clearInterval(t);lab.textContent="開始說！建議說滿 2 分鐘";toggleRec("p2",120);let talk=120;clock.textContent=fmt(talk);const t2=setInterval(()=>{talk--;clock.textContent=fmt(talk);if(talk<=0){clearInterval(t2);lab.textContent="時間到，謝謝。";if(rec&&rec.state==="recording"&&rec._id==="p2")rec.stop();btn.disabled=false;btn.textContent="▶ 再練一次"}},1000)}},1000)}
function calcS(){const o=S.S.self||{},v=["FC","LR","GRA","P"].map(k=>Number(o[k]));const box=$("sBand");
  if(v.some(x=>!x)){if(box)box.innerHTML=`<p class="note">四項都自評後會算出口說估算 Band。</p>`;delete S.results.S;save();updateTabDots();return}
  const b=roundBand(v.reduce((a,c)=>a+c,0)/4);S.results.S={band:b,self:o,recorded:Object.assign({},S.S.done),self_assessed:true,at:new Date().toISOString()};save();updateTabDots();
  if(box)box.innerHTML=`<div class="scoreCard"><div class="metric main"><span>Speaking Band（自評估算）</span><b>${b1(b)}</b></div></div>`}

/* ---------- REPORT ---------- */
function overall(){const r=S.results;const parts=["L","R","W","S"].map(k=>r[k]&&r[k].band);if(parts.some(x=>x==null))return null;return roundBand(parts.reduce((a,b)=>a+b,0)/4)}
function typeBreak(sec){const r=S.results[sec];if(!r)return"";const m={};r.items.forEach(i=>{const k=TYPE_ZH[i.type]||i.type;m[k]=m[k]||{c:0,t:0};m[k].t++;if(i.is_correct)m[k].c++});
  return `<table class="typeTable"><thead><tr><th>題型</th><th>答對</th><th>正確率</th></tr></thead><tbody>`+Object.entries(m).sort((a,b)=>a[1].c/a[1].t-b[1].c/b[1].t).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.c}/${v.t}</td><td><div class="bar"><i style="width:${Math.round(v.c/v.t*100)}%"></i></div>${Math.round(v.c/v.t*100)}%</td></tr>`).join("")+`</tbody></table>`}
function weakest(){const r=S.results;const arr=["L","R","W","S"].filter(k=>r[k]).map(k=>[k,r[k].band]);if(!arr.length)return null;return arr.sort((a,b)=>a[1]-b[1])[0]}
const NAME={L:"Listening 聽力",R:"Reading 閱讀",W:"Writing 寫作",S:"Speaking 口說"};
const NEXT={L:["/ielts-listening-accent-lab/","IELTS Listening Accent Lab"],R:["/ielts-reading-speed-lab/","IELTS Reading Speed Lab"],W:["/ielts-task2-idea-builder/","IELTS Task 2 Idea Builder"],S:["/ielts-speaking-daily-5/","IELTS Speaking Daily 5"]};
function renderReport(){
  const r=S.results,ov=overall(),wk=weakest(),tg=Number(S.profile.target||7);
  let h=`<div class="card"><h2>成績報告</h2><p class="note">聽力和閱讀依答對題數換算（練習用估算表）；寫作和口說為自評估算。四科平均後依 IELTS 規則進位（.25 進到 .5、.75 進到下一分）。</p><div class="scoreCard">
  <div class="metric main"><span>Overall Band（估算）</span><b>${ov==null?"—":b1(ov)}</b></div>
  ${["L","R","W","S"].map(k=>`<div class="metric"><span>${NAME[k]}${r[k]&&r[k].raw!=null?`｜${r[k].raw}/40`:""}${r[k]&&r[k].self_assessed?"｜自評":""}</span><b>${r[k]?b1(r[k].band):"—"}</b>${r[k]?"":`<a href="#" data-go="${k}">去作答 →</a>`}</div>`).join("")}</div>`;
  if(ov==null)h+=`<p class="note">四科都完成後才會算出 Overall Band。</p>`;
  if(wk)h+=`<div class="strategy"><b>目前最需要加強：${NAME[wk[0]]}（${b1(wk[1])}）</b>${wk[1]<tg?`，離你的目標 ${tg.toFixed(1)} 還差 ${(tg-wk[1]).toFixed(1)}。`:"，已達到你的目標。"}<br>建議下一步：<a href="${NEXT[wk[0]][0]}">${NEXT[wk[0]][1]}</a>，練完再回來做下一次模考驗證。</div>`;
  h+=`<div class="actions"><button id="dlJson" class="secondary">下載完整紀錄 JSON</button><button id="printRep" class="secondary">列印／存成 PDF</button><button id="sendCoach">寄送完整結果給 Gary 教練</button><button id="resetAll" class="danger">全部清除重新開始</button></div><p id="repStatus" class="note" role="status"></p></div>`;
  for(const k of ["L","R"])if(r[k]){
    h+=`<div class="card"><h3>${NAME[k]}｜題型正確率（由低到高）</h3>${typeBreak(k)}<details><summary>逐題作答紀錄</summary><table class="typeTable"><thead><tr><th>題號</th><th>你的答案</th><th>正確答案</th><th></th></tr></thead><tbody>${r[k].items.map(i=>`<tr><td><a href="#" data-jump="${k}${i.n}">${i.n}</a></td><td>${esc(i.student_answer||"—")}</td><td>${esc(i.correct_answer)}</td><td>${i.is_correct?"✓":"✗"}</td></tr>`).join("")}</tbody></table></details></div>`}
  if(S.history.length)h+=`<div class="card"><h3>歷次紀錄</h3><table class="typeTable"><thead><tr><th>時間</th><th>L</th><th>R</th><th>W</th><th>S</th><th>Overall</th></tr></thead><tbody>${S.history.map(x=>`<tr><td>${esc(x.at.slice(0,16).replace("T"," "))}</td><td>${b1(x.L)}</td><td>${b1(x.R)}</td><td>${b1(x.W)}</td><td>${b1(x.S)}</td><td>${b1(x.overall)}</td></tr>`).join("")}</tbody></table></div>`;
  const el=$("tab-report");el.innerHTML=h;
  el.querySelectorAll("[data-jump]").forEach(a=>a.onclick=e=>{e.preventDefault();const sec=a.dataset.jump[0],n=Number(a.dataset.jump.slice(1));if(sec==="R"){const p=R.passages.find(p=>p.groups.some(g=>(g.items||[]).some(i=>i.n===n)||(g.numbers||[]).includes(n)));S.R.passage=p.passage;renderR()}setTab(sec);setTimeout(()=>{const q=$(sec+"q"+n);q&&q.scrollIntoView({block:"center"})},350)});
  $("dlJson").onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(payload(),null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=u;a.download="ielts-full-mock-1-"+(S.profile.student||"result")+".json";a.click();setTimeout(()=>URL.revokeObjectURL(u),8000)};
  $("printRep").onclick=()=>window.print();
  $("sendCoach").onclick=sendCoach;
  $("resetAll").onclick=()=>{if(!confirm("會清除四科所有作答、作文和成績（歷次紀錄保留）。確定嗎？"))return;const keep={history:S.history,profile:S.profile};if(ov!=null)keep.history.unshift({at:new Date().toISOString(),L:r.L.band,R:r.R.band,W:r.W.band,S:r.S.band,overall:ov});S=Object.assign(blank(),keep);save();renderAll();setTab("home")};
}
function payload(){const r=S.results;return {test:"IELTS Academic Full Mock Test 1 (Gary original)",page:location.href,student_name:S.profile.student,email:S.profile.email,target_band:S.profile.target,listening_mode:S.profile.mode,overall_band:overall(),bands:{listening:r.L?r.L.band:null,reading:r.R?r.R.band:null,writing:r.W?r.W.band:null,speaking:r.S?r.S.band:null},raw:{listening:r.L?r.L.raw:null,reading:r.R?r.R.raw:null},listening_play_counts:r.L?r.L.plays:null,
  item_results:[...(r.L?r.L.items.map(i=>Object.assign({section:"Listening",skill:"Part "+i.unit+"｜"+(TYPE_ZH[i.type]||i.type)},i)):[]),...(r.R?r.R.items.map(i=>Object.assign({section:"Reading",skill:"Passage "+i.unit+"｜"+(TYPE_ZH[i.type]||i.type)},i)):[])],
  writing:r.W?{task1_band:r.W.task1,task2_band:r.W.task2,self_scores:r.W.self,words:r.W.words,task1_text:S.W.t1,task2_text:S.W.t2}:{task1_text:S.W.t1,task2_text:S.W.t2},speaking:r.S?{self_scores:r.S.self,recorded_seconds:r.S.recorded}:null,generated_at:new Date().toISOString()}}
function sendCoach(){
  if(!S.profile.student){$("repStatus").textContent="請先到「開始」填寫姓名，再寄送。";return}
  const p=payload(),id="IELTS-FULL1-"+Date.now();const wrongL=(S.results.L?S.results.L.items.filter(i=>!i.is_correct).map(i=>i.n):[]).join(", "),wrongR=(S.results.R?S.results.R.items.filter(i=>!i.is_correct).map(i=>i.n):[]).join(", ");
  const body={submission_id:id,submitted_at:new Date().toISOString(),assessment_type:"IELTS Academic Full Mock Test 1｜四科完整模考",source_page:location.href,student_name:p.student_name,email:p.email||"",
    summary:["IELTS Academic Full Mock Test 1","Overall："+b1(p.overall_band),"Listening："+b1(p.bands.listening)+(p.raw.listening!=null?"（"+p.raw.listening+"/40）":""),"Reading："+b1(p.bands.reading)+(p.raw.reading!=null?"（"+p.raw.reading+"/40）":""),"Writing（自評）："+b1(p.bands.writing),"Speaking（自評）："+b1(p.bands.speaking),"聽力錯題："+(wrongL||"無"),"閱讀錯題："+(wrongR||"無")].join("\n"),
    task1_essay:S.W.t1||"",task2_essay:S.W.t2||"",responses_json:JSON.stringify(p)};
  const f=document.createElement("form");Object.entries(body).forEach(([k,v])=>{const i=document.createElement("input");i.type="hidden";i.name=k;i.value=String(v);f.append(i)});document.body.append(f);
  if(window.GaryCoachEmail)window.GaryCoachEmail.sendForm(f);f.remove();
  $("repStatus").textContent="已開啟寄送視窗：請複製完整報告，再用 Gmail 草稿寄給 Gary 教練。按下 Gmail 的傳送才算寄出。";
}

/* ---------- boot ---------- */
function renderAll(){["student","email","mode","target"].forEach(id=>{$(id).value=S.profile[id]||$(id).value});renderL();renderR();renderW();renderS()}
renderAll();setTab(S.tab||"home");
if(S.timer){const m={R:submitR,W:submitW,L:submitL};if(m[S.timer.sec])runTimer(m[S.timer.sec])}
window.__IELTS_FULL1={score,state:()=>S,gapOK};
})();
