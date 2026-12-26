/* 陪跑網站共用程式（多益 500/700/900、雅思 5/6/7）。每站提供 window.COACH_SITE（site.js）與 window.COACH_DATA（data.js）。 */
(function(){
'use strict';
var S=window.COACH_SITE,D=window.COACH_DATA,app=document.getElementById('app');
if(!S||!D||!app)return;
var MAIL='godlovesyou127888@gmail.com',KEY='gary-coach:'+S.id,ABC='ABCDEFGHIJ',toeic=S.exam==='TOEIC';
var $=function(q,e){return(e||document).querySelector(q)},$$=function(q,e){return[].slice.call((e||document).querySelectorAll(q))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(s){return esc(s).replace(/\*\*([^*]+?)\*\*/g,'<b>$1</b>')}
function paras(s){return md(s).split(/\n\s*\n/).map(function(p){return'<p>'+p.replace(/\n/g,'<br>')+'</p>'}).join('')}
var tt;function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},3000)}

/* ---------- 資料索引 ---------- */
var LES={},CHK={},Q={},W={};
D.lessons.forEach(function(l,i){l.n=i+1;l.st=Math.floor(i/6);LES[l.id]=l;l.vocab.forEach(function(v,k){W[l.id+'.'+k]={v:v,l:l,k:k}});idx(l.sets,l.id)});
D.checks.forEach(function(c,i){c.st=i;CHK[c.id]=c;idx(c.sets,c.id)});idx(D.start.sets,'P');
function idx(sets,src){sets.forEach(function(s){var c={};s.qs.forEach(function(q){if(q.o&&q.o.length>=5){var k=q.o.join('|');c[k]=(c[k]||0)+1;if(c[k]===2)s.list=q.o}});if(s.list)s.qs.forEach(function(q){if(q.o&&q.o.join('|')===s.list.join('|'))q.sel=1});s.qs.forEach(function(q){Q[q.id]={q:q,s:s,src:src}})})}
function pmin(p){return p.kind==='speak'?Math.max(8,p.minutes*2+6):p.min<=100?15:p.min<200?25:45}
/* 整份計畫的項目，依序 */
var BL=[{id:'P',t:'start',min:12,name:'起點測驗',sub:'12 題，看你現在在哪裡'}],BB={};
S.stages.forEach(function(g,s){
  D.lessons.filter(function(l){return l.st===s}).forEach(function(l){
    BL.push({id:l.id+'a',t:'learn',l:l.id,min:15,name:'第 '+l.n+' 課・學：'+l.title,sub:l.part+'｜8 個單字＋重點教學'});
    BL.push({id:l.id+'b',t:'drill',l:l.id,min:l.produce?10:15,name:'第 '+l.n+' 課・練：'+l.title,sub:l.part+'｜6 題，答完看中英對照詳解'});
    if(l.produce)BL.push({id:l.id+'c',t:'produce',l:l.id,min:pmin(l.produce),name:'第 '+l.n+' 課・'+(l.produce.kind==='speak'?'說：':'寫：')+l.produce.title.replace(/^.*?｜/,''),sub:l.produce.kind==='speak'?'計時開口，對照範例':'計時寫作，對照範例'})});
  BL.push({id:'C'+(s+1),t:'check',min:15,name:'第 '+(s+1)+' 關檢核',sub:'10 題新題目，確認這一階段有沒有學起來'});
  S.mocks.filter(function(m){return m.after===s+1}).forEach(function(m){BL.push({id:m.id,t:'mock',min:m.min,name:m.name,sub:m.sub,m:m})})});
BL.forEach(function(b){BB[b.id]=b});
var CORE=BL.reduce(function(a,b){return a+b.min},0);

/* ---------- 存檔 ---------- */
var st,mem=false;
function blank(){return{v:1,plan:null,done:{},log:[],srs:{},wrong:{},mocks:[],days:{},today:null,run:null,text:{},name:'',rep:{q:'',ask:0,ai:0,sent:''},self:{}}}
function read(){try{var o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.v===1){var b=blank();for(var k in b)if(o[k]===undefined)o[k]=b[k];return o}}catch(e){}return blank()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){if(!mem){mem=true;toast('這個瀏覽器不能存進度，關掉頁面後紀錄會不見。請改用 Safari 或 Chrome。')}}}
st=read();
function iso(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function dt(s){var p=s.split('-');return new Date(+p[0],p[1]-1,+p[2])}
function add(s,n){var d=dt(s);d.setDate(d.getDate()+n);return iso(d)}
function gap(a,b){return Math.round((dt(b)-dt(a))/864e5)}
function top0(){var h=$('.hero');window.scrollTo(0,st.plan?h.offsetTop+h.offsetHeight:0)}
function md2(s){var d=dt(s);return(d.getMonth()+1)+'/'+d.getDate()}
function tick(min){var t=iso();st.days[t]=(st.days[t]||0)+min}

/* ---------- 計畫 ---------- */
function est(weeks,days){return Math.ceil(CORE/(weeks*days))+5}
function endDate(){return add(st.plan.start,st.plan.weeks*7-1)}
function left(){return BL.filter(function(b){return!st.done[b.id]})}
function studyLeft(){return Math.max(1,Math.ceil((gap(iso(),endDate())+1)/7*st.plan.days))}
function over(){return gap(iso(),endDate())<0}
function due(){var t=iso();return Object.keys(st.srs).filter(function(k){return W[k]&&st.srs[k].due<=t})}
function wrongDue(){var t=iso();return Object.keys(st.wrong).filter(function(k){return Q[k]&&st.wrong[k].due<=t})}
function learned(){return D.lessons.filter(function(l){return st.done[l.id+'b']})}
function makeToday(){
  var t=iso(),list=[],sum=0,rem=left(),R=rem.reduce(function(a,b){return a+b.min},0),tg=over()?st.plan.min:R/studyLeft();
  if(due().length){list.push('X:cards');sum+=5}
  if(wrongDue().length>=2){list.push('X:wrong');sum+=5}
  var s=0;for(var i=0;i<rem.length;i++){var b=rem[i];if(i===0?tg<b.min/2&&list.length&&rem.length<studyLeft()-1&&studyLeft()>3:s+b.min/2>tg)break;list.push(b.id);s+=b.min;if(b.t==='mock')break}
  sum+=s;var L=learned();
  if(L.length&&sum+8<=st.plan.min+2){list.push('X:mix');sum+=8}
  if(L.length&&sum+5<=st.plan.min+2){list.push('X:shadow');sum+=5}
  if(L.length&&S.extras.length&&sum+10<=st.plan.min+2){list.push('X:link:'+(gap(st.plan.start,t)%S.extras.length+S.extras.length)%S.extras.length);sum+=10}
  st.today={d:t,ids:list,ok:{}};save()}
function xinfo(id){
  if(BB[id])return BB[id];
  if(id==='X:cards')return{id:id,t:'x',min:5,name:'單字複習',sub:'今天該複習的字卡 '+due().length+' 張',to:'#/cards'};
  if(id==='X:wrong')return{id:id,t:'x',min:5,name:'錯題重練',sub:'之前答錯、今天該再試一次的題目',to:'#/wrong'};
  if(id==='X:mix')return{id:id,t:'x',min:8,name:'混合複習 6 題',sub:'從學過的課隨機出題，弱的題型多出一點',to:'#/mix'};
  if(id==='X:shadow')return{id:id,t:'x',min:5,name:'跟讀 5 分鐘',sub:'聽一句、停下來、跟著唸一句',to:'#/shadow'};
  var e=S.extras[+id.split(':')[2]]||S.extras[0];return{id:id,t:'link',min:10,name:'加練：'+e.name,sub:e.sub,url:e.url}}
function isOk(id){return BB[id]?!!st.done[id]:!!(st.today&&st.today.d===iso()&&st.today.ok[id])}
function okx(id){if(!st.plan)return;if(!st.today||st.today.d!==iso())makeToday();if(!st.today.ok[id]){st.today.ok[id]=1;tick(xinfo(id).min)}save()}
function finish(id,score){var n=!st.done[id];st.done[id]={d:iso(),s:score===undefined?(st.done[id]||{}).s:score};if(n)tick(BB[id].min);save()}
function href(b){return b.to||(b.t==='start'?'#/start':b.t==='learn'?'#/learn/'+b.l:b.t==='drill'?'#/drill/'+b.l:b.t==='produce'?'#/produce/'+b.l:b.t==='check'?'#/check/'+b.id:'#/mock')}
function total(){return Object.keys(st.days).length}
function weekDays(){var t=iso(),n=0;for(var i=0;i<7;i++)if(st.days[add(t,-i)])n++;return n}
function pace(){var tot=st.plan.weeks*7,el=Math.min(tot,Math.max(0,gap(st.plan.start,iso())));var ex=CORE*el/tot,dn=BL.reduce(function(a,b){return a+(st.done[b.id]?b.min:0)},0);return{pct:Math.round(dn/CORE*100),diff:dn-ex}}

/* ---------- 音檔：a/<key>.mp3，失敗才用裝置語音 ---------- */
var au=new Audio(),pid=0,seg=null,onEnd=null;au.preload='none';
function stop(){pid++;seg=null;var f=onEnd;onEnd=null;try{au.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}if(f)f(false)}
function play(key,o){o=o||{};stop();var me=pid;onEnd=o.end||null;
  var src='a/'+key+'.mp3'+(S.av?'?v='+S.av:''),mk=(D.marks||{})[key],done=function(){if(me!==pid)return;pid++;seg=null;try{au.pause()}catch(e){}var f=onEnd;onEnd=null;if(f)f(true)};
  var fell=false,fall=function(){if(fell||me!==pid)return;fell=true;tts(o.lines||[],o.rate||1,function(){done()},function(){if(o.fail)o.fail();done()})};
  au.onerror=fall;au.onended=done;au.ontimeupdate=function(){if(me!==pid)return;if(seg&&au.currentTime>=seg[1]){done();return}if(o.tick)o.tick(au.currentTime,au.duration||0)};
  if(au.getAttribute('src')!==src)au.src=src;
  var go=function(){if(me!==pid)return;seg=o.seg&&mk?[Math.max(0,mk[o.seg[0]][0]-.08),mk[o.seg[1]][1]+.18]:null;try{au.currentTime=seg?seg[0]:0}catch(e){}au.playbackRate=o.rate||1};
  if(o.seg&&au.readyState<1){au.addEventListener('loadedmetadata',go,{once:true})}else go();
  au.playbackRate=o.rate||1;var p=au.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='AbortError')return;fall()});
  setTimeout(function(){if(me===pid&&!fell&&au.currentTime===0&&au.readyState<2)fall()},9000)}
function tts(lines,rate,end,fail){if(!('speechSynthesis' in window)||!window.SpeechSynthesisUtterance||!lines.length){toast('音檔播不出來。請檢查網路，或改用 Safari、Chrome 開啟。');fail();return}
  var n=lines.length;lines.forEach(function(t){var u=new SpeechSynthesisUtterance(t);u.lang=toeic?'en-US':'en-GB';u.rate=.9*rate;u.onend=u.onerror=function(){if(!--n)end()};speechSynthesis.speak(u)})}
function setLines(s){var a=(s.say||[]).map(function(l){return l.t});s.qs.forEach(function(q){if(q.oa)q.o.forEach(function(o,i){a.push(ABC[i]+'. '+o)})});return a}
var slow=false;
function audBox(key){return'<div class="aud" data-k="'+key+'"><button type="button" class="btn s" data-act="play">▶ 播放錄音</button><button type="button" class="ic'+(slow?' on':'')+'" data-act="slow" aria-pressed="'+slow+'">0.8 倍速</button><div class="m"><i></i></div></div>'}
function bindAud(box,lines,exam,used){var b=$('[data-act=play]',box),sl=$('[data-act=slow]',box),m=$('.m i',box),on=false,key=box.dataset.k;
  if(exam){sl.hidden=true;if(used&&used()){b.disabled=true;b.textContent='已播放（正式考試只播一次）'}else b.textContent='▶ 播放錄音（只播一次）'}
  sl.onclick=function(){slow=!slow;$$('[data-act=slow]').forEach(function(x){x.classList.toggle('on',slow);x.setAttribute('aria-pressed',slow)});if(on)au.playbackRate=slow?.8:1};
  b.onclick=function(){if(on&&!exam){stop();return}on=true;var failed=false;if(exam){used(1);b.disabled=true;b.textContent='播放中…'}else b.textContent='■ 停止';
    play(key,{rate:slow&&!exam?.8:1,lines:lines,tick:function(c,d){if(d)m.style.width=Math.min(100,c/d*100)+'%'},fail:function(){failed=true},end:function(full){on=false;m.style.width='0';if(exam){if(failed||(!full&&document.body.contains(b))){used(0);b.disabled=false;b.textContent='▶ 播放錄音（只播一次）'}else b.textContent='已播放（正式考試只播一次）'}else b.textContent='▶ 再聽一次'}})}}

/* ---------- 題組 ---------- */
function norm(s){return String(s).toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9.£$€%]+/g,' ').replace(/\.(?!\d)/g,' ').replace(/\s+/g,' ').trim().replace(/^(a|an|the) /,'')}
function right(q,a){if(a===undefined||a===null||a==='')return false;if(q.ans){var n=norm(a),z=n.replace(/[ .]/g,'');return q.ans.some(function(x){x=norm(x);return x===n||x.replace(/[ .]/g,'')===z})}return a===q.a}
function ansText(q,a){return a===undefined||a===''||a===null?'（沒作答）':q.ans?String(a):q.o[a]}
function keyText(q){return q.ans?q.ans[0]:q.o[q.a]}
function table(t){return'<div class="ts"><table><caption>'+esc(t.title)+'</caption><tr>'+t.cols.map(function(c){return'<th scope="col">'+esc(c)+'</th>'}).join('')+'</tr>'+t.rows.map(function(r){return'<tr>'+r.map(function(c){return'<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>'}
function material(s){var h='';
  if(s.pic)h+='<div class="pic" role="img" aria-label="題目照片">'+s.pic+'</div>';
  if(s.text)[].concat(s.text).forEach(function(t){var o=typeof t==='string'?{title:s.title,text:t}:t;h+='<div class="pass" lang="en">'+(o.title?'<h4>'+esc(o.title)+'</h4>':'')+paras(o.text)+'</div>'});
  if(s.table)h+=table(s.table);
  if(s.list)h+='<div class="pass lst" lang="en"><h4>選項清單</h4>'+s.list.map(function(o,i){return'<div>'+lab(o,i)+esc(o)+'</div>'}).join('')+'</div>';
  return h}
function own(o){return/^([A-J]|[ivx]+)([.)]\s|$)/.test(o)}
function lab(o,i){return own(o)?'':'<b>'+ABC[i]+'</b> '}
function after(s){var h='';
  if(s.say&&s.say.length){var mk=(D.marks||{})[s.id];h+='<details><summary>逐字稿與中譯（點一句可以重聽）</summary>'+s.say.map(function(l,i){return'<button type="button" class="ln" data-i="'+i+'" lang="en"><b>'+({M:'男',W:'女',M2:'男 2',W2:'女 2',N:'旁白'}[l.s])+'</b>'+esc(l.t)+'</button>'}).join('')+'<div class="pass">'+paras(s.zh||'')+'</div></details>'}
  else if(s.text&&s.zh)h+='<details><summary>文章中譯</summary>'+[].concat(s.zh).map(function(z){return'<div class="pass">'+paras(z)+'</div>'}).join('')+'</details>';
  return h}
function bindAfter(el,s){$$('.ln',el).forEach(function(b){b.onclick=function(){var i=+b.dataset.i,mk=(D.marks||{})[s.id]||[],a=-1,z=-1;mk.forEach(function(m,k){if(m[2]===i){if(a<0)a=k;z=k}});$$('.ln',el).forEach(function(x){x.classList.remove('on')});b.classList.add('on');play(s.id,{seg:a<0?null:[a,z],rate:slow?.8:1,lines:[s.say[i].t],end:function(){b.classList.remove('on')}})}})}
function qHTML(q,no,a,shown,exam){var h='<div class="q" data-q="'+q.id+'">'+(q.q?'<p class="stem">'+(no?no+'. ':'')+md(q.q)+'</p>':'<p class="stem">'+(no?no+'. ':'')+(q.sk==='P1'?'看圖，選出最符合的敘述。':'聽完題目，選出最適合的回答。')+'</p>');
  if(q.ans)h+='<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="填入答案" placeholder="在這裡打字" value="'+esc(a===undefined?'':a)+'"'+(shown?' disabled':'')+'>';
  else if(q.sel)h+=shown?'<p>你的答案：'+esc(ansText(q,a))+'</p>':'<select aria-label="選擇答案"><option value="">選一個答案</option>'+q.o.map(function(o,i){return'<option value="'+i+'"'+(i===a?' selected':'')+'>'+(own(o)?'':ABC[i]+'　')+esc(o)+'</option>'}).join('')+'</select>';
  else h+='<div class="ops">'+q.o.map(function(o,i){var c=shown?(i===q.a?' ok':i===a?' no':''):(i===a?' sel':'');return'<button type="button" class="op'+c+'" data-i="'+i+'"'+(shown?' disabled':' aria-pressed="'+(i===a)+'"')+'><b>'+(own(o)?'':ABC[i])+'</b><span'+(q.oa&&!shown?'':' lang="en"')+'>'+(q.oa&&!shown?'（聽錄音）':esc(o))+'</span></button>'}).join('')+'</div>';
  if(shown){var ok=right(q,a);h+='<div class="fb'+(ok?'':' no')+'"><p class="v">'+(ok?'答對了':'再看一次：正確答案是 '+esc(q.ans?q.ans.slice(0,3).join(' ／ '):keyText(q)))+'</p><p><span class="tg">中譯</span>'+md(q.tr)+'</p><p><span class="tg">中文詳解</span>'+md(q.zh)+'</p><p lang="en"><span class="tg">English</span>'+md(q.en)+'</p><p class="tip"><span class="tg">高分策略</span>'+md(q.tip)+'</p><p><a href="'+mailto('我想問題目 '+q.id,'題目：'+(q.q||'（聽力題）')+'\n我的答案：'+ansText(q,a)+'\n正確答案：'+keyText(q)+'\n\n我的問題：')+'">這題還是不懂？寫信問 Gary 教練</a></p></div>'}
  return h+'</div>'}
function mailto(sub,body){return'mailto:'+MAIL+'?subject='+encodeURIComponent('['+S.name+'] '+sub)+(body?'&body='+encodeURIComponent(body):'')}
function logq(q,a,src){var ok=right(q,a);st.log.push({t:new Date().toISOString(),id:q.id,sk:q.sk,a:ansText(q,a),c:keyText(q),ok:ok?1:0,src:src});if(st.log.length>3000)st.log=st.log.slice(-3000);
  var w=st.wrong[q.id];if(ok){if(w){w.ok=(w.ok||0)+1;if(w.ok>=2)delete st.wrong[q.id];else w.due=add(iso(),4)}}else st.wrong[q.id]={ok:0,due:add(iso(),1)};return ok}
/* sess：{key, sets:[{s,qs}], exam, src, title, done(res)}；作答進度會存檔，重新整理可接著做 */
function sess(o){
  var tot=o.sets.reduce(function(a,x){return a+x.qs.length},0),r=st.run&&st.run.key===o.key?st.run:{key:o.key,i:0,a:{},sh:{},pl:{},ids:o.sets.map(function(x){return x.qs.map(function(q){return q.id})})};st.run=r;save();
  function step(){
    if(r.i>=o.sets.length){end();return}
    var x=o.sets[r.i],s=x.s,sh=!!r.sh[r.i],no=1;for(var k=0;k<r.i;k++)no+=o.sets[k].qs.length;
    var hasA=s.au,single=x.qs.length===1&&!x.qs[0].ans&&!x.qs[0].sel&&!o.exam;
    app.innerHTML='<div class="w"><div class="bar"><span>'+esc(o.title)+'</span><span class="m"><i style="width:'+(no-1)/tot*100+'%"></i></span><span>'+no+(x.qs.length>1?'–'+(no+x.qs.length-1):'')+' / '+tot+'</span></div><div class="card"><span class="kind">'+esc(s.kind)+'</span>'+(hasA?audBox(s.id):'')+material(s)+'<div class="after"></div><div class="qs">'+x.qs.map(function(q,i){return qHTML(q,no+i,r.a[q.id],sh)}).join('')+'</div><div class="row"></div></div></div>';
    if(hasA)bindAud($('.aud',app),setLines(s),o.exam,function(v){if(v===undefined)return r.pl[s.id];r.pl[s.id]=v;save()});
    var row=$('.row',app.querySelector('.card')),af=$('.after',app);row=app.querySelector('.card').lastElementChild;
    function ready(){return x.qs.every(function(q){return r.a[q.id]!==undefined&&r.a[q.id]!==''})}
    function next(t){var b=document.createElement('button');b.type='button';b.className='btn wide';b.textContent=t;row.innerHTML='';row.appendChild(b);return b}
    function reveal(){var ok=0;x.qs.forEach(function(q){if(logq(q,r.a[q.id],o.src))ok++});r.sh[r.i]=1;save();stop();var y=window.scrollY;step();window.scrollTo(0,y);toast(ok===x.qs.length?(ok>1?'全對！':'答對了！'):x.qs.length>1?'答對 '+ok+' / '+x.qs.length+'，看一下詳解。':'沒關係，看完詳解就會了。')}
    if(sh){af.innerHTML=after(s);bindAfter(af,s);next(r.i+1<o.sets.length?'下一題':'看這次的結果').onclick=function(){r.i++;save();stop();step();top0()};return}
    var b=o.exam?next(r.i+1<o.sets.length?'下一題':'交卷'):single?null:next('對答案');
    function upd(){if(b)b.disabled=!o.exam&&!ready()}upd();
    if(b)b.onclick=function(){if(o.exam){if(!ready()&&!b.dataset.w){b.dataset.w=1;toast(toeic?'還有題目沒作答。答錯不倒扣，先猜一個；再按一次就繼續。':'還有空格沒填。答錯不扣分，先寫一個；再按一次就繼續。');return}r.i++;save();stop();step();top0()}else reveal()};
    x.qs.forEach(function(q){var e=$('[data-q="'+q.id+'"]',app);if(q.ans){var inp=$('input',e);inp.oninput=function(){r.a[q.id]=inp.value.trim();save();upd()}}
      else if(q.sel){var sl=$('select',e);sl.onchange=function(){if(sl.value==='')delete r.a[q.id];else r.a[q.id]=+sl.value;save();upd()}}
      else $$('.op',e).forEach(function(p){p.onclick=function(){r.a[q.id]=+p.dataset.i;save();if(single){reveal();return}$$('.op',e).forEach(function(z){var on=z===p;z.classList.toggle('sel',on);z.setAttribute('aria-pressed',on)});upd()}})})}
  function end(){var res={n:0,ok:0,by:{},bad:[]};o.sets.forEach(function(x){x.qs.forEach(function(q){var a=r.a[q.id],ok=o.exam?logq(q,a,o.src):right(q,a),b=res.by[q.sk]=res.by[q.sk]||[0,0];res.n++;b[1]++;if(ok){res.ok++;b[0]++}else res.bad.push(q)})});
    res.a=r.a;res.pct=Math.round(res.ok/res.n*100);st.run=null;save();stop();o.done(res);top0()}
  step()}
function review(sets,a){return'<details><summary>逐題詳解（含答對的題目）</summary>'+sets.map(function(x){return'<div class="rv" data-s="'+x.s.id+'"><span class="kind">'+esc(x.s.kind)+'</span>'+(x.s.au?audBox(x.s.id):'')+material(x.s)+after(x.s)+x.qs.map(function(q){return qHTML(q,0,a[q.id],true)}).join('')+'</div>'}).join('<hr>')+'</details>'}
function bindReview(sets){sets.forEach(function(x){var e=$('.rv[data-s="'+x.s.id+'"]',app);if(!e)return;if(x.s.au)bindAud($('.aud',e),setLines(x.s));bindAfter(e,x.s)})}
function whole(sets){return sets.map(function(s){return{s:s,qs:s.qs}})}
function group(ids){var m=[],by={};ids.forEach(function(id){var x=Q[id];if(!by[x.s.id]){by[x.s.id]={s:x.s,qs:[]};m.push(by[x.s.id])}by[x.s.id].qs.push(x.q)});return m}
function byBars(by){return Object.keys(by).map(function(k){var b=by[k];return'<div class="sk"><span>'+esc(S.skills[k])+'</span><span class="m"><i style="width:'+b[0]/b[1]*100+'%"></i></span><span>'+b[0]+' / '+b[1]+' 題</span></div>'}).join('')}

/* ---------- 頁面 ---------- */
function page(h){stop();app.innerHTML='<div class="w">'+h+'</div>'}
function nextBtn(cur){var n=null;if(st.today&&st.today.d===iso())n=st.today.ids.filter(function(i){return i!==cur&&!isOk(i)})[0];
  if(n){var b=xinfo(n);return b.url?'<a class="btn" href="#/today">回到今天的任務</a>':'<a class="btn" href="'+href(b)+'">下一項：'+esc(b.name)+'</a>'}
  return'<a class="btn" href="#/today">回到今天的任務</a>'}
function setup(edit){var p=st.plan||{weeks:S.def.weeks,days:S.def.days,min:S.def.min,exam:''};
  page('<div class="card"><h2>'+(edit?'調整你的計畫':'先排出你的陪跑計畫')+'</h2><p class="sub">'+(edit?'已經完成的進度會保留，剩下的重新分配。':'選好就開始，不用註冊。之後隨時可以改。')+'</p><form class="pick"><fieldset><legend>想用幾週完成？</legend><div class="seg">'+[4,8,12,16].map(function(n){return'<label><input type="radio" name="w" value="'+n+'"'+(n===p.weeks?' checked':'')+'><span>'+n+' 週</span></label>'}).join('')+'</div></fieldset><fieldset><legend>一週讀幾天？</legend><div class="seg">'+[3,5,6,7].map(function(n){return'<label><input type="radio" name="d" value="'+n+'"'+(n===p.days?' checked':'')+'><span>'+n+' 天</span></label>'}).join('')+'</div></fieldset><fieldset><legend>一天能給多少時間？</legend><div class="seg">'+[20,30,45,60].map(function(n){return'<label><input type="radio" name="m" value="'+n+'"'+(n===p.min?' checked':'')+'><span>'+n+' 分鐘</span></label>'}).join('')+'</div></fieldset><label><b>考試日期（還沒報名可以不填）</b><br><input type="date" name="x" min="'+iso()+'" value="'+(p.exam||'')+'"></label><div class="est"></div><div class="row"><button class="btn">'+(edit?'更新計畫':'開始陪跑')+'</button>'+(edit?'<a class="btn g" href="#/today">取消</a>':'')+'</div></form></div>');
  var f=$('form',app),e=$('.est',f);
  function v(){var g=function(n){return+$('[name='+n+']:checked',f).value};return{w:g('w'),d:g('d'),m:g('m'),x:$('[name=x]',f).value}}
  function upd(){var o=v(),rem=edit?left().reduce(function(a,b){return a+b.min},0):CORE,n=Math.ceil(rem/(o.w*o.d))+5,hot=n>o.m+3;e.className='est'+(hot?' hot':'');
    e.textContent=(edit?'剩下的內容':'整份計畫')+'平均每天約 '+n+' 分鐘。'+(hot?'比你能給的 '+o.m+' 分鐘多，建議拉長週數或多讀一天。':n+7<o.m?'多出來的時間會安排混合複習、跟讀和加練。':'和你的時間剛好。')+(o.x&&gap(iso(),o.x)<o.w*7?' 你的考試在 '+gap(iso(),o.x)+' 天後，比計畫早，建議選短一點的週數。':'')}
  f.oninput=upd;upd();
  f.onsubmit=function(ev){ev.preventDefault();var o=v();st.plan={start:iso(),first:p.first||p.start||iso(),weeks:o.w,days:o.d,min:o.m,exam:o.x};st.today=null;save();mark();if(edit)toast('計畫更新好了');location.hash=='#/today'?route():location.hash='#/today'}}
function mark(){document.body.classList.toggle('has-plan',!!st.plan);$('nav.tabs').hidden=!st.plan}
function coachLine(){var p=pace(),n=Object.keys(st.done).length,k=weakest();
  if(!n)return'先做起點測驗，不用準備。看到不會的題目很正常，這 12 題是用來知道從哪裡開始幫你。';
  if(over()&&left().length)return'計畫的期間到了，還有 '+left().length+' 項沒做完。到「調整計畫」重新選週數，剩下的會重新分配。';
  if(p.diff<-60)return'進度比原本的計畫慢了一點，沒關係，剩下的項目已經重新分配到後面的日子。今天先完成第一項就好。';
  if(st.days[iso()]&&todayDone())return'今天的份做完了，休息也是計畫的一部分。明天見。';
  if(k)return'目前「'+S.skills[k]+'」答對率最低，混合複習會多出這一類。做的時候慢一點，先說出線索再選答案。';
  return p.diff>60?'你比計畫快，照這個節奏走就好，不用再加量。':'節奏很穩。每天先做第一項，做完再看下一項。'}
function weakest(){var m=acc(),w=null;Object.keys(m).forEach(function(k){if(m[k][1]>=8&&m[k][0]/m[k][1]<.7&&(!w||m[k][0]/m[k][1]<m[w][0]/m[w][1]))w=k});return w}
function acc(){var m={};for(var i=st.log.length-1;i>=0;i--){var l=st.log[i],b=m[l.sk]=m[l.sk]||[0,0];if(b[1]<40){b[1]++;b[0]+=l.ok}}return m}
function todayDone(){return st.today&&st.today.ids.every(isOk)}
function track(){return'<div class="track">'+S.stages.map(function(g,s){var b=BL.filter(function(x){return(x.l&&LES[x.l].st===s)||x.id==='C'+(s+1)}),d=b.filter(function(x){return st.done[x.id]}).length,p=Math.round(d/b.length*100);return'<div><div class="leg" role="img" aria-label="第 '+(s+1)+' 階段完成 '+p+'%"><i style="width:'+p+'%"></i></div><div class="legn"><b>'+esc(g.name)+'</b>'+p+'%</div></div>'}).join('')+'</div>'}
function today(){if(!st.plan){setup();return}
  if(!st.today||st.today.d!==iso())makeToday();
  var p=pace(),ids=st.today.ids,ok=ids.filter(isOk).length,m=ids.reduce(function(a,i){return a+xinfo(i).min},0),first=true;
  var ex=st.plan.exam&&gap(iso(),st.plan.exam)>=0?gap(iso(),st.plan.exam):null;
  page('<h2 class="vt">今天的任務</h2><p class="sub">'+(ok===ids.length?'全部完成':'約 '+m+' 分鐘，完成 '+ok+' / '+ids.length+' 項')+'</p><p class="say">教練提醒：'+esc(coachLine())+'</p><div class="card">'+ids.map(function(i){var b=xinfo(i),d=isOk(i),cta='';
      if(!d){cta=b.url?'<a class="btn s g" target="_blank" rel="noopener" data-x="'+i+'" href="'+b.url+'">打開</a>':'<a class="btn s'+(first?'':' g')+'" href="'+href(b)+'">'+(first?'開始':'做這項')+'</a>';first=false}
      return'<div class="task'+(d?' ok':'')+'"><span class="ck" aria-hidden="true">'+(d?'✓':'')+'</span><div><b>'+esc(b.name)+'</b><small>'+esc(b.sub)+'・約 '+b.min+' 分鐘</small></div>'+(cta||'<span class="sub">完成</span>')+(b.url&&!d?'':'')+'</div>'}).join('')+'</div>'+
    (ok===ids.length?'<div class="row"><button type="button" class="btn g" id="more">我還有時間，再給我一項</button></div>':'')+
    (repDue()?'<div class="card wkc"><h2>第 '+weekNo().n+' 週的週報整理好了</h2><p>看一眼這週哪裡卡住。想讓 Gary 教練知道你的進度，再自己寄給他。</p><div class="row"><a class="btn s g" href="#/week">看這週的週報</a></div></div>':'')+
    '<div class="card"><h2>離 '+esc(S.target)+'還有多遠</h2>'+track()+'<div class="nums"><div><b>'+p.pct+'%</b>整份計畫</div><div><b>'+weekDays()+' / '+st.plan.days+'</b>最近 7 天讀了幾天</div><div><b>'+(ex!==null?ex:total())+'</b>'+(ex!==null?'天後考試':'累計讀了幾天')+'</div></div><p class="sub">'+(over()?'計畫期間已到。':'計畫到 '+md2(endDate())+' 完成，')+'一週 '+st.plan.days+' 天、一天 '+st.plan.min+' 分鐘。<a href="#/plan">調整計畫</a></p></div>');
  $$('[data-x]',app).forEach(function(a){a.onclick=function(){var i=a.dataset.x;setTimeout(function(){okx(i);today()},400)}});
  var mo=$('#more',app);if(mo)mo.onclick=function(){var n=left().filter(function(b){return ids.indexOf(b.id)<0})[0];st.today.ids.push(n?n.id:'X:mix');if(!n)delete st.today.ok['X:mix'];save();today()}}
function map(){page('<h2 class="vt">24 課地圖</h2><p class="sub">照順序最好，想先補哪一課也可以直接點。</p>'+S.stages.map(function(g,s){return'<div class="card"><h2>第 '+(s+1)+' 階段　'+esc(g.name)+'</h2><p class="sub">'+esc(g.goal)+'</p>'+D.lessons.filter(function(l){return l.st===s}).map(function(l){var p=function(x,t,u){var d=st.done[l.id+x];return'<a class="pill'+(d?' ok':'')+'" href="#/'+u+'/'+l.id+'">'+(d?'✓ ':'')+t+(d&&d.s!==undefined&&d.s!==null?' '+d.s+'%':'')+'</a>'};return'<div class="les"><span class="n">'+('0'+l.n).slice(-2)+'</span><div><b>'+esc(l.title)+'</b><div class="sub">'+esc(l.part)+'｜'+esc(l.goal)+'</div><div class="row">'+p('a','學','learn')+p('b','練','drill')+(l.produce?p('c',l.produce.kind==='speak'?'說':'寫','produce'):'')+'</div></div></div>'}).join('')+'<div class="les"><span class="n">關</span><div><b>第 '+(s+1)+' 關檢核</b><div class="sub">10 題新題目，達到 '+S.pass+'% 就往下一階段。</div><div class="row"><a class="pill'+(st.done['C'+(s+1)]?' ok':'')+'" href="#/check/C'+(s+1)+'">'+(st.done['C'+(s+1)]?'✓ 上次 '+st.done['C'+(s+1)].s+'%':'開始檢核')+'</a></div></div></div></div>'}).join(''))}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function learn(id){var l=LES[id];if(!l){location.hash='#/map';return}var key=id+'-v';
  function head(n){return'<h2 class="vt">第 '+l.n+' 課　'+esc(l.title)+'</h2><p class="sub">'+esc(l.goal)+'</p><div class="steps">'+['單字','重點教學','單字小測'].map(function(t,i){return'<span'+(i===n?' class="on" aria-current="step"':'')+'>'+(i+1)+' '+t+'</span>'}).join('')+'</div>'}
  function one(){page(head(0)+'<div class="card"><div class="row" style="margin-top:0"><button type="button" class="btn s g" id="all">▶ 全部聽一遍</button><button type="button" class="ic" id="hide" aria-pressed="false">遮住中文</button></div><div class="wds">'+l.vocab.map(function(v,i){return'<div class="wd"><div class="w1" lang="en">'+esc(v.w)+'<small>'+esc(v.pos)+'</small></div><button type="button" class="ic" data-p="'+i*2+'" aria-label="播放 '+esc(v.w)+'">🔊</button><div class="z">'+esc(v.zh)+'</div><div class="e"><button type="button" class="ln" data-p="'+(i*2+1)+'" lang="en" style="padding-left:0">'+esc(v.en)+'</button><em>'+esc(v.ez)+'</em></div></div>'}).join('')+'</div></div><button type="button" class="btn wide" id="n">單字看完了，去看重點</button>');
    var lines=[];l.vocab.forEach(function(v){lines.push(v.w,v.en)});
    $('#all',app).onclick=function(){var b=this;if(b.dataset.on){stop();return}b.dataset.on=1;b.textContent='■ 停止';play(key,{lines:lines,end:function(){b.dataset.on='';b.textContent='▶ 全部聽一遍'}})};
    $('#hide',app).onclick=function(){var on=$('.wds',app).classList.toggle('hidezh');this.classList.toggle('on',on);this.setAttribute('aria-pressed',on);this.textContent=on?'顯示中文':'遮住中文'};
    $$('[data-p]',app).forEach(function(b){b.onclick=function(){var i=+b.dataset.p;play(key,{seg:[i,i],lines:[lines[i]]})}});
    $('#n',app).onclick=function(){two();top0()}}
  function two(){page(head(1)+'<div class="card teach">'+l.teach.map(function(t){return'<section><h3>'+md(t.h)+'</h3>'+paras(t.p)+(t.ex||[]).map(function(e){return'<div class="ex"><b class="en" lang="en">'+md(e.en)+'</b><span>'+md(e.zh)+'</span>'+(e.note?'<i>'+md(e.note)+'</i>':'')+'</div>'}).join('')+'</section>'}).join('')+'</div><div class="row"><button type="button" class="btn g" id="b">回單字</button><button type="button" class="btn" id="n">看懂了，做單字小測</button></div>');
    $('#b',app).onclick=one;$('#n',app).onclick=function(){three();top0()}}
  function three(){var od=shuffle(l.vocab.map(function(_,i){return i})),i=0,ok=0,miss=[];
    (function go(){if(i>=od.length){l.vocab.forEach(function(v,k){var c=id+'.'+k,bad=miss.indexOf(k)>=0;if(!st.srs[c]||bad)st.srs[c]={b:0,due:add(iso(),1)}});finish(id+'a');
        page(head(2)+'<div class="card"><p class="score">'+ok+' / 8</p><p>'+(ok===8?'8 個字都認得，明天的單字複習會再見到它們。':'答錯的字：<b lang="en">'+miss.map(function(k){return esc(l.vocab[k].w)}).join('、')+'</b>。明天的單字複習會再出現。')+'</p><div class="row">'+(st.done[id+'b']?nextBtn():'<a class="btn" href="#/drill/'+id+'">接著做這課的 6 題</a><a class="btn g" href="#/today">今天先到這裡</a>')+'</div></div>');return}
      var k=od[i],v=l.vocab[k],op=shuffle([k].concat(shuffle(od.filter(function(x){return x!==k&&l.vocab[x].zh!==v.zh})).slice(0,3)));
      page(head(2)+'<div class="card"><div class="bar"><span class="m"><i style="width:'+i/8*100+'%"></i></span><span>'+(i+1)+' / 8</span></div><p class="flash" style="min-height:110px"><span class="big" lang="en">'+esc(v.w)+'</span></p><div class="ops">'+op.map(function(x,n){return'<button type="button" class="op" data-k="'+x+'"><b>'+ABC[n]+'</b><span>'+esc(l.vocab[x].zh)+'</span></button>'}).join('')+'</div><div class="row"></div></div>');
      $$('.op',app).forEach(function(b){b.onclick=function(){var x=+b.dataset.k,g=x===k;if(g)ok++;else miss.push(k);$$('.op',app).forEach(function(z){z.disabled=true;if(+z.dataset.k===k)z.classList.add('ok');else if(z===b)z.classList.add('no')});play(key,{seg:[k*2,k*2],lines:[v.w]});i++;setTimeout(function(){if(document.body.contains(b))go()},g?800:1900)}})})()}
  one()}
function drill(id){var l=LES[id];if(!l){location.hash='#/map';return}var sets=whole(l.sets);
  sess({key:'d'+id,sets:sets,src:id,title:'第 '+l.n+' 課',done:function(r){finish(id+'b',r.pct);
    page('<h2 class="vt">第 '+l.n+' 課練習結果</h2><div class="card"><p class="score">'+r.ok+' / '+r.n+'</p><p>'+(r.pct>=S.pass?'這個重點你抓到了。':r.pct>=50?'方向對了。答錯的題目明天會排進錯題重練。':'這課值得再看一次教學，再回來做一遍，通常會差很多。')+'</p><div class="row">'+(l.produce&&!st.done[id+'c']?'<a class="btn" href="#/produce/'+id+'">接著'+(l.produce.kind==='speak'?'開口說':'動筆寫')+'</a>':nextBtn(id+'b'))+(r.pct<S.pass?'<a class="btn g" href="#/learn/'+id+'">再看一次教學</a>':'')+'</div></div>'+(r.bad.length?'<div class="card"><h2>這幾題的重點</h2>'+r.bad.map(function(q){return'<p><b lang="en">'+md((q.q||'（'+S.skills[q.sk]+'）').split('\n')[0])+'</b><br>'+md(q.tip)+'</p>'}).join('')+'</div>':''))}})}
function check(id){var c=CHK[id];if(!c){location.hash='#/map';return}var sets=whole(c.sets),key='c'+id;
  if(!(st.run&&st.run.key===key)){page('<h2 class="vt">第 '+(c.st+1)+' 關檢核</h2><div class="card"><p>10 題新題目，涵蓋這一階段的 6 課。作答中不顯示答案，交卷後一次看詳解。錄音只播一次，和正式考試一樣。</p><p>目標是答對 '+S.pass+'% 以上。沒到也不用重來，會告訴你先補哪一課。</p><div class="row"><button type="button" class="btn" id="go">開始檢核</button><a class="btn g" href="#/today">晚點再做</a></div></div>');$('#go',app).onclick=run}else run();
  function run(){sess({key:key,sets:sets,exam:true,src:id,title:'第 '+(c.st+1)+' 關檢核',done:function(r){finish(id,r.pct);var m={};r.bad.forEach(function(q){m[q.ls]=(m[q.ls]||0)+1});var ls=Object.keys(m).sort(function(a,b){return m[b]-m[a]||(a<b?-1:1)}).slice(0,3),ok=r.pct>=S.pass;
    page('<h2 class="vt">第 '+(c.st+1)+' 關結果</h2><div class="card"><p class="score">'+r.pct+'%</p><p>'+(ok?(c.st<3?'過關，可以放心往第 '+(c.st+2)+' 階段走。':'四個階段都走完了。接下來用完整模考確認實力。'):'還差一點。先補下面這幾課再往前，會比硬撐省時間。')+'</p>'+byBars(r.by)+(ls.length?'<h3>建議先補</h3><div class="row">'+ls.map(function(x){return LES[x]?'<a class="pill" href="#/learn/'+x+'">第 '+LES[x].n+' 課 '+esc(LES[x].title)+'</a>':''}).join('')+'</div>':'')+'<div class="row">'+(c.st===3?'<a class="btn" href="#/mock">去做完整模考</a>':nextBtn(id))+'</div></div><div class="card">'+review(sets,r.a)+'</div>');bindReview(sets)}})}}
function start(){var sets=whole(D.start.sets);
  if(!(st.run&&st.run.key==='start')){page('<h2 class="vt">起點測驗</h2><div class="card"><p>12 題，大約 12 分鐘。題目由易到難，不會就猜，猜完繼續。</p><p>'+(toeic?'有聽力題，請打開聲音。':'有聽力題，請打開聲音，建議戴耳機。')+'</p><div class="row"><button type="button" class="btn" id="go">開始</button></div></div>');$('#go',app).onclick=run}else run();
  function run(){sess({key:'start',sets:sets,exam:true,src:'P',title:'起點測驗',done:function(r){finish('P',r.pct);var hi=r.pct>=85&&S.up,lo=r.pct<=30&&S.down;
    page('<h2 class="vt">你的起點</h2><div class="card"><p class="score">'+r.ok+' / '+r.n+'</p><p>'+(hi?'這一站對你可能太輕鬆。建議直接跑 <a href="'+S.up.url+'">'+esc(S.up.name)+'</a>；想把基礎補齊，也可以留在這裡快速走一遍。':lo?'這一站的起步會有點吃力。'+(S.down.url?'建議先跑 <a href="'+S.down.url+'">'+esc(S.down.name)+'</a>，再回來。':esc(S.down.text)):'這一站適合你。照計畫一天一天走就好。')+'</p>'+byBars(r.by)+'<p class="sub">12 題只能看出大概的起點，不是正式分數。</p><div class="row">'+nextBtn('P')+'</div></div><div class="card">'+review(sets,r.a)+'</div>');bindReview(sets)}})}}
function cards(){var ks=due().slice(0,20),i=0,g=0,all=ks.length;
  if(!all){page('<h2 class="vt">單字複習</h2><div class="card"><p>'+(Object.keys(st.srs).length?'今天沒有到期的字卡。記得的字會隔 2、4、7、14、30 天再出現。':'學完第一課之後，單字會自動排進這裡複習。')+'</p><div class="row">'+nextBtn('X:cards')+'</div></div>');return}
  (function go(){if(i>=ks.length){okx('X:cards');page('<h2 class="vt">單字複習完成</h2><div class="card"><p class="score">'+g+' / '+all+'</p><p>還不熟的字明天會再出現。</p><div class="row">'+nextBtn('X:cards')+'</div></div>');return}
    var k=ks[i],w=W[k],v=w.v,ky=w.l.id+'-v';
    page('<div class="bar"><span>單字複習</span><span class="m"><i style="width:'+i/all*100+'%"></i></span><span>'+(i+1)+' / '+all+'</span></div><div class="card"><div class="flash"><span class="big" lang="en">'+esc(v.w)+'</span><button type="button" class="ic" id="p">🔊 發音</button><div id="bk" hidden><p><b>'+esc(v.zh)+'</b>（'+esc(v.pos)+'）</p><p lang="en">'+esc(v.en)+'</p><p class="sub">'+esc(v.ez)+'</p></div></div><div class="row" id="r"><button type="button" class="btn wide" id="s">想好了，看答案</button></div></div>');
    $('#p',app).onclick=function(){play(ky,{seg:[w.k*2,w.k*2],lines:[v.w]})};
    $('#s',app).onclick=function(){$('#bk',app).hidden=false;play(ky,{seg:[w.k*2+1,w.k*2+1],lines:[v.en]});$('#r',app).innerHTML='<button type="button" class="btn g" style="flex:1" data-g="0">還不熟</button><button type="button" class="btn" style="flex:1" data-g="1">記得</button>';
      $$('[data-g]',app).forEach(function(b){b.onclick=function(){var s=st.srs[k],y=b.dataset.g==='1';s.b=y?Math.min(5,s.b+1):0;s.due=add(iso(),[1,2,4,7,14,30][s.b]);if(y)g++;i++;save();stop();go()}})}})()}
function wrong(all){var ids=all?Object.keys(st.wrong).filter(function(k){return Q[k]}):wrongDue();
  if(st.run&&st.run.key==='wrong')ids=st.run.ids.reduce(function(a,b){return a.concat(b)},[]);else ids=ids.slice(0,8);
  if(!ids.length){page('<h2 class="vt">錯題重練</h2><div class="card"><p>'+(Object.keys(st.wrong).length?'今天沒有到期的錯題。':'目前沒有錯題。')+'</p><div class="row">'+(Object.keys(st.wrong).length?'<button type="button" class="btn" id="a">提早重練 '+Math.min(8,Object.keys(st.wrong).length)+' 題</button>':'')+nextBtn('X:wrong')+'</div></div>');var a=$('#a',app);if(a)a.onclick=function(){wrong(true)};return}
  sess({key:'wrong',sets:group(ids),src:'wrong',title:'錯題重練',done:function(r){okx('X:wrong');page('<h2 class="vt">錯題重練完成</h2><div class="card"><p class="score">'+r.ok+' / '+r.n+'</p><p>同一題連續答對兩次就會移出錯題本。'+(r.bad.length?'還沒過的明天再試。':'')+'</p><div class="row">'+nextBtn('X:wrong')+'</div></div>')}})}
function mix(){var ids;if(st.run&&st.run.key==='mix')ids=st.run.ids.reduce(function(a,b){return a.concat(b)},[]);else{var pool=[];learned().forEach(function(l){l.sets.forEach(function(s){pool.push(s)})});
    if(!pool.length){page('<h2 class="vt">混合複習</h2><div class="card"><p>先完成第一課的練習，這裡就會開始出題。</p><div class="row">'+nextBtn('X:mix')+'</div></div>');return}
    var k=weakest(),sc=shuffle(pool).sort(function(a,b){var f=function(s){return(k&&s.qs[0].sk===k?-.5:0)+(s.qs.some(function(q){return st.wrong[q.id]})?-.4:0)+Math.random()};return f(a)-f(b)});ids=[];sc.some(function(s){if(ids.length+s.qs.length<=7)s.qs.forEach(function(q){ids.push(q.id)});return ids.length>=6})}
  sess({key:'mix',sets:group(ids),src:'mix',title:'混合複習',done:function(r){okx('X:mix');page('<h2 class="vt">混合複習完成</h2><div class="card"><p class="score">'+r.ok+' / '+r.n+'</p>'+byBars(r.by)+'<div class="row">'+nextBtn('X:mix')+'</div></div>')}})}
function shadow(){var ls=D.lessons.filter(function(l){return st.done[l.id+'a']});if(!ls.length)ls=[D.lessons[0]];var l=ls[Math.floor(Math.random()*Math.min(ls.length,6))+Math.max(0,ls.length-6)]||ls[ls.length-1],i=0,ky=l.id+'-v';
  (function go(){if(i>=8){okx('X:shadow');page('<h2 class="vt">跟讀完成</h2><div class="card"><p>8 句都開口了。聲音是練出來的，每天一點就會順。</p><div class="row">'+nextBtn('X:shadow')+'<button type="button" class="btn g" id="ag">換一課再來</button></div></div>');$('#ag',app).onclick=shadow;return}
    var v=l.vocab[i];page('<div class="bar"><span>跟讀</span><span class="m"><i style="width:'+i/8*100+'%"></i></span><span>'+(i+1)+' / 8</span></div><div class="card"><div class="flash"><span class="big" style="font-size:25px" lang="en">'+esc(v.en)+'</span><span class="sub">'+esc(v.ez)+'</span></div><div class="row"><button type="button" class="btn" id="p" style="flex:1">▶ 聽一句</button><button type="button" class="btn g" id="n" style="flex:1">我唸完了，下一句</button></div><p class="sub">先聽一次，再跟著唸兩次。注意句子的停頓和重音。</p></div>');
    var pl=function(){play(ky,{seg:[i*2+1,i*2+1],lines:[v.en],rate:slow?.8:1})};$('#p',app).onclick=pl;$('#n',app).onclick=function(){i++;stop();go();if(i<8)setTimeout(function(){var b=$('#p',app);if(b)b.click()},150)}})()}

/* ---------- 雅思：寫與說 ---------- */
function chart(c){if(c.type==='flow')return'<div class="card" style="box-shadow:none"><h3>'+esc(c.title)+'</h3><div class="flow" lang="en" style="margin-top:10px">'+c.steps.map(function(s){return'<div>'+esc(s)+'</div>'}).join('')+'</div></div>';
  var tb=table({title:c.title+(c.unit?'（'+c.unit+'）':''),cols:c.cols,rows:c.rows});if(c.type==='table')return tb;
  var col=['#1f6f54','#d07a2d','#3a63a8','#a23b5a','#6b6b6b'],n=c.cols.length-1,m=c.rows.length,mx=0;c.rows.forEach(function(r){for(var i=1;i<=n;i++)mx=Math.max(mx,+r[i])});
  var step=Math.pow(10,Math.floor(Math.log(mx)/Math.LN10));if(mx/step<2)step/=5;else if(mx/step<5)step/=2;var top=Math.ceil(mx/step)*step,Wd=640,H=360,x0=58,y0=300,w=Wd-x0-14,h=270,Y=function(v){return y0-v/top*h},s='';
  for(var g=0;g<=top+1e-9;g+=step)s+='<line x1="'+x0+'" x2="'+(Wd-14)+'" y1="'+Y(g)+'" y2="'+Y(g)+'" stroke="#dfe5e1"/><text x="'+(x0-8)+'" y="'+(Y(g)+5)+'" text-anchor="end" font-size="14" fill="#5c6b68">'+(Math.round(g*100)/100)+'</text>';
  var bw=w/m;c.rows.forEach(function(r,i){var cx=x0+bw*(i+.5),lb=String(r[0]).split(' '),a=lb.join(' '),two=a.length>12&&lb.length>1?[lb.slice(0,Math.ceil(lb.length/2)).join(' '),lb.slice(Math.ceil(lb.length/2)).join(' ')]:[a];
    two.forEach(function(t,k){s+='<text x="'+cx+'" y="'+(y0+20+k*16)+'" text-anchor="middle" font-size="14" fill="#24312f">'+esc(t)+'</text>'});
    if(c.type==='bar')for(var j=1;j<=n;j++){var b=Math.min(44,bw*.78/n);s+='<rect x="'+(cx-b*n/2+b*(j-1))+'" y="'+Y(+r[j])+'" width="'+(b-3)+'" height="'+(y0-Y(+r[j]))+'" fill="'+col[j-1]+'"/>'}});
  if(c.type==='line')for(var j=1;j<=n;j++){s+='<polyline fill="none" stroke-width="3.5" stroke="'+col[j-1]+'" points="'+c.rows.map(function(r,i){return(x0+bw*(i+.5))+','+Y(+r[j])}).join(' ')+'"/>'+c.rows.map(function(r,i){return'<circle r="4.5" cx="'+(x0+bw*(i+.5))+'" cy="'+Y(+r[j])+'" fill="'+col[j-1]+'"/>'}).join('')}
  return'<div class="chart"><h3>'+esc(c.title)+(c.unit?'（'+esc(c.unit)+'）':'')+'</h3><div class="lg">'+c.cols.slice(1).map(function(t,i){return'<span><i style="background:'+col[i]+'"></i>'+esc(t)+'</span>'}).join('')+'</div><svg viewBox="0 0 '+Wd+' '+H+'" role="img" aria-label="'+esc(c.title)+'">'+s+'</svg><details><summary>看數字表</summary>'+tb+'</details></div>'}
var tmr=null;function clr(){clearInterval(tmr);tmr=null}
function words(t){return(String(t||'').match(/[A-Za-z0-9][\w'’-]*/g)||[]).length}
function mmss(s){s=Math.max(0,s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function produce(id){var l=LES[id],p=l&&l.produce;if(!p){location.hash='#/map';return}var sp=p.kind==='speak',saved=st.text[id]||'';
  page('<h2 class="vt">第 '+l.n+' 課　'+esc(p.title)+'</h2><div class="card"><p class="stem" lang="en">'+md(p.prompt)+'</p><details><summary>題目中譯</summary>'+paras(p.zh)+'</details>'+(p.chart?chart(p.chart):'')+'<h3>開始前先想</h3><ul>'+p.tips.map(function(t){return'<li>'+md(t)+'</li>'}).join('')+'</ul></div><div class="card" id="do"></div><div class="card" id="md" hidden></div>');
  var d=$('#do',app),m=$('#md',app),said=0;
  function model(){m.hidden=false;m.innerHTML='<h2>範例與自我檢查</h2>'+(sp?audBox(id+'-m'):'')+'<div class="pass" lang="en">'+paras(p.model)+'</div><details><summary>範例中譯</summary><div class="pass">'+paras(p.modelZh)+'</div></details><h3>對照自己的'+(sp?'回答':'文章')+'，做到的打勾</h3><div class="chk">'+p.checks.map(function(c){return'<label><input type="checkbox"><span>'+md(c)+'</span></label>'}).join('')+'</div><div class="row"><button type="button" class="btn" id="fin">完成這項練習</button></div>';
    if(sp)bindAud($('.aud',m),p.model.replace(/\*\*/g,'').split(/\n+/));
    $('#fin',m).onclick=function(){var c=$$('.chk input',m),k=c.filter(function(x){return x.checked}).length;st.self[id]={d:iso(),k:k,of:c.length,no:c.map(function(x,i){return x.checked?-1:i}).filter(function(i){return i>=0}),w:sp?0:words(st.text[id]),s:said};finish(id+'c',Math.round(k/c.length*100));clr();page('<h2 class="vt">完成了</h2><div class="card"><p>自我檢查做到 '+k+' / '+c.length+' 項。'+(k<c.length?'下次開口或動筆前，先看一眼沒打勾的那幾項。':'很完整。')+'</p><div class="row">'+nextBtn(id+'c')+(sp||words(st.text[id])<20?'':'<a class="btn g" id="tow" href="#/week">挑這篇請 Gary 教練看</a>')+'</div></div>');var tw=$('#tow',app);if(tw)tw.onclick=function(){st.rep.w=id;st.rep.wai=0;save()};top0()}}
  if(!sp){var t0=Date.now();d.innerHTML='<div class="bar"><span id="ct"></span><span class="m"><i></i></span><span id="ck">0:00</span></div><textarea lang="en" spellcheck="false" aria-label="在這裡寫作" placeholder="在這裡開始寫，會自動存在這台裝置。">'+esc(saved)+'</textarea><div class="row"><button type="button" class="btn" id="sh">寫好了，看範例</button><button type="button" class="btn g s" id="cp">複製我的文章</button></div><p class="sub">建議 '+p.min+' 字以上'+(p.minutes?'，約 '+p.minutes+' 分鐘':'')+'。</p>';
    var ta=$('textarea',d),up=function(){var n=words(ta.value);$('#ct',d).textContent=n+' / '+p.min+' 字';$('.m i',d).style.width=Math.min(100,n/p.min*100)+'%';return n};up();
    ta.oninput=function(){st.text[id]=ta.value;save();up()};clr();tmr=setInterval(function(){var c=$('#ck',d);if(!c||!document.body.contains(c)){clr();return}c.textContent=mmss(Math.floor((Date.now()-t0)/1e3))},1000);
    $('#cp',d).onclick=function(){ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}if(navigator.clipboard)navigator.clipboard.writeText(ta.value).then(function(){toast('已複製')},function(){toast(ok?'已複製':'請長按文字自行複製')});else toast(ok?'已複製':'請長按文字自行複製')};
    $('#sh',d).onclick=function(){if(up()<p.min*.5&&!this.dataset.w){this.dataset.w=1;toast('才寫一點點，先寫完再看範例收穫比較大。真的卡住就再按一次。');return}model();m.scrollIntoView({behavior:'smooth'})};return}
  var rec=null,chunks=[],url=null;
  function idle(){d.innerHTML='<p>'+(p.think?'先準備 '+p.think+' 秒，再說 '+p.minutes+' 分鐘。':'目標連續說 '+p.minutes+' 分鐘。')+'可以錄音回聽，錄音只留在這個頁面，離開就會消失。</p><div class="row">'+(p.think?'<button type="button" class="btn" data-r="t">開始準備</button>':'')+'<button type="button" class="btn'+(p.think?' g':'')+'" data-r="1">● 錄音並計時</button><button type="button" class="btn g" data-r="0">不錄音，只計時</button></div>'+(url?'<p><b>你的錄音</b></p><audio controls src="'+url+'" style="width:100%"></audio>':'')+'<div class="row"><button type="button" class="btn g" id="sh">看範例回答</button></div>';
    $$('[data-r]',d).forEach(function(b){b.onclick=function(){if(b.dataset.r==='t')think();else talk(b.dataset.r==='1')}});$('#sh',d).onclick=function(){model();m.scrollIntoView({behavior:'smooth'})}}
  function count(s,txt,btn,end){var z=Date.now()+s*1e3;d.innerHTML='<p>'+txt+'</p><p class="clock">'+mmss(s)+'</p>'+(p.think&&!btn[1]?'<textarea style="min-height:110px" placeholder="寫幾個關鍵字，不要寫整句"></textarea>':'')+'<div class="row"><button type="button" class="btn" id="e">'+btn[0]+'</button></div>';clr();
    var fin=false,done=function(){if(fin)return;fin=true;clr();end()};tmr=setInterval(function(){var c=$('.clock',d);if(!c||!document.body.contains(c)){clr();if(rec)try{rec.stop()}catch(e){}return}var r=Math.ceil((z-Date.now())/1e3);c.textContent=mmss(r);if(r<=0)done()},250);$('#e',d).onclick=done}
  function think(){count(p.think,'準備時間。寫關鍵字就好。',['準備好了'],function(){idle();toast('準備時間到，選錄音或計時開始說。')})}
  function talk(r){stop();var run=function(){var b0=Date.now();count(p.minutes*60,rec?'錄音中，開始說。':'開始說，不要停下來改。',['說完了',1],function(){said=Math.min(p.minutes*60,Math.round((Date.now()-b0)/1e3));if(rec){rec.onstop=function(){rec.stream.getTracks().forEach(function(t){t.stop()});url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||'audio/webm'}));rec=null;idle();model()};try{rec.stop()}catch(e){rec=null;idle();model()}}else{idle();model()}})};
    if(!r){run();return}
    if(!navigator.mediaDevices||!window.MediaRecorder){toast('這個瀏覽器不能錄音，改成只計時。');run();return}
    navigator.mediaDevices.getUserMedia({audio:true}).then(function(s){chunks=[];rec=new MediaRecorder(s);rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};rec.start();run()},function(){toast('沒有麥克風權限，改成只計時。');run()})}
  idle()}

/* ---------- 模考、紀錄 ---------- */
function r5(x){return Math.floor(x*2+.5)/2}
function mock(){var F=S.fields;
  page('<h2 class="vt">模考驗證</h2><p class="sub">'+esc(S.mockIntro)+'</p>'+S.mocks.map(function(m){var d=st.done[m.id];return'<div class="card"><h2>'+(d?'✓ ':'')+esc(m.name)+'</h2><p class="sub">'+esc(m.sub)+'・約 '+m.min+' 分鐘・排在第 '+m.after+' 階段後</p><div class="row"><a class="btn s" target="_blank" rel="noopener" href="'+m.url+'">打開模考</a>'+(d?'<span class="sub">'+md2(d.d)+' 完成</span>':'<button type="button" class="btn s g" data-m="'+m.id+'">我做完了</button>')+'</div></div>'}).join('')+
  '<div class="card"><h2>記下這次的成績</h2><p class="sub">'+esc(S.fieldNote)+'</p><form>'+F.map(function(f){return'<label style="display:block;margin:8px 0"><b>'+esc(f.n)+'</b><br><input type="number" inputmode="decimal" name="'+f.k+'" min="'+f.min+'" max="'+f.max+'" step="'+f.step+'"></label>'}).join('')+'<div class="row"><button class="btn">存下來</button></div></form></div>'+
  (st.mocks.length?'<div class="card"><h2>模考紀錄</h2>'+table({title:'',cols:['日期'].concat(F.map(function(f){return f.n}),[toeic?'合計':'總分']),rows:st.mocks.map(function(m){return[md2(m.d)].concat(F.map(function(f){return m[f.k]===undefined?'－':m[f.k]}),[m.tot===null||m.tot===undefined?'－':m.tot])})})+'</div>':''));
  $$('[data-m]',app).forEach(function(b){b.onclick=function(){finish(b.dataset.m);toast('記下來了，做得好。');mock()}});
  $('form',app).onsubmit=function(e){e.preventDefault();var o={d:iso()},n=0,s=0;F.forEach(function(f){var v=$('[name='+f.k+']',e.target).value;if(v!==''){o[f.k]=+v;n++;s+=+v}});if(!n){toast('先填至少一科。');return}o.tot=n===F.length?(toeic?s:r5(s/n)):null;st.mocks.push(o);save();toast('存好了');mock()}}
function report(){var a=acc(),ks=Object.keys(S.skills).filter(function(k){return a[k]}),n=st.log.length,ok=st.log.reduce(function(x,l){return x+l.ok},0),wk=0;for(var i=0;i<7;i++)wk+=st.days[add(iso(),-i)]||0;
  page('<h2 class="vt">學習紀錄</h2><div class="card"><div class="nums" style="margin-top:0"><div><b>'+n+'</b>累計作答題數</div><div><b>'+(n?Math.round(ok/n*100)+'%':'－')+'</b>整體答對率</div><div><b>'+wk+'</b>最近 7 天分鐘數</div></div></div><div class="card"><h2>各項答對率</h2>'+(ks.length?ks.map(function(k){var b=a[k],p=Math.round(b[0]/b[1]*100);return'<div class="sk"><span>'+esc(S.skills[k])+'</span><span class="m"><i style="width:'+p+'%"></i></span><span>'+p+'%（'+b[1]+' 題）</span></div>'}).join('')+'<p class="sub">以每項最近 40 題計算。</p>':'<p>做完第一課練習就會出現。</p>')+'</div>'+'<div class="card"><h2>週報</h2><p>'+(toeic?'這週讀了多少、哪一種題型卡住，都整理在一頁。':'這週讀了多少、哪一科卡住、寫作和口說還差什麼，都整理在一頁。')+'要不要寄給 Gary 教練，由你決定。</p><div class="row"><a class="btn" href="#/week">看這週的週報</a></div></div>'+'<div class="card"><h2>複習與錯題</h2><div class="row"><a class="btn g s" href="#/cards">單字卡（到期 '+due().length+'）</a><a class="btn g s" href="#/wrong">錯題本（'+Object.keys(st.wrong).length+'）</a><a class="btn g s" href="#/mix">混合複習</a><a class="btn g s" href="#/shadow">跟讀</a></div></div><div class="card"><h2>備份與換手機</h2><p>紀錄只存在這台裝置的瀏覽器。換手機前先下載備份，到新手機再匯入。</p><div class="row"><button type="button" class="btn g s" id="bk">下載備份</button><label class="btn g s">匯入備份<input type="file" id="im" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;height:1px"></label><button type="button" class="btn g s" id="cs">下載作答明細 CSV</button></div><div class="row"><button type="button" class="link" id="rs">清除這一站的全部紀錄</button></div></div>');
  $('#bk',app).onclick=function(){dl(S.id+'-備份-'+iso()+'.json',JSON.stringify({site:S.id,data:st}),'application/json')};
  $('#cs',app).onclick=function(){if(!n){toast('還沒有作答紀錄。');return}var q=function(x){x=String(x==null?'':x);if(/^[=+\-@]/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'};dl(S.id+'-作答明細-'+iso()+'.csv','\ufeff'+[['時間','來源','question_id','題目','技能','student_answer','correct_answer','is_correct']].concat(st.log.map(function(l){return[l.t,l.src,l.id,Q[l.id]?Q[l.id].q.q||Q[l.id].s.kind:'',S.skills[l.sk],l.a,l.c,l.ok?'TRUE':'FALSE']})).map(function(r){return r.map(q).join(',')}).join('\r\n'),'text/csv')};
  $('#im',app).onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(o.site!==S.id||!o.data||o.data.v!==1)throw 0;var b=blank();for(var k in b)if(o.data[k]!==undefined)b[k]=o.data[k];st=b;save();mark();toast('匯入完成');report()}catch(e){toast('這不是「'+S.name+'」的備份檔。')}};r.readAsText(f)};
  $('#rs',app).onclick=function(){if(!this.dataset.w){this.dataset.w=1;this.textContent='確定要清除嗎？再按一次就會全部刪除，不能復原';return}st=blank();save();mark();toast('已清除');location.hash='#/today'}}
/* ---------- 週報（六站）：只在這台裝置計算，學員按分享、複製或寄信才會離開裝置 ---------- */
/* 燈號規則集中在這裡。改了要同步更新 /toeic-coach-plan/、/ielts-coach-plan/ 和 Gary 的兩份 Muse 指令包 */
/* 多益和雅思的信件標記、代碼不同，Gary 的 Muse 才不會把兩邊的學員混在一起 */
var WK=toeic?{code:'TOEICWEEK',ok:'MUSEOK',no:'GARYONLY',plan:'/toeic-coach-plan/'}:{code:'IELTSWEEK',ok:'IELTSOK',no:'IELTSGARY',plan:'/ielts-coach-plan/'},KN={W:'寫作',S:'口說'};
var RULE={stuckN:20,stuckPct:50,stuckDays:7,stuckOld:6,weakN:12,weakGap:10,late1:1.5,late2:2.5,idleDays:2,examDays:14,selfPct:50,shortPct:.8,talkPct:.5,skipLes:2};
function weekNo(){var f=st.plan.first||st.plan.start,n=Math.max(1,Math.floor(gap(f,iso())/7)+1),t=Math.max(1,Math.ceil((gap(f,endDate())+1)/7));return{n:n,t:t,f:f}}
function repDue(){return st.plan&&!over()&&gap(st.rep.sent||st.plan.first||st.plan.start,iso())>=6}
function skillLog(k){return st.log.filter(function(l){return l.sk===k&&l.src!=='P'})}
function pc(a){return a.length?Math.round(a.reduce(function(x,l){return x+l.ok},0)/a.length*100):0}
/* 雅思寫作、口說：完成幾項、字數或秒數、自我檢查。這些是學員自評，不是分數 */
function prod(k){var kd=k==='W'?'write':'speak',all=D.lessons.filter(function(l){return l.produce&&l.produce.kind===kd}),dn=all.filter(function(l){return st.done[l.id+'c']}).map(function(l){var x=st.self[l.id]||{},p=l.produce;return{l:l,p:p,d:st.done[l.id+'c'].d,pct:st.done[l.id+'c'].s,k:x.k,of:x.of||p.checks.length,no:x.no||[],w:k==='W'?words(st.text[l.id]):0,s:x.s||0}}).sort(function(a,b){return a.d<b.d?-1:a.d>b.d?1:a.l.n-b.l.n});return{k:k,n:dn.length,of:all.length,dn:dn,last:dn[dn.length-1]||null}}
function lesOf(id){var x=Q[id];return x?LES[x.src]||LES[x.q.ls]:null}
function wkData(){
  var w=weekNo(),p=pace(),t=iso(),m=0,m0=0,i,wkMin=CORE/st.plan.weeks;for(i=0;i<7;i++){m+=st.days[add(t,-i)]||0;m0+=st.days[add(t,-i-7)]||0}
  var ks=Object.keys(S.skills),acc=[],red=[],yel=[],ms=[];
  ks.forEach(function(k){var a=skillLog(k),l=a.slice(-RULE.stuckN);if(!a.length)return;var v=pc(l);acc.push({k:k,p:v,n:l.length});
    var o=a.filter(function(x){return gap(iso(new Date(x.t)),t)>=RULE.stuckDays}).slice(-RULE.stuckN);
    if((toeic||k==='L'||k==='R')&&l.length>=RULE.stuckN&&v<RULE.stuckPct&&o.length>=RULE.stuckOld&&pc(o)<RULE.stuckPct)red.push({c:'stuck:'+k,t:S.skills[k]+' 最近 '+l.length+' 題只答對 '+v+'%，一週前也不到一半'});
    else if(l.length>=RULE.weakN&&v<S.pass-RULE.weakGap)yel.push({c:'weak:'+k,t:S.skills[k]+(toeic||!KN[k]?'':'觀念題')+' 最近 '+l.length+' 題答對 '+v+'%，還不穩',d:'混合複習會多出這一類，這週多做一次。'})});
  var chk=['C1','C2','C3','C4'].map(function(c,x){var n=Math.floor(st.log.filter(function(l){return l.src===c}).length/10),d=st.done[c];return d?{c:c,x:x+1,s:d.s,n:Math.max(1,n)}:null}).filter(Boolean);
  chk.slice(-1).forEach(function(c){if(c.s>=S.pass)return;if(c.n>=2)red.push({c:'check2:'+c.c,t:'第 '+c.x+' 關檢核做了 '+c.n+' 次，還沒到 '+S.pass+'%'});else yel.push({c:'check1:'+c.c,t:'第 '+c.x+' 關檢核 '+c.s+'%，還沒到 '+S.pass+'%',d:'先補檢核結果列出的那幾課，再做一次檢核。'})});
  if(left().length){if(p.diff<-RULE.late2*wkMin)red.push({c:'late2',t:'進度落後超過兩週'});else if(p.diff<-RULE.late1*wkMin)yel.push({c:'late1',t:'進度落後超過一週',d:'到「調整計畫」重選週數或天數，剩下的會重新分配。'})}
  if(w.n>1&&weekDays()<RULE.idleDays)yel.push({c:'idle',t:'這 7 天只讀了 '+weekDays()+' 天',d:'明天只做第一項就好，先把節奏接回來。'});
  var pr=toeic?[]:[prod('W'),prod('S')];
  pr.forEach(function(x){var a=x.last,b=x.dn[x.dn.length-2],nm=KN[x.k],lo=function(z){return z.pct>0&&z.pct<RULE.selfPct};
    if(a&&b&&lo(a)&&lo(b))red.push({c:'self:'+x.k,t:nm+'最近兩次，自我檢查都不到一半'});
    else if(a&&!a.pct)yel.push({c:'noself:'+x.k,t:nm+'最近一次沒有做自我檢查',d:'回到第 '+a.l.n+' 課，對照範例，把做到的打勾。'});
    if(a&&x.k==='S'&&a.s&&a.s<a.p.minutes*60*RULE.talkPct)yel.push({c:'short:L'+a.l.n,t:'第 '+a.l.n+' 課的口說 '+a.s+' 秒，目標 '+a.p.minutes*60+' 秒',d:'多說一個原因和一個例子，再錄一次。'});
    if(a&&x.k==='W'&&a.w<a.p.min*RULE.shortPct)yel.push({c:'short:L'+a.l.n,t:'第 '+a.l.n+' 課的寫作 '+a.w+' 字，目標 '+a.p.min+' 字',d:'補一個例子或一組數據，把字數寫到。'})});
  if(!toeic){var sk=D.lessons.filter(function(l){return l.produce&&st.done[l.id+'b']&&!st.done[l.id+'c']&&D.lessons.filter(function(m){return m.n>l.n&&st.done[m.id+'b']}).length>=RULE.skipLes})[0];
    if(sk)yel.push({c:'skip:L'+sk.n,t:'第 '+sk.n+' 課的'+(sk.produce.kind==='speak'?'口說':'寫作')+'跳過了',d:'選擇題看得懂，不等於寫得出、說得出。這週先補這一項。'})}
  if(st.rep.ask)red.push({c:'ask',t:'你勾了想和 Gary 教練談'});
  var ex=st.plan.exam?gap(t,st.plan.exam):-1;
  if(st.done.P&&w.n<=2&&!chk.length)ms.push('kick');if(toeic){if(st.done.M1&&st.done.M2&&!st.done.C4)ms.push('mid')}else if(st.done.C3&&!st.done.C4)ms.push('speak');else if(st.done.C2&&!st.done.C3)ms.push('write');
  if((ex>=0&&ex<=RULE.examDays)||(st.done.C4&&S.mocks.some(function(m){return m.after===4&&!st.done[m.id]})))ms.push('sprint');
  var by={},cnt={};Object.keys(st.wrong).forEach(function(id){var l=lesOf(id);if(l)by[l.id]=(by[l.id]||0)+1});
  st.log.forEach(function(l){if(l.ok||!Q[l.id])return;var c=cnt[l.id]=cnt[l.id]||{id:l.id,n:0};c.n++;c.a=l.a;c.k=l.c});
  return{w:w,p:p,exp:Math.max(0,Math.min(100,Math.round(p.pct-p.diff/CORE*100))),days:weekDays(),min:m,min0:m0,pr:pr,acc:acc,chk:chk,mock:st.mocks[st.mocks.length-1]||null,red:red,yel:yel,light:red.length?'RED':yel.length?'YELLOW':'GREEN',ms:ms,exam:ex,wrong:Object.keys(st.wrong).length,
    les:Object.keys(by).filter(function(k){return by[k]>=2}).sort(function(a,b){return by[b]-by[a]||(a<b?-1:1)}).slice(0,3).map(function(k){return{l:LES[k],n:by[k]}}),
    rep:Object.keys(cnt).map(function(k){return cnt[k]}).filter(function(c){return c.n>=2&&st.wrong[c.id]}).sort(function(a,b){return b.n-a.n}).slice(0,3)}}
function nick(){return(st.name||'').trim()||'沒填代號'}
function wkCode(d){return'#'+WK.code+' v1 | site='+S.id.replace(/\D/g,'')+' | date='+iso()+' | wk='+d.w.n+'/'+d.w.t+' | light='+d.light+' | why='+(d.red.concat(d.yel).map(function(x){return x.c}).join(',')||'none')+' | ms='+(d.ms.join(',')||'none')+' | done='+d.p.pct+'% | plan='+d.exp+'% | days='+d.days+'/'+st.plan.days+' | min='+d.min+' | acc='+(d.acc.map(function(a){return a.k+':'+a.p+'/'+a.n}).join(',')||'none')+' | chk='+(d.chk.map(function(c){return c.c+':'+c.s+'x'+c.n}).join(',')||'none')+(toeic?'':' | prod='+d.pr.map(function(x){return x.k+':'+x.n+'/'+x.of}).join(',')+' | last='+(d.pr.filter(function(x){return x.last}).map(function(x){var a=x.last;return x.k+':L'+a.l.n+':'+(x.k==='W'?a.w+'/'+a.p.min+'w':a.s+'/'+a.p.minutes*60+'s')+':self'+(a.k===undefined?a.pct+'%':a.k+'of'+a.of)}).join(',')||'none'))+' | mock='+(d.mock?S.fields.map(function(f){return f.k+(d.mock[f.k]===undefined?'-':d.mock[f.k])}).join(','):'none')+' | wrong='+d.wrong+' | redo='+(d.les.map(function(x){return'L'+x.l.n}).join(',')||'none')+' | exam='+(d.exam>=0?d.exam+'d':'none')+' | ai='+(st.rep.ai?'yes':'no')}
function lampT(d){return{RED:'紅燈：網站的練習幫不上這一塊，適合請 Gary 教練看',YELLOW:'黃燈：有一兩件事要調整，先照下面的建議做',GREEN:'綠燈：照計畫走就好'}[d.light]}
function pdT(x){var a=x.last,nm=KN[x.k];if(!a)return nm+'練習：還沒開始（共 '+x.of+' 項）';
  return nm+'練習：做了 '+x.n+' / '+x.of+' 項；最近一次是第 '+a.l.n+' 課，'+(x.k==='W'?a.w+' 字（目標 '+a.p.min+' 字）':a.s?'說了 '+a.s+' 秒（目標 '+a.p.minutes*60+' 秒）':'沒有計時')+'，自我檢查做到 '+(a.k===undefined?a.pct+'%':a.k+' / '+a.of)+(a.no.length?'，沒做到：'+a.no.map(function(i){return a.p.checks[i]}).filter(Boolean).map(function(t){return'「'+t.replace(/\*\*/g,'')+'」'}).join(''):'')}
function accT(a){return S.skills[a.k]+' '+a.p+'%'}
function wkText(d){var L=[];
  L.push('【'+S.name+'・週報】'+nick()+'｜第 '+d.w.n+' 週（共 '+d.w.t+' 週）｜'+iso());
  L.push(lampT(d).split('：')[0]+(d.red.length+d.yel.length?'：'+d.red.concat(d.yel).map(function(x){return x.t.replace('你勾了想','想')}).join('；'):'：照計畫走'));
  L.push('最近 7 天：讀了 '+d.days+' 天、約 '+d.min+' 分鐘（計畫一週 '+st.plan.days+' 天）');
  L.push('整份計畫：完成 '+d.p.pct+'%（照計畫今天約 '+d.exp+'%）');
  if(toeic){if(d.acc.length)L.push('題型答對率（最近 20 題內）：'+d.acc.map(accT).join('、'))}
  else{var lr=d.acc.filter(function(a){return!KN[a.k]}),ws=d.acc.filter(function(a){return KN[a.k]});
    if(lr.length)L.push('聽力、閱讀答對率（最近 20 題內）：'+lr.map(accT).join('、'));
    if(ws.length)L.push('寫作、口說觀念題答對率：'+ws.map(accT).join('、')+'（是選擇題，不代表寫作和口說的程度）');
    d.pr.forEach(function(x){L.push(pdT(x))})}
  if(d.chk.length)L.push('檢核：'+d.chk.map(function(c){return'第 '+c.x+' 關 '+c.s+'%（做了 '+c.n+' 次）'}).join('、'));
  if(d.mock)L.push('最近一次模考（'+md2(d.mock.d)+'）：'+(toeic?S.fields.map(function(f){return(f.k==='L'?'聽力':'閱讀')+'答對 '+(d.mock[f.k]===undefined?'－':d.mock[f.k])+' 題'}).join('、'):S.fields.map(function(f){return S.skills[f.k]+' '+(d.mock[f.k]===undefined?'－':d.mock[f.k])}).join('、')+'（學員自己填的級分；寫作和口說是自評）'));
  if(d.les.length)L.push('錯題最多的課：'+d.les.map(function(x){return'第 '+x.l.n+' 課 '+x.l.title+'（'+x.n+' 題）'}).join('、'));
  d.rep.forEach(function(r,i){L.push('一直錯的題目 '+(i+1)+'：'+repT(r))});
  if(d.exam>=0)L.push('離考試：'+d.exam+' 天');
  L.push('我想問：'+(st.rep.q.trim()||'（沒有）'));
  L.push('用 AI 助理整理：'+(st.rep.ai?'可以':'不要，請 Gary 教練自己看'));
  L.push('',wkCode(d));return L.join('\n')}
function repT(r){var x=Q[r.id],q=x.q;return(q.q||(x.s.say&&x.s.say.length?S.skills[q.sk]+' '+x.s.say[0].t:S.skills[q.sk]+'（聽力題）')).split('\n')[0]+(lesOf(r.id)?'（第 '+lesOf(r.id).n+' 課）':'')+'｜我選 '+r.a+'｜正解 '+r.k}
/* 信件網址太長，有些電腦會打不開信箱，所以控制在 1,950 字元內；放不下就請學員貼上已複製的完整週報 */
function wkMail(d){var sub='週報 第 '+d.w.n+' 週｜'+nick()+'｜'+(st.rep.ai?WK.ok:WK.no),q='我想問：'+(st.rep.q.trim()||'（沒有）'),c='\n\n（下面這行是給 Gary 教練看的整理，請不要刪）\n'+wkCode(d),u;
  for(var n=Math.min(2,d.rep.length);n>=0;n--){u=mailto(sub,q+d.rep.slice(0,n).map(function(r){return'\n一直錯：'+repT(r)}).join('')+c);if(u.length<=1950)return u}
  return mailto(sub,'（完整週報已經複製好，請長按這裡貼上）'+c)}
function copyT(t,ok){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';document.body.appendChild(a);a.focus();a.select();var y=false;try{y=document.execCommand('copy')}catch(e){}a.remove();
  if(y){ok(true);return}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){ok(true)},function(){ok(false)});else ok(false)}
/* 雅思作文：一次一篇，和週報分開寄、分開同意 */
function essays(){return toeic?[]:prod('W').dn.filter(function(x){return x.w>=20}).reverse()}
function esText(x){var p=x.p,c=p.chart,L=['【'+S.name+'・作文】'+nick()+'｜第 '+x.l.n+' 課 '+p.title+'｜'+iso(),'題目：',p.prompt.replace(/\*\*/g,'')];
  if(c)L.push('圖表資料：'+c.title+(c.unit?'（'+c.unit+'）':''),c.steps?c.steps.map(function(s,i){return(i+1)+'. '+s}).join('\n'):[c.cols].concat(c.rows).map(function(r){return r.join(' / ')}).join('\n'));
  L.push('字數：'+x.w+'（目標 '+p.min+'）','自我檢查：做到 '+(x.k===undefined?x.pct+'%':x.k+' / '+x.of)+(x.no.length?'，沒做到：'+x.no.map(function(i){return p.checks[i]}).filter(Boolean).map(function(t){return'「'+t.replace(/\*\*/g,'')+'」'}).join(''):''),'最想請教練看：'+((st.rep.wq||'').trim()||'（沒有特別指定）'),'用 AI 助理先讀這篇：'+(st.rep.wai?'可以':'不要，請 Gary 教練自己看'),'','----- 作文開始 -----',st.text[x.l.id].trim(),'----- 作文結束 -----','',esCode(x));return L.join('\n')}
function esCode(x){return'#IELTSESSAY v1 | site='+S.id.replace(/\D/g,'')+' | date='+iso()+' | wk='+weekNo().n+' | les=L'+x.l.n+' | task='+(x.p.chart?'1':x.p.min>=250||/Task 2/.test(x.p.title+x.l.part)?'2':'other')+' | words='+x.w+'/'+x.p.min+' | self='+(x.k===undefined?x.pct+'%':x.k+'of'+x.of)+' | ai='+(st.rep.wai?'yes':'no')}
function esMail(x){var sub='作文 第 '+weekNo().n+' 週｜'+nick()+'｜'+(st.rep.wai?WK.ok:WK.no),u=mailto(sub,esText(x));return u.length<=1950?u:mailto(sub,'（作文已經複製好，請長按這裡貼上，蓋掉這一行）\n\n'+esCode(x))}
function essayCard(){var es=essays();if(toeic||!es.length)return'';if(!es.some(function(x){return x.l.id===st.rep.w})){st.rep.w=es[0].l.id;st.rep.wai=0}
  return'<div class="card wkf" id="ec"><h2>請教練看一篇寫作</h2><p>作文和週報分開寄。挑一篇你最想弄懂的就好，教練不會每一篇都批改。</p><label><b>哪一篇</b><br><select id="es">'+es.map(function(x){return'<option value="'+x.l.id+'"'+(x.l.id===st.rep.w?' selected':'')+'>第 '+x.l.n+' 課　'+esc(x.p.title)+'（'+x.w+' 字）</option>'}).join('')+'</select></label><label><b>最想請教練看哪裡（可以空白）</b><br><input type="text" id="eq" maxlength="60" autocomplete="off" placeholder="例如：第二段的例子夠不夠" value="'+esc(st.rep.wq||'')+'"></label><div class="chk"><label><input type="checkbox" id="ea"'+(st.rep.wai?' checked':'')+'><span>可以讓 AI 助理 Muse 先讀這一篇，整理重點給 Gary 教練。不勾，就只有教練會讀。</span></label></div><div class="row"><a class="btn" id="em" href="#">用 Email 寄這篇作文</a>'+(navigator.share?'<button type="button" class="btn g" id="er">分享到其他 App</button>':'')+'<button type="button" class="btn g" id="ec2">複製作文</button></div><p class="sub">作文比較長時，信裡只會有一行提示。整篇已經幫你複製好，長按貼上再寄出。</p><details><summary>寄出去的作文長這樣</summary><div class="wkt" id="ep"></div></details></div>'}
function bindEssay(){var c=$('#ec',app);if(!c)return;var cur=function(){return essays().filter(function(x){return x.l.id===st.rep.w})[0]};
  function up(){st.rep.wq=$('#eq',c).value;st.rep.wai=$('#ea',c).checked?1:0;save();$('#ep',c).textContent=esText(cur());$('#em',c).href=esMail(cur())}
  $('#es',c).onchange=function(){st.rep.w=this.value;$('#ea',c).checked=false;up()};$('#eq',c).oninput=up;$('#ea',c).onchange=up;
  var nk=$('#nk',app),f=nk.oninput;nk.oninput=function(){f();up()};
  $('#em',c).onclick=function(){copyT(esText(cur()),function(){})};
  $('#ec2',c).onclick=function(){copyT(esText(cur()),function(ok){if(!ok)$('details',c).open=true;toast(ok?'整篇作文複製好了，貼到信裡就能寄。':'請打開下面的內容，長按自行複製。')})};
  var er=$('#er',c);if(er)er.onclick=function(){navigator.share({text:esText(cur())}).then(function(){},function(){})};up()}
function weekly(){if(st.rep.sent&&gap(st.rep.sent,iso())>=5&&(st.rep.q||st.rep.ask)){st.rep.q='';st.rep.ask=0;save()}
  var d=wkData(),n=Object.keys(st.done).length;
  if(!n){page('<h2 class="vt">週報</h2><div class="card"><p>先做起點測驗和第一課，這裡就會整理出你的第一份週報。</p><div class="row"><a class="btn" href="#/today">回到今天的任務</a></div></div>');return}
  page('<h2 class="vt">第 '+d.w.n+' 週週報</h2><p class="sub">這一頁只在你的裝置上計算，沒有傳給任何人。</p><div class="card"><div id="lamp"></div><div class="nums"><div><b>'+d.days+' / '+st.plan.days+'</b>最近 7 天讀了幾天</div><div><b>'+d.min+'</b>最近 7 天分鐘數（前 7 天 '+d.min0+'）</div><div><b>'+d.p.pct+'%</b>整份計畫，照計畫約 '+d.exp+'%</div></div></div>'+
  (d.acc.length?'<div class="card"><h2>'+(toeic?'各題型答對率':'選擇題和填空題答對率')+'</h2>'+d.acc.map(function(a){return'<div class="sk"><span>'+esc(S.skills[a.k])+(!toeic&&KN[a.k]?'觀念':'')+'</span><span class="m"><i style="width:'+a.p+'%"></i></span><span>'+a.p+'%（'+a.n+' 題）</span></div>'}).join('')+'<p class="sub">每一種最多看最近 20 題，不含起點測驗。題數少的時候，數字會跳得比較大。'+(toeic?'':'寫作和口說這裡只算觀念題，不代表你實際寫和說的程度。')+'</p></div>':'')+
  (toeic?'':'<div class="card"><h2>動筆和開口</h2>'+d.pr.map(function(x){return'<p>'+esc(pdT(x))+'</p>'}).join('')+'<p class="sub">網站會數字數、計時間，但不替寫作和口說打分數。自我檢查是你自己對照範例的結果。</p></div>')+
  '<div class="card wkf"><h2>要寄給 Gary 教練嗎？</h2><label><b>怎麼稱呼你</b><br><input type="text" id="nk" maxlength="12" autocomplete="off" placeholder="暱稱或代號，不要寫全名" value="'+esc(st.name)+'"></label><label><b>這週想問什麼（可以空白）</b><br><textarea id="qq" maxlength="300" placeholder="'+(toeic?'例如：Part 2 聽到 Why 開頭就慌':'例如：Task 2 寫到第二段就沒東西寫')+'">'+esc(st.rep.q)+'</textarea></label><div class="chk"><label><input type="checkbox" id="ask"'+(st.rep.ask?' checked':'')+'><span>這週我卡住了，想和 Gary 教練談。</span></label><label><input type="checkbox" id="ai"'+(st.rep.ai?' checked':'')+'><span>可以用 AI 助理整理我的週報。Gary 教練用的是 Meta 的 Muse，它會讀到週報內容。不勾，就由教練自己看。</span></label></div><div class="row"><a class="btn" id="ml" href="#">用 Email 寄給 Gary 教練</a>'+(navigator.share?'<button type="button" class="btn g" id="sr">分享到其他 App</button>':'')+'<button type="button" class="btn g" id="cp">複製週報</button></div><p class="sub">Email 會打開你的信箱，由你自己按寄出。沒有跳出信箱時，先按「複製週報」，再貼到信裡寄到 '+MAIL+'。</p></div>'+essayCard()+
  '<div class="card"><details><summary>寄出去的內容長這樣</summary><div class="wkt" id="pv"></div></details><p class="sub">週報裡沒有你的 Email、電話或帳號。最後一行英文代碼和上面的內容相同，方便整理。<a href="'+WK.plan+'">陪跑計畫怎麼進行</a>｜<a href="/privacy/">資料使用說明</a></p></div>');
  function lamp(){var a=d.red.concat(d.yel);$('#lamp',app).innerHTML='<div class="lamp '+{RED:'r',YELLOW:'y',GREEN:''}[d.light]+'"><i aria-hidden="true"></i><div><b>'+esc(lampT(d))+'</b>'+(a.length?'<ul>'+a.map(function(x){return'<li>'+esc(x.t)+(x.d?'。'+esc(x.d):'')+'</li>'}).join('')+'</ul>':'')+'</div></div>'+(d.les.length?'<p class="sub">錯題比較多的課：'+d.les.map(function(x){return'<a href="#/learn/'+x.l.id+'">第 '+x.l.n+' 課 '+esc(x.l.title)+'</a>'}).join('、')+'</p>':'')}
  function upd(){st.name=$('#nk',app).value;st.rep.q=$('#qq',app).value;st.rep.ask=$('#ask',app).checked?1:0;st.rep.ai=$('#ai',app).checked?1:0;save();d=wkData();lamp();$('#pv',app).textContent=wkText(d);$('#ml',app).href=wkMail(d)}
  ['nk','qq'].forEach(function(i){$('#'+i,app).oninput=upd});['ask','ai'].forEach(function(i){$('#'+i,app).onchange=upd});upd();bindEssay();
  function sent(){st.rep.sent=iso();save()}
  $('#ml',app).onclick=function(){copyT(wkText(d),function(){});sent()};
  $('#cp',app).onclick=function(){copyT(wkText(d),function(ok){if(ok)sent();else $('details',app).open=true;toast(ok?'複製好了，貼到信裡就能寄。':'請打開下面的內容，長按自行複製。')})};
  var sr=$('#sr',app);if(sr)sr.onclick=function(){navigator.share({text:wkText(d)}).then(sent,function(){})}}

function dl(n,t,m){var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:m+';charset=utf-8'}));a.download=n;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)}

/* ---------- 路由 ---------- */
function route(){clr();stop();var h=location.hash.replace(/^#\/?/,'').split('/'),v=h[0]||'today',a=h[1];
  if(!st.plan&&v!=='today'){location.replace('#/today');if(v)setup();return}
  mark();$$('nav.tabs a').forEach(function(x){var on=x.getAttribute('href')==='#/'+({today:'today',plan:'today',start:'today',map:'map',learn:'map',drill:'map',produce:'map',check:'map',mock:'mock'}[v]||'log');x.classList.toggle('on',on);if(on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current')});
  ({today:today,plan:function(){setup(true)},map:map,learn:learn,drill:drill,produce:produce,check:check,start:start,cards:cards,wrong:function(){wrong()},mix:mix,shadow:shadow,mock:mock,log:report,week:weekly}[v]||today)(a);
  document.body.classList.toggle('sub',v!=='today');if(st.plan)top0()}
window.addEventListener('hashchange',route);
window.addEventListener('storage',function(e){if(e.key===KEY&&!st.run)st=read()});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&st.plan&&st.today&&st.today.d!==iso()&&/^(#\/today)?$/.test(location.hash))route()});
mark();if(location.hash||st.plan)route();else today();
window.__coach={get st(){return st},BL:BL,CORE:CORE,Q:Q,norm:norm,right:right,est:est,week:function(){return wkData()},weekText:function(){return wkText(wkData())},weekCode:function(){return wkCode(wkData())},essay:function(id){st.rep.w=id;return esText(essays().filter(function(x){return x.l.id===id})[0])}};
})();
