'use strict';
/* Engine shared by explog.html, bio.html and earth.html: step player, quizzes, sorting game, day plan, contents bar. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const KEY=document.documentElement.dataset.course+'-';
const store={
  get(k,d){try{const v=JSON.parse(localStorage.getItem(KEY+k));return v===null?d:v}catch(e){return d}},
  set(k,v){try{localStorage.setItem(KEY+k,JSON.stringify(v))}catch(e){}}
};
const shuffle=a=>{for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');

/* pictures only move while they are on screen */
const picIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('play',e.isIntersecting))):null;
const watch=(r=document)=>$$('.scene',r).forEach(s=>picIO?picIO.observe(s):s.classList.add('play'));
const scene=(vb,art,label='')=>`<div class="fig"><svg class="scene" viewBox="${vb}" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}>${art}</svg></div>`;

/* row of choices; calls onPick(index) at once for the starting one */
function chips(box,items,onPick,start=0){
  box.classList.add('chips');
  box.innerHTML=items.map((t,i)=>`<button type="button" class="chip" aria-pressed="${i===start}">${t}</button>`).join('');
  const all=[...box.children];
  const pick=i=>{all.forEach((c,j)=>c.setAttribute('aria-pressed',j===i));onPick(i)};
  all.forEach((c,i)=>c.addEventListener('click',()=>pick(i)));
  if(start>=0) onPick(start);
  return pick;
}

/* Step player. Every step lists style changes per selector; they add up, and CSS transitions do the moving. */
const parse=s=>Object.fromEntries(s.split(';').filter(Boolean).map(p=>{const i=p.indexOf(':');return [p.slice(0,i).trim(),p.slice(i+1).trim()]}));
function Player(box,{vb,art,init={},steps,label='',dwell=5000}){
  if(typeof box==='string') box=$(box);
  box.classList.add('pl');
  box.innerHTML=scene(vb,art,label)+`<div class="cap" aria-live="polite"></div><div class="ctl"><div class="dots">${steps.map(()=>'<i></i>').join('')}</div><button type="button" class="rb" data-a="back" aria-label="ย้อนกลับ">‹</button><button type="button" class="btn ghost" data-a="play">เล่นเอง</button><button type="button" class="btn acc" data-a="next">ขั้นต่อไป</button></div>`;
  const svg=$('.scene',box),cap=$('.cap',box),dots=$$('.dots i',box),bPlay=$('[data-a=play]',box),bNext=$('[data-a=next]',box),bBack=$('[data-a=back]',box);
  const els=new Map();
  [init,...steps.map(s=>s.s||{})].forEach(o=>Object.keys(o).forEach(sel=>$$(sel,svg).forEach(e=>{if(!els.has(e)){els.set(e,1);e.classList.add('k')}})));
  let i=0,timer=0;
  const show=n=>{
    i=n;const now=new Map([...els.keys()].map(e=>[e,{}]));
    [init,...steps.slice(0,n+1).map(s=>s.s||{})].forEach(o=>Object.entries(o).forEach(([sel,css])=>$$(sel,svg).forEach(e=>Object.assign(now.get(e),parse(css)))));
    now.forEach((o,e)=>{e.style.cssText=Object.entries(o).map(([k,v])=>k+':'+v).join(';')});
    cap.innerHTML=`<div class="stepin"><b>${steps[n].h}</b><p>${steps[n].p}</p></div>`;
    dots.forEach((d,j)=>{d.className=j===n?'on':j<n?'was':''});
    bBack.disabled=n===0;bNext.textContent=n===steps.length-1?'ดูใหม่':'ขั้นต่อไป';
  };
  const stop=()=>{clearTimeout(timer);timer=0;bPlay.textContent='เล่นเอง'};
  const tick=()=>{timer=setTimeout(()=>{if(i<steps.length-1){show(i+1);tick()}else stop()},i===0?2200:dwell)};
  bNext.addEventListener('click',()=>{stop();show(i===steps.length-1?0:i+1)});
  bBack.addEventListener('click',()=>{stop();show(Math.max(0,i-1))});
  bPlay.addEventListener('click',()=>{if(timer) return stop();if(i===steps.length-1) show(0);bPlay.textContent='หยุด';tick()});
  show(0);
}

/* sorting game: items are [label, bin index, reason] */
function Sorter(box,{bins,items}){
  if(typeof box==='string') box=$(box);
  let list,i,ok,first,lock=false;
  const start=()=>{
    list=shuffle([...items]);i=0;ok=0;first=true;
    box.innerHTML=`<div class="sorter"><div class="sc"></div><div class="bks">${bins.map(([n,h],j)=>`<button type="button" class="bk" data-b="${j}"><b>${n}</b><small>${h}</small></button>`).join('')}</div><p class="smsg" aria-live="polite">แตะกล่องที่ใช่</p></div>`;card();
  };
  const card=()=>{lock=false;first=true;
    $('.sc',box).innerHTML=i<list.length?`<span class="scard pop">${list[i][0]}</span>`:`<p class="big">แยกถูกตั้งแต่ครั้งแรก ${ok} จาก ${list.length}</p><p><button type="button" class="btn acc" data-again>เล่นอีกรอบ</button></p>`};
  box.addEventListener('click',e=>{
    if(e.target.closest('[data-again]')) return start();
    const b=e.target.closest('.bk');if(!b||lock||i>=list.length) return;
    const [label,bin,why]=list[i],msg=$('.smsg',box),c=$('.scard',box);
    if(+b.dataset.b===bin){
      lock=true;if(first) ok++;c.classList.remove('pop');c.classList.add('go');b.classList.add('good');
      msg.innerHTML=`<b class="okc">ถูก</b> ${label}: ${why}`;
      setTimeout(()=>{b.classList.remove('good');b.insertAdjacentHTML('beforeend',`<em class="pop">${label}</em>`);i++;card()},reduce?50:460);
    }else{first=false;c.classList.remove('pop','shake');void c.offsetWidth;c.classList.add('shake');msg.innerHTML=`<b class="badc">ยังไม่ใช่</b> ลองคิดอีกที คำใบ้: ${why}`}
  });
  start();
}

/* Quiz: list of [question, [right answer, others...], explanation, optional picture html] */
const QZ={};
function Quiz(id,title,list,{pick=0,verdict}={}){
  const box=$('#q-'+id);QZ[id]=list;let o,i,score,wrong,lock,cur=list;
  box.classList.add('quiz');
  const head=()=>`<p class="qh"><span>${title}</span><span>${i<o.length?`ข้อ ${i+1}/${o.length}`:''}</span></p><div class="qbar"><span style="width:${i/o.length*100}%"></span></div>`;
  const show=()=>{
    if(i>=o.length){
      const r=score/o.length;
      if(cur===list){const best=Math.max(r,store.get('q-'+id,0));store.set('q-'+id,best);mark()}
      box.innerHTML=head()+`<div class="qbody"><div class="score">${score}/${o.length}</div><p>${verdict?verdict(r):r===1?'ถูกหมด ไปบทต่อไปได้เลย':r>=.75?'ผ่านแล้ว อ่านข้อที่พลาดอีกรอบก่อนไปต่อ':'เลื่อนขึ้นไปเล่นภาพในบทนี้อีกครั้ง แล้วลองทำใหม่ รอบสองจะง่ายขึ้นเยอะ'}</p><div class="row">${wrong.length?`<button type="button" class="btn sun" data-q="wrong">ทำเฉพาะ ${wrong.length} ข้อที่ผิด</button>`:''}<button type="button" class="btn ghost" data-q="again">ทำใหม่ทั้งชุด</button></div></div>`;return}
    lock=false;const q=o[i];
    box.innerHTML=head()+`<div class="qbody">${q[3]||''}<h3 class="qq">${q[0]}</h3><div class="opts">${shuffle(q[1].map((t,j)=>[t,j])).map(([t,j])=>`<button type="button" class="opt" data-j="${j}">${t}</button>`).join('')}</div><div class="qw" aria-live="polite"></div></div>`;watch(box);
  };
  const begin=l=>{cur=l;o=shuffle([...l]);if(pick&&l===list) o=o.slice(0,pick);i=score=0;wrong=[];show()};
  const swap=f=>{const b=$('.qbody',box);b.classList.add('off');setTimeout(f,reduce?0:200)};
  box.addEventListener('click',e=>{
    const a=e.target.closest('[data-q]');
    if(a){const w=wrong;return swap(()=>a.dataset.q==='next'?(i++,show()):begin(a.dataset.q==='wrong'?w:list))}
    const b=e.target.closest('.opt');if(!b||lock) return;lock=true;
    const ok=b.dataset.j==='0';if(ok) score++;else wrong.push(o[i]);
    $$('.opt',box).forEach(x=>x.classList.add(x.dataset.j==='0'?'right':x===b?'wrong':'dim'));
    $('.qw',box).innerHTML=`<div class="why"><p><b>${ok?'ถูกต้อง':'ยังไม่ใช่'}</b> ${o[i][2]}</p><button type="button" class="btn sun" data-q="next">${i+1<o.length?'ข้อต่อไป':'ดูคะแนน'}</button></div>`;
  });
  begin(list);
}
const mark=()=>$$('.toc a').forEach(a=>a.classList.toggle('done',store.get('q-'+a.hash.slice(1),0)>=.75));

function Plan(items){
  let done=store.get('plan',[]);
  $('#planL').innerHTML=items.map(([t,n,d],i)=>`<li><label><input type="checkbox" id="pl${i}" ${done.includes(i)?'checked':''}><span class="tm">${t}</span><span><b>${n}</b><small>${d}</small></span></label></li>`).join('');
  const upd=()=>{done=$$('#planL input').flatMap((c,i)=>c.checked?[i]:[]);store.set('plan',done);$('#sunb').style.left=4+done.length/items.length*84+'%';$('#planN').textContent=done.length===items.length?'ครบแล้ว เข้านอนได้':`เสร็จ ${done.length} จาก ${items.length} ช่วง`};
  $('#planL').addEventListener('change',upd);upd();
}

function boot(){
  watch();mark();
  const rv=$$('.rv');
  if('IntersectionObserver' in window&&!reduce){
    const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.04});
    rv.forEach(e=>io.observe(e));
  }else rv.forEach(e=>e.classList.add('in'));
  const links=$$('.toc a');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(en=>{
      if(!en.isIntersecting) return;
      const l=links.find(a=>a.hash==='#'+en.target.id);if(!l) return;
      links.forEach(a=>a.classList.toggle('cur',a===l));
      l.parentElement.scrollTo({left:l.offsetLeft-l.parentElement.clientWidth/2+l.offsetWidth/2,behavior:reduce?'auto':'smooth'});
    }),{rootMargin:'-45% 0px -50% 0px'});
    $$('main section').forEach(s=>io.observe(s));
  }
  const bar=$('#bar'),up=$('#up');let t=false;
  const f=()=>{const h=document.documentElement,m=h.scrollHeight-h.clientHeight;bar.style.transform=`scaleX(${m>0?h.scrollTop/m:0})`;up.classList.toggle('show',h.scrollTop>700);t=false};
  addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(f)}},{passive:true});
  up.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));f();
}
