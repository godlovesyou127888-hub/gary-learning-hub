/* 全民英檢中高級原創模擬考 Test 1｜作答程式（題庫在 data.json，音檔在 a/） */
(function(){
"use strict";
var EMAIL="godlovesyou127888@gmail.com",KEY="gept-hi-v1",NAME="全民英檢中高級模考";
var D=null,app=document.getElementById("app"),LET=["A","B","C","D"],N=40;
var MIN={listening:35,reading:50},ZH={listening:"聽力",reading:"閱讀"};
var store={get:function(k,d){try{var v=localStorage.getItem(KEY+":"+k);return v==null?d:JSON.parse(v);}catch(e){return d;}},set:function(k,v){try{localStorage.setItem(KEY+":"+k,JSON.stringify(v));}catch(e){}},del:function(k){try{localStorage.removeItem(KEY+":"+k);}catch(e){}}};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function br(s){return esc(s).replace(/\n/g,"<br>");}
function $(id){return document.getElementById(id);}
function all(sel,root){return Array.prototype.slice.call((root||app).querySelectorAll(sel));}
function h(html){app.innerHTML=html;window.scrollTo(0,0);}
function fmt(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+s%60).slice(-2);}
function now(){return new Date().toLocaleString("zh-TW",{hour12:false});}
function bi(zh,en,cls){var c=cls?' class="'+cls+'"':"";return '<div class="bi"><div'+c+'><span class="lab">中文</span>'+br(zh)+'</div><div'+c+'><span class="lab">English</span>'+br(en)+'</div></div>';}
function biList(a,cls){return a.map(function(x){return bi(x[0],x[1],cls);}).join("");}
function strat(zh,en){return '<p class="tag" style="margin-bottom:0">💡 高分策略提醒 Strategy</p>'+bi(zh,en,"strat");}
function rubricTable(r){return '<table class="fmt"><tr><th>級分</th><th>中文</th><th>English</th></tr>'+r.map(function(x){return '<tr><td><b>'+x[0]+'</b></td><td>'+esc(x[1])+'</td><td class="tag">'+esc(x[2])+'</td></tr>';}).join("")+'</table>';}
function mailto(sub,body){return "mailto:"+EMAIL+"?subject="+encodeURIComponent("["+NAME+"] "+sub)+(body?"&body="+encodeURIComponent(body):"");}
var timerId=null,curAudio=null,view=0;
function stopTimer(){if(timerId){clearInterval(timerId);timerId=null;}}
function stopAudio(){if(curAudio){try{curAudio.pause();}catch(e){}curAudio.onended=curAudio.onerror=null;curAudio=null;}}
function stopAll(){view++;stopTimer();stopAudio();killRec();}
function topbar(title,show){$("topbar").classList.toggle("hidden",!show);$("tbTitle").textContent=title||"";$("tbTimer").textContent="";$("tbTimer").classList.remove("low");}
$("tbHome").onclick=function(){if(confirm("回首頁？目前的作答進度會保留在這台裝置上。")){save();stopAll();home();}};

/* ---------- 首頁 ---------- */
function home(){
  stopAll();S=null;topbar("",false);
  var hrows=store.get("history",[]).slice(-10).reverse().map(function(r){return '<tr><td>'+esc(r.date)+'</td><td>'+esc(r.section)+'</td><td>'+esc(r.mode)+'</td><td>'+(r.est!=null?r.correct+' / '+r.total:'—')+'</td><td>'+(r.est!=null?r.est+' / 120':r.correct+' / 100（自評）')+'</td></tr>';}).join("");
  h('<h1>全民英檢中高級 免費線上模擬考<br><span class="muted" style="font-size:1rem">GEPT High-Intermediate Mock Test 1｜聽力・閱讀・寫作・口說</span></h1>'+
  '<p>Gary 教練依照<strong>現行中高級題型與題數</strong>原創的一套完整模擬考。聽力附音檔、閱讀自動計分；寫作和口說附計時、範例與評分要點。每一題都有<strong>中英對照詳解</strong>和<strong>高分策略提醒</strong>。免註冊，成績只存在你這台裝置。</p>'+
  '<div class="grid4">'+
   sec("listening","🎧 聽力測驗","40 題・約 35 分鐘","問答 10、對話 15、談話 15，含 4 題圖表題。題目只用聽的，每段只播一遍。")+
   sec("reading","📖 閱讀測驗","40 題・50 分鐘","詞彙 10、段落填空 10、閱讀理解 20（含表格與雙篇整合）。")+
   sec("writing","✍️ 寫作測驗","2 題・50 分鐘","中譯英（40%）、引導寫作 150–180 字（60%）。")+
   sec("speaking","🎤 口說測驗","10 題・約 15 分鐘","回答問題 8、看圖敘述 1、申述 1。可錄音自評。")+
  '</div>'+
  '<div class="card"><h2 style="margin-top:0">兩種作答方式</h2><ul class="tight"><li><b>模考模式：</b>和正式考試一樣計時，聽力每段只能播一次，題目不印出來，交卷後才看分數與詳解。</li><li><b>練習模式：</b>不計時，音檔可重播，每答一題就看中英對照詳解和高分策略。</li></ul>'+
  '<p class="muted">建議先用模考模式做完一整回，再用「只看錯題」逐題訂正。</p></div>'+
  '<div class="card"><h2 style="margin-top:0">中高級題型與通過標準</h2><table class="fmt"><tr><th>科目</th><th>內容</th><th>時間</th><th>滿分</th></tr>'+
  '<tr><td>聽力</td><td>問答 10 題；對話、談話合計 30 題</td><td>約 35 分鐘</td><td>120</td></tr>'+
  '<tr><td>閱讀</td><td>詞彙 10、段落填空 10、閱讀理解 20，共 40 題</td><td>50 分鐘</td><td>120</td></tr>'+
  '<tr><td>寫作</td><td>中譯英 1 段（40%）、引導寫作 1 篇（60%）</td><td>50 分鐘</td><td>100</td></tr>'+
  '<tr><td>口說</td><td>回答問題 8、看圖敘述 1、申述 1</td><td>約 15 分鐘</td><td>100</td></tr></table>'+
  '<p class="muted">聽讀測驗：聽力＋閱讀合計 160 分以上，且任一科不低於 72 分；通過後才能考說寫，寫作和口說各需 80 分。題型依全民英檢官網整理，報名前請以 LTTC 最新公告為準。官網沒有分別列出對話和談話的題數，本站各出 15 題是推估。本站的聽讀分數是依答對率換算的估計，不是官方量尺分數。</p></div>'+
  (hrows?'<div class="card"><h2 style="margin-top:0">最近成績（存在這台裝置）</h2><table class="fmt"><tr><th>日期</th><th>科目</th><th>模式</th><th>答對</th><th>估計分數</th></tr>'+hrows+'</table><p class="row" style="margin-top:8px"><button class="btn small ghost" id="clrH">清除成績紀錄</button></p></div>':'')+
  '<p class="foot">其他級數：<a href="/gept-elementary-mock-test/">初級</a>・<a href="/gept-intermediate-mock-test/">中級</a>・<a href="/gept-advanced-mock-test/">高級</a>・<a href="/gept-superior-mock-test/">優級</a><br>全部題目、圖表與音檔皆為 Gary 教練原創練習題，非 LTTC 官方試題，僅供練習。人物、公司與調查數字皆為虛構，但番茄汁、響蜜鴷、商店香味和海底地圖幾題取材自真實研究與史實。音檔由電腦語音合成。<br>有問題？<a href="'+mailto("我想問")+'">隨時寫信問 Gary 教練</a>　｜　<a href="/">回 Gary Learning Hub</a></p>');
  all("[data-s]").forEach(function(b){b.onclick=function(){start(b.getAttribute("data-s"),b.getAttribute("data-m"));};});
  if($("clrH"))$("clrH").onclick=function(){if(confirm("確定清除這台裝置上的成績紀錄？")){store.del("history");store.del("records");home();}};
}
function sec(s,title,meta,desc){
  var mc=!!MIN[s],pm=mc&&store.get("prog-"+s+"-mock",null),pp=mc&&store.get("prog-"+s+"-practice",null);
  return '<div class="sec"><h3>'+title+'</h3><p class="tag">'+meta+'</p><p class="muted">'+desc+'</p><div class="row">'+
   (mc?'<button class="btn small" data-s="'+s+'" data-m="mock">'+(pm?"繼續模考":"模考模式")+'</button><button class="btn small ghost" data-s="'+s+'" data-m="practice">'+(pp?"繼續練習":"練習模式")+'</button>':'<button class="btn small" data-s="'+s+'" data-m="mock">開始</button>')+'</div></div>';
}
function start(s,mode){if(MIN[s])mcStart(s,mode);else if(s==="writing")writing();else speaking();}

/* ---------- 聽力與閱讀 ---------- */
var S=null;
var PARTS={listening:{1:"第一部分　問答",2:"第二部分　對話",3:"第三部分　談話"},reading:{1:"第一部分　詞彙",2:"第二部分　段落填空",3:"第三部分　閱讀理解"}};
var INSTR={listening:{1:"你會聽到一個英語問句或直述句，從下列四個回應中選出最適合的一個。每題只播一遍。",2:"你會聽到一段男女對話和一到兩個問題，從四個選項中選出最適合的答案。有些題目要搭配圖表。對話和問題都只播一遍，題目不印出。",3:"你會聽到一段談話和兩到三個問題，從四個選項中選出最適合的答案。有些題目要搭配圖表。談話和問題都只播一遍，題目不印出。"},
 reading:{1:"選出最適合填入空格的字或片語。",2:"閱讀短文，選出最適合填入空格的字、片語或句子。",3:"閱讀下列文章或圖表，回答問題。"}};
function units(s){return D[s].units;}
function items(s){return units(s).reduce(function(a,u){return a.concat(u.items);},[]);}
function mcStart(s,mode){
  stopAll();
  var saved=store.get("prog-"+s+"-"+mode,null);
  S=saved||{sec:s,mode:mode,ans:{},plays:{},idx:0,left:MIN[s]*60};
  topbar(ZH[s]+"・"+(mode==="mock"?"模考模式":"練習模式"),true);
  if(mode==="mock")startTimer();
  showUnit();
}
function startTimer(){
  var t=$("tbTimer");function draw(){t.textContent="剩餘 "+fmt(S.left);t.classList.toggle("low",S.left<=300);}
  stopTimer();draw();
  timerId=setInterval(function(){S.left--;draw();if(S.left%10===0)save();if(S.left<=0){stopTimer();alert("時間到，系統自動交卷。");finish();}},1000);
}
function save(){if(S)store.set("prog-"+S.sec+"-"+S.mode,S);}
function figHtml(k){if(!k)return "";var f=D.listening.figures[k];return '<div class="fig" role="group" aria-label="'+esc(f.alt)+'">'+f.html+'</div>';}
function passageHtml(u,ans){
  var p=D.reading.passages[u.passage];if(!p)return "";
  var body=p.html;
  if(p.text){var by={};u.items.forEach(function(i){by[i.n]=i;});
    body="<p>"+br(p.text).replace(/\[(\d+)\]/g,function(m,n){var i=by[n],a=ans&&ans[i.id];return '<span class="blank" id="bk'+n+'">('+n+') '+(a!=null?esc(i.options[a]):"______")+'</span>';})+"</p>";body='<h4>'+esc(p.title)+'</h4>'+body;}
  else if(p.html.indexOf("<h4>")!==0)body='<h4>'+esc(p.title)+'</h4>'+body;
  return '<div class="passage">'+body+'</div>';
}
function itemHtml(it,reveal,a){
  var L=it.id.charAt(0)==="L",s="";
  if(L)s='<p class="qh">第 '+it.n+' 題'+(reveal&&it.part>1?'　'+esc(it.q)+'<br><span class="tag">'+esc(it.q_zh)+'</span>':'')+'</p>';
  else s='<p class="qh">'+(it.part===2?"第 "+it.n+" 格":it.n+". "+esc(it.stem))+(reveal&&it.stem_zh?'<br><span class="tag">'+esc(it.stem_zh)+'</span>':'')+'</p>';
  s+='<div class="opts">'+it.options.map(function(o,i){
    var c="opt";if(reveal){if(i===it.answer)c+=" right";else if(i===a)c+=" wrong";}else if(i===a)c+=" sel";
    return '<button class="'+c+'" data-opt="'+i+'"'+(reveal?" disabled":"")+' aria-pressed="'+(a===i)+'"><b>'+LET[i]+'</b><span>'+esc(o)+(reveal?'<br><span class="tag">'+esc(it.options_zh[i])+'</span>':'')+'</span></button>';}).join("")+'</div>';
  if(reveal)s+=explain(it,a);
  return s;
}
function explain(it,a){
  var ok=a===it.answer;
  return '<div style="margin-top:10px"><p><span class="pill '+(ok?"ok":"no")+'">'+(a==null?"未作答":ok?"答對":"答錯")+'</span> 正解 <b>'+LET[it.answer]+'</b>'+(a!=null&&!ok?'，你選 '+LET[a]:"")+'　<span class="tag">考點：'+esc(it.skill)+'</span></p>'+
   '<p class="tag" style="margin-bottom:0">📘 詳解 Explanation</p>'+bi(it.ez,it.ee)+strat(it.sz,it.se)+
   (it.vocab.length?'<p class="tag">重點字彙：'+it.vocab.map(function(v){return esc(v.en)+" "+esc(v.zh);}).join("｜")+'</p>':"")+'</div>';
}
function scriptHtml(u,open){
  var who={M:"Man",W:"Woman",M2:"Man",W2:"Woman"};
  var en=u.script.map(function(l){return (u.part===2?who[l[0]]+": ":"")+l[1];}).join("\n");
  return '<details'+(open?" open":"")+'><summary>聽力原文與中譯</summary>'+bi(u.script_zh,en)+'<p><button class="btn small ghost" data-replay="'+u.id+'">▶ 再聽一次</button></p></details>';
}
function transHtml(u){var p=D.reading.passages[u.passage];return p?'<details><summary>文章中譯</summary><div class="passage">'+(p.html_zh||"<p>"+br(p.text_zh)+"</p>")+'</div></details>':"";}
function doneU(u){return u.items.every(function(i){return S.ans[i.id]!=null;});}
function count(){return Object.keys(S.ans).length;}
function showUnit(){
  stopAudio();
  var us=units(S.sec),u=us[S.idx],s=S.sec,prac=S.mode==="practice",L=s==="listening",a=u.items[0].n,b=u.items[u.items.length-1].n;
  var html='<div class="pal" aria-label="題號">'+us.map(function(x,k){return x.items.map(function(i){return '<button data-u="'+k+'" data-id="'+i.id+'">'+i.n+'</button>';}).join("");}).join("")+'</div>';
  html+='<div class="card'+(!L&&u.part===2?" cloze":"")+'"><span class="part">'+PARTS[s][u.part]+'</span> <span class="tag">第 '+(a===b?a:a+"–"+b)+' 題，共 '+N+' 題</span><div class="instr">'+INSTR[s][u.part]+'</div>';
  if(L){
    html+='<div class="row"><button class="btn" id="play"></button><span class="tag" id="pst" role="status"></span></div>'+figHtml(u.fig);
  } else if(u.passage)html+='<div id="psg">'+passageHtml(u,S.ans)+'</div>';
  html+=u.items.map(function(i){return '<div class="item" id="it-'+i.id+'"></div>';}).join("")+'<div id="after"></div>';
  html+='<div class="navq"><button class="btn ghost" id="prev"'+(S.idx===0?" disabled":"")+'>← 上一頁</button>'+(S.idx<us.length-1?'<button class="btn" id="next">下一頁 →</button>':'<button class="btn" id="fin">交卷看成績</button>')+'</div>';
  html+='<p class="row" style="margin-top:10px"><button class="btn small ghost" id="fin2">交卷</button><span class="tag" id="cnt"></span></p></div>';
  h(html);
  u.items.forEach(function(i){drawItem(u,i);});afterUnit(u);palette();if(L)playBtn(u);
  all(".pal button").forEach(function(x){x.onclick=function(){S.idx=+x.getAttribute("data-u");save();showUnit();var t=$("it-"+x.getAttribute("data-id"));if(t&&units(S.sec)[S.idx].items.length>1&&S.sec==="reading"&&t!==app.querySelector(".item"))t.scrollIntoView();toBlank(x.getAttribute("data-id"));};});
  $("prev").onclick=function(){S.idx--;save();showUnit();};
  if($("next"))$("next").onclick=function(){S.idx++;save();showUnit();};
  function fin(){var n=N-count();if(confirm(n?"還有 "+n+" 題沒作答，確定交卷？":"確定交卷？"))finish();}
  if($("fin"))$("fin").onclick=fin;$("fin2").onclick=fin;
}
function drawItem(u,i){
  var el=$("it-"+i.id),a=S.ans[i.id],prac=S.mode==="practice";
  el.innerHTML=itemHtml(i,prac&&a!=null,a);
  all("[data-opt]",el).forEach(function(b){b.onclick=function(){
    var k=+b.getAttribute("data-opt");if(prac&&S.ans[i.id]!=null)return;
    S.ans[i.id]=k;save();drawItem(u,i);afterUnit(u);palette();
    var bk=$("bk"+i.n);if(S.sec==="reading"&&bk){bk.textContent="("+i.n+") "+i.options[k];toBlank(i.id);}
    if(!prac){var f=el.querySelector('[data-opt="'+k+'"]');if(f)f.focus({preventScroll:true});}
  };});
}
function toBlank(id){
  var bk=$("bk"+(+id.slice(1))),ps=app.querySelector("#psg .passage");if(!bk||!ps||S.sec!=="reading")return;
  all(".blank.on").forEach(function(x){x.classList.remove("on");});bk.classList.add("on");
  ps.scrollTop+=bk.getBoundingClientRect().top-ps.getBoundingClientRect().top-ps.clientHeight/3;
}
function afterUnit(u){
  if(S.mode!=="practice"||!doneU(u)||$("after").innerHTML)return;
  $("after").innerHTML=S.sec==="listening"?scriptHtml(u,true):transHtml(u);
}
function palette(){
  var by={};items(S.sec).forEach(function(i){by[i.id]=i;});
  all(".pal button").forEach(function(b){var id=b.getAttribute("data-id"),a=S.ans[id];
    b.className=(a==null?"":S.mode==="practice"?(a===by[id].answer?"r":"w"):"done")+(+b.getAttribute("data-u")===S.idx?" cur":"");});
  $("cnt").textContent="已作答 "+count()+" / "+N;
}
function playBtn(u){
  var b=$("play"),st=$("pst"),prac=S.mode==="practice";
  function idle(msg){var n=S.plays[u.id]||0,can=prac||n<1;b.disabled=!can;b.textContent=n?(prac?"▶ 再聽一次":"已播放"):"▶ 播放音檔";st.textContent=msg||(prac?"練習模式可以重播":can?"模考模式只能播一次":"");}
  idle();
  b.onclick=function(){
    if(prac&&curAudio&&curAudio.uid===u.id&&!curAudio.paused){stopAudio();idle();return;}
    stopAudio();var a=new Audio("a/"+u.id+".mp3"),counted=false;a.uid=u.id;curAudio=a;b.disabled=!prac;b.textContent=prac?"■ 停止":"播放中…";st.textContent="播放中";
    a.onplaying=function(){if(!counted){counted=true;S.plays[u.id]=(S.plays[u.id]||0)+1;save();}};
    a.onended=function(){curAudio=null;idle();};
    a.onerror=function(){curAudio=null;idle("音檔載入失敗，請檢查網路後再試一次。");b.disabled=false;b.textContent="▶ 重試播放";};
    var p=a.play();if(p&&p.catch)p.catch(function(){if(curAudio===a&&!counted){curAudio=null;idle("沒有播出來，請再按一次。");}});
  };
}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("[data-replay]");if(!t)return;if($("play")&&S)playReset();stopAudio();curAudio=new Audio("a/"+t.getAttribute("data-replay")+".mp3");curAudio.play().catch(function(){});});
function playReset(){var b=$("play");if(b&&S.mode==="practice"){b.disabled=false;b.textContent="▶ 再聽一次";$("pst").textContent="練習模式可以重播";}}

function finish(){
  stopAll();
  var correct=0,byPart={},bySkill={},recs=[],s=S.sec;
  units(s).forEach(function(u){u.items.forEach(function(it){
    var a=S.ans[it.id],ok=a===it.answer;if(ok)correct++;
    [[byPart,it.part],[bySkill,it.skill.replace(/（.*$/,"")]].forEach(function(x){var o=x[0],k=x[1];o[k]=o[k]||[0,0];o[k][1]++;if(ok)o[k][0]++;});
    recs.push({question_id:it.id,section:s,part:it.part,skill:it.skill,prompt:it.q||it.stem||"第 "+it.n+" 格",student_answer:a==null?"":LET[a],correct_answer:LET[it.answer],is_correct:ok,plays:s==="listening"?(S.plays[u.id]||0):""});});});
  var res={date:now(),section:ZH[s],mode:S.mode==="mock"?"模考":"練習",correct:correct,total:N,est:Math.round(correct/N*120),used:S.mode==="mock"?MIN[s]*60-S.left:null};
  var hist=store.get("history",[]);hist.push(res);store.set("history",hist.slice(-30));
  var rec=store.get("records",[]);rec.push({date:res.date,section:s,mode:S.mode,items:recs});store.set("records",rec.slice(-10));
  store.del("prog-"+s+"-"+S.mode);
  var R={sec:s,ans:S.ans,res:res,recs:recs,byPart:byPart,bySkill:bySkill};S=null;results(R,false);
}
function results(R,wrongOnly){
  stopAudio();topbar(ZH[R.sec]+"・成績與詳解",true);
  var other=R.sec==="listening"?"閱讀":"聽力",last=null,hist=store.get("history",[]);
  for(var i=hist.length-1;i>=0;i--)if(hist[i].section===other&&hist[i].est!=null){last=hist[i];break;}
  var pass=R.res.est>=72,wrong=R.recs.filter(function(r){return !r.is_correct;});
  function rows(o,name){return Object.keys(o).map(function(k){var v=o[k];return '<tr><td>'+esc(name?name[k]:k)+'</td><td>'+v[0]+' / '+v[1]+(v[0]<v[1]/2?' <span class="pill no">加強</span>':'')+'</td></tr>';}).join("");}
  var html='<h1>'+R.res.section+'成績</h1><div class="card"><div class="row"><span class="score" id="score">'+R.res.correct+' / '+N+'</span><span>估計分數 <b>'+R.res.est+'</b> / 120</span><span class="pill '+(pass?"ok":"no")+'">'+(pass?"達單科 72 分門檻":"未達單科 72 分門檻")+'</span></div>';
  if(last){var tot=R.res.est+last.est,good=tot>=160&&pass&&last.est>=72;html+='<p>搭配你最近一次的'+other+'（估計 '+last.est+' 分），聽讀合計約 <b>'+tot+'</b> 分：<span class="pill '+(good?"ok":"no")+'">'+(good?"可望通過聽讀測驗":"還差一點")+'</span></p>';}
  else html+='<p class="muted">再做一次'+other+'測驗，就能估算聽讀總分（合計 160 分且單科 72 分以上才通過）。</p>';
  if(R.res.used!=null)html+='<p class="tag">作答時間 '+fmt(R.res.used)+'</p>';
  html+='<table class="fmt"><tr><th>部分</th><th>答對</th></tr>'+rows(R.byPart,PARTS[R.sec])+'</table><details><summary>考點分析</summary><table class="fmt"><tr><th>考點</th><th>答對</th></tr>'+rows(R.bySkill)+'</table></details>';
  html+='<p class="muted">估計分數依答對率換算，正式成績為官方量尺分數，僅供參考。</p><div class="row"><a class="btn ghost" id="mail">把成績寄給 Gary 教練</a><button class="btn ghost" id="csv">下載逐題紀錄（CSV）</button><button class="btn" id="again">回首頁</button></div></div>';
  html+='<h2>逐題詳解</h2><div class="row"><button class="btn small '+(wrongOnly?"ghost":"")+'" id="allq">全部題目</button><button class="btn small '+(wrongOnly?"":"ghost")+'" id="wq">只看錯題（'+wrong.length+'）</button></div>';
  units(R.sec).forEach(function(u){
    var list=u.items.filter(function(it){return !wrongOnly||R.ans[it.id]!==it.answer;});if(!list.length)return;
    html+='<div class="card"><span class="part">'+PARTS[R.sec][u.part]+'</span>'+(R.sec==="listening"?figHtml(u.fig)+scriptHtml(u,false):u.passage?'<details><summary>原文</summary>'+passageHtml(u)+'</details>'+transHtml(u):"");
    html+=list.map(function(it){return '<div class="item">'+itemHtml(it,true,R.ans[it.id])+'</div>';}).join("")+'</div>';
  });
  if(wrongOnly&&!wrong.length)html+='<p>全部答對，沒有錯題。</p>';
  h(html);
  $("again").onclick=home;$("allq").onclick=function(){results(R,false);};$("wq").onclick=function(){results(R,true);};
  $("csv").onclick=function(){var k=["question_id","section","part","skill","prompt","student_answer","correct_answer","is_correct","plays"];
    var csv="\ufeff"+[k].concat(R.recs.map(function(r){return k.map(function(x){return r[x];});})).map(function(r){return r.map(function(c){c=String(c);return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c;}).join(",");}).join("\n");
    var u=URL.createObjectURL(new Blob([csv],{type:"text/csv"})),l=document.createElement("a");l.href=u;l.download="gept-high-intermediate-"+R.sec+".csv";document.body.appendChild(l);l.click();setTimeout(function(){URL.revokeObjectURL(u);l.remove();},500);};
  var body="Gary 教練您好：\n\n我做完全民英檢中高級模考的"+R.res.section+"（"+R.res.mode+"模式）。\n答對 "+R.res.correct+" / "+N+"，估計 "+R.res.est+" / 120。\n\n錯題：\n"+(wrong.map(function(r){return r.question_id+"（"+r.skill+"）你選 "+(r.student_answer||"未答")+"／正解 "+r.correct_answer;}).join("\n")||"（全對）")+"\n\n想請教：\n";
  $("mail").href=mailto(R.res.section+"成績 "+R.res.correct+"/"+N,body.slice(0,1800));
}

/* ---------- 寫作 ---------- */
function writing(){
  stopAll();var W=D.writing,T=W.translation,E=W.essay,FULL=3000;
  var st=store.get("writing",{t:"",e:"",left:FULL,started:false});
  topbar("寫作測驗・50 分鐘",true);
  h('<h1>寫作測驗</h1><div class="card"><p>共 2 題、50 分鐘。第一部分中譯英占 40%，第二部分引導寫作占 60%。建議中譯英 15 分鐘、作文 30 分鐘、檢查 5 分鐘。草稿會自動存在這台裝置。</p><div class="row"><button class="btn" id="go">'+(st.started?"繼續計時":"開始計時")+'</button><button class="btn ghost" id="show">交卷並看範例</button></div></div>'+
  '<div class="card"><span class="part">第一部分　中譯英</span><div class="instr">請將下面的中文段落譯成通順、達意且前後連貫的英文。</div><p style="font-size:1.05rem">'+esc(T.zh)+'</p><textarea id="tt" aria-label="中譯英作答區" placeholder="在這裡寫英文翻譯…">'+esc(st.t)+'</textarea><p class="tag" id="tc"></p></div>'+
  '<div class="card"><span class="part">第二部分　引導寫作</span><div class="instr">'+esc(E.prompt_zh)+'</div><p>'+br(E.prompt_en)+'</p><textarea id="te" aria-label="引導寫作作答區" style="min-height:300px" placeholder="在這裡寫作文（150–180 字）…">'+esc(st.e)+'</textarea><p class="tag" id="ec"></p></div><div id="wout"></div>');
  function wc(s){return (s.trim().match(/[A-Za-z0-9'’-]+/g)||[]).length;}
  function upd(){st.t=$("tt").value;st.e=$("te").value;$("tc").textContent="字數 "+wc(st.t);var n=wc(st.e);$("ec").textContent="字數 "+n+(n<150?"（目標 150–180 字）":n>180?"（超過 180 字，留意時間和錯誤）":"（字數剛好）");store.set("writing",st);}
  $("tt").oninput=$("te").oninput=upd;upd();
  $("go").onclick=function(){st.started=true;stopTimer();var t=$("tbTimer");function dr(){t.textContent="剩餘 "+fmt(st.left);t.classList.toggle("low",st.left<=300);}dr();timerId=setInterval(function(){st.left--;dr();if(st.left%10===0)store.set("writing",st);if(st.left<=0){stopTimer();alert("時間到！請停筆，看範例和評分要點自我評分。");model();}},1000);this.textContent="計時中";this.disabled=true;};
  $("show").onclick=function(){if(st.left>0&&st.started&&!confirm("還有時間，確定交卷看範例？"))return;model();};
  function model(){
    stopTimer();upd();
    var opt=[5,4,3,2,1,0].map(function(l){return '<option>'+l+'</option>';}).join("");
    var sents=T.zh.match(/[^。]+。/g);
    $("wout").innerHTML='<h2>中譯英　範例與詳解</h2><div class="card">'+T.models.map(function(m,i){return '<p><b>範例譯文 '+(i+1)+'</b></p><p>'+esc(m)+'</p>';}).join("")+
     '<h3>逐句翻譯重點</h3>'+T.points.map(function(p,i){return '<p class="tag">'+esc(sents[i]||"")+'</p>'+bi(p[0],p[1]);}).join("")+
     '<h3>常見錯誤</h3><table class="fmt"><tr><th>常見寫法</th><th>正確寫法</th><th>說明 Explanation</th></tr>'+T.errors.map(function(c){return '<tr><td>✗ '+esc(c[0])+'</td><td>✓ '+esc(c[1])+'</td><td>'+esc(c[2])+'<br><span class="tag">'+esc(c[3])+'</span></td></tr>';}).join("")+'</table>'+
     '<h3>💡 高分策略提醒</h3>'+biList(T.strategy,"strat")+'</div>'+
     '<h2>引導寫作　範文與詳解</h2><div class="card"><h3>段落規劃</h3>'+biList(E.outline)+'<h3>範文（'+wc(E.model)+' 字）</h3>'+bi(E.model_zh,E.model)+'<h3>好用句型</h3><ul class="tight">'+E.phrases.map(function(p){return '<li><b>'+esc(p[0])+'</b>　'+esc(p[1])+'</li>';}).join("")+'</ul><h3>💡 高分策略提醒</h3>'+biList(E.strategy,"strat")+'</div>'+
     '<h2>評分要點與自我評分</h2><div class="card"><p class="muted">寫作由評分人員依 0–5 級分評定，再換算成百分制：中譯英 ×20×40%＋引導寫作 ×20×60%，80 分通過。下表是 Gary 教練整理的各級分樣貌，對照自己的答案選一個級分。</p>'+rubricTable(W.rubric)+
     '<div class="row" style="margin-top:10px"><label>中譯英 <select id="lt">'+opt+'</select> 級</label><label>引導寫作 <select id="le">'+opt+'</select> 級</label><button class="btn small" id="wsave">算分並存進成績紀錄</button><span id="ws" class="score" style="font-size:1.4rem"></span></div>'+
     '<p class="row" style="margin-top:10px"><a class="btn" id="wmail">寄給 Gary 教練批改</a><button class="btn ghost" id="wcopy">複製我的答案</button><button class="btn ghost" id="wreset">清空重寫</button></p><p class="tag" id="wnote">寄信會打開你的 Email 程式，內容太長時請改用「複製我的答案」貼到信裡。</p></div>';
    $("wout").scrollIntoView();$("lt").value=$("le").value="3";
    function sc(){return Math.round((+$("lt").value*0.4+ +$("le").value*0.6)*20);}
    function txt(){return "【中譯英】\n"+st.t+"\n\n【引導寫作】\n"+st.e;}
    function ml(){$("wmail").href=mailto("寫作批改","Gary 教練您好：\n\n這是我的全民英檢中高級寫作模考答案，自評約 "+sc()+" 分。\n\n"+txt()+"\n\n麻煩老師批改，謝謝！");}
    $("lt").onchange=$("le").onchange=ml;$("tt").oninput=$("te").oninput=function(){upd();ml();};ml();
    $("wsave").onclick=function(){var v=sc();$("ws").textContent="自評 "+v+" / 100"+(v>=80?"　✓ 達 80 分":"");var x=store.get("history",[]);x.push({date:now(),section:"寫作",mode:"自評",correct:v,total:100,est:null});store.set("history",x.slice(-30));};
    $("wcopy").onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(txt()).then(function(){$("wnote").textContent="已複製，可以貼到 Email 或 LINE。";},function(){$("wnote").textContent="瀏覽器不允許複製，請手動選取答案。";});};
    $("wreset").onclick=function(){if(confirm("清空兩題答案並重設時間？")){store.del("writing");writing();}};
  }
}

/* ---------- 口說 ---------- */
var rec=null,spBusy=false;
function killRec(){if(rec){try{rec.mr.onstop=null;if(rec.mr.state!=="inactive")rec.mr.stop();}catch(e){}rec.stream.getTracks().forEach(function(t){t.stop();});rec=null;}spBusy=false;}
function speaking(){
  stopAll();var SP=D.speaking,opt=[5,4,3,2,1,0].map(function(l){return '<option>'+l+'</option>';}).join("");topbar("口說測驗・約 15 分鐘",true);
  function part(n,t,i){return '<div class="card"><span class="part">'+t+'</span><div class="instr">'+i+'</div><button class="btn" data-p="'+n+'">開始這一部分</button><div id="p'+n+'"></div></div>';}
  h('<h1>口說測驗</h1><div class="card"><p>共三部分：回答問題、看圖敘述、申述。每部分按「開始」後會自動計時。想錄下自己的回答，請先勾選錄音（需要允許麥克風）；錄音只留在這個頁面，不會上傳，離開前請先下載。</p><label><input type="checkbox" id="userec"> 作答時錄音，做完可以重聽</label></div>'+
   part(1,"第一部分　回答問題","共 8 題，每題只播一次，題目不印出，聽完請立刻回答。第 1–4 題每題 15 秒，第 5–8 題每題 30 秒。")+
   part(2,"第二部分　看圖敘述","先用 30 秒看圖並思考問題，然後用 1 分半鐘回答。")+
   part(3,"第三部分　申述","先用 1 分半鐘思考題目，可以做筆記，然後用 1 分半鐘說明你的看法。")+
   '<div class="card"><h2 style="margin-top:0">評分要點與自我評分</h2><p class="muted">口說由評分人員依 0–5 級分評定，5 級 100 分、4 級 80 分，以此類推，80 分通過。下表是 Gary 教練整理的各級分樣貌，可以聽自己的錄音對照。</p>'+rubricTable(SP.rubric)+
   '<div class="row" style="margin-top:10px"><label>我的口說 <select id="ls">'+opt+'</select> 級</label><button class="btn small" id="ssave">存進成績紀錄</button><span id="ss" class="score" style="font-size:1.4rem"></span></div><p><a class="btn ghost" href="'+mailto("口說想請老師聽","Gary 教練您好：\n\n我做完全民英檢中高級口說模考，錄音檔附在這封信裡（從頁面下載後附加），麻煩老師聽聽看，謝謝！\n")+'">寄錄音給 Gary 教練</a></p></div>');
  $("ls").value="3";
  $("ssave").onclick=function(){var v=+$("ls").value*20;$("ss").textContent="自評 "+v+" / 100"+(v>=80?"　✓ 達 80 分":"");var x=store.get("history",[]);x.push({date:now(),section:"口說",mode:"自評",correct:v,total:100,est:null});store.set("history",x.slice(-30));};
  all("[data-p]").forEach(function(b){b.onclick=function(){if(spBusy){alert("請先完成目前這一部分。");return;}spBusy=true;b.classList.add("hidden");[part1,part2,part3][+b.getAttribute("data-p")-1](function(){spBusy=false;b.textContent="再做一次";b.classList.remove("hidden");$("tbTimer").textContent="";});};});
}
function countdown(el,secs,label,done){
  stopTimer();var left=secs,t=$("tbTimer");el.innerHTML='<p class="tag">'+esc(label)+'</p><div class="big-count">'+fmt(left)+'</div><p class="row" style="justify-content:center"><button class="btn small ghost" data-skip>'+(label.indexOf("作答")>=0?"說完了，下一步":"略過")+'</button></p>';
  var c=el.querySelector(".big-count");t.textContent=label+" "+fmt(left);
  el.querySelector("[data-skip]").onclick=function(){stopTimer();done();};
  timerId=setInterval(function(){left--;c.textContent=fmt(left);t.textContent=label+" "+fmt(left);if(left<=0){stopTimer();done();}},1000);
}
function recStart(cb){
  var v=view;if(!$("userec").checked){cb(null);return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){alert("這個瀏覽器不支援錄音，這次先不錄。");cb(null);return;}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
    if(v!==view){stream.getTracks().forEach(function(t){t.stop();});return;}
    var chunks=[],mr=new MediaRecorder(stream);rec={mr:mr,chunks:chunks,stream:stream};mr.ondataavailable=function(e){if(e.data.size)chunks.push(e.data);};mr.start();cb(rec);
  }).catch(function(){if(v===view){alert("沒有取得麥克風權限，這次先不錄音。");cb(null);}});
}
function recStop(box,name){
  var r=rec;if(!r)return;rec=null;
  r.mr.onstop=function(){r.stream.getTracks().forEach(function(t){t.stop();});var ty=r.mr.mimeType||"audio/webm",u=URL.createObjectURL(new Blob(r.chunks,{type:ty})),ext=ty.indexOf("mp4")>=0?"m4a":ty.indexOf("ogg")>=0?"ogg":"webm";
    var d=document.createElement("div");d.className="card";d.innerHTML='<p><b>🎙 我的錄音</b></p><audio controls src="'+u+'" style="width:100%"></audio><p><a class="btn small ghost" href="'+u+'" download="gept-hi-'+name+'.'+ext+'">下載錄音</a></p>';box.insertBefore(d,box.firstChild);};
  try{r.mr.stop();}catch(e){}
}
function part1(end){
  var Q=D.speaking.questions,box=$("p1"),i=0,v=view;box.innerHTML='<div id="p1c"></div>';var c=$("p1c");
  // 錄音在每題作答時才開始，先取得權限可避免打斷作答
  recStart(function(r){if(r)try{r.mr.pause();}catch(e){}next();});
  function next(){
    if(v!==view)return;
    if(i>=Q.length){c.innerHTML="";recStop(box,"answer-questions");review();end();return;}
    var q=Q[i],gone=false;
    c.innerHTML='<p class="qh">第 '+q.no+' 題（回答 '+q.seconds+' 秒）</p><p class="tag" role="status">🔊 題目播放中，只播一次…</p><p><button class="btn small ghost" id="skipa">沒聲音？直接開始作答</button></p>';
    function ans(){if(gone||v!==view)return;gone=true;stopAudio();if(rec)try{rec.mr.resume();}catch(e){}
      countdown(c,q.seconds,(rec?"🔴 ":"")+"第 "+q.no+" 題作答",function(){if(rec)try{rec.mr.pause();}catch(e){}i++;next();});}
    stopAudio();var a=new Audio("a/SQ"+q.no+".mp3");curAudio=a;a.onended=ans;a.onerror=function(){if(!gone)c.querySelector(".tag").textContent="音檔載入失敗，題目是："+q.q;};
    $("skipa").onclick=ans;a.play().catch(function(){if(!gone&&v===view)c.querySelector(".tag").innerHTML='瀏覽器擋下自動播放。<button class="btn small" id="pl2">▶ 播放題目</button>';if($("pl2"))$("pl2").onclick=function(){a.play();this.disabled=true;};});
  }
  function review(){box.insertAdjacentHTML("beforeend",'<h3>題目、範例回答與高分策略</h3>'+Q.map(function(q){return '<div class="item"><p><b>第 '+q.no+' 題（'+q.seconds+' 秒）</b>　<button class="btn small ghost" data-replay="SQ'+q.no+'">▶ 再聽題目</button></p>'+bi(q.q_zh,q.q)+'<p class="tag">範例回答 Sample answer</p>'+bi(q.sample_zh,q.sample)+strat(q.sz,q.se)+'</div>';}).join(""));}
}
function longTurn(n,prep,label,front,back,name,end){
  var box=$("p"+n),v=view;box.innerHTML='<div id="p'+n+'c"></div>'+front;var c=$("p"+n+"c");
  countdown(c,prep,"準備時間",function(){recStart(function(){if(v!==view)return;countdown(c,90,(rec?"🔴 ":"")+label+"作答",function(){c.innerHTML="";recStop(box,name);box.insertAdjacentHTML("beforeend",back);end();});});});
}
function part2(end){var P=D.speaking.picture;
  longTurn(2,30,"看圖敘述",'<div class="fig scene" role="img" aria-label="'+esc(P.desc_zh)+'">'+P.svg+'</div><ol>'+P.questions.map(function(q){return '<li>'+esc(q)+'</li>';}).join("")+'</ol>',
  '<h3>問題中譯</h3><ol>'+P.questions_zh.map(function(q){return '<li>'+esc(q)+'</li>';}).join("")+'</ol><h3>範例回答</h3>'+bi(P.sample_zh,P.sample)+'<h3>💡 高分策略提醒</h3>'+biList(P.strategy,"strat"),"picture",end);}
function part3(end){var P=D.speaking.discussion;
  longTurn(3,90,"申述",'<p style="font-size:1.08rem;font-weight:600">'+esc(P.q)+'</p><textarea aria-label="筆記" style="min-height:90px" placeholder="筆記（不計分）"></textarea>',
  '<h3>題目中譯</h3><p>'+esc(P.q_zh)+'</p><h3>回答架構</h3>'+biList(P.outline)+'<h3>範例回答</h3>'+bi(P.sample_zh,P.sample)+'<h3>💡 高分策略提醒</h3>'+biList(P.strategy,"strat"),"discussion",end);}

fetch("data.json").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){D=d;home();}).catch(function(){app.innerHTML='<p>題目載入失敗，請重新整理頁面再試一次。</p>';});
window.addEventListener("pagehide",save);
})();
