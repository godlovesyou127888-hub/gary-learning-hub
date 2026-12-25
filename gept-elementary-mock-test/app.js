/* 全民英檢初級原創模擬考 Test 1｜作答程式 */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var nl=function(s){return esc(s).replace(/\n/g,'<br>')};
var L=window.LISTENING,R=window.READING,W=window.WRITING,S=window.SPEAKING;
var COACH='godlovesyou127888@gmail.com';
var KEY='gept-elem-t1-history';
var ABC='ABCD';

/* ---------- toast ---------- */
var tT;function toast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tT);tT=setTimeout(function(){t.classList.remove('show')},2600)}

/* ---------- 確認視窗（不用瀏覽器 confirm，LINE 與內嵌頁面也能用） ---------- */
function ask(msg,yes){var m=$('modal');$('modalMsg').textContent=msg;m.hidden=false;
  $('modalYes').onclick=function(){m.hidden=true;yes()};$('modalNo').onclick=function(){m.hidden=true};$('modalYes').focus()}

/* ---------- 備用：裝置語音朗讀（音檔載入失敗時才用） ---------- */
var VF=null,VM=null,ttsWarned=false;
function loadVoices(){try{var v=speechSynthesis.getVoices()||[];var en=v.filter(function(x){return/^en[-_](US|GB|AU|CA)/i.test(x.lang)});if(!en.length)en=v.filter(function(x){return/^en/i.test(x.lang)});
  VF=en.find(function(x){return/Samantha|Jenny|Aria|Zira|Karen|Moira|Female|Google US English|Ava|Allison|Susan/i.test(x.name)})||en[0]||null;
  VM=en.find(function(x){return/Alex|Daniel|Guy|David|Fred|Tom|Male|Aaron|Mark|Google UK English Male|Rishi/i.test(x.name)})||null;}catch(e){}}
if('speechSynthesis' in window){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
function ttsHelp(){if(ttsWarned)return;ttsWarned=true;toast('🔇 沒聽到聲音？請關掉手機靜音、把音量調大；若在 LINE 裡，請改用 Safari 或 Chrome 開啟。')}
var speakId=0;
function speak(lines,done,onfail){
  if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance){ttsHelp();if(done)done();if(onfail)onfail();return}
  var s=speechSynthesis,my=++speakId;
  var go=function(){try{var started=false,left=lines.length;
    lines.forEach(function(l,i){var u=new SpeechSynthesisUtterance(l.t);u.lang='en-US';u.rate=0.88;u.volume=1;
      if(l.s==='M'){if(VM){u.voice=VM;u.pitch=1}else{if(VF)u.voice=VF;u.pitch=0.7}}
      else if(l.s==='W'){if(VF)u.voice=VF;u.pitch=1.1}else{if(VF)u.voice=VF;u.pitch=1}
      u.onstart=function(){started=true};
      u.onend=function(){left--;if(!left&&my===speakId&&done)done()};
      u.onerror=function(e){left--;if(e&&e.error!=='interrupted'&&e.error!=='canceled')ttsHelp();if(!left&&my===speakId&&done)done()};
      s.speak(u);
      if(i<lines.length-1){var p=new SpeechSynthesisUtterance(' ');p.volume=0;p.rate=1;s.speak(p)}
    });s.resume();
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
function show(id){['home','test','result','writing','wresult','speaking','history'].forEach(function(p){$(p).hidden=(p!==id)});window.scrollTo({top:0,behavior:'smooth'})}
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

/* ---------- 聽讀：建立題目清單 ---------- */
function flat(sec){var out=[];
  if(sec==='L')L.forEach(function(p){p.items.forEach(function(it){out.push({sec:'L',part:p,it:it})})});
  else R.forEach(function(p){if(p.items)p.items.forEach(function(it){out.push({sec:'R',part:p,it:it})});else p.passages.forEach(function(ps){ps.items.forEach(function(it){out.push({sec:'R',part:p,ps:ps,it:it})})})});
  out.forEach(function(x,i){x.n=i+1});return out}

var run=null,timer=null;
function startLR(sec,mode){
  stopSpeak();clearInterval(timer);
  run={sec:sec,mode:mode,list:flat(sec),ans:{},plays:{},checked:{},t0:Date.now(),limit:sec==='L'?20*60:35*60,done:false};
  $('testTitle').textContent=(sec==='L'?'聽力測驗':'閱讀測驗')+'｜'+(mode==='exam'?'模考模式':'練習模式');
  $('testNote').innerHTML=sec==='L'
    ?(mode==='exam'?'模考模式：每題音檔只能播放一次，選項在交卷後才看得到詳解。建議時間約 20 分鐘。':'練習模式：可以重複播放，選完答案立刻看逐字稿、中英對照詳解和高分策略。')
    :(mode==='exam'?'模考模式：限時 35 分鐘，時間到會自動交卷，交卷後才看詳解。':'練習模式：選完答案立刻看中英對照詳解和高分策略，不限時間。');
  $('submit').hidden=false;$('backRes').hidden=true;
  renderTest();show('test');
  timer=setInterval(tick,1000);tick();
}
function tick(){if(!run||run.done)return;var used=(Date.now()-run.t0)/1000;
  if(run.sec==='R'&&run.mode==='exam'){var left=run.limit-used;$('clock').textContent='剩餘 '+fmt(left);$('clock').classList.toggle('warn',left<300);if(left<=0){toast('時間到，系統自動交卷');finishLR(true)}}
  else{$('clock').textContent='已用 '+fmt(used)+(run.sec==='L'?'／約 20:00':'')}
  var a=Object.keys(run.ans).length;$('prog').textContent='已作答 '+a+'／'+run.list.length;$('bar').style.width=(a/run.list.length*100)+'%';
}
function partHead(p){return '<div class="phead"><h2>'+esc(p.name)+' <small>'+esc(p.en)+'｜'+p.count+' 題</small></h2><p>'+esc(p.how)+'</p><p class="strat"><b>高分策略：</b>'+esc(p.strategy)+'</p></div>'}
function passageHtml(ps){var h='<div class="passage"><h3>'+esc(ps.title)+'</h3>';
  if(ps.table){h+='<div class="tscroll"><table><thead><tr>'+ps.table.head.map(function(c){return'<th>'+esc(c)+'</th>'}).join('')+'</tr></thead><tbody>'+ps.table.rows.map(function(r){return'<tr>'+r.map(function(c){return'<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>'}
  if(ps.chat){h+='<div class="chat">'+ps.chat.map(function(m){return'<div class="msg '+(m[0]==='Ella'?'l':'r')+'"><b>'+esc(m[0])+'</b> <small>'+esc(m[1])+'</small><br>'+esc(m[2])+'</div>'}).join('')+'</div>'}
  if(ps.text)h+='<div class="ptext'+(ps.poster?' poster':'')+'">'+nl(ps.text)+'</div>';
  return h+'</div>'}
function renderTest(){
  var h='',lastPart=null,lastPs=null;
  run.list.forEach(function(x){
    if(x.part!==lastPart){h+=partHead(x.part);lastPart=x.part;lastPs=null}
    if(x.ps&&x.ps!==lastPs){h+=passageHtml(x.ps);lastPs=x.ps}
    h+='<div class="q" id="q'+x.n+'"></div>';
  });
  $('qs').innerHTML=h;run.list.forEach(renderQ);
}
function optsOf(x){var it=x.it;return it.pics?it.pics:it.opts}
function renderQ(x){
  var it=x.it,n=x.n,el=$('q'+n),chosen=run.ans[n],showExp=run.done||(run.mode==='practice'&&run.checked[n]);
  var h='<div class="qn">'+n+'.<span class="sk">'+esc(it.skill)+'</span></div>';
  if(x.sec==='L'){
    if(it.fig)h+='<div class="fig">'+it.fig+'</div>';
    var used=run.plays[n]||0,lock=(run.mode==='exam'&&!run.done&&used>=1);
    h+='<button class="play" data-play="'+n+'"'+(lock?' disabled':'')+'>'+(lock?'✓ 已播放':'▶ 播放音檔')+'</button>'+(run.mode==='exam'&&!run.done?'<span class="muted"> 模考只能播一次</span>':'<span class="muted"> 已播 '+used+' 次</span>');
    if(x.part.part===1&&!showExp&&!(run.mode==='practice'))h+='<p class="muted">選項只用聽的，請聽完後選 A、B 或 C。</p>';
  }else if(it.q){h+='<div class="stem">'+esc(it.q)+'</div>'}
  else{h+='<div class="stem">('+n+')</div>'}
  var o=optsOf(x),hideText=(x.sec==='L'&&x.part.part===1&&!showExp&&run.mode==='exam');
  h+='<div class="opts'+(it.pics?' picopts':'')+'">';
  o.forEach(function(t,i){var cls='opt';if(chosen===i)cls+=' sel';if(showExp){if(i===it.a)cls+=' ok';else if(chosen===i)cls+=' bad'}
    h+='<button class="'+cls+'" data-ans="'+n+'" data-i="'+i+'"'+(showExp?' disabled':'')+'><b>'+ABC[i]+'</b>'+(it.pics?'<span class="pc">'+t+'</span>':(hideText?'':'<span>'+esc(t)+'</span>'))+'</button>'});
  h+='</div>';
  if(showExp){
    var res=chosen==null?'<p class="verdict bad">未作答，正解 '+ABC[it.a]+'</p>':(chosen===it.a?'<p class="verdict ok">✓ 答對了</p>':'<p class="verdict bad">✗ 你選 '+ABC[chosen]+'，正解 '+ABC[it.a]+'</p>');
    var extra='';
    if(x.sec==='L'){extra='<div class="script"><span class="tag">逐字稿 Script</span>'+it.say.map(function(l){return'<div>'+(l.s==='M'?'<b>M:</b> ':l.s==='W'?'<b>W:</b> ':'')+esc(l.t)+'</div>'}).join('')+(it.opts&&x.part.part===1?'':(it.opts?'<div class="muted">'+it.opts.map(function(t,i){return ABC[i]+'. '+esc(t)}).join('　')+'</div>':''))+'<div class="trz"><span class="tag zh">中譯</span>'+esc(it.tr)+'</div></div>'}
    else if(it.tr){extra='<div class="trz"><span class="tag zh">中譯</span>'+esc(it.tr)+'</div>'}
    h+=res+expBlock(it,extra)+mailLink('全民英檢初級模擬考 Test 1 第 '+n+' 題（'+it.id+'）','Gary 教練您好，我想問'+(x.sec==='L'?'聽力':'閱讀')+'第 '+n+' 題：\n');
    if(x.ps&&x.ps.items[x.ps.items.length-1]===it&&x.ps.tr)h+='<details class="ptr"><summary>看整篇短文中譯</summary><p>'+esc(x.ps.tr)+'</p></details>';
  }
  el.innerHTML=h;el.className='q'+(showExp?(chosen===it.a?' good':' wrong'):'');
}
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-play]');
  if(b&&run){var n=+b.dataset.play,x=run.list[n-1];if(run.mode==='exam'&&!run.done&&(run.plays[n]||0)>=1)return;
    run.plays[n]=(run.plays[n]||0)+1;
    playKey(x.it.id,x.it.say,refund(run,n,function(){renderQ(x)}));renderQ(x);return}
  var a=e.target.closest('[data-ans]');
  if(a&&run&&!run.done){var n2=+a.dataset.ans,i=+a.dataset.i,x2=run.list[n2-1];
    if(run.mode==='practice'&&run.checked[n2])return;
    run.ans[n2]=i;if(run.mode==='practice')run.checked[n2]=true;renderQ(x2);tick();return}
  var s=e.target.closest('[data-say]');if(s){playKey(s.dataset.key,[{s:'N',t:s.dataset.say}]);return}
});

function finishLR(force){
  if(!run||run.done)return;
  var miss=run.list.filter(function(x){return run.ans[x.n]==null}).length;
  if(!force&&miss){ask('還有 '+miss+' 題沒作答，確定要交卷嗎？',function(){finishLR(true)});return}
  run.done=true;clearInterval(timer);stopSpeak();
  var correct=0,byPart={},bySkill={},items=[];
  run.list.forEach(function(x){var it=x.it,c=run.ans[x.n],ok=c===it.a;if(ok)correct++;
    var pk=x.part.name;byPart[pk]=byPart[pk]||[0,0];byPart[pk][1]++;if(ok)byPart[pk][0]++;
    bySkill[it.skill]=bySkill[it.skill]||[0,0];bySkill[it.skill][1]++;if(ok)bySkill[it.skill][0]++;
    var o=optsOf(x);
    items.push({question_id:it.id,no:x.n,part:x.part.name,skill:it.skill,prompt:it.q||(it.say?it.say[0].t:'('+x.n+')'),student_answer:c==null?'':ABC[c],student_answer_text:c==null?'':(it.pics?'圖'+ABC[c]:o[c]),correct_answer:ABC[it.a],correct_answer_text:it.pics?'圖'+ABC[it.a]:o[it.a],is_correct:ok,play_count:run.plays[x.n]||0});
  });
  var scaled=correct*4,secs=Math.round((Date.now()-run.t0)/1000);
  var rec={type:run.sec==='L'?'listening':'reading',label:run.sec==='L'?'聽力':'閱讀',mode:run.mode,name:nameVal(),at:new Date().toISOString(),raw:correct,total:run.list.length,scaled:scaled,seconds:secs,items:items};
  saveHist(rec);run.rec=rec;
  var h='<div class="scorebox"><div><span class="big">'+correct+'</span>／'+run.list.length+' 題</div><div>估算分數 <span class="big">'+scaled+'</span>／120</div><div>用時 '+fmt(secs)+'</div></div>';
  h+='<p class="'+(scaled>=72?'pass':'fail')+'">'+(scaled>=72?'✓ 估算已達單項 72 分門檻。':'△ 估算還沒到單項 72 分門檻，先把錯題的高分策略讀一遍再重做。')+'通過初試需聽力＋閱讀合計 160 分，且單項不低於 72 分。</p>';
  var other=hist().find(function(r){return r.type===(run.sec==='L'?'reading':'listening')});
  if(other){var tot=scaled+other.scaled;h+='<p>搭配你最近一次的'+other.label+'成績（'+other.scaled+'／120），聽讀合計估算 <b>'+tot+'</b> 分：'+(tot>=160&&scaled>=72&&other.scaled>=72?'<b class="okc">達到初試通過標準</b>':'<b class="badc">還沒達到初試通過標準</b>')+'。</p>'}
  h+='<p class="muted">估算分數＝答對題數 × 4，只是方便練習的換算，正式成績由 LTTC 依難度計分。</p>';
  h+='<h3>各部分</h3><table class="mini"><tbody>'+Object.keys(byPart).map(function(k){return'<tr><td>'+esc(k)+'</td><td>'+byPart[k][0]+'／'+byPart[k][1]+'</td></tr>'}).join('')+'</tbody></table>';
  var weak=Object.keys(bySkill).filter(function(k){return bySkill[k][0]<bySkill[k][1]});
  h+='<h3>要加強的題型</h3>'+(weak.length?'<p>'+weak.map(function(k){return'<span class="chip">'+esc(k)+' '+bySkill[k][0]+'/'+bySkill[k][1]+'</span>'}).join(' ')+'</p>':'<p>全部答對，太棒了！</p>');
  h+='<div class="row"><button class="btn" id="toReview">看逐題詳解</button><button class="btn ghost" id="onlyWrong">只看錯題</button><button class="btn ghost" id="dlCsv">下載作答紀錄 CSV</button><button class="btn ghost" id="again">重新作答</button></div>';
  h+=mailLink('全民英檢初級模擬考 Test 1 '+rec.label+'成績','Gary 教練您好，我做完全民英檢初級模擬考 Test 1 '+rec.label+'，答對 '+correct+'／'+run.list.length+' 題（估算 '+scaled+'／120）。\n答錯的題號：'+items.filter(function(i){return!i.is_correct}).map(function(i){return i.no}).join('、')+'\n','✉️ 把成績和錯題題號寄給 Gary 教練');
  $('resBody').innerHTML=h;$('resTitle').textContent=rec.label+'測驗結果';
  show('result');
  $('toReview').onclick=function(){reviewMode(false)};$('onlyWrong').onclick=function(){reviewMode(true)};
  $('dlCsv').onclick=function(){dlItems(rec)};$('again').onclick=function(){startLR(run.sec,run.mode)};
}
function reviewMode(onlyWrong){
  run.list.forEach(renderQ);
  run.list.forEach(function(x){$('q'+x.n).hidden=onlyWrong&&run.ans[x.n]===x.it.a});
  document.querySelectorAll('#qs .phead,#qs .passage').forEach(function(e){e.hidden=false});
  $('testTitle').textContent=(run.sec==='L'?'聽力':'閱讀')+'詳解'+(onlyWrong?'（只看錯題）':'');
  $('testNote').textContent='每題都有'+(run.sec==='L'?'逐字稿、':'')+'中英對照詳解和高分策略。'+(run.sec==='L'?'可以按播放鍵重聽。':'');
  $('submit').hidden=true;$('backRes').hidden=false;show('test');
}
function dlItems(rec){var rows=[['question_id','no','part','skill','prompt','student_answer','student_answer_text','correct_answer','correct_answer_text','is_correct','play_count']];
  rec.items.forEach(function(i){rows.push([i.question_id,i.no,i.part,i.skill,i.prompt,i.student_answer,i.student_answer_text,i.correct_answer,i.correct_answer_text,i.is_correct,i.play_count])});
  download('GEPT初級模擬考T1_'+rec.label+'_'+rec.at.slice(0,10)+'.csv',csv(rows))}

/* ---------- 寫作 ---------- */
var wrun=null,wtimer=null;
function norm(s){return String(s||'').replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim().replace(/\s+([,.?!])/g,'$1')}
function normLoose(s){return norm(s).toLowerCase().replace(/[.?!]+$/,'')}
function startWriting(){
  stopSpeak();clearInterval(wtimer);wrun={t0:Date.now(),done:false};
  var p1=W.parts[0],p2=W.parts[1],h=partHead(p1);
  p1.groups.forEach(function(g){h+='<h3 class="grp">'+esc(g.name)+'</h3><p class="muted">'+esc(g.how)+'</p>';
    g.items.forEach(function(it,j){var n=+it.id.slice(-2);
      h+='<div class="q w" id="w'+n+'"><div class="qn">'+n+'.<span class="sk">'+esc(it.skill)+'</span></div>'+
        (g.key==='order'?'<div class="stem">'+esc(it.src)+'<br><span class="cue">'+esc(it.cue)+'</span></div>':'<div class="stem">'+esc(it.src)+'<br><span class="cue">'+esc(it.cue)+'</span></div>')+
        '<input type="text" class="win" id="win'+n+'" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="寫出完整句子"><div class="wfb" id="wfb'+n+'"></div></div>'})});
  h+=partHead(p2)+'<div class="comics">'+p2.comics.join('')+'</div><p class="muted">'+esc(p2.words)+'</p>'+
    '<textarea id="para" rows="7" placeholder="在這裡寫約 50 字的短文"></textarea><p class="muted" id="wc">0 字</p><div id="parafb"></div>';
  $('wqs').innerHTML=h;$('wsubmit').hidden=false;$('wback').hidden=true;
  $('para').oninput=function(){var c=($('para').value.match(/[A-Za-z0-9'’-]+/g)||[]).length;$('wc').textContent=c+' 字'+(c>=40?' ✓':'（目標約 50 字）')};
  show('writing');wtimer=setInterval(wtick,1000);wtick();
}
function wtick(){if(!wrun||wrun.done)return;var left=W.time-(Date.now()-wrun.t0)/1000;$('wclock').textContent='剩餘 '+fmt(left);$('wclock').classList.toggle('warn',left<300);if(left<=0){toast('40 分鐘到了，系統自動交卷');finishWriting(true)}}
function allW(){var a=[];W.parts[0].groups.forEach(function(g){g.items.forEach(function(it){a.push({g:g,it:it,n:+it.id.slice(-2)})})});return a}
function finishWriting(force){
  if(!wrun||wrun.done)return;
  var empty=allW().filter(function(x){return!$('win'+x.n).value.trim()}).length;
  if(!force&&empty){ask('還有 '+empty+' 題單句沒寫，確定要交卷嗎？',function(){finishWriting(true)});return}
  wrun.done=true;clearInterval(wtimer);wrun.scores={};
  allW().forEach(function(x){var v=$('win'+x.n).value,it=x.it,inp=$('win'+x.n);inp.readOnly=true;
    var exact=it.ans.some(function(a){return norm(a)===norm(v)}),loose=!exact&&it.ans.some(function(a){return normLoose(a)===normLoose(v)});
    var sc=exact?2:(loose?1:(v.trim()?null:0));wrun.scores[x.n]=sc;
    var h=exact?'<p class="verdict ok">✓ 和參考答案一致（2 分）</p>':loose?'<p class="verdict mid">△ 字詞都對，但大小寫或句尾標點要修正（建議 1 分）</p>':v.trim()?'<p class="verdict mid">請對照參考答案自評：</p><div class="self" data-w="'+x.n+'"><button data-sc="2">完全正確 2 分</button><button data-sc="1">小錯 1 分</button><button data-sc="0">錯誤 0 分</button></div>':'<p class="verdict bad">未作答（0 分）</p>';
    h+='<p class="ref"><span class="tag">參考答案</span>'+it.ans.map(esc).join('<br>')+'</p>'+expBlock(it)+mailLink('全民英檢初級模擬考 Test 1 寫作第 '+x.n+' 題','Gary 教練您好，寫作第 '+x.n+' 題我寫的是：\n'+v+'\n想請問這樣對嗎？\n','✉️ 把我的句子寄給 Gary 教練批改');
    $('wfb'+x.n).innerHTML=h;});
  var p2=W.parts[1];$('para').readOnly=true;
  $('parafb').innerHTML='<div class="exp"><p><span class="tag en">Model answer</span>'+esc(p2.model)+'</p><p><span class="tag zh">範文中譯</span>'+esc(p2.modelZh)+'</p><p class="tip"><span class="tag tp">高分策略</span>'+esc(p2.strategy)+'</p></div>'+
    '<h3>自我檢查</h3><div class="checks">'+p2.check.map(function(c,i){return'<label><input type="checkbox" data-ck="'+i+'"> '+esc(c)+'</label>'}).join('')+'</div>'+
    '<h3>評分要點（模擬，非官方）</h3><table class="mini"><tbody>'+p2.rubric.map(function(r){return'<tr><td><b>'+r[0]+' 級</b></td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table>'+
    '<p>我的自評：<select id="paraScore"><option value="">請選擇</option>'+[5,4,3,2,1,0].map(function(v){return'<option>'+v+'</option>'}).join('')+'</select> 級</p>'+
    mailLink('全民英檢初級模擬考 Test 1 段落寫作','Gary 教練您好，這是我的段落寫作，請幫我批改：\n\n'+$('para').value+'\n','✉️ 把短文寄給 Gary 教練批改');
  $('wsubmit').hidden=true;$('wback').hidden=false;
  document.querySelectorAll('#wqs .self button').forEach(function(b){b.onclick=function(){var box=b.parentNode,n=+box.dataset.w;wrun.scores[n]=+b.dataset.sc;box.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});wsum()}});
  $('paraScore').onchange=wsum;
  $('wsum').hidden=false;wsum();
  toast('已交卷，往下看每題的參考答案和詳解');
}
function wsum(){var tot=0,pend=0;allW().forEach(function(x){var s=wrun.scores[x.n];if(s==null)pend++;else tot+=s});
  var ps=$('paraScore')?$('paraScore').value:'';
  $('wsum').innerHTML='<div class="scorebox"><div>單句寫作 <span class="big">'+tot+'</span>／30'+(pend?'<br><small>還有 '+pend+' 題待自評</small>':'')+'</div><div>段落寫作自評 <span class="big">'+(ps||'–')+'</span>／5 級</div></div><p class="muted">正式寫作測驗以 0–5 級分計分，3.5 級分通過。這裡的分數是讓你練習用的參考，最準的方式是寄給 Gary 教練批改。</p><div class="row"><button class="btn" id="wsave">儲存寫作紀錄</button><button class="btn ghost" id="wcsv">下載寫作紀錄 CSV</button><button class="btn ghost" id="wagain">重寫一次</button></div>';
  $('wsave').onclick=function(){saveHist(wRec());toast('已儲存在這台裝置的成績紀錄')};
  $('wcsv').onclick=function(){var r=wRec(),rows=[['question_id','no','type','skill','prompt','student_answer','correct_answer','is_correct','score']];r.items.forEach(function(i){rows.push([i.question_id,i.no,i.part,i.skill,i.prompt,i.student_answer,i.correct_answer,i.is_correct,i.score])});download('GEPT初級模擬考T1_寫作_'+r.at.slice(0,10)+'.csv',csv(rows))};
  $('wagain').onclick=function(){ask('重寫會清空這次的答案，確定嗎？',startWriting)};
}
function wRec(){var items=allW().map(function(x){var s=wrun.scores[x.n];return{question_id:x.it.id,no:x.n,part:x.g.name,skill:x.it.skill,prompt:x.it.src+' '+x.it.cue,student_answer:$('win'+x.n).value,correct_answer:x.it.ans[0],is_correct:s===2,score:s==null?'':s}});
  var para=$('para').value,ck=[].slice.call(document.querySelectorAll('[data-ck]')).filter(function(c){return c.checked}).length;
  items.push({question_id:'W2-01',no:16,part:'段落寫作',skill:'看圖寫作',prompt:'三格連環圖：撿到錢包',student_answer:para,correct_answer:'（範文）',is_correct:'',score:$('paraScore').value});
  var tot=items.slice(0,15).reduce(function(a,i){return a+(+i.score||0)},0);
  return{type:'writing',label:'寫作',mode:'exam',name:nameVal(),at:new Date().toISOString(),raw:tot,total:30,para:$('paraScore').value,checklist:ck,seconds:Math.round((Date.now()-wrun.t0)/1000),items:items}}

/* ---------- 口說 ---------- */
var srec={},mediaRec=null,stream=null,stimer=null,sr={};
function startSpeaking(){stopSpeak();sr={self:{},t0:Date.now()};
  var h='<div class="card warnbox">這一部分需要麥克風來錄音。第一次按「開始錄音」時，瀏覽器會問你是否允許使用麥克風；錄音只存在這台裝置，不會上傳。沒有麥克風也可以照著練習，只是不能回放。</div>';
  S.parts.forEach(function(p){h+=partHead(p);
    if(p.part===1)p.items.forEach(function(it,i){h+=sItem(it.id,i+1,'<button class="play" data-sp="'+it.id+'">▶ 播放（兩次）</button>',p,it)});
    if(p.part===2){h+='<div class="q" id="'+'S2'+'"><div class="row"><button class="btn" data-prep="1">開始 1 分鐘準備</button><span class="big" id="prepClock"></span></div><ol class="read">'+p.sentences.map(function(s){return'<li>'+esc(s)+'</li>'}).join('')+'</ol><div class="ptext">'+esc(p.passage)+'</div>'+recUI('S2-ALL',p.speak)+'<details class="ptr"><summary>看示範朗讀、中譯和朗讀重點</summary><div class="row">'+p.sentences.map(function(s,i){return'<button class="mini-play" data-key="S2-s'+(i+1)+'" data-say="'+esc(s)+'">▶ 句 '+(i+1)+'</button>'}).join('')+'<button class="mini-play" data-key="S2-p" data-say="'+esc(p.passage)+'">▶ 短文</button></div><p><span class="tag zh">短文中譯</span>'+esc(p.passageZh)+'</p><ul>'+p.tips.map(function(t){return'<li>'+esc(t)+'</li>'}).join('')+'</ul></details>'+selfRate('S2-ALL')+'</div>'}
    if(p.part===3)p.items.forEach(function(it,i){h+=sItem(it.id,i+1,'<button class="play" data-sp="'+it.id+'">▶ 播放問題（兩次）</button>',p,it)});
  });
  h+='<h3>口說評分要點（模擬，非官方）</h3><table class="mini"><tbody>'+S.rubric.map(function(r){return'<tr><td><b>'+r[0]+' 級</b></td><td>'+esc(r[1])+'</td></tr>'}).join('')+'</tbody></table><p class="muted">正式口說測驗 0–5 級分，4 級分通過。</p><div class="row"><button class="btn" id="ssave">儲存口說紀錄</button><button class="btn ghost" id="scsv">下載口說紀錄 CSV</button></div>'+mailLink('全民英檢初級模擬考 Test 1 口說','Gary 教練您好，我練習了全民英檢初級模擬考 Test 1 的口說，想請您聽我的錄音（我會另外附上檔案）。\n','✉️ 寫信請 Gary 教練聽錄音');
  $('sqs').innerHTML=h;show('speaking');
  $('ssave').onclick=function(){saveHist(sRec());toast('已儲存在這台裝置的成績紀錄')};
  $('scsv').onclick=function(){var r=sRec(),rows=[['question_id','part','prompt','recorded_seconds','self_score']];r.items.forEach(function(i){rows.push([i.question_id,i.part,i.prompt,i.recorded_seconds,i.self_score])});download('GEPT初級模擬考T1_口說_'+r.at.slice(0,10)+'.csv',csv(rows))};
}
function recUI(id,sec){return '<div class="rec" data-rec="'+id+'"><button class="btn rbtn" data-start="'+id+'" data-sec="'+sec+'">🎙️ 開始錄音（'+sec+' 秒）</button><span class="rclock" id="rc-'+id+'"></span><span id="rp-'+id+'"></span></div>'}
function selfRate(id){return '<div class="self s" data-s="'+id+'">自評：'+[5,4,3,2,1,0].map(function(v){return'<button data-ss="'+v+'">'+v+'</button>'}).join('')+'</div>'}
function sItem(id,n,btn,p,it){var model=it.model?'<p><span class="tag en">Sample answer</span>'+esc(it.model)+' <button class="mini-play" data-key="'+it.id+'m" data-say="'+esc(it.model)+'">▶</button></p><p><span class="tag zh">中譯</span>'+esc(it.modelZh)+'</p>':'';
  var body=p.part===1?'<p><span class="tag en">Sentence</span>'+esc(it.t)+'</p><p><span class="tag zh">中譯</span>'+esc(it.zh)+'</p>':'<p><span class="tag en">Question</span>'+esc(it.q)+'</p><p><span class="tag zh">中譯</span>'+esc(it.zh)+'</p>'+model;
  return '<div class="q" id="'+id+'"><div class="qn">'+n+'.</div>'+btn+recUI(id,p.part===1?15:p.answer)+'<details class="ptr"><summary>看原文、中譯和高分策略</summary>'+body+'<p class="tip"><span class="tag tp">高分策略</span>'+esc(it.tip)+'</p></details>'+selfRate(id)+'</div>'}
function findS(id){var r=null;S.parts.forEach(function(p){(p.items||[]).forEach(function(it){if(it.id===id)r={p:p,it:it}})});return r}
document.addEventListener('click',function(e){
  var sp=e.target.closest('[data-sp]');
  if(sp){var f=findS(sp.dataset.sp),t=f.p.part===1?f.it.t:f.it.q;playKey(f.it.id,[{s:'N',t:t},{s:'N',t:t}]);return}
  var pr=e.target.closest('[data-prep]');
  if(pr){clearInterval(stimer);var left=60;$('prepClock').textContent=fmt(left);stimer=setInterval(function(){left--;$('prepClock').textContent=left>0?fmt(left):'準備時間到，開始錄音朗讀！';if(left<=0){clearInterval(stimer);toast('準備時間到，請按「開始錄音」朗讀')}},1000);return}
  var st=e.target.closest('[data-start]');
  if(st){if(mediaRec&&mediaRec.state==='recording'){mediaRec.stop();return}recordFor(st.dataset.start,+st.dataset.sec,st);return}
  var ss=e.target.closest('[data-ss]');
  if(ss){var box=ss.parentNode;sr.self[box.dataset.s]=+ss.dataset.ss;box.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===ss)});return}
});
function recordFor(id,sec,btn){
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('這個瀏覽器不支援錄音，請改用最新版 Chrome 或 Safari；也可以直接開口練習。');return}
  stopSpeak();
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){stream=s;var chunks=[],t0=Date.now();
    mediaRec=new MediaRecorder(s);mediaRec.ondataavailable=function(ev){if(ev.data.size)chunks.push(ev.data)};
    mediaRec.onstop=function(){clearInterval(stimer);stream.getTracks().forEach(function(t){t.stop()});var blob=new Blob(chunks,{type:mediaRec.mimeType||'audio/webm'}),url=URL.createObjectURL(blob);
      srec[id]={url:url,sec:Math.round((Date.now()-t0)/1000)};btn.textContent='🎙️ 重新錄音（'+sec+' 秒）';$('rc-'+id).textContent='';
      $('rp-'+id).innerHTML='<audio controls src="'+url+'"></audio>';};
    mediaRec.start();btn.textContent='⏹ 停止錄音';var left=sec;$('rc-'+id).textContent=' '+left+' 秒';
    clearInterval(stimer);stimer=setInterval(function(){left--;$('rc-'+id).textContent=' '+left+' 秒';if(left<=0&&mediaRec.state==='recording')mediaRec.stop()},1000);
  }).catch(function(){toast('沒有取得麥克風權限。請在瀏覽器設定允許麥克風，或直接開口練習。')});
}
function sRec(){var items=[];S.parts.forEach(function(p){if(p.items)p.items.forEach(function(it){items.push({question_id:it.id,part:p.name,prompt:it.t||it.q,recorded_seconds:srec[it.id]?srec[it.id].sec:0,self_score:sr.self[it.id]==null?'':sr.self[it.id]})});else items.push({question_id:'S2-ALL',part:p.name,prompt:'5 個句子＋1 篇短文',recorded_seconds:srec['S2-ALL']?srec['S2-ALL'].sec:0,self_score:sr.self['S2-ALL']==null?'':sr.self['S2-ALL']})});
  var sc=items.filter(function(i){return i.self_score!==''}),avg=sc.length?(sc.reduce(function(a,i){return a+i.self_score},0)/sc.length).toFixed(1):'';
  return{type:'speaking',label:'口說',mode:'practice',name:nameVal(),at:new Date().toISOString(),raw:avg,total:5,items:items}}

/* ---------- 紀錄 ---------- */
function renderHistory(){var h=hist();
  $('histBody').innerHTML=h.length?'<table class="mini"><thead><tr><th>時間</th><th>項目</th><th>成績</th><th></th></tr></thead><tbody>'+h.map(function(r,i){var d=new Date(r.at);
    var sc=r.type==='writing'?('單句 '+r.raw+'/30・段落 '+(r.para||'–')+'/5'):r.type==='speaking'?('自評平均 '+(r.raw||'–')+'/5'):(r.raw+'/'+r.total+'（估 '+r.scaled+'/120）'+(r.mode==='exam'?'・模考':'・練習'));
    return'<tr><td>'+(d.getMonth()+1)+'/'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+'</td><td>'+esc(r.label)+(r.name?'<br><small>'+esc(r.name)+'</small>':'')+'</td><td>'+esc(sc)+'</td><td><button class="linkbtn" data-hcsv="'+i+'">CSV</button></td></tr>'}).join('')+'</tbody></table><p class="muted">紀錄只存在這台裝置的瀏覽器裡，最多保留 20 筆。</p><button class="btn ghost" id="clearHist">清除全部紀錄</button>':'<p>還沒有紀錄，先做一份測驗吧！</p>';
  document.querySelectorAll('[data-hcsv]').forEach(function(b){b.onclick=function(){var r=hist()[+b.dataset.hcsv],keys=Object.keys(r.items[0]||{});download('GEPT初級模擬考T1_'+r.label+'_'+r.at.slice(0,10)+'.csv',csv([keys].concat(r.items.map(function(i){return keys.map(function(k){return i[k]})}))))}});
  if($('clearHist'))$('clearHist').onclick=function(){ask('確定清除這台裝置上的所有紀錄？',function(){try{localStorage.removeItem(KEY)}catch(e){}renderHistory()})};
  show('history')}

/* ---------- 綁定 ---------- */
document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){var g=b.dataset.go,m=(document.querySelector('input[name=mode]:checked')||{}).value||'practice';
  if(g==='L'||g==='R')startLR(g,m);else if(g==='W')startWriting();else if(g==='S')startSpeaking();else if(g==='H')renderHistory()}});
$('submit').onclick=function(){finishLR(false)};
$('backRes').onclick=function(){show('result')};
$('wsubmit').onclick=function(){finishWriting(false)};
$('wback').onclick=function(){show('home')};
function goHome(){stopSpeak();clearInterval(timer);clearInterval(wtimer);if(run&&!run.done)run=null;if(wrun&&!wrun.done)wrun=null;$('submit').hidden=false;$('backRes').hidden=true;show('home')}
document.querySelectorAll('[data-home]').forEach(function(b){b.onclick=function(){
  if(run&&!run.done&&!$('test').hidden){ask('要離開這份測驗嗎？這次的作答不會保存。',goHome);return}
  if(wrun&&!wrun.done&&!$('writing').hidden){ask('要離開寫作測驗嗎？這次的答案不會保存。',goHome);return}
  goHome()}});
window.__gept={startLR:startLR,finishLR:finishLR,startWriting:startWriting,finishWriting:finishWriting,startSpeaking:startSpeaking,run:function(){return run},wrun:function(){return wrun}};
})();
