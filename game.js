(() => {
'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const {cast,portraits,dates,endings,gallery,bio,entries,after,musicIds,build,playerStats}=window.Novel;
const art=id=>'assets/'+id+'.webp';
const paths={
  leaf:'M5 3h14v18l-7-5-7 5ZM9 8h6',music:'M9 17V5l11-2v12M9 8l11-2M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0M20 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0',person:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0Z',
  play:'M6 4L20 12L6 20Z',arrow:'M8 5l7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
  heart:'M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3C22 14 15 18 12 21Z',
  book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5Q18 3 12 6v14',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',
  image:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM3 17l5-5 4 4 4-5 5 6M10 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  full:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  gear:'M19 12a7 7 0 1 0 0 .1M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
  sound:'M2 9h4l5-4v14l-5-4H2ZM15 8q4 4 0 8m3-11q7 7 0 14',
  mute:'M2 9h4l5-4v14l-5-4H2Zm13 0 6 6m0-6-6 6',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.83c-1 .5-1 1-1 2M12 17h.01',
  menu:'M4 6h16M4 12h16M4 18h16', log:'M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1',
  skip:'M3 5v14l9-7Zm9 0v14l9-7Z',save:'M4 3h13l4 4v14H3V3ZM7 3v6h9V3M7 21v-8h10v8',
  eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  close:'M5 5l14 14M19 5 5 19',home:'M2 11l10-9 10 9m-17-3v13h5v-7h4v7h5V8',
  lock:'M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3',redo:'M4 5v6h6M4 11a8.5 8.5 0 1 1 1 6'
};
const svg=id=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[id]+'"/></svg>';
const icon=id=>'<i data-icon="'+id+'">'+svg(id)+'</i>';
all('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
const btn=(action,label,ico='',cls='')=>'<button class="'+cls+'" data-action="'+action+'">'+(ico?icon(ico):'')+label+'</button>';
const pad=i=>String(i).padStart(2,'0');
const play=$('#play'), home=$('#home'), modal=$('#modal'), text=$('#text'), choices=$('#choices'), contents=$('#contents');
const page=()=>pages[state.i];
let state=null,pages=[],run='',timer,typing,toastTimer,typed=true,fullText='',lastBG='',slide=0,dialog='',sub='',before='',pending;
const isFinal=p=>p?.end!=null||!!p?.finish;
// 沿用现场版存档，完整版、展台和手账的自动进度各自独立。
const storageKey='gal.vote11.visit.v1',defaults={speed:0,delay:1750,size:1,volume:.42,muted:true,motion:true};
const visitIntro={
  0:'明早我得上台讲小组海报，标题还没定。今晚我连吃什么都问了 AI 学姐 DeepSeek。她递来一张便签：“这回，你想怎么写？”',
  2:'全组投票请来的赛文，正拿着周航做的纸样站在门口。AI 学姐 Gemini 刚说：“海报太挤了，要不删掉赛文？”',
  5:'前五次我都听了 AI 的，连周航的语音都没听完。老师问：“有没有哪次，你没采纳 AI 的建议？”我手里是 GPT 写的提词条。'
};
function beginVisit(){
  const m=new URLSearchParams(location.search).get('m');
  if(m==='home'){resetHome();return}
  // 易拉宝的固定码原来带 ?m=3。旧码、站点首页和完整版链接都进完整主线。
  // 只有主动指定课堂选段时才补齐前面的答案。
  if(m!=='1'&&m!=='5'&&m!=='demo'){
    const s=book.auto;
    if(s&&!s.quick&&!s.excerpt&&(s.side??-1)===-1&&Number.isInteger(s.i)&&s.i>0&&Array.isArray(s.path)){
      const current=build(s.path,false)[s.i];
      if(current&&current.turn===s.path.length&&!isFinal(current)){
        start(false,s);
        return;
      }
    }
    start(false);
    return;
  }
  const first=m==='1'?5:m==='5'?0:2;
  const path=Array(first).fill(0),story=build(path,true),i=story.length-1;
  if(!story[i]?.choices||story[i].turn!==first){resetHome();return}
  start(true,{i,path,quick:true,side:-1,excerpt:true,live:first});
}
function visitNote(){
  if(!state||state.live==null||state.path.slice(0,state.live).some(Boolean))return '';
  const note=state.live===5?'从老师提问开始，前五题已选第一项。':state.live===2?'从海报改稿开始，前两题已选第一项。':'从海报标题开始，六次选择都由你决定。';
  return '<p class="note">'+note+' 点画面读下一句。菜单里的「标题画面」可以打开完整游戏。</p>';
}
const storyRev=2;
const isMe=who=>who.split(' · ')[0]==='我';
function speakerKind(who){
  const name=who.split(' · ')[0];
  if(isMe(who))return 'player';
  if(cast.includes(name)||name==='女声'||name==='林悦')return 'girl';
  if(!name||name==='系统')return 'narrator';
  if(['周航','室友','学长','老师','电话那端','通话字幕','值班同学','老板','打印店老板','场务','器材室老师','摊主','同学','组员'].includes(name))return 'other';
  return 'guest';
}
const attribution=who=>'<b data-kind="'+speakerKind(who)+'">'+who+'</b>　';
let book={slots:[],ends:{},images:{title:1},letters:{},prefs:{...defaults},auto:null,quick:null,sideAuto:null,gifts:{}},persist=true;
// 直接打开大文件时，有些浏览器在刷新初期会暂时读不到本地数据。
// 仅在原文件、原标签页刷新且主存档没有进度时，才用这份临时副本。
const localFile=location.protocol==='file:';
const tabKey=storageKey+'.tab.'+location.pathname;
const hasProgress=x=>x&&(x.auto||x.quick||x.sideAuto||x.slots?.some(Boolean)||
  ['ends','gifts','letters'].some(k=>Object.keys(x[k]||{}).length));
let savedData=null,recovered=false;
try{
  savedData=JSON.parse(localStorage.getItem(storageKey)||'null');
}catch{persist=false}
if(localFile&&!hasProgress(savedData)&&performance.getEntriesByType('navigation')[0]?.type==='reload'){
  try{
    const backup=JSON.parse(sessionStorage.getItem(tabKey)||'null');
    if(hasProgress(backup)){savedData=backup;recovered=true}
  }catch{}
}
Object.assign(book,savedData||{});
book.prefs={...defaults,...book.prefs};
// 未带版本的存档按最初版读取。先还原原版页序，再取对应的新页码，避免新增的过场把选择错开。
function refreshSave(item){
  if(!item||item.rev>=storyRev)return item;
  const path=item.path,side=item.side??-1;
  if(!Array.isArray(path)||!Number.isInteger(item.i))return item;
  const list=build(path,!!item.quick,side);
  const p=list.filter(x=>x.since<=(item.rev??0))[item.i];
  if(!p||p.turn!==path.length)return item;
  return {...item,rev:storyRev,i:list.indexOf(p),route:p.route,promise:p.promise,
    title:p.chapter,time:p.time,bg:p.bg,who:p.who,line:p.line};
}
for(const k of ['auto','quick','sideAuto'])book[k]=refreshSave(book[k]);
for(const list of [book.slots,book.ends,book.letters,book.gifts]){
  for(const k of Object.keys(list))list[k]=refreshSave(list[k]);
}
const pref=book.prefs;
function write(){
  const data=JSON.stringify(book);
  if(localFile)try{sessionStorage.setItem(tabKey,data)}catch{}
  try{localStorage.setItem(storageKey,data)}catch{persist=false}
}
if(recovered)write();
else if(localFile&&hasProgress(savedData))try{sessionStorage.setItem(tabKey,JSON.stringify(book))}catch{}
let pendingAutoSave=false;
// 一次操作内连续推进多句时，只写入最新的整份进度。手动存档仍立即写入。
function saveProgress(){
  if(pendingAutoSave)return;
  pendingAutoSave=true;
  queueMicrotask(()=>{pendingAutoSave=false;write()});
}
function toast(msg){
  const node=$('#toast');node.textContent=msg;node.hidden=false;
  if(modal.open)modal.append(node);else document.body.append(node);
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.hidden=true,1850);
}
function apply(){
  Score.volume(pref.muted?0:pref.volume);
  document.documentElement.style.setProperty('--txt',pref.size);
  document.body.classList.toggle('still',!pref.motion);
  $('.sound').innerHTML=icon(pref.muted||!pref.volume?'mute':'sound');
  $('.sound').title=pref.muted||!pref.volume?'开启声音':'静音';
}
apply();
if(!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen)all('.full').forEach(x=>x.hidden=true);
for(let i=0;i<24;i++){
  let r=Math.random,s=document.createElement('i');
  s.style.cssText='--x:'+r()*115+'%;--w:'+(6+r()*14)+'px;--d:-'+r()*18+'s;--t:'+(8+r()*13)+'s;--o:'+(r()*.45+.32);
  $('#petals').append(s);
}
for(const t of ['pointerdown','keydown','click'])document.addEventListener(t,()=>Score.unlock(),{capture:true,once:true});
function clear(){clearTimeout(timer);clearTimeout(typing)}
function mode(m=''){
  clearTimeout(timer);run=m;
  for(const n of ['auto','skip']){$('#'+n).classList.toggle('active',run===n);$('#'+n).setAttribute('aria-pressed',String(run===n))}
  play.classList.toggle('fast',m==='skip');
}
function schedule(){
  clearTimeout(timer);
  if(!run||!state||modal.open||document.hidden||play.classList.contains('clean'))return;
  const p=page();if(p.choices||isFinal(p)||p.reveal)return;
  timer=setTimeout(()=>advance(true),run==='skip'?110:Math.max(1150,+pref.delay+p.line.length*61));
}
function preload(id){if(id){const im=new Image();im.src=art(id)}}
// 横向位置取原画的百分比。窄屏以脸为中心，合影保留完整画面。
const focus={p40:51,p41:52,m62:50,k00:47,k01:37,k10:53,k11:50,k20:50,k21:50,k30:50,k31:48,k40:52,k41:53,k50:55,k51:49,k60:51,k61:61,p00:44,p01:45,p10:65,p11:50,p20:43,p21:48,p30:46,p31:52,w00:64,w01:61,w10:52,w11:58,w20:44,w21:51,w30:44,w31:52,w40:47,w41:48,w50:42,w51:36,rice:67,deep:61,gem:54,dou:54,gpt:50,seven:49,stamp:55,redhand:54,claude:55,oops:53,hush:49,repair:62,handback:48,applause:56,card:50,catch:44,desk:50,m00:66,m01:65,m02:58,m10:54,m12:60,m20:51,m21:50,m31:42,m32:49,m40:53,m42:53,m50:60,m51:42,m52:30,d0:54,d1:55,d2:50,d3:44,d4:36,d5:41,e00:52,e01:56,e10:49,e11:56,e20:52,e21:50,e30:48,e31:49,e40:46,e41:53,e50:42,e51:48};
function refocus(im){
  if(!im)return;
  const extra=im.naturalWidth*im.clientHeight/im.naturalHeight-im.clientWidth;
  const subject=focus[im.dataset.id]||50;
  const value=extra>0?Math.max(0,Math.min(100,subject+(subject-50)*im.clientWidth/extra)):50;
  im.style.setProperty('--focus',value+'%');
}
if(window.ResizeObserver)new ResizeObserver(()=>refocus($('#visuals img:last-child'))).observe($('#visuals'));
else window.addEventListener('resize',()=>refocus($('#visuals img:last-child')));
const wideFrames=new Set(['tug','paper','pitch','catch','m11','m22','m30','m41','m52','m60','m61','e40','e41','mike','repair','p21','w00','w20','p00','k41']);
let paintId=0;
function picture(id){
  if(id===lastBG)return;
  lastBG=id;
  const wrap=$('#visuals'),im=new Image();
  const seq=++paintId;im.alt=gallery[id];im.decoding='async';im.dataset.id=id;
  im.onload=()=>{
    if(lastBG!==id||seq!==paintId)return;
    wrap.classList.toggle('wide-frame',wideFrames.has(id));
    wrap.style.setProperty('--echo','url("'+im.src+'")');
    wrap.append(im);refocus(im);
    setTimeout(()=>{if(im.isConnected)while(im.previousSibling)im.previousSibling.remove()},440);
  };
  im.onerror=()=>{if(lastBG===id)toast('画面加载失败，请检查游戏素材是否齐全')};
  im.src=art(id);
}
function snapshot(){
  const p=page();
  return {...state,rev:storyRev,route:p.route,promise:p.promise,path:state.path.slice(0,p.turn),stamp:Date.now(),title:p.chapter,time:p.time,bg:p.bg,who:p.who,line:p.line};
}
function resetHome(){
  const logo=$('.logo');if(!logo.hasAttribute('src'))logo.src=logo.dataset.src;
  clear();mode();close();state=null;pages=[];play.hidden=true;home.hidden=false;
  lastBG='';paintId++;$('#visuals').replaceChildren();$('#visuals').removeAttribute('style');Score.play('spring');
  const any=book.auto||book.quick||book.sideAuto||book.slots.some(Boolean);
  $('#journalCount').textContent=Object.keys(book.gifts).length || '';
  $('#resume').disabled=!any;
  $('#resume').title=any?'打开自动与手动存档':'暂无存档';
  preload('desk');
}
function start(quick=false,save=null,side=-1){
  const s=save?{quick:!!save.quick,i:save.i,path:[...save.path],side:save.side??-1,excerpt:!!save.excerpt,live:save.live??null}:{quick,side,i:0,path:[],excerpt:false};
  const p=build(s.path,s.quick,s.side);
  if(!p[s.i]){toast('这份存档来自其他版本，暂时无法读取。');return}
  close();clear();mode();state=s;pages=p;play.hidden=false;home.hidden=true;
  play.className='';render(true);
  if(!persist)toast('浏览器限制了本地存档，本次进度仅在页面内保留');
}
function jump(i){
  if(!state||!pages[i])return;
  close();mode();state.i=i;state.path=state.path.slice(0,page().turn);pages=build(state.path,state.quick,state.side);render(true);
}
function choose(k){
  if(!state||!page().choices?.[k])return;
  Score.fx('choice');mode();
  state.path=state.path.slice(0,page().turn).concat(k);
  pages=build(state.path,state.quick,state.side);state.i++;render();
}
function advance(automatic=false){
  if(!state||modal.open)return;
  if(play.classList.contains('clean')){play.classList.remove('clean');return}
  if(!automatic)mode();
  if(!typed){finish();return}
  const p=page();if(p.choices||isFinal(p)||!pages[state.i+1])return;
  if(!automatic)Score.fx('tap');
  state.i++;render();
}
function finish(){
  clearTimeout(typing);typed=true;
  text.textContent=fullText;$('#advance').hidden=!!page().choices;
  schedule();
}
function dialogue(line,instant){
  fullText=line;
  const node=$('#nameplate'),p=page(),c=cast.indexOf(p.who.split(' · ')[0]),kind=speakerKind(p.who);
  node.dataset.kind=kind;
  const shades=[['#80abff','#586ccd'],['#f89a6d','#ca6247'],['#ba95f3','#8473d9'],['#efb354','#d48029'],['#78c9cc','#388792'],['#ff7982','#c94160']];
  const colors=shades[c]||(kind==='player'?['#3481c7','#1c53ac']:p.who?['#b898d0','#805c9d']:['#f597b7','#d3699f']);
  node.textContent=p.who||'旁白';
  node.style.setProperty('--name1',colors[0]);node.style.setProperty('--name2',colors[1]);
  text.classList.toggle('narrate',!p.who);
  text.classList.toggle('player-line',kind==='player');
  text.textContent=line;fit();
  if(instant||!pref.speed||run==='skip'||p.choices){finish();return}
  typed=false;$('#advance').hidden=true;
  let n=0,parts=[...line];
  function next(){
    if(n>=parts.length){finish();return}
    text.textContent=parts.slice(0,++n).join('');
    typing=setTimeout(next,(pref.speed*(/[。？！…，]/.test(parts[n-1])?2:1)));
  }
  next();
}
// Fit the entire line before typing to avoid moving the toolbar or changing size mid-sentence.
function fit(){
  text.style.fontSize='';
  let em=parseFloat(getComputedStyle(text).fontSize);
  while(text.scrollHeight>text.clientHeight+2&&em>12)text.style.fontSize=(em-=.5)+'px';
  const chat=$('#beat .chatbox');
  if(chat){
    const history=[...chat.querySelectorAll('div:not(:last-child)')];
    history.forEach(msg=>msg.hidden=false);
    const top=$('.hud').getBoundingClientRect().bottom+8;
    for(const msg of history){
      if(chat.getBoundingClientRect().top>=top)break;
      msg.hidden=true;
    }
  }
}
window.addEventListener('resize',()=>{if(state&&play.clientHeight){let t=text.textContent;text.textContent=fullText;fit();text.textContent=t}});
const mainDay=p=>p.time<'18:00'||p.chapter.startsWith('后日谈')?'31':'30';
function render(restored=false){
  clear();
  const p=page(),prev=pages[state.i-1],end=isFinal(p);
  const inDate=p.choices?.length===6;
  if(end||p.choices||p.reveal)mode();
  play.classList.toggle('ending',end);
  play.classList.toggle('reveal',!!p.reveal);
  play.classList.remove('clean');
  play.dataset.scene=p.bg;
  play.classList.toggle('inbook',p.memory>=0);
  play.classList.toggle('deciding',!!p.choices);
  play.dataset.layout=p.choices?.length===2?(['m31','m51','d4','d5'].includes(p.bg)?'right':['m61','m60','mike'].includes(p.bg)?'middle':'left'):'';
  stageEffects(p,restored);
  picture(p.bg);Score.play(p.music);
  if(p.bg!==prev?.bg&&run!=='skip'){
    preload(pages.slice(state.i+1).find(v=>v.bg!==p.bg)?.bg);
    if(!restored&&!p.fx&&p.leaf==null&&!p.collect)Score.fx('page');
  }
  if(!restored&&(p.letter||p.who.includes('小组群'))&&run!=='skip')Score.fx('message');
  book.images[p.bg]=1;
  const shot=snapshot();
  if(!state.excerpt)book[state.side>=0?'sideAuto':state.quick?'quick':'auto']=shot;
  if(p.end!=null)book.ends[p.end]=shot;
  if(p.collect||p.finish)book.gifts[p.memory*2+p.gift]=shot;
  if(p.letter)book.letters[p.route*2+p.promise]=snapshot();
  saveProgress();
  $('#result').hidden=!end;
  $('#twist').hidden=!p.reveal;
  choices.hidden=!p.choices;choices.innerHTML='';
  typed=true;
  if(end){p.finish?memoResult(p):result(p);return}
  if(p.reveal){twist(p);return}
  $('#day').textContent=state.live!=null&&p.turn>=state.live&&p.choices?
    (p.turn-state.live+1)+' / '+(6-state.live):p.day?'DAY '+p.day:state.excerpt?'选段':state.quick?'展台版':'DAY '+mainDay(p);
  $('#time').textContent=p.time;
  $('#chapter').textContent=state.live!=null&&p.turn===state.live&&p.choices?
      ({0:'海报标题',2:'删掉赛文？',5:'老师追问'})[state.live]:p.chapter;
  $('#heart').textContent=p.memory>=0?'手账':p.heart+'%';
  $('.heart').setAttribute('aria-label',p.memory>=0?'手账与纪念物':'好感度与角色状态');
  $('.heart i').innerHTML=svg(p.memory>=0?'leaf':'heart');
  $('.meter em').style.width=p.heart+'%';
  const gain=p.heart-(prev?.heart||0),flash=$('#gain');
  flash.style.animation='none';flash.textContent='';
  if(gain>0&&!restored){
    Score.fx('heart');flash.textContent='+'+gain;
    void flash.offsetWidth;flash.style.animation='floatHeart 1.7s both';
  }
  $('.toolbar [data-action=back]').disabled=!state.i;
  $('#skip').disabled=$('#auto').disabled=!!p.choices;
  dialogue(p.choices&&p.turn===state.live&&!state.path.slice(0,state.live).some(Boolean)?visitIntro[state.live]:p.line,restored);
  if(p.choices){
    if(inDate)choices.innerHTML='<div class="dategrid">'+p.choices.map((s,i)=>'<button class="datepick" data-answer="'+i+'"><img src="'+art(portraits[i])+'" alt=""><span>'+s+'</span></button>').join('')+'</div>';
    else choices.innerHTML=p.choices.map((s,i)=>'<button class="choice" data-answer="'+i+'"><span class="num">0'+(i+1)+'</span>'+s+icon('heart')+'</button>').join('');
  }
}

// 只在故事页上方演出。它们不接管输入，也不需要用户真的等待。
function stageEffects(p,restored){
  const node=$('#beat');
  node.replaceChildren();
  if(run==='skip'||isFinal(p)||p.choices||p.reveal)return;
  if(p.fx&&!restored)Score.fx(p.fx);
  if(p.seal){
    node.innerHTML='<div class="inkseal"><small>英语角 · '+(p.bg==='d1'?'加时赛':'禁言游戏')+'</small><strong>禁言 60 秒</strong><span>本人签收　Claude</span></div>';
  }else if(p.collect){
    node.innerHTML='<div class="gained">'+icon('leaf')+' 收进手账　<b>'+entries[p.memory].items[p.gift]+'</b></div>';
    if(!restored)Score.fx('save');
  }else if(p.leaf!=null){
    const e=entries[p.leaf];
    node.innerHTML='<div class="turned"><small>DAY '+e.day+'　/　'+cast[p.leaf]+'</small><b>'+e.name+'</b></div>';
    if(!restored)Score.fx('page');
  }else if(p.voice||p.who.endsWith('语音')||p.line==='［语音 · 7″］'){
    const bars=[5,12,24,14,8,21,28,18,13,10,6,15,16,12,7,3,8,17,19,10,21,7,5,2];
    node.innerHTML='<div class="clip"><b>周航</b>'+icon('sound')+'<span>'+bars.map((n,i)=>'<i style="--amp:'+n+'px;--j:'+i+'"></i>').join('')+'</span><b>7″</b></div>';
  }else if(p.who.includes('小组群')){
    // 同在一个镜头内的最近三条小组信息。
    let chat=[];
    for(let i=state.i;i>=0&&chat.length<3;i--){
      const prev=pages[i];
      if(!prev.who.includes('小组群'))break;
      chat.unshift(prev);
    }
    node.innerHTML='<section class="chatbox"><b>海报互救小组　(10)</b>'+chat.map(x=>'<div class="'+(isMe(x.who)?'self':'')+'"><small>'+x.who.split(' ')[0]+'</small><p>'+x.line+'</p></div>').join('')+'</section>';
  }else if(p.who.endsWith('草稿')||p.who.includes('纸条')||p.who==='通话字幕'){
    const label=p.who.includes('纸条')?'Claude 的便签':p.who.includes('草稿')?'鱼老师的草稿':'通话转文字';
    node.innerHTML='<div class="scribble"><small>'+label+'</small><p>'+p.line+'</p></div>';
  }else if(p.fx==='shutter'){
    node.innerHTML='<div class="flashfilm"></div>';
  }else if(p.line.startsWith('服务器繁忙')){
    node.innerHTML='<div class="busyfish"><span>•••</span>　鱼老师正在用餐</div>';
  }
}
const whoBook=i=>cast[i]||'全员';
const collected=i=>[0,1].reduce((n,j)=>n+Number(!!book.gifts[i*2+j]),0);
const bonusReady=()=>!!book.ends[3];
function giftLabels(i,details=false){
  return entries[i].items.map((s,j)=>{
    const found=book.gifts[2*i+j],label=icon(found?'leaf':'lock')+(found?s:'待收集');
    if(found&&details)return '<button class="found" data-kept="'+(2*i+j)+'" title="翻开纪念物">'+label+icon('arrow')+'</button>';
    return '<span class="'+(found?'found':'emptygift')+'">'+label+'</span>';
  }).join('');
}
let keptFrom='';
function showKeep(id){
  if(!book.gifts[id])return;
  const i=Math.floor(id/2),j=id%2,e=entries[i];
  keptFrom=dialog;
  const content=window.Diary.keepsake[i][j].map(line=>{
    const a=line.indexOf('|');return '<p>'+(a<0?line:attribution(line.slice(0,a))+line.slice(a+1))+'</p>';
  }).join('');
  panel('kept',e.items[j],'<article class="paper"><img src="'+art('k'+i+j)+'" alt="'+e.items[j]+'"><small>DAY '+e.day+'　·　'+e.name+'</small>'+content+'<div class="row">'+btn('close','收好','leaf','pill main')+'</div></article>');
}
let listY=0, inStory=false, albumY=0;
function journal(){
  let str='<div class="counter"><span>任选一篇开始　·　每篇约 5 分钟</span><b>'+icon('leaf')+' '+Object.keys(book.gifts).length+' / 14</b></div>';
  str+='<div class="memoGrid">'+entries.map((e,i)=>{
    const locked=i===6&&!bonusReady();
    return '<button class="memoCard '+(i===6?'last':'')+'" data-entry="'+i+'"><div>'+
      (locked?'<div class="sealed">'+icon('lock')+'</div>':'<img style="--pos:'+(i===3?'58':50)+'%" src="'+art('m'+i+'0')+'" alt="">')+
      '<small>DAY '+e.day+'</small></div><section><span>'+whoBook(i)+'</span><h3>'+(locked?'未拆的信封':e.name)+'</h3><p>'+(locked?'达成「轮到我了」即可拆信。':e.hook)+'</p><div class="keeps">'+giftLabels(i)+'</div></section></button>';
  }).join('')+'</div>';
  panel('journal','三十日手账',str,'wide');
  contents.scrollTop=listY;
}
function entryPage(i,ingame=false){
  if(dialog==='journal')listY=contents.scrollTop;
  inStory=ingame;modal.dataset.person=i;
  const entry=entries[i],person=bio[i],locked=i===6&&!bonusReady();
  const profile=person?'<div class="profile"><h3>'+person[0]+'</h3><p>'+person[1]+'</p><small>'+person[2]+'</small></div>':'';
  const note=locked?'达成主线结局「轮到我了」，即可打开这篇合照番外。':entry.hook;
  let nav=ingame?btn('close','回到故事','play','pill main'):btn('booklist','查看全部','book','pill');
  const slot=book.sideAuto;
  if(!ingame&&!locked){
    if(slot&&slot.side===i&&slot.i>0&&!isFinal(build(slot.path,false,i)[slot.i]))nav+=btn('continuememo','接着读','play','pill');
    nav+='<button class="pill main" data-begin="'+i+'">'+icon('leaf')+(collected(i)?'重读这一页':'开始阅读')+'</button>';
  }
  panel('entry','DAY '+entry.day+'　'+whoBook(i),'<div class="memoPage">'+
    (locked?'':'<img src="'+art(i<6?portraits[i]:'m60')+'" alt="">')+
    profile+'<div class="memoText"><h3>'+(locked?'未拆的信封':entry.name)+'</h3><p>'+note+'</p><div class="keeps">'+giftLabels(i,true)+'</div></div></div><div class="row">'+nav+'</div>'+
    (!locked&&!ingame?'<p class="note centered">单篇阅读保留主线进度。每次带回一件纪念物，点亮后可翻看。</p>':''),'bookdetail');
}
function beginEntry(i){
  if(i===6&&!bonusReady())return;
  const slot=book.sideAuto;
  if(slot&&slot.i>0&&!isFinal(build(slot.path,false,slot.side)[slot.i])){
    const again=()=>start(false,null,i);
    confirmBox('这会替换「'+entries[slot.side].name+'」的手账自动存档。剧情和展台进度会保留。',again);
  }else start(false,null,i);
}
function memoResult(p){
  const e=entries[p.memory];
  $('#result').innerHTML='<div class="endcard"><small>DAY '+e.day+'　/　'+whoBook(p.memory)+'</small><h2>'+e.name+'</h2><p>已收进手账 · '+p.line+'</p><div class="keeps">'+giftLabels(p.memory,true)+'</div>'+
    '<div class="endbuttons">'+btn('journal','手账目录','leaf','pill main')+btn('rechoose','回到选择','redo','pill')+btn('home','标题画面','home','pill')+'</div></div>';
}
const tunes=[
  ['spring','明天见','标题画面','title'],['deep','鲸鱼又游了一圈','DeepSeek','rice'],
  ['claude','逗号留到明天','Claude','claude'],['gem','差一个角','Gemini','gem'],
  ['dou','夜班加两勺糖','豆奶龙','dou'],['gpt','月亮留白','GPT','gpt'],
  ['seven','试音，一二三','赛文','seven'],['night','未发送','夜晚','room'],
  ['error','自动选择','系统','card'],['dawn','轮到我了','清晨','hall']
];
let tune=0;
function musicRoom(){
  tune=Math.max(0,tunes.findIndex(t=>t[0]===(state?page().music:'spring')));
  panel('listen','音乐室','<div class="musicRoom"><section id="record"></section><div class="songlist">'+
    tunes.map((t,i)=>'<button data-tune="'+i+'"><small>'+pad(i+1)+'</small><b>'+t[1]+'</b><span>'+t[2]+'</span>'+icon('play')+'</button>').join('')+
    '</div></div><p class="note">选一首试听。关闭后会回到之前的乐曲。</p>');
  playTune(tune);
}
function playTune(i){
  const t=tunes[i];if(!t)return;
  tune=i;Score.play(t[0]);
  all('[data-tune]').forEach((n,j)=>n.classList.toggle('active',j===i));
  $('#record').innerHTML='<div><img src="'+art(t[3])+'" alt=""></div><small>TRACK '+pad(i+1)+'</small><b>'+t[1]+'</b>'+btn('listensound',pref.muted||!pref.volume?'开启声音':'静音',pref.muted||!pref.volume?'mute':'sound','pill');
}
function replayLetter(s){
  const replay=()=>start(false,s);
  if(book.auto?.i>0)confirmBox('重播会替换剧情自动存档，已收到的来信和手动存档会保留。',replay);else replay();
}

function stats(p){
  return '<div class="stats">'+playerStats(p).map(([name,value])=>
    '<div><span>'+name+'</span><div><s style="width:'+value+'%"></s></div><b>'+value+'%</b></div>'
  ).join('')+'</div>';
}
function twist(p){
  Score.fx('reveal');
  const sentence=p.heart===100?'恭喜你，成功攻略了所有 AI。<br>可是，下一句你想说什么？':'你照着她的答案念。<br>连“独立思考”四个字也是。';
  $('#twist').innerHTML='<div class="sys"><small>PLAYER LOG　 /　 DAY 31</small><div>昨晚，她替你准备了十种答法。</div><div>今天，老师只想听一个例子。</div><div>你把同一句话念了两遍。</div>'+stats(p)+'<div>攻略完成</div><h2>攻略对象　玩家本人</h2><p>'+sentence+'</p>'+btn('next','继续','play','pill')+'</div>';
}
function result(p){
  const [title,subtitle]=endings[p.end];
  $('#result').innerHTML='<div class="endcard"><small>ENDING　0'+(p.end+1)+'　/　04</small><h2>'+title+'</h2><p>'+subtitle+'</p>'+
    (p.route>=0?'<div class="stamp">'+icon('heart')+cast[p.route]+'　·　'+dates[p.route]+'</div>':'')+
    '<div class="endbuttons">'+btn('rechoose','回到选择','redo','pill main')+(p.end===3?btn('bonus','番外 · 第十一票','leaf','pill'):btn('gallery','回忆相册','image','pill'))+btn('home','标题画面','home','pill')+'</div></div>';
}
function close(){
  if(dialog==='listen')Score.play(state?page().music:'spring');
  if(modal.open)modal.close();
  modal.className='';dialog='';before='';contents.innerHTML='';
  const t=$('#toast');if(t){document.body.append(t);t.hidden=true}
}
function panel(key,title,body,style=''){
  if(state&&!typed)finish();
  mode();
  dialog=key;modal.className=style;
  $('#modtitle').textContent=title;contents.innerHTML=body;
  if(!modal.open)modal.showModal();
  contents.scrollTop=0;
  modal.querySelector('[data-action=close]').focus({preventScroll:true});
}
function leave(){
  if(dialog==='kept'&&keptFrom==='entry'){entryPage(+modal.dataset.person,inStory);return}
  if(dialog==='entry'&&!inStory){journal();return}
  if(dialog==='viewer'||dialog==='letter'){album();return}
  if(dialog==='confirm'&&before){let k=before;before='';if(k==='entry')entryPage(+modal.dataset.person);else if(k==='letter')album();else open(k);return}
  close();
}
function confirmBox(msg,fn){
  before=dialog;pending=fn;
  panel('confirm','请确认','<p>'+msg+'</p><div class="row">'+btn('close','取消','','pill')+btn('yes','确定','','pill main')+'</div>','small');
}
function saves(k){
  const isSave=k==='save';
  let s='<div class="save-list">';
  const slot=(item,id,label)=>{
    const clickable=isSave?id>=0:item;
    return '<button class="slot" '+(clickable?'data-slot="'+id+'"':'disabled')+'>'+(item?'<img src="'+art(item.bg)+'" alt="">':'<div class="empty">'+icon('save')+'</div>')+'<div><small>'+label+
    (item?'　'+new Date(item.stamp).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}):'')+'</small><b>'+
    (item?item.time+'　'+item.title:'空白存档')+'</b><span>'+(item?(item.quick?'展台 · ':item.side>=0?'手账 · ':'')+item.line:isSave?'在这里存档':'尚未保存')+'</span></div></button>';
  };
  if(!isSave)s+=slot(book.auto,-1,'剧情自动')+slot(book.quick,-2,'展台自动')+slot(book.sideAuto,-3,'手账自动');
  for(let i=0;i<9;i++)s+=slot(book.slots[i],i,'存档 '+pad(i+1));
  panel(k,isSave?'保存进度':'读取进度',s+'</div><p class="note">'+(persist?'剧情、展台和手账单篇各保留一份自动存档。进度只在当前浏览器有效。':'浏览器限制了存储，进度仅在本次打开期间有效。')+'</p>');
}
function slotAction(id){
  const item=id===-1?book.auto:id===-2?book.quick:id===-3?book.sideAuto:book.slots[id];
  if(dialog==='save'){
    const save=()=>{book.slots[id]=snapshot();write();close();Score.fx('save');toast('已保存到存档 '+pad(id+1))};
    if(item)confirmBox('覆盖第 '+pad(id+1)+' 个存档吗？',save);else save();
  }else if(item){
    if(state)confirmBox('读档后会从所选位置继续，当前自动进度可能被替换。',()=>start(item.quick,item));else start(item.quick,item);
  }
}
function log(){
  const list=pages.slice(0,state.i+1).map((p,i)=>{
    const picked=state.path[p.turn];
    return '<button data-jump="'+i+'" class="entry '+(p.choices?'decision':'')+'"><small data-kind="'+speakerKind(p.who)+'">DAY '+(p.day||mainDay(p))+'　'+p.time+'　'+(p.who||'旁白')+'</small><div>'+p.line+(p.choices&&picked!=null?'<b>▸ '+p.choices[picked]+'</b>':'')+'</div></button>';
  });
  panel('log','对话记录','<p class="note">点击一句对话可回到当时，重新选择。</p>'+list.join(''));
  contents.scrollTop=contents.scrollHeight;
}
const keys=Object.keys(gallery);
const albums=[['主线',k=>!/^[mdekw]\d/.test(k)],['手账',k=>/^m\d/.test(k)],['晚安',k=>/^[dw]\d/.test(k)],['后日谈',k=>/^e\d/.test(k)],['纪念物',k=>/^k\d/.test(k)]];
let shelf=0;
function hintFor(key){
  if(key.startsWith('m')&&/^m\d/.test(key))return key[1]==='6'?'第十一票':whoBook(+key[1])+' · 手账';
  if(/^[dw]\d/.test(key))return cast[+key[1]]+' · 晚安';
  if(/^k\d/.test(key))return whoBook(+key[1])+' · 纪念物';
  if(/^p\d/.test(key))return cast[+key[1]]+' · 选择 '+(+key[2]+1);
  if(/^e\d/.test(key))return cast[+key[1]]+' · 回信 '+(+key[2]+1);
  if(key==='handback')return '等一下';
  if(key==='applause')return '轮到我了';
  if(key==='corridor')return '自动续期';
  if(key==='repair')return '纸上的赛文';
  return '主线 · 待相遇';
}
function album(){
  const count=keys.filter(x=>book.images[x]).length;
  const tab=(id,name,n,total,sym)=>btn(id,name+' '+n+' / '+total,sym,'pill '+(sub===id?'main':''));
  let str='<div class="tabs">'+tab('art','插画',count,keys.length,'image')+tab('ends','结局',Object.keys(book.ends).length,4,'heart')+tab('letters','来信',Object.keys(book.letters).length,12,'book')+'</div>';
  if(sub==='letters'){
    str+='<p class="note">在完整版里，跟她说晚安，上台时选择自己回答。两种晚安各有一封回信。</p><div class="letters">'+cast.map((name,i)=>'<div><img src="'+art(portraits[i])+'" alt=""><section><b>'+name+'</b><div>'+[0,1].map(j=>{
      const id=2*i+j,s=book.letters[id];
      return s?'<button data-letter="'+id+'">'+icon('book')+'<span>'+after[i][j]+'</span></button>':'<button disabled>'+icon('lock')+'<span>未收到来信</span></button>';
    }).join('')+'</div></section></div>').join('')+'</div>';
  }else if(sub==='ends')str+='<div class="end-list">'+endings.map(([name,line,hint],i)=>{
    const unlocked=book.ends[i];
    return '<div><small>ENDING　0'+(i+1)+'</small><h3>'+(unlocked?name:icon('lock')+'　未解锁')+'</h3>'+(unlocked?'<p>'+line+'</p>'+btn('ending'+i,'重温结局','play','pill'):'<details><summary>查看线索</summary>'+hint+'</details>')+'</div>';
  }).join('')+'</div>';
  else {
    str+='<div class="shelves">'+albums.map(([title,filter],i)=>'<button class="'+(i===shelf?'active':'')+'" data-shelf="'+i+'">'+title+' <b>'+keys.filter(x=>filter(x)&&book.images[x]).length+'/'+keys.filter(filter).length+'</b></button>').join('')+'</div>';
    str+='<div class="album">'+keys.map((key,i)=>!albums[shelf][1](key)?'':book.images[key]?'<button data-img="'+i+'"><img loading="lazy" decoding="async" src="'+art(key)+'" alt=""><span>'+gallery[key]+'</span></button>':'<button disabled><div class="sealed">'+icon('lock')+'</div><span>'+hintFor(key)+'</span></button>').join('')+'</div>';
    if(!keys.some(x=>albums[shelf][1](x)&&book.images[x]))str+='<p class="note centered">['+['主线','手账','晚安','后日谈','纪念物'][shelf]+']  '+['从标题画面开始故事。','从「三十日手账」里挑一页阅读。','在完整版的 00:41 选一位角色。','在完整版跟她说晚安，在台上选择自己回答。','读完一页手账，看看最后留下的是哪件东西。'][shelf]+'</p>';
  }
  panel('gallery','回忆相册',str,'wide');
  contents.scrollTop=albumY;
}
function showImg(i,dir=1){
  if(dialog==='gallery')albumY=contents.scrollTop;
  const visible=keys.filter(k=>book.images[k]&&albums[shelf][1](k));
  if(!visible.length)return;
  let n=(i+keys.length)%keys.length;
  while(!visible.includes(keys[n]))n=(n+dir+keys.length)%keys.length;
  slide=n;
  const name=gallery[keys[n]],num=(visible.indexOf(keys[n])+1)+' / '+visible.length;
  const pic='<img draggable="false" alt="'+name+'" src="'+art(keys[n])+'">';
  panel('viewer',name,pic+'<div>'+btn('prevpic','上一张','back','pill')+'<small>'+num+'</small>'+btn('nextpic','下一张','arrow','pill')+'</div>','viewer');
  if(visible.length===1)all('.viewer #contents button').forEach(b=>b.hidden=true);
}
function options(){
  const range=(key,title,min,max,step,left,right)=>'<label class="range"><b>'+title+'</b><span>'+left+'</span><input type="range" data-range="'+key+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+pref[key]+'"><span>'+right+'</span></label>';
  panel('options','游戏设置',range('volume','音量',0,1,.02,'静音','大')+range('speed','文字间隔',0,75,1,'瞬显','慢')+range('delay','自动等待',500,4000,100,'短','长')+range('size','对话字号',.85,1.25,.05,'小','大')+
    '<div class="row">'+btn('mute',pref.muted?'开启声音':'静音',pref.muted?'mute':'sound','pill')+btn('motion',pref.motion?'关闭动效':'开启动效','','pill')+
    (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen?btn('full','全屏切换','full','pill'):'')+'</div><p class="sample">她说，“那我明天也有个十分钟可以等了。”</p>');
}
function open(key){
  switch(key){
    case 'options':options();break;
    case 'load':case 'save':saves(key);break;
    case 'gallery':album();break;
    case 'log':log();break;
    case 'status':{
      const p=page();
      if(p.memory>=0){entryPage(p.memory,true);break}
      panel('status','角色状态',visitNote()+'<div class="status-card"><small>PLAYER　01</small><h3>'+p.chapter+'</h3>'+stats(p)+'</div><p class="note">顺着学姐选，好感度涨得快。海报怎么改、周航的语音听不听、上台怎么答，都会影响结局。</p>','small');break;
    }
    case 'menu':panel('menu','暂停','<div class="menu-grid">'+[
      ['close','继续游戏','play'],['log','对话记录','log'],['save','保存进度','save'],['load','读取进度','book'],
      ['status','角色状态','heart'],['gallery','回忆相册','image'],['options','游戏设置','gear'],['help','玩法说明','help'],['home','标题画面','home']
    ].map(args=>btn(...args,'pill')).join('')+'</div>');break;
    case 'help':panel('help','玩法说明',(state?visitNote():excerptButtons())+'<div class="prose"><h3>明早九点，你来讲海报。</h3><p>你是负责排版和汇报的男生，蓝色的「我」就是你。同组的周航做纸模型。这所大学里，AI 也上课、跑社团、修学分。你们十个组员邀请了五位 AI 学姐和田径队的赛文学姐，给海报当模特。</p><p>点击画面读下一句。文字还没显示完时，先点一下就能看完这句。点右上角的心形可以查看状态。</p><p>「开始游戏」约 18–25 分钟。送印后，决定把最后一张嘉宾证送给谁。翻过手账，回到布展的夜里，当面跟她说晚安。上台时的选择会影响回信。</p><p>「展台速玩」约 4–6 分钟，保留海报的六次选择和四种结局。每次都会从头开始。点「继续游戏」可以接着上次的展台进度玩。</p><p>「三十日手账」可直接阅读六人的个人故事。读到结局「轮到我了」，还能解锁一篇合照番外。每篇有两件纪念物。第二次选择决定带回哪一件，点已收集的物品就能翻看。单篇阅读不覆盖主线。浏览器只在本机保存进度。</p><h3>想换个选项试试？</h3><p>打开「记录」回到任何一句，或在结局页用「回到选择」。自动播放和快进会停在选择与关键提示处。眼睛按钮可隐藏界面，再点画面即可恢复。相册里可用左右方向键或横滑切换同组插画。</p><p>空格或回车前进，← 回退，数字键选项，A 自动，S 快进，L 记录，H 隐藏，Esc 菜单。</p></div>');break;
    case 'about':panel('about','关于作品','<div class="prose"><h3>糟糕！我被 AI 娘包围了！ · 第十一票</h3><p>《文化素养》小组项目 · 以文化回应现实</p><p>我和周航是同组的两个男生。我排版，他做纸模型。十个人投出十一张赞成票，请田径队的赛文学姐和五位 AI 学姐一起拍海报。临交稿，摄影社的 Gemini 却说右下角太挤，建议把赛文删掉。</p><h3>科技与人文 · 青年成长与自我认识</h3><p>采纳建议，好感度涨得更快。有些事，这颗心没算进去。比如周航发来的七秒语音，我到底听完了没有。</p><p>你最近一次没听 AI 的建议，是为了什么？</p><h3>制作说明</h3><p>原案、角色组合与展示时间线来自小组初稿及讨论。剧本扩写、插画、配乐和程序使用生成式 AI 辅助制作。音乐由本机合成。</p><p>形象参考小组提供的图片和 ZipZipPipe 等创作者的公开二创设定，以及 AI Girls Atlas、ai-chan-sheets 的整理。豆奶龙和女性赛文沿用小组版本。图源索引与致谢见源码包内《角色考据与致谢》。</p></div>');break;
  }
}
function switchMode(k){
  if(!state||page().choices||isFinal(page())||page().reveal)return;
  mode(run===k?'':k);
  if(run==='skip'&&!typed)finish();else if(typed)schedule();
}
function toggleSound(){
  if(!pref.volume){pref.volume=.42;pref.muted=false}else pref.muted=!pref.muted;
  apply();write();if(dialog==='options')options();else if(dialog!=='listen')toast(pref.muted?'声音已关闭':'声音已开启');
}
async function fullscreen(){
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
    else await (document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement);
  }catch{toast('本浏览器暂不支持全屏')}
}
function excerptButtons(){
  return '<div class="excerpter"><h3>课堂选段</h3><p>你们全组投票请田径队的赛文学姐拍海报，周航还做了个纸模型。摄影社的 Gemini 看了排版，提议删掉赛文。</p><p>选「老师追问」时，你已经删掉了赛文。周航发来一条七秒的语音，你只听了个“喂”。GPT 还给你写了张救场的提词条。</p><p>两个选段都按第一项补齐之前的选择，不覆盖自动存档。</p><div class="row">'+btn('excerpt3','约三分钟 · 删掉赛文？','play','pill')+btn('excerpt1','约一分钟 · 老师追问','play','pill')+'</div></div>';
}
function excerpt(longer){
  const path=longer?[0,0]:[0,0,0,0,0];
  const pages=build(path,true);
  const i=pages.findIndex(p=>longer?p.bg==='gem':p.bg==='seven');
  start(true,{i,path,quick:true,side:-1,excerpt:true});
}
function action(k){
  if(k==='next'){advance();return}
  Score.fx('tap');
  switch(k){
    case 'new':case 'quick':{
      let q=k==='quick',slot=book[q?'quick':'auto'];
      if(!q&&slot&&slot.i>0&&build(slot.path,q)[slot.i]?.end==null)confirmBox('重新开始将替换完整版的自动存档。手动存档和已解锁的回忆会保留。',()=>start(q));
      else start(q);break;
    }
    case 'excerpt1':case 'excerpt3':excerpt(k==='excerpt3');break;
    case 'journal':listY=0;journal();break;
    case 'booklist':journal();break;
    case 'continuememo':if(book.sideAuto)start(false,book.sideAuto);break;
    case 'listen':musicRoom();break;
    case 'listensound':toggleSound();playTune(tune);break;
    case 'bonus':entryPage(6);break;
    case 'resume':saves('load');break;
    case 'home':resetHome();break;
    case 'auto':case 'skip':switchMode(k);break;
    case 'back':jump(state.i-1);break;
    case 'close':leave();break;
    case 'yes':pending?.();break;
    case 'prevpic':showImg(slide-1,-1);break;
    case 'nextpic':showImg(slide+1);break;
    case 'hide':mode();play.classList.toggle('clean');break;
    case 'full':fullscreen();break;
    case 'motion':pref.motion=!pref.motion;write();apply();options();break;
    case 'mute':case 'sound':toggleSound();break;
    case 'gallery':case 'art':case 'ends':case 'letters':
      albumY=0;if(k==='gallery')shelf=0;
      sub=k==='gallery'?'art':k;album();break;
    case 'rechoose':{
      const items=pages.map((p,i)=>p.choices&&(state.live==null||p.turn>=state.live||state.path.slice(0,state.live).some(Boolean))?'<button class="entry decision" data-jump="'+i+'"><small>DAY '+(p.day||mainDay(p))+'　'+p.time+'　'+p.chapter+'</small><div>'+p.choices[state.path[p.turn]]+'</div></button>':'');
      panel('branch','回到选择','<p class="note">选择一个时间点，试试另一句回答。</p>'+items.join(''));break;
    }
    default:if(k.startsWith('ending')){
      const s=book.ends[+k.slice(-1)],p=build(s.path,s.quick),idx=p.map(v=>!!v.choices).lastIndexOf(true)+1;
      const replay=()=>start(s.quick,{...s,i:idx});
      if(!s.excerpt&&book[s.quick?'quick':'auto']?.i>0)confirmBox('重温会替换对应模式的自动存档。手动存档仍会保留。',replay);else replay();
    }else open(k);
  }
}
document.addEventListener('click',e=>{
  const el=e.target.closest('button,[data-action]');if(!el||el.disabled)return;
  const d=el.dataset;
  if(d.action)action(d.action);
  else if(d.answer!=null)choose(+d.answer);
  else if(d.slot!=null)slotAction(+d.slot);
  else if(d.jump!=null)jump(+d.jump);
  else if(d.img!=null)showImg(+d.img);
  else if(d.shelf!=null){shelf=+d.shelf;albumY=0;album()}
  else if(d.kept!=null)showKeep(+d.kept);
  else if(d.entry!=null)entryPage(+d.entry);
  else if(d.begin!=null)beginEntry(+d.begin);
  else if(d.tune!=null)playTune(+d.tune);
  else if(d.recall!=null){const i=+d.recall;const s=book.letters[i];if(s)replayLetter(s)}
  else if(d.letter!=null){
    albumY=contents.scrollTop;
    const item=book.letters[+d.letter];
    const rows=build(item.path,false).slice(item.i).filter(x=>x.end==null);
    panel('letter','来自 '+cast[item.route]+' 的回信','<article class="paper"><img src="'+art('e'+item.route+item.promise)+'" alt="">'+rows.map(x=>'<p>'+(x.who?attribution(x.who):'')+x.line+'</p>').join('')+'<div class="row"><button class="pill main" data-recall="'+d.letter+'">'+icon('play')+'重播后日谈</button></div></article>');
  }
});
let touchStart=null;
modal.addEventListener('touchstart',e=>{
  touchStart=dialog==='viewer'&&e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null;
},{passive:true});
modal.addEventListener('touchend',e=>{
  if(!touchStart||dialog!=='viewer'||e.touches.length)return;
  const dx=e.changedTouches[0].clientX-touchStart[0],dy=e.changedTouches[0].clientY-touchStart[1];
  touchStart=null;
  if(Math.abs(dx)>54&&Math.abs(dx)>2*Math.abs(dy))action(dx<0?'nextpic':'prevpic');
},{passive:true});
modal.addEventListener('input',e=>{
  const k=e.target.dataset.range;if(!k)return;
  pref[k]=+e.target.value;if(k==='volume')pref.muted=false;
  apply();write();
  if(k==='size'&&state)fit();
});
modal.addEventListener('cancel',e=>{e.preventDefault();leave()});
modal.addEventListener('click',e=>{
  if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)leave()}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timer);else if(typed)schedule()});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  let key=e.key.toLowerCase();
  if(modal.open){if(dialog==='viewer'&&['arrowleft','arrowright'].includes(key))action(key==='arrowleft'?'prevpic':'nextpic');return}
  if(!state)return;
  if(play.classList.contains('clean')){action('hide');e.preventDefault();return}
  if([' ','enter'].includes(key)&&document.activeElement.matches('button:focus-visible')&&document.activeElement.offsetParent!==null)return;
  if(/^[1-6]$/.test(key)){choose(+key-1);return}
  const k=({' ':'next',enter:'next',arrowright:'next',arrowleft:'back',escape:'menu',l:'log',a:'auto',s:'skip',h:'hide'})[key];
  if(k&&!(isFinal(page())&&k!=='back'&&k!=='menu'&&k!=='log')){
    e.preventDefault();
    if(!e.repeat||k==='next'||k==='back')action(k);
  }
});
beginVisit();
})();
