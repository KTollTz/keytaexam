{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const F=(a,b)=>`<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pop=el=>{el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};
const fmt=(x,d=2)=>Number(x).toLocaleString('en-US',{maximumFractionDigits:d});
const r2=x=>Math.round(x*100)/100;
const sup=e=>`10<sup>${e<0?'−'+(-e):e}</sup>`;
const E24=`1.66 × ${sup(-24)}`, AV=`6.02 × ${sup(23)}`;
function sci(x,d=2){
  if(!isFinite(x)) return '–';
  if(x===0) return '0';
  const a=Math.abs(x);
  if(a>=1e-3&&a<1e6) return fmt(x,4);
  let e=Math.floor(Math.log10(a)),m=(x/10**e).toFixed(d);
  if(Math.abs(+m)>=10){e++;m=(x/10**e).toFixed(d)}
  return `${+m} × ${sup(e)}`;
}

/* elements: mass, colour, text colour, Thai name */
const EL={H:[1,'#dfe3ea','#1c1a24','ไฮโดรเจน'],C:[12,'#3b3f4a','#fff','คาร์บอน'],N:[14,'#3d6fd9','#fff','ไนโตรเจน'],O:[16,'#e2453b','#fff','ออกซิเจน'],Na:[23,'#8a57d4','#fff','โซเดียม'],Mg:[24,'#1f9d8b','#fff','แมกนีเซียม'],Al:[27,'#8d97a3','#fff','อะลูมิเนียม'],P:[31,'#ef8a22','#fff','ฟอสฟอรัส'],S:[32,'#e6bd1f','#1c1a24','กำมะถัน'],Cl:[35.5,'#2aa864','#fff','คลอรีน'],K:[39,'#b04fc9','#fff','โพแทสเซียม'],Ca:[40,'#5b8c3a','#fff','แคลเซียม'],Mn:[55,'#9a4f8f','#fff','แมงกานีส'],Fe:[56,'#b8632a','#fff','เหล็ก'],Cu:[63.5,'#c8743a','#fff','ทองแดง'],Zn:[65,'#6f8199','#fff','สังกะสี'],Cd:[112.4,'#b8902f','#fff','แคดเมียม']};
const ball=(el,s,dl)=>{const [m,c,t]=EL[el];s=s||Math.round(24+3.2*Math.sqrt(m));return `<span class="ab" style="--c:${c};--t:${t};--s:${s}px${dl!=null?`;animation-delay:${dl.toFixed(2)}s`:''}">${el}</span>`};
const cball=(lab,c,s=30,t='#fff')=>`<span class="ab" style="--c:${c};--t:${t};--s:${s}px;font-size:${Math.round(s*.3)}px">${lab}</span>`;

/* chemical formula: parse into counts, show with subscripts */
function parse(f){
  const tot={};
  f.split('·').forEach(part=>{
    const m=part.match(/^(\d+)(.*)$/),k=m?+m[1]:1,s=m?m[2]:part;let i=0;
    const num=()=>{let n='';while(i<s.length&&/\d/.test(s[i]))n+=s[i++];return n?+n:1};
    const grp=()=>{const c={};
      while(i<s.length){const ch=s[i];
        if(ch==='('){i++;const g=grp();i++;const n=num();for(const e in g)c[e]=(c[e]||0)+g[e]*n}
        else if(ch===')') return c;
        else{let e=s[i++];if(i<s.length&&/[a-z]/.test(s[i]))e+=s[i++];const n=num();c[e]=(c[e]||0)+n}}
      return c};
    const g=grp();for(const e in g)tot[e]=(tot[e]||0)+g[e]*k;
  });
  return tot;
}
const fm=f=>f.split('·').map(p=>p.replace(/([A-Za-z)])(\d+)/g,'$1<sub>$2</sub>')).join('·');
const mw=f=>r2(Object.entries(parse(f)).reduce((s,[e,n])=>s+EL[e][0]*n,0));
const molPic=(f,s)=>`<div class="mol">${Object.entries(parse(f)).map(([e,n])=>n<=6?Array.from({length:n},()=>ball(e,s)).join(''):ball(e,s)+`<span class="xn">×${n}</span>`).join('')}</div>`;
const uGrid=n=>`<div style="display:flex;flex-wrap:wrap;gap:2px;max-width:122px">${'<span class="u" style="animation:none"></span>'.repeat(n)}</div>`;
const eqRow=items=>`<div class="row" style="justify-content:center;gap:6px">${items.map(x=>typeof x==='string'?`<span class="ans">${x}</span>`:`<span class="term" style="flex-direction:column;gap:0;animation:none"><b>${x[0]}</b><small>${x[1]}</small></span>`).join('')}</div>`;
const miniBk=(L,a,lab)=>`<div style="text-align:center"><svg class="bkr" viewBox="0 0 160 190" style="width:96px"><rect x="22" y="${176-156*L}" width="116" height="${156*L}" rx="10" style="fill:rgba(var(--liq),${a})"/><path class="gl" d="M12 12 H22 V164 Q22 176 34 176 H126 Q138 176 138 164 V12 H148"/></svg><small style="display:block;font-size:13px">${lab}</small></div>`;
const xbar=parts=>`<div class="xbar" style="width:100%">${parts.map(([w,c,l])=>`<span style="width:${w}%;background:${c}">${l}</span>`).join('')}</div>`;
const jarPic=(a,b,la,lb)=>`<div class="jar">${Array.from({length:a},(_,i)=>cball(la,'#e0912a',26,'#fff')).join('')}${Array.from({length:b},()=>cball(lb,'#0b7a8a',26)).join('')}</div>`;
const co2=()=>`<span class="co2">${ball('O',28)}${ball('C',28)}${ball('O',28)}</span>`;

/* chip group helper */
function chipGroup(box,items,onPick,start=0){
  box.innerHTML=items.map((it,i)=>`<button type="button" class="chip" aria-pressed="false" data-i="${i}">${it[0]}</button>`).join('');
  const pick=i=>{box.querySelectorAll('.chip').forEach((c,j)=>c.setAttribute('aria-pressed',i===j?'true':'false'));onPick(items[i],i)};
  box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b) pick(+b.dataset.i)});
  if(start!=null) pick(start);
}
function countUp(el,to,d=2){
  if(reduce){el.textContent=fmt(to,d);return}
  const t0=performance.now(),D=700;
  const step=t=>{const k=Math.min(1,(t-t0)/D),e=1-(1-k)**3;el.textContent=fmt(to*e,k<1?0:d);if(k<1) requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

/* ---------- hero flask ---------- */
const hDots=$('#hDots'),hLiq=$('#hLiq'),hRes=$('#hRes');let hk=0;
function hDraw(add){
  hLiq.setAttribute('fill-opacity',(.13*hk).toFixed(2));
  if(add){
    let html='';
    for(let j=0;j<4;j++){
      let x,y;do{x=48+Math.random()*104;y=132+Math.random()*92}while((x-100)**2+(y-168)**2>54**2);
      html+=`<circle class="sd new" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" style="animation-delay:${(j*.12).toFixed(2)}s,${(.8+Math.random()*2).toFixed(2)}s"/>`;
    }
    hDots.insertAdjacentHTML('beforeend',html);
  }
  hRes.innerHTML=hk===0?'น้ำเปล่า (ตัวทำละลาย) ยังไม่มีตัวละลายเลย':hk<6?`ตัวละลาย ${hk} ช้อน ในน้ำเท่าเดิม → <b>เข้มข้นขึ้น</b> สีก็เข้มขึ้น`:'เติมครบ 6 ช้อนแล้ว เข้มข้นสุด ๆ กด “เทใหม่” ได้';
  $('#hAdd').disabled=hk>=6;pop(hRes);
}
$('#hAdd').addEventListener('click',()=>{if(hk<6){hk++;hDraw(true)}});
$('#hReset').addEventListener('click',()=>{hk=0;hDots.innerHTML='';hDraw(false)});

/* ---------- 1 atomic mass ---------- */
function drawPie(){
  const R=52,pt=a=>[R*Math.cos(a),R*Math.sin(a)];
  $('#pie').innerHTML=Array.from({length:12},(_,i)=>{
    const a0=(i*30-90)*Math.PI/180,a1=a0+Math.PI/6,[x0,y0]=pt(a0),[x1,y1]=pt(a1);
    return `<path ${i===0?'class="on" ':''}style="animation-delay:${(i*.06).toFixed(2)}s" d="M0 0 L${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z"/>`;
  }).join('');
}
drawPie();
const beam=$('#beam');let balT=0;
chipGroup($('#balChips'),['H','C','N','O','Na','P','S','Fe'].map(e=>[`${e} ${EL[e][3]}`,e]),([,el])=>{
  const m=EL[el][0],per=Math.min(.045,1.1/m),total=.15+m*per;
  $('#lLoad').innerHTML=ball(el,Math.min(60,Math.round(28+4*Math.sqrt(m))));
  $('#rLoad').innerHTML=Array.from({length:m},(_,i)=>`<span class="u" style="animation-delay:${(.15+i*per).toFixed(3)}s"></span>`).join('');
  beam.style.setProperty('--a','-9deg');
  clearTimeout(balT);balT=setTimeout(()=>beam.style.setProperty('--a','0deg'),reduce?0:total*1000+200);
  const o=$('#balOut');
  o.innerHTML=`<p><b>${el}</b> 1 อะตอม หนักเท่ากับก้อนมาตรฐาน <b class="ac">${m}</b> ก้อน</p><p class="big">มวลอะตอมของ ${el} = ${m}</p><p>มวลจริงของ ${el} 1 อะตอม = ${m} × ${E24} = <b>${sci(m*1.66e-24)} g</b></p>`;
  pop(o);
},4);
$('#ptab').innerHTML=['H','C','N','O','Na','Mg','Al','P','S','Cl','K','Ca','Mn','Fe','Cu','Zn'].map(e=>`<div class="pt">${ball(e,30)}<span><b>${EL[e][0]}</b><small>${e} ${EL[e][3]}</small></span></div>`).join('');

/* ---------- 2 average atomic mass ---------- */
const nuc=(p,n)=>{let h='';for(let i=0;i<p+n;i++)h+=`<i class="${i%2===0&&i/2<p||i>=2*n?'p':'n'}"></i>`;return h};
$('#iso').innerHTML=[[16,8,'99.759%'],[17,9,'0.037%'],[18,10,'0.204%']].map(([A,n,pc])=>`<div class="card"><div class="s"><sup>${A}</sup><sub>8</sub>O</div><div class="nuc">${'<i class="p"></i>'.repeat(8)}${'<i class="n"></i>'.repeat(n)}</div><small>p 8 · n ${n}<br>พบ ${pc}</small></div>`).join('')+'<p class="mute" style="grid-column:1/-1;font-size:14px;margin:0"><span style="color:#e2453b">●</span> โปรตอน <span class="mute">●</span> นิวตรอน</p>';
const g100=$('#g100');g100.innerHTML='<i></i>'.repeat(100);
function clDraw(){
  const p=+$('#clp').value,avg=(35*p+37*(100-p))/100;
  $('#clpv').textContent=p;
  [...g100.children].forEach((d,i)=>d.classList.toggle('a',i<p));
  $('#clMk').style.left=((avg-35)/2*100)+'%';$('#clMv').textContent=fmt(avg,2);
  $('#clOut').innerHTML=`<p>(35 × ${p}) + (37 × ${100-p}) = ${fmt(35*p)} + ${fmt(37*(100-p))} = ${fmt(35*p+37*(100-p))}</p><p class="big">${fmt(35*p+37*(100-p))} ÷ 100 = ${fmt(avg,2)}</p><p class="mute" style="font-size:15px">${p>50?'Cl-35 มีมากกว่า ค่าเฉลี่ยเลยเอียงไปทาง 35':p<50?'Cl-37 มีมากกว่า ค่าเฉลี่ยเลยเอียงไปทาง 37':'มีเท่ากัน ค่าเฉลี่ยอยู่ตรงกลางพอดี'} · ค่าจริงในตารางธาตุ Cl = 35.5</p>`;
}
$('#clp').addEventListener('input',clDraw);clDraw();

/* ---------- 3 molecular mass builder ---------- */
const MWG=[['ตัวอย่างในชีท',['H2','KOH','CaCO3']],['แบบฝึกหัด 1.3 (คอลัมน์ซ้าย)',['H2O','CO','NaOH','HNO3','O2','MgCl2','C6H6','Cl2','CH3COOH']],['แบบฝึกหัด 1.3 (คอลัมน์ขวา)',['CO2','KCl','NO2','NaCl','H2SO4','SO2','CH4','AlCl3','Na3PO4']],['ใช้ในบทหลัง ๆ',['Ca(OH)2','C2H5OH','C6H12O6','CuSO4','K2MnO4','Na2CO3·10H2O']]];
const MWNOTE={H2SO4:'<p class="fix">ในชีทตอบ 100 (โดนกากบาท) ที่ถูกคือ <b>98</b>: 2 + 32 + 64 = 98</p>',CH3COOH:'<p class="tip">C อยู่ 2 ที่ (CH₃ กับ COOH) H อยู่ 2 ที่ (3 + 1) O อยู่ใน COOH 2 ตัว</p>','Ca(OH)2':'<p class="tip">2 นอกวงเล็บคูณทั้ง O และ H</p>','Na2CO3·10H2O':'<p class="tip">คิดอีกแบบที่ง่ายกว่า: 46 + 12 + 48 + (10 × 18) = 286 ได้เท่ากัน</p>',CO:'<p class="tip">CO (28) ไม่เหมือน CO₂ (44) ดูเลขห้อยดี ๆ</p>'};
const mwBox=$('#mwChips'),mwOut=$('#mwOut');let mwAll=[];
mwBox.innerHTML=MWG.map(([g,fs])=>`<div class="pg"><p class="ul">${g}</p>${fs.map(f=>{mwAll.push(f);return `<button type="button" class="chip" aria-pressed="false" data-i="${mwAll.length-1}">${fm(f)}</button>`}).join('')}</div>`).join('');
function showMw(i){
  const f=mwAll[i],c=Object.entries(parse(f)),M=mw(f);
  mwBox.querySelectorAll('.chip').forEach((b,j)=>b.setAttribute('aria-pressed',i===j?'true':'false'));
  let k=0;
  const balls=c.map(([e,n])=>n<=6?Array.from({length:n},()=>ball(e,null,k++*.06)).join(''):ball(e,null,k++*.06)+`<span class="xn">×${n}</span>`).join('');
  const terms=c.map(([e,n],j)=>`<span class="term" style="animation-delay:${(.3+j*.12).toFixed(2)}s">${ball(e,26)}${n>1?`${n} × ${EL[e][0]}`:EL[e][0]}${n>1?` = ${fmt(n*EL[e][0])}`:''}</span>`).join('<span>+</span>');
  mwOut.innerHTML=`<div class="mol">${balls}</div><p class="mute" style="text-align:center;font-size:15px;margin:0">${c.map(([e,n])=>`${e} ${n} ตัว`).join(' · ')}</p><div class="terms" style="margin-top:10px">${terms}</div><div class="tot">Mw ${fm(f)} = <span id="mwV">0</span></div>${MWNOTE[f]||''}`;
  countUp($('#mwV'),M);
}
mwBox.addEventListener('click',e=>{const b=e.target.closest('.chip');if(b) showMw(+b.dataset.i)});
showMw(mwAll.indexOf('H2SO4'));

/* ---------- 4 mole ---------- */
function drawCarton(){$('#carton').innerHTML=Array.from({length:12},(_,i)=>`<i style="animation-delay:${(i*.07).toFixed(2)}s"></i>`).join('')}
drawCarton();
let cn=1;
function co2Draw(){
  $('#co2n').textContent=`CO₂ ${cn} โมล`;
  $('#co2s').innerHTML=Array.from({length:cn},(_,i)=>co2().replace('class="co2"',`class="co2" style="animation-delay:${(i*.1).toFixed(1)}s"`)).join('');
  $('#co2t').innerHTML=`<div><b>${cn}</b><small>โมล C</small></div><div><b>${2*cn}</b><small>โมล O</small></div><div><b>${3*cn}</b><small>โมลอะตอมรวม</small></div><p class="mute" style="grid-column:1/-1;margin:4px 0 0;font-size:14.5px">จำนวนโมเลกุล CO₂ = ${cn} × ${AV} = ${sci(cn*6.02e23,3)} โมเลกุล</p>`;
  $('#co2m').disabled=cn<=1;$('#co2p').disabled=cn>=4;
}
$('#co2m').addEventListener('click',()=>{if(cn>1){cn--;co2Draw()}});
$('#co2p').addEventListener('click',()=>{if(cn<4){cn++;co2Draw()}});
co2Draw();

/* mole map */
const hub=$('#hub'),HK={g:'มวล (g)',N:'จำนวนอนุภาค (เช่น 1.204e24)',V:'แก๊สที่ STP (dm³)'};
let hubF='H2O',hubK='g',hubT=[];
chipGroup($('#hubSub'),['H2O','CO2','O2','CH4','NH3'].map(f=>[`${fm(f)} (${mw(f)})`,f]),([,f])=>{hubF=f;hubRun()});
chipGroup($('#hubKnow'),[['มวล (g)','g'],['จำนวนอนุภาค','N'],['ปริมาตรแก๊ส STP','V']],([,k])=>{
  hubK=k;$('#hubUnit').textContent=k==='g'?'(g)':k==='N'?'(พิมพ์ 1.204e24 หรือ 1.204x10^24)':'(dm³)';
  $('#hubVal').value=k==='g'?'36':k==='N'?'1.204e24':'44.8';hubRun();
});
function hubRun(){
  hubT.forEach(clearTimeout);hubT=[];
  const raw=$('#hubVal').value.replace(/\s|,/g,'').replace(/[×x*]10\^?/i,'e'),v=Number(raw),M=mw(hubF);
  const out=$('#hubOut');
  if(!raw||!isFinite(v)||v<=0){out.innerHTML='<p>พิมพ์ตัวเลขที่มากกว่า 0 เช่น 36 หรือ 1.204e24</p>';return}
  const n=hubK==='g'?v/M:hubK==='N'?v/6.02e23:v/22.4;
  const val={g:n*M,N:n*6.02e23,V:n*22.4},op={g:`${M}`,N:AV,V:'22.4'};
  const boxes=$$('#hub .hb[data-k]'),links=$$('#hub .lk');
  boxes.forEach(b=>{b.classList.remove('src','res');b.querySelector('b').innerHTML='–'});
  links.forEach(l=>{const k=l.dataset.k,src=k===hubK;l.className=`lk v ${src?'rev up':'dn'}`;l.querySelector('span').innerHTML=`${src?'÷':'×'} ${op[k]}`});
  $('#hubN').textContent='…';
  const sb=boxes.find(b=>b.dataset.k===hubK);sb.classList.add('src');sb.querySelector('b').innerHTML=sci(v,3);
  const d=reduce?0:1;
  hubT.push(setTimeout(()=>links.find(l=>l.dataset.k===hubK).classList.add('on'),150*d));
  hubT.push(setTimeout(()=>{const nb=$('#hubN');nb.innerHTML=`${sci(n,3)} mol`;pop(nb.parentElement)},700*d));
  hubT.push(setTimeout(()=>links.filter(l=>l.dataset.k!==hubK).forEach(l=>l.classList.add('on')),1000*d));
  hubT.push(setTimeout(()=>boxes.filter(b=>b.dataset.k!==hubK).forEach(b=>{b.classList.add('res');b.querySelector('b').innerHTML=sci(val[b.dataset.k],3);pop(b)}),1500*d));
  const first=hubK==='g'?`n = ${F('g','Mw')} = ${F(fmt(v,4),M)}`:hubK==='N'?`n = ${F('N',AV)} = ${F(sci(v,3),AV)}`:`n = ${F('V','22.4')} = ${F(fmt(v,4),'22.4')}`;
  out.innerHTML=`<p>${first} = <b>${sci(n,3)} mol</b></p>${hubK!=='g'?`<p>มวล = n × Mw = ${sci(n,3)} × ${M} = <b>${sci(val.g,3)} g</b></p>`:''}${hubK!=='N'?`<p>จำนวนโมเลกุล = n × ${AV} = <b>${sci(val.N,3)}</b> โมเลกุล</p>`:''}${hubK!=='V'?`<p>ถ้าเป็นแก๊สที่ STP: V = n × 22.4 = <b>${sci(val.V,3)} dm³</b>${hubF==='H2O'?' <span class="mute">(น้ำที่ 0 °C ไม่ใช่แก๊ส ช่องนี้ใช้กับแก๊สเท่านั้น)</span>':''}</p>`:''}`;
}
$('#hubGo').addEventListener('click',hubRun);
$('#hubVal').addEventListener('keydown',e=>{if(e.key==='Enter') hubRun()});

/* ---------- 5 percent by mass ---------- */
const PCT=[['H2O'],['CO2'],['C3H8'],['NaCl'],['C6H12O6'],['Na2CO3·10H2O',[['Na',2,23],['C',1,12],['O',3,16],['H₂O',10,18]]]];
chipGroup($('#pctChips'),PCT.map(([f,p])=>[fm(f),f,p]),([,f,p])=>{
  const parts=p||Object.entries(parse(f)).map(([e,n])=>[e,n,EL[e][0]]);
  const M=parts.reduce((s,[,n,m])=>s+n*m,0);
  const col=e=>EL[e]?EL[e][1]:'#0b7a8a',tc=e=>EL[e]?EL[e][2]:'#fff';
  const bar=$('#pbar');
  bar.innerHTML=parts.map(([e,n,m])=>{const pc=n*m/M*100;return `<span data-w="${pc}" style="background:${col(e)};color:${tc(e)}">${pc>=9?`${e} ${pc.toFixed(1)}%`:''}</span>`}).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>bar.querySelectorAll('span').forEach(s=>s.style.width=s.dataset.w+'%')));
  $('#pctRows').innerHTML=`<p style="margin:4px 0 6px">Mw ของ ${fm(f)} = ${parts.map(([,n,m])=>n>1?`(${n} × ${m})`:m).join(' + ')} = <b>${fmt(M)}</b></p>`+parts.map(([e,n,m])=>`<div class="prow">${EL[e]?ball(e,30):cball(e,'#0b7a8a',30)}<span>${F(n>1?`${n} × ${m}`:m,fmt(M))} × 100</span><b>${(n*m/M*100).toFixed(2)}%</b></div>`).join('');
},2);

/* ---------- 6 concentration beaker ---------- */
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const PTS=Array.from({length:60},()=>[rnd(),rnd()]);
function bkInit(svg){
  const id=svg.id;
  svg.innerHTML=`<defs><clipPath id="${id}c"><path d="M22 10 V164 Q22 176 34 176 H126 Q138 176 138 164 V10 Z"/></clipPath></defs><g clip-path="url(#${id}c)"><rect class="lq" x="18" y="20" width="124" height="156"/><g class="dts"></g><g class="bbs"></g></g><path class="gl" d="M12 12 H22 V164 Q22 176 34 176 H126 Q138 176 138 164 V12 H148"/>${[1,2,3].map(k=>`<line class="tk" x1="22" x2="34" y1="${176-39*k}" y2="${176-39*k}"/>`).join('')}`;
}
function bkSet(svg,L,dots,a){
  const lq=svg.querySelector('.lq'),g=svg.querySelector('.dts');
  lq.style.transform=`scaleY(${L})`;lq.style.fill=`rgba(var(--liq),${a.toFixed(3)})`;
  const H=Math.max(0,156*L-14);
  while(g.children.length>dots) g.lastChild.remove();
  for(let i=0;i<dots;i++){
    let c=g.children[i];
    const x=28+PTS[i][0]*104,y=169-PTS[i][1]*H;
    if(!c){c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('r','4.5');c.setAttribute('class','dt nw');c.style.transform=`translate(${x}px,${y}px)`;g.appendChild(c)}
    else c.style.transform=`translate(${x}px,${y}px)`;
  }
}
const cBk=$('#cBk');bkInit(cBk);
const slider=(id,lab,unit,min,max,step,val)=>`<label class="sl" for="${id}">${lab} = <b id="${id}v">${val}</b> ${unit}</label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
let cMode='M';
function cDraw(){
  const o=$('#cOut');
  if(cMode==='M'){
    const n=+$('#cn').value,V=+$('#cv').value,C=n/(V/1000);
    $('#cnv').textContent=n;$('#cvv').textContent=V;
    bkSet(cBk,V/1000*.9,Math.round(n*40),.08+.6*Math.min(1,C/4));
    o.innerHTML=`<p>ตัวละลาย n = ${n} mol (จุดเหลือง 1 จุด = 0.025 mol)</p><p>ปริมาตรสารละลาย V = ${V} cm³ = ${fmt(V/1000,3)} dm³</p><p class="big">C = ${F('n','V (dm³)')} = ${F(n,fmt(V/1000,3))} = ${fmt(C,3)} mol/dm³</p><p class="mute" style="font-size:15px">ใช้สูตร n = CV/1000 ก็ได้คำตอบเดียวกัน: C = ${F(`${n} × 1000`,V)}</p>`;
  } else {
    const s=+$('#cs').value,w=+$('#cw').value,T=s+w,pc=s/T*100;
    $('#csv').textContent=s;$('#cwv').textContent=w;
    bkSet(cBk,T/600*.9,Math.round(s/2.5),.08+.6*Math.min(1,pc/25));
    o.innerHTML=`<p>มวลสารละลาย = ตัวละลาย + น้ำ = ${s} + ${w} = <b>${T} g</b></p><p class="big">% โดยมวล = ${F(s,T)} × 100 = ${fmt(pc,2)}%</p><p>ppm = ${F(s,T)} × ${sup(6)} = ${fmt(s/T*1e6,0)} ppm</p>${s===50&&w===450?'<p class="mute" style="font-size:15px">ค่าตอนนี้ = โจทย์ข้อ 1 ในชีท 2.1 พอดี</p>':''}`;
  }
}
chipGroup($('#cMode'),[['โมลาร์ (mol/dm³)','M'],['ร้อยละโดยมวล','W']],([,m])=>{
  cMode=m;
  $('#cSliders').innerHTML=m==='M'?slider('cn','ตัวละลาย n','mol',.05,1,.05,.5)+slider('cv','ปริมาตรสารละลาย V','cm³',100,1000,50,500):slider('cs','ตัวละลาย','g',5,100,5,50)+slider('cw','น้ำ','g',100,500,10,450);
  cDraw();
});
$('#cSliders').addEventListener('input',cDraw);

const UNITS=[
  ['ร้อยละโดยมวล','% w/w',`${F('มวลตัวละลาย (g)','มวล<b>สารละลาย</b> (g)')} × 100`,'สารละลาย 100 g มีตัวละลายกี่ g · มวลสารละลาย = ตัวละลาย + ตัวทำละลาย'],
  ['ร้อยละโดยปริมาตร','% v/v',`${F('ปริมาตรตัวละลาย (cm³)','ปริมาตร<b>สารละลาย</b> (cm³)')} × 100`,'ใช้กับของเหลวในของเหลว เช่น แอลกอฮอล์ 70% = แอลกอฮอล์ 70 cm³ ในสารละลาย 100 cm³'],
  ['ร้อยละโดยมวลต่อปริมาตร','% w/v',`${F('มวลตัวละลาย (g)','ปริมาตร<b>สารละลาย</b> (cm³)')} × 100`,'สารละลาย 100 cm³ มีตัวละลายกี่ g'],
  ['ส่วนในล้านส่วน','ppm',`${F('มวลตัวละลาย','มวล<b>สารละลาย</b>')} × ${sup(6)}`,'ใช้กับสารที่มีน้อยมาก · 1 ppm = 1 mg ในสารละลาย 1 kg'],
  ['ส่วนในพันล้านส่วน','ppb',`${F('มวลตัวละลาย','มวล<b>สารละลาย</b>')} × ${sup(9)}`,'น้อยยิ่งกว่า ppm · ppb = ppm × 1000'],
  ['โมลาริตี','M หรือ mol/dm³ หรือ mol/L',`${F('โมลตัวละลาย (mol)','ปริมาตร<b>สารละลาย</b> (dm³)')}`,'สารละลาย 1 dm³ มีตัวละลายกี่โมล · ใช้บ่อยที่สุด'],
  ['โมแลลิตี','m หรือ mol/kg',`${F('โมลตัวละลาย (mol)','มวล<b class="bad">ตัวทำละลาย</b> (kg)')}`,'ตัวส่วนคือ<b>ตัวทำละลาย</b> (เช่น น้ำ) ไม่ใช่สารละลาย · ใช้ในเรื่องจุดเดือด'],
  ['เศษส่วนโมล','X',`${F('โมลของสารนั้น','โมล<b>รวมทุกสาร</b>')}`,'ไม่มีหน่วย · X ทุกตัวรวมกัน = 1 · ร้อยละโดยโมล = X × 100']
];
$('#units').innerHTML=UNITS.map(([t,s,f,d],i)=>`<div class="un"><h3>${i+1}. ${t}</h3><p class="sy">${s}</p><p class="formula">${f}</p><p>${d}</p></div>`).join('');

/* ---------- 7 mole fraction jar ---------- */
function drawJar(){$('#jar').innerHTML=[...Array(2)].map((_,i)=>cball('Et','#e0912a',30).replace('style="','style="animation-delay:'+(i*.1)+'s;')).join('')+[...Array(4)].map((_,i)=>cball('H₂O','#0b7a8a',30).replace('style="','style="animation-delay:'+(.2+i*.1)+'s;')).join('')}
drawJar();

/* ---------- 8 equipment + dilution ---------- */
const tick=(x,y0,y1,s)=>{let h='';for(let y=y0;y<=y1;y+=s)h+=`<line x1="${x}" y1="${y}" x2="${x+(((y-y0)/s)%2?5:9)}" y2="${y}"/>`;return h};
const EQ=[
  ['เครื่องชั่งแบบคาน','เลื่อนตุ้มบนคานจนสมดุล แล้วอ่านค่าเอง',`<rect class="fill" x="8" y="70" width="104" height="14" rx="4" opacity=".75"/><rect class="fill" x="18" y="46" width="8" height="24"/><ellipse class="ink" cx="22" cy="43" rx="16" ry="4"/><g class="ink"><line x1="32" y1="50" x2="106" y2="50"/><line x1="32" y1="57" x2="106" y2="57"/><line x1="32" y1="64" x2="106" y2="64"/></g><rect x="56" y="46" width="6" height="8" fill="var(--acc)"/><rect x="82" y="53" width="6" height="8" fill="var(--acc)"/><rect x="44" y="60" width="6" height="8" fill="var(--acc)"/>`],
  ['เครื่องชั่งแบบดิจิทัล','วางสารแล้วอ่านตัวเลขได้เลย ละเอียดประมาณ 0.01 g',`<rect class="ink" x="10" y="40" width="100" height="38" rx="8"/><rect class="fill" x="22" y="50" width="52" height="18" rx="3"/><text x="48" y="63" text-anchor="middle" font-size="11" fill="#5fe0a0">0.00 g</text><circle cx="90" cy="59" r="5" fill="var(--acc)"/><rect class="ink" x="28" y="30" width="64" height="8" rx="3"/>`],
  ['เครื่องชั่งดิจิทัลแบบละเอียด','มีตู้กระจกกันลม ละเอียดถึง 0.0001 g',`<rect class="ink" x="16" y="6" width="88" height="54" rx="4" style="fill:rgba(var(--liq),.12)"/><ellipse class="ink" cx="60" cy="52" rx="18" ry="3"/><rect class="ink" x="8" y="60" width="104" height="24" rx="4"/><rect class="fill" x="20" y="65" width="56" height="13" rx="2"/><text x="48" y="75" text-anchor="middle" font-size="9" fill="#5fe0a0">0.0000 g</text>`],
  ['บีกเกอร์','ใช้ละลายหรือผสมสาร ขีดข้างแก้วเป็นค่าประมาณ ไม่แม่นยำ',`<rect x="37" y="46" width="46" height="37" rx="5" class="lqd"/><path class="ink" d="M30 10 H36 V78 Q36 84 42 84 H78 Q84 84 84 78 V10 H90"/>`],
  ['ปิเปต','ดูดสารละลายปริมาตรแน่นอน (เช่น 10.00 cm³) ใช้ในวิธีเจือจาง',`<path class="ink" d="M60 2 V26 M60 54 V86"/><ellipse class="ink" cx="60" cy="40" rx="8" ry="14"/><rect x="58" y="58" width="4" height="27" style="fill:rgba(var(--liq),.85)"/><line x1="53" y1="14" x2="67" y2="14" stroke="var(--bad)" stroke-width="2"/>`],
  ['กระบอกตวง','ตวงปริมาตรได้หลายค่า แต่ไม่ละเอียดเท่าปิเปต',`<rect x="49" y="34" width="22" height="44" class="lqd"/><path class="ink" d="M48 6 V78 H72 V6"/><path class="ink" d="M36 86 H84 L74 78 H46 Z"/><g stroke="currentColor" stroke-width="1.2">${tick(48,14,70,7)}</g>`],
  ['ขวดวัดปริมาตร','มีขีดเดียว เติมจนถึงขีด = ได้ปริมาตรแม่นยำ ใช้ปรับปริมาตรขั้นสุดท้าย',`<defs><clipPath id="eqf"><path d="M54 4 H66 V40 A24 24 0 1 1 54 40 Z"/></clipPath></defs><g clip-path="url(#eqf)"><rect x="20" y="24" width="80" height="70" class="lqd"/></g><path class="ink" d="M54 4 H66 V40 A24 24 0 1 1 54 40 Z"/><line x1="50" y1="24" x2="70" y2="24" stroke="var(--bad)" stroke-width="2.5"/>`]
];
$('#eq').innerHTML=EQ.map(([n,d,s])=>`<div class="eqc"><svg viewBox="0 0 120 90" aria-hidden="true">${s}</svg><b>${n}</b><small>${d}</small></div>`).join('');

const dBk1=$('#dBk1'),dBk2=$('#dBk2');bkInit(dBk1);bkInit(dBk2);
function dDraw(e){
  const c1=+$('#dC1').value,v1=+$('#dV1').value,v2e=$('#dV2');
  v2e.min=v1;if(+v2e.value<v1) v2e.value=v1;
  const v2=+v2e.value,n=c1*v1/1000,c2=c1*v1/v2,dots=Math.round(n*80);
  $('#dC1v').textContent=c1;$('#dV1v').textContent=v1;$('#dV2v').textContent=v2;
  bkSet(dBk1,v1/250*.92,dots,.08+.6*Math.min(1,c1/5));
  bkSet(dBk2,v2/250*.92,dots,.08+.6*Math.min(1,c2/5));
  $('#dOut').innerHTML=`<p>โมลตัวละลาย = ${F('C₁V₁',1000)} = ${F(`${c1} × ${v1}`,1000)} = ${fmt(n,4)} mol <b>(เท่ากันทั้งสองบีกเกอร์ นับจุดดูได้)</b></p><p class="big">C₂ = ${F('C₁V₁','V₂')} = ${F(`${c1} × ${v1}`,v2)} = ${fmt(c2,3)} mol/dm³</p><p>น้ำที่เติม = V₂ − V₁ = ${v2} − ${v1} = <b>${v2-v1} cm³</b></p>`;
}
['#dC1','#dV1','#dV2'].forEach(s=>$(s).addEventListener('input',dDraw));dDraw();

/* ---------- 9 boiling point ---------- */
const th=$('#thermo'),ty=T=>210-(T-99.5)/2.5*180;
th.innerHTML=`<rect class="tb" x="22" y="12" width="18" height="214" rx="9"/><circle class="tb" cx="31" cy="232" r="17"/><rect class="hg" id="hg" x="26" y="14" width="10" height="218"/><circle cx="31" cy="232" r="13" fill="#e2453b"/>${[99.5,100,100.5,101,101.5,102].map(T=>`<line class="${T===100?'b100':'tk'}" x1="${T===100?14:42}" x2="${T===100?50:50}" y1="${ty(T)}" y2="${ty(T)}"/><text x="54" y="${ty(T)+4}">${T}</text>`).join('')}`;
const bBk=$('#bBk');bkInit(bBk);
bBk.querySelector('.bbs').innerHTML=[30,58,86,110,72].map((x,i)=>`<circle class="bb" cx="${x+10}" cy="166" r="${3+i%3}" style="animation-delay:${(i*.35).toFixed(2)}s"/>`).join('');
let kb=.51;
function bDraw(){
  const m=+$('#bm').value,dt=kb*m,T=100+dt;
  $('#bmv').textContent=m.toFixed(1);
  $('#hg').style.transform=`scaleY(${((232-ty(T))/218).toFixed(4)})`;
  bkSet(bBk,.7,Math.round(m*14),.1+.25*m);
  $('#bOut').innerHTML=`<p>ΔT<sub>b</sub> = K<sub>b</sub> × m = ${kb} × ${m.toFixed(1)} = <b>${fmt(dt,4)} °C</b></p><p class="big">จุดเดือด = 100 + ${fmt(dt,4)} = ${fmt(T,4)} °C</p><p class="mute" style="font-size:15px">${m===0?'ไม่มีตัวละลาย = น้ำเปล่า เดือดที่ 100 °C พอดี':'ตัวละลายยิ่งมาก (m มาก) จุดเดือดยิ่งสูง'}</p>`;
}
chipGroup($('#kbChips'),[['K_b = 0.51 (ตารางในชีท)',.51],['K_b = 0.512 (โจทย์ในชีท)',.512]].map(([l,v])=>[l.replace('K_b','K<sub>b</sub>'),v]),([,v])=>{kb=v;bDraw()});
$('#bm').addEventListener('input',bDraw);

/* ---------- worked examples ---------- */
const exHTML=e=>`<div class="card ex"><h3>${e.t}</h3><p class="q">${e.q}</p>${e.pic?`<div class="pic">${e.pic}</div>`:''}${e.u||e.k?`<div class="use">${e.u?`<p class="ul">ต้องใช้ความรู้</p><div class="tags">${e.u.map(([l,h])=>`<a class="tag2" href="${h}">${l}</a>`).join('')}</div>`:''}${e.k?`<p class="ul">คำสำคัญในโจทย์</p>${e.k.map(x=>`<p class="kw">${x}</p>`).join('')}`:''}</div>`:''}<p class="ul" style="margin-top:14px">เฉลยทีละขั้น</p><ol>${e.s.map(s=>`<li>${s}</li>`).join('')}</ol><div class="row"><button class="btn acc" type="button" data-a="next">ขั้นต่อไป</button><button class="btn ghost" type="button" data-a="all">ดูเฉลยทั้งหมด</button></div></div>`;
function bindSteps(box){
  box.addEventListener('click',e=>{
    const b=e.target.closest('button[data-a]');if(!b) return;
    const card=b.closest('.ex'),lis=[...card.querySelectorAll('ol>li')],nb=card.querySelector('[data-a=next]');
    if(b.dataset.a==='all'){
      const allShown=lis.every(l=>l.classList.contains('show'));
      lis.forEach((l,i)=>{l.style.animationDelay=allShown?'0s':(i*.12)+'s';l.classList.toggle('show',!allShown)});
    } else {
      const nx=lis.find(l=>!l.classList.contains('show'));
      if(nx){nx.style.animationDelay='0s';nx.classList.add('show')}
    }
    const done=lis.every(l=>l.classList.contains('show'));
    nb.disabled=done;
    card.querySelector('[data-a=all]').textContent=done?'ซ่อนเฉลย':'ดูเฉลยทั้งหมด';
  });
}
function renderSet(box,groups){
  const all=[];
  box.innerHTML=groups.map(g=>`<div class="pg"><p class="ul">${g.g}</p>${g.items.map(p=>{all.push({...p,t:`${g.g} · ข้อ ${p.b}`});return `<button type="button" class="chip" aria-pressed="false" data-i="${all.length-1}">${p.b}</button>`}).join('')}</div>`).join('')+'<div class="pcard"></div>';
  const card=box.querySelector('.pcard'),chips=[...box.querySelectorAll('.pg .chip')];
  const show=i=>{
    chips.forEach((c,j)=>c.setAttribute('aria-pressed',i===j?'true':'false'));
    card.innerHTML=exHTML(all[i]);
    card.classList.remove('swap');void card.offsetWidth;card.classList.add('swap');
  };
  box.addEventListener('click',e=>{const c=e.target.closest('.pg .chip');if(c) show(+c.dataset.i)});
  bindSteps(card);show(0);
}
const ok=t=>`<b class="ac">${t}</b>`,tip=t=>`<span class="tip">${t}</span>`,fix=t=>`<span class="fix">${t}</span>`;
const m24=`× ${sup(-24)}`;

renderSet($('#setAtom'),[{g:'ใบงาน 1.1 ตัวอย่าง',items:[
  {b:'1',q:`ธาตุโซเดียม (Na) 1 อะตอม มีมวล 23 × ${E24} กรัม ดังนั้นธาตุโซเดียมมีมวลอะตอมเท่าใด`,u:[['ก้อนมาตรฐาน','#atom']],k:['ให้ “มวล 1 อะตอม (กรัม)” มา ถาม “มวลอะตอม” → ใช้สูตร<b>หาร</b> 1.66 × 10⁻²⁴'],
   pic:`<div class="row" style="justify-content:center">${ball('Na',48)}<span class="ans">=</span>${uGrid(23)}</div><small class="mute">Na หนักเท่าก้อนมาตรฐาน 23 ก้อน</small>`,
   s:[`มวลอะตอม = ${F('มวล 1 อะตอม (g)',E24+' g')}`,`แทนค่า: ${F(`23 × ${E24} g`,`${E24} g`)}`,`${E24} g อยู่ทั้งบนและล่าง ตัดกันได้ (หน่วย g ก็ตัดกันด้วย)`,`มวลอะตอมของ Na = ${ok('23')}`,tip('ในชีทตอบ 23 g ตัวเลขถูกแล้ว แต่จริง ๆ มวลอะตอม<b>ไม่มีหน่วย</b> เพราะเป็น “จำนวนเท่า”')]},
  {b:'2',q:`มวลอะตอมของธาตุเหล็ก (Fe) เท่ากับ 56 และ 1/12 มวลของธาตุ C-12 1 อะตอม เท่ากับ ${E24} กรัม จงหามวลของธาตุเหล็ก 1 อะตอม`,u:[['สูตรกลับด้าน','#atom']],k:['ให้ “มวลอะตอม” มา ถาม “มวล 1 อะตอม (กรัม)” → ทำกลับด้าน คือ<b>คูณ</b> 1.66 × 10⁻²⁴'],
   pic:`<div class="row" style="justify-content:center">${ball('Fe',52)}<span class="ans">=</span>${uGrid(56)}</div>`,
   s:[`56 = ${F('มวล Fe 1 อะตอม',E24)}`,`ย้าย ${E24} ที่หารอยู่ ไป<b>คูณ</b>อีกฝั่ง: มวล Fe 1 อะตอม = 56 × ${E24}`,`56 × 1.66 = 92.96 จึงได้ 92.96 ${m24} g`,`เขียนแบบวิทยาศาสตร์: เลื่อนจุดไปซ้าย 1 ตำแหน่ง (92.96 → 9.296) เลขชี้กำลังต้อง +1 (−24 → −23)`,`ตอบ ${ok(`9.296 × ${sup(-23)} g`)} (เขียน 92.96 ${m24} g ก็ถูก)`,tip('ในชีทพิมพ์ว่า “1/2 มวลของธาตุ C-12” น่าจะพิมพ์ตก ที่ถูกคือ <b>1/12</b>')]},
  {b:'3',q:'ธาตุแคดเมียม (Cd) มีมวลอะตอม 112.4 จงหามวลของธาตุแคดเมียม 5 อะตอม',u:[['หลายอะตอม → คูณจำนวน','#atom']],k:['“5 อะตอม” → หามวล 1 อะตอมก่อน แล้วค่อย<b>คูณ 5</b>'],
   pic:`<div class="mol">${Array.from({length:5},()=>ball('Cd',44)).join('')}</div>`,
   s:[`มวล Cd 1 อะตอม = 112.4 × ${E24} g`,`112.4 × 1.66 = 186.584 → 186.584 ${m24} g ต่อ 1 อะตอม`,`5 อะตอม: 186.584 × 5 = 932.92 → 932.92 ${m24} g`,`เขียนแบบวิทยาศาสตร์: เลื่อนจุดซ้าย 2 ตำแหน่ง เลขชี้กำลัง +2 → ${ok(`9.3292 × ${sup(-22)} g`)}`,fix('เช็กเลขในชีท: 186.584 × 5 = <b>932.92</b> (ถ้าเขียนไว้ 932.52 ให้แก้) · โจทย์พิมพ์ว่า “112.4 กรัม” แต่มวลอะตอมไม่มีหน่วย')]}
]}]);

renderSet($('#setAvg'),[{g:'ใบงาน 1.2 ตัวอย่าง',items:[
  {b:'1',q:'ออกซิเจนในธรรมชาติประกอบด้วย 3 ไอโซโทป คือ ¹⁶O (มวลอะตอม 15.9949) ร้อยละ 99.759, ¹⁷O (มวลอะตอม 16.9991) ร้อยละ 0.037 และที่เหลือเป็น ¹⁸O (มวลอะตอม 17.9991) จงคำนวณหามวลอะตอมเฉลี่ยของออกซิเจน',u:[['มวลอะตอมเฉลี่ย','#avg']],k:['“ที่เหลือเป็น ¹⁸O” → ต้องหา % ของ ¹⁸O เอง'],
   s:['% ของ ¹⁸O = 100 − 99.759 − 0.037 = <b>0.204</b>','คูณทีละไอโซโทป: 15.9949 × 99.759 = 1595.6352 · 16.9991 × 0.037 = 0.6290 · 17.9991 × 0.204 = 3.6718','บวกกัน: 1595.6352 + 0.6290 + 3.6718 = 1599.9360',`หาร 100: 1599.9360 ÷ 100 = ${ok('15.9994 ≈ 16')}`,tip('คำตอบใกล้ 15.9949 มาก เพราะ ¹⁶O มีถึง 99.759% ค่าเฉลี่ยจึงถูก “ดึง” ไปหาตัวที่มีเยอะ คำตอบในชีทถูกแล้ว')]},
  {b:'2',q:'ธาตุ A มี 3 ไอโซโทป มีมวลอะตอม 19.995, 20.991 และ 21.994 และมีปริมาณในธรรมชาติร้อยละ 91.93, 0.27 และ 8.30 ตามลำดับ จงหามวลอะตอมเฉลี่ยของธาตุ A',u:[['มวลอะตอมเฉลี่ย','#avg']],
   pic:xbar([[91.93,'#2aa864','91.93%'],[0.27,'#e0912a',''],[7.8,'#7c4fd0','8.30%']]),
   s:['เช็กก่อน: 91.93 + 0.27 + 8.30 = 100 ครบแล้ว ไม่ต้องหาเพิ่ม','19.995 × 91.93 = 1838.1404 · 20.991 × 0.27 = 5.6676 · 21.994 × 8.30 = 182.5502','บวก: 1838.1404 + 5.6676 + 182.5502 = 2026.3582',`÷ 100 = ${ok('20.26')}`,tip('ในชีทปัดเป็น “20 g”: ควรตอบ 20.26 และไม่ต้องใส่หน่วย g · ในชีทมีตอนหนึ่งเขียน 0.24 แต่โจทย์คือ 0.27 (ผลคูณที่เขียนไว้ใช้ 0.27 ถูกแล้ว)')]}
]}]);

renderSet($('#setMole'),[{g:'สูตรโมล',items:[
  {b:'1',q:'CO₂ 1 โมล มีคาร์บอนกี่โมล ออกซิเจนกี่โมล และมีออกซิเจนกี่อะตอม',u:[['ข้างใน CO₂','#mole']],pic:co2(),
   s:['CO₂ 1 โมเลกุล มี C 1 อะตอม และ O 2 อะตอม','ขยายเป็น 1 โมล: C 1 โมล และ O 2 โมล',`O 2 โมล = 2 × ${AV} = ${ok(`1.204 × ${sup(24)} อะตอม`)}`]},
  {b:'2',q:'น้ำ (H₂O) 36 กรัม คิดเป็นกี่โมล และมีกี่โมเลกุล',u:[['n = g/Mw','#mole'],['n = N/6.02×10²³','#mole']],pic:molPic('H2O'),
   s:['Mw H₂O = (2 × 1) + 16 = 18',`n = ${F('g','Mw')} = ${F(36,18)} = ${ok('2 mol')}`,`N = n × ${AV} = 2 × ${AV} = ${ok(`1.204 × ${sup(24)} โมเลกุล`)}`]},
  {b:'3',q:'แก๊ส O₂ 11.2 dm³ ที่ STP มีมวลกี่กรัม',u:[['n = V/22.4','#mole']],k:['“แก๊ส” + “STP” → ใช้ 22.4'],
   s:[`n = ${F('V','22.4')} = ${F('11.2','22.4')} = 0.5 mol`,'Mw O₂ = 16 × 2 = 32',`g = n × Mw = 0.5 × 32 = ${ok('16 g')}`]},
  {b:'4',q:'สารละลาย NaOH เข้มข้น 0.5 mol/dm³ ปริมาตร 200 cm³ มี NaOH กี่โมล กี่กรัม',u:[['n = CV/1000','#mole']],
   s:[`V เป็น cm³ → n = ${F('CV',1000)} = ${F('0.5 × 200',1000)} = ${ok('0.1 mol')}`,'Mw NaOH = 23 + 16 + 1 = 40',`g = 0.1 × 40 = ${ok('4 g')}`]}
]}]);

renderSet($('#setPct'),[{g:'ใบงาน 1.5 ตัวอย่าง',items:[
  {b:'1',q:'จงคำนวณหามวลร้อยละของคาร์บอนและไฮโดรเจนในสารประกอบโพรเพน (C₃H₈)',u:[['มวลโมเลกุล','#mw'],['มวลร้อยละ','#pct']],pic:molPic('C3H8'),
   s:['Mw = (3 × 12) + (8 × 1) = 36 + 8 = 44',`%C = ${F('3 × 12',44)} × 100 = ${ok('81.82%')}`,`%H = ${F('8 × 1',44)} × 100 = ${ok('18.18%')}`,'เช็ก: 81.82 + 18.18 = 100 ✓',fix('ในชีทเขียนสูตรโพรเพนเป็น CH₈ ที่ถูกคือ <b>C₃H₈</b> (ตัวเลขที่คิดไว้ใช้ 3 × 12 ถูกแล้ว)')]},
  {b:'2',q:'จงหามวลร้อยละของ Na, C, O และ H₂O ในสารประกอบ Na₂CO₃·10H₂O (กำหนดให้ Na = 23, O = 16, H = 1 และ C = 12)',u:[['อ่านสูตร ·10H₂O','#mw'],['มวลร้อยละ','#pct']],k:['·10H₂O = มีน้ำติดมา 10 โมเลกุล คิด H₂O เป็นก้อนเดียว (18) แล้วคูณ 10','O ที่ถามคือ O ใน CO₃ (3 ตัว) เพราะ O ในน้ำนับรวมใน H₂O แล้ว'],
   s:['Mw = (2 × 23) + 12 + (3 × 16) + (10 × 18) = 46 + 12 + 48 + 180 = 286',`%Na = ${F(46,286)} × 100 = ${ok('16.08%')}`,`%C = ${F(12,286)} × 100 = ${ok('4.20%')}`,`%O = ${F(48,286)} × 100 = ${ok('16.78%')}`,`%H₂O = ${F(180,286)} × 100 = ${ok('62.94%')}`,'เช็ก: 16.08 + 4.20 + 16.78 + 62.94 = 100 ✓ คำตอบในชีทถูกทุกตัว']}
]}]);

renderSet($('#setConc'),[{g:'แบบฝึกหัด 2.1',items:[
  {b:'1',q:'สารละลายแคลเซียมไฮดรอกไซด์เตรียมได้จากการนำแคลเซียมไฮดรอกไซด์ 50 กรัม ผสมกับน้ำ 450 กรัม สารละลายนี้จะมีความเข้มข้นร้อยละเท่าใดโดยมวล',u:[['% โดยมวล','#units']],k:['“ร้อยละโดยมวล” → มวลตัวละลาย ÷ มวล<b>สารละลาย</b>'],
   pic:eqRow([['Ca(OH)₂','50 g'],'+',['น้ำ','450 g'],'=',['สารละลาย','500 g']]),
   s:['มวลสารละลาย = 50 + 450 = 500 g',`% โดยมวล = ${F(50,500)} × 100`,`= ${ok('10%')} โดยมวล`,tip('ห้ามใช้ 50 ÷ 450 เพราะ 450 คือน้ำ (ตัวทำละลาย) ไม่ใช่สารละลาย · ในชีทตอบ 10 ถูกแล้ว')]},
  {b:'2',q:'สารละลายกรดไนตริกเข้มข้นร้อยละ 20 โดยมวลต่อปริมาตร จำนวน 400 cm³ จะมีกรดไนตริกละลายอยู่กี่กรัม',u:[['% w/v','#units']],k:['“ร้อยละ 20 โดยมวลต่อปริมาตร” = สารละลาย 100 cm³ มีกรด 20 g'],
   s:[`20 = ${F('มวลกรด',400)} × 100`,`ย้ายข้าง: มวลกรด = ${F('20 × 400',100)}`,`= ${ok('80 g')}`,tip('คิดแบบเทียบ: 100 cm³ มี 20 g → 400 cm³ (มากกว่า 4 เท่า) มี 20 × 4 = 80 g')]},
  {b:'3',q:'ปกติในเลือดจะมี Ca²⁺ ไอออนเป็นองค์ประกอบอยู่ 10 มิลลิกรัมต่อเลือด 100 cm³ จะคิดเป็นความเข้มข้นในหน่วย ppm และ ppb เท่าใด',u:[['ppm / ppb','#units']],k:['เลือด 100 cm³ ถือว่าหนักประมาณ 100 g (ความหนาแน่นใกล้น้ำ)','ต้องแปลง <b>mg → g</b> ก่อน'],
   s:[`1 mg = ${sup(-3)} g ดังนั้น 10 mg = 10 × ${sup(-3)} = <b>${sup(-2)} g</b> (= 0.01 g)`,`ppm = ${F(sup(-2),100)} × ${sup(6)} = ${sup(-4)} × ${sup(6)} = ${ok('100 ppm')}`,`ppb = ${F(sup(-2),100)} × ${sup(9)} = ${sup(-4)} × ${sup(9)} = ${ok(`1 × ${sup(5)} ppb`)} (100,000 ppb)`,tip('ทางลัด: ppb = ppm × 1000 เสมอ'),fix(`ในชีทใช้ 10 mg = ${sup(-3)} g เลยได้ 10 ppm กับ 10,000 ppb ซึ่งน้อยไป 10 เท่า ที่ถูกคือ 10 mg = ${sup(-2)} g`)]},
  {b:'4',q:'สารละลาย H₂SO₄ เข้มข้นร้อยละ 44 โดยมวล มีความหนาแน่น 1.343 กรัมต่อลูกบาศก์เซนติเมตร จงคำนวณหามวล H₂SO₄ ในสารละลาย 80 cm³',u:[['% โดยมวล','#units']],k:['ให้ “ความหนาแน่น (d)” มา → ใช้แปลงปริมาตรเป็นมวล: มวล = d × V'],
   s:['มวลสารละลาย = d × V = 1.343 × 80 = 107.44 g',`เป็น H₂SO₄ 44%: ${F(44,100)} × 107.44`,`= ${ok('47.27 g')}`,tip('ในชีทหา C ด้วย %×10×d/Mw แล้วหาร 100 แทน Mw (ซึ่งต้องเป็น 98) แต่ใช้ 100 ทั้งสองที่เลยตัดกันพอดี คำตอบ 47.28 g จึงถูก วิธีข้างบนสั้นและปลอดภัยกว่า')]},
  {b:'5',q:'น้ำส้มสายชู (CH₃COOH) เข้มข้นร้อยละ 8 มีความหนาแน่น 1.08 กรัมต่อลูกบาศก์เซนติเมตร น้ำส้มสายชูมีความเข้มข้นกี่โมลต่อลิตร',u:[['ทางลัด %, d','#conc']],k:['ให้ % กับความหนาแน่น ถามโมลต่อลิตร → C = %×10×d ÷ Mw'],
   s:['Mw CH₃COOH = (2 × 12) + (4 × 1) + (2 × 16) = 60',`C = ${F('8 × 10 × 1.08',60)} = ${F('86.4',60)}`,`= ${ok('1.44 mol/dm³')} (= mol/L)`,'ตรวจด้วยเหตุผล: สารละลาย 1 dm³ หนัก 1080 g เป็นกรด 8% = 86.4 g = 86.4 ÷ 60 = 1.44 mol ✓',tip('ข้อนี้ในชีทยังว่าง · โจทย์พิมพ์ว่า “โดยปริมาตร” แต่ให้ความหนาแน่นของสารละลายมา จึงคิดตามสูตรของครู M = %·10·d/Mw ถ้าครูเฉลยต่างจากนี้ให้ยึดของครู')]}
]}]);

renderSet($('#setX'),[{g:'แบบฝึกหัดเพิ่มเติม 2.1',items:[
  {b:'1',q:'สารละลายประกอบด้วยเอทานอล (C₂H₅OH) 92 กรัม กับน้ำ 72 กรัม จงคำนวณหาเศษส่วนโมลของเอทานอลและน้ำ และร้อยละโดยโมลของเอทานอล',u:[['n = g/Mw','#mole'],['เศษส่วนโมล','#xfrac']],pic:jarPic(2,4,'Et','H₂O'),
   s:['Mw เอทานอล = (2 × 12) + (6 × 1) + 16 = 46 · Mw น้ำ = 18','n เอทานอล = 92 ÷ 46 = 2 mol · n น้ำ = 72 ÷ 18 = 4 mol','โมลรวม = 2 + 4 = 6 mol',`X เอทานอล = 2 ÷ 6 = ${ok('0.33')} · X น้ำ = 4 ÷ 6 = ${ok('0.67')}`,`ร้อยละโดยโมลเอทานอล = 0.33 × 100 = ${ok('33.33%')}`]},
  {b:'2',q:'จงหาสัดส่วนโมลขององค์ประกอบของสารละลายที่เตรียมจาก NaCl 1 โมล ในน้ำ 1 กิโลกรัม',u:[['เศษส่วนโมล','#xfrac']],k:['“น้ำ 1 กิโลกรัม” → เปลี่ยนเป็น 1000 g ก่อน'],
   s:['n น้ำ = 1000 ÷ 18 = 55.56 mol','โมลรวม = 55.56 + 1 = 56.56 mol',`X น้ำ = 55.56 ÷ 56.56 = ${ok('0.98')}`,`X NaCl = 1 ÷ 56.56 = ${ok('0.02')} (เช็ก 0.98 + 0.02 = 1 ✓)`,tip('ในชีทเขียน 100 ÷ 18 น่าจะเขียนเลข 0 ตก ต้องเป็น 1000 ÷ 18 (ผลลัพธ์ 55.55 ที่เขียนไว้ถูกแล้ว)')]},
  {b:'3',q:'จงหาสัดส่วนโดยโมลของน้ำตาล C₁₂H₂₂O₁₁ ในสารละลายที่ได้จากสารละลายน้ำตาล 17.1 กรัม ในน้ำ 89.0 กรัม (C₁₂H₂₂O₁₁ = 342)',u:[['เศษส่วนโมล','#xfrac']],
   s:['n น้ำตาล = 17.1 ÷ 342 = 0.05 mol','n น้ำ = 89.0 ÷ 18 = 4.94 mol','โมลรวม = 0.05 + 4.94 = 4.99 ≈ 5 mol',`X น้ำตาล = 0.05 ÷ 5 = ${ok('0.01')} · X น้ำ = 4.94 ÷ 5 = ${ok('0.99')}`]}
]}]);

renderSet($('#setPrep'),[
 {g:'จากสารบริสุทธิ์',items:[
  {b:'1',q:'นำน้ำตาลกลูโคส (C₆H₁₂O₆) 90 กรัม มาละลายน้ำจนให้สารละลายมีปริมาตร 500 ลูกบาศก์เซนติเมตร จงหาว่าสารละลายนี้มีความเข้มข้นกี่โมลต่อลูกบาศก์เดซิเมตร',u:[['g/Mw = CV/1000','#prep']],
   s:['Mw กลูโคส = (6 × 12) + (12 × 1) + (6 × 16) = 72 + 12 + 96 = 180',`${F('g','Mw')} = ${F('CV',1000)} → ${F(90,180)} = ${F('C × 500',1000)}`,'ซ้าย: 90 ÷ 180 = 0.5 · ขวา: 500 ÷ 1000 = 0.5 → 0.5 = 0.5 × C',`C = 0.5 ÷ 0.5 = ${ok('1 mol/dm³')}`,tip('ในชีทเขียน 90/80 น่าจะเขียน 180 ไม่ครบ คำตอบ 1 mol/dm³ ถูกแล้ว')]},
  {b:'2',q:'โพแทสเซียมแมงกาเนต (K₂MnO₄) จำนวน 59.4 กรัม ละลายในสารละลาย 400 ลูกบาศก์เซนติเมตร สารละลายนี้มีความเข้มข้นกี่โมลต่อลูกบาศก์เดซิเมตร (K = 39, Mn = 55, O = 16)',u:[['g/Mw = CV/1000','#prep']],
   s:['Mw = (2 × 39) + 55 + (4 × 16) = 78 + 55 + 64 = 197','n = 59.4 ÷ 197 = 0.3015 mol',`0.3015 = ${F('C × 400',1000)} = 0.4 × C`,`ย้าย 0.4 ไป<b>หาร</b>: C = 0.3015 ÷ 0.4 = ${ok('0.75 mol/dm³')}`,fix('ในชีททำ 0.30 × 0.4 = 0.12 ซึ่งผิด เพราะ 0.4 <b>คูณ</b> C อยู่ ย้ายข้างต้อง<b>หาร</b> · ตรวจ: 0.75 × 0.4 = 0.30 ✓ แต่ 0.12 × 0.4 = 0.048 ✗')]},
  {b:'3',q:'ในการเตรียมสารละลาย NaOH เข้มข้น 0.1 โมลต่อลูกบาศก์เดซิเมตร จำนวน 5 ลิตร ต้องใช้ NaOH กี่กรัม (Na = 23, O = 16, H = 1)',u:[['หน่วยลิตร ไม่หาร 1000','#conc']],k:['V เป็น <b>ลิตร</b> → ไม่ต้องหาร 1000'],
   s:['Mw NaOH = 23 + 16 + 1 = 40','n = C × V = 0.1 × 5 = 0.5 mol',`g = n × Mw = 0.5 × 40 = ${ok('20 g')}`,tip('คำตอบในชีทถูกแล้ว')]}
 ]},
 {g:'เจือจาง (หน้า 18)',items:[
  {b:'4',q:'สารละลายชนิดหนึ่ง 100 cm³ เข้มข้น 3 mol/dm³ ต้องการเตรียมให้เข้มข้นเป็น 2 mol/dm³ จะต้องเติมน้ำจนมีปริมาตรเท่าใด',u:[['C₁V₁ = C₂V₂','#prep']],
   pic:`<div class="row" style="justify-content:center">${miniBk(.36,.55,'3 M · 100 cm³')}<span class="ans">→</span>${miniBk(.54,.37,'2 M · 150 cm³')}</div>`,
   s:['C₁ = 3, V₁ = 100, C₂ = 2, V₂ = ?','3 × 100 = 2 × V₂',`V₂ = 300 ÷ 2 = ${ok('150 cm³')} (ปริมาตรสุดท้าย)`,tip('“เติมน้ำจน<b>มีปริมาตร</b>เท่าใด” = ถามปริมาตรสุดท้าย ตอบ 150 ถูกแล้ว')]},
  {b:'5',q:'สารละลายเข้มข้น 3 M 100 ลูกบาศก์เซนติเมตร ทำให้มีความเข้มข้น 2 M ต้องเติมน้ำกี่ลูกบาศก์เซนติเมตร',u:[['น้ำที่เติม = V₂ − V₁','#prep']],k:['ถาม “<b>ต้องเติมน้ำ</b>กี่ cm³” ≠ ปริมาตรสุดท้าย'],
   s:['หา V₂ ก่อน: 3 × 100 = 2 × V₂ → V₂ = 150 cm³',`น้ำที่เติม = V₂ − V₁ = 150 − 100 = ${ok('50 cm³')}`,tip('ข้อนี้ในชีทโดนขีดฆ่า แต่ควรทำเป็น เพราะหลอกให้ตอบ 150')]},
  {b:'6',q:'การเตรียมสารละลายกรด HCl เข้มข้น 1 mol/dm³ จาก HCl เข้มข้น 4 mol/dm³ จำนวน 50 cm³ จะต้องใช้ HCl เข้มข้นกี่ cm³',u:[['C₁V₁ = C₂V₂','#prep']],
   s:['ต้องการ 1 M 50 cm³ → C₂ = 1, V₂ = 50 · ขวดเข้มข้น C₁ = 4','4 × V₁ = 1 × 50',`V₁ = 50 ÷ 4 = ${ok('12.5 cm³')}`,'แปลว่า ดูดกรด 4 M มา 12.5 cm³ แล้วเติมน้ำจนครบ 50 cm³']}
 ]},
 {g:'หน้า 19',items:[
  {b:'1',q:'ถ้าต้องการเตรียมสารละลาย NaCl เข้มข้น 0.5 mol/dm³ ปริมาตร 100 cm³ จะต้องใช้ NaCl กี่กรัม',u:[['g/Mw = CV/1000','#prep']],
   s:['Mw NaCl = 23 + 35.5 = 58.5',`${F('g','58.5')} = ${F('0.5 × 100',1000)} = 0.05`,`g = 0.05 × 58.5 = ${ok('2.925 g')}`]},
  {b:'2',q:'ถ้าต้องการเตรียมสารละลาย CuSO₄ เข้มข้น 0.2 mol/dm³ ปริมาตร 250 cm³ จะต้องใช้ CuSO₄ กี่กรัม',u:[['g/Mw = CV/1000','#prep']],
   s:['Mw CuSO₄ = 63.5 + 32 + (4 × 16) = 159.5',`n = ${F('0.2 × 250',1000)} = 0.05 mol`,`g = 0.05 × 159.5 = ${ok('7.975 g')} (≈ 7.98 g)`,tip('ลายมือในชีทข้อนี้อ่านยาก ถ้าไม่ได้ 7.975 g ให้แก้')]},
  {b:'3',q:'ถ้าต้องการเตรียมสารละลาย NaCl เข้มข้น 0.5 mol/dm³ ปริมาตร 500 cm³ จากสารละลาย NaCl ที่มีความเข้มข้น 2 mol/dm³ จะทำอย่างไร',u:[['C₁V₁ = C₂V₂','#prep']],
   s:['C₁ = 2 (ขวดเข้มข้น) · C₂ = 0.5, V₂ = 500','2 × V₁ = 0.5 × 500 = 250',`V₁ = 250 ÷ 2 = ${ok('125 cm³')}`,'วิธีทำ: ใช้ปิเปตดูด NaCl 2 M มา 125 cm³ ใส่ขวดวัดปริมาตร 500 cm³ แล้วเติมน้ำจนถึงขีด']}
 ]}
]);

renderSet($('#setBp'),[{g:'ใบงาน 2.3',items:[
  {b:'1',q:'จงคำนวณหาจุดเดือดของสารละลาย C₂H₄(OH)₂ ในน้ำ ที่มีความเข้มข้น 0.4 โมล/กิโลกรัม (กำหนดให้ K<sub>b</sub> ของน้ำ = 0.512 °C/m)',u:[['ΔTb = Kb × m','#bp']],
   s:['ΔT<sub>b</sub> = K<sub>b</sub> × m = 0.512 × 0.4','= 0.2048 ≈ 0.205 °C (จุดเดือดเพิ่มขึ้นเท่านี้)',`จุดเดือดสารละลาย = 100 + 0.205 = ${ok('100.205 °C')}`,tip('คำตอบในชีทถูกแล้ว อย่าลืมขั้นสุดท้ายที่ต้อง<b>บวก 100</b> เพราะโจทย์ถามจุดเดือด ไม่ได้ถาม ΔT<sub>b</sub>')]},
  {b:'เพิ่ม',q:'ละลายกลูโคส (C₆H₁₂O₆) 18 กรัม ในน้ำ 100 กรัม สารละลายนี้เดือดที่กี่ °C (K<sub>b</sub> ของน้ำ = 0.51 °C/m) (ตัวอย่างเพิ่ม ไม่ได้อยู่ในชีท)',u:[['m = g₁×1000/(g₂×Mw)','#bp']],
   s:[`หา m: ${F('g₁ × 1000','g₂ × Mw')} = ${F('18 × 1000','100 × 180')} = ${F('18,000','18,000')} = 1 mol/kg`,'ΔT<sub>b</sub> = 0.51 × 1 = 0.51 °C',`จุดเดือด = 100 + 0.51 = ${ok('100.51 °C')} ตรงกับตารางในชีทพอดี`]}
]}]);

/* ---------- quiz ---------- */
const Q=[
  {q:'มวลอะตอมของ Na = 23 หมายความว่าอย่างไร',o:['Na 1 อะตอมหนักเป็น 23 เท่าของ 1/12 ของ C-12','Na 1 อะตอมหนัก 23 กรัม','Na มีโปรตอน 23 ตัว','Na 23 อะตอมหนัก 1 กรัม'],p:`<div class="row" style="justify-content:center">${ball('Na',44)}<span class="ans" style="color:#fff">=</span>${uGrid(23)}</div>`,w:'มวลอะตอมคือ “จำนวนเท่า” เมื่อเทียบกับก้อนมาตรฐาน (1/12 ของ C-12) ไม่ใช่กรัม'},
  {q:'O มีมวลอะตอม 16 มวลของ O 1 อะตอม เท่ากับเท่าไร',o:[`16 × ${E24} g`,`16 ÷ ${E24} g`,'16 g',`${E24} g`],w:`จากมวลอะตอม → มวล 1 อะตอม ให้<b>คูณ</b> ${E24} g`},
  {q:'มวลโมเลกุลของ H₂SO₄ (H = 1, S = 32, O = 16)',o:['98','100','49','50'],p:molPic('H2SO4',30),w:'(1 × 2) + 32 + (16 × 4) = 2 + 32 + 64 = 98'},
  {q:'มวลโมเลกุลของ Ca(OH)₂ (Ca = 40, O = 16, H = 1)',o:['74','57','58','114'],p:molPic('Ca(OH)2',30),w:'เลข 2 นอกวงเล็บคูณทั้ง O และ H: 40 + (16 × 2) + (1 × 2) = 74 · ถ้าได้ 57 แปลว่าลืมคูณวงเล็บ'},
  {q:'CO₂ 2 โมล มีอะตอมออกซิเจนกี่โมล',o:['4','2','6','1'],p:`<div class="row" style="justify-content:center">${co2()}${co2()}</div>`,w:'CO₂ 1 โมล มี O 2 โมล ดังนั้น 2 โมล มี O 2 × 2 = 4 โมล'},
  {q:'น้ำ (H₂O) 36 กรัม คิดเป็นกี่โมล',o:['2','0.5','36','648'],w:'n = g ÷ Mw = 36 ÷ 18 = 2 mol · 648 คือเอาไปคูณ ซึ่งกลับด้าน'},
  {q:'แก๊ส O₂ 2 โมล ที่ STP มีปริมาตรกี่ dm³',o:['44.8','22.4','11.2','64'],w:'แก๊ส 1 โมล = 22.4 dm³ ที่ STP → 2 × 22.4 = 44.8 dm³ · 64 คือมวล (g) ไม่ใช่ปริมาตร'},
  {q:'สาร 0.5 โมล มีกี่โมเลกุล',o:[`3.01 × ${sup(23)}`,AV,`1.204 × ${sup(24)}`,`0.5 × ${sup(23)}`],w:`N = n × ${AV} = 0.5 × ${AV} = 3.01 × ${sup(23)}`},
  {q:'ร้อยละโดยมวลของ H ใน H₂O ประมาณเท่าใด',o:['11.11%','5.56%','66.67%','88.89%'],p:molPic('H2O',34),w:'H มี 2 ตัว หนัก 2 → 2 ÷ 18 × 100 = 11.11% · 88.89% คือของ O · 66.67% มาจากนับจำนวนอะตอม (2 ใน 3) ซึ่งไม่ใช่มวล'},
  {q:'ละลายเกลือ 20 g ในน้ำ 80 g สารละลายนี้เข้มข้นร้อยละโดยมวลเท่าไร',o:['20%','25%','80%','16%'],p:eqRow([['เกลือ','20 g'],'+',['น้ำ','80 g']]),w:'มวลสารละลาย = 20 + 80 = 100 g → 20 ÷ 100 × 100 = 20% · ถ้าได้ 25% แปลว่าเอาไปหารน้ำ 80 g'},
  {q:'NaOH 0.5 โมล ละลายน้ำจนได้สารละลาย 250 cm³ เข้มข้นกี่ mol/dm³',o:['2','0.125','0.5','125'],p:miniBk(.5,.6,'0.5 mol · 250 cm³'),w:'250 cm³ = 0.25 dm³ → C = 0.5 ÷ 0.25 = 2 mol/dm³ · 0.125 คือเอาไปคูณ'},
  {q:'สารละลาย 2 mol/dm³ ปริมาตร 100 cm³ เติมน้ำจนได้ 500 cm³ ความเข้มข้นใหม่เท่าไร',o:['0.4 mol/dm³','10 mol/dm³','2 mol/dm³','1 mol/dm³'],p:`<div class="row" style="justify-content:center">${miniBk(.2,.6,'100 cm³')}<span class="ans" style="color:#fff">→</span>${miniBk(.9,.15,'500 cm³')}</div>`,w:'C₁V₁ = C₂V₂ → 2 × 100 = C₂ × 500 → C₂ = 200 ÷ 500 = 0.4 mol/dm³ (น้ำมากขึ้น ต้องจางลง)'},
  {q:'ต้องการเปลี่ยนสารละลาย 3 M 100 cm³ ให้เป็น 1 M ต้องเติมน้ำกี่ cm³',o:['200','300','100','33.3'],w:'3 × 100 = 1 × V₂ → V₂ = 300 cm³ แต่ถามน้ำที่<b>เติม</b> = 300 − 100 = 200 cm³'},
  {q:'สารละลาย 1 kg มีตัวละลาย 5 mg ความเข้มข้นเป็นกี่ ppm',o:['5','5,000','0.005','500'],w:`5 mg = 5 × ${sup(-3)} g และ 1 kg = 1000 g → (5 × ${sup(-3)} ÷ 1000) × ${sup(6)} = 5 ppm · จำง่าย ๆ: 1 ppm = 1 mg ต่อ 1 kg`},
  {q:'สารละลายมีสาร A 1 โมล และสาร B 3 โมล เศษส่วนโมลของ A เท่าไร',o:['0.25','0.33','0.75','3'],p:jarPic(1,3,'A','B'),w:'X<sub>A</sub> = 1 ÷ (1 + 3) = 0.25 · ถ้าได้ 0.33 แปลว่าเอา 1 ÷ 3 ลืมว่าต้องหารด้วยโมล<b>รวม</b>'},
  {q:'สารละลายในน้ำเข้มข้น 1 mol/kg (K<sub>b</sub> = 0.51) เดือดที่กี่ °C',o:['100.51','0.51','101','99.49'],w:'ΔT<sub>b</sub> = 0.51 × 1 = 0.51 → จุดเดือด = 100 + 0.51 = 100.51 °C · 99.49 คือเอาไปลบ ซึ่งผิดทิศ (จุดเดือดต้องสูงขึ้น)'},
  {q:'อุปกรณ์ใดใช้ปรับปริมาตรให้ได้ค่าแน่นอน ในขั้นสุดท้ายของการเตรียมสารละลาย',o:['ขวดวัดปริมาตร','บีกเกอร์','กระบอกตวง','เครื่องชั่ง'],p:`<svg viewBox="0 0 120 90" style="width:110px;color:#fff">${EQ[6][2].replace('eqf','eqfq').replace('url(#eqf)','url(#eqfq)')}</svg>`,w:'ขวดวัดปริมาตรมีขีดบอกปริมาตรขีดเดียวที่แม่นยำ เติมน้ำจนถึงขีดแล้วได้ปริมาตรตามต้องการพอดี'},
  {q:'ถ้า V มีหน่วยเป็นลิตร (L) ข้อใดถูก',o:['n = C × V','n = CV ÷ 1000','n = C ÷ V','n = V ÷ 22.4 เสมอ'],w:'สูตร CV/1000 ใช้เมื่อ V เป็น cm³ (หรือ mL) ถ้า V เป็น L หรือ dm³ ไม่ต้องหาร 1000'},
  {q:'กลูโคส ซูโครส และยูเรีย ความเข้มข้น 1 mol/kg เท่ากัน ข้อใดถูก',o:['จุดเดือดเท่ากันทั้ง 3','ซูโครสเดือดสูงสุดเพราะโมเลกุลใหญ่','ยูเรียเดือดสูงสุด','กลูโคสเดือดต่ำสุด'],w:'สมบัติคอลลิเกทีฟขึ้นกับ<b>จำนวน</b>อนุภาค ไม่ขึ้นกับชนิด จึงเดือดที่ 100.51 °C เท่ากันหมด'},
  {q:'คลอรีนมี Cl-35 ร้อยละ 75 และ Cl-37 ร้อยละ 25 มวลอะตอมเฉลี่ยเท่าไร',o:['35.5','36','35.25','36.5'],p:xbar([[75,'#2aa864','Cl-35 75%'],[25,'#7c4fd0','25%']]),w:'(35 × 75 + 37 × 25) ÷ 100 = (2625 + 925) ÷ 100 = 35.5 · 36 คือเฉลี่ยธรรมดาซึ่งไม่ได้ถ่วงตาม %'}
];
const qc=$('#quizCard');
let order=[],qi=0,score=0,answered=false;
const plain=h=>h.replace(/<[^>]+>/g,'');
function swap(fn){
  if(reduce){fn();return}
  qc.classList.add('out');
  setTimeout(()=>{fn();qc.classList.remove('out','inr');void qc.offsetWidth;qc.classList.add('inr')},250);
}
function showQ(){
  if(qi>=order.length){showEnd();return}
  answered=false;
  const it=Q[order[qi]];
  const opts=shuffle(it.o.map((h,i)=>({h,ok:i===0})));
  qc.innerHTML=`<p class="qm">ข้อ ${qi+1} จาก ${order.length} · ได้ ${score} คะแนน</p><div class="qbar"><span style="width:${qi/order.length*100}%"></span></div><h3 class="qq">${it.q}</h3>${it.p?`<div class="qpic">${it.p}</div>`:''}<div class="opts">${opts.map(o=>`<button type="button" class="opt${plain(o.h).length>12?' sm':''}" data-ok="${o.ok?1:0}">${o.h}</button>`).join('')}</div><div id="qwhy"></div>`;
}
function showEnd(){
  const n=order.length,r=score/n;
  const msg=r>=.85?'พร้อมสอบแล้ว! ทวนบทที่ 11 สรุปสูตรอีกรอบก่อนนอน':r>=.6?'ดีมาก เหลือแค่ทวนข้อที่ผิดอีกนิด':'ไม่เป็นไร ลองย้อนอ่านบทที่ 3, 4, 6 และ 8 แล้วทำใหม่อีกรอบ';
  qc.innerHTML=`<p class="qm">ทำครบแล้ว</p><div class="qbar"><span style="width:100%"></span></div><div class="score">${score}/${n}</div><p>${msg}</p><button type="button" class="btn sun" id="qRestart">ทำใหม่ (สลับข้อ)</button>`;
}
function startQuiz(){order=shuffle(Q.map((_,i)=>i));qi=0;score=0;showQ()}
qc.addEventListener('click',e=>{
  if(e.target.closest('#qRestart')){swap(startQuiz);return}
  if(e.target.closest('#qNext')){qi++;swap(showQ);return}
  const b=e.target.closest('.opt');if(!b||answered) return;
  answered=true;
  const good=b.dataset.ok==='1';
  if(good) score++;
  qc.querySelectorAll('.opt').forEach(o=>{
    if(o.dataset.ok==='1') o.classList.add('right');
    else if(o===b) o.classList.add('wrong');
    else o.classList.add('dim');
  });
  const it=Q[order[qi]];
  qc.querySelector('#qwhy').innerHTML=`<div class="why"><p><b>${good?'ถูกต้อง!':'ยังไม่ใช่'}</b> ${it.w}</p><button type="button" class="btn sun" id="qNext">${qi+1<order.length?'ข้อต่อไป':'ดูคะแนน'}</button></div>`;
  qc.querySelector('.qm').textContent=`ข้อ ${qi+1} จาก ${order.length} · ได้ ${score} คะแนน`;
});
startQuiz();
$('#quizTitle').textContent=`แบบฝึกหัด ${Q.length} ข้อ`;

/* ---------- reveal, toc, progress ---------- */
const REDRAW=[['#pie',drawPie],['#carton',drawCarton],['#jar',drawJar]];
const rvEls=$$('.rv');
if('IntersectionObserver' in window&&!reduce){
  const revealIO=new IntersectionObserver(es=>es.forEach(en=>{
    if(!en.isIntersecting) return;
    en.target.classList.add('in');
    REDRAW.forEach(([s,fn])=>{const el=$(s);if(el&&en.target.contains(el)) fn()});
    revealIO.unobserve(en.target);
  }),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  rvEls.forEach(el=>revealIO.observe(el));
} else rvEls.forEach(el=>el.classList.add('in'));

const tocLinks=$$('.toc a');
if('IntersectionObserver' in window){
  const secIO=new IntersectionObserver(es=>es.forEach(en=>{
    if(!en.isIntersecting) return;
    const l=tocLinks.find(a=>a.getAttribute('href')==='#'+en.target.id);
    tocLinks.forEach(a=>a.classList.toggle('cur',a===l));
    if(l&&l.parentElement.scrollWidth>l.parentElement.clientWidth) l.parentElement.scrollTo({left:l.offsetLeft-40,behavior:reduce?'auto':'smooth'});
  }),{rootMargin:'-45% 0px -50% 0px'});
  $$('main section').forEach(s=>secIO.observe(s));
}
const bar=$('#bar'),up=$('#up');let ticking=false;
function onScroll(){
  const h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  bar.style.transform=`scaleX(${max>0?h.scrollTop/max:0})`;
  up.classList.toggle('show',h.scrollTop>700);
  ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
up.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
onScroll();
}
