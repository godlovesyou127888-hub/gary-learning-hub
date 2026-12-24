/* 全民英檢優級原創模擬考 Test 1｜作答程式 */
(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var nl=function(s){return esc(s).replace(/\n/g,'<br>')};
var paras=function(s){return String(s||'').split(/\n\s*\n/).map(function(p){return'<p>'+nl(p.trim())+'</p>'}).join('')};
var P=window.GS_PROGRAM,A=window.GS_ARTICLE,W=window.GS_W,S=window.GS_S,C=window.GS_CHECK;
var COACH='godlovesyou127888@gmail.com',TEST='全民英檢優級模擬考 Test 1',KEY='gept-sup-t1-history',DKEY='gept-sup-t1-draft',LET='ABCD';
var WTIME=180*60,MINW=250,GOAL=750;

/* ---------- 共用 ---------- */
var tT;function toast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(tT);tT=setTimeout(function(){t.classList.remove('show')},3200)}
function ask(msg,yes,no,yl,nl2){var m=$('modal');$('modalMsg').textContent=msg;$('modalYes').textContent=yl||'確定';$('modalNo').textContent=nl2||'取消';m.hidden=false;
  $('modalYes').onclick=function(){m.hidden=true;yes()};$('modalNo').onclick=function(){m.hidden=true;if(no)no()};$('modalYes').focus()}
function show(id){['home','writing','speaking','check','history'].forEach(function(p){$(p).hidden=(p!==id)});top0(id)}
function top0(id){window.scrollTo(0,id==='home'?0:Math.round($(id).getBoundingClientRect().top+window.scrollY))}
function fmt(s){s=Math.max(0,Math.round(s));var h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=('0'+s%60).slice(-2);return h?h+':'+('0'+m).slice(-2)+':'+x:m+':'+x}
function words(s){return(String(s||'').match(/[A-Za-z0-9][A-Za-z0-9'’-]*/g)||[]).length}
function store(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function hist(){return load(KEY,[])}
function saveHist(r){var h=hist().filter(function(x){return x.id!==r.id});h.unshift(r);return store(KEY,h.slice(0,20))}
function nameVal(){return($('who').value||'').trim()}
function mode(){return(document.querySelector('input[name=mode]:checked')||{}).value||'practice'}
function mail(sub,body,text){return'<a class="mail" href="mailto:'+COACH+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body)+'">'+text+'</a>'}
function csv(rows){return rows.map(function(r){return r.map(function(c){c=String(c==null?'':c);return/[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c}).join(',')}).join('\n')}
function dl(name,blob){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500)}
function dlCsv(r){var keys=Object.keys(r.items[0]||{});dl('GEPT優級模擬考T1_'+r.label+'_'+r.at.slice(0,10)+'.csv',new Blob(['\ufeff'+csv([keys].concat(r.items.map(function(i){return keys.map(function(k){return i[k]})})))],{type:'text/csv;charset=utf-8'}))}
function copyText(t){var ok=function(){toast('已複製，可以貼到信裡')},bad=function(){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();var r=false;try{r=document.execCommand('copy')}catch(e){}x.remove();toast(r?'已複製，可以貼到信裡':'複製失敗，請手動選取文字複製')};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,bad);else bad()}

/* ---------- 音檔 ---------- */
var cur=null;
function stopAudio(){if(cur){cur.pause();cur=null}document.querySelectorAll('audio').forEach(function(a){a.pause()})}
function playOne(src,done,tick){stopAudio();var a=new Audio(src);cur=a;if(tick)a.ontimeupdate=function(){tick(a.currentTime,a.duration)};
  a.onended=function(){if(cur===a)cur=null;if(done)done(true)};a.onerror=function(){if(cur===a)cur=null;toast('音檔載入失敗，請檢查網路後再試一次');if(done)done(false)};
  var p=a.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;if(cur===a){cur=null;toast('無法播放聲音，請再按一次；若在 LINE 裡，請改用 Safari 或 Chrome');if(done)done(false)}});return a}
document.addEventListener('play',function(e){if(e.target.tagName==='AUDIO')document.querySelectorAll('audio').forEach(function(a){if(a!==e.target)a.pause()})},true);

function transcript(seekId){return P.lines.map(function(l,i){var t=P.marks?P.marks[i]:null;
  return'<div class="ln"><b>'+esc(l[0])+(seekId&&t!=null?'<br><button class="seek" data-seek="'+t+'" data-aid="'+seekId+'">▶ '+fmt(t)+'</button>':'')+'</b><span>'+esc(l[1])+'</span><span class="muted">'+esc(l[2])+'</span></div>'}).join('')}
function articleHtml(zh){return'<div class="reading"><h2>'+esc(A.title)+'</h2><p class="muted">'+esc(A.sub)+(zh?'<br>'+esc(A.titleZh)+'：'+esc(A.subZh):'')+'</p>'+A.sections.map(function(s){return'<h3>'+esc(s.h)+(zh?' <small class="muted">'+esc(s.zh)+'</small>':'')+'</h3>'+s.p.map(function(p){return'<p>'+esc(p[0])+'</p>'+(zh?'<p class="zhp">'+esc(p[1])+'</p>':'')}).join('')}).join('')+'</div>'}
function vocabHtml(){return'<div class="tscroll"><table class="mini"><tbody>'+A.vocab.map(function(v){return'<tr><td><b>'+esc(v[0])+'</b></td><td>'+esc(v[1])+'</td><td>'+esc(v[2])+'</td></tr>'}).join('')+'</tbody></table></div>'}
function castHtml(){return P.cast.map(function(c){return'<span class="chip"><b>'+esc(c[1])+'</b>　'+esc(c[2])+'</span>'}).join(' ')}
document.addEventListener('click',function(e){var b=e.target.closest('[data-seek]');if(b){var a=$(b.dataset.aid);if(a){a.currentTime=+b.dataset.seek;a.play()}}
  var c=e.target.closest('[data-copy]');if(c)copyText(c.dataset.copy==='essay'?w.text:'')});

/* ---------- 寫作 ---------- */
var w=null,wT=null,stopT=0;
function newW(m){return{id:'w'+Date.now(),mode:m,t0:Date.now(),text:'',notes:'',played:0,done:false,tab:1,self:{}}}
function saveW(){if(w&&!w.done)store(DKEY,w)}
function startWriting(){
  var d=load(DKEY,null);
  if(d&&!d.done&&(d.text||d.notes||d.played)){
    ask('你有一份還沒交卷的寫作（'+words(d.text)+' 字，'+(d.mode==='exam'?'模考模式，時間會繼續計算':'練習模式')+'）。要接著寫嗎？',function(){w=d;openW()},function(){ask('重新開始會清掉那份草稿，確定嗎？',function(){w=newW(mode());openW()},null,'清掉重來','取消')},'接著寫','重新開始');return}
  w=newW(mode());openW()}
function openW(){
  clearInterval(wT);stopAudio();var ex=w.mode==='exam';document.querySelector('input[name=mode][value='+w.mode+']').checked=true;
  $('wnote').textContent=ex?'模考模式：3 小時從現在開始計時，三個分頁可以隨時切換，節目只能播放一次。中途可以休息，但時間不會補。草稿會自動存在這台裝置。':'練習模式：不限時間，節目可以重播，也可以打開逐字稿和中譯。草稿會自動存在這台裝置。';
  var h='<div class="phead"><h2>'+esc(P.titleZh)+' <small>'+esc(P.title)+'</small></h2><p>按下播放前，先準備好筆記欄。四位講者：</p><p>'+castHtml()+'</p><p class="strat"><b>高分策略：</b>筆記分三欄：誰說的、理由、限制條件。只記關鍵字，寫作時才不會照抄。</p></div>';
  h+='<div class="aud">'+(ex?'<button class="btn" id="once">▶ 播放節目（只播一次）</button> <span class="muted" id="onceT"></span>':'<audio id="paud" controls preload="none" src="'+P.file+'"></audio><details class="ptr"><summary>打開逐字稿與中譯（建議先聽完一次再看）</summary>'+transcript('paud')+'</details>')+'</div>';
  h+='<label class="lab" for="notes1">我的筆記</label><textarea class="notes" id="notes1" placeholder="在這裡做筆記，到寫作分頁也看得到"></textarea><div class="row"><button class="btn" data-wt="2">下一步：讀文章</button></div>';
  $('wp1').innerHTML=h;
  $('wp2').innerHTML='<div class="phead"><h2>閱讀文章 <small>約 3,000 字</small></h2><p class="strat"><b>高分策略：</b>每讀完一節，用一句話寫下作者在做什麼：提出論點、舉例、讓步或反駁。這九句話就是你的摘要骨架。</p></div>'+(ex?'':'<div class="row"><button class="btn ghost" id="zhT">顯示中譯</button></div>')+'<div id="artBox">'+articleHtml(false)+'</div>'+(ex?'':'<details class="ptr"><summary>重點字彙</summary>'+vocabHtml()+'</details>')+'<div class="row"><button class="btn" data-wt="3">下一步：看題目並寫作</button></div>';
  $('wp3').innerHTML='<div class="tcard"><b>Writing task</b>\n'+esc(W.prompt)+'</div><details class="ptr"><summary>看題目中譯</summary><p>'+nl(W.promptZh)+'</p></details><details class="ptr"><summary>需要提示？看三小時的時間分配</summary><ul>'+W.plan.map(function(p){return'<li><b>'+p[0]+'</b>　'+esc(p[1])+'</li>'}).join('')+'</ul></details>'+
    '<label class="lab" for="notes2">我的筆記</label><textarea class="notes" id="notes2"></textarea><label class="lab" for="essay">我的報告（目標約 750 字）</label><textarea class="essay" id="essay" spellcheck="false" placeholder="Write your paper here."></textarea><p class="muted" id="ewc"></p><div class="row"><button class="btn" id="wsubmit">交卷看範文與詳解</button></div>';
  $('wp4').innerHTML='';document.querySelector('#wtabs [data-wt="4"]').hidden=true;
  ['notes1','notes2'].forEach(function(id){$(id).value=w.notes;$(id).oninput=function(){w.notes=this.value;$(id==='notes1'?'notes2':'notes1').value=this.value;saveW()}});
  $('essay').value=w.text;$('essay').oninput=function(){w.text=this.value;wc();saveW()};
  $('wsubmit').onclick=function(){finishW(false)};
  if($('zhT'))$('zhT').onclick=function(){var on=this.textContent==='顯示中譯';$('artBox').innerHTML=articleHtml(on);this.textContent=on?'隱藏中譯':'顯示中譯'};
  if($('once')){var lock=function(t){$('once').disabled=true;$('once').textContent=t};
    if(w.played>=2)lock('✓ 已播放');
    else if(w.played===1){$('onceT').textContent='上次播到一半就中斷了，可以從中斷處繼續。'}
    $('once').onclick=function(){lock('播放中…');w.played=1;saveW();var at=w.pos||0,last=0;var a=playOne(P.file,function(ok){if(!w)return;if(ok){w.played=2;saveW();lock('✓ 已播放');$('onceT').textContent='節目結束，繼續讀文章吧。'}else{$('once').disabled=false;$('once').textContent='▶ 繼續播放'}},function(t,d){if(!$('onceT'))return;$('onceT').textContent=fmt(t)+(d?' / '+fmt(d):'');if(t-last>4){last=t;w.pos=t;saveW()}});if(at>1)a.addEventListener('loadedmetadata',function(){a.currentTime=at},{once:true})}}
  wc();show('writing');wtab(w.tab||1);wT=setInterval(wtick,1000);wtick();saveW()}
function wtab(n){n=+n;w.tab=n;[1,2,3,4].forEach(function(i){$('wp'+i).hidden=i!==n;document.querySelector('#wtabs [data-wt="'+i+'"]').classList.toggle('on',i===n)});top0('writing');saveW()}
$('writing').addEventListener('click',function(e){var b=e.target.closest('[data-wt]');if(b)wtab(b.dataset.wt)});
function wc(){var c=words(w.text);$('ewc').textContent=c+' 字'+(c<MINW?'（少於 250 字不予評分）':c<650?'（目標約 750 字）':c<=900?' ✓ 篇幅適當':'（超過不少，考慮精簡）');$('wcount').textContent='已寫 '+c+' 字'}
function wtick(){if(!w||w.done)return;var used=(Date.now()-w.t0)/1000;
  if(w.mode==='exam'){var left=WTIME-used;$('wclock').textContent='剩餘 '+fmt(left);$('wclock').classList.toggle('warn',left<600);if(left<=0){toast('3 小時到了，系統自動交卷');finishW(true)}}
  else $('wclock').textContent='已用 '+fmt(used)}

var SRC=null,STOP=/^(a|an|the|of|to|in|on|at|is|was|were|are|be|been|it|its|that|this|and|or|but|as|for|by|with|from|not|no|has|have|had|they|them|their|there|which|who|what|when|we|i|he|she|his|her|you|if|so|than|then|one|would|could|should|may|might|will|can|do|does|did|own|same|more|most|all|any|some|out|up|into)$/;
function tok(s){return String(s).toLowerCase().replace(/’/g,"'").match(/[a-z0-9']+/g)||[]}
function copied(text){ /* 連續超過 3 個字與來源相同，且不在引號裡 */
  if(!SRC){SRC={};A.sections.forEach(function(s){s.p.forEach(function(p){add(p[0])})});P.lines.forEach(function(l){add(l[1])})}
  function add(t){var a=tok(t);for(var i=0;i+4<=a.length;i++)SRC[a.slice(i,i+4).join(' ')]=1}
  var a=tok(String(text).replace(/["“][^"“”]{1,300}["”]/g,' ¶qq¶ ')),out=[],i=0;
  while(i+4<=a.length){if(SRC[a.slice(i,i+4).join(' ')]){var j=i+4;while(j<a.length&&SRC[a.slice(j-3,j+1).join(' ')])j++;var run=a.slice(i,j);if(run.filter(function(x){return!STOP.test(x)}).length>=2&&out.indexOf(run.join(' '))<0)out.push(run.join(' '));i=j-2}else i++}
  return out}
function rubricHtml(R,k){return R.map(function(r,i){return'<div class="crit"><p><b>'+esc(r[0])+'</b> <span class="muted">'+esc(r[1])+'</span></p><p>通過標準：'+esc(r[2])+'</p><p class="tip">自我檢查：'+esc(r[3])+'</p><div class="self" data-rk="'+k+'" data-ri="'+i+'"><button data-rv="1">通過</button><button data-rv="0">還沒</button></div></div>'}).join('')}
function verdict(self,R){var n=R.length,p=0,a=0;for(var i=0;i<n;i++){if(self[i]!=null)a++;if(self[i]===1)p++}
  return{n:n,p:p,a:a,txt:a<n?'已評 '+a+'／'+n+' 項，評完會看到結果。':p===n?'✓ 六項都通過，照優級的標準就是通過。':'△ 通過 '+p+'／'+n+' 項。優級要六項全過，先加強：'+R.filter(function(r,i){return self[i]!==1}).map(function(r){return r[0]}).join('、')+'。'}}
function finishW(force){
  if(!w||w.done)return;var c=words(w.text);
  if(!force&&c<650){ask(c?'目前只有 '+c+' 字，目標約 750 字。確定要交卷嗎？':'你還沒開始寫。確定要直接看範文嗎？',function(){finishW(true)});return}
  w.done=true;clearInterval(wT);stopAudio();w.secs=Math.min(Math.round((Date.now()-w.t0)/1000),w.mode==='exam'?WTIME:1e9);w.copies=copied(w.text);
  $('essay').readOnly=true;$('wsubmit').hidden=true;$('wclock').textContent='用時 '+fmt(w.secs);$('wclock').classList.remove('warn');
  if($('once')){$('once').disabled=true;$('once').textContent='已交卷'}
  var h='<h2>交卷結果</h2><p class="verdict '+(c>=650?'ok':c>=MINW?'mid':'bad')+'">你寫了 '+c+' 字'+(c<MINW?'。少於 250 字，正式考試不予評分。':c<650?'，比目標約 750 字少，論述可能不夠完整。':'，篇幅足夠。')+'</p>';
  if(c)h+=w.copies.length?'<p class="copywarn">⚠️ 有 '+w.copies.length+' 處連續超過三個字和來源一樣，又沒有加引號：</p><ul>'+w.copies.slice(0,8).map(function(x){return'<li>'+esc(x)+'</li>'}).join('')+'</ul><p class="muted">正式考試會視為抄襲。專有名詞可以不理會，其他請改寫或加引號。</p>':'<p class="okc">✓ 沒有發現未加引號的照抄字串。</p>';
  if(c)h+='<div class="row"><button class="btn ghost" data-copy="essay">複製我的作文</button>'+mail(TEST+' 整合式寫作','Gary 教練您好，這是我的優級整合式寫作（'+c+' 字，用時 '+fmt(w.secs)+'），請幫我批改：\n\n（請在這裡貼上作文）\n','✉️ 寄給 Gary 教練批改（先按左邊複製，再貼進信裡）')+'</div>';
  h+='<h2>中英對照範文</h2><p class="muted">約 '+words(W.model.paras.map(function(p){return p[0]}).join(' '))+' 字。每段下面有中譯和詳解。</p><div class="reading"><h3>'+esc(W.model.title)+' <small class="muted">'+esc(W.model.titleZh)+'</small></h3>'+W.model.paras.map(function(p){return'<p>'+esc(p[0])+'</p><p class="zhp">'+esc(p[1])+'</p><p class="note"><b>詳解：</b>'+esc(p[2])+'</p>'}).join('')+'</div>';
  h+='<h2>高分策略</h2><ul class="tip">'+W.tips.map(function(t){return'<li>'+esc(t)+'</li>'}).join('')+'</ul><h2>實用句型</h2><ul>'+W.phrases.map(function(p){return'<li><b>'+esc(p[0])+'</b><br>'+esc(p[1])+'</li>'}).join('')+'</ul>';
  h+='<h2>六項自評</h2><p class="muted">每一項都要通過才算過。評分項目依 LTTC 公布的優級研究報告整理，說明文字是本站的摘要。</p>'+rubricHtml(W.rubric,'w')+'<p class="verdict" id="vw"></p><div class="row"><button class="btn" id="wsave">儲存紀錄</button><button class="btn ghost" id="wcsv">下載 CSV</button><button class="btn ghost" id="wtoS">接著做口說</button><button class="btn ghost" id="wagain">重新作答</button></div>';
  h+='<details class="ptr"><summary>節目逐字稿與中譯</summary><div class="aud"><audio id="paud2" controls preload="none" src="'+P.file+'"></audio></div>'+transcript('paud2')+'</details><details class="ptr"><summary>文章中英對照</summary>'+articleHtml(true)+'</details><details class="ptr"><summary>重點字彙</summary>'+vocabHtml()+'</details>';
  $('wp4').innerHTML=h;document.querySelector('#wtabs [data-wt="4"]').hidden=false;$('vw').textContent=verdict(w.self,W.rubric).txt;
  saveHist(wRec());try{localStorage.removeItem(DKEY)}catch(e){}
  $('wsave').onclick=function(){toast(saveHist(wRec())?'已儲存在這台裝置':'儲存失敗，請改用下載 CSV')};$('wcsv').onclick=function(){dlCsv(wRec())};$('wtoS').onclick=startSpeaking;$('wagain').onclick=function(){ask('重新作答會從空白開始，確定嗎？',function(){w=newW(mode());openW()})};
  wtab(4);toast('已交卷，作文已存進成績紀錄')}
function wRec(){var v=verdict(w.self,W.rubric);var items=[{question_id:'W1',item:'整合式寫作',prompt:W.prompt,student_answer:w.text,word_count:words(w.text),copied_runs:w.copies.length,self_result:'',standard:'（範文）'}].concat(W.rubric.map(function(r,i){return{question_id:'W1-'+(i+1),item:r[0],prompt:r[1],student_answer:'',word_count:'',copied_runs:'',self_result:w.self[i]==null?'':w.self[i]?'通過':'未通過',standard:r[2]}}));
  return{id:w.id,type:'writing',label:'整合式寫作',mode:w.mode,name:nameVal(),at:new Date(w.t0).toISOString(),score:words(w.text)+' 字・自評 '+v.p+'/'+v.n+' 項通過'+(v.a<v.n?'（未評完）':''),seconds:w.secs,items:items}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-rv]');if(!b)return;var x=b.parentNode,k=x.dataset.rk,o=k==='w'?w:s;o.self[+x.dataset.ri]=+b.dataset.rv;x.querySelectorAll('button').forEach(function(y){y.classList.toggle('on',y===b)});$(k==='w'?'vw':'vs').textContent=verdict(o.self,(k==='w'?W:S).rubric).txt});

/* ---------- 口說 ---------- */
var s=null,sT=null,rec=null,stream=null;
function startSpeaking(){stopAudio();clearInterval(sT);var ex=mode()==='exam';s={id:'s'+Date.now(),mode:mode(),t0:Date.now(),self:{},rec:{},notes:''};
  var last=(w&&w.text)||((hist().find(function(r){return r.type==='writing'})||{items:[{}]}).items[0].student_answer)||'';
  var h='<div class="card warnbox">這一節需要麥克風。第一次錄音時，瀏覽器會問你是否允許；錄音只留在這個網頁裡，不會上傳，離開前請先下載。正式考試的問答是和考官面對面進行。</div>';
  h+='<div class="tcard"><b>Speaking task</b>\n'+esc(S.prompt)+'</div><details class="ptr"><summary>看題目中譯</summary><p>'+nl(S.promptZh)+'</p></details>';
  h+='<div class="phead"><h2>① 準備 <small>30 分鐘</small></h2><p>可以看文章、節目重點和你自己的作文。</p></div><div class="row"><button class="btn" id="prep">⏱ 開始準備 30 分鐘</button><button class="btn ghost" id="prepStop" hidden>提早結束準備</button></div>'+
    '<label class="lab" for="snotes">報告大綱（只寫關鍵字）</label><textarea class="notes" id="snotes"></textarea>'+
    '<details class="ptr"><summary>打開文章</summary>'+articleHtml(false)+'</details>'+(last?'<details class="ptr"><summary>打開我寫的報告</summary>'+paras(last)+'</details>':'')+(ex?'':'<details class="ptr"><summary>打開節目音檔與逐字稿</summary><div class="aud"><audio id="paud3" controls preload="none" src="'+P.file+'"></audio></div>'+transcript('paud3')+'</details>')+
    '<details class="ptr"><summary>需要提示？看準備時間怎麼用</summary><ul>'+S.plan.map(function(p){return'<li><b>'+p[0]+'</b>　'+esc(p[1])+'</li>'}).join('')+'</ul></details>';
  h+='<div class="phead"><h2>② 口頭報告 <small>10 分鐘</small></h2><p>正式考試開始報告前，要先繳回所有試卷資料。請只看你的大綱說話。</p></div>'+recUI('talk',S.talkSec,'開始報告')+
    '<details class="ptr"><summary>講完再打開：中英對照示範報告</summary><div class="aud"><p class="muted" style="margin-top:0">示範音檔（合成語音）</p><audio controls preload="none" src="audio/talk.mp3"></audio></div>'+S.model.map(function(m){return'<h3>'+esc(m[0])+'</h3><div class="reading">'+paras(m[1])+'<div class="zhp">'+paras(m[2])+'</div></div>'}).join('')+'<h3>高分策略</h3><ul class="tip">'+S.tips.map(function(t){return'<li>'+esc(t)+'</li>'}).join('')+'</ul><h3>實用句型</h3><ul>'+S.phrases.map(function(p){return'<li><b>'+esc(p[0])+'</b><br>'+esc(p[1])+'</li>'}).join('')+'</ul></details>';
  h+='<div class="phead"><h2>③ 即席問答 <small>約 10 分鐘，4 題</small></h2><p>聽完問題就回答，每題最多 2 分 30 秒，沒有準備時間。</p><p class="strat"><b>高分策略：</b>第一句先正面回答，再給一個理由和一個例子，最後收一句。</p></div>'+S.qa.map(function(q,i){return'<div class="q" id="'+q.id+'"><div class="qn">Question '+(i+1)+'</div><div class="row"><button class="play" data-qa="'+i+'">▶ 聽考官提問</button></div><details class="ptr"'+(ex?'':' open')+'><summary>'+(ex?'聽不清楚？看問題文字':'問題文字')+'</summary><div class="stem">'+esc(q.q)+'</div><p class="muted">'+esc(q.zh)+'</p></details>'+recUI(q.id,S.qaSec,'開始回答')+'<details class="ptr"><summary>答完再打開：示範回答、中譯與高分策略</summary><div class="exp"><p><span class="tag en">Model answer</span>'+esc(q.model)+'</p><p><span class="tag zh">中譯</span>'+esc(q.modelZh)+'</p><p class="tip"><span class="tag tp">高分策略</span>'+esc(q.tip)+'</p></div></details></div>'}).join('');
  h+='<h2>六項自評</h2><p class="muted">先聽一遍自己的錄音再評。每一項都要通過才算過。</p>'+rubricHtml(S.rubric,'s')+'<p class="verdict" id="vs">'+verdict({},S.rubric).txt+'</p><div class="row"><button class="btn" id="ssave">儲存紀錄</button><button class="btn ghost" id="scsv">下載 CSV</button></div>'+mail(TEST+' 整合式口說','Gary 教練您好，我練習了優級整合式口說，錄音檔附在這封信裡，請您幫我聽聽看。\n\n（請把下載的錄音檔加為附件）\n','✉️ 寫信請 Gary 教練聽錄音（錄音檔要自己附上）');
  $('sbody').innerHTML=h;$('sclock').textContent='';$('sphase').textContent='準備 → 報告 → 問答';show('speaking');
  $('snotes').oninput=function(){s.notes=this.value};
  $('prep').onclick=function(){this.hidden=true;$('prepStop').hidden=false;runClock(S.prepSec,'準備中',function(){endPrep();toast('30 分鐘到，請開始報告')})};
  $('prepStop').onclick=endPrep;
  $('ssave').onclick=function(){toast(saveHist(sRec())?'已儲存在這台裝置（不含錄音檔）':'儲存失敗，請改用下載 CSV')};$('scsv').onclick=function(){dlCsv(sRec())}}
function endPrep(){clearInterval(sT);$('sclock').textContent='';$('sphase').textContent='準備結束';$('prepStop').hidden=true;$('prep').hidden=false;$('prep').textContent='⏱ 重新準備 30 分鐘';var r=$('rb-talk');if(r)r.scrollIntoView({block:'center'})}
function runClock(sec,label,end){clearInterval(sT);var e=Date.now()+sec*1000;$('sphase').textContent=label;var f=function(){var l=(e-Date.now())/1000;$('sclock').textContent='剩餘 '+fmt(l);$('sclock').classList.toggle('warn',l<30);if(l<=0){clearInterval(sT);end()}};sT=setInterval(f,500);f()}
function recUI(id,sec,label){return'<div class="rec"><button class="btn rbtn" id="rb-'+id+'" data-rec="'+id+'" data-sec="'+sec+'" data-lab="'+label+'">🎙️ '+label+'（最多 '+fmt(sec)+'）</button><span id="rp-'+id+'"></span></div>'}
$('speaking').addEventListener('click',function(e){
  var q=e.target.closest('[data-qa]');if(q){if(rec){toast('錄音中，請先停止錄音');return}q.disabled=true;playOne(S.qa[+q.dataset.qa].file,function(){q.disabled=false});return}
  var r=e.target.closest('[data-rec]');if(r){if(rec){if(rec.id===r.dataset.rec)rec.stop();else toast('另一題還在錄音，請先停止');return}record(r)}});
function record(b){var id=b.dataset.rec,sec=+b.dataset.sec,me=s;stopAudio();
  var noMic=function(m){toast(m);runClock(sec,'計時中（未錄音）',function(){$('sphase').textContent='時間到';toast('時間到')});me.rec[id]=me.rec[id]||{sec:0}};
  if(!navigator.mediaDevices||!window.MediaRecorder){noMic('這個瀏覽器不能錄音，先幫你計時，請直接開口練習');return}
  b.disabled=true;
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(st){b.disabled=false;if(s!==me||$('speaking').hidden){st.getTracks().forEach(function(t){t.stop()});return}
    stream=st;var ch=[],t0=Date.now(),m=new MediaRecorder(st);rec={id:id,stop:function(){if(m.state!=='inactive')m.stop()}};
    m.ondataavailable=function(x){if(x.data.size)ch.push(x.data)};
    m.onstop=function(){clearInterval(sT);st.getTracks().forEach(function(t){t.stop()});rec=null;if(s!==me)return;var blob=new Blob(ch,{type:m.mimeType||'audio/webm'}),u=URL.createObjectURL(blob),ext=/mp4/.test(blob.type)?'m4a':/ogg/.test(blob.type)?'ogg':'webm';me.rec[id]={sec:Math.round((Date.now()-t0)/1000)};
      b.textContent='🎙️ 重新錄音（最多 '+fmt(sec)+'）';$('sclock').textContent='';$('sphase').textContent='錄了 '+fmt(me.rec[id].sec);
      $('rp-'+id).innerHTML='<audio controls src="'+u+'"></audio> <a class="btn ghost" download="GEPT優級口說_'+id+'.'+ext+'" href="'+u+'">下載錄音</a>'};
    m.start(1000);b.textContent='⏹ 停止';runClock(sec,id==='talk'?'報告中':'回答中',function(){if(rec)rec.stop();toast('時間到，已停止錄音')})
  }).catch(function(){b.disabled=false;noMic('沒有取得麥克風權限，先幫你計時，請直接開口練習')})}
function sRec(){var v=verdict(s.self,S.rubric);var items=[{question_id:'S1',item:'口頭報告',prompt:S.prompt,recorded_seconds:(s.rec.talk||{}).sec||0,notes:s.notes,self_result:''}].concat(S.qa.map(function(q){return{question_id:q.id,item:'即席問答',prompt:q.q,recorded_seconds:(s.rec[q.id]||{}).sec||0,notes:'',self_result:''}}),S.rubric.map(function(r,i){return{question_id:'S-'+(i+1),item:r[0],prompt:r[1],recorded_seconds:'',notes:'',self_result:s.self[i]==null?'':s.self[i]?'通過':'未通過'}}));
  return{id:s.id,type:'speaking',label:'整合式口說',mode:s.mode,name:nameVal(),at:new Date(s.t0).toISOString(),score:'自評 '+v.p+'/'+v.n+' 項通過'+(v.a<v.n?'（未評完）':''),seconds:Math.round((Date.now()-s.t0)/1000),items:items}}

/* ---------- 理解檢核 ---------- */
var c=null;
function startCheck(){stopAudio();var m=mode();c={id:'c'+Date.now(),mode:m,ans:{},done:false,t0:Date.now(),only:false};
  $('cnote').textContent='節目 10 題、文章 15 題，優級正式考試沒有選擇題，這是幫你確認理解的加值練習。'+(m==='exam'?'模考模式：全部做完交卷後才看詳解。':'練習模式：選完立刻看詳解。');
  var h='<div class="phead"><h2>節目理解 <small>10 題</small></h2></div><div class="aud"><audio id="caud" controls preload="none" src="'+P.file+'"></audio><details class="ptr" id="ctr"'+(m==='exam'?' hidden':'')+'><summary>逐字稿與中譯</summary>'+transcript('caud')+'</details></div>'+C.L.map(function(q){return'<div class="q" id="c-'+q.id+'"></div>'}).join('');
  h+='<div class="phead"><h2>文章理解 <small>15 題</small></h2></div><details class="ptr"><summary>打開文章（英文）</summary>'+articleHtml(false)+'</details>'+C.R.map(function(q){return'<div class="q" id="c-'+q.id+'"></div>'}).join('');
  $('cqs').innerHTML=h;$('cres').innerHTML='';$('csubmit').hidden=false;all().forEach(cQ);cProg();show('check')}
function all(){return C.L.concat(C.R)}
function cQ(q){var el=$('c-'+q.id),v=c.ans[q.id],open=c.done||(c.mode==='practice'&&v!=null),ok=v===q.a;
  el.className='q'+(open?(ok?' good':' wrong'):'');el.hidden=c.done&&c.only&&ok;
  var h='<div class="qn">'+q.id+'<span class="sk">'+esc(q.skill)+'</span></div><div class="stem">'+esc(q.q)+'</div><div class="opts">'+q.opts.map(function(o,i){return'<button class="opt'+(open?(i===q.a?' ok':i===v?' bad':''):(i===v?' sel':''))+'" data-c="'+q.id+'" data-i="'+i+'"'+(open?' disabled':'')+'><b>'+LET[i]+'</b><span>'+esc(o)+'</span></button>'}).join('')+'</div>';
  if(open)h+='<p class="verdict '+(ok?'ok':'bad')+'">'+(ok?'✓ 答對了':v==null?'未作答，答案是 '+LET[q.a]:'✗ 正確答案是 '+LET[q.a])+'</p><div class="exp"><p><span class="tag zh">題目中譯</span>'+esc(q.qZh)+'</p><p class="muted">'+q.optsZh.map(function(o,i){return LET[i]+'. '+esc(o)}).join('<br>')+'</p><p><span class="tag en">English</span>'+esc(q.en)+'</p><p><span class="tag zh">中文詳解</span>'+esc(q.zh)+'</p><p class="tip"><span class="tag tp">高分策略</span>'+esc(q.tip)+'</p></div>';
  el.innerHTML=h}
function cProg(){var n=Object.keys(c.ans).length;$('cprog').textContent='已作答 '+n+'／25';$('bar').style.width=n/25*100+'%'}
$('cqs').addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b||c.done)return;c.ans[b.dataset.c]=+b.dataset.i;cQ(all().find(function(q){return q.id===b.dataset.c}));cProg()});
$('csubmit').onclick=function(){finishC(false)};
function finishC(force){if(!c||c.done)return;var miss=25-Object.keys(c.ans).length;if(!force&&miss){ask('還有 '+miss+' 題沒作答，確定要交卷嗎？',function(){finishC(true)});return}
  c.done=true;c.secs=Math.round((Date.now()-c.t0)/1000);stopAudio();$('ctr').hidden=false;all().forEach(cQ);$('csubmit').hidden=true;var r=cRec();saveHist(r);
  var L=C.L.filter(function(q){return c.ans[q.id]===q.a}).length,R=C.R.filter(function(q){return c.ans[q.id]===q.a}).length,sk={};all().forEach(function(q){if(c.ans[q.id]!==q.a)sk[q.skill]=(sk[q.skill]||0)+1});
  $('cres').innerHTML='<div class="scorebox"><div><span class="big">'+(L+R)+'</span>／25</div><div>節目 '+L+'／10</div><div>文章 '+R+'／15</div></div><p>'+(L+R>=22?'理解很扎實，可以把力氣放在寫作和口說的表達上。':'答錯的題目先看詳解，再回頭檢查作文裡有沒有同樣的誤解。官方研究報告指出，誤讀文章是優級考生常見的失分原因。')+'</p>'+(Object.keys(sk).length?'<p>要加強：'+Object.keys(sk).map(function(k){return'<span class="chip">'+esc(k)+'</span>'}).join(' ')+'</p>':'')+'<div class="row"><button class="btn ghost" id="conly">只看錯題</button><button class="btn ghost" id="ccsv">下載作答紀錄 CSV</button><button class="btn ghost" id="cagain">重新作答</button></div>'+mail(TEST+' 理解檢核成績','Gary 教練您好，我的理解檢核答對 '+(L+R)+'／25 題。\n答錯的題號：'+(all().filter(function(q){return c.ans[q.id]!==q.a}).map(function(q){return q.id}).join('、')||'無')+'\n','✉️ 把成績寄給 Gary 教練');
  $('conly').onclick=function(){c.only=!c.only;this.textContent=c.only?'顯示全部':'只看錯題';all().forEach(cQ)};$('ccsv').onclick=function(){dlCsv(r)};$('cagain').onclick=startCheck;top0('check')}
function cRec(){var ok=0,items=all().map(function(q){var v=c.ans[q.id],y=v===q.a;if(y)ok++;return{question_id:q.id,skill:q.skill,prompt:q.q,student_answer:v==null?'':LET[v],student_answer_text:v==null?'':q.opts[v],correct_answer:LET[q.a],correct_answer_text:q.opts[q.a],is_correct:y}});
  return{id:c.id,type:'check',label:'理解檢核',mode:c.mode,name:nameVal(),at:new Date(c.t0).toISOString(),score:ok+'/25',seconds:c.secs,items:items}}

/* ---------- 紀錄與首頁 ---------- */
function renderHistory(){var h=hist();$('histBody').innerHTML=h.length?'<div class="tscroll"><table class="mini"><thead><tr><th>時間</th><th>項目</th><th>成績</th><th></th></tr></thead><tbody>'+h.map(function(r,i){var d=new Date(r.at);return'<tr><td>'+(d.getMonth()+1)+'/'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+'</td><td>'+esc(r.label)+(r.name?'<br><small>'+esc(r.name)+'</small>':'')+'</td><td>'+esc(r.score)+'<br><small class="muted">'+(r.mode==='exam'?'模考':'練習')+'・'+fmt(r.seconds)+'</small></td><td><button class="linkbtn" data-h="'+i+'">CSV</button></td></tr>'}).join('')+'</tbody></table></div><p class="muted">紀錄只存在這台裝置的瀏覽器裡，最多 20 筆，作文全文也在裡面。錄音檔不會保存。</p><button class="btn ghost" id="clearH">清除全部紀錄</button>':'<p>還沒有紀錄，先做一份測驗吧！</p>';
  document.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){dlCsv(hist()[+b.dataset.h])}});if($('clearH'))$('clearH').onclick=function(){ask('確定清除這台裝置上的所有紀錄？作文也會一起刪除。',function(){try{localStorage.removeItem(KEY)}catch(e){}renderHistory()})};show('history')}
document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){({W:startWriting,S:startSpeaking,C:startCheck,H:renderHistory})[b.dataset.go]()}});
function goHome(){stopAudio();clearInterval(wT);clearInterval(sT);if(rec)rec.stop();s=null;show('home')}
document.querySelectorAll('[data-home]').forEach(function(b){b.onclick=function(){
  if(!$('writing').hidden&&w&&!w.done){saveW();ask(w.mode==='exam'?'草稿已自動儲存，但 3 小時會繼續計算。要先離開嗎？':'草稿已自動儲存，之後可以接著寫。要先離開嗎？',goHome);return}
  if(!$('speaking').hidden&&s&&(rec||Object.keys(s.rec).length)){ask('離開後錄音就不見了。要離開嗎？',goHome);return}
  if(!$('check').hidden&&c&&!c.done&&Object.keys(c.ans).length){ask('這次的作答不會保存。要離開嗎？',goHome);return}
  goHome()}});
window.__gs={copied:copied,words:words,w:function(){return w},c:function(){return c}};
})();
