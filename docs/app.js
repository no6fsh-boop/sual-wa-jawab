/* سؤال وجواب — منطق اللعبة والتحكم بالريموت */
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const ar=n=>Number(n).toLocaleString('ar-EG');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------------- data ---------------- */
const BANK={};
for(const c of ORDER){BANK[c]=[];
  (RAW[c]||[]).forEach(r=>BANK[c].push({l:r[0],q:r[1],a:r[2],w:r.slice(3,6)}));
  (IMG[c]||[]).forEach(r=>BANK[c].push({l:r[0],q:r[1],a:r[2],w:r[3],img:r[4]}));}
const CATS=ORDER.filter(c=>BANK[c].length>=6);
const TOTAL=CATS.reduce((n,c)=>n+BANK[c].length,0);
const COLORS=[['#ff6b35','#d94e1c'],['#16b3a6','#0e8a80'],['#ff5d8f','#d23e6e'],['#7b61ff','#5a40db']];
const ICONS=Object.keys(TEAM_ICONS);
const NAMES=['الصقور','النمور','النشامى','الفزعة','الذيابة','الأبطال','الدهاة','العباقرة','الطوفان','الكواسر','الشطّار','العيال','الأسود','الفهود','النجوم','الصاعقة','الملوك','الجوارح'];
const HELP={x2:'نقاط ×٢',hole:'الحفرة',swap:'غيّر السؤال',two:'جاوب جوابين',call:'اتصال بصديق',cut:'حذف خيارين'};
const HELPD={x2:'لو جاوبتوا صح تنضاعف نقاطكم',hole:'لو جاوبتوا صح، الفريق المتصدر من الباقين ينخصم منه نفس النقاط',swap:'يجيكم سؤال ثاني بنفس النقاط',two:'لكم محاولتين بدل وحدة',call:'٣٠ ثانية زيادة تتصلون فيها بصديق',cut:'يشيل خيارين غلط'};
const DARES=['قلّد صوت حيوان، والباقي يحزرون وش هو!','قل جملة «سؤال وجواب» بثلاث لهجات مختلفة','غنّ مقطع من أغنية كرتون زمان','امشِ مثل البطريق من طرف المجلس للطرف الثاني','تكلّم مثل مذيع الأخبار لمدة ٣٠ ثانية عن العشا','سوِّ القهوة للكل في الجلسة الجاية','قلّد شخصية كرتونية والكل يحزر مين','قل ٥ أمثال شعبية بدون ما توقف','اضحك ضحكة شرير لمدة ١٠ ثواني','ارسم أحد الحاضرين في ٣٠ ثانية وعرض الرسمة على الكل','قل نكتة، ولو ما ضحك أحد تقول وحدة ثانية','اذكر ١٠ دول تبدأ بحرف الألف في دقيقة','قلّد صوت معلّق كرة يوصف هدف','تكلّم بالفصحى فقط لمدة دقيقتين','اختر أحد الفريق الفائز وامدحه بقصيدة من بيتين'];
const SEC=60,STEAL=20,PTS=[200,400,600];

/* ---------------- settings & persistence ---------------- */
let SET=store.get('sj-settings',{theme:'dark',sound:true});
let SEEN=store.get('sj-seen',{});
let HIST=store.get('sj-history',[]);
let G=null;
const saveSet=()=>store.set('sj-settings',SET);
const saveSeen=()=>store.set('sj-seen',SEEN);
const saveG=()=>store.set('sj-game',G);
function applyTheme(){document.documentElement.setAttribute('data-theme',SET.theme)}
applyTheme();

/* ---------------- stage scaling ---------------- */
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);const st=$('stage');st.style.transform=`translate(${(innerWidth-1920*s)/2}px,${(innerHeight-1080*s)/2}px) scale(${s})`;const l=$('layer');l.style.width='1920px';l.style.height='1080px';l.style.transformOrigin='0 0';l.style.transform=st.style.transform;}
addEventListener('resize',fit);fit();

/* ---------------- sound (synthesised) ---------------- */
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,type='sine',v=.18,t0=0){if(!SET.sound)return;const c=ac();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.05)}
const SFX={
 move:()=>tone(660,.05,'triangle',.06),
 ok:()=>{tone(520,.08,'triangle',.12);tone(780,.1,'triangle',.1,.06)},
 correct:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.22,'triangle',.16,i*.09)),
 wrong:()=>{tone(220,.35,'sawtooth',.1);tone(180,.4,'sawtooth',.1,.15)},
 tick:()=>tone(1200,.04,'square',.05),
 open:()=>{tone(400,.08,'triangle',.1);tone(600,.12,'triangle',.1,.08)},
 win:()=>[523,659,784,659,784,1047,1047].forEach((f,i)=>tone(f,.3,'triangle',.16,i*.16)),
 jingle:()=>[392,523,659,784,1047].forEach((f,i)=>tone(f,.25,'triangle',.14,i*.1)),
 spin:()=>tone(900,.03,'square',.04)
};

/* ---------------- screens & focus (remote control) ---------------- */
let SCREEN='splash';
function show(id,focusSel){
  document.querySelectorAll('.screen').forEach(s=>s.classList.toggle('on',s.id===id));SCREEN=id;
  const init=SCR[id]&&SCR[id].enter;if(init)init();
  setTimeout(()=>focusFirst(focusSel),20);
}
function layerTop(){const l=$('layer').children;return l.length?l[l.length-1]:null}
function scope(){return layerTop()||$(SCREEN)}
function focusables(){return [...scope().querySelectorAll('.f')].filter(e=>!e.disabled&&e.offsetParent!==null&&getComputedStyle(e).visibility!=='hidden')}
function cur(){return scope().querySelector('.focus')}
function setFocus(e,silent){document.querySelectorAll('.focus').forEach(x=>x.classList.remove('focus'));if(e){e.classList.add('focus');if(!silent)SFX.move();}}
function focusFirst(sel){const s=scope();let e=sel&&s.querySelector(sel);if(!e||e.disabled)e=focusables()[0];setFocus(e,true)}
function move(dir){
  const list=focusables();let c=cur();if(!c||!list.includes(c)){setFocus(list[0]);return}
  const r=c.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let best=null,bs=1e9;
  for(const e of list){if(e===c)continue;const q=e.getBoundingClientRect(),x=q.left+q.width/2,y=q.top+q.height/2,dx=x-cx,dy=y-cy;
    let p,o;if(dir==='left'){if(dx>=-2)continue;p=-dx;o=Math.abs(dy)}else if(dir==='right'){if(dx<=2)continue;p=dx;o=Math.abs(dy)}else if(dir==='up'){if(dy>=-2)continue;p=-dy;o=Math.abs(dx)}else{if(dy<=2)continue;p=dy;o=Math.abs(dx)}
    const s=p+o*2.2;if(s<bs){bs=s;best=e}}
  if(best)setFocus(best);
}
document.addEventListener('keydown',e=>{
  const k=e.key;ac();
  if(k==='ArrowLeft'||k==='ArrowRight'||k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();move(k.replace('Arrow','').toLowerCase());return}
  if(k==='Enter'||k===' '||k==='NumpadEnter'){e.preventDefault();const c=cur();if(c)c.click();return}
  if(k==='Escape'||k==='Backspace'||k==='GoBack'||k==='BrowserBack'){e.preventDefault();window.tvBack();return}
  if(k==='MediaPlayPause'||k==='MediaPlay'||k==='MediaPause'||k==='p'){window.tvPause();return}
  if(k==='m'){toggleSound()}
});
window.tvKey=function(k){ac();if(k==='ok'){const c=cur();if(c&&!c.disabled)c.click();else if(!c)focusFirst();return}move(k)};
document.addEventListener('click',e=>{const f=e.target.closest('.f');if(f&&!f.classList.contains('focus'))setFocus(f,true)},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&!b.disabled){SFX.ok();ACT[b.dataset.act](b)}});

/* overlays */
function overlay(html,{onClose,closable=true}={}){const d=document.createElement('div');d.className='ov';d.innerHTML=`<div class="card">${html}</div>`;d._close=onClose;d._closable=closable;$('layer').append(d);setTimeout(()=>focusFirst('[data-auto]'),10);return d}
function closeOv(d){d=d||layerTop();if(!d)return;d.remove();if(d._close)d._close();setTimeout(()=>{if(!cur())focusFirst()},10)}
function ask(title,text,yes,fn,no='لا، رجوع'){const d=overlay(`<h2>${title}</h2>${text?`<p>${text}</p>`:''}<div class="row gap20"><button class="btn primary f" data-auto id="y">${yes}</button><button class="btn f" id="n">${no}</button></div>`);
  d.querySelector('#y').onclick=()=>{SFX.ok();closeOv(d);fn()};d.querySelector('#n').onclick=()=>{SFX.ok();closeOv(d)};}

/* back & pause from Android or keyboard */
window.tvBack=function(){
  const t=layerTop();if(t){if(t._closable)closeOv(t);return true}
  const h=SCR[SCREEN]&&SCR[SCREEN].back;if(h)return h()!==false;
  return false;
};
window.tvPause=function(){if(SCREEN==='question'||SCREEN==='board')ACT.pause()};

/* ---------------- helpers ---------------- */
const av=(t,s)=>`<span class="av" style="width:${s}px;height:${s}px;background:${t.color}"><svg viewBox="0 0 24 24">${TEAM_ICONS[t.icon]}</svg></span>`;
function toggleSound(){SET.sound=!SET.sound;saveSet();renderSoundBtns()}
function renderSoundBtns(){const t=SET.sound?'الصوت: شغّال':'الصوت: مكتوم';if($('soundBtn'))$('soundBtn').textContent=t;if($('muteBtn'))$('muteBtn').textContent=SET.sound?'كتم الصوت':'شغّل الصوت'}
function burst(x,y){const cs=['#ff6b35','#16b3a6','#ffc63d','#ff5d8f','#7b61ff','#3cc46b'];const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','burst');s.setAttribute('width','600');s.setAttribute('height','600');s.style.left=(x-300)+'px';s.style.top=(y-300)+'px';let h='';for(let i=0;i<36;i++){const a=Math.random()*Math.PI*2,d=120+Math.random()*170,c=cs[i%6];h+=`<rect x="297" y="297" width="12" height="18" rx="3" fill="${c}"><animateTransform attributeName="transform" type="translate" from="0 0" to="${Math.cos(a)*d} ${Math.sin(a)*d+90}" dur="1s" fill="freeze"/><animate attributeName="opacity" from="1" to="0" begin=".5s" dur=".5s" fill="freeze"/></rect>`}s.innerHTML=h;$('stage').append(s);setTimeout(()=>s.remove(),1100)}

/* ---------------- actions ---------------- */
const ACT={
 home:()=>show('splash'),
 guide:()=>show('guide'),
 settings:()=>show('settings'),
 history:()=>show('history'),
 sound:()=>toggleSound(),
 play:()=>{const g=store.get('sj-game',null);if(g&&g.phase&&g.phase!=='done'){ask('عندك لعبة ما خلصت','تبي تكمّلها؟','إيه، كمّل',()=>{G=g;resume()},'لا، جديدة');const d=layerTop();d.querySelector('#n').onclick=()=>{SFX.ok();closeOv(d);newGame()}}else newGame()},
 resetSeen:()=>ask('ترجع كل الأسئلة جديدة؟','ممكن تتكرر أسئلة طلعت قبل.','إيه، رجّعها',()=>{SEEN={};saveSeen();SCR.settings.enter()}),
 splitter:()=>wheelSplit(),
 addPlayer:()=>addPlayer(),
 wheelSplit:()=>wheelSplit(),
 toCats:()=>{G.teams.slice(0,G.n).forEach(t=>{const ks=shuffle(Object.keys(HELP).filter(k=>!t.helps[k]));while(Object.keys(t.helps).length<3)t.helps[ks.pop()]=1});G.phase='cats';saveG();show('cats')},
 update:()=>startUpdate(),
 checkUpd:()=>checkUpdate(true),
 spin:()=>spin(),
 pause:()=>pause(),
 newDare:()=>{$('dareText').textContent=DARES[Math.floor(Math.random()*DARES.length)];G.dare=$('dareText').textContent;saveG()},
 again:()=>newGame()
};

/* ---------------- screens ---------------- */
const SCR={
 splash:{enter(){$('splashArt').innerHTML=['كرتون زمان','أمثال','معلومات عامة','أنمي','الكرة السعودية'].map(n=>`<div>${art(n,140)}</div>`).join('');$('qcount').textContent=`${ar(TOTAL)} سؤال في ${ar(CATS.length)} فئة`;},back(){return false}},
 guide:{enter(){const g=[['الفكرة','فريقان إلى أربعة فرق يتنافسون على ٤٢ سؤال في ٧ فئات. اللي يجمع نقاط أكثر يفوز.'],['الفئات','الفرق يختارون ٦ فئات بالدور، والتطبيق يضيف فئة سابعة عشوائية مشتركة بين الكل.'],['النقاط','لكل فئة ٦ أسئلة: ٢٠٠ سهل، و٤٠٠ متوسط، و٦٠٠ صعب. وفيه خانة مخفية فيها «سؤال الحظ» بنقاط مضاعفة.'],['الجواب','اختر الجواب بالأسهم واضغط OK، وبعدين OK مرة ثانية للتأكيد. عندكم دقيقة لكل سؤال.'],['السرقة','الفريق الثاني يقدر يضغط «اسرق السؤال» قبل ما يخلص الوقت. لو جاوب صح ياخذ النقاط، ولو غلط تنخصم منه. ولو غلط صاحب الدور، الباقين يقدرون يجاوبون بدون خصم.'],['وسائل المساعدة','كل فريق يختار ٣ من ٦: نقاط ×٢، الحفرة، غيّر السؤال، جاوب جوابين، اتصال بصديق، حذف خيارين.'],['الجولة الأخيرة','بعد اللوحة، كل فريق يراهن بجزء من نقاطه على سؤال صعب واحد.'],['تحدي الخاسر','الفريق الأخير يطلع له تحدي مضحك يسويه قدام الكل.'],['الريموت','الأسهم للتنقل، OK للاختيار، رجوع للخلف، وزر التشغيل/الإيقاف يوقف اللعبة.']];
   $('guideBody').innerHTML=g.map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')},back(){show('splash')}},
 settings:{enter(){const th=[['dark','داكن','#1a2042','#262d5a'],['light','فاتح','#fbf6ee','#fff'],['sand','رملي','#e8dbc4','#f4ebdb'],['night','ليلي','#0c0c12','#1a1a24']];
   $('themes').innerHTML=th.map(t=>`<button class="btn f ${SET.theme===t[0]?'on':''}" data-theme="${t[0]}"><span style="display:inline-block;width:34px;height:34px;border-radius:10px;background:${t[2]};border:6px solid ${t[3]};vertical-align:middle;margin-inline-end:10px"></span>${t[1]}</button>`).join('');
   $('themes').querySelectorAll('button').forEach(b=>b.onclick=()=>{SET.theme=b.dataset.theme;saveSet();applyTheme();SCR.settings.enter();setFocus($('themes').querySelector(`[data-theme="${SET.theme}"]`),true)});
   renderSoundBtns();const seen=Object.keys(SEEN).length;$('seenInfo').textContent=`طلع ${ar(seen)} سؤال من ${ar(TOTAL)}`},back(){show('splash')}},
 history:{enter(){if(!HIST.length){$('histBody').innerHTML='<p class="mute">ما فيه ألعاب محفوظة للحين.</p>';return}
   const wins={};HIST.forEach(h=>{wins[h.winner]=(wins[h.winner]||0)+1});const top=Object.entries(wins).sort((a,b)=>b[1]-a[1]).slice(0,4);
   $('histBody').innerHTML=`<div class="card"><h3>الأكثر فوزًا</h3><p>${top.map(t=>`${esc(t[0])}: ${ar(t[1])}`).join(' · ')}</p></div>`+HIST.slice(0,8).map(h=>`<div class="card row between middle" style="padding:16px 28px"><span class="mute">${esc(h.date)}</span><span>${h.teams.map(t=>`<b style="color:${t.color}">${esc(t.name)}</b> ${ar(t.score)}`).join(' · ')}</span><span>الفائز: <b>${esc(h.winner)}</b></span></div>`).join('')},back(){show('splash')}},
 teams:{enter:renderTeams,back(){show('splash')}},
 cats:{enter:renderCats,back(){show('teams')}},
 board:{enter:renderBoard,back(){ask('ترجع للقائمة؟','اللعبة محفوظة وتقدر تكمّلها بعدين.','إيه، القائمة',()=>show('splash'));return true}},
 question:{back(){pause();return true}},
 final:{back(){return true}},
 winner:{back(){show('splash')}}
};

/* ---------------- teams ---------------- */
function newGame(){
  const used=new Set();const pick=()=>{let n;do{n=NAMES[Math.floor(Math.random()*8)]}while(used.has(n));used.add(n);return n};
  G={phase:'teams',n:2,teams:[0,1,2,3].map(i=>({name:pick(),color:COLORS[i][0],dark:COLORS[i][1],icon:ICONS[i],helps:Object.fromEntries(shuffle(Object.keys(HELP)).slice(0,3).map(k=>[k,1]))})),picks:[],seventh:null,board:{},used:{},scores:[0,0,0,0],turn:0,hist:[],stats:{cat:{},streak:[0,0,0,0],best:{t:-1,n:0},lucky:null,correct:[0,0,0,0]},lucky:null};
  saveG();show('teams');
}
function renderTeams(){
  $('tcount').innerHTML=[2,3,4].map(n=>`<button class="btn sm f ${G.n===n?'on':''}" data-n="${n}">${ar(n)}</button>`).join('');
  $('tcount').querySelectorAll('button').forEach(b=>b.onclick=()=>{G.n=+b.dataset.n;saveG();renderTeams();setFocus($('tcount').querySelector(`[data-n="${G.n}"]`),true)});
  $('teamGrid').innerHTML=G.teams.map((t,i)=>`<div class="team ${i>=G.n?'off':''}">
    <div class="head" style="background:${t.color}"><button class="f" data-icon="${i}" title="غيّر الشعار">${av(t,130)}</button></div>
    <div class="body"><div class="mute" style="font-size:22px">الفريق ${['الأول','الثاني','الثالث','الرابع'][i]}</div>
     <button class="nm f" data-name="${i}">${esc(t.name)}</button>
     <div class="roster" style="color:${t.color}">${(G.roster&&G.roster[i]&&G.roster[i].length)?G.roster[i].map(esc).join('، '):''}</div>
     <div class="chips">${ICONS.map(k=>`<span class="ico ${k===t.icon?'on':''}" style="${k===t.icon?'background:'+t.color:''}"><svg viewBox="0 0 24 24">${TEAM_ICONS[k]}</svg></span>`).join('')}</div>
     <div class="mute" style="font-size:22px">وسائل المساعدة (${ar(Object.keys(t.helps).length)}/٣)</div>
     <div class="chips">${Object.keys(HELP).map(k=>`<button class="chip f ${t.helps[k]?'on':''}" style="${t.helps[k]?'background:'+t.color:''}" data-help="${i}:${k}">${HELP[k]}</button>`).join('')}</div>
    </div></div>`).join('');
  const g=$('teamGrid');
  g.querySelectorAll('[data-icon]').forEach(b=>{if(+b.dataset.icon>=G.n){b.classList.remove('f');return}b.onclick=()=>{const t=G.teams[+b.dataset.icon];t.icon=ICONS[(ICONS.indexOf(t.icon)+1)%ICONS.length];saveG();renderTeams();setFocus($('teamGrid').querySelector(`[data-icon="${b.dataset.icon}"]`),true)}});
  g.querySelectorAll('[data-name]').forEach(b=>{if(+b.dataset.name>=G.n){b.classList.remove('f');return}b.onclick=()=>namePicker(+b.dataset.name)});
  g.querySelectorAll('[data-help]').forEach(b=>{const [i,k]=b.dataset.help.split(':');if(+i>=G.n){b.classList.remove('f');return}b.onclick=()=>{const h=G.teams[+i].helps;if(h[k])delete h[k];else if(Object.keys(h).length<3)h[k]=1;else{toast('كل فريق يختار ٣ وسائل بس');return}SFX.ok();saveG();renderTeams();setFocus($('teamGrid').querySelector(`[data-help="${i}:${k}"]`),true)}});
  const nx=$('teams').querySelector('[data-act="toCats"]');nx.disabled=false;nx.textContent='التالي ←';
  renderPlayers();
}
function toast(t){const d=overlay(`<h2>${t}</h2><button class="btn primary f" data-auto>تمام</button>`);d.querySelector('button').onclick=()=>closeOv(d)}
function namePicker(i){
  const taken=G.teams.slice(0,G.n).map(t=>t.name);
  const d=overlay(`<h2>اختر اسم الفريق</h2><div class="row gap12">${NAMES.map(n=>`<button class="btn sm f" ${taken.includes(n)&&n!==G.teams[i].name?'disabled':''} data-v="${esc(n)}">${esc(n)}</button>`).join('')}</div><button class="btn f" id="kbBtn">اكتب اسم بنفسك</button>`);
  d.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{G.teams[i].name=b.dataset.v;saveG();closeOv(d);renderTeams();setFocus($('teamGrid').querySelector(`[data-name="${i}"]`),true)});
  d.querySelector('#kbBtn').onclick=()=>{closeOv(d);keyboard('اسم الفريق',G.teams[i].name,v=>{if(v&&v.trim()){G.teams[i].name=v.trim().slice(0,16);saveG()}renderTeams();setFocus($('teamGrid').querySelector(`[data-name="${i}"]`),true)})};
}
function keyboard(title,val,done){
  if(window.Android&&Android.prompt){window.tvText=v=>{window.tvText=null;done(v)};Android.prompt(title,val||'');return}
  const L='ض ص ث ق ف غ ع ه خ ح ج ش س ي ب ل ا ت ن م ك ط ئ ء ؤ ر ى ة و ز ظ د ذ أ إ آ'.split(' ');
  let v=val||'';const d=overlay(`<h2>${title}</h2><div class="field" id="kv"></div><div class="kb">${L.map(c=>`<button class="f" data-k="${c}">${c}</button>`).join('')}<button class="f" data-k=" " style="grid-column:span 4">مسافة</button><button class="f" data-k="del" style="grid-column:span 3">مسح</button><button class="f" data-k="ok" style="grid-column:span 3;background:var(--o);color:#fff">تم</button></div>`);
  const upd=()=>d.querySelector('#kv').textContent=v||' ';upd();
  d.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;SFX.move();if(k==='del')v=v.slice(0,-1);else if(k==='ok'){closeOv(d);done(v);return}else if(v.length<24)v+=k;upd()});
}
function renderPlayers(){
  const P=G.players||(G.players=[]);
  $('pcount').textContent=P.length?`(${ar(P.length)})`:'';
  $('pchips').innerHTML=P.length?P.map((p,i)=>{const ti=(G.roster||[]).findIndex(r=>r&&r.includes(p));const c=ti>=0&&ti<G.n?G.teams[ti].color:'';return `<button class="chip f on" data-pi="${i}" style="${c?'background:'+c+';color:#fff':''}">${esc(p)}</button>`}).join(''):'<span class="mute" style="font-size:24px">اضغط «أضف اسم» واكتب أسماء اللاعبين، وبعدين لفّوا العجلة</span>';
  $('pchips').querySelectorAll('[data-pi]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pi,name=P[i];
    const d=overlay(`<h2>${esc(name)}</h2><div class="row gap20"><button class="btn f" data-auto id="ed">تعديل الاسم</button><button class="btn f" id="rm" style="background:var(--r);border-color:var(--r);color:#fff">حذف</button><button class="btn f" id="bk">رجوع</button></div>`);
    d.querySelector('#bk').onclick=()=>closeOv(d);
    d.querySelector('#rm').onclick=()=>{P.splice(i,1);(G.roster||[]).forEach(r=>{const k=r.indexOf(name);if(k>=0)r.splice(k,1)});saveG();closeOv(d);renderTeams();focusFirst('[data-act="addPlayer"]')};
    d.querySelector('#ed').onclick=()=>{closeOv(d);keyboard('عدّل الاسم',name,v=>{if(v&&v.trim()){const nv=v.trim().slice(0,18);P[i]=nv;(G.roster||[]).forEach(r=>{const k=r.indexOf(name);if(k>=0)r[k]=nv});saveG()}renderTeams();focusFirst(`[data-pi="${i}"]`)})};
  });
}
function addPlayer(){
  keyboard('اسم اللاعب','',v=>{const P=G.players||(G.players=[]);
    if(v&&v.trim()){v.split(/[،,\n]+/).map(x=>x.trim()).filter(Boolean).forEach(x=>{if(!P.includes(x))P.push(x.slice(0,18))});saveG()}
    renderTeams();focusFirst('[data-act="addPlayer"]')});
}
function wheelSplit(){
  const P=G.players||[];
  if(P.length<G.n){toast(`أضف ${ar(G.n)} أسماء على الأقل`);return}
  let left=shuffle(P),rot=0,busy=false;G.roster=G.teams.map(()=>[]);saveG();
  const cs=['#ff6b35','#16b3a6','#ffc63d','#ff5d8f','#7b61ff','#3d8bff','#3cc46b','#ff9f1c'];
  const d=overlay(`<h2>عجلة التقسيم</h2><div class="spl"><div><div class="wbox"><div class="ptr"></div><svg class="w" id="whl" viewBox="0 0 200 200"></svg></div><div class="picked" id="pk"></div></div>
    <div><div class="cols" id="cols"></div><div class="row gap16 mt20"><button class="btn primary f" data-auto id="sp">لف العجلة</button><button class="btn f" id="all">وزّع الكل</button><button class="btn f" id="dn">تم</button></div></div></div>`,{closable:true,onClose:()=>{renderTeams();setTimeout(()=>setFocus($('teams').querySelector('[data-act="toCats"]'),true),30)}});
  const W=d.querySelector('#whl'),cols=d.querySelector('#cols');
  const drawWheel=()=>{const n=left.length;if(!n){W.innerHTML='<circle cx="100" cy="100" r="96" fill="var(--used)"/><text x="100" y="110" text-anchor="middle" font-size="22" font-weight="800" fill="currentColor">خلصنا!</text>';return}
    let h='';const step=360/n;
    left.forEach((p,i)=>{const a=(i*step-90)*Math.PI/180,b=((i+1)*step-90)*Math.PI/180,mid=(i+.5)*step-90;
      h+=n===1?`<circle cx="100" cy="100" r="96" fill="${cs[i%8]}"/>`:`<path d="M100 100L${100+96*Math.cos(a)} ${100+96*Math.sin(a)}A96 96 0 ${step>180?1:0} 1 ${100+96*Math.cos(b)} ${100+96*Math.sin(b)}Z" fill="${cs[i%8]}" stroke="#fff" stroke-width="1.5"/>`;
      const fs=Math.max(7,Math.min(15,100/n+5));h+=`<text transform="rotate(${mid} 100 100)" x="${n===1?100:142}" y="${100+fs/3}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="#fff" style="paint-order:stroke" stroke="rgba(0,0,0,.25)" stroke-width="1.5">${esc(p.length>8?p.slice(0,8)+'…':p)}</text>`});
    W.innerHTML=h+'<circle cx="100" cy="100" r="16" fill="#fff"/>'};
  const drawCols=()=>{cols.style.gridTemplateColumns=G.n>2?'1fr 1fr':'1fr';cols.innerHTML=G.teams.slice(0,G.n).map((t,i)=>`<div class="col" style="border-color:${t.color}"><b style="color:${t.color}">${esc(t.name)}</b><div>${G.roster[i].map(esc).join('، ')||'<span class="mute">—</span>'}</div></div>`).join('')};
  drawWheel();drawCols();
  const spinOnce=(fast,cb)=>{if(busy||!left.length)return;busy=true;const n=left.length,i=Math.floor(Math.random()*n),step=360/n;
    // segment i centre must land under the pointer (top)
    const target=360-((i+.5)*step);rot+=(fast?720:1440)+((target-rot%360)+360)%360;
    W.style.transition=`transform ${fast?1.1:2.6}s cubic-bezier(.17,.67,.2,1)`;W.style.transform=`rotate(${rot}deg)`;SFX.move();
    setTimeout(()=>{const name=left[i];const sizes=G.roster.slice(0,G.n).map(r=>r.length),min=Math.min(...sizes);
      const cand=sizes.map((s,k)=>s===min?k:-1).filter(k=>k>=0);const ti=cand[Math.floor(Math.random()*cand.length)];
      G.roster[ti].push(name);left.splice(i,1);saveG();SFX.correct();
      const pk=d.querySelector('#pk');pk.innerHTML=`<span style="color:${G.teams[ti].color}">${esc(name)} ← ${esc(G.teams[ti].name)}</span>`;
      W.style.transition='none';rot=0;W.style.transform='rotate(0deg)';drawWheel();drawCols();busy=false;
      if(!left.length){d.querySelector('#sp').textContent='خلصنا ✓';setFocus(d.querySelector('#dn'),true)}
      if(cb)cb()},fast?1150:2650)};
  d.querySelector('#sp').onclick=()=>spinOnce(false);
  d.querySelector('#all').onclick=()=>{const go=()=>{if(left.length)spinOnce(true,()=>setTimeout(go,350))};go()};
  d.querySelector('#dn').onclick=()=>closeOv(d);
}

/* ---------------- categories ---------------- */
function renderCats(){
  const n=G.picks.length,who=n%G.n;
  $('pickWho').innerHTML=n<6?G.teams.slice(0,G.n).map((t,i)=>`<span class="btn sm" style="${i===who?`background:${t.color};border-color:${t.color};color:#fff`:''}">${esc(t.name)} ${ar(G.picks.filter((_,k)=>k%G.n===i).length)}</span>`).join('')+`<span class="btn sm">دور ${esc(G.teams[who].name)} يختار</span>`:'<span class="btn sm on">جاهزين!</span>';
  $('catGrid').innerHTML=CATS.map(c=>{const i=G.picks.indexOf(c),o=i<0?null:G.teams[i%G.n];const free=BANK[c].filter((_,k)=>!SEEN[c+'#'+k]).length;
    return `<button class="cat f" data-c="${esc(c)}" ${i<0&&n>=6?'disabled':''} style="${o?`border-color:${o.color};box-shadow:0 7px 0 ${o.dark}`:''}">${o?`<span class="who">${av(o,44)}</span>`:''}<div>${art(c,68)}</div><div class="nm" style="${o?'color:'+o.color:''}">${esc(c)}</div><div class="cnt">${ar(free)} جديد</div></button>`}).join('');
  $('catGrid').querySelectorAll('.cat').forEach(b=>b.onclick=()=>{const c=b.dataset.c,i=G.picks.indexOf(c);if(i>=0)G.picks.splice(i,1);else if(G.picks.length<6)G.picks.push(c);saveG();renderCats();setFocus($('catGrid').querySelector(`[data-c="${c}"]`),true)});
  const w=$('wheel');const cs=['#ff6b35','#16b3a6','#ffc63d','#ff5d8f','#7b61ff','#3d8bff','#3cc46b','#ff6b35'];let h='';for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,b=(i+1)*Math.PI/4-Math.PI/2;h+=`<path d="M100 100L${100+96*Math.cos(a)} ${100+96*Math.sin(a)}A96 96 0 0 1 ${100+96*Math.cos(b)} ${100+96*Math.sin(b)}Z" fill="${cs[i]}" stroke="#fff" stroke-width="3"/>`}w.innerHTML=h+'<circle cx="100" cy="100" r="28" fill="#fff"/><text x="100" y="112" font-size="36" text-anchor="middle" font-weight="800" fill="#22285a">؟</text>';
  $('seventh').innerHTML='';$('startBtn').disabled=n<6;$('startBtn').textContent=n<6?`باقي ${ar(6-n)} فئات`:'لف العجلة وابدأ';
}
function spin(){
  const rest=CATS.filter(c=>!G.picks.includes(c));const c7=rest[Math.floor(Math.random()*rest.length)];
  const w=$('wheel');w.style.transform=`rotate(${1440+Math.floor(Math.random()*360)}deg)`;$('startBtn').disabled=true;
  let t=0;const iv=setInterval(()=>{SFX.spin();if(++t>28)clearInterval(iv)},110);
  setTimeout(()=>{SFX.correct();$('seventh').innerHTML=`<div class="card">${art(c7,100)}<div style="font-size:38px;font-weight:800">${esc(c7)}</div></div>`;
    G.seventh=c7;dealBoard();G.phase='board';saveG();setTimeout(()=>{w.style.transform='';show('board','.cell:not(.used)')},1800)},3300);
}
function freeAt(c,l,except){const idx=BANK[c].map((q,i)=>q.l===l?i:-1).filter(i=>i>=0);let f=idx.filter(i=>!SEEN[c+'#'+i]&&!except.includes(i));
  if(f.length<1){idx.forEach(i=>delete SEEN[c+'#'+i]);f=idx.filter(i=>!except.includes(i))}return shuffle(f)}
function dealBoard(){
  G.board={};const cats=[...G.picks,G.seventh];
  for(const c of cats){const s=[];for(const l of [1,2,3]){let f=freeAt(c,l,s);if(f.length<2)f=f.concat(freeAt(c,l,s.concat(f)));s.push(f[0],f[1])}G.board[c]=s}
  saveSeen();const lc=cats[Math.floor(Math.random()*7)];G.lucky=lc+'|'+Math.floor(Math.random()*6);
  G.used={};G.scores=[0,0,0,0];G.turn=0;G.hist=[];
}

/* ---------------- board ---------------- */
// slot order: 0,1 = 200 ; 2,3 = 400 ; 4,5 = 600. right column = even slots, left = odd.
function renderBoard(){
  renderScores();
  const cats=[...G.picks,G.seventh];
  $('boardGrid').innerHTML=cats.map((c,k)=>{const own=k<6?G.teams[k%G.n]:null;
    const col=side=>`<div class="pts">${[0,1,2].map(j=>{const s=j*2+side,u=G.used[c+'|'+s];return `<button class="cell c${PTS[j]} f ${u?'used':''}" data-c="${esc(c)}" data-s="${s}">${ar(PTS[j])}</button>`}).join('')}</div>`;
    return `<div class="bcard ${k===6?'seven':''}" style="${k===4?'grid-column:2 / span 2':''}">${col(0)}<div class="mid">${art(c,150)}<div class="nm" style="font-size:${c.length>10?28:34}px">${esc(c)}</div><div class="by" style="color:${own?own.color:'#d9a21b'}">${own?'اختيار '+esc(own.name):'✦ الفئة السابعة'}</div></div>${col(1)}</div>`}).join('');
  $('boardGrid').querySelectorAll('.cell').forEach(b=>b.onclick=()=>{if(b.classList.contains('used')){SFX.wrong();return}b.classList.add('flip');SFX.open();setTimeout(()=>openQ(b.dataset.c,+b.dataset.s),420)});
  renderSoundBtns();
  if(Object.keys(G.used).length>=42){setTimeout(()=>finalRound(),400)}
}
function renderScores(){
  $('scores').innerHTML=G.teams.slice(0,G.n).map((t,i)=>`<div class="score ${G.turn===i?'turn':''}" style="${G.turn===i?`background:${t.color};border-color:${t.dark}`:''}">${av(t,64)}<div><div class="n">${esc(t.name)}</div><div class="s">${ar(G.scores[i])}</div><div class="hs">${Object.keys(t.helps).map(k=>`<span class="${t.helps[k]?'':'x'}">${HELP[k]}</span>`).join('')}</div></div></div>`).join('');
}

/* ---------------- question ---------------- */
let Q=null,timer=null,paused=false;
function openQ(c,s,keep){
  const qi=G.board[c][s],q=BANK[c][qi];SEEN[c+'#'+qi]=1;saveSeen();
  const lucky=G.lucky===c+'|'+s;
  Q=Object.assign({x2:false,hole:false,tries:1},keep||{},{c,s,qi,q,pts:PTS[Math.floor(s/2)],owner:G.turn,team:G.turn,mode:'main',opts:shuffle([q.a,...q.w]),sel:-1,done:false,left:SEC,stealUsed:false,lucky});
  show('question','.op');
  $('qCat').innerHTML=`${art(c,72)}<b style="font-size:38px">${esc(c)}</b><span class="btn sm" style="background:var(--y);border-color:var(--y);color:#22285a">${ar(Q.pts)}</span>`;
  $('qText').textContent=q.q;$('qText').classList.toggle('long',q.q.length>46);$('qImg').innerHTML=q.img||'';
  $('opts').innerHTML=Q.opts.map((o,i)=>`<button class="op f" data-i="${i}"><b style="background:${['#16b3a6','#ff6b35','#7b61ff','#ff5d8f'][i]}">${'أبجد'[i]}</b><span>${esc(o)}</span></button>`).join('');
  $('opts').querySelectorAll('.op').forEach(b=>b.onclick=()=>choose(+b.dataset.i));
  updQ();startTimer();setTimeout(()=>focusFirst('.op'),30);
  if(lucky&&!keep){paused=true;SFX.jingle();const d=overlay('<h2 style="color:var(--y)">✦ سؤال الحظ ✦</h2><p>النقاط مضاعفة لأي فريق يجاوب صح!</p><button class="btn primary f" data-auto>يلا!</button>',{onClose:()=>{paused=false;focusFirst('.op')}});d.querySelector('button').onclick=()=>closeOv(d)}
}
function team(i){return G.teams[i]}
function updQ(){
  const t=team(Q.team);
  $('qTurn').innerHTML=`${av(t,62)}<b style="font-size:34px">${Q.mode==='main'?'دور':'سرقة:'} ${esc(t.name)}</b>${Q.lucky?'<span class="btn sm" style="background:var(--y);border-color:var(--y);color:#22285a">سؤال الحظ ×٢</span>':''}`;
  const h=team(Q.owner).helps;
  $('qHelps').innerHTML=Q.mode!=='main'||Q.done?'':Object.keys(h).map(k=>`<button class="hl f" data-h="${k}" ${!h[k]||(k==='cut'&&Q.cutDone)?'disabled':''} title="${HELPD[k]}">${HELP[k]}</button>`).join('');
  $('qHelps').querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>useHelp(b.dataset.h));
  const sb=$('stealBtn');
  if(Q.done){sb.style.visibility='visible';sb.textContent='التالي ←';sb.className='btn primary f';sb.onclick=()=>{SFX.ok();nextTurn()};}
  else if(Q.mode==='main'&&!Q.stealUsed&&G.n>1){sb.style.visibility='visible';sb.className='btn danger f';sb.textContent='اسرق السؤال';sb.onclick=()=>{SFX.ok();stealStart()};}
  else sb.style.visibility='hidden';
  let m='';if(Q.x2)m+=' · النقاط ×٢';if(Q.hole)m+=' · الحفرة';if(Q.tries>1)m+=' · محاولتين';
  if(!Q.done)$('qMsg').textContent=(Q.sel>=0?'اضغط OK مرة ثانية للتأكيد':'اختر الجواب')+m;
}
function startTimer(){clearInterval(timer);drawT();timer=setInterval(()=>{if(paused||layerTop())return;Q.left--;drawT();if(Q.left<=10&&Q.left>0)SFX.tick();if(Q.left<=0){clearInterval(timer);timeUp()}},1000)}
function drawT(){const max=Q.mode==='main'?SEC:STEAL,v=Math.max(0,Q.left);$('tNum').textContent=ar(v);$('tArc').style.strokeDashoffset=276.5*(1-Math.min(1,v/max));const low=v<=10&&!Q.done;document.querySelector('.timer').classList.toggle('low',low);const bc=$('bigCount');bc.classList.toggle('on',low&&v>0);bc.textContent=ar(v)}
function choose(i){
  if(!Q||Q.done)return;const b=$('opts').children[i];if(b.disabled)return;
  if(Q.sel!==i){Q.sel=i;[...$('opts').children].forEach((x,k)=>x.classList.toggle('pick',k===i));updQ();return}
  Q.sel=-1;b.classList.remove('pick');
  if(Q.opts[i]===Q.q.a){b.classList.add('ok');correct(Q.team,b)}
  else{b.classList.add('bad');b.disabled=true;SFX.wrong();wrong()}
}
function wrong(){
  if(Q.mode==='main'){if(Q.tries>1){Q.tries--;$('qMsg').textContent='غلط! باقي لكم محاولة وحدة';updQ();focusFirst('.op:not([disabled])');return}openSteal('غلط!');return}
  if(Q.mode==='steal'){const p=Q.pts;G.scores[Q.team]-=p;G.hist.push({k:'pen',w:Q.team,pts:-p});$('qMsg').textContent=`غلط! انخصم ${ar(p)} من ${team(Q.team).name}، والسؤال رجع لـ${team(Q.owner).name}`;
    Q.mode='main';Q.team=Q.owner;Q.left=Q.ownerLeft;Q.stealUsed=true;renderScores();updQ();startTimer();setTimeout(()=>focusFirst('.op:not([disabled])'),30);return}
  if(Q.mode==='open'){Q.tried=(Q.tried||[]).concat(Q.team);const left=G.teams.slice(0,G.n).map((_,i)=>i).filter(i=>i!==Q.owner&&!Q.tried.includes(i));if(left.length)openSteal('غلط!');else finish(-1,'غلط! ما أحد أخذ النقاط')}
}
function timeUp(){
  if(Q.done)return;SFX.wrong();
  if(Q.mode==='main')openSteal('انتهى الوقت!');
  else if(Q.mode==='steal'){Q.mode='main';Q.team=Q.owner;Q.left=Q.ownerLeft;Q.stealUsed=true;$('qMsg').textContent='انتهى وقت السرقة، السؤال رجع لصاحب الدور';updQ();startTimer()}
  else{Q.tried=(Q.tried||[]).concat(Q.team);finish(-1,'انتهى الوقت! ما أحد أخذ النقاط')}
}
function others(ex){return G.teams.slice(0,G.n).map((_,i)=>i).filter(i=>!ex.includes(i))}
function pickTeam(title,list,cb,allowNone){
  if(list.length===1&&!allowNone){cb(list[0]);return}
  const d=overlay(`<h2>${title}</h2><div class="row gap16">${list.map(i=>`<button class="btn f" data-t="${i}" style="background:${team(i).color};border-color:${team(i).color};color:#fff">${esc(team(i).name)}</button>`).join('')}${allowNone?'<button class="btn f" data-t="-1">ولا أحد</button>':''}</div>`,{closable:!allowNone});
  d.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{closeOv(d);cb(+b.dataset.t)});
}
function stealStart(){
  if(!Q||Q.done||Q.mode!=='main'||Q.stealUsed)return;
  pickTeam('مين الفريق اللي بيسرق؟',others([Q.owner]),i=>{Q.ownerLeft=Q.left;Q.mode='steal';Q.team=i;Q.left=STEAL;Q.sel=-1;[...$('opts').children].forEach(x=>x.classList.remove('pick'));
    $('qMsg').textContent=`${team(i).name} يسرق! لو غلط ينخصم منه ${ar(Q.pts)}`;updQ();startTimer();setTimeout(()=>focusFirst('.op:not([disabled])'),30)});
}
function openSteal(why){
  clearInterval(timer);const list=others([Q.owner,...(Q.tried||[])]);
  if(!list.length){finish(-1,why+' ما أحد أخذ النقاط');return}
  const go=i=>{if(i<0){finish(-1,'ما أحد أخذ النقاط');return}Q.mode='open';Q.team=i;Q.left=STEAL;Q.sel=-1;$('qMsg').textContent=`${why} فرصة لـ${team(i).name} بدون خصم`;updQ();startTimer();setTimeout(()=>focusFirst('.op:not([disabled])'),30)};
  if(G.n===2)go(list[0]);else pickTeam(why+' مين يبي يجاوب؟',list,go,true);
}
function useHelp(k){
  if(!Q)return;const h=team(Q.owner).helps;if(!h[k]||Q.done||Q.mode!=='main')return;h[k]=0;SFX.ok();
  if(k==='x2')Q.x2=true;if(k==='hole')Q.hole=true;if(k==='two')Q.tries=2;
  if(k==='call'){Q.left+=30;drawT()}
  if(k==='cut'){Q.cutDone=true;let n=0;[...$('opts').children].forEach(b=>{if(n<2&&Q.opts[b.dataset.i]!==Q.q.a&&!b.disabled){b.classList.add('gone');b.disabled=true;n++}})}
  if(k==='swap'){const f=freeAt(Q.c,Q.q.l,G.board[Q.c]);if(f.length){G.board[Q.c][Q.s]=f[0];saveG();clearInterval(timer);openQ(Q.c,Q.s,{x2:Q.x2,hole:Q.hole,tries:Q.tries});return}}
  saveG();updQ();focusFirst('.op:not([disabled])');
}
function correct(w,btn){
  let p=Q.pts;if(Q.lucky)p*=2;if(w===Q.owner&&Q.mode==='main'&&Q.x2)p*=2;
  let pen=0,victim=-1;
  if(w===Q.owner&&Q.mode==='main'&&Q.hole){const o=others([w]);if(o.length){victim=o.reduce((a,b)=>G.scores[b]>G.scores[a]?b:a);pen=Q.pts}}
  G.scores[w]+=p;if(victim>=0)G.scores[victim]-=pen;
  G.stats.cat[Q.c]=(G.stats.cat[Q.c]||0)+1;G.stats.correct[w]++;
  if(w===Q.owner){G.stats.streak[w]++;if(G.stats.streak[w]>G.stats.best.n)G.stats.best={t:w,n:G.stats.streak[w]}}
  if(Q.lucky)G.stats.lucky={t:w,p};
  SFX.correct();const r=btn.getBoundingClientRect(),sr=$('stage').getBoundingClientRect(),sc=sr.width/1920;burst((r.left-sr.left+r.width/2)/sc,(r.top-sr.top+r.height/2)/sc);
  finish(w,`صح! ${ar(p)} نقطة لـ${team(w).name}${victim>=0?` · وانخصم ${ar(pen)} من ${team(victim).name}`:''}`,{p,victim,pen});
}
function finish(w,msg,extra){
  clearInterval(timer);Q.done=true;$('bigCount').classList.remove('on');
  if(w!==Q.owner)G.stats.streak[Q.owner]=0;
  [...$('opts').children].forEach(b=>{b.disabled=true;b.classList.remove('pick');if(Q.opts[b.dataset.i]===Q.q.a)b.classList.add('ok')});
  G.used[Q.c+'|'+Q.s]=1;G.hist.push({k:Q.c+'|'+Q.s,w,p:extra?extra.p:0,victim:extra?extra.victim:-1,pen:extra?extra.pen:0,turn:G.turn});
  $('qMsg').textContent=msg+(w<0?` · الجواب: ${Q.q.a}`:'');saveG();updQ();drawT();
  setTimeout(()=>focusFirst('#stealBtn'),40);
}
function nextTurn(){G.turn=(Q.owner+1)%G.n;Q=null;saveG();show('board','.cell:not(.used)')}
function pause(){if(layerTop())return;paused=true;const d=overlay(`<h2>اللعبة متوقفة</h2><p class="mute">خذوا راحتكم، الوقت واقف</p><div class="row gap16"><button class="btn primary f" data-auto id="r">كمّل</button><button class="btn f" id="h">القائمة الرئيسية</button></div>`,{onClose:()=>{paused=false}});
  d.querySelector('#r').onclick=()=>closeOv(d);d.querySelector('#h').onclick=()=>{d._close=null;closeOv(d);paused=false;clearInterval(timer);show('splash')}}

/* ---------------- final round ---------------- */
function finalRound(){
  G.phase='final';G.final={bets:G.teams.slice(0,G.n).map(()=>50),right:G.teams.slice(0,G.n).map(()=>false),step:'bet'};saveG();show('final');drawFinal();
}
function drawFinal(){
  const F=G.final,T=G.teams.slice(0,G.n);let h='';
  if(F.step==='bet'){h=`<p style="font-size:36px;font-weight:800">كل فريق يختار كم يراهن من نقاطه على سؤال صعب واحد</p><div class="bets">${T.map((t,i)=>`<div class="card center" style="border-color:${t.color}">${av(t,90)}<h3 style="color:${t.color}">${esc(t.name)}</h3><p class="mute">نقاطه: ${ar(G.scores[i])}</p><button class="btn f" data-bet="${i}" style="font-size:40px">${ar(F.bets[i])}٪ = ${ar(bet(i))}</button></div>`).join('')}</div><div class="row gap20 center"><button class="btn primary xl f" id="fs">اعرض السؤال</button><button class="btn f" id="skip">تخطَّ الجولة الأخيرة</button></div>`}
  else{const q=F.q;h=`<div class="qcard" style="min-height:220px"><div style="font-size:60px;font-weight:800">${esc(q.q)}</div>${q.img||''}</div><div class="opts">${F.opts.map((o,i)=>`<div class="op ${F.step==='mark'&&o===q.a?'ok':''}"><b style="background:${['#16b3a6','#ff6b35','#7b61ff','#ff5d8f'][i]}">${'أبجد'[i]}</b>${esc(o)}</div>`).join('')}</div>
    ${F.step==='ask'?'<div class="row center"><button class="btn primary xl f" id="fr">اعرض الجواب</button></div>':`<p style="font-size:30px;font-weight:800">مين جاوب صح؟</p><div class="row gap16 center">${T.map((t,i)=>`<button class="btn f ${F.right[i]?'on':''}" data-rt="${i}">${esc(t.name)}: ${F.right[i]?'صح':'غلط'}</button>`).join('')}<button class="btn primary f" id="fc">احسب النتيجة</button></div>`}`}
  $('finalBody').innerHTML=h;
  const b=$('finalBody');
  b.querySelectorAll('[data-bet]').forEach(x=>x.onclick=()=>{const i=+x.dataset.bet;F.bets[i]=(F.bets[i]+25)%125;saveG();drawFinal();setFocus($('finalBody').querySelector(`[data-bet="${i}"]`),true)});
  if(b.querySelector('#fs'))b.querySelector('#fs').onclick=()=>{SFX.open();const c=CATS[Math.floor(Math.random()*CATS.length)];const f=freeAt(c,3,[]);const q=BANK[c][f[0]];SEEN[c+'#'+f[0]]=1;saveSeen();F.q=q;F.opts=shuffle([q.a,...q.w]);F.step='ask';saveG();drawFinal();focusFirst('#fr')};
  if(b.querySelector('#skip'))b.querySelector('#skip').onclick=()=>{G.final=null;endGame()};
  if(b.querySelector('#fr'))b.querySelector('#fr').onclick=()=>{SFX.correct();F.step='mark';saveG();drawFinal();focusFirst('[data-rt]')};
  b.querySelectorAll('[data-rt]').forEach(x=>x.onclick=()=>{const i=+x.dataset.rt;F.right[i]=!F.right[i];saveG();drawFinal();setFocus($('finalBody').querySelector(`[data-rt="${i}"]`),true)});
  if(b.querySelector('#fc'))b.querySelector('#fc').onclick=()=>{T.forEach((_,i)=>{G.scores[i]+=F.right[i]?bet(i):-bet(i)});endGame()};
  setTimeout(()=>{if(!cur())focusFirst()},30);
}
function bet(i){return Math.max(0,Math.round(G.scores[i]*G.final.bets[i]/100/100)*100)}

/* ---------------- winner ---------------- */
function endGame(){
  G.phase='done';const T=G.teams.slice(0,G.n).map((t,i)=>({...t,i,score:G.scores[i]})).sort((a,b)=>b.score-a.score);
  const top=T[0],tie=T.length>1&&T[1].score===top.score;
  show('winner','[data-act="again"]');SFX.win();
  $('winTitle').innerHTML=tie?'تعادل!':`مبروك <span style="color:${top.color}">${esc(top.name)}</span>!`;
  const order=T.length===2?[T[1],T[0]]:T.length===3?[T[1],T[0],T[2]]:[T[1],T[0],T[2],T[3]];const H=[430,330,250,180];
  $('podium').innerHTML=order.map(t=>{const r=T.indexOf(t);return `<div class="pod">${av(t,r===0?130:100)}<div style="font-size:40px;font-weight:800;margin-top:8px">${esc(t.name)}</div><div style="font-size:36px;font-weight:800;color:${t.color}">${ar(t.score)}</div><div class="bar" style="height:${H[r]}px;background:${t.color};box-shadow:inset 0 -18px 0 ${t.dark}">${ar(r+1)}</div></div>`}).join('');
  const last=T[T.length-1];$('dareTeam').textContent='فريق '+last.name;G.dare=DARES[Math.floor(Math.random()*DARES.length)];$('dareText').textContent=G.dare;
  const bc=Object.entries(G.stats.cat).sort((a,b)=>b[1]-a[1])[0];const st=G.stats;
  $('stats').innerHTML=`<div>أكثر فئة جاوبتوها صح: <b>${bc?esc(bc[0]):'—'}</b></div><div>أطول سلسلة صح: <b>${st.best.t>=0?`${esc(G.teams[st.best.t].name)} (${ar(st.best.n)} أسئلة)`:'—'}</b></div><div>سؤال الحظ: <b>${st.lucky?`${esc(G.teams[st.lucky.t].name)} (+${ar(st.lucky.p)})`:'ما أحد أخذه'}</b></div>`;
  let h='';const cs=['#ff6b35','#16b3a6','#ffc63d','#ff5d8f','#7b61ff','#3cc46b'];for(let i=0;i<90;i++){const x=Math.random()*1920,d=(2+Math.random()*3).toFixed(1);h+=`<rect x="${x}" y="-30" width="${10+Math.random()*12}" height="${16+Math.random()*14}" rx="3" fill="${cs[i%6]}"><animateTransform attributeName="transform" type="translate" from="0 0" to="${(Math.random()-.5)*300} 1150" dur="${d}s" begin="${(Math.random()*2).toFixed(1)}s" repeatCount="indefinite"/></rect>`}$('conf').innerHTML=h;
  const d=new Date();HIST.unshift({date:`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`,teams:G.teams.slice(0,G.n).map((t,i)=>({name:t.name,color:t.color,score:G.scores[i]})),winner:tie?'تعادل':top.name});HIST=HIST.slice(0,50);store.set('sj-history',HIST);
  saveG();
}

/* ---------------- resume ---------------- */
function resume(){if(G.phase==='teams')show('teams');else if(G.phase==='cats')show('cats');else if(G.phase==='board')show('board','.cell:not(.used)');else if(G.phase==='final'){show('final');drawFinal()}else newGame()}

/* boot */
show('splash','[data-act="play"]');
/* ---------------- in-app update ---------------- */
const REPO='no6fsh-boop/sual-wa-jawab';let UPD=null;
function myVer(){try{return window.Android&&Android.version?Android.version():0}catch(e){return 0}}
function checkUpdate(manual){
  const v=myVer();if($('verInfo'))$('verInfo').textContent=v?`نسختك: ١.٠.${ar(v)} · جاري التحقق…`:'التحديث يشتغل داخل تطبيق التلفزيون';
  if(!v)return;
  fetch(`https://api.github.com/repos/${REPO}/releases/latest`,{cache:'no-store'}).then(r=>r.json()).then(j=>{
    const n=+String(j.tag_name||'').split('.').pop()||0;const a=(j.assets||[]).find(x=>/\.apk$/.test(x.name));
    if(n>v&&a){UPD={n,url:a.browser_download_url};$('updBtn').style.display='';if($('verInfo'))$('verInfo').textContent=`نسختك ١.٠.${ar(v)} · فيه نسخة جديدة ١.٠.${ar(n)}`;if(manual)startUpdate()}
    else{UPD=null;$('updBtn').style.display='none';if($('verInfo'))$('verInfo').textContent=`نسختك ١.٠.${ar(v)} · هذي آخر نسخة`;if(manual)toast('عندك آخر نسخة ✓')}
  }).catch(()=>{if($('verInfo'))$('verInfo').textContent='تعذّر التحقق، تأكد من الإنترنت';if(manual)toast('تعذّر التحقق، تأكد من الإنترنت')});
}
function startUpdate(){
  if(!UPD){checkUpdate(true);return}
  const d=overlay(`<h2>تحديث إلى ١.٠.${ar(UPD.n)}</h2><p id="upTxt">جاري التحميل…</p><div class="upbar"><i id="upBar"></i></div><button class="btn f" data-auto id="upX">إخفاء</button>`);
  d.querySelector('#upX').onclick=()=>closeOv(d);
  window.tvUpdate=p=>{const t=d.querySelector('#upTxt'),b=d.querySelector('#upBar');if(!t)return;
    if(typeof p==='number'){b.style.width=p+'%';t.textContent=`جاري التحميل… ${ar(p)}٪`}
    else if(p==='done'){b.style.width='100%';t.textContent='اضغط «تثبيت» في الشاشة اللي بتطلع'}
    else if(p==='perm'){t.textContent='فعّل «السماح من هذا المصدر» لتطبيق سؤال وجواب، وبعدين ارجع واضغط تحديث مرة ثانية'}
    else t.textContent='صار خطأ في التحميل، جرّب مرة ثانية'};
  Android.update(UPD.url);
}
window.tvResumeApp=()=>{};
setTimeout(()=>checkUpdate(false),1500);
let first=true;document.addEventListener('keydown',()=>{if(first){first=false;SFX.jingle()}},{once:true});
})();
