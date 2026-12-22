'use strict';
/* Formulas, pictures and interactive parts of the exponents and logarithms page.
   Worked solutions are in explog-work.js, questions in explog-quiz.js, the engine in course.js. */
const K='#22142a',YEL='#ffd45c',BLU='#a9dcff',PNK='#ffc0cf',GRN='#0f7f53',RED='#d8322f',PLU='#74308c';

/* ---------- formulas ----------
   M('2^3 = 8') gives html.  ^x ^{..} power, _x _{..} base, √{..} √[3]{..} root, #{a}{b} fraction,
   %1{..} coloured piece (same number = same piece, it flies from line to line in the worked solutions) */
const M=src=>{
  const s=src.trim();let i=0;
  const ch=c=>c==='-'?'−':c==='<'?'&lt;':c==='>'?'&gt;':/[A-Za-z]/.test(c)?`<i>${c}</i>`:c;
  const grp=()=>{
    if(s[i]==='{'){i++;const h=seq('}');i++;return h}
    const m=/^(-?\d+(\.\d+)?|.)/.exec(s.slice(i))[0];i+=m.length;return [...m].map(ch).join('')};
  const seq=end=>{
    let h='',up=false,fn=false;
    while(i<s.length&&s[i]!==end){
      const c=s[i];let big=false;
      if(c==='^'){i++;h+=`<sup${up?' class="up"':''}>${grp()}</sup>`;fn=false}
      else if(c==='_'){i++;h+=`<sub>${grp()}</sub>`}
      else if(c==='#'){i++;const a=grp();h+=`<span class="fr"><span>${a}</span><span>${grp()}</span></span>`;fn=false}
      else if(c==='√'){i++;let ix='';if(s[i]==='['){i++;ix=`<span class="ri">${seq(']')}</span>`;i++}
        h+=`<span class="nb">${ix}<span class="rt"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 12.5 L3 11 L6 19.4 L10 .6" vector-effect="non-scaling-stroke"/></svg><span>${grp()}</span></span></span>`;fn=false}
      else if(c==='%'){const n=s[i+1];i+=2;h+=`<span class="c${n}" data-k="${n}">${grp()}</span>`;fn=false}
      else if(c==='('){i++;const g=seq(')');i++;big=/class="fr"/.test(g);h+=big?`<span class="nb"><span class="bp">(</span>${g}<span class="bp">)</span></span>`:`(${g})`;fn=false}
      else if(c==='&'){const e=s.indexOf(';',i)+1;h+=s.slice(i,e);i=e}
      else if(/^(log|ln)/.test(s.slice(i))){const f=s.startsWith('ln',i)?'ln':'log';h+=(/[\w>]$/.test(h)?'&thinsp;':'')+f;i+=f.length;fn=true}
      else{i++;h+=c===' '&&fn?'&nbsp;':ch(c);fn=false}
      up=big;
    }
    return h};
  return seq()};
const T=t=>t.replace(/\$([^$]+)\$/g,(_,f)=>`<span class="m">${M(f)}</span>`);
{const m=$('main');m.innerHTML=T(m.innerHTML)}

/* the same for text inside pictures: only ^ and _ */
const sm=(t,fs)=>{let h='',d=0;
  t.replace(/([\^_])(\{[^}]*\}|-?\d+|.)|[^\^_]+/g,(m,o,g)=>{
    if(o){const u=(o==='^'?-.42:.24)*fs;h+=`<tspan dy="${(u-d).toFixed(1)}" font-size="${fs*.68}">${g.replace(/[{}]/g,'').replace(/-/g,'−')}</tspan>`;d=u}
    else{h+=`<tspan dy="${(-d).toFixed(1)}">${m.replace(/-/g,'−').replace(/([√∛])(\d+|x)/g,'$1<tspan text-decoration="overline">$2</tspan>')}</tspan>`;d=0}});
  return h};
const tx=(x,y,t,o='',fs=16)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" ${o}>${t}</text>`;
const tm=(x,y,t,fs=24,o='')=>`<text class="mt" x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" ${o}>${sm(t,fs)}</text>`;
const lab=(c,x,y,t,fs=24)=>`<g class="${c}">${tm(x,y,t,fs)}</g>`;
const at=(x,y,o=1,e='')=>`transform:translate(${x}px,${y}px) ${e};opacity:${o}`;
const box=(x,y,w,h,f,r=0,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${K}" stroke-width="2.5" ${o}/>`;
const num=(v,d=2)=>(Math.abs(v)<1e-9?0:v).toLocaleString('en-US',{maximumFractionDigits:d}).replace('-','−');

/* graph paper: x and y ranges to pixels */
const Gr=(x0,x1,y0,y1,w,h,dx=1,dy=1)=>{
  const sx=x=>(x-x0)/(x1-x0)*w,sy=y=>h-(y-y0)/(y1-y0)*h,n=(a,b,d)=>{const r=[];for(let v=Math.ceil(a/d)*d;v<=b+1e-9;v+=d) r.push(+v.toFixed(6));return r};
  return {sx,sy,
    grid:n(x0,x1,dx).map(v=>`<path d="M${sx(v)} 0V${h}" stroke="#ddd3e2"/>${v&&v>x0&&v<x1?tx(sx(v),Math.min(sy(0)+22,h-5),num(v),'opacity=".65"',12.5):''}`).join('')+n(y0,y1,dy).map(v=>`<path d="M0 ${sy(v)}H${w}" stroke="#ddd3e2"/>${v&&v>y0&&v<y1?tx(Math.max(sx(0)-13,14),sy(v)+4,num(v),'opacity=".65"',12.5):''}`).join('')+`<path d="M0 ${sy(0)}H${w} M${sx(0)} 0V${h}" stroke="${K}" stroke-width="2"/>`,
    path(f,a=x0,b=x1){let p='',on=false;for(let i=0;i<=200;i++){const x=a+(b-a)*i/200,y=f(x);if(!isFinite(y)||y<y0-(y1-y0)||y>y1+(y1-y0)){on=false;continue}p+=(on?'L':'M')+sx(x).toFixed(1)+' '+sy(y).toFixed(1);on=true}return p}}};
const curve=(d,c,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="4" ${o}/>`;
const dot=(x,y,c,r=8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${K}" stroke-width="2.5"/>`;
const slide=(id,f)=>{const r=$(id),g=()=>f(+r.value);r.addEventListener('input',g);g()};
const live=(sel,vb,art,label)=>{const b=$(sel);b.innerHTML=scene(vb,art,label);$('.scene',b).classList.add('play')};

/* ---------- opening: folding paper, one equal step up per fold ---------- */
{
  const ST=62,G=380,yy=l=>G-l*ST,lv=m=>Math.log2(m/1e-4);
  const TH=[[.0016,'เหรียญ 1 อัน'],[.1,'แก้วน้ำ'],[1.6,'คนหนึ่งคน'],[6,'บ้านสองชั้น'],[314,'ตึกมหานคร'],[8849,'ยอดเขาเอเวอเรสต์'],[4e5,'สถานีอวกาศ'],[384400e3,'ดวงจันทร์']];
  const ART=[
    `<ellipse cx="0" cy="-7" rx="26" ry="8" fill="#e8b64c" stroke="${K}" stroke-width="2.5"/>`,
    `<path d="M-20 -52 H20 L14 0 H-14Z" fill="#e9f7ff" stroke="${K}" stroke-width="2.5"/><path d="M-17 -30 H17 L14 0 H-14Z" fill="#6fc0ee"/>`,
    `<circle cx="0" cy="-54" r="10" fill="#f3c9a5" stroke="${K}" stroke-width="2.5"/><path d="M-12 -40 H12 L9 -16 H-9Z" fill="${RED}" stroke="${K}" stroke-width="2.5"/><path d="M-5 -16 V0 M5 -16 V0" stroke="${K}" stroke-width="5"/>`,
    `<path d="M-30 -34 L0 -58 L30 -34Z" fill="#c2543c" stroke="${K}" stroke-width="2.5"/><rect x="-24" y="-34" width="48" height="34" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M-14 -26h10v8h-10z M5 -26h10v8h-10z M-5 -12h10v12h-10z" fill="#6fa8cf"/>`,
    `<path d="M-15 0 V-58 H15 V0Z" fill="#7d93a8" stroke="${K}" stroke-width="2.5"/><path d="M15 -46 h-9 v7 h-8 v7 h9 v7 h8Z" fill="#cfe2f0"/>`,
    `<path d="M-52 0 L-6 -58 L12 -36 L24 -46 L56 0Z" fill="#7f7a93" stroke="${K}" stroke-width="2.5"/><path d="M-19 -42 L-6 -58 L12 -36 L2 -40 L-8 -32Z" fill="#fff"/>`,
    `<rect x="-12" y="-36" width="24" height="15" rx="4" fill="#e8e4ee" stroke="${K}" stroke-width="2.5"/><path d="M-50 -38h34v19h-34z M16 -38h34v19h-34z" fill="#5a86d8" stroke="${K}" stroke-width="2.5"/>`,
    `<circle cx="0" cy="-34" r="33" fill="#f4efdc" stroke="${K}" stroke-width="2.5"/><circle cx="-10" cy="-44" r="7" fill="#d5cdb2"/><circle cx="12" cy="-26" r="9" fill="#d5cdb2"/><circle cx="-8" cy="-19" r="4" fill="#d5cdb2"/>`];
  const top=yy(43)-160;let sd=5;const rn=()=>(sd=sd*16807%2147483647)/2147483647;
  $('#fold').innerHTML=`<svg viewBox="0 0 600 430" role="img" aria-label="กองกระดาษที่พับซ้อนกัน เทียบกับความสูงของสิ่งต่าง ๆ"><defs><linearGradient id="skyg" gradientUnits="userSpaceOnUse" x1="0" y1="${G}" x2="0" y2="${top}"><stop offset="0" stop-color="#bfe6f7"/><stop offset=".5" stop-color="#8cc8f0"/><stop offset=".68" stop-color="#4b5db0"/><stop offset=".8" stop-color="#241447"/><stop offset="1" stop-color="#170a30"/></linearGradient></defs>
  <g id="cam"><rect x="0" y="${top}" width="600" height="${G-top}" fill="url(#skyg)"/>${times(70,()=>`<circle cx="${rn()*600|0}" cy="${top+rn()*700|0}" r="${(1+rn()*1.6).toFixed(1)}" fill="#fff"/>`)}
  <rect x="0" y="${G}" width="600" height="80" fill="#7c9a55"/><rect x="60" y="${G-4}" width="130" height="6" fill="#fff" stroke="${K}" stroke-width="2"/>
  ${times(42,i=>`<g class="fb mv" style="opacity:0;transform:translateY(-26px)"><rect x="60" y="${yy(i+1)}" width="130" height="${ST}" fill="${i%2?'#fff3cf':'#ffe08a'}" stroke="${K}" stroke-width="2.5"/>${tx(125,yy(i+.5)+7,'คูณ 2','fill="#22142a"',20)}</g>`)}
  ${TH.map(([m,n],i)=>{const y=yy(lv(m)),dark=lv(m)>27;return `<path d="M200 ${y}H590" stroke="${dark?'#fff':K}" stroke-width="2" stroke-dasharray="3 7" opacity=".6"/><g transform="translate(300 ${y})">${ART[i]}</g>${`<text x="368" y="${y-26}" font-size="22" fill="${dark?'#fff':K}">${n}</text>`}`}).join('')}
  <g id="cap"><path d="M196 ${G} l16 -10 v20Z" fill="${RED}" stroke="${K}" stroke-width="2"/></g></g></svg>`;
  const thick=n=>{const mm=.1*2**n;return mm<10?num(mm,1)+' มม.':mm<1000?num(mm/10,1)+' ซม.':mm<1e6?num(mm/1000,1)+' ม.':num(mm/1e6,mm<1e8?1:0)+' กม.'};
  const fb=$$('.fb'),rg=$('#foldR');let n=0,run=0;
  const go=k=>{n=k;rg.value=k;
    fb.forEach((e,i)=>{e.style.opacity=i<k?1:0;e.style.transform=i<k?'none':'translateY(-26px)'});
    $('#cam').style.transform=`translateY(${Math.max(0,k*ST-270)}px)`;$('#cap').style.transform=`translateY(${-k*ST}px)`;
    const past=TH.filter(([m])=>.0001*2**k>=m).pop();
    $('#foldO').innerHTML=T(`<b>พับ ${k} ครั้ง ได้ $2^{${k}} = ${(2**k).toLocaleString('en-US')}$ ชั้น</b>หนา ${thick(k)} ${k===42?'เลยดวงจันทร์ไปแล้ว':past?`สูงกว่า${past[1]}แล้ว`:'ยังบางกว่าเหรียญ'}${k>7&&k<42?' (กระดาษจริงพับได้ราว 7 ครั้ง ที่เหลือคิดเลขต่อ)':''}`)};
  const halt=()=>{clearInterval(run);run=0};
  rg.addEventListener('input',()=>{halt();go(+rg.value)});
  $('#foldB').addEventListener('click',()=>{halt();go(n<42?n+1:0)});
  $('#foldM').addEventListener('click',()=>{halt();if(reduce) return go(42);if(n===42) go(0);run=setInterval(()=>{go(n+1);if(n>=42) halt()},130)});
  go(0);setTimeout(()=>{if(n===0) go(7)},reduce?0:900);
}

Plan([
  ['08:00–08:45','กฎเลขยกกำลัง','บทที่ 1 พื้นฐานของทุกบท อย่าข้าม'],
  ['08:45–09:45','รากและการบวกคูณราก','บทที่ 2 และ 3'],
  ['10:00–10:40','ทำส่วนไม่ให้ติดราก','บทที่ 4 ท่าคู่สังยุค'],
  ['10:40–11:30','กำลังเศษส่วน และรากซ้อน','บทที่ 5 และ 6'],
  ['11:30–12:00','สมการติดราก','บทที่ 7 ฝึกตรวจคำตอบ'],
  ['13:00–14:15','เอกซ์โพเนนเชียลและสมการ','บทที่ 8, 9 และ 10'],
  ['14:15–14:45','อสมการ','บทที่ 11 จำเรื่องฐานน้อยกว่า 1'],
  ['15:00–16:30','ลอการิทึมและสมบัติ','บทที่ 12 และ 13 หัวใจของครึ่งหลัง'],
  ['16:30–18:00','log ฐานสิบ เปลี่ยนฐาน สมการ log','บทที่ 14, 15 และ 16'],
  ['19:30–21:00','ข้อสอบจำลองและสรุป','ทำ 20 ข้อ แล้วกลับไปแก้ข้อที่ผิด']]);

/* ---------- 1 laws ---------- */
{
  const tile=(c,f)=>`<g class="${c}"><rect x="-26" y="-26" width="52" height="52" rx="12" fill="${f}" stroke="${K}" stroke-width="2.5"/>${tm(0,9,'2',27)}</g>`;
  const X=[180,250,320,390,460],L=['2^3 = 2×2×2','2^3 · 2^2','2^3 · 2^2 = 2^5','2^5 ÷ 2^2','2^5 ÷ 2^2 = 2^3','(2^2)^3 = 2^6','2^2 ÷ 2^5','2^2 ÷ 2^5 = 2^{-3}'];
  const st=(l,t,b,e={})=>{const o={};for(let i=0;i<6;i++) o['.t'+i]=t[i]?at(...t[i]):at(320,135,0,'scale(.6)');for(let i=0;i<5;i++) o['.b'+i]=b[i]?at(...b[i]):at(X[i],185,0,'scale(.6)');
    L.forEach((_,i)=>o['.l'+i]='opacity:'+(i===l?1:0));o['.bar']='opacity:'+(b.length?1:0);o['.mul']='opacity:0';o['.one']='opacity:0';return Object.assign(o,e)};
  const row=(y,n,off=0)=>X.slice(0,n).map((x,i)=>i<off?[x,y,.18,'scale(.72)']:[x,y]);
  Player('#lawP',{vb:'0 0 640 230',label:'แผ่นเลข 2 เรียงกันแสดงกฎเลขยกกำลัง',
    art:L.map((t,i)=>lab('l'+i,320,44,t,30)).join('')+`<path class="bar" d="M140 145H500" stroke="${K}" stroke-width="4"/><g class="mul">${tm(365,145,'×',34)}</g><g class="one">${tm(215,118,'1',34)}</g>`+times(5,i=>tile('b'+i,BLU))+times(6,i=>tile('t'+i,YEL)),
    steps:[
      {h:'เลขชี้กำลัง คือจำนวนแผ่น',p:T('$2^3$ คือแผ่นเลข 2 วางคูณกัน 3 แผ่น'),s:st(0,[[250,135],[320,135],[390,135]],[])},
      {h:'คูณ คือเอาแผ่นมาวางต่อ',p:T('$2^3$ มี 3 แผ่น $2^2$ มีอีก 2 แผ่น'),s:st(1,[[130,135],[200,135],[270,135],[460,135],[530,135]],[],{'.mul':'opacity:1'})},
      {h:'นับรวมได้ 5 แผ่น จึงบวกเลขชี้กำลัง',p:T('$2^3·2^2 = 2^{3+2} = 2^5$ ฐานยังเป็น 2 เหมือนเดิม'),s:st(2,row(135,5),[])},
      {h:'หาร คือวางไว้ใต้เส้น',p:T('ข้างบน 5 แผ่น ข้างล่าง 2 แผ่น แผ่นบนกับล่างหักล้างกันได้ทีละคู่'),s:st(3,row(105,5),row(185,2))},
      {h:'หักไป 2 คู่ เหลือ 3 แผ่น จึงลบเลขชี้กำลัง',p:T('$#{2^5}{2^2} = 2^{5-2} = 2^3$'),s:st(4,row(105,5,2),row(185,2,2))},
      {h:'กำลังซ้อนกำลัง คือทำเป็นชุด',p:T('$(2^2)^3$ มี 3 ชุด ชุดละ 2 แผ่น รวม 6 แผ่น จึง<b>คูณ</b>เลขชี้กำลัง'),s:st(5,[[115,135],[173,135],[291,135],[349,135],[467,135],[525,135]],[])},
      {h:'ถ้าข้างล่างมีมากกว่า',p:T('ข้างบน 2 แผ่น ข้างล่าง 5 แผ่น'),s:st(6,row(105,2),row(185,5))},
      {h:'เหลืออยู่ข้างล่าง นี่แหละกำลังติดลบ',p:T('$2-5 = -3$ จึงเขียน $2^{-3}$ และมันคือ $#{1}{2^3}$ เครื่องหมายลบบอกว่า “อยู่ชั้นล่าง” ไม่ได้บอกว่าค่าติดลบ'),s:st(7,row(105,2,2),row(185,5,2),{'.one':'opacity:1'})}]});
  const ns=[-4,-3,-2,-1,0,1,2,3,4],lbl=n=>n<0?'1/'+2**-n:2**n;
  live('#ladP','0 0 480 232',ns.map((n,i)=>{const h=2**n*10,x=12+i*52;return `<g class="ld mv"><rect x="${x}" y="${182-h}" width="40" height="${h}" fill="${YEL}" stroke="${K}" stroke-width="2"/>${tx(x+20,204,lbl(n),'',15)}${tm(x+20,226,'2^{'+n+'}',17)}</g>`}).join('')+`<path d="M330 60 H200 m12 -8 l-12 8 l12 8" stroke="${RED}" stroke-width="3" fill="none"/>${tx(265,48,'ถอยทีละขั้น หาร 2','',16)}`,'แท่งค่าของ 2 ยกกำลังตั้งแต่ลบสี่ถึงสี่');
  const ld=$$('.ld');
  slide('#ladR',n=>{$('#ladN').textContent=num(n);ld.forEach((g,i)=>g.style.opacity=ns[i]===n?1:.35);
    $('#ladO').innerHTML=T(n>0?`<p class="big">$2^${n} = ${2**n}$</p><p>ถอยลงหนึ่งขั้น ค่าหารด้วย 2</p>`:n===0?'<p class="big">$2^0 = 1$</p><p>ถอยจาก $2^1 = 2$ มาหนึ่งขั้น หาร 2 ได้ 1 พอดี ไม่ใช่ 0</p>':`<p class="big">$2^{${n}} = #{1}{2^${-n}} = #{1}{${2**-n}}$</p><p>ถอยต่อจาก 1 ก็กลายเป็นเศษส่วน เล็กลงเรื่อย ๆ แต่<b>ไม่ติดลบ</b></p>`)});
}

/* ---------- 2 roots ---------- */
slide('#sqR',s=>{
  const r=Math.sqrt(s),p=r*36,ok=Number.isInteger(r);$('#sqN').textContent=s+' ตารางเมตร';
  live('#sqP','0 0 400 262',`<g transform="translate(70 12)">${box(0,0,p,p,ok?YEL:BLU)}${times(Math.ceil(r)-1,i=>`<path d="M${(i+1)*36} 0V${p} M0 ${(i+1)*36}H${p}" stroke="${K}" stroke-width="1" opacity=".45"/>`)}${tx(p/2,p+24,'ด้านยาว '+(ok?r:'ประมาณ '+num(r,3))+' ม.')}</g>`+(ok?tx(330,110,'ลงตัวพอดี',`class="pop" style="fill:${GRN}"`,18):tx(330,110,'ไม่ลงตัว','',18)),'ห้องสี่เหลี่ยมพื้นที่ '+s);
});
{
  const n=(c,t,f='#fff')=>`<g class="${c}"><rect x="-29" y="-29" width="58" height="58" rx="13" fill="${f}" stroke="${K}" stroke-width="2.5"/>${tm(0,10,t,29)}</g>`;
  Player('#rootP',{vb:'0 0 640 250',label:'ถอดรากที่สองของ 294 ด้วยการจับคู่',
    art:`<path d="M150 150 L172 138 L204 222 L236 62 H610" fill="none" stroke="${K}" stroke-width="7"/><rect class="pr" x="412" y="102" width="162" height="86" rx="20" fill="${YEL}" stroke="${GRN}" stroke-width="4" stroke-dasharray="9 7"/><g class="big0">${tm(420,162,'294',58)}</g>${n('a','2')}${n('b','3')}${n('d','7')}${n('e','7')}${n('six','6',BLU)}<g class="w">${tx(84,218,'ออกมาแล้ว','',23)}</g>`,
    init:{'.pr':'opacity:0','.a':at(420,145,0),'.b':at(420,145,0),'.d':at(420,145,0),'.e':at(420,145,0),'.six':at(315,145,0,'scale(.5)'),'.w':'opacity:0'},
    steps:[
      {h:'294 ติดอยู่ในบ้านราก',p:'รากที่ 2 มีกฎเดียว ตัวที่เหมือนกัน<b>ครบคู่</b>ถึงออกจากบ้านได้'},
      {h:'แยกตัวประกอบ',p:T('หารด้วยจำนวนเฉพาะไปเรื่อย ๆ $294 = 2×147 = 2×3×49 = 2×3×7×7$'),s:{'.big0':'opacity:0','.a':at(280,145),'.b':at(350,145),'.d':at(455,145),'.e':at(530,145)}},
      {h:'หาคู่',p:'เลข 7 มีสองตัว ครบคู่แล้ว ส่วน 2 กับ 3 อยู่คนเดียว',s:{'.pr':'opacity:1'}},
      {h:'ออกบ้านได้ในนามคู่ละหนึ่งตัว',p:T('$√{7×7} = 7$ เข้าไปสอง ออกมาหนึ่ง เลข 7 อีกตัวหายไปเพราะมันคือการถอดราก'),s:{'.pr':'opacity:0','.d':at(90,145,1,'scale(1.25)'),'.e':at(90,145,0),'.w':'opacity:1'}},
      {h:'ที่เหลือคูณกันอยู่ในราก',p:T('$2×3 = 6$ จึงได้ $√{294} = 7√6$ ลองเช็ก $7×7×6 = 294$ ถูกต้อง'),s:{'.a':at(400,145,0),'.b':at(400,145,0),'.six':at(400,145,1,'scale(1.3)')}}]});
  const NS=[2,3,4,5],XS=[72,294,48,54,16,500,243,-243,125,81];let ni=0,xi=0,rdy=false;
  const draw=()=>{if(!rdy) return;
    const n=NS[ni],x=XS[xi],f=[];let v=Math.abs(x);for(let p=2;v>1;p++) while(v%p===0){f.push(p);v/=p}
    const by={};f.forEach(p=>by[p]=(by[p]||0)+1);let o=1,r=1,h='';
    const root=n===2?`√{${x}}`:`√[${n}]{${x}}`;
    Object.entries(by).forEach(([p,c])=>{p=+p;const g=Math.floor(c/n),t=i=>`<span class="tl" style="animation-delay:${i*50}ms">${p}</span>`;
      h+=times(g,()=>`<div class="gp out1">${times(n,t)}</div>`)+(c%n?`<div class="gp inn">${times(c%n,t)}</div>`:'');o*=p**g;r*=p**(c%n)});
    $('#rtT').innerHTML=(x<0?'<div class="gp inn"><span class="tl">−</span></div>':'')+h;
    const neg=x<0,sg=neg&&n%2?'-':'',R=n===2?`√{${r}}`:`√[${n}]{${r}}`;
    $('#rtO').innerHTML=T(neg&&n%2===0?`<p class="big">$${root}$ ไม่มีในจำนวนจริง</p><p>รากคู่ของเลขลบ ไม่มีจำนวนจริงตัวไหนคูณตัวเอง ${n} ครั้งแล้วติดลบ</p>`:
      `<p class="big">$${root} = ${r===1?sg+o:o===1?root:sg+o+R}$</p><p>${o===1?`ไม่มีกลุ่มไหนครบ ${n} ตัว จึงออกไม่ได้เลย`:`กรอบเขียวครบกลุ่มละ ${n} ออกมากลุ่มละหนึ่งตัว ${r===1?'ไม่เหลืออะไรในราก':'กรอบประไม่ครบ ต้องอยู่ในรากต่อ'}`}${neg?' เครื่องหมายลบออกมาได้เพราะเป็นรากคี่':''}</p>`)};
  chips($('#rtN'),NS.map(String),i=>{ni=i;draw()});chips($('#rtX'),XS.map(x=>num(x)),i=>{xi=i;draw()});rdy=true;draw();
}

/* ---------- 3 adding and multiplying ---------- */
{
  const U=60,seg=(c,n,f,y)=>`<g class="${c}"><rect x="112" y="${y}" width="${n*U}" height="40" fill="${f}" stroke="${K}" stroke-width="2.5"/><g class="${c}c">${times(n,i=>`${i?`<path d="M${112+i*U} ${y}v40" stroke="${K}" stroke-width="2.5"/>`:''}${tm(112+(i+.5)*U,y+28,'√2',24)}`)}</g></g>`;
  Player('#segP',{vb:'0 0 640 240',label:'เทียบความยาวรากสองเป็นท่อนไม้',
    art:`<g class="n1">${tm(62,68,'√18',26)}</g><g class="n2">${tm(62,130,'√50',26)}</g><g class="n3">${tm(62,192,'2√32',26)}</g>`+seg('s3',8,PNK,164)+seg('s1',3,YEL,40)+seg('s2',5,BLU,102)+`<g class="z">${tm(352,132,'8√2 − 8√2 = 0',40)}</g>`,
    init:{'.s1c':'opacity:0','.s2c':'opacity:0','.s3c':'opacity:0','.z':'opacity:0'},
    steps:[
      {h:'ไม้สามท่อน หน้าตาคนละแบบ',p:'ตอนนี้ยังรวมกันไม่ได้ เพราะเลขในรากไม่เหมือนกัน ลองแยกตัวประกอบดูว่าข้างในซ่อนอะไร'},
      {h:'√18 คือ √2 จำนวน 3 ท่อน',p:T('$√{18} = √{9×2} = 3√2$'),s:{'.s1c':'opacity:1'}},
      {h:'√50 คือ √2 จำนวน 5 ท่อน',p:T('$√{50} = √{25×2} = 5√2$'),s:{'.s2c':'opacity:1'}},
      {h:'ต่อกันได้ 8 ท่อน',p:T('$3√2 + 5√2 = 8√2$ บวกแค่จำนวนท่อน ตัว $√2$ ไม่เปลี่ยน'),s:{'.s2':'transform:translate(180px,-62px)','.n2':'transform:translate(0px,-31px)','.n1':'transform:translate(0px,-14px)'}},
      {h:'2√32 ก็ 8 ท่อนเหมือนกัน',p:T('$2√{32} = 2√{16×2} = 2×4√2 = 8√2$ อย่าลืมคูณเลข 2 ที่อยู่ข้างหน้าอยู่แล้ว'),s:{'.s3c':'opacity:1'}},
      {h:'ลบกันหมดพอดี',p:T('$8√2 - 8√2 = 0$'),s:{'.s3':'transform:translate(0px,-124px);opacity:0','.s1':'opacity:0','.s2':'opacity:0','.n1':'opacity:0','.n2':'opacity:0','.n3':'opacity:0','.z':'opacity:1'}}]});
}
/* a square of side a+b cut into four: used for (√3+5)² and for nested roots */
const four=(a,b,q,la,lb,A,B,C)=>`<g transform="translate(70 42)"><g class="pA"><rect width="${a*q}" height="${a*q}" fill="${YEL}" stroke="${K}" stroke-width="2.5"/>${tm(a*q/2,a*q/2+8,A,22)}</g><g class="pD"><rect x="${a*q}" y="${a*q}" width="${b*q}" height="${b*q}" fill="${BLU}" stroke="${K}" stroke-width="2.5"/>${tm((a+b/2)*q,(a+b/2)*q+8,B,24)}</g>
  <g class="pB"><rect x="${a*q}" width="${b*q}" height="${a*q}" fill="${PNK}" stroke="${K}" stroke-width="2.5"/>${tm((a+b/2)*q,a*q/2+8,C,22)}</g><g class="pC"><rect y="${a*q}" width="${a*q}" height="${b*q}" fill="${PNK}" stroke="${K}" stroke-width="2.5"/>${tm(a*q/2,(a+b/2)*q+8,C,22)}</g>
  <g class="sd">${tm(a*q/2,-12,la,22)}${tm((a+b/2)*q,-12,lb,22)}${tm(-22,a*q/2+8,la,22)}${tm(-22,(a+b/2)*q+8,lb,22)}</g></g>`;
Player('#areaP',{vb:'0 0 640 270',label:'สี่เหลี่ยมด้านยาวรากสามบวกห้า แบ่งเป็นสี่ชิ้น',
  art:four(1.732,5,31,'√3','5','3','25','5√3')+lab('r1',460,80,'พื้นที่ = (√3+5)^2',27)+lab('r2',460,130,'3 + 25 = 28',30)+lab('r3',460,176,'+ 5√3 + 5√3',30)+lab('r4',460,228,'= 28 + 10√3',32),
  init:{'.r2':'opacity:0','.r3':'opacity:0','.r4':'opacity:0'},
  steps:[
    {h:'ยกกำลังสอง คือพื้นที่สี่เหลี่ยมจัตุรัส',p:T('ด้านยาว $√3 + 5$ พื้นที่ทั้งแผ่นคือ $(√3+5)^2$')},
    {h:'ถ้ายกกำลังสองแค่ทีละตัว',p:'จะได้แค่ชิ้นเหลืองกับชิ้นฟ้า 3 + 25 = 28 สมุดหยุดตรงนี้',s:{'.pB':'opacity:.12','.pC':'opacity:.12','.r2':'opacity:1'}},
    {h:'แต่ยังมีอีกสองชิ้น',p:T('ชิ้นชมพูแต่ละชิ้นกว้าง $√3$ ยาว 5 พื้นที่ $5√3$ มีสองชิ้น นี่คือพจน์ $2ab$ ที่คนลืม'),s:{'.pB':'opacity:1','.pC':'opacity:1','.pA':'opacity:.3','.pD':'opacity:.3','.r3':'opacity:1'}},
    {h:'รวมสี่ชิ้น',p:T('$28 + 10√3 ≈ 45.3$ ลองเช็ก $(1.732+5)^2 ≈ 45.3$ ตรงกัน ส่วน 28 ห่างไปเยอะ'),s:{'.pA':'opacity:1','.pD':'opacity:1','.r4':'opacity:1'}}]});

/* ---------- 4 rationalising ---------- */
Player('#conP',{vb:'0 0 640 270',label:'ตัดกระดาษจัตุรัสแล้วต่อเป็นสี่เหลี่ยมผืนผ้า',
  art:`<g class="hole"><rect x="70" y="109" width="127" height="127" fill="${PNK}" stroke="${K}" stroke-width="2.5"/>${tm(133,182,'1',30)}</g><g class="p1"><rect x="70" y="56" width="180" height="53" fill="${YEL}" stroke="${K}" stroke-width="2.5"/></g><g class="p2"><rect x="197" y="109" width="53" height="127" fill="${YEL}" stroke="${K}" stroke-width="2.5"/></g>
  <g class="d0">${tm(160,42,'√2',26)}${tm(44,152,'√2',26)}</g><g class="d1"><path d="M70 40 H377 M70 33v14 M377 33v14" stroke="${K}" stroke-width="2.5"/>${tm(224,28,'√2 + 1',26)}${tm(420,92,'√2 − 1',26)}</g>${lab('a0',480,170,'พื้นที่ 2',28)}${lab('a1',480,170,'พื้นที่ 2 − 1 = 1',28)}${lab('a2',400,190,'(√2+1)(√2−1) = 1',30)}`,
  init:{'.d1':'opacity:0','.a1':'opacity:0','.a2':'opacity:0'},
  steps:[
    {h:'กระดาษจัตุรัส ด้านยาว √2',p:T('พื้นที่ $√2×√2 = 2$')},
    {h:'ตัดมุมขนาด 1 × 1 ทิ้ง',p:'พื้นที่ที่เหลือคือ 2 − 1 = 1 เป็นเลขธรรมดา ไม่มีราก',s:{'.hole':'transform:translate(-20px,60px) rotate(-14deg);opacity:0','.a0':'opacity:0','.a1':'opacity:1'}},
    {h:'แยกรูปตัว L เป็นสองแถบ',p:T('ทั้งสองแถบกว้างเท่ากัน คือ $√2 - 1$'),s:{'.p2':'transform:translate(14px,10px)'}},
    {h:'หมุนแถบเล็กมาต่อท้าย',p:'พื้นที่ไม่เปลี่ยน แค่ย้ายที่',s:{'.p2':'transform:translate(90px,-90px) rotate(90deg)','.d0':'opacity:0'}},
    {h:'กลายเป็นสี่เหลี่ยมผืนผ้า',p:T('ยาว $√2 + 1$ กว้าง $√2 - 1$ พื้นที่ 1 เท่าเดิม นี่คือ $(a+b)(a-b) = a^2 - b^2$ และเป็นเหตุผลที่คู่สังยุคลบรากออกได้เสมอ'),s:{'.d1':'opacity:1','.a1':'opacity:0','.a2':'opacity:1'}}]});
Sorter('#ratS',{bins:[['รากตัวเดิม','ส่วนมีรากพจน์เดียว'],['คู่สังยุค','ส่วนมีสองพจน์'],['ไม่ต้องคูณอะไร','ส่วนไม่มีรากจริง ๆ']],items:[
  ['$#{√7}{√3}$',0,'ข้างล่างมี $√3$ ตัวเดียว คูณ $√3$ ทั้งบนล่าง'],['$#{27}{√6}$',0,'ข้างล่างมี $√6$ ตัวเดียว'],['$#{1}{√3+√2}$',1,'สองพจน์ ใช้ $√3-√2$'],['$#{1+√2}{√2-1}$',1,'สองพจน์ ใช้ $√2+1$'],['$#{√5-2}{√5+2}$',1,'สองพจน์ ใช้ $√5-2$'],
  ['$#{3√{12}}{√{100}}$',2,'$√{100} = 10$ ถอดได้เลย'],['$#{√2}{5}$',2,'รากอยู่ข้างบน ไม่เป็นไร'],['$#{5}{2√3}$',0,'ข้างล่างพจน์เดียว คูณแค่ $√3$ พอ']].map(([a,b,c])=>[T(a),b,T(c)])});

/* ---------- 5 rational powers ---------- */
{
  const cube=`<path d="M0 -40 L36 -20 L0 0 L-36 -20Z" fill="#fff0c0"/><path d="M-36 -20 L0 0 V40 L-36 20Z" fill="${YEL}"/><path d="M36 -20 L0 0 V40 L36 20Z" fill="#dba92f"/><path d="M0 -40 L36 -20 V20 L0 40 L-36 20 V-20Z M-36 -20 L0 0 L36 -20 M0 0 V40" fill="none" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
  const C=[];for(let k=0;k<2;k++) for(let s=0;s<3;s++) for(let i=0;i<2;i++){const j=s-i;if(j>=0&&j<2) C.push([i,j,k])}
  const P=([i,j,k])=>[200+(i-j)*36,140+(i+j)*20-k*40],all=f=>Object.fromEntries(C.map((c,n)=>['.q'+n,f(c,n)]));
  Player('#cubeP',{vb:'0 0 640 260',label:'ลูกบาศก์แปดลูกต่อเป็นก้อนใหญ่ แล้วอ่านความยาวด้าน',
    art:C.map((_,n)=>`<g class="q${n}">${cube}</g>`).join('')+['8','^3√8 = 2','2^2 = 4','8^{2/3} = 4'].map((t,i)=>lab('m'+i,480,140,t,44)).join(''),
    init:{'.m1':'opacity:0','.m2':'opacity:0','.m3':'opacity:0'},
    steps:[
      {h:'เริ่มจากลูกบาศก์เล็ก 8 ลูก',p:'เลขชี้กำลังคือ 2 ส่วน 3 เริ่มจากตัวล่างก่อน ตัวล่าง 3 คือรากที่ 3',s:all((c,n)=>at(60+(n%4)*88,90+(n>>2)*100,1,'scale(.9)'))},
      {h:'ต่อเป็นก้อนใหญ่',p:'8 ลูกต่อเป็นลูกบาศก์ได้พอดี กว้าง 2 ยาว 2 สูง 2',s:all(c=>at(...P(c)))},
      {h:'รากที่ 3 คืออ่านความยาวด้านเดียว',p:T('ด้านเดียวยาว 2 ลูก ดังนั้น $√[3]{8} = 2$'),s:{...all(c=>at(...P(c),c[1]===1&&c[2]===0?1:.12)),'.m0':'opacity:0','.m1':'opacity:1'}},
      {h:'ตัวบน 2 คือยกกำลังสอง',p:T('เอา 2 มายกกำลังสอง ได้แผ่น $2×2$ มี 4 ลูก'),s:{...all(c=>at(...P(c),c[2]===0?1:0)),'.m1':'opacity:0','.m2':'opacity:1'}},
      {h:'ได้คำตอบ',p:T('$8^{2/3} = (√[3]{8})^2 = 2^2 = 4$ ถอดราก แล้วยกกำลัง สองจังหวะเท่านี้ทุกข้อ'),s:{'.m2':'opacity:0','.m3':'opacity:1'}}]});
}

/* ---------- 6 nested roots ---------- */
Player('#nestP',{vb:'0 0 640 290',label:'สี่เหลี่ยมพื้นที่ห้าบวกสองรากหก',
  art:four(1.732,1.414,70,'√3','√2','3','2','√6')+lab('r1',470,90,'พื้นที่ = 5 + 2√6',27)+lab('r2',470,140,'(3 + 2) + √6 + √6',27)+lab('r3',470,200,'ด้าน = √3 + √2',32),
  init:{'.sd':'opacity:0','.pA text':'opacity:0','.pB text':'opacity:0','.pC text':'opacity:0','.pD text':'opacity:0','.r2':'opacity:0','.r3':'opacity:0'},
  steps:[
    {h:'รากคือถามความยาวด้าน',p:T('ห้องจัตุรัสพื้นที่ $5 + 2√6$ ด้านยาวเท่าไร')},
    {h:'แบ่งพื้นที่เป็น 4 ชิ้น',p:T('ชิ้นที่มี $√6$ สองชิ้นเท่ากัน ที่เหลือ 5 แบ่งเป็นจัตุรัสสองชิ้น ต้องแบ่งให้<b>คูณกันได้ 6</b> จึงเป็น 3 กับ 2'),s:{'.pA text':'opacity:1','.pB text':'opacity:1','.pC text':'opacity:1','.pD text':'opacity:1','.r2':'opacity:1'}},
    {h:'อ่านด้าน',p:T('จัตุรัสพื้นที่ 3 ด้านยาว $√3$ จัตุรัสพื้นที่ 2 ด้านยาว $√2$ ด้านรวมคือ $√3 + √2$'),s:{'.sd':'opacity:1','.r3':'opacity:1'}}]});
{
  const G=[['√{5 + 2√6}',3,2,'+'],['√{7 + 2√{12}}',4,3,'+'],['√{10 + √{84}}',7,3,'+'],['√{5 - √{24}}',3,2,'-'],['√{9 + 2√{14}}',7,2,'+'],['√{8 - 2√{15}}',5,3,'-']];let g,sel=[];
  const pad=$('#nsP');pad.innerHTML=times(10,i=>`<button type="button" aria-pressed="false">${i+1}</button>`);
  const show=()=>{[...pad.children].forEach((b,i)=>b.setAttribute('aria-pressed',sel.includes(i+1)));
    const [q,a,b,s]=g,S=a+b,P=a*b,o=$('#nsO'),rt=n=>Number.isInteger(Math.sqrt(n))?Math.sqrt(n):`√${n}`;
    if(sel.length<2) return o.innerHTML=T(`<p>เลือกเลขสองตัวที่<b>บวกกันได้ ${S}</b> และ<b>คูณกันได้ ${P}</b>${/2√/.test(q)?'':` (ดึง 2 ออกก่อน $√{${4*P}} = 2√{${P}}$)`}</p>`);
    const [x,y]=[...sel].sort((m,n)=>n-m),k=x===a&&y===b;
    o.innerHTML=T(`<p>${x} + ${y} = <b class="${x+y===S?'okc':'badc'}">${x+y}</b> ต้องการ ${S} และ ${x} × ${y} = <b class="${x*y===P?'okc':'badc'}">${x*y}</b> ต้องการ ${P}</p>`+(k?`<p class="big pop">$${q} = √${a} ${s} √${b}${Number.isInteger(Math.sqrt(a))?` = ${rt(a)} ${s} ${rt(b)}`:''}$</p>`:'<p>ยังไม่ใช่ แตะเลขเพื่อเปลี่ยน</p>'))};
  pad.addEventListener('click',e=>{const b=e.target.closest('button');if(!b) return;const n=+b.textContent;sel=sel.includes(n)?sel.filter(x=>x!==n):[...sel.slice(-1),n];show()});
  chips($('#nsC'),G.map((_,i)=>'ข้อ '+(i+1)),i=>{g=G[i];sel=[];$('#nsQ').innerHTML=T(`$${g[0]}$`);show()});
}

/* ---------- 7 radical equations ---------- */
{
  const E=[
    {q:'√{x+6} + 3 = 2x',l:x=>Math.sqrt(x+6)+3,r:x=>2*x,g:[-6,6,-4,12,1,2],s:.25,v:.25,a:[3]},
    {q:'6√x = x + 5',l:x=>6*Math.sqrt(x),r:x=>x+5,g:[-2,30,-3,38,5,5],s:1,v:9,a:[1,25],m:0},
    {q:'√{2x+6} = 4',l:x=>Math.sqrt(2*x+6),r:()=>4,g:[-3,9,-1,6,1,1],s:.5,v:0,a:[5]}];
  let e,gr;const R=$('#rqR'),near=(a,b)=>Math.abs(a-b)<1e-9;
  const upd=()=>{const x=+R.value,l=e.l(x),r=e.r(x),ok=near(l,r);$('#rqN').textContent=num(x);
    const s=$('#rqP .pts');s.innerHTML=`<path d="M${gr.sx(x)} ${gr.sy(l)}V${gr.sy(r)}" stroke="${ok?GRN:RED}" stroke-width="3" stroke-dasharray="6 5"/>`+dot(gr.sx(x),gr.sy(l),ok?'#4fd6a0':YEL,ok?11:8)+dot(gr.sx(x),gr.sy(r),ok?'#4fd6a0':BLU,ok?11:8);
    $('#rqO').innerHTML=T(`<p><span class="c1">ซ้าย</span> ${num(l,3)} <span class="c2">ขวา</span> ${num(r,3)}</p>`+(ok?`<p class="big pop okc">เท่ากัน $x = ${x}$ เป็นคำตอบ</p>${e.a.length>1?'<p>ข้อนี้มีคำตอบสองตัว หาอีกตัวให้เจอ</p>':''}`:e===E[0]&&near(x,.25)?'<p class="badc"><b>$#{1}{4}$ คือคำตอบปลอม</b></p><p>ได้มาจากการยกกำลังสอง แต่แทนแล้ว 5.5 ไม่เท่ากับ 0.5 ต้องตัดทิ้ง</p>':'<p>ยังไม่เท่ากัน เลื่อนต่อ</p>'))};
  chips($('#rqC'),E.map(o=>T(`$${o.q}$`)),i=>{e=E[i];gr=Gr(...e.g.slice(0,4),400,300,e.g[4],e.g[5]);
    live('#rqP','0 0 400 300',gr.grid+curve(gr.path(e.l),'#c98a00')+curve(gr.path(e.r),'#2b7fc0')+'<g class="pts"></g>','กราฟสองข้างของสมการ');
    R.min=e.m??e.g[0];R.max=e.g[1];R.step=e.s;R.value=e.v;upd()});
  R.addEventListener('input',upd);
}

/* ---------- 8 exponential functions ---------- */
{
  const g=Gr(-4,4,-1,8,400,300);
  live('#efP','0 0 400 300',g.grid+'<g class="cv"></g>'+dot(g.sx(0),g.sy(1),PNK)+'<g class="o1"></g>','กราฟ y เท่ากับ a ยกกำลัง x');
  slide('#efR',v=>{const a=v/10;$('#efN').textContent=a.toFixed(1);
    $('#efP .cv').innerHTML=curve(g.path(x=>a**x),a>1?GRN:a<1?RED:'#8a7c92')+dot(g.sx(1),g.sy(a),YEL);$('#efP .o1').innerHTML=tm(g.sx(0)+(a<1?-46:42),g.sy(1)+24,'(0, 1)',18);
    $('#efO').innerHTML=T(a===1?'<p class="big">เส้นตรงราบ</p><p>1 ยกกำลังอะไรก็ได้ 1 จึงห้ามใช้ฐาน 1</p>':`<p class="big ${a>1?'okc':'badc'}">${a>1?'ฟังก์ชันเพิ่ม ไปขวายิ่งสูง':'ฟังก์ชันลด ไปขวายิ่งต่ำ'}</p><p>เดินขวาทีละ 1 ค่าถูก<b>คูณด้วย ${a}</b> ทุกครั้ง ผ่าน $(0,1)$ และ $(1,${a})$ ${a>1?'เหมือนเงินฝากดอกเบี้ยทบต้น':'เหมือนกาแฟที่ค่อย ๆ เย็น'}</p>`)});
  const mach=(c,n,f,col)=>`<g class="${c}"><rect x="-62" y="-52" width="124" height="104" rx="20" fill="${col}" stroke="${K}" stroke-width="3"/>${tm(0,-10,n,28)}${tm(0,28,f,25)}</g>`;
  const ball=(c,t,w=30)=>`<g class="${c}"><rect x="${-w}" y="-24" width="${2*w}" height="48" rx="24" fill="${YEL}" stroke="${K}" stroke-width="2.5"/>${tm(0,8,t,24)}</g>`;
  Player('#cmpP',{vb:'0 0 640 230',label:'เครื่องจักรสองเครื่องต่อกัน',
    art:`<path class="flow" d="M30 130H610" stroke="${K}" stroke-width="3" opacity=".5"/>${lab('h1',320,40,'(f∘g)(2) = f(g(2))',28)}${lab('h2',320,40,'(g∘f)(2) = g(f(2))',28)}${mach('mg','g','3^{-x}',BLU)}${mach('mf','f','2^x',PNK)}${ball('b1','2')}${ball('b2','1/9')}${ball('b3','2^{1/9}',40)}${ball('b4','4')}${ball('b5','1/81',36)}`,
    init:{'.mg':at(210,130),'.mf':at(430,130),'.b1':at(60,130),'.b2':at(210,130,0,'scale(.4)'),'.b3':at(430,130,0,'scale(.4)'),'.b4':at(210,130,0,'scale(.4)'),'.b5':at(430,130,0,'scale(.4)'),'.h2':'opacity:0'},
    steps:[
      {h:'เครื่องที่อยู่ติดกับ x ทำก่อน',p:T('$(f∘g)(2)$ ตัว $g$ อยู่ชิดเลข 2 จึงเข้าเครื่อง $g$ ก่อน')},
      {h:'เข้าเครื่อง g',p:T('$g(2) = 3^{-2} = #{1}{9}$'),s:{'.b1':at(210,130,0,'scale(.4)'),'.b2':at(320,130)}},
      {h:'เอาผลไปเข้าเครื่อง f',p:T('$f(#{1}{9}) = 2^{1/9} = √[9]{2}$ ประมาณ 1.08'),s:{'.b2':at(430,130,0,'scale(.4)'),'.b3':at(562,130)}},
      {h:'ลองสลับเครื่อง',p:T('$(g∘f)(2)$ คราวนี้ $f$ ทำก่อน'),s:{'.b3':at(562,130,0),'.mg':at(430,130),'.mf':at(210,130),'.b1':at(60,130),'.h1':'opacity:0','.h2':'opacity:1'}},
      {h:'คำตอบคนละเรื่อง',p:T('$f(2) = 4$ แล้ว $g(4) = 3^{-4} = #{1}{81}$ ประมาณ 0.012 ลำดับจึงสำคัญมาก'),s:{'.b1':at(210,130,0,'scale(.4)'),'.b4':at(320,130),'.b5':at(566,130)}}]});
}

/* ---------- 9 exponential equations ---------- */
{
  const f=(i,x,y)=>`<g class="v${i}"><rect x="-22" y="-22" width="44" height="44" rx="10" fill="${YEL}" stroke="${K}" stroke-width="2.5"/>${tm(0,8,'5',24)}</g>`;
  Player('#balP',{vb:'0 0 640 270',label:'ตาชั่งสองแขน ข้างซ้าย 5 ยกกำลัง x ข้างขวา 625',
    art:`<path d="M320 60V236 M260 240H380" stroke="${K}" stroke-width="8"/><path d="M130 72H510" stroke="${K}" stroke-width="7"/><circle cx="320" cy="66" r="12" fill="${PLU}" stroke="${K}" stroke-width="3"/><path d="M130 72 L70 190 M130 72 L190 190 M510 72 L416 190 M510 72 L604 190" stroke="${K}" stroke-width="2.5"/><path d="M56 190H204 Q196 222 130 222 Q64 222 56 190Z M402 190H618 Q606 222 510 222 Q414 222 402 190Z" fill="${BLU}" stroke="${K}" stroke-width="3"/>
    <g class="L0">${tm(130,176,'5^x',44)}</g><g class="R0">${tm(510,176,'625',44)}</g>${f(0)}${f(1)}${f(2)}${f(3)}<g class="R1">${tm(510,176,'5^4',44)}</g><g class="an">${tm(320,30,'x = 4',34)}</g>`,
    init:{'.v0':at(510,160,0,'scale(.5)'),'.v1':at(510,160,0,'scale(.5)'),'.v2':at(510,160,0,'scale(.5)'),'.v3':at(510,160,0,'scale(.5)'),'.R1':'opacity:0','.an':'opacity:0'},
    steps:[
      {h:'สองข้างหนักเท่ากัน',p:'เครื่องหมายเท่ากับคือตาชั่งที่สมดุล แต่หน้าตาสองข้างยังเทียบกันไม่ได้'},
      {h:'แตก 625 ให้เป็นฐาน 5',p:T('$625 = 5×5×5×5$'),s:{'.R0':'opacity:0','.v0':at(438,162),'.v1':at(486,162),'.v2':at(534,162),'.v3':at(582,162)}},
      {h:'เขียนเป็นยกกำลัง',p:T('ห้าคูณกันสี่ตัว คือ $5^4$ ตอนนี้สองข้างฐานเดียวกันแล้ว'),s:{'.v0':at(510,160,0,'scale(.5)'),'.v1':at(510,160,0,'scale(.5)'),'.v2':at(510,160,0,'scale(.5)'),'.v3':at(510,160,0,'scale(.5)'),'.R1':'opacity:1'}},
      {h:'ฐานเท่ากัน กำลังต้องเท่ากัน',p:T('$5^x = 5^4$ จึงได้ $x = 4$'),s:{'.an':'opacity:1;transform:scale(1.1)'}}]});
  Sorter('#eqS',{bins:[['ฐาน 2','2, 4, 8, 16 …'],['ฐาน 3','3, 9, 27 …'],['ฐาน 5','5, 25, 125 …'],['ฐาน 7','7, 49, 343 …']],items:[['128',0,'$2^7$'],['243',1,'$3^5$'],['625',2,'$5^4$'],['343',3,'$7^3$'],['$#{1}{16}$',0,'$2^{-4}$'],['81',1,'$3^4$'],['3125',2,'$5^5$'],['$#{1}{729}$',1,'$3^{-6}$'],['512',0,'$2^9$'],['$#{1}{49}$',3,'$7^{-2}$']].map(([a,b,c])=>[T(a),b,T(c)])});
}

/* ---------- 10 quadratic form ---------- */
{
  const Q=[['2^{2x} - 6·2^x + 8 = 0','a^2 - 6a + 8 = 0','(a-2)(a-4) = 0',a=>a*a-6*a+8,[-1,7,-2,9,1,2],2,[[2,1],[4,2]]],
    ['3^{2x} - 12·3^x + 27 = 0','a^2 - 12a + 27 = 0','(a-3)(a-9) = 0',a=>a*a-12*a+27,[-1,12,-12,30,1,10],3,[[3,1],[9,2]]],
    ['3·3^{2x} - 28·3^x + 9 = 0','3a^2 - 28a + 9 = 0','(3a-1)(a-9) = 0',a=>3*a*a-28*a+9,[-1,11,-65,40,1,20],3,[['#{1}{3}',-1],[9,2]]]];
  chips($('#qdC'),Q.map(q=>T(`$${q[0]}$`)),i=>{const [,q,f,fn,r,b,ro]=Q[i],g=Gr(...r.slice(0,4),520,240,r[4],r[5]);
    live('#qdP','0 0 520 240',g.grid+curve(g.path(fn),PLU,'pathLength="100" class="drw"')+ro.map(([a],k)=>`<g class="pop" style="animation-delay:${.4+k*.25}s;transform-box:fill-box;transform-origin:center">${dot(g.sx(a==='#{1}{3}'?1/3:a),g.sy(0),YEL,10)}</g>`).join('')+tm(495,g.sy(0)-10,'a',22),'พาราโบลาตัดแกน a สองจุด');
    $('#qdO').innerHTML=T(`<p>ให้ $a = ${b}^x$ จะได้ $${q}$</p><p>แยกตัวประกอบ $${f}$ กราฟตัดแกนที่จุดเหลืองสองจุด</p>${ro.map(([a,x])=>`<p class="big">$a = ${a}$ คือ $${b}^x = ${a}$ ได้ $x = ${x}$</p>`).join('')}`)});
}

/* ---------- 11 inequalities ---------- */
{
  const g=Gr(-3,3,-1.2,6,400,300);let b=2,v=-6;
  const upd=()=>{const m=v/10,n=m+1.5,s=g.sx,y=g.sy,p=$('#iqP .pts');if(!p) return;
    $('#iqN').innerHTML=T(`$m = ${m.toFixed(1)}$ และ $n = ${n.toFixed(1)}$`);
    p.innerHTML=[[m,YEL,'m'],[n,BLU,'n']].map(([x,c,t])=>`<path d="M${s(x)} ${y(0)}V${y(b**x)}" stroke="${K}" stroke-width="2.5" stroke-dasharray="5 5"/>${dot(s(x),y(b**x),c,9)}${tm(s(x),y(0)+36,t,20)}`).join('');
    $('#iqO').innerHTML=T(b>1?`<p>$n$ อยู่ขวากว่า และสูงกว่า</p><p class="big">$m < n$ และ $2^m < 2^n$</p><p>ทิศเดียวกัน <b class="okc">เครื่องหมายคงเดิม</b></p>`:`<p>$n$ อยู่ขวากว่า แต่<b>ต่ำกว่า</b></p><p class="big">$m < n$ แต่ $(#{1}{2})^m > (#{1}{2})^n$</p><p>ทิศตรงข้ามกัน <b class="badc">ต้องกลับเครื่องหมาย</b></p>`)};
  chips($('#iqC'),['ฐาน 2 (มากกว่า 1)',T('ฐาน $#{1}{2}$ (น้อยกว่า 1)')],i=>{b=i?.5:2;live('#iqP','0 0 400 300',g.grid+curve(g.path(x=>b**x),i?RED:GRN)+'<g class="pts"></g>','กราฟเอกซ์โพเนนเชียลกับจุดสองจุด');upd()});
  slide('#iqR',x=>{v=x;upd()});
}

/* ---------- 12 what a log is ---------- */
{
  const tk=(c,t,f)=>`<g class="${c}"><circle r="32" fill="${f}" stroke="${K}" stroke-width="3"/>${tm(0,12,t,36)}</g>`;
  Player('#cvP',{vb:'0 0 640 230',label:'เลขสามตัวย้ายที่จากรูปยกกำลังเป็นรูปลอการิทึม',
    art:`<g class="eq">${tm(0,12,'=',44)}</g><g class="lg">${tm(0,16,'log',50)}</g><path class="lp" d="M262 176 C300 236 470 236 478 172 M478 172 l-14 10 M478 172 l8 15" fill="none" stroke="${RED}" stroke-width="4"/><path class="lq" d="M478 88 C470 30 350 30 340 84 M340 84 l-10 -13 M340 84 l15 -7" fill="none" stroke="${RED}" stroke-width="4"/>${tk('B','2',BLU)}${tk('X','3',YEL)}${tk('R','8',PNK)}`,
    init:{'.B':at(220,130),'.X':at(280,78,1,'scale(.75)'),'.eq':at(350,130),'.R':at(425,130),'.lg':at(150,130,0),'.lp':'opacity:0','.lq':'opacity:0'},
    steps:[
      {h:'สองยกกำลังสามได้แปด',p:T('มีเลขสามตัว <span class="c2">ฐาน 2</span> <span class="c1">กำลัง 3</span> <span class="c3">ผลลัพธ์ 8</span>')},
      {h:'ฐานยังเป็นฐาน แค่ย้ายไปห้อยใต้คำว่า log',p:'ฐานของยกกำลังคือฐานของ log เสมอ ตัวนี้ไม่เคยเปลี่ยนหน้าที่',s:{'.lg':at(170,130),'.B':at(232,158,1,'scale(.72)'),'.X':at(480,130,.25),'.eq':at(404,130),'.R':at(560,130,.25)}},
      {h:'ผลลัพธ์เข้าไปอยู่ข้างใน log',p:'log รับผลลัพธ์เข้าไป แล้วถามย้อนว่ามาจากกำลังเท่าไร',s:{'.R':at(320,130)}},
      {h:'เลขชี้กำลังคือคำตอบ',p:T('$log_2 8 = 3$ ค่าของ log <b>คือเลขชี้กำลัง</b>'),s:{'.X':at(480,130)}},
      {h:'วิธีอ่านกันลืม',p:T('ลากจากฐานอ้อมไปคำตอบ แล้ววกกลับเข้าข้างใน “2 ยกกำลัง 3 ได้ 8” ใช้ตรวจได้ทุกข้อ'),s:{'.lp':'opacity:1','.lq':'opacity:1'}}]});
  const g=Gr(-3,8,-3,8,380,380);
  live('#miP','0 0 380 380',g.grid+`<path d="M0 380L380 0" stroke="${K}" stroke-width="2" stroke-dasharray="7 7" opacity=".5"/>`+curve(g.path(x=>2**x),GRN)+curve(g.path(x=>Math.log2(x),.02,8),PLU)+tm(46,g.sy(5),'y = 2^x',21)+tm(290,g.sy(1),'y = log_2 x',21)+'<g class="pts"></g>','กราฟ 2 ยกกำลัง x และ log ฐาน 2 สะท้อนกันผ่านเส้นทแยง');
  slide('#miR',v=>{const t=v/10,y=2**t,s=g.sx,u=g.sy;$('#miN').textContent=num(t,1);
    $('#miP .pts').innerHTML=`<path d="M${s(t)} ${u(y)}L${s(y)} ${u(t)}" stroke="${RED}" stroke-width="2.5" stroke-dasharray="5 5"/>`+dot(s(t),u(y),'#4fd6a0')+dot(s(y),u(t),'#dda6f2');
    $('#miO').innerHTML=T(`<p>$2^{${num(t,1)}} ${Number.isInteger(t)?'=':'≈'} ${num(y,2)}$</p><p>$log_2 ${num(y,2)} ${Number.isInteger(t)?'=':'≈'} ${num(t,1)}$</p><p>จุด $(${num(t,1)}, ${num(y,2)})$ สลับที่เป็น $(${num(y,2)}, ${num(t,1)})$ กราฟ log อยู่ขวาแกน $y$ เท่านั้น ข้างใน log จึงต้องเป็นบวก</p>`)});
}

/* ---------- 13 slide rule ---------- */
{
  const A=[2,3,4,5,8],B=[2,3,4,5,10],D=172,X0=24,lx=v=>X0+Math.log10(v)*D;let a=2,b=3,ok=false;
  const tick=(v,y,up,l)=>`<path d="M${lx(v)} ${y}v${up?-13:13}" stroke="${K}" stroke-width="2"/>${l?tx(lx(v),up?y-18:y+29,v,'',14):''}`;
  live('#srP','0 0 400 210',`<path class="La mv" d="" /><g class="up mv"><rect x="10" y="62" width="206" height="44" rx="6" fill="${YEL}" stroke="${K}" stroke-width="2.5"/>${[1,2,3,4,5,6,7,8,9,10].map(v=>tick(v,106,1,v!==7&&v!==9)).join('')}</g><rect x="6" y="106" width="390" height="46" rx="6" fill="${BLU}" stroke="${K}" stroke-width="2.5"/>${[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100].map(v=>tick(v,106,0,[1,2,3,4,5,6,8,10,20,30,50,100].includes(v))).join('')}
    <g class="hair mv"><path d="M0 44V166" stroke="${RED}" stroke-width="4" opacity=".42"/><rect x="-27" y="166" width="54" height="30" rx="9" fill="${RED}"/><text class="res" y="187" text-anchor="middle" font-size="18" style="fill:#fff"></text></g><g class="ar"></g>`,'ไม้บรรทัดลอการิทึมสองอันเลื่อนต่อกัน');
  const upd=()=>{if(!ok) return;const s=Math.log10(a)*D,x=lx(a*b),l=v=>Math.log10(v).toFixed(4);
    $('#srP .up').style.transform=`translateX(${s}px)`;$('#srP .hair').style.transform=`translateX(${x}px)`;$('#srP .res').textContent=a*b;
    $('#srP .ar').innerHTML=`<g class="pop"><path d="M${X0} 26H${X0+s-3}" stroke="${PLU}" stroke-width="7"/><path d="M${X0+s+3} 26H${x}" stroke="${GRN}" stroke-width="7"/>${tx(X0+s/2,17,'log '+a,'',14)}${tx(X0+s+(x-X0-s)/2,17,'log '+b,'',14)}</g>`;
    $('#srO').innerHTML=T(`<p class="big">$${a} × ${b} = ${a*b}$</p><p>$log ${a} + log ${b} ≈ ${l(a)} + ${l(b)} = ${(+l(a)+ +l(b)).toFixed(4)} ≈ log ${a*b}$</p><p>เลื่อนเลข 1 ของไม้บนไปชี้ที่ ${a} แล้วอ่านใต้เลข ${b} <b>เอาความยาวมาต่อกัน คือเอาเลขมาคูณกัน</b></p>`)};
  chips($('#srA'),A.map(String),i=>{a=A[i];upd()});chips($('#srB'),B.map(String),i=>{b=B[i];upd()},1);ok=true;upd();
}

/* ---------- 14 common logs ---------- */
{
  const N=[['419','419',3,1,'4.19',2,.6222],['0.000419','0000419',1,5,'4.19',-4,.6222],['9,370,000','9370000',7,1,'9.37',6,.9717],['0.0937','00937',1,3,'9.37',-2,.9717]];let tms=[];
  const lx=v=>36+(v+4)*52;
  chips($('#sciC'),N.map(n=>n[0]),i=>{
    tms.forEach(clearTimeout);tms=[];
    const [t,d,p0,p1,m,n,f]=N[i],W=60,x0=320-d.length*W/2,px=p=>x0+p*W,dir=p1>p0?1:-1,v=n+f;
    live('#sciP','0 0 640 284',[...d].map((c,k)=>`<g class="pop" style="animation-delay:${k*40}ms;transform-box:fill-box;transform-origin:center"><rect x="${x0+k*W+5}" y="58" width="${W-10}" height="62" rx="12" fill="${k>=p1-1&&k<p1+2?YEL:'#fff'}" stroke="${K}" stroke-width="2.5"/>${tm(x0+(k+.5)*W,101,c,36)}</g>`).join('')+`<g class="pt" style="transition:transform .42s;transform:translateX(${px(p0)}px)"><g class="hp"><circle cy="118" r="9" fill="${RED}" stroke="${K}" stroke-width="2.5"/></g></g>`+tx(320,36,'','class="ct"',27)+
      `<path d="M20 206H626" stroke="${K}" stroke-width="3"/>`+times(12,k=>`<path d="M${lx(k-4)} 198v16" stroke="${K}" stroke-width="2.5"/>${tx(lx(k-4),238,num(k-4),'',23)}`)+`<g class="mk mv" style="opacity:0"><path d="M${lx(n)} 206H${lx(v)}" stroke="${GRN}" stroke-width="9"/>${dot(lx(v),206,YEL,9)}${tx(Math.min(lx(v),540),178,'log ≈ '+num(v,4),'',26)}</g>`+tx(Math.min(lx(n)+26,500),270,'แมนทิสซา '+f,`class="mk2 mv" style="opacity:0;fill:${GRN}"`,24),'เลื่อนจุดทศนิยมและตำแหน่งบนเส้นลอการิทึม');
    const pt=$('#sciP .pt'),hp=$('#sciP .hp'),ct=$('#sciP .ct'),st=Math.abs(p1-p0),gap=reduce?0:460;
    const say=k=>ct.textContent=k?`เลื่อนไป${dir>0?'ทางขวา':'ทางซ้าย'} ${k} ตำแหน่ง`:'หาจุดที่ทำให้เหลือเลขหน้าจุดตัวเดียว';say(0);
    for(let k=1;k<=st;k++) tms.push(setTimeout(()=>{pt.style.transform=`translateX(${px(p0+dir*k)}px)`;hp.classList.remove('hop');void hp.getBoundingClientRect();hp.classList.add('hop');say(k)},500+k*gap));
    tms.push(setTimeout(()=>{$$('#sciP .mk,#sciP .mk2').forEach(e=>e.style.opacity=1)},700+st*gap));
    $('#sciO').innerHTML=T(`<p class="big">$${t} = %1{${m}} × 10^{%2{${n}}}$</p><p>$log ${t} = log %1{${m}} + log 10^{%2{${n}}} ≈ %1{${f}} + ${n<0?`(%2{${n}})`:`%2{${n}}`} = ${v.toFixed(4)}$</p><p>${n<0?'เลื่อนไปทางขวา กำลังของ 10 เป็นลบ เพราะเลขเดิมน้อยกว่า 1':'เลื่อนไปทางซ้าย กำลังของ 10 เป็นบวก เพราะเลขเดิมมากกว่า 10'}</p>`)});
  const nx=v=>62+(v+4)*133,P=nx(-2.2527);
  Player('#antP',{vb:'0 0 640 220',label:'เส้นจำนวน หาแมนทิสซาของลบ 2.2527',
    art:`<path d="M30 130H610" stroke="${K}" stroke-width="4"/>${times(5,k=>`<path d="M${nx(k-4)} 120v20" stroke="${K}" stroke-width="3"/>${tx(nx(k-4),170,num(k-4),'',26)}`)}<path class="wr" d="M${nx(-2)} 130H${P}" stroke="${RED}" stroke-width="10"/><path class="rt2" d="M${nx(-3)} 130H${P}" stroke="${GRN}" stroke-width="10"/><g class="wt">${tx(P+30,206,'ถอยจาก −2 ไป 0.2527','style="fill:#d8322f"',25)}</g><g class="gt">${tx(nx(-3)+62,206,'เดินหน้าจาก −3 ไป 0.7473',`style="fill:${GRN}"`,25)}</g><g>${dot(P,130,YEL,11)}${tx(P,102,'−2.2527','',28)}</g><g class="fl"><circle cx="${nx(-3)}" cy="130" r="17" fill="none" stroke="${GRN}" stroke-width="5"/></g>${lab('ab',320,46,'N = 5.55 × 10^{-3} = 0.00555',30)}`,
    init:{'.wr':'opacity:0','.rt2':'opacity:0','.wt':'opacity:0','.gt':'opacity:0','.fl':'opacity:0','.ab':'opacity:0'},
    steps:[
      {h:'log N = −2.2527 อยู่ตรงไหน',p:'อยู่ระหว่าง −3 กับ −2'},
      {h:'ถ้าแยกเป็น −2 กับ −0.2527',p:'ทศนิยมติดลบ เปิดตารางไม่ได้ เพราะแมนทิสซาต้องเป็นบวก',s:{'.wr':'opacity:1','.wt':'opacity:1'}},
      {h:'ถอยไปยืนที่จำนวนเต็มทางซ้าย',p:'ทางซ้ายของ −2.2527 คือ −3 นี่คือแคแรกเทอริสติก',s:{'.wr':'opacity:0','.wt':'opacity:0','.fl':'opacity:1'}},
      {h:'แล้วเดินหน้ามาหาจุด',p:'เดินไป 3 − 2.2527 = 0.7473 จึงเขียน −2.2527 = −3 + 0.7473',s:{'.rt2':'opacity:1','.gt':'opacity:1'}},
      {h:'อ่านคำตอบ',p:T('$0.7473$ คือหน้าตา 5.55 และ $-3$ คือ $10^{-3}$ จึงได้ $N = 0.00555$'),s:{'.ab':'opacity:1'}}]});
}

/* ---------- 15 change of base, e ---------- */
{
  const C=[[8,2],[9,3],[32,3],[25,8],[3,25]],S=380;
  chips($('#cbC'),C.map(([a,b])=>T(`$log_{${b}} ${a}$`)),i=>{const [a,b]=C[i],A=Math.log10(a),B=Math.log10(b),r=A/B,k=Math.floor(r+1e-9),ex=Math.abs(r-Math.round(r))<1e-9;
    live('#cbP','0 0 640 190',`${tx(24,42,'log '+a+' ≈ '+A.toFixed(4),'style="text-anchor:start"',25)}${box(24,52,A*S,40,YEL)}${times(k,j=>`<g class="pop" style="animation-delay:${j*140}ms">${box(24+j*B*S,102,B*S,40,BLU)}${B*S>70?tx(24+(j+.5)*B*S,130,'log '+b,'',23):''}</g>`)}${ex?'':`<g class="pop" style="animation-delay:${k*140}ms"><rect x="${24+k*B*S}" y="102" width="${B*S}" height="40" fill="none" stroke="${K}" stroke-width="2" stroke-dasharray="6 5" opacity=".5"/>${box(24+k*B*S,102,(A-k*B)*S,40,PNK)}</g>`}${tx(24,170,'log '+b+' ≈ '+B.toFixed(4)+' ต่อท่อน','style="text-anchor:start"',25)}`,'เทียบความยาวของลอการิทึมสองตัว');
    $('#cbO').innerHTML=T(`<p class="big">$log_{${b}} ${a} = #{log ${a}}{log ${b}} ${ex?'=':'≈'} ${num(r,4)}$</p><p>${ex?`วางท่อนฟ้าได้พอดี ${k} ท่อน`:k?`วางท่อนฟ้าได้ ${k} ท่อนเต็ม กับอีกบางส่วน`:'ท่อนฟ้ายาวกว่า วางได้ไม่ถึงหนึ่งท่อน คำตอบจึงน้อยกว่า 1'}</p>`)});
  const E=[1,2,4,12,365],nm=['ปีละครั้ง','ทุกครึ่งปี','ทุก 3 เดือน','ทุกเดือน','ทุกวัน'];
  chips($('#eC'),E.map(n=>n+' ครั้ง'),i=>{const v=n=>(1+1/n)**n,y=h=>200-h*62;
    live('#eP','0 0 400 240',E.map((n,j)=>`<g opacity="${j<=i?1:.18}"><g ${j===i?'class="pop"':''} style="transform-box:fill-box;transform-origin:50% 100%">${box(30+j*70,y(v(n)),50,200-y(v(n)),j===i?YEL:BLU)}</g>${tx(55+j*70,222,n,'',17)}${j<=i?tx(55+j*70,y(v(n))+22,v(n).toFixed(j===4?3:2),'',15):''}</g>`).join('')+`<path d="M14 ${y(Math.E)}H390" stroke="${RED}" stroke-width="3" stroke-dasharray="8 6"/>${tx(80,y(Math.E)-9,'e = 2.71828…','style="fill:#d8322f"',18)}<path d="M14 200H390" stroke="${K}" stroke-width="3"/>`,'แท่งเงินปลายปี เข้าใกล้ค่า e');
    $('#eO').innerHTML=T(`<p class="big">$(1 + #{1}{${E[i]}})^{${E[i]}} ${i<2?'=':'≈'} ${num(v(E[i]),4)}$ บาท</p><p>จ่าย${nm[i]} ${i<4?'ลองแบ่งให้ถี่ขึ้นอีก':'ถี่แค่ไหนก็ไม่เกิน 2.71828… ตัวเลขเพดานนี้ชื่อ $e$ โผล่มาเองเวลาสิ่งใดโตต่อเนื่อง เลยเรียก log ฐาน $e$ ว่า “ลอการิทึมธรรมชาติ”'}</p>`)});
}

/* ---------- 16 log equations ---------- */
{
  const g=Gr(-4,4,-2,1.6,400,290),r=Math.sqrt(3),f=x=>Math.log10(x*x-3);
  live('#lqP','0 0 400 290',`<rect x="${g.sx(-r)}" width="${g.sx(r)-g.sx(-r)}" height="290" fill="${PNK}" opacity=".6"/>`+g.grid+curve(g.path(f,-4,-r-.001),PLU)+curve(g.path(f,r+.001,4),PLU)+`<rect x="124" y="186" width="152" height="54" rx="10" fill="#fff"/>`+tx(200,208,'เขตห้ามเข้า','',18)+tx(200,230,'ข้างใน log ไม่เป็นบวก','',13.5)+'<g class="pts"></g>','กราฟ log ของ x กำลังสองลบสาม');
  slide('#lqR',v=>{const x=v/10,in_=x*x-3,ok=in_>0,y=f(x),hit=Math.abs(in_-1)<1e-9;$('#lqN').textContent=num(x,1);
    $('#lqP .pts').innerHTML=ok?dot(g.sx(x),g.sy(Math.max(y,-1.95)),hit?'#4fd6a0':YEL,hit?11:8):`<path d="M${g.sx(x)-9} ${g.sy(0)-9}l18 18m0 -18l-18 18" stroke="${RED}" stroke-width="5"/>`;
    $('#lqO').innerHTML=T(`<p>ข้างใน $x^2 - 3 = ${num(in_)}$</p>`+(ok?`<p class="big ${hit?'okc':''}">$log(${num(in_)}) ${hit?'=':'≈'} ${num(y,3)}$</p><p>${hit?'ได้ 0 พอดี นี่คือคำตอบ อีกตัวอยู่ฝั่งตรงข้าม':'ยังไม่ใช่ 0'}</p>`:'<p class="big badc">หาค่าไม่ได้</p><p>ข้างใน log ต้องมากกว่า 0</p>'))});
}
