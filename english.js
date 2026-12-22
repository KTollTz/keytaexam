{
const {scene,vpic}=ART;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* pictures only move while they are on screen */
const picIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('play',e.isIntersecting))):null;
const watch=box=>box.querySelectorAll('.scene').forEach(s=>picIO?picIO.observe(s):s.classList.add('play'));
function setPic(box,name){
  if(box.dataset.n===name) return;
  box.dataset.n=name;
  const old=box.querySelector('.scene');if(old&&picIO) picIO.unobserve(old);
  box.innerHTML=scene(name,'swapin');watch(box);
}

/* read aloud with the browser's own English voice */
const canSay='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
if(!canSay) document.documentElement.classList.add('nosay');
const sayBtn=t=>`<button type="button" class="say" data-say="${t.replace(/"/g,'&quot;')}" aria-label="ฟังเสียง: ${t.replace(/"/g,'&quot;')}"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/></svg></button>`;
document.addEventListener('click',e=>{
  const b=e.target.closest('.say');if(!b||!canSay) return;
  e.preventDefault();speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(b.dataset.say);u.lang='en-US';u.rate=.85;
  $$('.say.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  u.onend=u.onerror=()=>b.classList.remove('on');
  speechSynthesis.speak(u);
});

/* chip group; returns a function that picks by index */
function chips(box,items,onPick,start=0){
  box.innerHTML=items.map((it,i)=>`<button type="button" class="chip" aria-pressed="false" data-i="${i}">${it}</button>`).join('');
  const pick=(i,user)=>{[...box.children].forEach((c,j)=>c.setAttribute('aria-pressed',i===j));onPick(i,user)};
  box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b) pick(+b.dataset.i,true)});
  if(start!=null) pick(start);
  return pick;
}

/* ---------- sentence line: words keep their identity and glide to the new place ---------- */
function Line(el){
  const m=new Map();
  return toks=>{
    const first=new Map();
    m.forEach((n,k)=>{first.set(k,n.getBoundingClientRect());n.getAnimations&&n.getAnimations().forEach(a=>a.cancel())});
    const base=el.getBoundingClientRect(),keep=new Set(toks.map(t=>t.id));
    m.forEach((n,k)=>{
      if(keep.has(k)) return;
      m.delete(k);n.remove();
      if(reduce||!n.animate) return;
      const r=first.get(k),c=n.cloneNode(true);
      c.classList.add('fall');c.setAttribute('aria-hidden','true');
      c.style.left=r.left-base.left+'px';c.style.top=r.top-base.top+'px';
      el.appendChild(c);
      c.animate([{transform:'none',opacity:1},{transform:'translateY(70px) rotate(24deg)',opacity:0}],{duration:600,easing:'cubic-bezier(.5,0,.9,.6)',fill:'forwards'}).onfinish=()=>c.remove();
    });
    toks.forEach(t=>{
      let n=m.get(t.id);
      if(!n){n=document.createElement('span');m.set(t.id,n)}
      n.className='w '+(t.k||'');
      if(n.textContent!==t.t) n.textContent=t.t;
      el.appendChild(n);
    });
    if(reduce||!el.animate) return;
    toks.forEach((t,i)=>{
      const n=m.get(t.id),f=first.get(t.id);
      if(!f){n.animate([{transform:'translateY(-34px) scale(.5)',opacity:0},{transform:'none',opacity:1}],{duration:520,delay:first.size?160:i*70,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'});return}
      const l=n.getBoundingClientRect(),dx=f.left-l.left,dy=f.top-l.top;
      if(Math.abs(dx)+Math.abs(dy)<1) return;
      const lift=t.hop?-46:0;
      n.style.zIndex=t.hop?2:1;
      n.animate([{transform:`translate(${dx}px,${dy}px)`,easing:lift?'cubic-bezier(.3,0,.6,1)':'cubic-bezier(.4,0,.2,1)'},...(lift?[{transform:`translate(${dx/2}px,${dy/2+lift}px) rotate(-5deg)`,easing:'cubic-bezier(.4,0,.4,1)'}]:[]),{transform:'none'}],{duration:760});
    });
  };
}

/* ---------- grammar engine ---------- */
const SUB={I:'ฉัน',you:'คุณ',he:'เขา',she:'เธอ',we:'พวกเรา',they:'พวกเขา'};
const IS={I:'am',you:'are',he:'is',she:'is',we:'are',they:'are'},WAS={I:'was',you:'were',he:'was',she:'was',we:'were',they:'were'};
const V=[
  ['sing','singing','a song','ร้องเพลง','sing'],['read','reading','a book','อ่านหนังสือ','read'],['ride','riding','a bike','ขี่จักรยาน','bike'],
  ['cook','cooking','spaghetti','ทำสปาเกตตี','cook'],['play','playing','the piano','เล่นเปียโน','piano'],['swim','swimming','','ว่ายน้ำ','swim'],
  ['drive','driving','a car','ขับรถ','drive'],['dance','dancing','','เต้นรำ','dance'],['speak','speaking','English','พูดภาษาอังกฤษ','speak']
].map(([v,g,o,th,p])=>({v,g,o,th,p}));
const by=v=>V.find(x=>x.v===v);
const KIND={
  can:{n:'can',aux:()=>'can',r:v=>[['v',v.v]]},
  could:{n:'could',aux:()=>'could',r:v=>[['v',v.v]]},
  now:{n:'am / is / are able to',be:1,aux:s=>IS[s],r:v=>[['a','able to'],['v',v.v]]},
  was:{n:'was / were able to',be:1,aux:s=>WAS[s],r:v=>[['a','able to'],['v',v.v]]},
  wba:{n:'will be able to',aux:()=>'will',r:v=>[['b','be'],['a','able to'],['v',v.v]]},
  fs:{n:'will (Future Simple)',aux:()=>'will',r:v=>[['v',v.v]]},
  fc:{n:'will be -ing (Future Continuous)',aux:()=>'will',r:v=>[['b','be'],['v',v.g]]}
};
function build(kind,form,s,v,time){
  const K=KIND[kind],q=form==='q',sub=q&&s==='I'?'you':s;
  const S={id:'s',k:'s',t:sub},A={id:'m',k:K.be?'b':'m',t:K.aux(sub),hop:1};
  const out=q?[A,S]:[S,A];
  if(form==='n') out.push({id:'n',k:'n',t:'not'});
  K.r(v).forEach(([k,t])=>out.push({id:k,k,t}));
  if(v.o) out.push({id:'o',k:'o',t:v.o});
  if(time) out.push({id:'t',k:'t',t:time});
  out[0]={...out[0],t:cap(out[0].t)};
  out[out.length-1]={...out[out.length-1],t:out[out.length-1].t+(q?'?':'.')};
  return out;
}
const plain=t=>t.map(x=>x.t).join(' ');
const SHORT=[['can not',"can't"],['could not',"couldn't"],['will not',"won't"],['is not',"isn't"],['are not',"aren't"],['was not',"wasn't"],['were not',"weren't"],['I am not',"I'm not"]];
const short=s=>SHORT.reduce((a,[x,y])=>a.replace(x,y),s);
function thai(kind,form,s,v){
  const q=form==='q',n=form==='n',S=SUB[q&&s==='I'?'you':s],no=n?'ไม่':'',end=q?'ไหม':'';
  if(kind==='fs') return `${S}จะ${no}${v.th}${end}`;
  if(kind==='fc') return n?`${S}จะไม่ได้กำลัง${v.th}อยู่`:`${S}จะกำลัง${v.th}อยู่${q?'หรือเปล่า':''}`;
  const pre=kind==='could'||kind==='was'?'(ในอดีต) ':'',will=kind==='wba'?'จะ':'';
  return `${pre}${S}${will}${no}สามารถ${v.th}ได้${end}`;
}
const LAB={s:'S',m:null,n:'not',b:null,a:'able to',v:'Vinf',o:'ส่วนขยาย'};
const formula=(kind,form)=>build(kind,form,'I',by('read')).map(t=>{
  const K=KIND[kind];
  const txt=t.id==='m'?(kind==='now'?'am/is/are':kind==='was'?'was/were':K.aux('I')):t.id==='v'&&kind==='fc'?'V-ing':t.id==='b'?'be':LAB[t.id];
  return t.id==='o'?'':`<span class="w ${t.k}">${txt}</span>`}).filter(Boolean).join('+')+(form==='q'?'?':'');
const FORMS=[['p','บอกเล่า'],['n','ปฏิเสธ'],['q','คำถาม']];

/* ---------- hero ---------- */
{
  const line=Line($('#hLine')),SEQ=[['can','sing','I'],['fs','dance','she'],['can','ride','they'],['fc','read','he']];
  let si=0,f=0,auto=true;
  const draw=()=>{const [k,v,s]=SEQ[si];line(build(k,FORMS[f][0],s,by(v)));setPic($('#hPic'),by(v).p)};
  const pick=chips($('#hForm'),FORMS.map(x=>x[1]),(i,user)=>{f=i;if(user) auto=false;draw()});
  if(!reduce) setInterval(()=>{
    if(!auto||document.hidden||scrollY>700) return;
    if(f===2) si=(si+1)%SEQ.length;
    pick((f+1)%3);
  },2600);
}

/* ---------- plan ---------- */
{
  const PLAN=[['09:00–10:00','บทที่ 1–2','ปูพื้นบล็อกคำ และกฎ 3 ข้อของ Modal'],['10:15–11:30','บทที่ 3–4','can / could / be able to และเครื่องแปลงประโยค'],['13:00–14:30','บทที่ 5–8','Future ทั้งสองแบบ และเกมคำบอกเวลา'],['14:45–16:00','ศัพท์หน้า 36, 40, 46','ท่องจากหนังสือ แล้วเสริมด้วยบทที่ 9'],['16:15–17:15','เรื่องอ่านหน้า 47','ฝึกวิธีในบทที่ 10 แล้วอ่านหน้า 47 สองรอบ'],['19:00–20:30','บทที่ 11–13','ข้อเขียน ข้อสอบจำลอง แล้วทวนข้อที่ผิด']];
  let done=[];try{done=JSON.parse(localStorage.getItem('eng-plan')||'[]')}catch(e){}
  if(!Array.isArray(done)) done=[];
  $('#planL').innerHTML=PLAN.map(([t,h,d],i)=>`<li><label><input type="checkbox" id="pl${i}" ${done.includes(i)?'checked':''}><span class="tm">${t}</span><span><b>${h}</b><small>${d}</small></span></label></li>`).join('');
  const upd=()=>{
    const on=$$('#planL input').flatMap((c,i)=>c.checked?[i]:[]);
    $('#sunb').style.left=`calc(4% + ${on.length/PLAN.length} * (92% - 44px))`;
    $('#planN').textContent=on.length===PLAN.length?'ครบแล้ว พักผ่อนได้เลย':`ทำแล้ว ${on.length} จาก ${PLAN.length}`;
    try{localStorage.setItem('eng-plan',JSON.stringify(on))}catch(e){}
  };
  $('#planL').addEventListener('change',upd);upd();
}

/* ---------- 1 verb forms ---------- */
{
  const F=[['sing','sings','sang','singing','ร้องเพลง','sing'],['read','reads','read','reading','อ่าน (V2 เขียนเหมือนเดิม แต่อ่านว่า “เรด”)','read'],['swim','swims','swam','swimming','ว่ายน้ำ','swim'],['play','plays','played','playing','เล่น','piano']];
  chips($('#vfC'),F.map(x=>x[0]),i=>{const [a,s,p,g,th,pic]=F[i];
    $('#vfO').innerHTML=`<div class="pop">${scene(pic)}<div class="f" style="margin-top:12px"><span class="w v">${a}</span> Vinf ใช้หลัง can, could, will, able to</div><div class="f"><span class="w o">${s}</span> เติม s (ไม่ใช้หลัง Modal)</div><div class="f"><span class="w o">${p}</span> V2 อดีต (ไม่ใช้หลัง Modal)</div><div class="f"><span class="w v">${g}</span> V-ing ใช้ใน Future Continuous</div><p style="margin:0;color:var(--mute)">แปลว่า ${th}</p></div>`;watch($('#vfO'))});
}

/* ---------- 2 modal family ---------- */
{
  const M=[
    ['can','สามารถ (ตอนนี้)',['I','can','speak','English.'],'ฉันพูดภาษาอังกฤษได้','speak'],
    ['could','สามารถ (ในอดีต)',['I','could','swim','when I was six.'],'ฉันว่ายน้ำได้ตอนหกขวบ','swim'],
    ['may','อาจจะ',['It','may','rain','tonight.'],'คืนนี้ฝนอาจจะตก','rain'],
    ['might','อาจจะ (มั่นใจน้อยกว่า may)',['She','might','go','to the beach.'],'เธออาจจะไปทะเล','beach'],
    ['shall','จะ / ชวนทำด้วยกัน',['We','shall','dance','tonight.'],'คืนนี้เราจะเต้นรำกัน (มักเจอในคำชวน: Shall we dance?)','dance'],
    ['should','ควร',['You','should','sleep','early.'],'คุณควรนอนเร็ว','sleep'],
    ['must','ต้อง',['You','must','pass','the exam.'],'คุณต้องสอบให้ผ่าน','exam'],
    ['will','จะ',['I','will','fly','to Japan.'],'ฉันจะบินไปญี่ปุ่น','plane']];
  const line=Line($('#mdL'));
  chips($('#mdC'),M.map(x=>x[0]),i=>{const [m,th,s,t,p]=M[i];
    line(s.map((w,j)=>({id:'smvo'[j],k:'smvo'[j],t:w})));setPic($('#mdP'),p);
    $('#mdO').innerHTML=`<p class="pop" style="margin:0"><b>${m}</b> = ${th}<br>${t}</p>${sayBtn(s.join(' '))}`});
  const T=(id,k,t)=>({id,k,t});
  const R=[
    ['หลัง Modal เป็น Vinf เสมอ','ประธานเป็น He, She, It ก็ห้ามเติม s ที่กริยา',[T('s','s','She'),T('m','m','can'),T('v','v','sing'),T('x','x','s')],[T('s','s','She'),T('m','m','can'),T('v','v','sing')]],
    ['ไม่มี to คั่น','วางกริยาหลักต่อจาก Modal ได้เลย (be able to มี to อยู่แล้ว ถือเป็นคำชุดเดียวกัน)',[T('s','s','I'),T('m','m','must'),T('x','x','to'),T('v','v','go')],[T('s','s','I'),T('m','m','must'),T('v','v','go')]],
    ['ปฏิเสธใส่ not หลัง Modal ได้เลย',"ไม่ต้องใช้ don't หรือ doesn't มาช่วย",[T('s','s','I'),T('x','x',"don't"),T('m','m','can'),T('v','v','swim')],[T('s','s','I'),T('m','m','can'),T('n','n','not'),T('v','v','swim')]]];
  $('#rules').innerHTML=R.map((r,i)=>`<div class="card rv"><h3>${r[0]}</h3><div class="line" id="ru${i}"></div><button type="button" class="btn acc" data-r="${i}">แก้ให้ถูก</button><p style="margin-top:12px">${r[1]}</p></div>`).join('');
  const ls=R.map((r,i)=>{const l=Line($('#ru'+i));l(r[2]);return l}),fixed=R.map(()=>false);
  $('#rules').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b) return;const i=+b.dataset.r;fixed[i]=!fixed[i];ls[i](R[i][fixed[i]?3:2]);b.textContent=fixed[i]?'ดูแบบผิดอีกครั้ง':'แก้ให้ถูก'});
}

/* ---------- 3 life ---------- */
{
  const T=(id,k,t)=>({id,k,t});
  const D=[
    ['ตอนเด็ก','อดีต','fall',[T('s','s','I'),T('m','m','could'),T('n','n','not'),T('v','v','ride'),T('o','o','a bike'),T('t','t','when I was five.')],'ตอนห้าขวบ ฉันขี่จักรยานไม่ได้',"พูดอีกแบบ: I wasn't able to ride a bike when I was five."],
    ['ตอนนี้','ปัจจุบัน','bike',[T('s','s','I'),T('m','m','can'),T('v','v','ride'),T('o','o','a bike'),T('t','t','now.')],'ตอนนี้ฉันขี่จักรยานได้แล้ว','พูดอีกแบบ: I am able to ride a bike now.'],
    ['อีกไม่กี่ปี','อนาคต','drive',[T('s','s','I'),T('m','m','will'),T('b','b','be'),T('a','a','able to'),T('v','v','drive'),T('o','o','a car'),T('t','t','in the future.')],'ในอนาคตฉันจะขับรถได้','can ไม่มีรูปอนาคต จะพูดว่า will can ไม่ได้ ต้องใช้ will be able to']];
  const box=$('#life'),line=Line($('#lfL'));
  box.insertAdjacentHTML('beforeend',D.map((d,i)=>`<button type="button" data-i="${i}">${d[0]}<small>${d[1]}</small></button>`).join(''));
  const go=i=>{const d=D[i];box.querySelector('i').style.transform=`translateX(${i*100}%)`;
    box.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
    line(d[3]);setPic($('#lfP'),d[2]);$('#lfO').innerHTML=`<div class="pop" style="text-align:center"><p style="margin:0 0 8px"><b>${d[4]}</b><br>${d[5]}</p>${sayBtn(short(plain(d[3])))}</div>`};
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(b) go(+b.dataset.i)});go(0);
}

/* ---------- 4 transformer ---------- */
{
  const line=Line($('#swL')),st={k:'can',s:'I',v:V[0],f:'p'},ks=['can','could','now','was','wba'];let ready=false;
  const draw=()=>{
    if(!ready) return;
    const t=build(st.k,st.f,st.s,st.v),full=plain(t),sh=short(full);
    line(t);setPic($('#swP'),st.v.p);
    $('#swO').innerHTML=`<div class="pop"><div class="f">${formula(st.k,st.f)}</div><p class="en">${full}</p>${st.f==='n'?`<p>รูปย่อ: <b>${sh}</b>${st.k==='can'?' (รูปเต็มนิยมเขียนติดกันว่า cannot)':''}</p>`:''}<p>${thai(st.k,st.f,st.s,st.v)}</p>${st.f==='q'&&st.s==='I'?'<p class="okc">ถามคนตรงหน้า I จึงเปลี่ยนเป็น you</p>':''}${st.f==='q'&&(st.k==='now'||st.k==='was')?'<p class="okc">ย้ายแค่ verb to be ส่วน able to อยู่ที่เดิม</p>':''}${st.f==='n'&&st.k==='wba'?'<p class="okc">not อยู่หลัง will ไม่ใช่หลัง be</p>':''}${sayBtn(sh)}</div>`;
  };
  chips($('#swK'),ks.map(k=>KIND[k].n),i=>{st.k=ks[i];draw()});
  chips($('#swS'),Object.keys(SUB).map(cap),i=>{st.s=Object.keys(SUB)[i];draw()});
  chips($('#swV'),V.map(v=>v.th),i=>{st.v=V[i];draw()});
  chips($('#swF'),FORMS.map(f=>f[1]),i=>{st.f=FORMS[i][0];draw()});
  ready=true;draw();
  $('#talk').innerHTML=`${scene('speak')}<p style="margin:10px 0"><b>Can <span class="badc">you</span> speak English?</b><br>Yes, <span class="badc">I</span> can. / No, <span class="badc">I</span> can't.</p>`;
}

/* ---------- 5, 6 future ---------- */
function futureBox(id,kind,subj,verb,time,timeTh,extra){
  const line=Line($(`#${id}L`));
  chips($(`#${id}F`),FORMS.map(f=>f[1]),i=>{
    const f=FORMS[i][0],t=build(kind,f,subj,by(verb),time),sh=short(plain(t));
    line(t);
    $(`#${id}O`).innerHTML=`<div class="pop"><div class="f mid">${formula(kind,f)}</div><p style="margin:0 0 8px">${timeTh} ${thai(kind,f,subj,by(verb))}${f==='n'?`<br>รูปย่อ: <b>${sh}</b>`:''}<br>${extra[i]}</p>${sayBtn(sh)}</div>`;
  });
}
futureBox('fs','fs','she','cook','tomorrow','พรุ่งนี้',['She ก็ใช้ will เฉย ๆ และ cook ไม่เติม s','will + not = won\'t','will กระโดดไปหน้า She ที่เหลืออยู่ที่เดิม']);
futureBox('fc','fc','they','swim','at 4 p.m. tomorrow','พรุ่งนี้ตอนสี่โมงเย็น',['ครบสามบล็อก: will + be + swimming','not อยู่ระหว่าง will กับ be','ย้ายแค่ will ส่วน be กับ V-ing อยู่ที่เดิม']);
const figs=a=>a.map(([p,h,en,th])=>`<figure>${scene(p)}<figcaption><b>${h}</b>${en}<i>${th}</i></figcaption></figure>`).join('');
$('#fsU').innerHTML=figs([['phone','ตัดสินใจทันที',"The phone is ringing. I'll get it!",'โทรศัพท์ดัง เดี๋ยวรับเอง'],['rain','คาดเดาอนาคต','I think it will rain.','ฉันคิดว่าฝนจะตก'],['promise','สัญญา','I promise I will help you.','ฉันสัญญาว่าจะช่วยเธอ'],['box','เสนอตัวช่วย',"That looks heavy. I'll help you.",'ดูหนักนะ เดี๋ยวช่วย']]);
$('#fcU').innerHTML=figs([['sleep','เวลาเจาะจง','I will be sleeping at midnight.','เที่ยงคืนฉันจะกำลังหลับอยู่'],['beach','เวลานี้ของวันหน้า','This time next week, we will be lying on the beach.','เวลานี้สัปดาห์หน้า พวกเราจะกำลังนอนอยู่ที่ชายหาด'],['dinner','กำลังทำอยู่ตอนมีอะไรแทรก','We will be having dinner when you arrive.','ตอนเธอมาถึง พวกเราจะกำลังกินข้าวเย็นอยู่']]);

/* -ing speller */
{
  const L=(s,k,p)=>[...s].map((c,i)=>({id:p+i,k,t:c}));
  const W=[['read → เติมเลย','read','read','','แบบปกติ เติม ing ได้เลย: read → <b>reading</b>, play → playing, cook → cooking'],
    ['drive → ตัด e','drive','driv','','ลงท้าย e ตัด e ทิ้งก่อน: drive → <b>driving</b>, dance → dancing, write → writing'],
    ['swim → เบิ้ลตัวท้าย','swim','swim','m','พยางค์เดียว สระเสียงสั้นตัวเดียว ตัวสะกดตัวเดียว ให้เบิ้ลตัวท้าย: swim → <b>swimming</b>, run → running, sit → sitting'],
    ['lie → ie เป็น y','lie','l','y','ลงท้าย ie เปลี่ยนเป็น y: lie → <b>lying</b>, die → dying']];
  const line=Line($('#ingL'));let tm;
  chips($('#ingC'),W.map(w=>w[0]),i=>{const [,a,b,x,t]=W[i];clearTimeout(tm);
    line(L(a,'v','c'));$('#ingO').innerHTML='&nbsp;';
    tm=setTimeout(()=>{line([...L(b,'v','c'),...L(x,'t','x'),...L('ing','m','g')]);$('#ingO').innerHTML=t},reduce?0:850)});
}

/* ---------- 7 evening slider ---------- */
{
  const E=[[18,19,'dinner','having dinner','กินข้าวเย็น','#ffc83d','มื้อเย็น'],[19,20.5,'read','reading a book','อ่านหนังสือ','#55d69b','อ่านหนังสือ'],[20.5,21.5,'tv','watching TV','ดูทีวี','#ff8f7d','ดูทีวี'],[21.5,23,'sleep','sleeping','นอนหลับ','#c5b1ff','นอน']];
  $('#eve').innerHTML=E.map(e=>`<span style="width:${(e[1]-e[0])/5*100}%;background:${e[5]}">${e[6]}</span>`).join('')+'<i></i>';
  const line=Line($('#evL'));let last=-1;
  const draw=()=>{
    const v=+$('#evR').value,i=v>=23?3:E.findIndex(e=>v>=e[0]&&v<e[1]),e=E[i],h=Math.floor(v),mm=Math.round((v-h)*60);
    const en=`${h-12}${mm?'.'+mm:''} p.m.`;
    $('#eve i').style.left=`clamp(3px,${(v-18)/5*100}%,calc(100% - 3px))`;
    $('#evT').textContent=`At ${en} tomorrow,`;
    if(i===last) return;last=i;
    $$('#eve span').forEach((s,j)=>s.classList.toggle('on',i===j));
    setPic($('#evP'),e[2]);
    const [g,...o]=e[3].split(' ');
    line([{id:'s',k:'s',t:'I'},{id:'m',k:'m',t:'will'},{id:'b',k:'b',t:'be'},{id:'v'+i,k:'v',t:g+(o.length?'':'.')},...(o.length?[{id:'o'+i,k:'o',t:o.join(' ')+'.'}]:[])]);
    const base={dinner:'have dinner',read:'read a book',tv:'watch TV',sleep:'sleep early'}[e[2]];
    $('#evO').innerHTML=`ณ เวลานั้น ฉันจะ<b>กำลัง${e[4]}อยู่</b><br><span style="color:var(--mute)">ถ้าไม่บอกเวลาเจาะจง: I will ${base} tomorrow.</span>`;
  };
  $('#evR').addEventListener('input',draw);draw();
}

/* ---------- 8 sorter ---------- */
{
  const B=[['could','ทำได้ในอดีต'],['can','ทำได้ตอนนี้'],['will + Vinf','จะทำ เวลากว้าง ๆ'],['will be + V-ing','กำลังทำ ณ เวลาเจาะจง']];
  const W=[['yesterday',0,'เมื่อวาน'],['when I was young',0,'ตอนฉันยังเด็ก'],['two years ago',0,'สองปีก่อน'],['last night',0,'เมื่อคืน'],['now',1,'ตอนนี้'],['these days',1,'ช่วงนี้'],['tomorrow',2,'พรุ่งนี้'],['next year',2,'ปีหน้า'],['soon',2,'เร็ว ๆ นี้'],['in 2050',2,'ในปี 2050'],['at 8 p.m. tomorrow',3,'พรุ่งนี้ตอนสองทุ่ม'],['this time next week',3,'เวลานี้ของสัปดาห์หน้า'],['at this time tomorrow',3,'เวลานี้ของพรุ่งนี้'],['when you arrive tonight',3,'ตอนที่คุณมาถึงคืนนี้']];
  const box=$('#sorter');let q,i,miss,busy;
  const start=()=>{q=shuffle([...W]);i=0;miss=0;busy=false;
    box.innerHTML=`<p id="soN" style="margin:0"></p><div><span class="scard" id="soC"></span></div><div class="bks">${B.map((b,j)=>`<button type="button" class="bk" data-b="${j}"><b>${b[0]}</b><small>${b[1]}</small></button>`).join('')}</div><p id="soH" style="min-height:3.4em;margin:12px 0 0" aria-live="polite">แตะกล่องที่เข้ากับคำด้านบน</p>`;next()};
  const next=()=>{const c=$('#soC');busy=false;
    if(i>=q.length){c.textContent=miss?`จบแล้ว พลาด ${miss} ครั้ง`:'จบแล้ว ไม่พลาดเลย';$('#soN').textContent='';$('#soH').innerHTML='<button type="button" class="btn acc" id="soR">เล่นใหม่</button>';return}
    c.textContent=q[i][0];$('#soN').textContent=`คำที่ ${i+1} จาก ${q.length}`;
    if(!reduce) c.animate([{transform:'translateY(-24px) scale(.8)',opacity:0},{transform:'none',opacity:1}],{duration:380,easing:'cubic-bezier(.2,1.2,.4,1)'})};
  box.addEventListener('click',e=>{
    if(e.target.closest('#soR')){start();return}
    const b=e.target.closest('.bk');if(!b||busy||i>=q.length) return;
    const [w,a,th]=q[i],c=$('#soC');
    if(+b.dataset.b!==a){miss++;b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('#soH').innerHTML=`<b>${w}</b> แปลว่า “${th}” ลองอีกครั้ง`;return}
    busy=true;$('#soH').innerHTML=`<b class="okc">ถูกต้อง</b> ${w} = ${th}`;
    const land=()=>{b.insertAdjacentHTML('beforeend',`<em>${w}</em>`);b.classList.add('good');setTimeout(()=>b.classList.remove('good'),500);i++;next()};
    if(reduce){land();return}
    const r=c.getBoundingClientRect(),t=b.getBoundingClientRect(),dx=t.left+t.width/2-r.left-r.width/2,dy=t.top+t.height*.6-r.top-r.height/2;
    c.animate([{transform:'none'},{transform:`translate(${dx*.4}px,${dy*.3-30}px) scale(.9)`,offset:.35},{transform:`translate(${dx}px,${dy}px) scale(.35)`,opacity:.6}],{duration:480,easing:'cubic-bezier(.4,0,.3,1)'});
    setTimeout(land,470);
  });
  start();
}

/* ---------- 9 vocabulary ---------- */
const VOC=[
  ['doctor','doctor','หมอ','A doctor helps sick people.',0],['engineer','engineer','วิศวกร','An engineer designs bridges.',0],['chef','chef','เชฟ พ่อครัว แม่ครัว','The chef cooks in a hotel.',0],['farmer','farmer','เกษตรกร','A farmer grows rice.',0],['pilot','pilot','นักบิน','A pilot flies a plane.',0],['programmer','programmer','โปรแกรมเมอร์','A programmer writes code.',0],['police','police officer','ตำรวจ','A police officer keeps us safe.',0],['mechanic','mechanic','ช่างซ่อมรถ ช่างเครื่อง','The mechanic fixed my car.',0],['scientist','scientist','นักวิทยาศาสตร์','A scientist does experiments.',0],['teacher','teacher','ครู','My teacher explains it well.',0],
  ['interview','job interview','การสัมภาษณ์งาน','I have a job interview today.',1],['resume','résumé','ประวัติย่อสำหรับสมัครงาน','Send us your résumé.',1],['apply','apply for a job','สมัครงาน','She will apply for a job.',1],['hire','hire','จ้างงาน','They will hire ten people.',1],['employer','employer','นายจ้าง','My employer pays me.',1],['employee','employee','ลูกจ้าง พนักงาน','The company has 50 employees.',1],['unemployed','unemployed','ว่างงาน','He lost his job. He is unemployed.',1],['salary','salary','เงินเดือน','She gets a good salary.',1],['skill','skill','ทักษะ','English is a useful skill.',1],['experience','experience','ประสบการณ์','He has five years of experience.',1],['career','career','อาชีพการงานระยะยาว','She wants a career in music.',1],['parttime','part-time job','งานพิเศษ งานไม่เต็มเวลา','I have a part-time job on Sundays.',1],['deadline','deadline','กำหนดส่ง เส้นตาย','The deadline is Friday.',1],['automation','automation','การใช้เครื่องจักรทำงานแทนคน','Automation will change many jobs.',1]];
{
  const box=$('#voc');
  chips($('#vcC'),['ทั้งหมด','อาชีพ','ตลาดงาน','พลิกทุกใบ'],i=>{
    if(i===3){const all=[...box.children],up=!all.every(c=>c.getAttribute('aria-pressed')==='true');all.forEach((c,j)=>setTimeout(()=>c.setAttribute('aria-pressed',up),reduce?0:j*35));return}
    box.innerHTML=VOC.filter(v=>!i||v[4]===i-1).map(([p,w,th,ex])=>`<div class="vc" role="button" tabindex="0" aria-pressed="false" aria-label="${w}"><span><span class="vf">${vpic(p)}<b>${w}</b></span><span class="vf bk2"><b>${th}</b><small>${ex}</small>${sayBtn(w+'. '+ex)}</span></span></div>`).join('');
    if(!reduce) [...box.children].forEach((c,j)=>c.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:420,delay:Math.min(j,12)*35,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
  });
  const flip=c=>c.setAttribute('aria-pressed',c.getAttribute('aria-pressed')!=='true');
  box.addEventListener('click',e=>{if(e.target.closest('.say')) return;const c=e.target.closest('.vc');if(c) flip(c)});
  box.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('vc')){e.preventDefault();flip(e.target)}});
}

/* ---------- 10 reading ---------- */
{
  const R=[
    ['Why is it hard for graduates to find work?',['There are not enough jobs for everyone.','Universities are too expensive.','Companies pay low salaries.'],'e1','ในเรื่องพูดตรง ๆ ว่า “not enough jobs for everyone” ส่วนค่าเรียนแพงกับเงินเดือนน้อยอาจจริง แต่<b>ไม่มีในเรื่อง</b> จึงผิด'],
    ['Which workers may lose their jobs?',['Workers who do the same task every day','All workers in every company','Workers who learn new skills'],'e2','ระวังคำว่า <b>All</b> เรื่องบอกแค่คนที่ทำงานเดิมซ้ำ ๆ ทุกวัน'],
    ['What is Ploy worried about?',["She won't be able to find a job.","She won't be able to graduate.",'She will have to work with machines.'],'e3','“after I graduate” แปลว่าหลังเรียนจบ เธอไม่ได้กลัวเรียนไม่จบ แต่กลัวหางานไม่ได้ (มี won\'t be able to ให้เห็นด้วย)'],
    ['Why should students learn computer and language skills?',['Because many employers need them','Because they are easy','Because schools teach them for free'],'e4','ถาม Why ให้มองหา <b>because</b> ในเรื่อง คำตอบอยู่ข้างหลังพอดี'],
    ['What is a good way to start getting work experience?',['A part-time job in the school holidays','Finishing university quickly','Flying drones every weekend'],'e5','drone มีในเรื่องจริง แต่พูดถึงในฐานะ<b>อาชีพใหม่</b> ไม่ใช่วิธีหาประสบการณ์ นี่คือช้อยส์หลอกแบบจับคู่ผิด'],
    ['According to the teacher, what will many people be doing in ten years?',['Working from home','Studying at university','Looking for a teacher'],'e6','เรื่องใช้ Future Continuous: “will be working from home” คำว่า In ten years ตรงกับในคำถามพอดี']];
  const box=$('#rqs');
  box.innerHTML=R.map((r,i)=>`<div class="rq" data-i="${i}"><p>${i+1}. ${r[0]}</p>${shuffle(r[1].map((t,j)=>[t,j])).map(([t,j])=>`<button type="button" class="ro" data-j="${j}">${t}</button>`).join('')}<div class="rw"></div></div>`).join('');
  box.addEventListener('click',e=>{const b=e.target.closest('.ro');if(!b) return;const q=b.closest('.rq'),r=R[+q.dataset.i];if(q.dataset.done) return;
    q.dataset.done=1;const ok=b.dataset.j==='0';
    q.querySelector('[data-j="0"]').classList.add('right');if(!ok) b.classList.add('wrong');
    $$('#txt mark').forEach(m=>m.classList.toggle('on',m.id===r[2]));
    q.querySelector('.rw').innerHTML=`<p style="font-weight:400;margin:8px 0 0"><b class="${ok?'okc':'badc'}">${ok?'ถูกต้อง':'ยังไม่ใช่'}</b> ${r[3]} <a href="#${r[2]}">ดูหลักฐานในเรื่อง</a></p>`});
}

/* ---------- 11 writing ---------- */
const norm=s=>{
  let t=' '+s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.?!,]/g,' ').replace(/\s+/g,' ').trim()+' ';
  [["can't",'can not'],['cannot','can not'],["won't",'will not'],["n't",' not'],["i'm",'i am'],["'re",' are'],["'ll",' will'],["he's",'he is'],["it's",'it is']].forEach(([a,b])=>{t=t.split(a).join(b)});
  return t.replace(/\s+/g,' ').trim();
};
{
  /* sentence, command, accepted answers (first one is shown), steps */
  const W=[
    ['I can sing a song.','question',['Can you sing a song?','Can I sing a song?'],['กริยาช่วยคือ can','ย้าย can ไปหน้าสุด','ถามคนตรงหน้า I เปลี่ยนเป็น you แล้วปิดด้วย ?']],
    ['We can pass the exam.','past',['We could pass the exam.','We were able to pass the exam.'],['can เป็นปัจจุบัน','อดีตของ can คือ could','คำอื่นไม่เปลี่ยน pass ยังเป็น Vinf']],
    ['She can ride a bike.','negative',["She can't ride a bike."],['กริยาช่วยคือ can','ใส่ not ต่อท้าย: can not = can\'t','ride ไม่เติม s']],
    ['He could swim.','question',['Could he swim?'],['กริยาช่วยคือ could','ย้าย could ไปหน้า he','he ไม่ต้องเปลี่ยน มีแค่ I กับ You ที่สลับกัน']],
    ['They can speak English.','be able to',['They are able to speak English.'],['can ในปัจจุบัน = am / is / are able to','They ใช้ are','ตามด้วย Vinf: speak']],
    ['I am able to cook spaghetti.','negative',['I am not able to cook spaghetti.'],['กริยาช่วยคือ am','ใส่ not หลัง am','able to อยู่ครบเหมือนเดิม']],
    ['She is able to play the piano.','past',['She was able to play the piano.','She could play the piano.'],['is เป็นปัจจุบัน','อดีตของ is คือ was','able to play ไม่เปลี่ยน']],
    ['You are able to drive a car.','question',['Are you able to drive a car?','Am I able to drive a car?'],['กริยาช่วยคือ are','ย้าย are ไปหน้า you','อย่าลืม able to ต้องอยู่ครบ']],
    ["He can't finish his homework.",'past',["He couldn't finish his homework.","He wasn't able to finish his homework."],["can't เป็นปัจจุบัน ปฏิเสธ","อดีตของ can't คือ couldn't",'finish ไม่เติม ed เพราะอยู่หลัง Modal']],
    ['We were able to dance.','question',['Were we able to dance?','Were you able to dance?'],['กริยาช่วยคือ were','ย้าย were ไปหน้าประธาน','able to dance อยู่ที่เดิม']],
    ['I can dance to that song.','future',['I will be able to dance to that song.'],['ใช้ will can ไม่ได้','อนาคตของ can คือ will be able to','ตามด้วย Vinf: dance']],
    ['They will be able to pass the test.','negative',["They won't be able to pass the test."],['กริยาช่วยตัวแรกคือ will','ใส่ not หลัง will: will not = won\'t','be able to อยู่ครบ']]];
  const CMD={question:'Change into question.',negative:'Change into negative.',past:'Change into past.',future:'Change into future.','be able to':'Use be able to.'};
  const box=$('#wr'),done=new Set();let i=0;
  box.innerHTML=`<div class="chips" id="wrC" style="margin-top:0"></div><div id="wrB"></div>`;
  const pick=chips($('#wrC'),W.map((_,j)=>j+1),j=>{i=j;const [s,c]=W[j];
    $('#wrB').innerHTML=`<div class="pop"><p class="ask"><span class="en">${s}</span><span class="cmd">${CMD[c]}</span></p><form class="wi"><input id="wrI" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en" placeholder="พิมพ์ทั้งประโยค" aria-label="คำตอบของคุณ"><button class="btn acc">ตรวจคำตอบ</button></form><div id="wrM" aria-live="polite"></div><div class="row" style="margin-top:12px"><button type="button" class="btn ghost" data-w="sol">ดูเฉลย</button><button type="button" class="btn ghost" data-w="next">ข้อต่อไป</button></div></div>`},null);
  const sol=w=>`<ol class="steps">${w[3].map(x=>`<li>${x}</li>`).join('')}</ol><p class="en okc" style="margin:8px 0 0">${w[2][0]} ${sayBtn(w[2][0])}</p>${w[2][1]?`<p style="margin:0;color:var(--mute)">ตอบแบบนี้ก็ได้: ${w[2][1]}</p>`:''}`;
  box.addEventListener('submit',e=>{e.preventDefault();
    const inp=$('#wrI'),w=W[i],raw=inp.value.trim(),a=norm(raw);if(!a){inp.focus();return}
    const ok=w[2].some(x=>norm(x)===a);
    inp.classList.toggle('good',ok);inp.classList.toggle('no',!ok);
    if(ok){
      done.add(i);$('#wrC').children[i].textContent=(i+1)+' ✓';
      const q=w[1]==='question';
      const warn=[/^[a-z]/.test(raw)?'ขึ้นต้นประโยคด้วยตัวพิมพ์ใหญ่':'',q&&!/\?$/.test(raw)?'คำถามต้องลงท้ายด้วย ?':'',!q&&!/\.$/.test(raw)?'ลงท้ายประโยคด้วยจุด .':''].filter(Boolean);
      $('#wrM').innerHTML=`<p class="okc" style="margin:12px 0 0"><b>ถูกต้อง</b>${done.size===W.length?' ทำครบทุกข้อแล้ว':''}</p>${warn.length?`<span class="tip">ในกระดาษคำตอบอย่าลืม: ${warn.join(' และ ')}</span>`:''}${sol(w)}`;
    }else{
      inp.classList.remove('shake');void inp.offsetWidth;inp.classList.add('shake');
      const best=w[2].map(x=>norm(x).split(' ')),u=a.split(' ');
      const at=Math.max(...best.map(b=>{let k=0;while(k<b.length&&b[k]===u[k])k++;return k}));
      const hint=at===0?'คำแรกยังไม่ใช่':at>=u.length?'มาถูกทางแล้ว แต่ประโยคยังไม่จบ':`ถูกมาถึง “${u.slice(0,at).join(' ')}” ดูคำถัดไปอีกที`;
      $('#wrM').innerHTML=`<p class="badc" style="margin:12px 0 0"><b>ยังไม่ใช่</b> ${hint}</p><p style="margin:0">ใบ้: ${w[3][0]}</p>`;
    }});
  box.addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b) return;
    if(b.dataset.w==='sol') $('#wrM').innerHTML=sol(W[i]);else pick((i+1)%W.length)});
  pick(0);

  const EX=[
    ['1. Can you play any instruments?','คุณเล่นเครื่องดนตรีอะไรได้บ้างไหม (can / can\'t)',[['กีตาร์','Yes, I can. I can play the guitar.','guitar'],['เปียโน','Yes, I can. I can play the piano.','piano'],['เล่นไม่ได้เลย',"No, I can't. I can't play any instruments.",'sing']],'คำว่า <b>any</b> ใช้ในคำถามกับปฏิเสธ ถ้าตอบว่าเล่นได้ ให้บอกชื่อเครื่องดนตรีไปเลย เช่น the guitar แทนที่จะเขียน I can play any instruments ซึ่งจะกลายเป็น “เล่นได้ทุกชนิด”'],
    ['2. What particular food or dish do you cook well?','คุณทำอาหารอะไรเก่ง (can / be able to)',[['ข้าวผัด','I can cook fried rice well.','cook'],['สปาเกตตี','I am able to cook spaghetti well.','cook'],['ไข่เจียว','I can make an omelette well.','cook']],'โจทย์ถาม well (ได้ดี) ใส่ well ไว้ท้ายประโยคด้วย'],
    ['3. What is something you were good at when you were younger?','ตอนเด็กคุณเก่งอะไร (could / was able to)',[['เต้น','I could dance well when I was younger.','dance'],['ร้องเพลง','I could sing well when I was younger.','sing'],['ว่ายน้ำ','I was able to swim well when I was younger.','swim']],'you were ในคำถาม ตอบเป็น <b>I was</b>'],
    ['4. What is something you were bad at when you were younger?',"ตอนเด็กคุณทำอะไรไม่เก่ง (couldn't / wasn't able to)",[['จักรยาน',"I couldn't ride a bike when I was younger.",'fall'],['ว่ายน้ำ',"I couldn't swim when I was younger.",'swim'],['ภาษาอังกฤษ',"I wasn't able to speak English when I was younger.",'speak']],"I ใช้ <b>wasn't</b> ไม่ใช่ weren't"]];
  $('#ex4').innerHTML=EX.map((x,j)=>`<div class="card rv"><h3 lang="en">${x[0]}</h3><p>${x[1]}</p><div id="xp${j}"></div><div class="chips" id="xc${j}"></div><div id="xo${j}"></div><span class="tip">${x[3]}</span></div>`).join('');
  EX.forEach((x,j)=>chips($('#xc'+j),x[2].map(y=>y[0]),k=>{const [,en,p]=x[2][k];setPic($('#xp'+j),p);$('#xo'+j).innerHTML=`<p class="en okc pop" style="margin:0">${en} ${sayBtn(en)}</p>`}));
}

/* ---------- 12 quiz ---------- */
{
  const sc=n=>()=>scene(n),vp=n=>()=>vpic(n);
  /* set, question, options (first is right), why, picture */
  const Q=[
    ['f','I think it ___ tomorrow.',['will rain','will raining','will be rain','rains yesterday'],'tomorrow กับ I think = คาดเดาอนาคต ใช้ will + Vinf · will raining ขาด be · will be rain ต้องเป็น raining',sc('rain')],
    ['f','At 8 p.m. tomorrow, I ___ a book.',['will be reading','will reading','am read','read'],'มีเวลาเจาะจง at 8 p.m. tomorrow ใช้ will + be + V-ing ครบสามบล็อก',sc('read')],
    ['f','This time next week, we ___ on the beach.',['will be lying','will lying','were lying','will be lie'],'This time next week เป็นคำบอกเวลาของ Future Continuous · lie → lying',sc('beach')],
    ['f','She ___ to the party tomorrow. She is sick.',["won't come","won't comes","doesn't will come",'will come not'],"ปฏิเสธคือ will not (won't) + Vinf ไม่เติม s และไม่ใช้ doesn't"],
    ['f','___ you ___ me tomorrow?',['Will / call','Will / calling','Do / will call','Are / call'],'คำถาม Future Simple: Will + S + Vinf ?'],
    ['f','___ they be ___ at 10 a.m. tomorrow?',['Will / studying','Will / study','Do / studying','Are / study'],'มี be อยู่แล้ว ข้างหลังต้องเป็น V-ing และขึ้นต้นด้วย Will',sc('study')],
    ['f','Which sentence is in the Future Continuous?',['He will be driving to work.','He will drive to work.','He is driving to work.','He drives to work.'],'ต้องเห็นครบ will + be + V-ing · is driving คือ Present Continuous',sc('drive')],
    ['f','A: The phone is ringing!  B: OK, I ___ it.',["'ll get","'ll getting",'got','be getting'],"ตัดสินใจทันทีตอนพูด ใช้ will + Vinf (I'll = I will)",sc('phone')],
    ['f','ข้อใดคือโครงสร้างปฏิเสธของ Future Continuous',['S + will not + be + V-ing','S + will + be + not + V-ing','S + will not + V-ing','S + not + will be + V-ing'],'not อยู่หลัง will เสมอ แล้วตามด้วย be + V-ing'],
    ['f','คำบอกเวลาใดเหมาะกับ Future Continuous ที่สุด',['at this time tomorrow','last week','every day','two days ago'],'at this time tomorrow = เวลานี้ของพรุ่งนี้ เจาะจงและเป็นอนาคต'],
    ['f',"Don't call me at midnight. I ___.",['will be sleeping','will sleeping','slept','will be sleep'],'at midnight เจาะจง ตอนนั้นจะกำลังหลับอยู่',sc('sleep')],
    ['f','I will call you when I ___ home.',['get','will get','got','will be getting'],'หลัง when ที่พูดถึงอนาคต ใช้ Present Simple ไม่ใส่ will ซ้ำ'],
    ['f','He will be working at noon. (Change into question.)',['Will he be working at noon?','Will be he working at noon?','Is he will working at noon?','Does he will be working at noon?'],'ย้ายแค่ will ตัวเดียวไปหน้าประธาน be working อยู่ที่เดิม'],
    ['f','Next year, I ___ to Japan.',['will fly','flew','will flying','will to fly'],'Next year เป็นอนาคตกว้าง ๆ ใช้ will + Vinf ห้ามมี to คั่น',sc('plane')],
    ['m','She can ___ very well.',['swim','swims','swimming','to swim'],'หลัง can เป็น Vinf ล้วน ๆ แม้ประธานเป็น She',sc('swim')],
    ['m','When I was five, I ___ ride a bike. I always fell.',["couldn't","can't","won't",'am not able to'],'When I was five เป็นอดีต และล้มตลอด แปลว่าทำไม่ได้',sc('fall')],
    ['m','They are able to dance. (Change into question.)',['Are they able to dance?','Are they dance?','Do they able to dance?','Able they are to dance?'],'ย้าย are ไปหน้าสุด able to ต้องอยู่ครบ',sc('dance')],
    ['m','He ___ able to finish his homework yesterday.',["wasn't","isn't","couldn't","won't be"],"yesterday เป็นอดีต และมี able to อยู่แล้ว จึงใช้ wasn't (couldn't ใช้คู่กับ able to ไม่ได้)"],
    ['m','In the future, I ___ drive a car.',['will be able to','will can','could','was able to'],'Modal สองตัวอยู่ติดกันไม่ได้ will can จึงผิด ใช้ will be able to',sc('drive')],
    ['m','“I can cook.” มีความหมายเหมือนข้อใด',['I am able to cook.','I was able to cook.','I will cook.','I able to cook.'],'can = am / is / are able to · I able to cook ขาด am',sc('cook')],
    ['m','We can pass the exam. (Change into past.)',['We could pass the exam.','We could passed the exam.','We can passed the exam.','We was able to pass the exam.'],'can → could และ pass ยังเป็น Vinf · We ต้องใช้ were ไม่ใช่ was',sc('exam')],
    ['m','ข้อใดผิดไวยากรณ์',['He can plays the guitar.','He can play the guitar.','He is able to play the guitar.',"He can't play the guitar."],'หลัง can ห้ามเติม s ต้องเป็น can play',sc('guitar')],
    ['v','What is this person’s job?',['chef','mechanic','pilot','farmer'],'หมวกทรงสูงสีขาวกับส้อม = chef (เชฟ)',vp('chef')],
    ['v','What is this person’s job?',['engineer','doctor','chef','teacher'],'หมวกนิรภัยกับเสื้อสะท้อนแสง = engineer (วิศวกร)',vp('engineer')],
    ['v','What is this person’s job?',['mechanic','scientist','pilot','police officer'],'ถือประแจ = mechanic (ช่างซ่อม)',vp('mechanic')],
    ['v','What does the picture show?',['a job interview','a deadline','a salary','a skill'],'สองคนนั่งถามตอบกัน = job interview (การสัมภาษณ์งาน)',vp('interview')],
    ['v','She gets a ___ of 25,000 baht every month.',['salary','deadline','résumé','skill'],'25,000 baht กับ every month บอกว่าเป็นเงินเดือน'],
    ['v','You must send your work before Friday. Friday is the ___.',['deadline','career','employer','interview'],'must send before Friday = กำหนดส่ง'],
    ['v','He lost his job last month, so he is ___ now.',['unemployed','an employer','hired','part-time'],'lost his job + so (ดังนั้น) = ว่างงาน'],
    ['v','Before you apply for a job, you should write a ___.',['résumé','salary','deadline','farmer'],'สิ่งที่เขียนก่อนสมัครงาน = résumé (ประวัติย่อ)'],
    ['v','She worked in a hotel for ten years. She has a lot of ___.',['experience','deadline','automation','interview'],'ทำงานมาสิบปี = มีประสบการณ์มาก']];
  const SETS=[['ทั้งหมด',null],['Future','f'],['Modals','m'],['คำศัพท์','v']],box=$('#qz');let o=[],i=0,score=0,lock=false,wrong=[];
  $('#qzT').textContent=`ข้อสอบจำลอง ${Q.length} ข้อ`;
  const swap=fn=>{if(reduce){fn();return}box.classList.add('out2');setTimeout(()=>{fn();box.classList.remove('out2','inr');void box.offsetWidth;box.classList.add('inr')},230)};
  const show=()=>{
    if(i>=o.length){const r=score/o.length;
      box.innerHTML=`<p class="qm">ทำครบแล้ว</p><div class="qbar"><span style="width:100%"></span></div><div class="score">${score}/${o.length}</div><p>${r>=.85?'พร้อมสอบส่วนแกรมมาร์แล้ว ที่เหลือคือท่องศัพท์หน้า 36, 40, 46 กับอ่านหน้า 47':r>=.6?'ดีมาก กลับไปดูข้อที่ผิด แล้วทำอีกรอบ':'ย้อนไปบทที่ 4 กับบทที่ 7 ก่อน แล้วค่อยกลับมาทำใหม่'}</p><div class="row">${wrong.length?`<button type="button" class="btn sun" data-q="wrong">ทำเฉพาะ ${wrong.length} ข้อที่ผิด</button>`:''}<button type="button" class="btn ${wrong.length?'ghost':'sun'}" data-q="again"${wrong.length?' style="color:#fff"':''}>ทำใหม่ทั้งชุด</button></div>`;return}
    lock=false;const q=o[i];
    box.innerHTML=`<p class="qm">ข้อ ${i+1} จาก ${o.length}, ได้ ${score} คะแนน</p><div class="qbar"><span style="width:${i/o.length*100}%"></span></div>${q[4]?`<div class="qpic">${q[4]()}</div>`:''}<h3 class="qq">${q[1]}</h3><div class="opts">${shuffle(q[2].map((t,j)=>[t,j])).map(([t,j])=>`<button type="button" class="opt" data-j="${j}">${t}</button>`).join('')}</div><div id="qzW" aria-live="polite"></div>`;watch(box)};
  const begin=list=>{o=shuffle([...list]);i=score=0;wrong=[];show()};let cur=Q;
  chips($('#qzC'),SETS.map(([n,k])=>`${n} (${k?Q.filter(q=>q[0]===k).length:Q.length})`),j=>{const k=SETS[j][1];cur=k?Q.filter(q=>q[0]===k):Q;begin(cur)});
  box.addEventListener('click',e=>{
    const a=e.target.closest('[data-q]');
    if(a){const w=[...wrong];swap(()=>a.dataset.q==='next'?(i++,show()):begin(a.dataset.q==='wrong'?w:cur));return}
    const b=e.target.closest('.opt');if(!b||lock) return;lock=true;
    const ok=b.dataset.j==='0',q=o[i];if(ok) score++;else wrong.push(q);
    box.querySelectorAll('.opt').forEach(x=>x.classList.add(x.dataset.j==='0'?'right':x===b?'wrong':'dim'));
    box.querySelector('.qm').textContent=`ข้อ ${i+1} จาก ${o.length}, ได้ ${score} คะแนน`;
    $('#qzW').innerHTML=`<div class="why"><p><b>${ok?'ถูกต้อง':'ยังไม่ใช่'}</b> ${q[3]}</p><button type="button" class="btn sun" data-q="next">${i+1<o.length?'ข้อต่อไป':'ดูคะแนน'}</button></div>`;
  });
}

/* ---------- 13 summary ---------- */
$('#sumT').innerHTML=[['can','now can'],['could','could'],['now','be able to (ปัจจุบัน)'],['was','be able to (อดีต)'],['wba','will be able to'],['fs','Future Simple'],['fc','Future Continuous']].map(([k,n],i)=>`<tr><td>${i?n:'can'}</td>${FORMS.map(([f])=>`<td>${short(plain(build(k,f,'she',by('swim'))))}</td>`).join('')}</tr>`).join('');
$('#oops').innerHTML=[
  ['She can sings.','She can sing.','หลัง Modal เป็น Vinf ไม่เติม s'],
  ['I will can drive.','I will be able to drive.','Modal สองตัวอยู่ติดกันไม่ได้'],
  ['Are you read a book?','Are you able to read a book?','คำถามของ be able to ต้องมี able to ครบ'],
  ['I will reading at 8 p.m.','I will be reading at 8 p.m.','เห็น ing ต้องมี be นำหน้า'],
  ['He could passed the exam.','He could pass the exam.','could เป็นอดีตแล้ว กริยาหลังไม่ต้องผัน'],
  ['When I will get home, I will eat.','When I get home, I will eat.','หลัง when ไม่ใส่ will'],
  ['They was able to dance.','They were able to dance.','They, We, You ใช้ were'],
  ['I can play any instruments.','I can play the guitar.','ประโยคบอกเล่าให้ระบุชื่อเครื่องดนตรี เก็บ any ไว้ใช้กับคำถามและปฏิเสธ']
].map(([a,b,c])=>`<div class="card"><p class="no1">${a}</p><p class="yes1">${b}</p><p style="margin:0">${c}</p></div>`).join('');

/* ---------- reveal, contents, progress ---------- */
watch(document);
const rvEls=$$('.rv');
if('IntersectionObserver' in window&&!reduce){
  const revealIO=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revealIO.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.06});
  rvEls.forEach(el=>revealIO.observe(el));
}else rvEls.forEach(el=>el.classList.add('in'));
const links=$$('.toc a');
if('IntersectionObserver' in window){
  const secIO=new IntersectionObserver(es=>es.forEach(en=>{
    if(!en.isIntersecting) return;
    const l=links.find(a=>a.getAttribute('href')==='#'+en.target.id);
    links.forEach(a=>a.classList.toggle('cur',a===l));
    if(l) l.parentElement.scrollTo({left:l.offsetLeft-l.parentElement.clientWidth/2+l.offsetWidth/2,behavior:reduce?'auto':'smooth'});
  }),{rootMargin:'-45% 0px -50% 0px'});
  $$('main section').forEach(s=>secIO.observe(s));
}
const bar=$('#bar'),up=$('#up');let ticking=false;
function onScroll(){
  const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  bar.style.transform=`scaleX(${max>0?h.scrollTop/max:0})`;
  up.classList.toggle('show',h.scrollTop>700);ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
up.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
onScroll();
}
