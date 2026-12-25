/* 全民英檢高級原創模擬考 Test 1｜作答程式 */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var nl=function(s){return esc(s).replace(/\n/g,'<br>')};
var paras=function(s){return String(s||'').split(/\n\s*\n/).map(function(p){return'<p>'+nl(p.trim())+'</p>'}).join('')};
var LP=[window.GA_L1,window.GA_L2],RP=[window.GA_R1,window.GA_R2],W=window.GA_W,S=window.GA_S;
var COACH='godlovesyou127888@gmail.com',TEST='全民英檢高級模擬考 Test 1';
var KEY='gept-adv-t1-history';
var LET='ABCDEFGH';

/* ---------- toast / 確認視窗 ---------- */
var tT;function toast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tT);tT=setTimeout(function(){t.classList.remove('show')},2800)}
function ask(msg,yes){var m=$('modal');$('modalMsg').textContent=msg;m.hidden=false;
  $('modalYes').onclick=function(){m.hidden=true;yes()};$('modalNo').onclick=function(){m.hidden=true};$('modalYes').focus()}

/* ---------- 備用：裝置語音朗讀（音檔載入失敗時才用） ---------- */
var VF=null,VM=null,ttsWarned=false;
function loadVoices(){try{var v=speechSynthesis.getVoices()||[];var en=v.filter(function(x){return/^en[-_](US|GB|AU|CA)/i.test(x.lang)});if(!en.length)en=v.filter(function(x){return/^en/i.test(x.lang)});
  VF=en.find(function(x){return/Samantha|Jenny|Aria|Zira|Karen|Moira|Female|Google US English|Ava|Allison|Susan|Serena/i.test(x.name)})||en[0]||null;
  VM=en.find(function(x){return/Alex|Daniel|Guy|David|Fred|Tom|Male|Aaron|Mark|Google UK English Male|Rishi|Arthur/i.test(x.name)})||null;}catch(e){}}
if('speechSynthesis' in window){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
function ttsHelp(){if(ttsWarned)return;ttsWarned=true;toast('🔇 沒聽到聲音？請關掉手機靜音、把音量調大；若在 LINE 裡，請改用 Safari 或 Chrome 開啟。')}
function chunks(t){var out=[],buf='';String(t).split(/(?<=[.!?])\s+/).forEach(function(s){if((buf+' '+s).length>220&&buf){out.push(buf);buf=s}else buf=buf?buf+' '+s:s});if(buf)out.push(buf);return out}
var speakId=0;
function speak(lines,done,onfail){
  if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance){ttsHelp();if(done)done();if(onfail)onfail();return}
  var s=speechSynthesis,my=++speakId,seq=[];
  lines.forEach(function(l,i){chunks(l.t).forEach(function(c){seq.push({s:l.s,t:c})});if(i<lines.length-1)seq.push({gap:1})});
  var go=function(){try{var started=false,left=seq.length;
    seq.forEach(function(l){var u=new SpeechSynthesisUtterance(l.gap?' ':l.t);u.lang='en-US';u.rate=l.gap?1:0.95;u.volume=l.gap?0:1;
      if(l.s==='M'){if(VM){u.voice=VM;u.pitch=1}else{if(VF)u.voice=VF;u.pitch=0.7}}
      else if(l.s==='W'){if(VF)u.voice=VF;u.pitch=1.1}else if(!l.gap){if(VF)u.voice=VF;u.pitch=1}
      u.onstart=function(){started=true};
      u.onend=function(){left--;if(!left&&my===speakId&&done)done()};
      u.onerror=function(e){left--;if(e&&e.error!=='interrupted'&&e.error!=='canceled')ttsHelp();if(!left&&my===speakId&&done)done()};
      s.speak(u)});s.resume();
    setTimeout(function(){if(!started&&!s.speaking&&my===speakId){ttsHelp();if(onfail)onfail()}},2500);}catch(e){ttsHelp();if(done)done()}};
  if(s.speaking||s.pending){s.cancel();setTimeout(go,150)}else go();
}
function stopSpeak(){stopAudio();speakId++;try{speechSynthesis.cancel()}catch(e){}}
/* ---------- 錄製音檔：a/<題號>.mp3；載入失敗才改用裝置語音 ---------- */
var au=null,auId=0,badAudio={};
function stopAudio(){auId++;if(au){au.onended=au.onerror=au.onplaying=null;try{au.pause()}catch(e){}}}
function playKey(key,lines,onfail){
  stopSpeak();var my=auId;
  if(badAudio[key]||!window.Audio){speak(lines,null,onfail);return}
  if(!au){au=new Audio();au.preload='auto'}
  var t,fell=false,fall=function(){if(fell||my!==auId)return;fell=true;clearTimeout(t);badAudio[key]=1;stopAudio();speak(lines,null,onfail)};
  au.onplaying=function(){clearTimeout(t)};au.onerror=fall;
  au.src='a/'+key+'.mp3';t=setTimeout(function(){if(my===auId&&au.currentTime===0)fall()},12000);
  var p=au.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;fall()});
}
/* 兩種聲音都放不出來時，把模考的播放次數還給考生 */
function refund(r,k,again){return function(){if(r!==run||r.done||!(r.plays[k]>0))return;r.plays[k]--;again();toast('音檔沒有播出來，這次不算，請再按一次播放。')}}

/* ---------- 共用 ---------- */
function show(id){['home','test','result','writing','speaking','history'].forEach(function(p){$(p).hidden=(p!==id)});window.scrollTo({top:0,behavior:'smooth'})}
function fmt(sec){sec=Math.max(0,Math.round(sec));return Math.floor(sec/60)+':'+('0'+sec%60).slice(-2)}
function hist(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return[]}}
function saveHist(r){var h=hist();h.unshift(r);h=h.slice(0,20);try{localStorage.setItem(KEY,JSON.stringify(h))}catch(e){}}
function nameVal(){return($('who').value||'').trim()}
function mailLink(subject,body,text){return '<a class="mail" href="mailto:'+COACH+'?subject='+encodeURIComponent(subject)+(body?'&body='+encodeURIComponent(body):'')+'">'+(text||'✉️ 寫信問 Gary 教練')+'</a>'}
function expBlock(it,extra){
  return '<div class="exp">'+(extra||'')+
    '<p><span class="tag en">English</span>'+esc(it.en)+'</p>'+
    '<p><span class="tag zh">中文詳解</span>'+esc(it.zh)+'</p>'+
    '<p class="tip"><span class="tag tp">高分策略</span>'+esc(it.tip)+'</p></div>';
}
function csv(rows){return rows.map(function(r){return r.map(function(c){c=String(c==null?'':c);return/[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')}).join('\n')}
function download(name,text){var b=new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function words(s){return(String(s||'').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g)||[]).length}
function partHead(p,extra){return '<div class="phead"><h2>'+esc(p.name)+' <small>'+esc(p.en)+(p.count?'｜'+p.count+' 題':'')+(extra||'')+'</small></h2><p>'+esc(p.how)+'</p><p class="strat"><b>高分策略：</b>'+esc(p.strategy)+'</p></div>'}

/* ---------- 聽讀：建立題目清單 ---------- */
function optsOf(x){
  if(x.ps&&x.ps.kind==='headings')return x.ps.headings.map(function(h,i){return LET[i]});
  if(x.ps&&x.ps.kind==='scan')return x.ps.texts.map(function(t){return t.label});
  return x.it.opts}
function optText(x,i){if(i==null)return'';if(x.ps&&x.ps.kind==='headings')return LET[i]+'. '+x.ps.headings[i];return optsOf(x)[i]}
function flat(sec){var out=[];
  if(sec==='L')LP.forEach(function(p){p.sets.forEach(function(st){st.items.forEach(function(it){out.push({sec:'L',part:p,set:st,it:it})})})});
  else RP.forEach(function(p){p.passages.forEach(function(ps){ps.items.forEach(function(it){out.push({sec:'R',part:p,ps:ps,it:it})})})});
  out.forEach(function(x,i){x.n=i+1});return out}

var run=null,timer=null;
function startLR(sec,mode){
  stopSpeak();clearInterval(timer);
  run={sec:sec,mode:mode,list:flat(sec),ans:{},plays:{},checked:{},t0:Date.now(),limit:sec==='L'?55*60:70*60,done:false};
  $('testTitle').textContent=(sec==='L'?'聽力測驗':'閱讀測驗')+'｜'+(mode==='exam'?'模考模式':'練習模式');
  $('testNote').innerHTML=sec==='L'
    ?(mode==='exam'?'模考模式：每段音檔只能播放一次。題目和選項已經印在畫面上，播放前先花幾秒預讀。交卷後才看詳解。':'練習模式：可以重複播放，選完答案立刻看詳解、中英對照和高分策略；每段的逐字稿和中譯在段落下方。')
    :(mode==='exam'?'模考模式：限時 70 分鐘，建議略讀 20 分鐘、精讀 50 分鐘。時間到會自動交卷，交卷後才看詳解。':'練習模式：選完答案立刻看詳解、中英對照和高分策略，不限時間。');
  $('submit').hidden=false;$('backRes').hidden=true;
  renderTest();show('test');
  timer=setInterval(tick,1000);tick();
}
function tick(){if(!run||run.done)return;var used=(Date.now()-run.t0)/1000;
  if(run.sec==='R'&&run.mode==='exam'){var left=run.limit-used;$('clock').textContent='剩餘 '+fmt(left);$('clock').classList.toggle('warn',left<300);if(left<=0){toast('時間到，系統自動交卷');finishLR(true)}}
  else{$('clock').textContent='已用 '+fmt(used)+(run.sec==='L'?'／約 55:00':'／建議 70:00')}
  var a=Object.keys(run.ans).length;$('prog').textContent='已作答 '+a+'／'+run.list.length;$('bar').style.width=(a/run.list.length*100)+'%';
}
function setDone(st){return run.done||(run.mode==='practice'&&st.items.every(function(it){var x=run.list.find(function(y){return y.it===it});return run.checked[x.n]}))}
function renderSet(st){
  var el=$('set-'+st.id);if(!el)return;
  var used=run.plays[st.id]||0,lock=(run.mode==='exam'&&!run.done&&used>=1),n0=run.list.find(function(y){return y.set===st}).n,n1=n0+st.items.length-1;
  var h='<h3>'+(st.title?esc(st.title)+(st.titleZh?' <small class="muted">'+esc(st.titleZh)+'</small>':''):'第 '+n0+' 題')+'</h3>'+(st.items.length>1?'<p class="muted">第 '+n0+'–'+n1+' 題。請先預讀下面的題目，再按播放。</p>':'');
  h+='<button class="play" data-play="'+esc(st.id)+'"'+(lock?' disabled':'')+'>'+(lock?'✓ 已播放':'▶ 播放音檔')+'</button>'+(run.mode==='exam'&&!run.done?'<span class="muted"> 模考只能播一次</span>':'<span class="muted"> 已播 '+used+' 次</span>')+' <button class="mini-play" data-stop="1">■ 停止</button>';
  if(run.done||run.mode==='practice'){
    var open=setDone(st);
    h+='<details class="ptr"'+(open&&st.items.length===1?' open':'')+'><summary>看逐字稿和中譯'+(open?'':'（建議作答後再看）')+'</summary><div class="script"><span class="tag">逐字稿 Script</span>'+st.say.map(function(l){return'<div>'+(l.s==='M'?'<b>M:</b> ':l.s==='W'?'<b>W:</b> ':'')+esc(l.t)+'</div>'}).join('')+'<div class="trz"><span class="tag zh">中譯</span>'+nl(st.tr)+'</div></div></details>';
  }
  el.innerHTML=h;
}
function passageHtml(ps){var h='<div class="passage"><h3>'+esc(ps.title)+'</h3>'+(ps.how?'<p class="muted">'+esc(ps.how)+'</p>':'');
  if(ps.kind==='headings'){
    h+='<div class="tcard" style="white-space:normal"><b>List of Headings</b><ul class="hlist">'+ps.headings.map(function(t,i){return'<li><b>'+LET[i]+'.</b>'+esc(t)+'</li>'}).join('')+'</ul></div>';
    h+=ps.paras.map(function(p,i){return'<div class="ppara"><span class="pl">Paragraph '+(i+1)+'</span><div class="ptext">'+nl(p)+'</div></div>'}).join('');
  }else if(ps.kind==='scan'){
    h+=ps.texts.map(function(t){return'<div class="tcard" style="white-space:normal"><b>'+esc(t.label)+'｜'+esc(t.title)+'</b>'+paras(t.text)+'</div>'}).join('');
  }else h+='<div class="ptext">'+paras(ps.text)+'</div>';
  return h+'</div>'}
function renderTest(){
  var h='',lastPart=null,lastG=null;
  run.list.forEach(function(x){
    if(x.part!==lastPart){h+=partHead(x.part,x.part.time?'｜建議 '+x.part.time+' 分鐘':'');lastPart=x.part;lastG=null}
    var g=x.set||x.ps;
    if(g!==lastG){if(x.set)h+='<div class="setbox" id="set-'+esc(x.set.id)+'"></div>';else h+=passageHtml(x.ps);lastG=g}
    h+='<div class="q" id="q'+x.n+'"></div>';
  });
  $('qs').innerHTML=h;
  if(run.sec==='L')LP.forEach(function(p){p.sets.forEach(renderSet)});
  run.list.forEach(renderQ);
}
function renderQ(x){
  var it=x.it,n=x.n,el=$('q'+n),chosen=run.ans[n],showExp=run.done||(run.mode==='practice'&&run.checked[n]);
  var h='<div class="qn">'+n+'.<span class="sk">'+esc(it.skill)+'</span></div>';
  var stem=it.q;if(x.ps&&x.ps.kind==='headings')stem=it.q+'：which heading fits best?';
  h+='<div class="stem">'+esc(stem)+'</div>';
  var o=optsOf(x),short=x.ps&&(x.ps.kind==='headings'||x.ps.kind==='scan');
  h+='<div class="opts'+(short?' lopts':'')+'">';
  o.forEach(function(t,i){var cls='opt';if(chosen===i)cls+=' sel';if(showExp){if(i===it.a)cls+=' ok';else if(chosen===i)cls+=' bad'}
    h+='<button class="'+cls+'" data-ans="'+n+'" data-i="'+i+'"'+(showExp?' disabled':'')+'>'+(short?'<b>'+esc(t.replace('Text ',''))+'</b>':'<b>'+LET[i]+'</b><span>'+esc(t)+'</span>')+'</button>'});
  h+='</div>';
  if(showExp){
    var lab=function(i){return x.ps&&x.ps.kind==='scan'?optsOf(x)[i]:LET[i]};
    var res=chosen==null?'<p class="verdict bad">未作答，正解 '+lab(it.a)+'</p>':(chosen===it.a?'<p class="verdict ok">✓ 答對了</p>':'<p class="verdict bad">✗ 你選 '+lab(chosen)+'，正解 '+lab(it.a)+'</p>');
    if(x.ps&&x.ps.kind==='headings')res+='<p class="muted">正解標題：'+esc(optText(x,it.a))+'</p>';
    h+=res+expBlock(it)+mailLink(TEST+' 第 '+n+' 題（'+it.id+'）','Gary 教練您好，我想問'+(x.sec==='L'?'聽力':'閱讀')+'第 '+n+' 題（'+it.id+'）：\n');
    var g=x.ps;if(g&&g.items[g.items.length-1]===it&&g.tr)h+='<details class="ptr"><summary>看整篇中譯</summary>'+paras(g.tr)+'</details>';
  }
  el.innerHTML=h;el.className='q'+(showExp?(chosen===it.a?' good':' wrong'):'');
}
function findSet(id){var r=null;LP.forEach(function(p){p.sets.forEach(function(s){if(s.id===id)r=s})});return r}
document.addEventListener('click',function(e){
  if(e.target.closest('[data-stop]')){stopSpeak();return}
  var b=e.target.closest('[data-play]');
  if(b&&run){var id=b.dataset.play,st=findSet(id);if(!st)return;if(run.mode==='exam'&&!run.done&&(run.plays[id]||0)>=1)return;
    run.plays[id]=(run.plays[id]||0)+1;playKey(id,st.say,refund(run,id,function(){renderSet(st)}));renderSet(st);return}
  var a=e.target.closest('[data-ans]');
  if(a&&run&&!run.done){var n2=+a.dataset.ans,i=+a.dataset.i,x2=run.list[n2-1];
    if(run.mode==='practice'&&run.checked[n2])return;
    run.ans[n2]=i;if(run.mode==='practice')run.checked[n2]=true;renderQ(x2);if(x2.set)renderSet(x2.set);tick();return}
  var s=e.target.closest('[data-say]');if(s){playKey(s.dataset.key,[{s:'N',t:s.dataset.say}]);return}
});

function finishLR(force){
  if(!run||run.done)return;
  var miss=run.list.filter(function(x){return run.ans[x.n]==null}).length;
  if(!force&&miss){ask('還有 '+miss+' 題沒作答，確定要交卷嗎？',function(){finishLR(true)});return}
  run.done=true;clearInterval(timer);stopSpeak();
  var correct=0,byPart={},bySkill={},items=[];
  run.list.forEach(function(x){var it=x.it,c=run.ans[x.n],ok=c===it.a;if(ok)correct++;
    var pk=x.part.name.replace(/\s+/g,' ');byPart[pk]=byPart[pk]||[0,0];byPart[pk][1]++;if(ok)byPart[pk][0]++;
    bySkill[it.skill]=bySkill[it.skill]||[0,0];bySkill[it.skill][1]++;if(ok)bySkill[it.skill][0]++;
    items.push({question_id:it.id,no:x.n,part:pk,skill:it.skill,prompt:it.q+(x.ps?' ['+x.ps.title+']':x.set&&x.set.title?' ['+x.set.title+']':''),student_answer:c==null?'':LET[c],student_answer_text:optText(x,c),correct_answer:LET[it.a],correct_answer_text:optText(x,it.a),is_correct:ok,play_count:x.set?(run.plays[x.set.id]||0):''});
  });
  var scaled=correct*3,secs=Math.round((Date.now()-run.t0)/1000);
  var rec={type:run.sec==='L'?'listening':'reading',label:run.sec==='L'?'聽力':'閱讀',mode:run.mode,name:nameVal(),at:new Date().toISOString(),raw:correct,total:run.list.length,scaled:scaled,seconds:secs,items:items};
  saveHist(rec);run.rec=rec;
  var h='<div class="scorebox"><div><span class="big">'+correct+'</span>／'+run.list.length+' 題</div><div>估算分數 <span class="big">'+scaled+'</span>／120</div><div>用時 '+fmt(secs)+'</div></div>';
  h+='<p class="'+(scaled>=64?'pass':'fail')+'">'+(scaled>=64?'✓ 估算已達單項 64 分門檻。':'△ 估算還沒到單項 64 分門檻，先把錯題的高分策略讀一遍再重做。')+'通過初試需聽力＋閱讀合計 150 分，且單項不低於 64 分。</p>';
  var other=hist().find(function(r){return r.type===(run.sec==='L'?'reading':'listening')});
  if(other){var tot=scaled+other.scaled;h+='<p>搭配你最近一次的'+other.label+'成績（'+other.scaled+'／120），聽讀合計估算 <b>'+tot+'</b> 分：'+(tot>=150&&scaled>=64&&other.scaled>=64?'<b class="okc">達到初試通過標準</b>':'<b class="badc">還沒達到初試通過標準</b>')+'。</p>'}
  h+='<p class="muted">估算分數＝答對題數 × 3，只是方便練習的換算，正式成績由 LTTC 依難度計分。</p>';
  h+='<h3>各部分</h3><table class="mini"><tbody>'+Object.keys(byPart).map(function(k){return'<tr><td>'+esc(k)+'</td><td>'+byPart[k][0]+'／'+byPart[k][1]+'</td></tr>'}).join('')+'</tbody></table>';
  var weak=Object.keys(bySkill).filter(function(k){return bySkill[k][0]<bySkill[k][1]});
  h+='<h3>要加強的題型</h3>'+(weak.length?'<p>'+weak.map(function(k){return'<span class="chip">'+esc(k)+' '+bySkill[k][0]+'/'+bySkill[k][1]+'</span>'}).join(' ')+'</p>':'<p>全部答對，太棒了！</p>');
  h+='<div class="row"><button class="btn" id="toReview">看逐題詳解</button><button class="btn ghost" id="onlyWrong">只看錯題</button><button class="btn ghost" id="dlCsv">下載作答紀錄 CSV</button><button class="btn ghost" id="again">重新作答</button></div>';
  h+=mailLink(TEST+' '+rec.label+'成績','Gary 教練您好，我做完'+TEST+' '+rec.label+'，答對 '+correct+'／'+run.list.length+' 題（估算 '+scaled+'／120）。\n答錯的題號：'+items.filter(function(i){return!i.is_correct}).map(function(i){return i.no}).join('、')+'\n','✉️ 把成績和錯題題號寄給 Gary 教練');
  $('resBody').innerHTML=h;$('resTitle').textContent=rec.label+'測驗結果';
  show('result');
  $('toReview').onclick=function(){reviewMode(false)};$('onlyWrong').onclick=function(){reviewMode(true)};
  $('dlCsv').onclick=function(){dlItems(rec)};$('again').onclick=function(){startLR(run.sec,run.mode)};
}
function reviewMode(onlyWrong){
  if(run.sec==='L')LP.forEach(function(p){p.sets.forEach(renderSet)});
  run.list.forEach(renderQ);
  run.list.forEach(function(x){$('q'+x.n).hidden=onlyWrong&&run.ans[x.n]===x.it.a});
  $('testTitle').textContent=(run.sec==='L'?'聽力':'閱讀')+'詳解'+(onlyWrong?'（只看錯題）':'');
  $('testNote').textContent='每題都有中英對照詳解和高分策略。'+(run.sec==='L'?'每段的逐字稿和中譯在播放鍵下方，可以重聽。':'每篇最後一題下方可以看整篇中譯。');
  $('submit').hidden=true;$('backRes').hidden=false;show('test');
}
function dlItems(rec){var keys=['question_id','no','part','skill','prompt','student_answer','student_answer_text','correct_answer','correct_answer_text','is_correct','play_count'];
  download('GEPT高級模擬考T1_'+rec.label+'_'+rec.at.slice(0,10)+'.csv',csv([keys].concat(rec.items.map(function(i){return keys.map(function(k){return i[k]})}))))}

/* ---------- 圖表 ---------- */
var COL=['#3b6fd4','#e08a1e','#2e9e6a','#b3428a'];
function chartSvg(c){
  var Wd=560,Ht=300,L0=46,R0=12,T0=16,B0=46,iw=Wd-L0-R0,ih=Ht-T0-B0;
  var all=[];c.series.forEach(function(s){all=all.concat(s.values)});var mx=Math.max.apply(null,all);var step=mx>50?20:10;mx=Math.ceil(mx/step)*step||10;
  var y=function(v){return T0+ih-(v/mx)*ih},g='';
  for(var v=0;v<=mx;v+=step){g+='<line x1="'+L0+'" x2="'+(Wd-R0)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="currentColor" stroke-opacity=".15"/><text x="'+(L0-6)+'" y="'+(y(v)+4)+'" font-size="12" text-anchor="end" fill="currentColor">'+v+'</text>'}
  var n=c.labels.length,bw=iw/n;
  c.labels.forEach(function(l,i){g+='<text x="'+(L0+bw*i+bw/2)+'" y="'+(Ht-B0+18)+'" font-size="12" text-anchor="middle" fill="currentColor">'+esc(l)+'</text>'});
  if(c.type==='line'){
    c.series.forEach(function(s,k){var pts=s.values.map(function(v,i){return(L0+bw*i+bw/2)+','+y(v)}).join(' ');
      g+='<polyline points="'+pts+'" fill="none" stroke="'+COL[k]+'" stroke-width="3"/>';
      s.values.forEach(function(v,i){var cx=L0+bw*i+bw/2;g+='<circle cx="'+cx+'" cy="'+y(v)+'" r="4" fill="'+COL[k]+'"/><text x="'+cx+'" y="'+(y(v)-8)+'" font-size="11" text-anchor="middle" fill="currentColor">'+v+'</text>'})});
  }else{
    var m=c.series.length,gw=bw*0.8,w1=gw/m;
    c.series.forEach(function(s,k){s.values.forEach(function(v,i){var x0=L0+bw*i+bw*0.1+w1*k;
      g+='<rect x="'+x0+'" y="'+y(v)+'" width="'+(w1-2)+'" height="'+(T0+ih-y(v))+'" fill="'+COL[k]+'" rx="2"/><text x="'+(x0+(w1-2)/2)+'" y="'+(y(v)-4)+'" font-size="11" text-anchor="middle" fill="currentColor">'+v+'</text>'})});
  }
  g+='<text x="'+L0+'" y="'+(Ht-6)+'" font-size="12" fill="currentColor">'+esc(c.unit)+'</text>';
  return '<svg viewBox="0 0 '+Wd+' '+Ht+'" role="img" aria-label="'+esc(c.title)+'">'+g+'</svg>';
}
function chartHtml(c){
  var tb='<table class="mini"><thead><tr><th></th>'+c.labels.map(function(l){return'<th>'+esc(l)+'</th>'}).join('')+'</tr></thead><tbody>'+c.series.map(function(s){return'<tr><td>'+esc(s.name)+'</td>'+s.values.map(function(v){return'<td>'+v+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table>';
  return '<div class="chartbox"><b>'+esc(c.title)+'</b><br><small class="muted">'+esc(c.titleZh||'')+'</small>'+chartSvg(c)+
    '<div class="legend">'+c.series.map(function(s,k){return'<span><i style="background:'+COL[k]+'"></i>'+esc(s.name)+'</span>'}).join('')+'</div>'+
    '<details class="ptr"><summary>看數據表</summary><div class="tscroll">'+tb+'</div></details><p class="muted">'+esc(c.source||'')+'（單位：'+esc(c.unit)+'）</p></div>';
}

/* ---------- 寫作 ---------- */
var wrun=null,wtimer=null;
function startWriting(){
  stopSpeak();clearInterval(wtimer);wrun={t0:Date.now(),done:false,self:{}};
  var h='';
  W.tasks.forEach(function(t){
    h+=partHead(t,'｜建議 '+t.minutes+' 分鐘｜約 '+t.words+' 字');
    if(t.texts)t.texts.forEach(function(x,i){h+='<div class="passage"><h3>Article '+(i+1)+'：'+esc(x.title)+'</h3><div class="ptext">'+paras(x.text)+'</div></div>'});
    if(t.charts)t.charts.forEach(function(c){h+=chartHtml(c)});
    h+='<div class="tcard"><b>Task</b>\n'+esc(t.prompt)+'</div><details class="ptr"><summary>看題目中譯</summary><p>'+nl(t.promptZh)+'</p></details>';
    h+='<details class="ptr"><summary>需要提示？看寫作架構</summary><ol>'+t.plan.map(function(p){return'<li>'+esc(p)+'</li>'}).join('')+'</ol></details>';
    h+='<textarea class="essay" id="ta-'+t.id+'" rows="12" placeholder="在這裡寫約 '+t.words+' 字的英文作文" spellcheck="false"></textarea><p class="muted" id="wc-'+t.id+'">0 字</p><div id="fb-'+t.id+'"></div>';
  });
  $('wqs').innerHTML=h;$('wsubmit').hidden=false;$('wback').hidden=true;$('wsum').hidden=true;
  W.tasks.forEach(function(t){$('ta-'+t.id).oninput=function(){var c=words(this.value);$('wc-'+t.id).textContent=c+' 字'+(c>=230?' ✓':c<80?'（少於 80 字會被視為不可評分）':'（目標約 '+t.words+' 字）')}});
  show('writing');wtimer=setInterval(wtick,1000);wtick();
}
function wtick(){if(!wrun||wrun.done)return;var used=(Date.now()-wrun.t0)/1000,left=W.time-used;$('wclock').textContent='剩餘 '+fmt(left);$('wclock').classList.toggle('warn',left<600);
  if(used>=3600&&!wrun.half){wrun.half=true;toast('已經 60 分鐘，建議開始寫第二部分圖表寫作')}
  if(left<=0){toast('105 分鐘到了，系統自動交卷');finishWriting(true)}}
function copied(t,text){if(!t.texts)return[];var tok=function(s){return(String(s).toLowerCase().match(/[a-z0-9']+/g)||[])};
  var src={};t.texts.forEach(function(x){var a=tok(x.text);for(var i=0;i+6<=a.length;i++)src[a.slice(i,i+6).join(' ')]=1});
  var a=tok(text),hits=[];for(var i=0;i+6<=a.length;i++){var k=a.slice(i,i+6).join(' ');if(src[k]&&hits.indexOf(k)<0)hits.push(k)}return hits}
function finishWriting(force){
  if(!wrun||wrun.done)return;
  var empty=W.tasks.filter(function(t){return!$('ta-'+t.id).value.trim()}).length;
  if(!force&&empty){ask('還有 '+empty+' 題沒寫，確定要交卷嗎？',function(){finishWriting(true)});return}
  wrun.done=true;clearInterval(wtimer);wrun.secs=Math.round((Date.now()-wrun.t0)/1000);
  W.tasks.forEach(function(t){var ta=$('ta-'+t.id),v=ta.value,c=words(v);ta.readOnly=true;
    var h='<p class="verdict '+(c>=230?'ok':c>=80?'mid':'bad')+'">你寫了 '+c+' 字'+(c<80?'：少於 80 字，正式考試會被視為不可評分。':c<230?'：比目標約 '+t.words+' 字少，內容可能不夠完整。':'，字數足夠。')+'</p>';
    var cp=copied(t,v);if(cp.length)h+='<p class="copywarn">⚠️ 有 '+cp.length+' 處連續 6 個字以上和原文一樣，例如「'+esc(cp[0])+'」。正式考試照抄原文超過連續五個字又沒標示引用，可能不通過，請改寫成自己的說法。</p>';
    h+='<div class="exp"><p><span class="tag en">Model answer</span></p><div>'+paras(t.model)+'</div><p><button class="mini-play" data-key="'+t.id+'m" data-say="'+esc(t.model)+'">▶ 聽範文</button> <button class="mini-play" data-stop="1">■ 停止</button></p><p><span class="tag zh">範文中譯</span></p><div>'+paras(t.modelZh)+'</div>'+
      '<p><span class="tag tp">實用句型</span></p><ul>'+t.phrases.map(function(p){return'<li><b>'+esc(p[0])+'</b>：'+esc(p[1])+'</li>'}).join('')+'</ul>'+
      '<p class="tip"><span class="tag tp">高分策略</span></p><ul class="tip">'+t.tips.map(function(p){return'<li>'+esc(p)+'</li>'}).join('')+'</ul></div>';
    if(t.texts)h+='<details class="ptr"><summary>看兩篇文章中譯</summary>'+t.texts.map(function(x,i){return'<h4>Article '+(i+1)+'</h4>'+paras(x.tr)}).join('')+'</details>';
    h+='<h3>自我檢查</h3><div class="checks">'+t.check.map(function(c,i){return'<label><input type="checkbox" data-ck="'+t.id+'"> '+esc(c)+'</label>'}).join('')+'</div>'+
      '<p>我的自評：<select id="sc-'+t.id+'"><option value="">請選擇</option>'+[5,4,3,2,1,0].map(function(v){return'<option>'+v+'</option>'}).join('')+'</select> 級（對照下方評分要點）</p>'+
      mailLink(TEST+' '+t.name.replace(/\s+/g,' '),'Gary 教練您好，這是我的'+t.name.replace(/\s+/g,' ')+'（'+c+' 字），請幫我批改：\n\n'+v+'\n','✉️ 把作文寄給 Gary 教練批改');
    $('fb-'+t.id).innerHTML=h;
  });
  $('wsubmit').hidden=true;$('wback').hidden=false;
  $('wsum').hidden=false;$('wsum').innerHTML='<h3>寫作評分要點（模擬，非官方）</h3><table class="mini"><tbody>'+W.rubric.map(function(r){return'<tr><td><b>'+r[0]+' 級</b></td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table><p class="muted">正式寫作測驗以 0–5 級分計分，3 級分通過。這裡的自評是讓你練習用的參考，最準的方式是寄給 Gary 教練批改。</p><div class="row"><button class="btn" id="wsave">儲存寫作紀錄</button><button class="btn ghost" id="wcsv">下載寫作紀錄 CSV</button><button class="btn ghost" id="wagain">重寫一次</button></div>';
  $('wsave').onclick=function(){saveHist(wRec());toast('已儲存在這台裝置的成績紀錄')};
  $('wcsv').onclick=function(){var r=wRec(),keys=Object.keys(r.items[0]);download('GEPT高級模擬考T1_寫作_'+r.at.slice(0,10)+'.csv',csv([keys].concat(r.items.map(function(i){return keys.map(function(k){return i[k]})}))))};
  $('wagain').onclick=function(){ask('重寫會清空這次的作文，確定嗎？',startWriting)};
  toast('已交卷，往下看範文和評分要點');
}
function wRec(){var items=W.tasks.map(function(t,i){var v=$('ta-'+t.id).value;return{question_id:t.id,no:i+1,part:t.name.replace(/\s+/g,' '),skill:t.en.replace(/\s+/g,' '),prompt:t.prompt,student_answer:v,word_count:words(v),copied_6word_runs:copied(t,v).length,checklist_done:[].slice.call(document.querySelectorAll('[data-ck="'+t.id+'"]')).filter(function(c){return c.checked}).length+'/'+t.check.length,self_score:$('sc-'+t.id).value,correct_answer:'（範文）',is_correct:''}});
  var sc=items.filter(function(i){return i.self_score!==''});
  return{type:'writing',label:'寫作',mode:'exam',name:nameVal(),at:new Date().toISOString(),raw:items.map(function(i){return i.self_score||'–'}).join('、'),total:5,seconds:wrun.secs,items:items}}

/* ---------- 口說 ---------- */
var srec={},mediaRec=null,stream=null,stimer=null,ptimer=null,sr={};
function startSpeaking(){stopSpeak();sr={self:{},t0:Date.now()};$('sclock').textContent='';
  var h='<div class="card warnbox">這一部分需要麥克風來錄音。第一次按「開始錄音」時，瀏覽器會問你是否允許使用麥克風；錄音只存在這台裝置，不會上傳。正式考試是和主考老師面對面談話，這裡由電腦朗讀主考老師的問題。</div>';
  S.parts.forEach(function(p){h+=partHead(p);
    if(p.card)h+='<div class="tcard"><b>'+esc(p.card.title)+'</b>\n'+esc(p.card.text)+'</div><details class="ptr"><summary>看卡片中譯</summary><p>'+nl(p.card.zh)+'</p></details>';
    p.items.forEach(function(it,i){h+=sItem(it,i+1,p)});
  });
  h+='<h3>口說評分要點（模擬，非官方）</h3><table class="mini"><tbody>'+S.rubric.map(function(r){return'<tr><td><b>'+r[0]+' 級</b></td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table><p class="muted">正式口說測驗 0–5 級分，3 級分通過。</p><div class="row"><button class="btn" id="ssave">儲存口說紀錄</button><button class="btn ghost" id="scsv">下載口說紀錄 CSV</button></div>'+mailLink(TEST+' 口說','Gary 教練您好，我練習了'+TEST+'的口說，想請您聽我的錄音（我會另外附上檔案）。\n','✉️ 寫信請 Gary 教練聽錄音');
  $('sqs').innerHTML=h;show('speaking');
  $('ssave').onclick=function(){saveHist(sRec());toast('已儲存在這台裝置的成績紀錄')};
  $('scsv').onclick=function(){var r=sRec(),keys=Object.keys(r.items[0]);download('GEPT高級模擬考T1_口說_'+r.at.slice(0,10)+'.csv',csv([keys].concat(r.items.map(function(i){return keys.map(function(k){return i[k]})}))))};
}
function recUI(id,sec){return '<div class="rec"><button class="btn rbtn" data-start="'+id+'" data-sec="'+sec+'">🎙️ 開始錄音（'+sec+' 秒）</button><span class="rclock" id="rc-'+id+'"></span><span id="rp-'+id+'"></span></div>'}
function selfRate(id){return '<div class="self" data-s="'+id+'">自評：'+[5,4,3,2,1,0].map(function(v){return'<button data-ss="'+v+'">'+v+'</button>'}).join('')+'</div>'}
function sItem(it,n,p){
  var h='<div class="q" id="'+it.id+'"><div class="qn">'+n+'.<span class="sk">準備 '+(it.prep||0)+' 秒・回答 '+it.answer+' 秒</span></div>'+
    '<div class="stem">'+esc(it.q)+'</div><p class="muted">'+esc(it.zh)+'</p>'+
    '<div class="row"><button class="play" data-sp="'+it.id+'">▶ 聽主考老師問題</button>'+(it.prep?'<button class="btn ghost" data-prep="'+it.id+'" data-sec="'+it.prep+'">⏱ 開始準備 '+it.prep+' 秒</button><span class="big" id="pc-'+it.id+'" style="font-size:22px"></span>':'')+'</div>'+
    recUI(it.id,it.answer)+
    '<details class="ptr"><summary>看範例回答、中譯和高分策略</summary><p><span class="tag en">Sample answer</span>'+esc(it.model)+'</p><p><button class="mini-play" data-key="'+it.id+'m" data-say="'+esc(it.model)+'">▶ 聽範例</button> <button class="mini-play" data-stop="1">■ 停止</button></p><p><span class="tag zh">中譯</span>'+esc(it.modelZh)+'</p><p class="tip"><span class="tag tp">高分策略</span>'+esc(it.tip)+'</p></details>'+selfRate(it.id)+'</div>';
  return h}
function findS(id){var r=null;S.parts.forEach(function(p){p.items.forEach(function(it){if(it.id===id)r={p:p,it:it}})});return r}
document.addEventListener('click',function(e){
  var sp=e.target.closest('[data-sp]');
  if(sp){var f=findS(sp.dataset.sp);if(f)playKey(f.it.id,[{s:'N',t:f.it.q}]);return}
  var pr=e.target.closest('[data-prep]');
  if(pr){clearInterval(ptimer);var id=pr.dataset.prep,left=+pr.dataset.sec;$('pc-'+id).textContent=fmt(left);ptimer=setInterval(function(){left--;$('pc-'+id).textContent=left>0?fmt(left):'開始回答！';if(left<=0){clearInterval(ptimer);toast('準備時間到，請按「開始錄音」回答')}},1000);return}
  var st=e.target.closest('[data-start]');
  if(st){if(mediaRec&&mediaRec.state==='recording'){mediaRec.stop();return}recordFor(st.dataset.start,+st.dataset.sec,st);return}
  var ss=e.target.closest('[data-ss]');
  if(ss){var box=ss.parentNode;sr.self[box.dataset.s]=+ss.dataset.ss;box.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===ss)});return}
});
function recordFor(id,sec,btn){
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('這個瀏覽器不支援錄音，請改用最新版 Chrome 或 Safari；也可以直接開口練習。');return}
  stopSpeak();
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){stream=s;var ch=[],t0=Date.now();
    mediaRec=new MediaRecorder(s);mediaRec.ondataavailable=function(ev){if(ev.data.size)ch.push(ev.data)};
    mediaRec.onstop=function(){clearInterval(stimer);stream.getTracks().forEach(function(t){t.stop()});var blob=new Blob(ch,{type:mediaRec.mimeType||'audio/webm'}),url=URL.createObjectURL(blob);
      srec[id]={url:url,sec:Math.round((Date.now()-t0)/1000)};btn.textContent='🎙️ 重新錄音（'+sec+' 秒）';$('rc-'+id).textContent='';
      $('rp-'+id).innerHTML='<audio controls src="'+url+'"></audio>';};
    mediaRec.start();btn.textContent='⏹ 停止錄音';var left=sec;$('rc-'+id).textContent=' '+left+' 秒';
    clearInterval(stimer);stimer=setInterval(function(){left--;$('rc-'+id).textContent=' '+left+' 秒';if(left<=0&&mediaRec.state==='recording')mediaRec.stop()},1000);
  }).catch(function(){toast('沒有取得麥克風權限。請在瀏覽器設定允許麥克風，或直接開口練習。')});
}
function sRec(){var items=[];S.parts.forEach(function(p){p.items.forEach(function(it){items.push({question_id:it.id,part:p.name.replace(/\s+/g,' '),prompt:it.q,answer_seconds:it.answer,recorded_seconds:srec[it.id]?srec[it.id].sec:0,self_score:sr.self[it.id]==null?'':sr.self[it.id]})})});
  var sc=items.filter(function(i){return i.self_score!==''}),avg=sc.length?(sc.reduce(function(a,i){return a+i.self_score},0)/sc.length).toFixed(1):'';
  return{type:'speaking',label:'口說',mode:'practice',name:nameVal(),at:new Date().toISOString(),raw:avg,total:5,items:items}}

/* ---------- 紀錄 ---------- */
function renderHistory(){var h=hist();
  $('histBody').innerHTML=h.length?'<table class="mini"><thead><tr><th>時間</th><th>項目</th><th>成績</th><th></th></tr></thead><tbody>'+h.map(function(r,i){var d=new Date(r.at);
    var sc=r.type==='writing'?('自評 '+r.raw+'（滿分 5）'):r.type==='speaking'?('自評平均 '+(r.raw||'–')+'/5'):(r.raw+'/'+r.total+'（估 '+r.scaled+'/120）'+(r.mode==='exam'?'・模考':'・練習'));
    return'<tr><td>'+(d.getMonth()+1)+'/'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+'</td><td>'+esc(r.label)+(r.name?'<br><small>'+esc(r.name)+'</small>':'')+'</td><td>'+esc(sc)+'</td><td><button class="linkbtn" data-hcsv="'+i+'">CSV</button></td></tr>'}).join('')+'</tbody></table><p class="muted">紀錄只存在這台裝置的瀏覽器裡，最多保留 20 筆，每筆都包含逐題作答。</p><button class="btn ghost" id="clearHist">清除全部紀錄</button>':'<p>還沒有紀錄，先做一份測驗吧！</p>';
  document.querySelectorAll('[data-hcsv]').forEach(function(b){b.onclick=function(){var r=hist()[+b.dataset.hcsv],keys=Object.keys(r.items[0]||{});download('GEPT高級模擬考T1_'+r.label+'_'+r.at.slice(0,10)+'.csv',csv([keys].concat(r.items.map(function(i){return keys.map(function(k){return i[k]})}))))}});
  if($('clearHist'))$('clearHist').onclick=function(){ask('確定清除這台裝置上的所有紀錄？',function(){try{localStorage.removeItem(KEY)}catch(e){}renderHistory()})};
  show('history')}

/* ---------- 綁定 ---------- */
document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=b.dataset.go,m=(document.querySelector('input[name=mode]:checked')||{}).value||'practice';
  if(g==='L'||g==='R')startLR(g,m);else if(g==='W')startWriting();else if(g==='S')startSpeaking();else if(g==='H')renderHistory()}});
$('submit').onclick=function(){finishLR(false)};
$('backRes').onclick=function(){show('result')};
$('wsubmit').onclick=function(){finishWriting(false)};
$('wback').onclick=function(){show('home')};
function goHome(){stopSpeak();clearInterval(timer);clearInterval(wtimer);clearInterval(ptimer);if(run&&!run.done)run=null;if(wrun&&!wrun.done)wrun=null;$('submit').hidden=false;$('backRes').hidden=true;show('home')}
document.querySelectorAll('[data-home]').forEach(function(b){b.onclick=function(){
  if(run&&!run.done&&!$('test').hidden){ask('要離開這份測驗嗎？這次的作答不會保存。',goHome);return}
  if(wrun&&!wrun.done&&!$('writing').hidden){ask('要離開寫作測驗嗎？這次的作文不會保存。',goHome);return}
  goHome()}});
window.__gept={startLR:startLR,finishLR:finishLR,startWriting:startWriting,finishWriting:finishWriting,startSpeaking:startSpeaking,run:function(){return run},wrun:function(){return wrun}};
})();
