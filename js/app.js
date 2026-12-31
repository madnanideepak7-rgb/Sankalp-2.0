import HC from './chalisa.js';
import {fmt,dateKey,shift,sum,score,streak,longest,warning} from './core.js';
import {makeKey,seal,open,db} from './vault.js';
let S,K,tab='Home',range=7,at=0,idle,queue=Promise.resolve();
const app=document.querySelector('#app'),nav=document.querySelector('#nav');
function h(t,p={},...c){const e=document.createElement(t);Object.assign(e,p);e.append(...c.flat().filter(x=>x!=null&&x!==false));return e}
const B=(t,f,p={})=>h('button',{type:'button',textContent:t,onclick:f,...p});
const card=(t,...c)=>h('section',{},h('h2',{textContent:t}),...c);
const row=(...c)=>h('div',{className:'row'},...c);
const uid=()=>crypto.randomUUID();
const ask=(q,d='')=>{const v=prompt(q,d);return v===null?null:v.trim().slice(0,5000)};
const num=(q,d)=>{const n=Number(ask(q,d));return Number.isInteger(n)&&n>0&&n<=100000?n:0};
const theme=t=>{t&&localStorage.setItem('theme',t);document.documentElement.dataset.theme=localStorage.getItem('theme')||'light'};
function save(){const s=S,k=K;queue=queue.then(async()=>db(await seal(s,k))).catch(()=>toast('Save failed. Export a backup now.'));render()}
function today(){const k=dateKey();return S.days[k]??={items:structuredClone(S.items),goals:{water:S.water,study:S.study},done:{},water:[],study:[],bad:0,note:''}}
const change=f=>{const d=today();if(d.score!==undefined)return toast('This day is submitted and locked.');f(d);save()};
function lock(){S=K=null;shown='';document.querySelector('dialog')?.remove();clearTimeout(idle);render()}
addEventListener('pointerdown',()=>{clearTimeout(idle);if(S)idle=setTimeout(lock,300000)});
async function gate(){nav.replaceChildren();const box=await db();if(S)return;
const a=h('input',{type:'password',required:true,minLength:8,ariaLabel:'Password'}),b=h('input',{type:'password',ariaLabel:'Confirm password'}),msg=h('p',{role:'alert'});
app.className='enter lock';app.replaceChildren(card('Sankalp (संकल्प)',h('p',{textContent:'One day. One promise. Keep it. Created by Deepak Madnani with AI.'}),h('form',{onsubmit:async e=>{e.preventDefault();msg.textContent='Working…';try{
if(box){const r=await open(box,a.value);S=r.s;K=r.k}else{if(a.value!==b.value)return msg.textContent='Passwords do not match.';K=await makeKey(a.value);
S={v:1,name:'Deepak',water:2500,study:90,verses:[],paath:{},days:{},items:['Healthy sleep routine','Avoid unnecessary phone use','No repeated alarm snoozing','Deep-focus session','Protect silence and concentration','Practice self-control','One difficult or important task','Take accountability','Work towards growth','Time on personal development','Keep my promises'].map(t=>({id:uid(),t}))}}
today();save()}catch{msg.textContent='Wrong password, or the saved data is damaged.'}}},
row(h('label',{},box?'Password ':'Create password (8+ characters) ',a)),box?null:row(h('label',{},'Confirm ',b)),row(h('button',{textContent:box?'Unlock':'Create'})),msg),
h('p',{textContent:'A forgotten password cannot be recovered.'})))}
let lastScore=0,lastWater=0,shown='';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,ms=calm?0:900;
const go=n=>{tab=n;render();scrollTo(0,0)};
function toast(t){const e=h('div',{className:'toast',role:'status',textContent:t});document.body.append(e);setTimeout(()=>e.remove(),4000)}
function party(){if(calm)return;for(let i=0;i<60;i++){const e=h('i',{className:'bit'});e.style.left=Math.random()*100+'vw';e.style.background=['#c6f432','#ffb84d','#38bdf8','#ff7aa8'][i%4];document.body.append(e);
e.animate([{transform:'translateY(-10vh)'},{transform:`translateY(105vh) rotate(${Math.random()*720}deg)`}],{duration:1400+Math.random()*1200,easing:'ease-in'}).onfinish=()=>e.remove()}}
function tank(p){const f=h('div',{className:'fill'}),v=Math.min(100,p);f.style.height=v+'%';f.animate([{height:lastWater+'%'},{height:v+'%'}],{duration:ms,easing:'ease-out'});lastWater=v;return h('div',{className:'tank',role:'img',ariaLabel:`Water ${p}%`},f,h('b',{textContent:p+'%'}))}
const clock=()=>{const T=S.timer,s=T?Math.floor((T.acc+(T.from?Date.now()-T.from:0))/1000):0;return [Math.floor(s/60),s%60].map(n=>String(n).padStart(2,'0')).join(':')};
setInterval(()=>{const e=document.querySelector('#clock');if(S&&e)e.textContent=clock()},1000);
function quick(){const box=h('dialog'),act=(t,f)=>B(t,()=>{box.remove();f()});
box.append(h('h2',{textContent:'Quick actions'}),row(act('💧 250 ml water',()=>add(250)),act('⏱ Start study',()=>{change(()=>S.timer??={from:Date.now(),acc:0,start:Date.now()});go('Home')}),act('➕ Habit count',()=>change(d=>d.bad++)),act('🙏 Paath +1',()=>{const k=dateKey();S.paath[k]=(S.paath[k]||0)+1;save();toast('Paath added')}),act('🎯 Goals',()=>go('Plan')),act('Close',()=>{})));document.body.append(box);box.showModal()}
function ring(n){const ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg');s.setAttribute('viewBox','0 0 120 120');s.setAttribute('role','img');s.setAttribute('aria-label',`Score ${n} of 100`);
const el=(t,a)=>{const e=document.createElementNS(ns,t);for(const k in a)e.setAttribute(k,a[k]);s.append(e);return e},c={cx:60,cy:60,r:50,fill:'none','stroke-width':10};
el('circle',{...c,stroke:'#fff'});const arc=el('circle',{...c,stroke:'#3f5600','stroke-dasharray':`${n*3.1416} 315`,transform:'rotate(-90 60 60)'});el('text',{x:60,y:69,'text-anchor':'middle','font-size':28,fill:'#17190f'}).textContent=n;arc.animate([{strokeDasharray:`${lastScore*3.1416} 315`},{strokeDasharray:`${n*3.1416} 315`}],{duration:ms,easing:'ease-out'});lastScore=n;return s}
const add=ml=>ml&&change(d=>{d.water.push({id:uid(),ml,at:Date.now()});const t=sum(d.water,'ml');if(t>=d.goals.water&&t-ml<d.goals.water){toast('Water goal reached 💧');party()}if(sum(d.water.filter(x=>Date.now()-x.at<36e5),'ml')>1000)toast('Over 1000 ml in an hour. Please slow down; there is no need to drink quickly.')});
function home(){const d=today(),k=dateKey(),locked=d.score!==undefined,w=sum(d.water,'ml'),m=sum(d.study,'min'),warn=warning(S.days,k),T=S.timer;
const dow=(new Date(k+'T12:00').getDay()+6)%7;
return [h('section',{className:'hero'},h('h1',{textContent:`Hello, ${S.name}`}),h('p',{textContent:`${k}: ${locked?'final':'provisional'} score. Streak: ${streak(S.days,k)} days`}),ring(d.score??score(d)),h('p',{textContent:'Small promises, kept daily. A missed day is a place to restart.'}),
h('p',{textContent:Array.from({length:7},(_,i)=>{const x=shift(k,i-dow),r=S.days[x];return 'MTWTFSS'[i]+(x>k?'·':r?.score>=80?'✓':r?.score!==undefined?'●':x===k?'○':'✕')}).join('  ')})),
card('Checklist',d.items.map(i=>row(h('label',{},h('input',{type:'checkbox',checked:!!d.done[i.id],disabled:locked,onchange:e=>change(d=>d.done[i.id]=e.target.checked)}),` ${i.t}${i.opt?' (optional)':''}`)))),
card(`Water: ${w} / ${d.goals.water} ml`,tank(Math.round(w/d.goals.water*100)),row([100,122,200,250,300,500,750,1000].map(n=>B('+'+n,()=>add(n))),B('Custom',()=>add(num('Millilitres')))),
d.water.map(x=>row(h('span',{textContent:`${x.ml} ml at ${new Date(x.at).toLocaleTimeString()}`}),B('Edit',()=>change(()=>x.ml=num('Millilitres',x.ml)||x.ml)),B('Delete',()=>change(d=>d.water=d.water.filter(y=>y!==x))))),h('small',{textContent:'Needs vary by person and conditions. This is not medical advice.'})),
card(`Study: ${m} / ${d.goals.study} min`,h('p',{id:'clock',className:'clock',textContent:clock()}),
row(!T?B('Start',()=>change(()=>S.timer={from:Date.now(),acc:0,start:Date.now()})):[B(T.from?'Pause':'Resume',()=>{T.from?(T.acc+=Date.now()-T.from,T.from=0):T.from=Date.now();save()}),B('Reset',()=>{delete S.timer;save()}),B('Finish and save',()=>change(d=>{const min=Math.floor((T.acc+(T.from?Date.now()-T.from:0))/60000);if(min)d.study.push({min,at:T.start,topic:ask('Subject')||''});delete S.timer}))],
B('Add manually',()=>{const min=num('Minutes');min&&change(d=>d.study.push({min,at:Date.now(),topic:ask('Subject')||''}))})),d.study.map(x=>row(h('span',{textContent:`${x.min} min ${x.topic}`}),B('Delete',()=>change(d=>d.study=d.study.filter(y=>y!==x)))))),
card(`Habit counter: ${d.bad}`,warn&&h('p',{textContent:`${warn==='red'?'Red':'Yellow'} notice: a repeated pattern. One small change today counts.`}),row(B('+1',()=>change(d=>d.bad++)),B('−1',()=>change(d=>d.bad=Math.max(0,d.bad-1))))),
card('Journal',h('textarea',{rows:4,value:d.note,disabled:locked,ariaLabel:'Journal',onchange:e=>change(d=>d.note=e.target.value)})),
locked?h('p',{textContent:'Day submitted.'}):B('Review and submit day',()=>confirm(`Score ${score(d)}. Water ${w} ml, study ${m} min. Submit and lock?`)&&change(d=>(d.promises=[...S.promises],d.score=score(d),party())))]}
function stats(){const k=dateKey(),keys=Array.from({length:range},(_,i)=>shift(k,i-range+1)),r=keys.map(x=>S.days[x]).filter(Boolean),done=r.filter(d=>d.score!==undefined),total=(f)=>r.reduce((t,d)=>t+f(d),0);
return [card('Statistics',row([7,30,90,180,365].map(n=>B(n+' days',()=>{range=n;render()}))),
[`Submitted: ${done.length}`,`Average score: ${done.length?Math.round(sum(done,'score')/done.length):0}`,`Best: ${Math.max(0,...done.map(d=>d.score))}`,`Longest streak: ${longest(S.days)}`,`Water: ${total(d=>sum(d.water,'ml'))} ml`,`Study: ${total(d=>sum(d.study,'min'))} min`,`Habit count: ${total(d=>d.bad)}`].map(t=>h('p',{textContent:t}))),
card('Recorded days',r.length?keys.reverse().filter(x=>S.days[x]).map(x=>{const d=S.days[x];return h('details',{},h('summary',{textContent:`${x}: ${d.score??'not submitted'}`}),h('p',{textContent:`${d.items.filter(i=>d.done[i.id]).map(i=>i.t).join(', ')||'No items done'}. Water ${sum(d.water,'ml')} ml, study ${sum(d.study,'min')} min. ${d.note}`}),h('progress',{max:100,value:d.score||0}))}):h('p',{textContent:'No records yet.'}))]}
function chalisa(){const k=dateKey(),P=S.paath,add=n=>{P[k]=Math.max(0,(P[k]||0)+n);save()},v=S.verses,total=f=>Object.entries(P).reduce((t,[d,n])=>t+(d.startsWith(f)?n:0),0);
return [card('Paath count',h('p',{textContent:`Today ${P[k]||0}, this month ${total(k.slice(0,7))}, lifetime ${total('')}. Optional; never affects your score.`}),row([1,2,5,7,10,108].map(n=>B('+'+n,()=>add(n))),B('Custom',()=>add(num('Count'))),B('Remove some',()=>add(-num('Remove how many?'))))),
card('Reader',v.length?[h('p',{textContent:`Passage ${at+1} of ${v.length}`}),h('p',{className:'verse',lang:'hi',textContent:v[at]}),row(B('Previous',()=>{at=Math.max(0,at-1);render()}),B('Next',()=>{at=Math.min(v.length-1,at+1);S.read=at;save()}))]:h('p',{textContent:'No scripture text is bundled. Paste text from a source you trust, with a blank line between verses.'}),
(()=>{const t=h('textarea',{rows:3,ariaLabel:'Verified text'});return [t,B('Import text',()=>{const a=t.value.split(/\n\s*\n/).map(x=>x.trim()).filter(Boolean);if(a.length&&confirm(`Replace reader with ${a.length} passages?`)){S.verses=a;at=0;save()}})]})())]}
function menu(){const file=h('input',{type:'file',accept:'.json',ariaLabel:'Restore backup',onchange:async()=>{try{const f=file.files[0];if(f.size>2e7)throw 0;const p=ask('Backup password');if(!p)return;const r=await open(JSON.parse(await f.text()),p);
if(confirm(`Backup has ${Object.keys(r.s.days).length} days. Replace ALL current data? Its password becomes your password.`)){S=r.s;K=r.k;at=0;save()}}catch{toast('Restore failed. Nothing was changed.')}}});
return [card('Settings',row(B('Light',()=>theme('light')),B('Dark',()=>theme('dark')),B('Lock now',lock)),row(B('Name',()=>{S.name=ask('Name',S.name)||S.name;save()}),B('Water goal',()=>{S.water=num('ml per day',S.water)||S.water;save()}),B('Study goal',()=>{S.study=num('Minutes per day',S.study)||S.study;save()}))),
card('Checklist for new days',S.items.map(i=>row(h('span',{textContent:i.t}),B('Rename',()=>{i.t=ask('Name',i.t)||i.t;save()}),B(i.opt?'Make required':'Make optional',()=>{i.opt=!i.opt;save()}),B('Remove',()=>{S.items=S.items.filter(x=>x!==i);save()}))),B('Add item',()=>{const t=ask('New item');if(t){S.items.push({id:uid(),t});save()}})),
card('Backup',B('Export encrypted backup',async()=>{const a=h('a',{href:URL.createObjectURL(new Blob([JSON.stringify(await seal(S,K))])),download:`sankalp-${dateKey()}.json`});a.click()}),h('p',{textContent:'Restore from a file:'}),file),
card('About Sankalp',h('p',{textContent:'One day. One promise. Keep it. Your records stay encrypted on this device. Created by Deepak Madnani with AI. DEEPLIT, AI-first creative studio.'}),h('a',{href:'https://www.instagram.com/deeplit.studio/',rel:'noopener noreferrer',target:'_blank',textContent:'@deeplit.studio'}))]}
let mon=0,sel='',full=false;
const dl=(name,text)=>h('a',{href:URL.createObjectURL(new Blob([text])),download:name}).click();
const label=i=>i<2?`दोहा ${i+1}`:i<42?`चौपाई ${i-1}`:'समापन दोहा';
function reader(){const go=n=>{S.mark=Math.max(0,Math.min(42,n));save()};const one=i=>h('div',{},h('h2',{textContent:label(i)}),h('p',{className:'verse',lang:'hi',textContent:HC[i][0].replace('। ','।\n')}),h('p',{lang:'hi',textContent:HC[i][1]}));
return card('श्री हनुमान चालीसा',B(full?'One verse at a time':'Read in full',()=>{full=!full;render()}),full?HC.map((_,i)=>one(i)):[one(S.mark),h('progress',{max:43,value:S.mark+1,ariaLabel:'Reading progress'}),row(B('Previous',()=>go(S.mark-1)),B('Next',()=>go(S.mark+1)),B('Start again',()=>go(0)))])}
function calendar(){const k=dateKey(),f=new Date(k+'T12:00');f.setDate(1);f.setMonth(f.getMonth()+mon);const y=f.getFullYear(),m=f.getMonth(),first=Object.keys(S.days).sort()[0];
const cells=Array.from({length:(f.getDay()+6)%7},()=>h('span'));
for(let n=1;n<=new Date(y,m+1,0).getDate();n++){const x=fmt(new Date(y,m,n,12)),r=S.days[x];cells.push(B(n+(r?.score>=80?'✓':r?.score!==undefined?'●':x===k?'○':x<k&&x>=first?'✕':''),()=>{sel=x;render()},{disabled:x>k,ariaLabel:`${x} ${r?.score??'not submitted'}`}))}
const d=S.days[sel],move=n=>()=>{mon+=n;render()};
return [card(f.toLocaleDateString('en-IN',{month:'long',year:'numeric'}),row(B('« Year',move(-12)),B('‹ Month',move(-1)),B('Month ›',move(1)),B('Year »',move(12))),h('div',{className:'cal'},['M','T','W','T','F','S','S'].map(t=>h('b',{textContent:t})),cells),h('small',{textContent:'✓ 80+  ● submitted below 80  ✕ not submitted  ○ today'})),
sel&&card(sel,h('p',{textContent:d?`${d.score===undefined?'Not submitted':'Score '+d.score}. Water ${sum(d.water,'ml')} ml. Study ${sum(d.study,'min')} min. ${d.note} ${(d.promises||[]).join(' ')}`:'No record.'}))].filter(Boolean)}
const area=(name,value,set)=>h('label',{},name,h('textarea',{rows:2,value,onchange:e=>{set(e.target.value.slice(0,5000));save()}}));
function plan(){return [card('My two promises',S.promises.map((v,i)=>area('Promise '+(i+1),v,x=>S.promises[i]=x))),card('Top 3 priorities',S.top.map((v,i)=>area('Priority '+(i+1),v,x=>S.top[i]=x))),
card('Goals',S.goals.map(g=>h('div',{},row(h('span',{textContent:`${g.done?'✓ ':''}${g.t}${g.date?' by '+g.date:''}`}),B(g.done?'Reopen':'Done',()=>{g.done=!g.done;save()}),B('Edit',()=>{g.t=ask('Goal',g.t)||g.t;g.date=ask('Target date (YYYY-MM-DD)',g.date)??g.date;save()}),B('Delete',()=>{if(confirm('Delete goal?')){S.goals=S.goals.filter(x=>x!==g);save()}})),area('Progress note',g.note||'',x=>g.note=x))),B('Add goal',()=>{const t=ask('Goal');if(t){S.goals.push({id:uid(),t,date:ask('Target date (YYYY-MM-DD)')||''});save()}})),
card('Weekly review',area('What went well, what to change',S.week,x=>S.week=x))]}
function extras(){return [card('About me',['Name','Introduction','Mission','Goals','Skills','Interests'].map(f=>area(f,S.me[f]??(f==='Name'?'Deepak Madnani':''),x=>S.me[f]=x))),
card('Export and reminders',row(B('Export CSV',()=>dl('sankalp.csv','date,score,water_ml,study_min,habit\n'+Object.entries(S.days).map(([k,d])=>[k,d.score??'',sum(d.water,'ml'),sum(d.study,'min'),d.bad].join()).join('\n'))),
B('Daily reminder file',()=>{const t=ask('Time, 24-hour HH:MM','21:00');if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(t))return;dl('sankalp.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//DEEPLIT//Sankalp//EN','BEGIN:VEVENT','UID:'+uid(),'DTSTAMP:20260101T000000Z','DTSTART:'+dateKey().replaceAll('-','')+'T'+t.replace(':','')+'00','DURATION:PT5M','RRULE:FREQ=DAILY','SUMMARY:Sankalp','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Sankalp','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n'))})),h('small',{textContent:'Open the reminder file in your calendar app.'}))]}
const views={Home:home,Stats:stats,Chalisa:()=>[reader(),...chalisa()],Calendar:calendar,Plan:plan,Menu:()=>[card('Go to',row(B('📅 Calendar',()=>go('Calendar')),B('🎯 Goals and promises',()=>go('Plan')))),...menu(),...extras()]};
function render(){theme();if(!S)return gate();for(const [k,v] of Object.entries({goals:[],promises:['',''],top:['','',''],me:{},week:'',mark:0}))S[k]??=v;app.className=tab!==shown?'enter':'';if(tab!==shown)lastScore=lastWater=0;shown=tab;app.replaceChildren(...views[tab]());nav.replaceChildren(...['Home','Stats','+','Chalisa','Menu'].map((n,i)=>n==='+'?B('＋',quick,{className:'fab',ariaLabel:'Quick actions'}):B(['🏠','📊','','📖','☰'][i]+'\n'+n,()=>go(n),{ariaLabel:n,ariaCurrent:n===tab?'page':null})))}
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
render();
