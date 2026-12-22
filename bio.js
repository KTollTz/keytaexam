'use strict';
/* Pictures and interactive parts of the biology page. Questions are in bio-quiz.js, the engine in course.js. */
const K='#1c2b12',DAD='#3b7dd8',MOM='#e8684a',PUR='#9a5bd6',WHT='#ffffff',YEL='#ffd23f',GRN='#6fbf3a',PINK='#f79ac0',RED='#d8322f';
const BC={A:'#ff9d8c',T:'#ffc83d',G:'#6fd99f',C:'#8fd0ff',U:'#c9b2ff'};
const DNAc={A:'T',T:'A',G:'C',C:'G'},RNAc={A:'U',T:'A',G:'C',C:'G',U:'A'};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(a,b)=>{const g=gcd(a,b)||1;return a===0?'0':a===b?'1':`${a/g}/${b/g}`};
const tx=(x,y,t,o='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="14" ${o}>${t}</text>`;
const mv=(x,y,a,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${a}</g>`;
/* genotype as tiles: capitals purple, small letters white */
const al=c=>`<span class="al ${c[0]===c[0].toUpperCase()?'D':''}">${c}</span>`;
const als=g=>`<span class="row" style="gap:4px;display:inline-flex">${[...g].map(al).join('')}</span>`;
const bt=(b,x='')=>`<span class="bt ${b} ${x}">${b}</span>`;

/* ---------- drawings ---------- */
const flower=(x,y,c=PUR,s=1,stem=true)=>mv(x,y,`${stem?`<path d="M0 22 C-3 45 4 55 0 78" stroke="#3b7d0e" stroke-width="5" fill="none"/><path d="M0 56 C12 40 28 42 32 50 C22 60 10 62 0 56Z" fill="#6fbf3a" stroke="${K}" stroke-width="2"/>`:''}<path d="M0 24 C-40 26 -42 -26 0 -22 C42 -26 40 26 0 24Z" fill="${c}" stroke="${K}" stroke-width="2.5"/><path d="M0 26 C-20 26 -22 0 0 3 C22 0 20 26 0 26Z" fill="${c}" stroke="${K}" stroke-width="2.5"/><path d="M0 -20 V2" stroke="${K}" stroke-width="1.6" opacity=".4"/>`,s);
const pea=(x,y,c=YEL,wr=false,r=17)=>{
  let d='';if(wr){const n=9;for(let i=0;i<=n;i++){const a=i/n*6.283,b=(i-.5)/n*6.283,p=(q,t)=>`${(q*Math.cos(t)).toFixed(1)} ${(q*Math.sin(t)).toFixed(1)}`;d+=i?`Q${p(r*1.22,b)} ${p(r*.84,a)}`:`M${p(r*.84,a)}`}}
  return mv(x,y,wr?`<path d="${d}Z" fill="${c}" stroke="${K}" stroke-width="2.2"/><path d="M${-r*.4} ${-r*.2} q${r*.3} ${r*.3} ${r*.7} 0 M${-r*.2} ${r*.35} q${r*.3} ${r*.2} ${r*.55} -.1" fill="none" stroke="${K}" stroke-width="1.6" opacity=".6"/>`:`<circle r="${r}" fill="${c}" stroke="${K}" stroke-width="2.2"/><circle cx="${-r*.35}" cy="${-r*.4}" r="${r*.24}" fill="#fff" opacity=".75"/>`);
};
const chroma=(u,d,c,two=true,w=9)=>`<g fill="none" stroke="${c}" stroke-width="${w}">${two?`<path d="M${-w*.72} ${-u} C${-w*.8} ${-u*.4} ${-w*.55} -5 ${-w*.3} 0 C${-w*.55} 5 ${-w*.8} ${d*.4} ${-w*.72} ${d}"/><path d="M${w*.72} ${-u} C${w*.8} ${-u*.4} ${w*.55} -5 ${w*.3} 0 C${w*.55} 5 ${w*.8} ${d*.4} ${w*.72} ${d}"/>`:`<path d="M0 ${-u} V${d}"/>`}</g><circle r="${w*.45}" fill="${K}"/>`;
const face=(sex,{bald=false,shirt='#6fbf3a',sick=false}={})=>`<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M12 80 C14 60 26 57 40 57 C54 57 66 60 68 80Z" fill="${shirt}" stroke="${K}" stroke-width="2.2"/>${sex==='F'&&!bald?`<path d="M16 34 C14 4 66 4 64 34 L66 58 H14Z" fill="#3a2a1c" stroke="${K}" stroke-width="2.2"/>`:''}<path d="M33 48 V58 Q40 64 47 58 V48Z" fill="#e8b48c"/><ellipse cx="40" cy="34" rx="18" ry="20" fill="#f3c9a2" stroke="${K}" stroke-width="2.2"/>${bald?`<path d="M22 32 C20 26 22 24 24 22 L26 32Z M58 32 C60 26 58 24 56 22 L54 32Z" fill="#3a2a1c"/><path d="M32 18 q5 -4 10 -2" stroke="#fff" stroke-width="3" fill="none"/>`:sex==='F'?'<path d="M22 30 C24 12 56 12 58 30 C48 28 40 24 36 18 C34 24 28 28 22 30Z" fill="#3a2a1c"/>':'<path d="M21 32 C16 8 64 6 59 32 C58 26 54 22 50 21 C42 24 32 23 28 20 C24 22 22 27 21 32Z" fill="#3a2a1c"/>'}<circle cx="33" cy="36" r="2.3" fill="${K}"/><circle cx="47" cy="36" r="2.3" fill="${K}"/><path d="${sick?'M34 47 q6 -5 12 0':'M34 44 q6 6 12 0'}" fill="none" stroke="${K}" stroke-width="2.2"/></svg>`;
const fly=(eye,sex)=>`<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="22" cy="48" rx="17" ry="8" fill="#dfeefa" stroke="${K}" stroke-width="1.8" transform="rotate(-32 22 48)"/><ellipse cx="58" cy="48" rx="17" ry="8" fill="#dfeefa" stroke="${K}" stroke-width="1.8" transform="rotate(32 58 48)"/><path d="M40 32 C52 34 52 60 40 ${sex==='F'?72:66} C28 60 28 34 40 32Z" fill="#d9a441" stroke="${K}" stroke-width="2.2"/>${sex==='M'?'<path d="M32 56 C34 64 38 66 40 66 C42 66 46 64 48 56Z" fill="#3a2a1c"/>':`<path d="M31 48 H49 M31 56 H49" stroke="${K}" stroke-width="2"/>`}<circle cx="40" cy="24" r="10" fill="#e8bd68" stroke="${K}" stroke-width="2.2"/><circle cx="30" cy="22" r="7" fill="${eye}" stroke="${K}" stroke-width="2.2"/><circle cx="50" cy="22" r="7" fill="${eye}" stroke="${K}" stroke-width="2.2"/></svg>`;
/* flat picture of a double helix */
const helix=(x,y,w,h,turns,sw=5)=>{
  const n=60,p=ph=>{let d='';for(let i=0;i<=n;i++){const t=i/n;d+=(i?'L':'M')+(x+w*t).toFixed(1)+' '+(y+h/2+h/2*Math.sin(t*turns*6.283+ph)).toFixed(1)}return d};
  const cs=Object.values(BC).slice(0,4),m=Math.round(turns*8);let r='';
  for(let i=0;i<m;i++){const t=(i+.5)/m,a=Math.sin(t*turns*6.283)*h/2,X=(x+w*t).toFixed(1),c=y+h/2;if(Math.abs(a)<h*.12) continue;r+=`<path d="M${X} ${c+a} V${c}" stroke="${cs[i%4]}" stroke-width="${sw*.8}"/><path d="M${X} ${c} V${c-a}" stroke="${cs[(i+1)%4===0?0:(i%2?i-1:i+1)%4]}" stroke-width="${sw*.8}"/>`}
  return `<g fill="none">${r}<path d="${p(0)}" stroke="${DAD}" stroke-width="${sw}"/><path d="${p(3.1416)}" stroke="${MOM}" stroke-width="${sw}"/></g>`;
};

/* ---------- hero: open a pod ---------- */
{
  const pod=$('#pod');let y=0,g=0,busy=false;
  const body='M22 112 C80 52 340 52 402 112 C340 176 80 176 22 112Z';
  pod.innerHTML=`<svg viewBox="0 0 424 190" aria-hidden="true"><path d="M402 112 C420 104 424 90 414 78" fill="none" stroke="#d8f2b0" stroke-width="7" stroke-linecap="round"/><path d="${body}" fill="#d8f2b0" stroke="${K}" stroke-width="4"/><g id="peas"></g><path d="M22 112 C80 136 340 136 402 112 C340 180 80 180 22 112Z" fill="#8fce4e" stroke="${K}" stroke-width="4"/><g class="lid"><path d="${body}" fill="#8fce4e" stroke="${K}" stroke-width="4"/><path d="M60 100 C130 78 290 78 360 100" fill="none" stroke="#d8f2b0" stroke-width="5" stroke-linecap="round"/><text x="212" y="126" text-anchor="middle" font-family="Mitr" font-size="22" fill="${K}">แตะเพื่อเปิดฝัก</text></g></svg>`;
  const fill=()=>{
    $('#peas').innerHTML=times(8,i=>{const green=Math.random()<.25;green?g++:y++;return `<g class="pea" style="animation-delay:${.15+i*.06}s">${pea(72+i*40,108,green?'#4f9a26':YEL,false,i===0||i===7?16:20)}</g>`});
    const t=y+g;$('#tally').innerHTML=[['เหลือง',y,YEL],['เขียว',g,'#9be05a']].map(([n,v,c])=>`<div><span>${n}</span><i style="background:${c};transform:scaleX(${v/t})"></i><b>${v}</b></div>`).join('')+`<p style="margin:4px 0 0">${g?`อัตราส่วน ${(y/g).toFixed(2)} : 1`:'ยังไม่เจอเมล็ดเขียวเลย'} จาก ${t} เมล็ด ${t<80?'เปิดเพิ่มอีก':'ยิ่งเปิดเยอะ ยิ่งใกล้ 3 : 1'}</p>`;
    pod.classList.add('open');busy=false;
  };
  pod.addEventListener('click',()=>{if(busy) return;busy=true;const o=pod.classList.contains('open');pod.classList.remove('open');setTimeout(fill,o&&!reduce?620:30)});
  busy=true;setTimeout(fill,700);
}

Plan([
  ['08:30–09:30','บทที่ 1–3','ปูพื้น เมนเดล ศัพท์ ห้ามข้าม ทุกบทหลังจากนี้ใช้คำพวกนี้'],
  ['09:45–11:15','บทที่ 4–6','ตารางผสม 3:1, 9:3:3:1 และผสมทดสอบ ใช้เวลากับเครื่องผสมให้คล่อง'],
  ['11:15–12:00','บทที่ 7–8','หมู่เลือด เด่นไม่สมบูรณ์ พอลิยีน'],
  ['13:00–14:15','บทที่ 9–10','ยีนบน X, ลิงค์เกจ, ศีรษะล้าน'],
  ['14:30–15:45','บทที่ 11–13','ใครค้นพบอะไร โครโมโซม และโครงสร้าง DNA'],
  ['16:00–17:30','บทที่ 14–15','จำลอง ถอดรหัส แปลรหัส ส่วนที่ออกเยอะที่สุดของหน่วย 5'],
  ['17:30–18:30','บทที่ 16–17','การกลาย และกลุ่มอาการ'],
  ['19:30–21:00','ข้อสอบจำลอง 2 รอบ + สรุป','ทำข้อที่ผิดซ้ำจนถูก แล้วอ่านสรุปหน้าสุดท้าย']
]);

/* ---------- 1 zoom ---------- */
{
  const L=[
    `<circle cx="180" cy="62" r="30" fill="#f3c9a2" stroke="${K}" stroke-width="3"/><path d="M150 58 C146 20 214 20 210 58 C200 46 160 46 150 58Z" fill="#3a2a1c"/><path d="M136 128 L112 196 M224 128 L248 196" stroke="#f3c9a2" stroke-width="20"/><path d="M158 196 V262 M202 196 V262" stroke="${DAD}" stroke-width="30"/><path d="M130 200 V130 C130 104 150 98 180 98 C210 98 230 104 230 130 V200Z" fill="#6fbf3a" stroke="${K}" stroke-width="3"/><circle cx="222" cy="150" r="13" fill="none" stroke="#c42525" stroke-width="4"/><path d="M234 158 L262 176" stroke="#c42525" stroke-width="4"/>`,
    `<path d="M60 140 C50 40 150 20 200 30 C300 34 320 120 300 180 C280 262 110 270 74 210 C64 190 62 170 60 140Z" fill="#ffe9c9" stroke="${K}" stroke-width="3"/><circle cx="190" cy="140" r="52" fill="#d9c4f5" stroke="${K}" stroke-width="3"/><circle cx="178" cy="132" r="14" fill="#9a5bd6"/><g fill="#ff9d8c" stroke="${K}" stroke-width="2"><ellipse cx="104" cy="120" rx="22" ry="11"/><ellipse cx="258" cy="210" rx="22" ry="11"/><ellipse cx="130" cy="218" rx="20" ry="10"/></g>`,
    `<circle cx="180" cy="140" r="122" fill="#eadffb" stroke="${K}" stroke-width="4"/>${[[120,90,DAD],[170,70,MOM],[230,100,DAD],[110,170,MOM],[165,150,DAD],[225,180,MOM],[180,215,DAD],[255,145,MOM]].map(([x,y,c],i)=>`<g transform="translate(${x} ${y}) rotate(${i*47%90-45})">${chroma(18,26,c,true,8)}</g>`).join('')}`,
    `<g transform="translate(180 128)">${chroma(92,120,DAD,true,34)}</g>`,
    helix(-20,80,400,120,2.4,11),
    `<path d="M10 90 H350 M10 190 H350" stroke="${DAD}" stroke-width="12"/><rect x="92" y="66" width="178" height="150" rx="16" fill="#ffc83d" opacity=".45"/>${[...'ATCGGATTAC'].map((b,i)=>{const x=28+i*34;return `<rect x="${x-12}" y="96" width="24" height="43" rx="5" fill="${BC[b]}" stroke="${K}" stroke-width="1.6"/><rect x="${x-12}" y="141" width="24" height="43" rx="5" fill="${BC[DNAc[b]]}" stroke="${K}" stroke-width="1.6"/>${tx(x,123,b,'font-size="17"')}${tx(x,169,DNAc[b],'font-size="17"')}`}).join('')}${tx(181,54,'ยีน 1 ยีน','font-size="18"')}`
  ];
  const T=[['ร่างกาย','คนหนึ่งคนประกอบด้วยเซลล์หลายสิบล้านล้านเซลล์ เล็กจนมองไม่เห็น'],['เซลล์','หน่วยเล็กที่สุดที่มีชีวิต วงสีม่วงตรงกลางคือ <b>นิวเคลียส</b> ศูนย์สั่งการ'],['นิวเคลียส','ข้างในเก็บโครโมโซม คนมี 46 แท่ง สีฟ้ามาจากพ่อ สีส้มมาจากแม่'],['โครโมโซม','คือ DNA เส้นยาวมากที่พันกับโปรตีนจนเป็นแท่ง'],['DNA','คลี่ออกมาเป็นบันไดวน ขั้นบันไดคือเบส 4 ชนิด A T C G'],['ยีน','ช่วงหนึ่งของ DNA ที่ลำดับเบสบอกวิธีสร้างลักษณะหนึ่งอย่าง ลำดับต่าง ลักษณะก็ต่าง']];
  const hid='opacity:0;transform:scale(.2)',on='opacity:1;transform:scale(1)',gone='opacity:0;transform:scale(3)';
  Player('#plZoom',{vb:'0 0 360 280',label:'ซูมจากร่างกายไปถึงยีน',art:L.map((a,i)=>`<g class="z${i}"><rect width="360" height="280" fill="none"/>${a}</g>`).join(''),init:Object.fromEntries(L.map((_,i)=>['.z'+i,i?hid:on])),steps:T.map(([h,p],i)=>({h,p,s:i?{['.z'+(i-1)]:gone,['.z'+i]:on}:{}}))});
}
{
  const SP=[['คน',46],['แมว',38],['ข้าว',24],['ถั่วลันเตา',14],['แมลงหวี่',8]];let cur,split=false;
  const one=(c,h,d)=>`<svg viewBox="-8 -34 16 68" width="13" height="50" class="pop" style="animation-delay:${d}ms">${chroma(h*.8,h,c,false,9)}</svg>`;
  const draw=()=>{const n=SP[cur][1]/2,h=i=>28-i/n*16;
    const wrap=x=>`<div class="fig" style="padding:12px;margin:10px 0;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;justify-content:center">${x}</div>`;
    $('#ploV').innerHTML=split?`<div class="grid2" style="margin:0;gap:10px">${(()=>{const pick=Array.from({length:n},()=>Math.random()<.5);return [0,1].map(s=>wrap(pick.map((p,i)=>one(p===!s?DAD:MOM,h(i),i*20)).join(''))).join('')})()}</div>`:wrap(times(n,i=>`<span style="white-space:nowrap">${one(DAD,h(i),i*20)}${one(MOM,h(i),i*20)}</span>`));
    $('#ploT').textContent=split?`n = ${n} แท่ง ต่อเซลล์สืบพันธุ์`:`2n = ${n*2} แท่ง (${n} คู่)`;$('#ploB').textContent=split?'กลับเป็นเซลล์ร่างกาย':'แบ่งเป็นเซลล์สืบพันธุ์'};
  chips($('#ploC'),SP.map(s=>s[0]),i=>{cur=i;split=false;draw()},3);
  $('#ploB').addEventListener('click',()=>{split=!split;draw()});
}

/* ---------- 2 Mendel ---------- */
{
  const an=(x,y,c)=>`<g class="${c}">${[-9,0,9].map(d=>`<path d="M${x} ${y+14} L${x+d} ${y-6}" stroke="#7a8a3a" stroke-width="2"/><circle cx="${x+d}" cy="${y-8}" r="4.5" fill="${YEL}" stroke="${K}" stroke-width="1.5"/>`).join('')}</g>`;
  const pistil=(x,y)=>`<path d="M${x} ${y+16} V${y-16}" stroke="#3b7d0e" stroke-width="4"/><circle cx="${x}" cy="${y-18}" r="5" fill="#a5dc6b" stroke="${K}" stroke-width="1.5"/>`;
  const row=(cls,cols,y,s=.62)=>cols.map((c,i)=>`<g class="${cls} ${cls}${i}">${flower(54+i*84,y,c,s)}</g>`).join('');
  Player('#plCross',{vb:'0 0 360 270',label:'วิธีผสมข้ามถั่วลันเตา',art:`<g class="par"><g class="pp">${flower(88,110,PUR,1.5)}${pistil(88,112)}${an(88,112,'a1')}${tx(88,30,'พ่อ: ม่วงแท้')}</g><g class="pw">${flower(272,110,WHT,1.5)}${pistil(272,112)}${an(272,112,'a2')}${tx(272,30,'แม่: ขาวแท้')}</g></g>
    <g class="sci"><path d="M250 60 L300 110 M300 60 L250 110" stroke="#586650" stroke-width="6"/><circle cx="244" cy="52" r="10" fill="none" stroke="#c42525" stroke-width="5"/><circle cx="306" cy="52" r="10" fill="none" stroke="#c42525" stroke-width="5"/></g>
    <g class="bru"><path d="M96 90 L136 44" stroke="#a86b32" stroke-width="7"/><path d="M84 104 L98 84 L104 90Z" fill="#3a2a1c" stroke="#3a2a1c" stroke-width="4"/><g class="dust">${[[82,106],[90,110],[96,102]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${YEL}" stroke="${K}"/>`).join('')}</g></g>
    <g class="podp"><path d="M70 140 C120 90 240 90 290 140 C240 190 120 190 70 140Z" fill="#8fce4e" stroke="${K}" stroke-width="3"/>${times(5,i=>pea(112+i*34,140,YEL,false,15))}</g>
    ${row('f1',[PUR,PUR,PUR,PUR],70)}${row('f2',[PUR,PUR,PUR,WHT],190)}<g class="l1">${tx(180,22,'F1: ม่วงทั้งหมด')}</g><g class="l2">${tx(180,154,'F2: ม่วง 3 : ขาว 1')}</g>`,
    init:{'.sci':'opacity:0;transform:translate(60px,-60px)','.bru':'opacity:0;transform:translate(-30px,-40px)','.dust':'opacity:0','.podp':'opacity:0;transform:scale(.3)','.f1':'opacity:0;transform:translateY(40px)','.f2':'opacity:0;transform:translateY(-60px)','.l1':'opacity:0','.l2':'opacity:0'},
    steps:[
      {h:'เลือกพ่อแม่พันธุ์แท้',p:'ต้นหนึ่งดอกม่วงมาตลอดทุกรุ่น อีกต้นดอกขาวมาตลอดทุกรุ่น'},
      {h:'ตัดเกสรตัวผู้ของต้นแม่ทิ้ง',p:'ถั่วผสมตัวเองได้ในดอกเดียว ถ้าไม่ตัด เราจะไม่รู้ว่าใครเป็นพ่อ',s:{'.sci':'opacity:1;transform:translate(0,30px)','.a2':'opacity:0;transform:translateY(60px)'}},
      {h:'ใช้พู่กันแตะละอองเรณูจากดอกม่วง',p:'ละอองเรณู (สีเหลือง) คือตัวพาเซลล์สืบพันธุ์ของพ่อ',s:{'.sci':'opacity:0;transform:translate(60px,-60px)','.bru':'opacity:1;transform:translate(0,0)','.dust':'opacity:1'}},
      {h:'ป้ายลงบนยอดเกสรตัวเมียของดอกขาว',p:'แล้วเอาถุงคลุม กันแมลงพาละอองเรณูจากต้นอื่นมา',s:{'.bru':'opacity:1;transform:translate(184px,-6px)'}},
      {h:'รอจนได้ฝัก เก็บเมล็ดไปปลูก',p:'เมล็ดในฝักนี้คือรุ่นลูก F<sub>1</sub>',s:{'.bru':'opacity:0;transform:translate(184px,-60px)','.par':'opacity:0','.podp':'opacity:1;transform:scale(1)'}},
      {h:'รุ่น F<sub>1</sub> ออกดอกม่วงหมด',p:'สีขาวหายไปไหน เมนเดลสงสัย จึงปล่อยให้ F<sub>1</sub> ผสมกันเอง',s:{'.podp':'opacity:0;transform:scale(.3)','.f1':'opacity:1;transform:none','.l1':'opacity:1'}},
      {h:'รุ่น F<sub>2</sub> ดอกขาวกลับมา 1 ใน 4',p:'สีขาวไม่ได้หาย แค่ถูกบังไว้ นี่คือหลักฐานว่าลักษณะส่งต่อเป็นหน่วย ไม่ได้ละลายปนกัน',s:{'.f2':'opacity:1;transform:none','.l2':'opacity:1'}}
    ]});
  const pod=(x,c,con)=>mv(x,78,con?`<path d="M-62 0 C-50 -20 -40 -20 -31 -8 C-22 -22 -10 -22 0 -8 C10 -22 22 -22 31 -8 C40 -20 50 -20 62 0 C50 20 40 20 31 8 C22 22 10 22 0 8 C-10 22 -22 22 -31 8 C-40 20 -50 20 -62 0Z" fill="${c}" stroke="${K}" stroke-width="2.5"/>`:`<path d="M-62 0 C-40 -32 40 -32 62 0 C40 32 -40 32 -62 0Z" fill="${c}" stroke="${K}" stroke-width="2.5"/><path d="M-40 -6 C-14 -18 14 -18 40 -6" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>`);
  const plant=(x,h,fl)=>`<path d="M${x} 140 V${140-h}" stroke="#3b7d0e" stroke-width="5"/>${times(Math.floor(h/26),i=>`<path d="M${x} ${130-i*26} q${i%2?-26:26} -16 ${i%2?-34:34} 2 q${i%2?14:-14} 12 ${i%2?34:-34} -2Z" fill="${GRN}" stroke="${K}" stroke-width="1.8"/>`)}${fl||''}`;
  const TR=[
    ['สีดอก','ม่วง','ขาว',705,224,()=>flower(90,60,PUR,1.1)+flower(270,60,WHT,1.1)],
    ['ตำแหน่งดอก','ออกตามกิ่ง','ออกที่ยอด',651,207,()=>plant(90,104,flower(112,92,PUR,.42,false)+flower(66,66,PUR,.42,false))+plant(270,96,flower(262,40,PUR,.42,false)+flower(282,36,PUR,.42,false))],
    ['สีเมล็ด','เหลือง','เขียว',6022,2001,()=>pea(90,78,YEL,false,40)+pea(270,78,GRN,false,40)],
    ['รูปร่างเมล็ด','กลม','ย่น',5474,1850,()=>pea(90,78,YEL,false,40)+pea(270,78,YEL,true,40)],
    ['รูปร่างฝัก','อวบ','คอด',882,299,()=>pod(90,GRN,false)+pod(270,GRN,true)],
    ['สีฝัก','เขียว','เหลือง',428,152,()=>pod(90,GRN,false)+pod(270,YEL,false)],
    ['ความสูง','สูง','เตี้ย',787,277,()=>plant(90,124)+plant(270,48)]];
  chips($('#trC'),TR.map(t=>t[0]),i=>{const [,d,r,a,b,f]=TR[i];
    $('#trV').innerHTML=`<div class="two" style="align-items:center"><div class="pop">${scene('0 0 360 150',f(),d+' กับ '+r)}</div><div><div class="rat" style="margin-top:0"><span style="background:#b78ae6;flex:${a}">เด่น: ${d}<br>${a.toLocaleString()}</span><span style="background:#e9e4f2;flex:${b}">ด้อย: ${r}<br>${b.toLocaleString()}</span></div><p class="big">${a.toLocaleString()} ÷ ${b.toLocaleString()} = ${(a/b).toFixed(2)}</p><p class="mute">เก็บจากรุ่น F<sub>2</sub> ส่วนรุ่น F<sub>1</sub> ออกมาเป็น “${d}” ทั้งหมด</p></div></div>`;watch($('#trV'))});
}

/* ---------- 3 words ---------- */
{
  const ch=(x,c,a,b)=>mv(x,130,`<g fill="none" stroke="${c}" stroke-width="30" stroke-linecap="round"><path d="M0 -92 V92"/></g><circle r="9" cy="6" fill="${K}"/><rect x="-15" y="-64" width="30" height="30" fill="#ffc83d" stroke="${K}" stroke-width="2"/><rect x="-15" y="44" width="30" height="30" fill="#ffe7a8" stroke="${K}" stroke-width="2"/>${tx(0,-43,a,'font-size="19"')}${tx(0,65,b,'font-size="19"')}`);
  const hi='fill="none" stroke="#c42525" stroke-width="4"';
  const W=[
    ['ยีน','หน่วยที่ควบคุมลักษณะ เป็นช่วงหนึ่งของ DNA เช่น ยีนสีดอก (แถบเหลืองเข้ม)',`<rect x="60" y="60" width="150" height="42" rx="8" ${hi}/>`],
    ['โลคัส (locus)','ตำแหน่งที่ยีนอยู่บนโครโมโซม เหมือนเลขที่บ้าน ยีนสีดอกอยู่บ้านเลขที่เดิมเสมอทั้งสองแท่ง',`<path d="M20 81 H240" ${hi} stroke-dasharray="9 8"/>${tx(36,72,'ตำแหน่ง')}`],
    ['แอลลีล (allele)','แบบต่าง ๆ ของยีนเดียวกันที่โลคัสเดียวกัน เช่น P (ม่วง) กับ p (ขาว) เหมือนรสไอติม คนละรสแต่เป็นไอติมเหมือนกัน',`<circle cx="90" cy="81" r="22" ${hi}/><circle cx="180" cy="81" r="22" ${hi}/>`],
    ['ฮอมอโลกัสโครโมโซม','โครโมโซมคู่เหมือน แท่งหนึ่งจากพ่อ แท่งหนึ่งจากแม่ ยาวเท่ากัน มียีนเรื่องเดียวกันเรียงลำดับเดียวกัน',`<rect x="58" y="18" width="154" height="224" rx="26" ${hi}/>`],
    ['จีโนไทป์ (genotype)','คู่แอลลีลที่มีอยู่ เขียนเป็นตัวอักษร ต้นนี้คือ Pp',`<rect x="60" y="60" width="150" height="42" rx="8" ${hi}/>${tx(135,58,'= Pp','font-size="17"')}`],
    ['ฟีโนไทป์ (phenotype)','ลักษณะที่เห็นหรือวัดได้ ต้นนี้ดอกม่วง หมู่เลือดก็นับเป็นฟีโนไทป์ เพราะตรวจวัดได้',`<circle cx="292" cy="92" r="52" ${hi}/>`],
    ['ฮอมอไซกัส (homozygous)','แอลลีลสองตัวเหมือนกัน เช่น AA หรือ aa คือพันธุ์แท้',`<rect x="60" y="168" width="150" height="42" rx="8" ${hi}/>`],
    ['เฮเทอโรไซกัส (heterozygous)','แอลลีลสองตัวต่างกัน เช่น Pp คือพันธุ์ผสม',`<rect x="60" y="60" width="150" height="42" rx="8" ${hi}/>`]];
  chips($('#wdC'),W.map(w=>w[0]),i=>{$('#wdP').innerHTML=scene('0 0 360 260',`${ch(90,DAD,'P','A')}${ch(180,MOM,'p','A')}${tx(90,18,'จากพ่อ')}${tx(180,18,'จากแม่')}${flower(292,90,PUR,1.3)}<g class="pop c">${W[i][2]}</g>`,W[i][0]);$('#wdO').innerHTML=`<p class="big">${W[i][0]}</p><p>${W[i][1]}</p>`;watch($('#wdP'))});
  const g=['P','p'];
  const dr=()=>{const [a,b]=g,d=a==='P'||b==='P',same=a===b;
    $('#gtP').innerHTML=`<div class="fig" style="display:flex;align-items:center;justify-content:space-evenly;padding:12px"><span class="row">${g.map((x,i)=>`<button type="button" class="al ${x==='P'?'D':''}" style="border:0;width:64px;height:64px;font-size:32px" data-i="${i}" aria-label="สลับแอลลีล ${x}">${x}</button>`).join('')}</span><svg viewBox="0 0 90 130" width="96" class="pop">${flower(45,42,d?PUR:WHT,1)}</svg></div>`;
    $('#gtO').innerHTML=`<p>จีโนไทป์ <b>${d&&!same?'Pp':a+b}</b></p><p>เป็น <b>${same?(d?'Homozygous dominant':'Homozygous recessive'):'Heterozygous'}</b> (${same?'พันธุ์แท้':'พันธุ์ผสม'})</p><p>ฟีโนไทป์ <b>ดอก${d?'ม่วง':'ขาว'}</b></p><p class="mute">${same?(d?'มีแต่ P จึงม่วงแน่นอน':'ไม่มี P มาบัง สีขาวจึงแสดงออก'):'P บัง p จึงเห็นเป็นม่วง แต่ยังมี p ซ่อนอยู่ ส่งให้ลูกได้'}</p>`};
  $('#gtP').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){g[b.dataset.i]=g[b.dataset.i]==='P'?'p':'P';dr()}});dr();
}

/* ---------- 4 segregation ---------- */
{
  const tok=(c,x,y,l)=>`<g class="${c}"><circle cx="${x}" cy="${y}" r="15" fill="${l==='P'?'#7b3fc4':'#fff'}" stroke="${K}" stroke-width="2"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" style="fill:${l==='P'?'#fff':K}">${l}</text></g>`;
  const F=['P','P','p','p'],M=['P','p','P','p'],sx=(m,l)=>(m?230:64)+(l==='P'?0:34),cx=[46,136,226,316];
  const s1={},s2={};let art=`${tx(81,22,'พ่อ Pp')}${tx(247,22,'แม่ Pp')}${flower(158,44,PUR,.5,false)}${flower(324,44,PUR,.5,false)}<g class="gl">${[[60,128],[118,128],[226,128],[284,128]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="25" fill="#fff" fill-opacity=".7" stroke="${K}" stroke-width="2" stroke-dasharray="5 6"/>`).join('')}</g><g class="kd">${cx.map((x,i)=>`<g>${flower(x,192,i<3?PUR:WHT,.62)}</g>`).join('')}</g>`;
  [F,M].forEach((a,m)=>a.forEach((l,i)=>{const k=`t${m}${i}`,x=sx(m,l);art+=tok(k,x,52,l);s1['.'+k]=`transform:translate(${(m?(l==='P'?226:284):(l==='P'?60:118))-x}px,76px)`;s2['.'+k]=`transform:translate(${cx[i]+(m?17:-17)-x}px,204px)`}));
  Player('#plSeg',{vb:'0 0 360 290',label:'แอลลีลแยกกันแล้วรวมกันใหม่',art,init:{'.gl':'opacity:0','.kd':'opacity:0;transform:translateY(-12px)'},steps:[
    {h:'พ่อกับแม่เป็น Pp ทั้งคู่',p:'ดอกม่วงทั้งสองต้น แต่ซ่อน p ไว้คนละตัว'},
    {h:'สร้างเซลล์สืบพันธุ์: คู่แยกกัน',p:'เซลล์สืบพันธุ์ครึ่งหนึ่งได้ P อีกครึ่งได้ p ไม่มีเซลล์ไหนได้ทั้งคู่ นี่แหละกฎการแยก',s:{...s1,'.gl':'opacity:1'}},
    {h:'ปฏิสนธิ: จับคู่ใหม่ได้ 4 แบบ',p:'PP, Pp, pP, pp โอกาสเท่ากันแบบละ 1/4 (Pp กับ pP คืออันเดียวกัน จึงเป็น 2/4)',s:{...s2,'.gl':'opacity:0'}},
    {h:'ดูที่ดอก: ม่วง 3 ขาว 1',p:'จีโนไทป์ <b>1 : 2 : 1</b> แต่ฟีโนไทป์ <b>3 : 1</b> เพราะ PP กับ Pp หน้าตาเหมือนกัน',s:{'.kd':'opacity:1;transform:none'}}]});
  const G=['PP','Pp','pp'];let a=1,b=1;
  const mini=d=>`<svg viewBox="0 0 90 60">${flower(45,30,d?PUR:WHT,1,false)}</svg>`;
  const dr=()=>{const A=[...G[a]],B=[...G[b]];let n=0;const c={PP:0,Pp:0,pp:0};
    const cells=B.map(y=>`<div class="hd">${al(y)}</div>`+A.map(x=>{const g=[x,y].sort().join('');c[g]++;return `<div class="ce" style="animation-delay:${.15+n++*.13}s">${mini(g!=='pp')}<span>${g}</span></div>`}).join('')).join('');
    $('#paG').innerHTML=`<div class="pun" style="grid-template-columns:60px 1fr 1fr"><div class="hd mute" style="font-size:14px">แม่ \\ พ่อ</div>${A.map(x=>`<div class="hd">${al(x)}</div>`).join('')}${cells}</div>`;
    const D=c.PP+c.Pp;
    $('#paO').innerHTML=`<p>จีโนไทป์: <b>${Object.entries(c).filter(e=>e[1]).map(([k,v])=>`${k} ${fr(v,4)}`).join(', ').replace(/ 1(?=,|$)/g,' ทั้งหมด')}</b></p><p>ฟีโนไทป์: <b>${D===4?'ม่วงทั้งหมด':D===0?'ขาวทั้งหมด':`ม่วง ${fr(D,4)} ขาว ${fr(4-D,4)}`}</b></p><p class="big">${D===3?'3 : 1':D===2?'1 : 1':D===4?'เด่นหมด':'ด้อยหมด'}</p>`};
  chips($('#paC'),G.map(als),i=>{a=i;dr()},1);chips($('#paD'),G.map(als),i=>{b=i;dr()},1);
}

/* ---------- 5 two traits ---------- */
{
  const gam=g=>[...new Set([g[0],g[1]].flatMap(x=>[g[2]+'',g[3]+''].map(y=>x+y)))];
  const X=[['RrYy','RrYy'],['RrYy','rryy'],['RRYY','rryy'],['RrYy','Rryy']];
  const PH=[['กลม เหลือง',YEL,0],['กลม เขียว',GRN,0],['ย่น เหลือง',YEL,1],['ย่น เขียว',GRN,1]];
  const pi=g=>(/R/.test(g)?0:2)+(/Y/.test(g)?0:1);
  let sel=-1;
  const paint=()=>{$$('#diG .ce').forEach(c=>c.classList.toggle('off',sel>=0&&+c.dataset.p!==sel))};
  chips($('#diC'),X.map(x=>x.join(' × ')),i=>{sel=-1;
    const A=gam(X[i][0]),B=gam(X[i][1]),n=[0,0,0,0];let k=0;
    const cells=B.map(y=>`<div class="hd">${y}</div>`+A.map(x=>{const j=(a,b)=>[a,b].sort().join(''),g=j(x[0],y[0])+j(x[1],y[1]),p=pi(g);n[p]++;return `<div class="ce" data-p="${p}" style="animation-delay:${k++*.045}s"><svg viewBox="-22 -22 44 44">${pea(0,0,PH[p][1],PH[p][2])}</svg><span>${g}</span></div>`}).join('')).join('');
    $('#diG').innerHTML=`<div class="pun ${A.length>1?'p4':''}" style="grid-template-columns:minmax(38px,.6fr) repeat(${A.length},minmax(0,1fr))"><div class="hd mute" style="font-size:12.5px">เซลล์<br>สืบพันธุ์</div>${A.map(x=>`<div class="hd">${x}</div>`).join('')}${cells}</div>`;
    const t=A.length*B.length;
    $('#diR').innerHTML=n.map((v,p)=>v?`<button type="button" data-p="${p}" style="flex:${v};background:${PH[p][1]}">${v}</button>`:'').join('');
    const nz=n.filter(Boolean),g=nz.reduce(gcd);
    $('#diO').innerHTML=`${n.map((v,p)=>v?`${PH[p][0]} ${v}/${t}`:'').filter(Boolean).join(', ')} <b>อัตราส่วน ${nz.length===1?'เหมือนกันหมด':nz.map(v=>v/g).join(' : ')}</b>`;
  });
  $('#diR').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(b){sel=sel===+b.dataset.p?-1:+b.dataset.p;paint()}});
  const S=[['กลม (R_)',3],['ย่น (rr)',1],['RR',1],['Rr',2]],C=[['เหลือง (Y_)',3],['เขียว (yy)',1],['YY',1],['Yy',2]];let a=0,b=1;
  const dr=()=>{const [n1,x]=S[a],[n2,y]=C[b];$('#muO').innerHTML=`<p>โอกาส${n1} จาก Rr × Rr = <b>${fr(x,4)}</b></p><p>โอกาส${n2} จาก Yy × Yy = <b>${fr(y,4)}</b></p><p class="big">${x}/4 × ${y}/4 = ${x*y}/16${fr(x*y,16)!==`${x*y}/16`?' = '+fr(x*y,16):''}</p><p class="mute">ถ้าโจทย์บอกว่ามีลูก 320 ต้น จะได้แบบนี้ราว ${320*x*y/16} ต้น</p>`};
  chips($('#muA'),S.map(s=>s[0]),i=>{a=i;dr()},0);chips($('#muB'),C.map(s=>s[0]),i=>{b=i;dr()},1);
}

/* ---------- 6 test cross game ---------- */
{
  let g,done,win=0,play=0;
  const pl=(h,d)=>`<svg viewBox="0 0 40 90" class="pop" style="animation-delay:${d}ms;width:100%;max-width:54px"><path d="M20 88 V${88-h}" stroke="#3b7d0e" stroke-width="4" stroke-linecap="round"/>${times(Math.floor(h/15),i=>`<ellipse cx="${i%2?12:28}" cy="${82-i*15}" rx="8" ry="4.5" fill="${GRN}" stroke="${K}" stroke-width="1.3"/>`)}</svg>`;
  const deal=()=>{g=Math.random()<.5?'TT':'Tt';done=false;let k;do k=Array.from({length:10},()=>g==='TT'||Math.random()<.5);while(g==='Tt'&&k.every(Boolean));
    $('#tgV').innerHTML=`<div class="fig" style="padding:14px"><div style="display:flex;align-items:end;justify-content:center;gap:18px"><span style="text-align:center">${pl(78,0)}<br><b>T ?</b> ต้นปริศนา</span><span class="big" style="padding-bottom:30px">×</span><span style="text-align:center">${pl(34,0)}<br><b>tt</b> ต้นเตี้ย</span></div><p style="text-align:center;margin:10px 0 4px">ลูก 10 ต้น</p><div style="display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:2px;align-items:end">${k.map((t,i)=>pl(t?78:34,200+i*90)).join('')}</div></div>`;
    $('#tgO').textContent='ดูลูกทั้ง 10 ต้น แล้วตัดสินว่าต้นปริศนาเป็นอะไร'};
  $$('[data-g]').forEach(b=>b.addEventListener('click',()=>{if(done) return;done=true;play++;const ok=b.dataset.g===g;if(ok) win++;
    $('#tgO').innerHTML=`<b class="${ok?'okc':'badc'}">${ok?'ถูกต้อง':'ยังไม่ใช่'}</b> ต้นนี้คือ <b>${g}</b> ${g==='TT'?'ให้ได้แต่ T ลูกทุกต้นจึงเป็น Tt สูงหมด':'ให้ t ได้ครึ่งหนึ่ง ลูกที่ได้ t จากทั้งสองข้างจึงเป็น tt ต้นเตี้ย แค่เจอเตี้ยต้นเดียวก็ฟันธงได้'} (ทายถูก ${win}/${play})`}));
  $('#tgN').addEventListener('click',deal);deal();
}

/* ---------- 7 extensions ---------- */
{
  const R="R′",cn={'RR':['แดง',RED],['R'+R]:['ชมพู',PINK],[R+R]:['ขาว',WHT]},P=[['R','R'],['R',R],[R,R]],X=[[0,2],[1,1],[0,1],[1,2]];
  chips($('#snC'),X.map(([a,b])=>`${cn[P[a].join('')][0]} × ${cn[P[b].join('')][0]}`),i=>{
    const [a,b]=X[i].map(k=>P[k]),k=a.flatMap(x=>b.map(y=>x===R?y+x:x+y)),c={};k.forEach(g=>c[g]=(c[g]||0)+1);
    $('#snV').innerHTML=k.map((g,j)=>`<div class="kid" style="animation-delay:${j*.12}s"><svg viewBox="0 0 90 130">${flower(45,42,cn[g][1])}</svg><b>${g}</b>${cn[g][0]}</div>`).join('');
    $('#snO').innerHTML=`<b>${Object.entries(c).map(([g,v])=>`${cn[g][0]} ${fr(v,4)}`).join(', ').replace(/ 1(?=$)/,' ทั้งหมด')}</b> ${i===1?'จีโนไทป์กับฟีโนไทป์ได้ 1 : 2 : 1 เหมือนกัน เพราะพันธุ์ผสมมีหน้าตาเป็นของตัวเอง':''}`},1);
  const cell=(x,A,B)=>`<g class="bob" style="animation-delay:${-x/90}s"><circle cx="${x}" cy="75" r="36" fill="#e5484d" stroke="${K}" stroke-width="2.5"/><circle cx="${x}" cy="75" r="17" fill="#c9343a" opacity=".6"/>${times(8,i=>{const a=i*45,isA=A&&(!B||i%2===0),isB=B&&!isA;return isA?`<path d="M-7 -36 L0 -50 L7 -36Z" fill="${YEL}" stroke="${K}" stroke-width="1.8" transform="translate(${x} 75) rotate(${a})"/>`:isB?`<rect x="-6" y="-49" width="12" height="12" fill="#8fd0ff" stroke="${K}" stroke-width="1.8" transform="translate(${x} 75) rotate(${a})"/>`:''})}</g>`;
  const AB=[['A',1,0,'มีแอนติเจน A (สามเหลี่ยมเหลือง)','I<sup>A</sup>I<sup>A</sup> หรือ I<sup>A</sup>i'],['B',0,1,'มีแอนติเจน B (สี่เหลี่ยมฟ้า)','I<sup>B</sup>I<sup>B</sup> หรือ I<sup>B</sup>i'],['AB',1,1,'มีทั้งสองแบบบนเม็ดเดียวกัน นี่คือเด่นร่วม','I<sup>A</sup>I<sup>B</sup>'],['O',0,0,'ไม่มีแอนติเจนทั้ง A และ B','ii']];
  chips($('#abC'),AB.map(x=>'หมู่ '+x[0]),i=>{const [,a,b,t,g]=AB[i];$('#abV').innerHTML=scene('0 0 360 150',cell(70,a,b)+cell(180,a,b)+cell(290,a,b));$('#abO').innerHTML=`<p><b>${t}</b></p><p>จีโนไทป์ ${g}</p>`;watch($('#abV'))},2);
  const G=['AA','AO','BB','BO','AB','OO'],sup=c=>c==='O'?'i':`I<sup>${c}</sup>`,nm=g=>sup(g[0])+sup(g[1]);
  const ph=g=>{const a=g.includes('A'),b=g.includes('B');return a&&b?'AB':a?'A':b?'B':'O'},pc={A:YEL,B:'#8fd0ff',AB:'#a8e07c',O:'#e6e0d4'};let a=1,b=3;
  const dr=()=>{const k=[...G[a]].flatMap(x=>[...G[b]].map(y=>[x,y].sort().join(''))),c={};k.forEach(g=>c[ph(g)]=(c[ph(g)]||0)+1);
    $('#blV').innerHTML=k.map((g,j)=>`<div class="kid" style="animation-delay:${j*.1}s"><b style="font-size:26px;background:${pc[ph(g)]};border-radius:12px">${ph(g)}</b>${nm(g)}</div>`).join('');
    const o=['A','B','AB','O'].filter(x=>c[x]);
    $('#blR').innerHTML=o.map(x=>`<span style="flex:${c[x]};background:${pc[x]}">${x} ${c[x]*25}%</span>`).join('');
    const no=['A','B','AB','O'].filter(x=>!c[x]);
    $('#blO').innerHTML=`พ่อหมู่ ${ph(G[a])} แม่หมู่ ${ph(G[b])} ${no.length?`<b>ไม่มีทาง</b>มีลูกหมู่ ${no.join(', ')}`:'มีลูกได้<b>ครบทุกหมู่</b> คู่นี้ออกสอบบ่อยที่สุด'}`};
  chips($('#blA'),G.map(nm),i=>{a=i;dr()},1);chips($('#blB'),G.map(nm),i=>{b=i;dr()},3);
}

/* ---------- 8 polygenes ---------- */
{
  const mix=t=>{const a=[250,238,205],b=[140,26,20];return `rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*t)).join(',')})`};
  const w=[1,0,1,0,1,0];
  $('#wtV').innerHTML=`<div class="fig" style="padding:14px;display:grid;gap:10px;justify-items:center"><div class="row" id="wtB" style="justify-content:center">${w.map((v,i)=>`<button type="button" class="al" style="border:0;height:48px;min-width:44px" data-i="${i}"></button>`).join('')}</div><svg viewBox="0 0 200 110" width="200"><path id="wtK" d="M20 55 C40 8 160 8 180 55 C160 102 40 102 20 55Z" stroke="${K}" stroke-width="3" style="transition:fill .5s"/><path d="M34 56 C80 48 120 48 166 56" fill="none" stroke="${K}" stroke-width="3"/><path d="M176 46 l12 -8 M180 55 h12 M176 64 l12 8" stroke="${K}" stroke-width="2.5" stroke-linecap="round"/></svg></div>`;
  const N=['ขาว','ชมพูอ่อนมาก','ชมพูอ่อน','ชมพู','แดงอ่อน','แดง','แดงเข้ม'];
  const dr=()=>{const n=w.reduce((a,b)=>a+b);$$('#wtB button').forEach((b,i)=>{const s=Math.floor(i/2)+1;b.className='al '+(w[i]?'D':'');b.innerHTML=`<span>${w[i]?'R':'r'}<sub style="font-size:.6em">${s}</sub></span>`;b.setAttribute('aria-label',`ยีนคู่ที่ ${s} ${w[i]?'R':'r'}`)});$('#wtK').style.fill=mix(n/6);$('#wtO').innerHTML=`<p class="big">R ${n} ตัว: สี${N[n]}</p><p>${n===6?'เข้มสุด คือพ่อแม่ R<sub>1</sub>R<sub>1</sub>R<sub>2</sub>R<sub>2</sub>R<sub>3</sub>R<sub>3</sub>':n===0?'อ่อนสุด คือพ่อแม่ r<sub>1</sub>r<sub>1</sub>r<sub>2</sub>r<sub>2</sub>r<sub>3</sub>r<sub>3</sub>':n===3?'กลาง ๆ เหมือนรุ่น F<sub>1</sub>':'นับแค่จำนวน R ไม่สำคัญว่ามาจากคู่ไหน'}</p>`};
  $('#wtB').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b){w[b.dataset.i]^=1;dr()}});dr();
  const C=(n,k)=>{let r=1;for(let i=0;i<k;i++) r=r*(n-i)/(i+1);return Math.round(r)};
  chips($('#hiC'),['1 คู่','2 คู่','3 คู่','4 คู่'],i=>{const n=2*(i+1),v=Array.from({length:n+1},(_,k)=>C(n,k)),m=Math.max(...v);
    $('#hiV').innerHTML=v.map((x,k)=>`<div>${x}<i style="--h:${x/m*170}px;background:${mix(k/n)};animation-delay:${k*.06}s"></i>${k}</div>`).join('');
    $('#hiO').innerHTML=`อัตราส่วน <b>${v.join(' : ')}</b> จาก ${2**n} ช่อง แกนล่างคือจำนวน R ${i===2?'นี่คือข้าวสาลีในสไลด์ แต่ละพ่อแม่สร้างเซลล์สืบพันธุ์ได้ 8 แบบ':i===0?'มีแค่ 3 ระดับ ยังดูเป็นขั้น':'ยิ่งหลายคู่ ขั้นยิ่งถี่ จนดูเป็นเส้นต่อเนื่อง'}`},2);
  Sorter('#poS',{bins:[['ต่อเนื่อง','ไล่ระดับ วัดได้'],['ไม่ต่อเนื่อง','แบ่งพวกชัด']],items:[['ส่วนสูงของคน',0,'มีทุกค่าระหว่างเตี้ยสุดถึงสูงสุด'],['สีผิว',0,'ไล่จากอ่อนไปเข้ม และแดดก็มีผล'],['ขนาดของผลไม้',0,'ชั่งน้ำหนักได้หลายค่า ปุ๋ยกับน้ำมีผล'],['น้ำหนักตัว',0,'วัดเป็นตัวเลขต่อเนื่อง อาหารมีผลมาก'],['ลักยิ้ม',1,'มีหรือไม่มี'],['การห่อลิ้น',1,'ห่อได้หรือห่อไม่ได้'],['ติ่งหู',1,'มีติ่งหูหรือไม่มี'],['หนังตา',1,'ชั้นเดียวหรือสองชั้น'],['หมู่เลือด ABO',1,'มี 4 หมู่ ไม่มีหมู่ครึ่ง ๆ']]});
}

/* ---------- 9 sex-linked ---------- */
{
  $('#xyP').innerHTML=scene('0 0 360 270',`<g transform="translate(76 130)">${chroma(78,96,MOM,true,24)}</g><g transform="translate(250 176)">${chroma(18,46,DAD,true,22)}</g>${tx(76,264,'โครโมโซม X','font-size="17"')}${tx(250,264,'โครโมโซม Y','font-size="17"')}<rect x="46" y="196" width="60" height="16" rx="4" fill="${YEL}" stroke="${K}" stroke-width="2"/><path d="M108 204 H118" stroke="${K}" stroke-width="2"/><text x="122" y="209" font-size="14">ยีนการเห็นสี</text><rect x="224" y="202" width="52" height="13" rx="4" fill="#a8e07c" stroke="${K}" stroke-width="2"/><text x="284" y="196" font-size="14">ขนที่</text><text x="284" y="214" font-size="14">ใบหู</text><text x="150" y="40" font-size="15">X: ยีนราว 800 กว่ายีน</text><text x="150" y="62" font-size="15">Y: ยีนไม่ถึง 100 ยีน</text><text x="150" y="92" font-size="14">ชาย (XY) มียีนการเห็นสี</text><text x="150" y="112" font-size="14">แค่ชุดเดียว ไม่มีตัวช่วยบัง</text>`,'ขนาดของโครโมโซม X กับ Y');
  const MO=[{n:'ตาบอดสี',D:'C',r:'c',ok:'เห็นสีปกติ',bad:'ตาบอดสี',f:(s,b)=>face(s,{shirt:b?'#a59a5a':s==='F'?'#e8684a':'#6fbf3a',sick:b})},{n:'ฮีโมฟีเลีย',D:'H',r:'h',ok:'เลือดแข็งตัวปกติ',bad:'เลือดไหลไม่หยุด',f:(s,b)=>face(s,{shirt:b?'#f5b7b1':'#8fd0ff',sick:b})},{n:'สีตาแมลงหวี่',D:'R',r:'r',ok:'ตาแดง',bad:'ตาขาว',f:(s,b)=>fly(b?'#fff':RED,s),fly:1}];
  let m=0,a=1,b=0;const xx=c=>`X<sup>${c}</sup>`;
  const pick=()=>{const o=MO[m];chips($('#sxA'),[o.D+o.D,o.D+o.r,o.r+o.r].map((g,i)=>`${xx(g[0])}${xx(g[1])} ${i===2?o.bad:i===1&&!o.fly?'พาหะ':o.ok}`),i=>{a=i;dr()},a);chips($('#sxB'),[o.D,o.r].map((g,i)=>`${xx(g)}Y ${i?o.bad:o.ok}`),i=>{b=i;dr()},b)};
  const dr=()=>{const o=MO[m],M=[[o.D,o.D],[o.D,o.r],[o.r,o.r]][a],F=[o.D,o.r][b];
    const dt=M.map(x=>({s:'F',g:[x,F].sort(),bad:x===o.r&&F===o.r})),sn=M.map(x=>({s:'M',g:[x],bad:x===o.r}));
    $('#sxV').innerHTML=[...dt,...sn].map((k,i)=>{const car=k.s==='F'&&!k.bad&&k.g.includes(o.r);return `<div class="kid" style="animation-delay:${i*.1}s${k.bad?';box-shadow:inset 0 0 0 3px #c42525':''}">${o.f(k.s,k.bad)}<b>${k.s==='F'?xx(k.g[0])+xx(k.g[1]):xx(k.g[0])+'Y'}</b>${o.fly?(k.s==='F'?'ตัวเมีย ':'ตัวผู้ '):(k.s==='F'?'ลูกสาว ':'ลูกชาย ')}${k.bad?o.bad:car&&!o.fly?'พาหะ':o.fly?o.ok:'ปกติ'}</div>`}).join('');
    const p=x=>x.filter(k=>k.bad).length*50,w=o.fly?['ตัวเมีย','ตัวผู้']:['ลูกสาว','ลูกชาย'];
    $('#sxO').innerHTML=`<p>${w[0]}${o.bad} <b>${p(dt)}%</b> ของ${w[0]}</p><p>${w[1]}${o.bad} <b>${p(sn)}%</b> ของ${w[1]}</p><p>รวมลูกทั้งหมด ${o.bad} <b>${(p(dt)+p(sn))/2}%</b></p>${a===2&&b===0?'<p class="mute">แม่มีแต่ตัวด้อย จึงส่งให้ลูกชายทุกคน ส่วนลูกสาวได้ตัวเด่นจากพ่อมาบัง</p>':a===1&&b===0?`<p class="mute">อ่านโจทย์ดี ๆ ถามว่า “ลูกชาย” เป็นกี่ % (50) หรือ “ลูกทั้งหมด” กี่ % (25)</p>`:''}`};
  chips($('#sxM'),MO.map(o=>o.n),i=>{m=i;a=1;b=0;pick();dr()});
}

/* ---------- 10 linkage, sex-influenced, sex-limited ---------- */
{
  const x=[96,140,220,264],c=[DAD,DAD,MOM,MOM],A=['A','A','a','a'],B=['B','B','b','b'];
  const seg=(i,y1,y2,l,y)=>`<path d="M${x[i]} ${y1} V${y2}" stroke="${c[i]}" stroke-width="24"/><circle cx="${x[i]}" cy="${y}" r="13" fill="#fff" stroke="${K}" stroke-width="2"/>${tx(x[i],y+6,l,'font-size="16"')}`;
  const sp=[-54,-14,14,54];
  Player('#plCO',{vb:'0 0 360 290',label:'ครอสซิงโอเวอร์',art:`<g class="cells">${[42,126,234,318].map(X=>`<ellipse cx="${X}" cy="130" rx="38" ry="112" fill="#fff" stroke="${K}" stroke-width="2" stroke-dasharray="6 6"/>`).join('')}</g>${[0,1,2,3].map(i=>`<g class="q q${i}"><g class="up">${seg(i,60,140,A[i],82)}</g><g class="lo${i}">${seg(i,150,200,B[i],182)}</g></g>`).join('')}<g class="lab">${[['AB','เดิม'],['Ab','ใหม่'],['aB','ใหม่'],['ab','เดิม']].map(([t,u],i)=>tx([42,126,234,318][i],264,`${t} (${u})`,'font-size="15"')).join('')}</g><g class="l0">${tx(118,34,'แท่งจากพ่อ')}${tx(242,34,'แท่งจากแม่')}</g>`,
    init:{'.cells':'opacity:0','.lab':'opacity:0'},steps:[
      {h:'A กับ B อยู่แท่งเดียวกัน',p:'โครโมโซมคู่เหมือนมาเรียงชิดกันตอนไมโอซิส แต่ละแท่งมี 2 โครมาทิด'},
      {h:'โครมาทิดที่อยู่ติดกันไขว้กัน',p:'จุดที่ไขว้เรียกว่าไคแอสมา (chiasma)',s:{'.q1':'transform:translateX(22px) rotate(-7deg)','.q2':'transform:translateX(-22px) rotate(7deg)'}},
      {h:'แลกชิ้นส่วนกัน',p:'ท่อนล่างของสองแท่งในสลับที่กัน B ย้ายไปอยู่กับ a และ b ย้ายไปอยู่กับ A',s:{'.q1':'transform:none','.q2':'transform:none','.lo1':'transform:translateX(80px)','.lo2':'transform:translateX(-80px)'}},
      {h:'ได้เซลล์สืบพันธุ์ 4 แบบ',p:'AB กับ ab เป็น<b>แบบเดิม</b> ส่วน Ab กับ aB เป็น<b>แบบใหม่ (recombinant)</b> ครอสซิงโอเวอร์ไม่ได้เกิดระหว่างยีนคู่นี้ทุกครั้ง โดยรวมแบบใหม่จึงมีน้อยกว่า',s:{'.q0':`transform:translateX(${sp[0]}px)`,'.q1':`transform:translateX(${sp[1]}px)`,'.q2':`transform:translateX(${sp[2]}px)`,'.q3':`transform:translateX(${sp[3]}px)`,'.lo1':'transform:translateX(108px)','.lo2':'transform:translateX(-108px)','.cells':'opacity:1','.lab':'opacity:1','.l0':'opacity:0'}}]});
  chips($('#baC'),['BB','Bb','bb'].map(als),i=>{const m=i<2,f=i===0;$('#baV').innerHTML=`<div class="grid2" style="grid-template-columns:1fr 1fr;gap:10px;margin:0 0 10px"><div class="kid">${face('M',{bald:m,shirt:DAD})}<b>ชาย</b>${m?'ศีรษะล้าน':'ผมปกติ'}</div><div class="kid">${face('F',{bald:f,shirt:MOM})}<b>หญิง</b>${f?'ศีรษะล้าน':'ผมปกติ'}</div></div><p>${i===1?'<b>จุดสำคัญ:</b> Bb ชายล้าน หญิงไม่ล้าน ในผู้ชาย B ทำตัวเป็นเด่น ในผู้หญิง B ทำตัวเป็นด้อย':i===0?'มี B สองตัว ล้านทั้งสองเพศ (ในผู้หญิงมักเป็นแค่ผมบาง)':'ไม่มี B เลย ไม่ล้านทั้งสองเพศ'}</p>`},1);
  const hen=long=>`<svg viewBox="0 0 90 90" aria-hidden="true">${long?`<path d="M24 46 C2 30 2 62 8 78 M26 44 C0 14 -4 46 2 64 M28 42 C8 6 0 26 -2 44" stroke="#3b7d0e" stroke-width="6" fill="none" stroke-linecap="round"/>`:'<path d="M26 48 L8 36 L12 52Z" fill="#a86b32" stroke="#1c2b12" stroke-width="2"/>'}<path d="M20 48 C22 74 62 76 66 48 C68 38 62 30 58 24 C52 34 40 44 20 48Z" fill="#d98a3d" stroke="${K}" stroke-width="2.4"/><circle cx="62" cy="22" r="10" fill="#d98a3d" stroke="${K}" stroke-width="2.4"/><path d="M54 14 q3 -8 6 -2 q3 -8 6 0 q4 -5 4 4Z" fill="${RED}" stroke="${K}" stroke-width="1.8"/><path d="M71 20 L82 24 L71 28Z" fill="${YEL}" stroke="${K}" stroke-width="1.8"/><circle cx="64" cy="20" r="2" fill="${K}"/><path d="M38 70 V84 M50 70 V84" stroke="${YEL}" stroke-width="4"/></svg>`;
  chips($('#heC'),['HH','Hh','hh'].map(als),i=>{const l=i===2;$('#heV').innerHTML=`<div class="grid2" style="grid-template-columns:1fr 1fr;gap:10px;margin:0 0 10px"><div class="kid">${hen(l)}<b>ตัวผู้</b>${l?'หางยาว':'หางสั้น'}</div><div class="kid">${hen(false)}<b>ตัวเมีย</b>หางสั้น</div></div><p>${l?'hh เหมือนกัน แต่หางยาวโผล่<b>เฉพาะตัวผู้</b> ตัวเมียไม่มีทางหางยาวไม่ว่าจีโนไทป์อะไร':'มี H อย่างน้อยหนึ่งตัว หางสั้นทั้งสองเพศ'}</p>`},2);
}

/* ---------- 11 discovery ---------- */
{
  const lab={
    m:`<circle cx="180" cy="110" r="78" fill="#fdf3ea" stroke="${K}" stroke-width="3"/><path d="M150 84 C140 118 164 150 184 128 C196 116 214 150 226 116 C236 86 206 66 196 90 C188 106 162 60 150 84Z" fill="#9a5bd6" stroke="${K}" stroke-width="3" class="jig"/>${tx(180,210,'นิวเคลียสของเม็ดเลือดขาว')}`,
    f:`<circle cx="180" cy="104" r="80" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="180" cy="104" r="42" fill="#f9d3df" stroke="${K}" stroke-width="2.5"/>${[[164,90],[192,86],[180,116],[200,116]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) rotate(${i*50}) scale(.7)">${chroma(12,16,'#d61f5c',true,8)}</g>`).join('')}${tx(180,210,'ย้อมฟุคซิน ติดสีแดงที่โครโมโซม')}`,
    g:`<g transform="translate(110 60)">${mouse(false)}</g>${tx(180,210,'S ที่ตายแล้ว + R เป็น = หนูตาย')}`,
    a:`<g transform="translate(180 104)">${times(3,i=>`<g transform="translate(${(i-1)*76} 0)"><path d="M-16 -60 V44 A16 16 0 0 0 16 44 V-60" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M-14 -6 V44 A14 14 0 0 0 14 44 V-6Z" fill="${['#ffc83d','#8fd0ff','#ff9d8c'][i]}"/></g>`)}</g>${tx(180,210,'ทำลายสารทีละชนิดด้วยเอนไซม์')}`};
  const D=[['มิเชอร์','m','เจอสารแปลกในนิวเคลียส','แยกนิวเคลียสเม็ดเลือดขาว ใช้เอนไซม์เพปซินซึ่งย่อยโปรตีน แต่สารนี้<b>ย่อยไม่ได้</b> และมี N กับ P เขาตั้งชื่อว่า <b>นิวคลีอิน</b> ต่อมาเรียกว่า <b>กรดนิวคลีอิก</b>'],['ฟอยล์เกน','f','DNA อยู่ที่โครโมโซม','พัฒนาสี<b>ฟุคซิน</b>ซึ่งย้อม DNA ติดสีแดง พบว่าสีติดในนิวเคลียสที่โครโมโซม แต่นักวิทยาศาสตร์ส่วนใหญ่ยังเชื่อว่าโปรตีนเป็นสารพันธุกรรม เพราะโปรตีนมีหลากหลายกว่า'],['กริฟฟิท','g','มีสารบางอย่างส่งต่อกันได้','แบคทีเรีย R ที่ไม่อันตราย กลายเป็น S ที่อันตรายได้เมื่ออยู่กับซาก S แปลว่า<b>มีสารถ่ายทอดจาก S ไป R</b> แต่ยังไม่รู้ว่าเป็นอะไร'],['แอเวอรีและคณะ','a','สารนั้นคือ DNA','แอเวอรี แมคลอยด์ และแมคคาร์ที ทำลายสารทีละชนิด พบว่าเมื่อทำลาย <b>DNA</b> เท่านั้นที่ R ไม่กลายเป็น S สรุปว่า <b>DNA คือสารพันธุกรรม</b>']];
  chips($('#tiC'),D.map((d,i)=>`${i+1}. ${d[0]}`),i=>{const d=D[i];$('#tiP').innerHTML=`<div class="pop">${scene('0 0 360 230',lab[d[1]],d[2])}</div>`;$('#tiO').innerHTML=`<div class="stepin"><h3>${d[2]}</h3><p>${d[3]}</p></div>`;watch($('#tiP'))});
  const bac=(x,y,s,dead)=>`<g opacity="${dead?.45:1}">${s?`<circle cx="${x}" cy="${y}" r="13" fill="#ffe3a0" stroke="${K}" stroke-width="1.6"/>`:''}<circle cx="${x}" cy="${y}" r="7" fill="${s?'#c42525':'#3b7dd8'}" stroke="${K}" stroke-width="1.6" ${s?'':'stroke-dasharray="3 2"'}/>${dead?`<path d="M${x-9} ${y-9} L${x+9} ${y+9} M${x+9} ${y-9} L${x-9} ${y+9}" stroke="${K}" stroke-width="2.5"/>`:''}</g>`;
  const G=[['R เป็น',[[0,0],[0,0],[0,0]],1,'หนู<b>รอด</b> R ไม่มีแคปซูล ภูมิคุ้มกันกำจัดได้'],['S เป็น',[[1,0],[1,0],[1,0]],0,'หนู<b>ตาย</b> แคปซูลช่วยให้ S หลบภูมิคุ้มกัน พบ S เป็นในเลือดหนู'],['S ที่ฆ่าด้วยความร้อน',[[1,1],[1,1],[1,1]],1,'หนู<b>รอด</b> S ตายแล้ว ทำอะไรไม่ได้'],['S ตาย + R เป็น',[[1,1],[0,0],[1,1],[0,0]],0,'หนู<b>ตาย</b> และเจอ <b>S ที่มีชีวิต</b>ในเลือด ทั้งที่ฉีดแต่ S ตายกับ R เข้าไป แปลว่า R ได้รับสารบางอย่างจาก S แล้วเปลี่ยนเป็น S']];
  chips($('#grC'),G.map(g=>g[0]),i=>{const g=G[i];$('#grP').innerHTML=scene('0 0 360 190',`<g class="syr"><rect x="20" y="66" width="92" height="46" rx="8" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M112 89 H146 M20 89 H4 M4 76 V102" stroke="${K}" stroke-width="3"/>${g[1].map((b,j)=>bac(36+j*(66/(g[1].length-.5)),89,b[0],b[1])).join('')}</g><g transform="translate(160 46)" class="pop c" style="animation-delay:.5s">${mouse(!!g[2])}</g>${g[2]?'':`<g class="pop c" style="animation-delay:.9s">${tx(70,150,'ในเลือดหนูพบ')}${bac(140,146,1,0)}${bac(170,146,1,0)}</g>`}`,g[0]);$('#grO').innerHTML=g[3];watch($('#grP'))},0);
  const E=[['ไม่ใส่เอนไซม์','หลอดควบคุม',1,'พบ S เกิดขึ้น ยืนยันว่าสารสกัดมีตัวการอยู่จริง'],['ใส่ RNase','ทำลาย RNA',1,'ยังพบ S แปลว่า RNA <b>ไม่ใช่</b>ตัวการ'],['ใส่ protease','ทำลายโปรตีน',1,'ยังพบ S แปลว่าโปรตีน <b>ไม่ใช่</b>ตัวการ'],['ใส่ DNase','ทำลาย DNA',0,'<b>ไม่พบ S</b> เหลือแต่ R ตัวการจึงคือ <b>DNA</b>']];
  chips($('#avC'),E.map(e=>e[0]),i=>{const e=E[i];$('#avP').innerHTML=scene('0 0 360 190',`<path d="M40 24 V130 A26 26 0 0 0 92 130 V24" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M42 74 V130 A24 24 0 0 0 90 130 V74Z" fill="#ffe3a0"/>${times(3,j=>`<circle class="rise" style="animation-delay:${j*.7}s" cx="${54+j*12}" cy="130" r="4" fill="#fff"/>`)}${tx(66,182,e[1])}<path d="M112 92 H160 m-12 -9 l12 9 l-12 9" fill="none" stroke="${K}" stroke-width="3"/><ellipse cx="262" cy="92" rx="84" ry="70" fill="#fff" stroke="${K}" stroke-width="3"/>${[[212,70],[250,48],[300,64],[230,120],[290,122],[262,90],[318,100]].map(([x,y],j)=>`<g class="pop c" style="animation-delay:${.3+j*.1}s">${bac(x,y,e[2]&&j%2,0)}</g>`).join('')}${tx(262,182,e[2]?'พบทั้ง R และ S':'พบแต่ R')}`,e[0]);$('#avO').innerHTML=e[3];watch($('#avP'))},0);
}
function mouse(alive){return alive?`<g class="bob"><path d="M20 84 C-6 92 -14 60 -2 52" fill="none" stroke="#e59a9a" stroke-width="5" stroke-linecap="round"/><path d="M14 90 C6 40 70 28 108 46 C128 52 146 66 150 76 C140 92 120 92 100 92Z" fill="#d9d4cc" stroke="${K}" stroke-width="2.6"/><circle cx="104" cy="42" r="14" fill="#f3b9b9" stroke="${K}" stroke-width="2.4"/><circle cx="126" cy="64" r="3.4" fill="${K}"/><circle cx="150" cy="75" r="4" fill="#e59a9a"/><path d="M40 92 v8 M92 92 v8" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`:`<g><path d="M20 80 C-4 84 -10 100 6 104" fill="none" stroke="#e59a9a" stroke-width="5" stroke-linecap="round"/><path d="M14 74 C20 112 110 112 150 88 C140 70 110 70 90 70Z" fill="#c9c6cc" stroke="${K}" stroke-width="2.6"/><circle cx="104" cy="104" r="13" fill="#e6b3b3" stroke="${K}" stroke-width="2.4"/><path d="M122 80 l9 9 m0 -9 l-9 9" stroke="${K}" stroke-width="2.6"/><path d="M42 72 v-16 M60 70 v-16 M88 70 v-14" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`}

/* ---------- 12 chromosomes ---------- */
{
  const bead=(x,y,r=16)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffc83d" stroke="${K}" stroke-width="2.2"/><path d="M${x-r} ${y-4} q${r} 9 ${r*2} 0 M${x-r} ${y+5} q${r} 9 ${r*2} 0" fill="none" stroke="${DAD}" stroke-width="${r/4}"/>`;
  const L=[
    [helix(-10,95,380,80,3,9),'2 นาโนเมตร','สาย DNA','เกลียวคู่เปล่า ๆ กว้าง 2 nm'],
    [`<path d="M-10 130 ${times(6,i=>`q30 ${i%2?-34:34} 64 0`)}" fill="none" stroke="${DAD}" stroke-width="6"/>${times(5,i=>bead(38+i*70,130+(i%2?-10:10),25))}`,'ลูกปัด','นิวคลีโอโซม','DNA (สีฟ้า) พันรอบก้อนโปรตีน<b>ฮิสโตน</b> (สีเหลือง) ดูเหมือนลูกปัดร้อยเชือก'],
    [times(16,i=>bead(24+i*21,130+(i%2?-22:22)+(i%4>1?8:0),19)),'30 นาโนเมตร','เส้นใยโครมาทิน','ลูกปัดขดชิดกันเป็นเส้นใยหนา มี H1 ช่วยยึด'],
    [`<path d="M10 200 ${times(5,i=>`C${10+i*68} 40 ${78+i*68} 40 ${44+i*68} 200 C${50+i*68} 214 ${66+i*68} 214 ${78+i*68} 200`)}" fill="none" stroke="#e0a21a" stroke-width="16"/><path d="M0 204 H360" stroke="${K}" stroke-width="6"/>`,'300 นาโนเมตร','ขดเป็นห่วง','เส้นใยพับเป็นห่วงยึดกับโปรตีนแกนกลาง'],
    [`<path d="M10 130 ${times(12,()=>'q14 -96 28 0 q0 70 -0.5 0')}" fill="none" stroke="#e0a21a" stroke-width="18"/><rect x="8" y="78" width="344" height="104" rx="50" fill="none" stroke="${DAD}" stroke-width="5" stroke-dasharray="10 9"/>`,'700 นาโนเมตร','โครมาทิด','ห่วงขดซ้อนจนแน่น กลายเป็นหนึ่งโครมาทิด'],
    [`<g transform="translate(180 125)">${chroma(84,108,DAD,true,38)}</g>`,'1,400 นาโนเมตร','โครโมโซมตอนแบ่งเซลล์','สองโครมาทิดติดกันที่เซนโทรเมียร์ แน่นที่สุด เห็นชัดด้วยกล้องจุลทรรศน์']];
  const hid='opacity:0;transform:scale(2.6)',on='opacity:1;transform:scale(1)',gone='opacity:0;transform:scale(.2)';
  Player('#plPack',{vb:'0 0 360 270',label:'การขดของ DNA เป็นโครโมโซม',art:L.map((l,i)=>`<g class="z${i}"><rect width="360" height="260" fill="none"/>${l[0]}</g><g class="t${i}"><rect x="112" y="8" width="136" height="30" rx="15" fill="${K}"/><text x="180" y="28" text-anchor="middle" font-size="15" style="fill:#fff">${l[1]}</text></g>`).join(''),init:Object.assign({},...L.map((_,i)=>({['.z'+i]:i?hid:on,['.t'+i]:i?'opacity:0':'opacity:1'}))),steps:L.map((l,i)=>({h:l[2],p:l[3],s:i?{['.z'+(i-1)]:gone,['.z'+i]:on,['.t'+(i-1)]:'opacity:0',['.t'+i]:'opacity:1'}:{}}))});
  const hi='fill="none" stroke="#c42525" stroke-width="4"';
  const P=[['โครมาทิด','เส้นหนึ่งข้าง โครโมโซมที่จำลองแล้วมี 2 โครมาทิดที่เหมือนกันทุกตัวอักษร (sister chromatids)',`<rect x="133" y="14" width="44" height="222" rx="22" ${hi}/>`],['เซนโทรเมียร์','จุดคอดที่ยึดสองโครมาทิดไว้ด้วยกัน และเป็นจุดที่เส้นใยมาดึงตอนแบ่งเซลล์',`<circle cx="180" cy="110" r="26" ${hi}/>`],['เทโลเมียร์','ปลายสุดของแท่ง กันไม่ให้ปลายสึกหรือไปติดกับแท่งอื่น เหมือนปลอกพลาสติกปลายเชือกรองเท้า',`<circle cx="156" cy="28" r="20" ${hi}/><circle cx="204" cy="28" r="20" ${hi}/><circle cx="156" cy="226" r="20" ${hi}/><circle cx="204" cy="226" r="20" ${hi}/>`],['แขน','ส่วนที่ยื่นออกจากเซนโทรเมียร์ แขนสั้นเรียก p แขนยาวเรียก q',`<path d="M118 20 V100 M118 122 V232" ${hi}/>${tx(98,66,'p','font-size="20"')}${tx(98,184,'q','font-size="20"')}`]];
  chips($('#cpC'),P.map(p=>p[0]),i=>{$('#cpP').innerHTML=scene('0 0 360 250',`<g transform="translate(180 110)">${chroma(80,114,DAD,true,32)}</g><g class="pop c">${P[i][2]}</g>`,P[i][0]);$('#cpO').textContent=P[i][1];watch($('#cpP'))});
  const T=[['เมทาเซนทริก',.5,'อยู่<b>ตรงกลาง</b> แขนยาวเท่ากันหมด'],['ซับเมทาเซนทริก',.38,'<b>ห่างจากกลางเล็กน้อย</b> แขนหนึ่งยาวกว่านิดหน่อย'],['อะโครเซนทริก',.16,'<b>ใกล้ปลาย</b> แขนหนึ่งสั้นมาก'],['ทีโลเซนทริก',.02,'อยู่<b>ที่ปลาย</b> จึงมีแขนข้างเดียว (คนไม่มีแบบนี้)']];
  $('#ctP').innerHTML=scene('0 0 360 220','<g id="ctG"></g>','ตำแหน่งเซนโทรเมียร์');let now=.5,raf=0;
  const at=v=>$('#ctG').innerHTML=`<g transform="translate(180 ${22+176*v})">${chroma(176*v,176*(1-v),'#9a5bd6',true,26)}</g>`;
  chips($('#ctC'),T.map(t=>t[0]),i=>{const from=now,to=T[i][1],t0=performance.now();cancelAnimationFrame(raf);const f=t=>{const p=reduce?1:Math.min(1,(t-t0)/600),e=1-(1-p)**3;now=from+(to-from)*e;at(now);if(p<1) raf=requestAnimationFrame(f)};at(now);raf=requestAnimationFrame(f);$('#ctO').innerHTML='เซนโทรเมียร์'+T[i][2]});
}

/* ---------- 13 helix ---------- */
{
  const s=$('#hx'),N=21,cx=150,A=74,y0=20,dy=13,sq='ATCGGATTACGCTAAGCTTAC';
  s.innerHTML=`${times(N,i=>`<line class="a" stroke="${BC[sq[i]]}" stroke-width="7"/><line class="b" stroke="${BC[DNAc[sq[i]]]}" stroke-width="7"/>`)}${times(N,()=>`<circle class="p" fill="${DAD}"/><circle class="q" fill="${MOM}"/>`)}<g fill="none" stroke="${K}" stroke-width="2"><path d="M252 85 H262 V215 H252"/><path d="M76 8 V14 M224 8 V14 M76 11 H224"/></g><text x="270" y="146" font-size="15">1 รอบ</text><text x="270" y="166" font-size="15">34 Å</text><text x="236" y="16" font-size="14">20 Å</text>`;
  const a=$$('.a',s),b=$$('.b',s),p=$$('.p',s),q=$$('.q',s);
  const set=(e,o)=>{for(const k in o) e.setAttribute(k,o[k])};
  const draw=t=>{for(let i=0;i<N;i++){const h=-i/10*6.283+t,x=Math.cos(h)*A,z=Math.sin(h),y=y0+8+i*dy;set(a[i],{x1:cx+x,x2:cx,y1:y,y2:y});set(b[i],{x1:cx-x,x2:cx,y1:y,y2:y});set(p[i],{cx:cx+x,cy:y,r:7+z*2.4,opacity:.72+z*.28});set(q[i],{cx:cx-x,cy:y,r:7-z*2.4,opacity:.72-z*.28})}};
  draw(.6);if(!reduce){const loop=t=>{if(s.classList.contains('play')) draw(t/1400);requestAnimationFrame(loop)};requestAnimationFrame(loop)}
  const I={A:['อะดีนีน',2,'T (ใน RNA คู่กับ U)','2'],G:['กวานีน',2,'C','3'],C:['ไซโทซีน',1,'G','3'],T:['ไทมีน',1,'A','2'],U:['ยูราซิล',1,'A','2']};
  chips($('#nuC'),['A','G','C','T','U'].map(x=>`เบส ${x}`),i=>{const k='AGCTU'[i],[n,r,m,h]=I[k],hex=(x,y,R=30)=>Array.from({length:6},(_,j)=>`${x+R*Math.cos(j*1.047+.5236)},${y+R*Math.sin(j*1.047+.5236)}`).join(' ');
    $('#nuP').innerHTML=scene('0 0 360 220',`<circle cx="58" cy="60" r="32" fill="#ffe3a0" stroke="${K}" stroke-width="3"/>${tx(58,66,'P','font-size="22"')}${tx(58,112,'หมู่ฟอสเฟต')}<path d="M86 76 L128 112" stroke="${K}" stroke-width="4"/><path d="M150 94 L188 118 L174 160 H126 L112 118Z" fill="#f4d6c0" stroke="${K}" stroke-width="3"/>${tx(150,134,k==='U'?'ไรโบส':'ดีออกซี')}${k==='U'?'':tx(150,151,'ไรโบส')}<text x="178" y="186" font-size="14">C2: ${k==='U'?'–OH':'–H'}</text><path d="M188 118 L${r===2?216:236} 92" stroke="${K}" stroke-width="4"/><g class="pop c">${r===2?`<path d="M216 92 L228 62 L262 66 V104 L232 114Z" fill="${BC[k]}" stroke="${K}" stroke-width="3"/><polygon points="${hex(288,85)}" fill="${BC[k]}" stroke="${K}" stroke-width="3"/>`:`<polygon points="${hex(262,85)}" fill="${BC[k]}" stroke="${K}" stroke-width="3"/>`}${tx(r===2?264:262,94,k,'font-size="26"')}</g>${tx(268,146,r===2?'พิวรีน 2 วง':'ไพริมิดีน 1 วง')}`,'นิวคลีโอไทด์ '+k);
    $('#nuO').innerHTML=`<p class="big">${n} (${k})</p><p>${r===2?'พิวรีน มี <b>2 วง</b>':'ไพริมิดีน มี <b>1 วง</b>'}</p><p>จับคู่กับ <b>${m}</b> ด้วยพันธะไฮโดรเจน <b>${h}</b> พันธะ</p><p class="mute">${k==='U'?'มีเฉพาะใน RNA ใช้แทน T น้ำตาลจึงเป็นไรโบส':k==='T'?'มีเฉพาะใน DNA':'มีทั้งใน DNA และ RNA'}</p>`;watch($('#nuP'))});
  let q0,pos;
  const row=()=>{$('#bpV').innerHTML=`<div class="strip"><small>3′ แม่แบบ</small>${q0.map(x=>bt(x)).join('')}<small>5′</small></div><div class="strip" style="line-height:1"><small></small>${q0.map((x,i)=>`<span style="width:34px;text-align:center">${i<pos?('AT'.includes(x)?'‖':'⦀'):'&nbsp;'}</span>`).join('')}</div><div class="strip"><small>5′ สายใหม่</small>${q0.map((x,i)=>i<pos?bt(DNAc[x],i===pos-1?'pop':''):`<span class="bt gap"></span>`).join('')}<small>3′</small></div>`};
  const neu=()=>{q0=Array.from({length:8},()=>'ATCG'[Math.random()*4|0]);pos=0;row();$('#bpO').textContent='เริ่มจากตัวซ้ายสุด'};
  $('#bpB').innerHTML=['A','T','C','G','U'].map(b=>`<button type="button" class="bt ${b}" style="width:52px;height:52px;font-size:22px" data-b="${b}">${b}</button>`).join('')+'<button type="button" class="btn ghost" data-n>โจทย์ใหม่</button>';
  $('#bpB').addEventListener('click',e=>{if(e.target.closest('[data-n]')) return neu();const b=e.target.closest('[data-b]');if(!b||pos>=8) return;const t=q0[pos],v=b.dataset.b;
    if(v===DNAc[t]){pos++;row();$('#bpO').innerHTML=pos===8?`<b class="okc">ครบแล้ว</b> พันธะไฮโดรเจนรวม ${q0.reduce((s,x)=>s+('AT'.includes(x)?2:3),0)} พันธะ (A–T ${q0.filter(x=>'AT'.includes(x)).length} คู่ × 2 + G–C ${q0.filter(x=>'GC'.includes(x)).length} คู่ × 3)`:`${t} คู่กับ ${v} ถูกต้อง`}
    else{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('#bpO').innerHTML=v==='U'?'<b class="badc">U มีเฉพาะใน RNA</b> ตอนนี้กำลังสร้าง DNA':`<b class="badc">ยังไม่ใช่</b> ${t} เป็น${'AG'.includes(t)?'พิวรีน (2 วง) ต้องคู่กับไพริมิดีน':'ไพริมิดีน (1 วง) ต้องคู่กับพิวรีน'} จำว่า A–T, G–C`}});neu();
}

/* ---------- 14 replication ---------- */
{
  const rung=(x,y,h,i)=>`<path d="M${x} ${y} v${h}" stroke="${Object.values(BC)[i%4]}" stroke-width="6"/>`;
  const pt='transform-box:view-box;transform-origin:210px 150px;',ln='stroke-dasharray:100;stroke-dashoffset:';
  const ln1=(c,d)=>`<path class="${c}" d="${d}" pathLength="100" fill="none" stroke="#e8684a" stroke-width="8" style="stroke-linecap:butt"/>`;
  Player('#plRep',{vb:'0 0 380 300',label:'การจำลอง DNA',art:`
    <path d="M210 138 H372 M210 162 H372" stroke="${DAD}" stroke-width="8"/>${times(9,i=>rung(222+i*18,142,16,i))}
    <g class="cr">${times(10,i=>rung(24+i*19,142,16,i+1))}</g>
    <g class="up"><path d="M12 138 H210" stroke="${DAD}" stroke-width="8"/><g class="ssb">${times(5,i=>`<circle cx="${36+i*32}" cy="138" r="8" fill="#a8e07c" stroke="${K}" stroke-width="2"/>`)}</g>${ln1('lead','M16 158 H204')}<g class="po1"><ellipse cx="30" cy="150" rx="22" ry="20" fill="#ffc83d" fill-opacity=".85" stroke="${K}" stroke-width="2.5"/></g></g>
    <g class="dn"><path d="M12 162 H210" stroke="${DAD}" stroke-width="8"/><g class="ssb">${times(5,i=>`<circle cx="${36+i*32}" cy="162" r="8" fill="#a8e07c" stroke="${K}" stroke-width="2"/>`)}</g>${ln1('o1','M70 142 H16')}${ln1('o2','M136 142 H78')}${ln1('o3','M202 142 H144')}</g>
    <g class="hel"><path d="M196 150 L232 126 V174Z" fill="#9a5bd6" stroke="${K}" stroke-width="2.5"/></g>
    <g class="l0"><text x="8" y="126" font-size="15">3′</text><text x="8" y="188" font-size="15">5′</text></g><text x="352" y="126" font-size="15">5′</text><text x="352" y="188" font-size="15">3′</text>
    <g class="tl"><text x="120" y="34" font-size="15">leading: ต่อเนื่อง</text></g><g class="tg"><text x="120" y="282" font-size="15">lagging: เป็นท่อน (Okazaki)</text></g>`,
    init:{'.up':pt+'transform:rotate(0deg)','.dn':pt+'transform:rotate(0deg)','.hel':'opacity:0;transform:translateX(50px)','.ssb':'opacity:0','.lead':ln+'100','.o1':ln+'100;opacity:0','.o2':ln+'100;opacity:0','.o3':ln+'100;opacity:0','.po1':'opacity:0','.tl':'opacity:0','.tg':'opacity:0'},
    steps:[
      {h:'DNA สายคู่เดิม',p:'สองสายสวนทางกัน สายบน 3′→5′ สายล่าง 5′→3′'},
      {h:'เอนไซม์รูดซิปออก',p:'เฮลิเคส (สามเหลี่ยมม่วง) สลายพันธะไฮโดรเจนระหว่างเบส จุดที่แยกเป็นรูปตัว Y เรียกว่า <b>replication fork</b>',s:{'.hel':'opacity:1;transform:none','.cr':'opacity:0','.up':'transform:rotate(22deg)','.dn':'transform:rotate(-22deg)','.l0':'opacity:0'}},
      {h:'โปรตีนมาจับกันสายประกบกลับ',p:'<b>SSB protein</b> (วงสีเขียว) เกาะสายเดี่ยวไว้ ไม่ให้สองสายกลับมาคู่กันเอง',s:{'.ssb':'opacity:1'}},
      {h:'Leading strand: สร้างยาวรวดเดียว',p:'<b>DNA polymerase</b> (วงรีเหลือง) เติมนิวคลีโอไทด์ที่ปลาย 3′ วิ่งไปทางเดียวกับซิป จึงไม่ต้องหยุด',s:{'.po1':'opacity:1;transform:translateX(170px)','.lead':'stroke-dashoffset:0','.tl':'opacity:1','.up .ssb':'opacity:0'}},
      {h:'Lagging strand: ท่อนแรก',p:'สายล่างกลับทิศ ต้องสร้างถอยออกจากซิป',s:{'.o1':'opacity:1;stroke-dashoffset:0','.dn .ssb':'opacity:0'}},
      {h:'ซิปเปิดเพิ่ม ก็เริ่มท่อนใหม่',p:'ท่อนสั้น ๆ เหล่านี้คือ <b>Okazaki fragment</b>',s:{'.o2':'opacity:1;stroke-dashoffset:0','.o3':'opacity:1;stroke-dashoffset:0','.tg':'opacity:1'}},
      {h:'เชื่อมท่อน แล้วได้ DNA 2 โมเลกุล',p:'เอนไซม์ไลเกสเชื่อมช่องว่าง แต่ละโมเลกุลมีสายเก่า (ฟ้า) 1 สาย สายใหม่ (ส้ม) 1 สาย',s:{'.o1':'transform:translateX(3px) scaleX(1.12)','.o2':'transform:scaleX(1.14)','.o3':'transform:translateX(-3px) scaleX(1.12)','.po1':'opacity:0','.hel':'opacity:0'}}]});
  chips($('#scC'),['เริ่มต้น','รอบที่ 1','รอบที่ 2','รอบที่ 3'],n=>{const t=2**n;
    $('#scV').innerHTML=`<div class="fig" style="padding:16px;display:flex;flex-wrap:wrap;gap:14px 20px;justify-content:center">${times(t,i=>{const old=n===0?2:i===0||i===t-1?1:0,l=i===0||n===0,bar=o=>`<i style="display:block;width:14px;height:110px;border-radius:7px;background:${o?DAD:'#f7b7a6'};box-shadow:inset 0 0 0 2px ${K}"></i>`;return `<span class="pop" style="display:flex;gap:5px;animation-delay:${i*.07}s">${bar(old===2||(old&&l))}${bar(old===2||(old&&!l))}</span>`})}</div>`;
    $('#scO').innerHTML=n?`ได้ DNA <b>2<sup>${n}</sup> = ${t}</b> โมเลกุล ที่ยังมีสายเดิมอยู่มีแค่ <b>2</b> โมเลกุลเสมอ (${200/t}% ของทั้งหมด) เพราะสายเดิมมีอยู่ 2 สายเท่านั้น`:'DNA 1 โมเลกุล มีสายเดิม 2 สาย'},1);
  const ex='ATCGAATTCG';
  $('#repE').innerHTML=`<div class="strip"><small>3′ เดิม</small>${[...ex].map(b=>bt(b)).join('')}<small>5′</small></div><div class="strip"><small>5′ ใหม่</small>${[...ex].map(b=>bt(DNAc[b])).join('')}<small>3′</small></div>`;
  $('#txE').innerHTML=`<div class="strip"><small>3′ DNA</small>${[...ex].map(b=>bt(b)).join('')}<small>5′</small></div><div class="strip"><small>5′ mRNA</small>${[...ex].map(b=>bt(RNAc[b])).join('')}<small>3′</small></div>`;
}

/* ---------- 15 expression ---------- */
const AAS='FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',O4='UCAG';
const NM={F:['Phe','ฟีนิลอะลานีน'],L:['Leu','ลิวซีน'],S:['Ser','เซรีน'],Y:['Tyr','ไทโรซีน'],C:['Cys','ซิสเทอีน'],W:['Trp','ทริปโตเฟน'],P:['Pro','โพรลีน'],H:['His','ฮิสทิดีน'],Q:['Gln','กลูตามีน'],R:['Arg','อาร์จินีน'],I:['Ile','ไอโซลิวซีน'],M:['Met','เมไทโอนีน'],T:['Thr','ทรีโอนีน'],N:['Asn','แอสพาราจีน'],K:['Lys','ไลซีน'],V:['Val','วาลีน'],A:['Ala','อะลานีน'],D:['Asp','กรดแอสพาร์ติก'],E:['Glu','กรดกลูตามิก'],G:['Gly','ไกลซีน'],'*':['Stop','รหัสหยุด']};
const code=c=>AAS[O4.indexOf(c[0])*16+O4.indexOf(c[1])*4+O4.indexOf(c[2])];
{
  const w=t=>`<path d="M10 ${t} H370" stroke="${t<150?DAD:'#3b7dd8'}" stroke-width="8"/>`;
  Player('#plTx',{vb:'0 0 380 280',label:'การถอดรหัส',art:`${times(18,i=>`<path d="M${22+i*20} 128 V152" stroke="${Object.values(BC)[i%4]}" stroke-width="6"/>`)}${w(124)}${w(156)}<rect x="24" y="112" width="58" height="56" rx="8" fill="#ffc83d" opacity=".4"/>${tx(53,102,'โพรโมเตอร์')}
    <g class="rna"><path class="rl" d="M96 196 H330" pathLength="100" fill="none" stroke="#9a5bd6" stroke-width="9" style="stroke-linecap:butt"/><g class="r5"><text x="72" y="202" font-size="16">5′</text></g><g class="r3"><text x="338" y="202" font-size="16">3′</text></g></g>
    <g class="pol"><ellipse cx="60" cy="146" rx="52" ry="46" fill="#a8e07c" fill-opacity=".9" stroke="${K}" stroke-width="3"/><path d="M22 140 q38 -34 76 0 M22 152 q38 34 76 0" fill="none" stroke="${DAD}" stroke-width="7"/>${times(3,i=>`<path d="M${44+i*16} ${164} v-12" stroke="${Object.values(BC)[i]}" stroke-width="6"/>`)}</g>
    <g class="lp">${tx(60,222,'RNA polymerase')}</g><text x="10" y="252" font-size="14">สายล่างเป็นแม่แบบ (3′ → 5′)</text>`,
    init:{'.pol':'transform:translate(-20px,-160px);opacity:0','.rl':'stroke-dasharray:100;stroke-dashoffset:100','.r5':'opacity:0','.r3':'opacity:0','.lp':'opacity:0'},
    steps:[{h:'DNA อยู่ในนิวเคลียส',p:'ช่วงหน้าของยีนมีตำแหน่ง<b>โพรโมเตอร์</b> เป็นเหมือนป้าย “เริ่มอ่านตรงนี้”'},
      {h:'1. เริ่มต้น (initiation)',p:'RNA polymerase จับที่โพรโมเตอร์ สลายพันธะไฮโดรเจน DNA คลายออก ใช้สายเดียวเป็นแม่แบบ',s:{'.pol':'transform:none;opacity:1','.lp':'opacity:1'}},
      {h:'2. ต่อสาย (elongation)',p:'เอนไซม์วิ่งไปตามแม่แบบ เติมนิวคลีโอไทด์ที่ปลาย 3′ ของ RNA ทีละตัว',s:{'.pol':'transform:translateX(130px);opacity:1','.rl':'stroke-dashoffset:52','.r5':'opacity:1','.lp':'opacity:0'}},
      {h:'ต่อไปเรื่อย ๆ',p:'DNA ช่วงที่อ่านผ่านแล้วพันกลับเป็นเกลียวเหมือนเดิม',s:{'.pol':'transform:translateX(260px);opacity:1','.rl':'stroke-dashoffset:0'}},
      {h:'3. สิ้นสุด (termination)',p:'เอนไซม์หลุดออก mRNA เป็นอิสระ แล้วเดินทางออกจากนิวเคลียสไปหาไรโบโซม',s:{'.pol':'transform:translate(300px,-170px);opacity:0','.r3':'opacity:1','.rna':'transform:translateY(24px)'}}]});

  /* translation: the mRNA slides under a fixed ribosome */
  const M='AGCUG AUG CGU GGA UAC AUC UAA GCGUA'.split(' '),cod=M.slice(1,7),am=cod.slice(0,5).map(c=>NM[code(c)][0]),cw=66,P0=157,hue=['#ffc83d','#ff9d8c','#8fd0ff','#a8e07c','#c9b2ff'];
  const box=(b,x)=>`<rect x="${x}" y="196" width="20" height="26" rx="4" fill="${BC[b]}" stroke="${K}" stroke-width="1.4"/>${tx(x+10,215,b,'font-size="15"')}`;
  const all=M.join('');
  $('#tlV').innerHTML=scene('0 0 380 290',`<g class="k big1"><path d="M84 60 C84 20 296 20 296 60 V186 H84Z" fill="#dff0c8" stroke="${K}" stroke-width="3"/>${['E ออก','P กลาง','A เข้า'].map((t,i)=>`<rect x="${91+i*66}" y="112" width="66" height="74" rx="8" fill="#fff" fill-opacity=".75" stroke="${K}" stroke-width="1.5" stroke-dasharray="4 4"/>${tx(124+i*66,262,t)}`).join('')}</g><g class="k sml"><path d="M78 226 H302 C302 250 84 250 78 226Z" fill="#c5e29d" stroke="${K}" stroke-width="3"/></g>
    <g class="k mr"><path d="M${P0-5*22-14} 209 H${P0+31*22-60}" stroke="${K}" stroke-width="2"/>${[...all].map((b,i)=>box(b,P0+1+(i-5)*22)).join('')}<text x="${P0-5*22-32}" y="215" font-size="15">5′</text></g>
    ${cod.slice(0,5).map((c,k)=>`<g class="k tr t${k}"><path d="M${P0+12} 176 V146 M${P0+54} 176 V146 M${P0+12} 146 Q${P0+33} 126 ${P0+54} 146" fill="none" stroke="#586650" stroke-width="5"/><rect x="${P0+2}" y="168" width="62" height="24" rx="6" fill="#fff" stroke="${K}" stroke-width="1.6"/>${[...c].map((b,j)=>tx(P0+12+j*21,186,RNAc[b],'font-size="15"')).join('')}</g>`).join('')}
    ${am.map((a,k)=>`<g class="k am a${k}"><circle cx="${P0+33}" cy="116" r="19" fill="${hue[k]}" stroke="${K}" stroke-width="2.4"/>${tx(P0+33,121,a,'font-size="14"')}</g>`).join('')}`,'ไรโบโซมแปลรหัส mRNA');
  const v=$('#tlV');let s=0;watch(v);
  const T=['<b>1. เริ่มต้น:</b> ไรโบโซมหน่วยย่อยเล็กจับ mRNA แล้ว tRNA ตัวแรกพา <b>Met</b> มาจับที่โคดอน AUG',
    'ไรโบโซมหน่วยย่อยใหญ่มาประกบ ช่อง A เปิดรับ tRNA ตัวถัดไป แอนติโคดอน GCA คู่กับโคดอน CGU พา <b>Arg</b> มา',
    '<b>2. ต่อสาย:</b> เกิด<b>พันธะเพปไทด์</b>ระหว่าง Met กับ Arg แล้วไรโบโซมเลื่อนไป 1 โคดอน (3 เบส) tRNA ตัวเก่าย้ายไปช่องทางออก',
    'tRNA ที่ไม่มีของแล้วหลุดออกไป สายยาวขึ้นเป็น Met–Arg–Gly','สายยาวขึ้นเป็น Met–Arg–Gly–Tyr',
    'ครบ 5 ตัว: Met–Arg–Gly–Tyr–Ile ตอนนี้ช่อง A เจอ <b>UAA</b> ซึ่งเป็นรหัสหยุด ไม่มี tRNA ตัวไหนจับได้',
    '<b>3. สิ้นสุด:</b> สายพอลิเพปไทด์ถูกตัดออก ไรโบโซมสองหน่วยแยกจากกัน ได้ <b>5 กรดอะมิโน</b> จาก 6 โคดอน (รหัสหยุดไม่นับ)'];
  const go=()=>{const n=Math.max(0,Math.min(4,s-1)),end=s===6,st=(q,c)=>$(q,v).style.cssText=c;
    st('.big1',s===0?'opacity:0;transform:translateY(-120px)':end?'opacity:.25;transform:translateY(-34px)':'');st('.sml',end?'opacity:.25;transform:translateY(34px)':'');
    st('.mr',`transform:translateX(${-n*cw}px)`);
    for(let k=0;k<5;k++){const d=k-n,vis=!end&&(d===0||(d===-1)||(d===1&&s>0));st('.t'+k,`opacity:${vis?1:0};transform:translate(${d*cw}px,${d>1||(d===1&&!vis)?-130:d<-1||end?-60:0}px)`);
      const joined=k<=n,m=(n-k);st('.a'+k,end?`transform:translate(${(k-2)*46}px,-60px)`:joined?`transform:translate(${-m*40+(m?0:0)}px,${m?-52-(m%2)*8:0}px)`:`opacity:${d===1&&s>0?1:0};transform:translate(${d*cw}px,${d===1&&s>0?0:-130}px)`)}
    $('#tlO').innerHTML=T[s];$('#tlN').textContent=s===6?'ดูใหม่':'เลื่อน 1 โคดอน'};
  $('#tlN').addEventListener('click',()=>{s=s===6?0:s+1;go()});$('#tlR').addEventListener('click',()=>{s=0;go()});go();

  const c=['A','U','G'],show=()=>{const x=code(c.join('')),same=[...O4].flatMap(a=>[...O4].flatMap(b=>[...O4].map(d=>a+b+d))).filter(z=>code(z)===x);
    $('#coO').innerHTML=`<p class="row">${c.map(b=>bt(b)).join('')} <span class="big">${NM[x][0]}</span></p><p>${NM[x][1]}${x==='M'?' และเป็น<b>รหัสเริ่ม</b>':x==='*'?' ไม่มีกรดอะมิโน':''}</p><p class="mute">${same.length>1?`โคดอนที่ให้ผลเดียวกัน: ${same.join(', ')}`:'มีโคดอนเดียวเท่านั้น'}</p>`};
  [1,2,3].forEach(i=>chips($('#co'+i),[...O4],j=>{c[i-1]=O4[j];show()},O4.indexOf('AUG'[i-1])));
  $('#co64').innerHTML=`<table class="tbl64"><thead><tr><th>ตัวที่ 1</th>${[...O4].map(b=>`<th>ตัวที่ 2: ${b}</th>`).join('')}</tr></thead><tbody>${[...O4].map(a=>`<tr><th>${a}</th>${[...O4].map(b=>`<td>${[...O4].map(d=>{const z=a+b+d,x=code(z);return `${z} <b${x==='*'?' class="badc"':''}>${NM[x][0]}</b>`}).join('<br>')}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

/* ---------- 16 gene mutation lab ---------- */
{
  const O=[...'TACTTCAAACCGATT'];let d,mode;
  const tr=x=>{const m=x.map(b=>RNAc[b]),p=[];for(let i=0;i+2<m.length;i+=3){const a=code(m.slice(i,i+3).join(''));p.push(a);if(a==='*') break}return {m,p}};
  const base=tr(O).p.join('');
  const PRE=[['ปกติ',O],['Missense',[...'TACTTCAAATCGATT']],['Silent',[...'TACTTCAAACCAATT']],['Nonsense',[...'TACATCAAACCGATT']],['เพิ่มเบส A',[...'TACATTCAAACCGATT'],3],['ขาดเบส A',[...'TACTTCAACCGATT'],8]];
  const cods=(a,cls)=>{let h='';for(let i=0;i<a.length;i+=3) h+=`<span class="cd">${a.slice(i,i+3).map((b,j)=>cls(b,i+j)).join('')}</span>`;return h};
  const dr=()=>{const {m,p}=tr(d),same=d.length===O.length,ins=PRE[mode]&&PRE[mode][2],ch=i=>same?d[i]!==O[i]:d.length>O.length?i===ins:false;
    $('#mlV').innerHTML=`<div class="strip"><small>DNA 3′</small>${cods(d,(b,i)=>`<button type="button" class="bt ${b} ${ch(i)?'chg':''}" data-i="${i}" aria-label="เปลี่ยนเบส ${b} ตำแหน่ง ${i+1}">${b}</button>`)}<small>5′</small></div><div class="strip"><small>mRNA 5′</small>${cods(m,(b,i)=>bt(b,ch(i)?'chg':''))}<small>3′</small></div><div class="strip"><small>โปรตีน</small>${times(Math.floor(d.length/3),i=>{const a=p[i];return a===undefined?'<span class="aa none">ไม่ได้สร้าง</span>':a==='*'?`<span class="aa stop" style="animation-delay:${i*.1}s">หยุด</span>`:`<span class="aa ${a!==base[i]?'new':''}" style="animation-delay:${i*.1}s">${NM[a][0]}</span>`})}</div>`;
    const q=p.join(''),n=same?d.filter((b,i)=>b!==O[i]).length:0;let t;
    if(d.join('')===O.join('')) t=['DNA ปกติ','ได้ Met–Lys–Phe–Gly แล้วหยุด ลองแตะเบสตัวไหนก็ได้ในแถวบน'];
    else if(!same) t=d.length>O.length?['Frameshift: มีเบสเกินมา 1 ตัว','กรอบการอ่านเลื่อนไปหนึ่งช่อง โคดอนที่สองกลายเป็น UAA คือหยุดทันที เหลือแค่ Met']:['Frameshift: เบสหายไป 1 ตัว','ตั้งแต่จุดที่หายไป อ่านผิดหมด Phe กลายเป็น Leu, Gly กลายเป็น Ala และรหัสหยุดก็หายไปด้วย'];
    else if(q[0]!=='M') t=['รหัสเริ่มเสียไป','ไม่มี AUG ไรโบโซมไม่รู้จะเริ่มตรงไหน มักไม่ได้โปรตีนตัวนี้เลย'];
    else if(q===base) t=['Silent mutation','เบสเปลี่ยน แต่โคดอนใหม่ยังแปลได้กรดอะมิโนตัวเดิม โปรตีนเหมือนเดิมทุกอย่าง'];
    else if(q.includes('*')&&q.length<base.length) t=['Nonsense mutation',`กลายเป็นรหัสหยุดก่อนเวลา เหลือกรดอะมิโนแค่ ${q.length-1} ตัวจาก 4`];
    else if(!q.includes('*')) t=['รหัสหยุดหายไป','ไรโบโซมไม่หยุด จะแปลต่อไปเรื่อย ๆ โปรตีนยาวเกิน'];
    else{const i=[...q].findIndex((a,j)=>a!==base[j]);t=['Missense mutation',`${NM[base[i]][0]} เปลี่ยนเป็น ${NM[q[i]][0]} (${NM[q[i]][1]}) ที่เหลือเหมือนเดิม`]}
    $('#mlO').innerHTML=`<p class="big">${t[0]}</p><p>${t[1]}</p>${n>1?`<p class="mute">ตอนนี้เปลี่ยนไป ${n} ตำแหน่ง กด “ปกติ” เพื่อเริ่มใหม่</p>`:''}`};
  chips($('#muC'),PRE.map(x=>x[0]),i=>{mode=i;d=[...PRE[i][1]];dr()});
  $('#mlV').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b) return;if(d.length!==O.length){d=[...O]}const i=+b.dataset.i%O.length;d[i]={A:'T',T:'G',G:'C',C:'A'}[d[i]];mode=0;$$('#muC .chip').forEach(c=>c.setAttribute('aria-pressed',false));dr();const nb=$(`#mlV [data-i="${i}"]`);if(nb) nb.focus({preventScroll:true})});
  chips($('#siC'),['เม็ดเลือดปกติ','รูปเคียว'],i=>{
    const cell=(x,y,j)=>i?`<path d="M-20 6 C-12 -20 18 -20 22 4 C12 -6 -6 -6 -20 6Z" fill="#c9343a" stroke="${K}" stroke-width="2.2" transform="translate(${x} ${y}) rotate(${j*67%180})"/>`:`<ellipse cx="${x}" cy="${y}" rx="18" ry="14" fill="#e5484d" stroke="${K}" stroke-width="2.2"/><ellipse cx="${x}" cy="${y}" rx="8" ry="5" fill="#c9343a"/>`;
    $('#siV').innerHTML=scene('0 0 360 150',`<path d="M0 20 H130 C170 20 170 48 200 48 H360 V102 H200 C170 102 170 130 130 130 H0Z" fill="#fbdad6"/><path d="M0 20 H130 C170 20 170 48 200 48 H360 M0 130 H130 C170 130 170 102 200 102 H360" fill="none" stroke="#c9343a" stroke-width="5"/>${i?[[150,62],[176,82],[150,98],[122,50],[118,86],[92,64],[88,108],[60,46],[56,86],[24,66]].map(([x,y],j)=>`<g class="${j<3?'':'jig'}">${cell(x,y,j)}</g>`).join('')+tx(280,82,'อุดตัน','font-size="18"'):times(7,j=>`<g style="animation:sflow 7s linear infinite;animation-delay:${-j}s">${cell(-30,75+(j%3-1)*9,j)}</g>`)}`,i?'เม็ดเลือดรูปเคียวอุดหลอดเลือด':'เม็ดเลือดปกติไหลผ่านหลอดเลือด');
    $('#siO').innerHTML=`<p>DNA 3′ ${i?'C<b class="badc">A</b>C':'CTC'} 5′ → mRNA 5′ ${i?'G<b class="badc">U</b>G':'GAG'} 3′ → <b>${i?'Val (วาลีน)':'Glu (กรดกลูตามิก)'}</b></p><p>${i?'เบสเปลี่ยนตัวเดียว เป็น <b>missense mutation</b>':'เม็ดเลือดกลมแบน ยืดหยุ่น ไหลผ่านหลอดเลือดเล็กได้'}</p>`;watch($('#siV'))});
}

/* ---------- 17 chromosome mutation ---------- */
{
  const col=c=>{const i='ABCDEFGHMNOPQR'.indexOf(c);return i<8?['#ffd9a0','#ffc83d','#ffb02e','#ff9d8c','#f27d8e','#e08ad0','#c9b2ff','#a9b8ff'][i]:['#d6efc0','#bfe39a','#a8e07c','#8fd8a8','#7fd0c8','#8fd0ff'][i-8]};
  const S=[['ปกติ',['ABCDEFGH','MNOPQR'],'แท่งบนและแท่งล่างเป็นคนละคู่กัน ตัวอักษรแทนยีน'],['Deletion',['ABCEFGH'],'<b>ขาดหาย:</b> ยีน D หายไป ตัวอย่างในคนคือ Cri du chat'],['Duplication',['ABCbcDEFGH'],'<b>เพิ่มซ้ำ:</b> BC มีสองชุด'],['Inversion',['ABCFEDGH'],'<b>กลับทิศ:</b> ท่อน DEF ขาดแล้วต่อกลับหัว ยีนครบเท่าเดิมแต่ลำดับเปลี่ยน'],['Translocation',['MNOCDEFGH','ABPQR'],'<b>ย้ายที่:</b> แลกชิ้นส่วนกับแท่งที่<b>ไม่ใช่คู่เหมือน</b> ระวังสับสนกับครอสซิงโอเวอร์ ซึ่งแลกกันระหว่างคู่เหมือนและเป็นเรื่องปกติ']];
  chips($('#stC'),S.map(s=>s[0]),i=>{const v=$('#stV'),old=new Map($$('[data-s]',v).map(e=>[e.dataset.s,e.getBoundingClientRect()]));
    v.innerHTML=`<div class="fig" style="padding:14px 10px">${S[i][1].map(r=>`<div class="segs" style="justify-content:center">${[...r].map(c=>`<span class="seg" data-s="${c}" style="background:${col(c.toUpperCase())};width:clamp(26px,7.4vw,40px)">${c.toUpperCase()}</span>`).join('')}</div>`).join('')}</div>`;
    if(old.size&&!reduce) $$('[data-s]',v).forEach(e=>{const o=old.get(e.dataset.s),n=e.getBoundingClientRect();if(o) e.animate([{transform:`translate(${o.left-n.left}px,${o.top-n.top}px)`},{transform:'none'}],{duration:750,easing:'cubic-bezier(.4,0,.1,1)'});else e.animate([{transform:'scale(0)'},{transform:'none'}],{duration:500,delay:200,fill:'backwards'})});
    $('#stO').innerHTML=S[i][2]});
  /* nondisjunction: where each of the 4 chromatids goes after each division */
  const wrap=$('#plND');wrap.innerHTML='<h3>จำนวนผิดปกติ: เพราะแยกกันไม่สำเร็จ</h3><div></div><div></div>';
  const X4=[48,136,224,312],NDs=[
    ['แบ่งปกติ',[0,0,1,1],[0,1,2,3],['n','n','n','n'],['คู่เหมือนแยกจากกัน ไปคนละเซลล์','โครมาทิดแยกจากกัน ทุกเซลล์ได้ 1 แท่งเท่ากัน']],
    ['พลาดที่ไมโอซิส I',[0,0,0,0],[0,1,0,1],['n+1','n+1','n−1','n−1'],['<b>คู่เหมือนไม่แยก</b> ไปอยู่เซลล์เดียวกันทั้งคู่ อีกเซลล์ไม่ได้เลย','ผิดปกติทั้ง 4 เซลล์ ได้เกินสอง ขาดสอง']],
    ['พลาดที่ไมโอซิส II',[0,0,1,1],[0,0,2,3],['n+1','n−1','n','n'],['รอบแรกแยกปกติ','เซลล์ซ้าย<b>โครมาทิดไม่แยก</b> จึงผิดปกติ 2 เซลล์ อีก 2 เซลล์ปกติ']]];
  chips(wrap.children[1],NDs.map(n=>n[0]),i=>{const [,m1,m2,lab,tt]=NDs[i],b=document.createElement('div');wrap.children[2].replaceWith(b);
    const x0=[150,162,198,210],s1={'.c1':'opacity:1','.c0':'opacity:0'},s2={'.c2':'opacity:1','.c1':'opacity:0','.lb':'opacity:1'},used={};
    m1.forEach((c,k)=>{const cx=c?268:92,o=m1.every(v=>v===0)?[-24,-12,12,24][k]:[-6,6,-6,6][k];s1['.h'+k]=`transform:translate(${cx+o-x0[k]}px,92px)`});
    m2.forEach((c,k)=>{used[c]=(used[c]||0)+1});const seen={};
    m2.forEach((c,k)=>{seen[c]=(seen[c]||0)+1;const o=used[c]>1?(seen[c]===1?-11:11):0;s2['.h'+k]=`transform:translate(${X4[c]+o-x0[k]}px,184px)`});
    const cell=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="2.4"/>`;
    Player(b,{vb:'0 0 360 290',label:NDs[i][0],art:`<g class="c0">${cell(180,46,44)}</g><g class="c1">${cell(92,138,44)}${cell(268,138,44)}</g><g class="c2">${X4.map(x=>cell(x,230,36)).join('')}</g>${x0.map((x,k)=>`<g class="h${k}"><path d="M${x} 26 V66" stroke="${k<2?DAD:MOM}" stroke-width="9"/></g>`).join('')}<g class="lb">${lab.map((l,k)=>`<text x="${X4[k]}" y="284" text-anchor="middle" font-size="16" style="fill:${l==='n'?K:'#c42525'}">${l}</text>`).join('')}</g>`,init:{'.c1':'opacity:0','.c2':'opacity:0','.lb':'opacity:0'},steps:[{h:'ก่อนแบ่ง',p:'โครโมโซมคู่เหมือน 1 คู่ (ฟ้ากับส้ม) แต่ละแท่งมี 2 โครมาทิด'},{h:'หลังไมโอซิส I',p:tt[0],s:s1},{h:'หลังไมโอซิส II',p:tt[1],s:s2}]});watch(b)},1);

  const KA=[
    ['ปกติ','46,XX หรือ 46,XY','XY',{},'22 คู่ + โครโมโซมเพศ 1 คู่',''],
    ['Down','47,XX,+21 หรือ 47,XY,+21','XY',{21:3},'โครโมโซมคู่ที่ <b>21 เกิน 1 แท่ง</b>','ตัวเตี้ย ตาห่าง หางตาชี้ขึ้น ลิ้นโต นิ้วสั้น มีความบกพร่องทางสติปัญญา พบราว 1 ใน 800 แม่อายุเกิน 35 ปีเสี่ยงสูงขึ้น'],
    ['Edwards','47,XY,+18','XY',{18:3},'คู่ที่ <b>18 เกิน 1 แท่ง</b>','ท้ายทอยยื่น ใบหูต่ำ กำมือแน่นนิ้วซ้อนกัน หัวใจผิดปกติ มักเสียชีวิตตั้งแต่ยังเล็ก'],
    ['Patau','47,XY,+13','XY',{13:3},'คู่ที่ <b>13 เกิน 1 แท่ง</b>','ปากแหว่งเพดานโหว่ ตาเล็กหรือไม่มีตา นิ้วเกิน มักเสียชีวิตตั้งแต่ยังเล็ก'],
    ['Cri du chat','46, แขนสั้นของแท่งที่ 5 ขาดบางส่วน','XX',{5:'del'},'คู่ที่ <b>5 ขาดหายไปบางส่วน</b> จำนวนยังเป็น 46','ศีรษะเล็ก หน้ากลม ใบหูต่ำ <b>เสียงร้องแหลมคล้ายแมว</b> พบราว 1 ใน 50,000'],
    ['Turner','45,X','X',{},'เพศหญิงที่มี <b>X แท่งเดียว (XO)</b>','ตัวเตี้ย คอมีแผ่นพังผืดกาง ไม่มีประจำเดือน มักเป็นหมัน'],
    ['Klinefelter','47,XXY','XXY',{},'เพศชายที่มี <b>X เกิน (XXY)</b>','ตัวสูง แขนขายาว อัณฑะเล็ก มักเป็นหมัน อาจมีเต้านม'],
    ['XYY','47,XYY','XYY',{},'เพศชายที่มี <b>Y เกิน</b> เคยเรียกว่า superman','มักตัวสูงกว่าเฉลี่ย ส่วนใหญ่ใช้ชีวิตปกติ มีลูกได้']];
  chips($('#kaC'),KA.map(k=>k[0]),i=>{const [n,f,sx,ex,w,sym]=KA[i];
    const c=(h,col,o='')=>`<svg viewBox="-7 -24 14 48" style="display:inline-block;width:11px;height:44px" class="${o}">${chroma(h*.75,h,col,false,8)}</svg>`,hs=k=>22-k*.72;
    let h='';for(let k=1;k<=22;k++){const v=ex[k],hot=!!v;h+=`<span class="${hot?'hot':''}">${c(hs(k),DAD)}${v==='del'?`<svg viewBox="-7 -24 14 48" style="display:inline-block;width:11px;height:44px">${chroma(3,hs(k),MOM,false,8)}</svg>`:c(hs(k),MOM)}${v===3?c(hs(k),'#c42525','pop'):''}<br>${k}</span>`}
    h+=`<span class="${!['XY','XX'].includes(sx)?'hot':''}" style="grid-column:span 2">${[...sx].map((x,j)=>c(x==='X'?18:8,x==='X'?MOM:DAD,j>1?'pop':'')).join('')}<br>${sx==='X'?'X (ขาดไป 1)':sx}</span>`;
    $('#kaV').innerHTML=h;$('#kaO').innerHTML=`<p class="big">${n==='ปกติ'?'คาริโอไทป์ปกติ':n==='XYY'?'กลุ่มอาการ XYY':n+' syndrome'}</p><p><b>${f}</b></p><p>${w}</p><p>${sym}</p>`},1);
  $('#wmP').innerHTML=scene('0 0 360 200',`<path d="M30 60 A130 130 0 0 0 290 60Z" fill="#3b7d0e" stroke="${K}" stroke-width="3"/><path d="M44 60 A116 116 0 0 0 276 60Z" fill="#e8f5d0"/><path d="M54 60 A106 106 0 0 0 266 60Z" fill="#f0525a"/><path d="M24 60 H296" stroke="${K}" stroke-width="3"/><g transform="translate(320 110)">${[DAD,MOM,'#e0a21a'].map((c,i)=>`<g transform="translate(${(i-1)*18} 0)">${chroma(24,30,c,false,11)}</g>`).join('')}</g>${tx(320,170,'3n','font-size="20"')}`,'แตงโมไร้เมล็ด มีโครโมโซมสามชุด');
}

/* ---------- summary ---------- */
$('#sumR').innerHTML=[['3 : 1','Pp × Pp ฟีโนไทป์ ยีนคู่เดียว เด่นสมบูรณ์'],['1 : 2 : 1','จีโนไทป์ของ Pp × Pp หรือฟีโนไทป์เมื่อเด่นไม่สมบูรณ์'],['1 : 1','ผสมทดสอบ Pp × pp'],['9 : 3 : 3 : 1','RrYy × RrYy สองลักษณะ อิสระต่อกัน'],['1 : 1 : 1 : 1','RrYy × rryy ผสมทดสอบสองลักษณะ'],['1 : 6 : 15 : 20 : 15 : 6 : 1','พอลิยีน 3 คู่ รุ่น F<sub>2</sub>'],['2<sup>n</sup>','จำนวนแบบเซลล์สืบพันธุ์ (n = คู่ที่เป็นพันธุ์ผสม) หรือจำนวนโมเลกุล DNA หลังจำลอง n รอบ'],['46 / 23','โครโมโซมในเซลล์ร่างกาย / เซลล์สืบพันธุ์ของคน'],['2 กับ 3','พันธะไฮโดรเจนของ A–T กับ G–C'],['20, 34, 3.4 Å','กว้าง, 1 รอบ, ระยะห่างคู่เบส']].map(r=>`<tr><td style="white-space:nowrap">${r[0]}</td><td>${r[1]}</td></tr>`).join('');
$('#sumK').innerHTML=[['ผสมกับ tester','Homozygous recessive หาจีโนไทป์'],['ชมพูจากแดงกับขาว','เด่นไม่สมบูรณ์'],['AB','เด่นร่วม'],['I<sup>A</sup> I<sup>B</sup> i','มัลติเปิลแอลลีล'],['ไล่ระดับ โค้งระฆัง','พอลิยีน แปรผันต่อเนื่อง'],['ตาบอดสี ฮีโมฟีเลีย','ยีนด้อยบน X'],['ขนที่ใบหู','ยีนบน Y ชายเท่านั้น'],['ศีรษะล้าน','ขึ้นกับอิทธิพลเพศ'],['น้ำนม หนวด หางไก่','จำกัดเพศ'],['กริฟฟิท / แอเวอรี','พบว่ามีสารถ่ายทอด / สรุปว่าเป็น DNA'],['ฮิสโตน','โปรตีนประจุบวกที่ DNA พัน'],['Okazaki','ท่อนสั้นบน lagging strand'],['AUG / UAA UAG UGA','เริ่ม (Met) / หยุด'],['แอนติโคดอน','อยู่บน tRNA'],['Frameshift','เบสเพิ่มหรือหาย'],['นอนดิสจังชัน','โครโมโซมไม่แยก ทำให้จำนวนผิด'],['21 / 18 / 13','Down / Edwards / Patau'],['X / XXY / 5 ขาด','Turner / Klinefelter / Cri du chat']].map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('');
$('#errs').innerHTML=['หัวข้อ “เฮเทอโรไซกัส (Homozygous)” ที่ถูกคือ <b>Heterozygous</b>','I<sup>A</sup>i และ I<sup>B</sup>i ถูกเรียกว่าฮอมอไซกัสรีเซสซีฟ ที่ถูกคือ <b>เฮเทอโรไซกัส</b>','พอลิยีนให้การแปรผัน <b>ต่อเนื่อง</b> (หน้า 30 พิมพ์ว่าไม่ต่อเนื่อง)','ตอนถอดรหัส A บน DNA จับกับ <b>U</b> ไม่ใช่ T','Missense ในสไลด์เขียน CCG เป็น TCA แต่ผลเป็นเซรีน จึงต้องเป็น <b>TCG</b>','<b>Sickle</b> cell anemia ไม่ใช่ single cell','Cri du chat สไลด์บอกว่าชายมากกว่าหญิง 2 : 1 ข้อมูลทั่วไปพบว่าหญิงมากกว่าเล็กน้อย ผมจึงไม่ใส่ตัวเลขนี้ ถ้าครูเน้น ให้ยึดตามครู'].map(e=>`<li>${e}</li>`).join('');
