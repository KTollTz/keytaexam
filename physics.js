'use strict';
/* Formulas, pictures and playthings of the physics page.
   Worked problems are in physics-work.js, questions in physics-quiz.js, the engine in course.js.
   Colour means the same thing everywhere: red force, blue speed, purple height, green spring, yellow work. */
const K='#1d1b16',RED='#dd2f26',BLU='#1c74dd',PUR='#8446c9',GRN='#0f8a57',YEL='#ffcc1f',PLT='#fffaea';
const WOD='#e9bd7d',SKN='#f1c093',PNT='#8a8168',GND='#e9deb4',STE='#cfccc0';

/* ---------- formulas ----------
   M('E_k = ½mv^2') gives html.  ^x ^{..} power, _x _{..} foot, √{..} root, #{a}{b} fraction, "จูล" upright unit */
const VC={F:'vf',f:'vf',v:'vv',u:'vv',h:'vh',k:'vk',x:'vk',W:'vw',I:'vw'};
const M=src=>{
  const s=src.trim();let i=0;
  const ch=c=>c==='-'?'−':c==='<'?'&lt;':c==='>'?'&gt;':/[A-Za-zθ]/.test(c)?`<i${VC[c]?` class="${VC[c]}"`:''}>${c}</i>`:c;
  const grp=()=>{
    if(s[i]==='{'){i++;const h=seq('}');i++;return h}
    const m=/^(-?\d+(\.\d+)?|.)/.exec(s.slice(i))[0];i+=m.length;return [...m].map(ch).join('')};
  const seq=end=>{
    let h='';
    while(i<s.length&&s[i]!==end){
      const c=s[i],r=s.slice(i);let m;
      if(c==='"'){const e=s.indexOf('"',i+1);h+=`<span class="un">${s.slice(i+1,e)}</span>`;i=e+1}
      else if(m=/^E_(k|p|\{ps\})/.exec(r)){h+=`<span class="${{k:'vv',p:'vh'}[m[1]]||'vk'}"><i>E</i><sub>${m[1].replace(/[{}]/g,'')}</sub></span>`;i+=m[0].length}
      else if(m=/^(cos|sin|Eff|M\.A\.)/.exec(r)){h+=m[0];i+=m[0].length;if(s[i]===' '&&/^(cos|sin)/.test(m[0])){h+='&nbsp;';i++}}
      else if(c==='^'){i++;h+=`<sup>${grp()}</sup>`}
      else if(c==='_'){i++;h+=`<sub>${grp()}</sub>`}
      else if(c==='#'){i++;const a=grp();h+=`<span class="fr"><span>${a}</span><span>${grp()}</span></span>`}
      else if(c==='√'){i++;h+=`<span class="rt"><svg viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.6 12.5 L3 11 L6 19.4 L10 .6" vector-effect="non-scaling-stroke"/></svg><span>${grp()}</span></span>`}
      else{i++;h+=ch(c)}
    }
    return h};
  return seq()};
/* short formulas stay on one line, and a number never parts from its unit */
const T=t=>t.replace(/\$([^$]+)\$/g,(_,f)=>`<span class="m${f.length<23?' nb':''}">${M(f)}</span>`)
  .replace(/(\d) (?=เท่า|จูล|นิวตัน|เมตร|เซนติเมตร|กิโลกรัม|กรัม|วินาที|มิลลิวินาที|วัตต์|แรงม้า|ข้อ|ครั้ง|ส่วน|องศา|อย่าง|ดวง|ซม\.|กก\.|ม\.\/วิ|กม\.)/g,'$1\u00a0').replace(/(ใส่|เป็น|คูณ|หาร|เอา|เหลือ|คือ) (?=\d)/g,'$1\u00a0');
{const m=$('main');m.innerHTML=T(m.innerHTML)}
/* Thai has no spaces between words, and browsers do not know some of the words used here: they would break
   a line inside จูล or นิวตัน. Mark where these words begin and end. Longer words come first. */
const KEEP=/ถุงลมนิรภัย|ไร้แรงเสียดทาน|เริ่มจากหยุดนิ่ง|รถมอเตอร์ไซค์|เครื่องคิดเลข|สมเหตุสมผล|ความสัมพันธ์|มิลลิวินาที|มอเตอร์ไซค์|นักกายกรรม|แรงเสียดทาน|(?:มาก|น้อย|สูง|สั้น)?ที่สุด|ไม่อย่างนั้น|ยกกำลังสอง|เครื่องบิน|กระดานหก|รถบรรทุก|แนวตั้งฉาก|ทางเดียวกัน|กำลังสอง|เสียดทาน|ต่อวินาที|ตะวันออก|ตะวันตก|กม\.\/ชม\.|ความร้อน|ความแข็ง|ความต่าง|ค่าคงตัว|หยุดพอดี|พื้นเอียง|แนวระดับ|ลูกกอล์ฟ|เกิดขึ้น|ครึ่งเดียว|เริ่มต้น|ภายหลัง|เส้นนอน|ระยะทาง|ของเล่น|ตรงกลาง|ชนาธิป|กันน็อก|กระเป๋า|กระโดด|ดีดกลับ|เสาเข็ม|ช่องว่าง|ข้างหน้า|ข้างล่าง|ยกกำลัง|แรงลัพธ์|ก้อนหิน|ลูกตุ้ม|ต่างกัน|เท่ากัน|เท่าเดิม|ความสูง|ความลึก|ตั้งฉาก|น้ำหนัก|แนวราบ|แนวดิ่ง|แนวนอน|แนวแกน|แนวตั้ง|พื้นราบ|แรงต้าน|แรงฝืด|แรงดึง|แรงผลัก|แรงม้า|แรงดล|แรงยก|ต่อเมตร|ทางขวา|ทางซ้าย|ทางเดิม|ข้างบน|ท้ายบท|ตัดทอน|คำตอบ|ตัวเลข|แปลว่า|หายไป|สวนทาง|นิวตัน|ลูกศร|รถบั๊ม|ทุกรอบ|สเก็ต|สปริง|การดล|โปเต้|ม\.\/วิ|จงหา|ทีละ|เช็ก|กลับ|กลาย|บวก|จูล/g;
/* headings break only at a space, unless one phrase is very long */
const PHRASE=new RegExp('(?<![^ ])[^ ]{2,20}(?: ๆ)?(?![^ ])|'+KEEP.source,'g');
const keep=root=>{
  const re=n=>n.parentElement.closest('h2,h3,.big')?PHRASE:KEEP;
  if(root.closest('svg,.nb')) return;
  const L=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),gap=(f,c)=>{if(/[ก-๎]/.test(c||'')) f.append(document.createElement('wbr'))};
  while(w.nextNode()){const n=w.currentNode;if(n.data.search(re(n))>=0&&!n.parentElement.closest('svg,.nb')&&!/flex|grid/.test(getComputedStyle(n.parentElement).display)) L.push(n)}
  L.forEach(n=>{const f=document.createDocumentFragment(),s=n.data;let p=0;
    for(const m of s.matchAll(re(n))){f.append(s.slice(p,m.index));gap(f,s[m.index-1]);
      const e=document.createElement('span');e.className='nb';e.textContent=m[0];f.append(e);p=m.index+m[0].length;gap(f,s[p])}
    f.append(s.slice(p));n.replaceWith(f)})};
keep(document.body);
new MutationObserver(r=>new Set(r.map(m=>m.target)).forEach(t=>{if(t.isConnected) keep(t)})).observe(document.body,{childList:true,subtree:true});

/* formula card: [letter, colour, Thai name, unit] or an operator */
const fm=(id,ps,say)=>{$('#f-'+id).innerHTML=`<div class="fm">${ps.map(p=>p==='|'?'<span class="brk"></span>':typeof p==='string'?`<span class="op">${p}</span>`:`<div class="fk ${p[1]}"><b><span class="m">${M(p[0])}</span></b><span>${p[2]}</span>${p[3]?`<small>${p[3]}</small>`:''}</div>`).join('')}</div><p class="say">${T(say)}</p>`};
const num=(v,d=2)=>(Math.abs(v)<1e-9?0:v).toLocaleString('en-US',{maximumFractionDigits:d}).replace('-','−');

/* ---------- drawing ---------- */
const r1=v=>+(+v).toFixed(1),rad=Math.PI/180;
const tx=(x,y,t,fs=16,c=K,a='middle',o='')=>`<text x="${r1(x)}" y="${r1(y)}" font-size="${fs}" style="fill:${c}" text-anchor="${a}" ${o}>${t}</text>`;
/* same, with a rim in the plate colour so it can sit on top of lines */
const hx=(x,y,t,fs=16,c=K,a='middle')=>tx(x,y,t,fs,c,a,`stroke="${PLT}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"`);
const pa=(d,f='none',s=K,w=3,o='')=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" ${o}/>`;
const box=(x,y,w,h,f,r=0,o='')=>`<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${f}" stroke="${K}" stroke-width="3" ${o}/>`;
const ci=(x,y,r,f,w=3,o='')=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${f}" stroke="${K}" stroke-width="${w}" ${o}/>`;
const gr=(x,y,a,s=1,o='')=>`<g transform="translate(${r1(x)} ${r1(y)})${s===1?'':` scale(${s})`}" ${o}>${a}</g>`;
const mv=(cls,vars,a)=>`<g class="${cls}" style="${vars}">${a}</g>`;
const arr=(x1,y1,x2,y2,c=RED,w=7)=>{
  const L=Math.hypot(x2-x1,y2-y1);if(L<4) return '';
  const a=Math.atan2(y2-y1,x2-x1),q=Math.min(16,L*.7),bx=x2-q*Math.cos(a),by=y2-q*Math.sin(a),nx=-Math.sin(a)*q*.62,ny=Math.cos(a)*q*.62;
  return pa(`M${r1(x1)} ${r1(y1)}L${r1(bx)} ${r1(by)}`,'none',c,w)+pa(`M${r1(x2)} ${r1(y2)}L${r1(bx+nx)} ${r1(by+ny)}L${r1(bx-nx)} ${r1(by-ny)}Z`,c,c,2)};
const dim=(x1,y1,x2,y2,t,c=K,dx=0,dy=0,a='middle')=>{
  const f=y1===y2;[x1,y1,x2,y2]=[x1,y1,x2,y2].map(r1);
  return pa(f?`M${x1} ${y1}H${x2}M${x1} ${y1-7}v14M${x2} ${y1-7}v14`:`M${x1} ${y1}V${y2}M${x1-7} ${y1}h14M${x1-7} ${y2}h14`,'none',c,2.5)+hx((x1+x2)/2+dx,(y1+y2)/2+dy+(f?-9:6),t,16,c,a)};
/* ground: 'rough' has teeth, 'slick' has shine */
const gnd=(y,k='',x=0,w=380,h=40)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${GND}"/>`+pa(`M${x} ${y}`+(k==='rough'?times(Math.floor(w/12),()=>'l3 -4l3 4h6'):`h${w}`))+(k==='slick'?pa(times(Math.floor(w/90),i=>`M${x+30+i*90} ${y+11}h26m9 0h7`),'none','#fff',4):'');
const crate=(x,y,w=56,h=46,t='',fs=16)=>box(x-w/2,y-h,w,h,WOD,4)+(t?tx(x,y-h/2+6,t,fs):pa(`M${r1(x-w/2+3)} ${r1(y-h*.66)}h${w-6}M${r1(x-w/2+3)} ${r1(y-h*.33)}h${w-6}`,'none',K,1.5,'opacity=".45"'));
const ball=(x,y,r=13)=>{const p=k=>times(5,i=>{const a=(72*i-90)*rad;return (i?'L':'M')+r1(x+Math.cos(a)*r*k)+' '+r1(y+Math.sin(a)*r*k)});
  return ci(x,y,r,'#fff')+pa(p(.4)+'Z',K,K,1)+pa(times(5,i=>{const a=(72*i-90)*rad;return `M${r1(x+Math.cos(a)*r*.4)} ${r1(y+Math.sin(a)*r*.4)}L${r1(x+Math.cos(a)*r*.9)} ${r1(y+Math.sin(a)*r*.9)}`}),'none',K,2)};
const wallv=(x,y1,y2,w=26)=>box(x,y1,w,y2-y1,'#dcb99a')+pa(times(Math.floor((y2-y1-4)/14),i=>`M${x} ${r1(y1+14*(i+1))}h${w}`)+times(Math.floor((y2-y1)/14),i=>`M${x+(i%2?8:18)} ${r1(y1+14*i)}v14`),'none',K,1.5,'opacity=".5"');
const sprD=(x1,y1,x2,y2,n=8,a=10)=>{const L=Math.hypot(x2-x1,y2-y1)||1,p=(x2-x1)/L,q=(y2-y1)/L,e=Math.min(9,L*.1);let d=`M${r1(x1)} ${r1(y1)}L${r1(x1+p*e)} ${r1(y1+q*e)}`;
  for(let i=0;i<n;i++){const t=e+(L-2*e)*(i+.5)/n,s=i%2?-a:a;d+=`L${r1(x1+p*t-q*s)} ${r1(y1+q*t+p*s)}`}return d+`L${r1(x2-p*e)} ${r1(y2-q*e)}L${r1(x2)} ${r1(y2)}`};
const spr=(...a)=>pa(sprD(...a),'none',K,8.5)+pa(sprD(...a),'none','#35c98c',4);

/* a jointed person. angles: 0 hangs down, 90 points the way they face, 180 is up. gives .h and .b, where the hands are */
const limb=(x,y,q,l)=>{let d=`M${r1(x)} ${r1(y)}`;q.forEach((a,i)=>{x+=Math.sin(a*rad)*l[i];y+=Math.cos(a*rad)*l[i];d+=`L${r1(x)} ${r1(y)}`});return {d,x,y}};
const two=(d,w,c)=>pa(d,'none',K,w+5)+pa(d,'none',c,w);
const per=(x,y,{f=1,s=.85,lean=0,a=[25,45],b=[-20,10],l=[12,-4],r=[-12,-14],walk=0,hip=44,top='#fff'}={})=>{
  const n=Math.sin(lean*rad),c=Math.cos(lean*rad),sx=n*28,sy=-hip-c*28,px=sx+n*19+2,py=sy-c*19;
  const leg=(q,k)=>`<g transform="translate(0 ${-hip})"><g class="${walk?k:''}">${two(limb(0,0,q,[19,19]).d+'h7',8,PNT)}</g></g>`;
  const A=limb(sx,sy+3,a,[17,16]),B=limb(sx,sy+3,b,[17,16]);
  return Object.assign(new String(`<g transform="translate(${r1(x)} ${r1(y)}) scale(${f*s} ${s})">${two(B.d,6,SKN)}${leg(r,'lg2')}${leg(l,'lg1')}${two(`M0 ${-hip}L${r1(sx)} ${r1(sy)}`,15,top)}${ci(px,py,11,SKN)}${pa(`M${r1(px-11.5)} ${r1(py+2)}A11.5 11.5 0 0 1 ${r1(px+9.5)} ${r1(py-6.5)}Q${r1(px+1)} ${r1(py-3)} ${r1(px-4)} ${r1(py+2)}Z`,K,K,1)}${ci(px+5.5,py+1,1.4,K,0)}${two(A.d,6,SKN)}</g>`),{h:[x+f*s*A.x,y+s*A.y],b:[x+f*s*B.x,y+s*B.y]})};

const wheel=(x,y,r)=>gr(x,y,`<g class="whl">${ci(0,0,r,K)+ci(0,0,r*.48,'#fff',0)+pa(`M${-r*.45} 0h${r*.9}M0 ${-r*.45}v${r*.9}`,'none',K,1.8)}</g>`);
const truck=(x,y,s=1,t='')=>gr(x,y,box(-10,-60,80,46,'#fff',4)+pa('M70 -48h18l16 19v15h-34z',STE)+pa('M76 -42h10l10 13h-20z','#fff',K,2)+pa('M-12 -14h118','none',K,5)+wheel(20,-10,10)+wheel(86,-10,10)+(t?tx(30,-31,t,15):''),s);
const car=(x,y,s=1,c=STE,f=1)=>`<g transform="translate(${r1(x)} ${r1(y)}) scale(${s*f} ${s})">`+pa('M3 -10v-11q0 -6 9 -8l12 -2 12 -13q3 -4 9 -4h17q6 0 10 5l9 12 7 2q8 2 8 9v10z',c)+pa('M31 -31l8 -8q2 -3 6 -3h5v11zM56 -31v-11h5q5 0 8 4l5 7z','#fff',K,2)+wheel(24,-9,9)+wheel(76,-9,9)+'</g>';
const moto=(x,y,s=1)=>gr(x,y,wheel(13,-13,13)+wheel(72,-13,13)+pa('M13 -13L30 -32H56L72 -13M30 -32L44 -13H28M56 -32L52 -42H60','none',K,5)+pa('M24 -35h22q4 -7 12 -5l-4 10q-14 4 -30 0z',STE)+per(34,-6,{s:.8,lean:32,a:[58,70],b:[52,66],l:[78,8],r:[70,4],hip:38}),s);
/* bumper car, driver included; x is the middle */
const bump=(x,y,c='#fff',f=1,s=1)=>`<g transform="translate(${r1(x)} ${r1(y)}) scale(${f*s} ${s})">`+pa('M-25 -30V-74','none',K,3)+ci(-6,-52,10,SKN)+pa('M-17.5 -51A11 11 0 0 1 4 -56Q-6 -54 -10 -49Z',K,K,1)+ci(0,-51,1.4,K,0)+two('M-7 -38V-24',14,'#fff')+two('M-6 -34L10 -30',5,SKN)+pa('M-29 -15q-3 -19 9 -21h6q3 10 14 10h14q15 2 17 11z',c)+box(-36,-17,72,14,K,7)+'</g>';

/* force graph: pts in real units, area under it painted yellow */
const gra=({x0=48,y0=180,w=270,h=140,xm,ym,xt=[],yt=[],pts,xl,yl,area=1})=>{
  const X=v=>x0+v/xm*w,Y=v=>y0-v/ym*h,d=pts.map((p,i)=>(i?'L':'M')+r1(X(p[0]))+' '+r1(Y(p[1]))).join('');
  return {X,Y,art:(area?`<path class="wipe" style="transform-origin:${x0}px 0" d="${d}L${r1(X(pts[pts.length-1][0]))} ${y0}L${r1(X(pts[0][0]))} ${y0}Z" fill="${YEL}"/>`:'')
    +xt.map(v=>pa(`M${r1(X(v))} ${y0-4}v8`,'none',K,2)+tx(X(v),y0+20,num(v,3),15)).join('')+yt.map(v=>pa(`M${x0-4} ${r1(Y(v))}h8`,'none',K,2)+tx(x0-9,Y(v)+5,num(v),15,K,'end')).join('')
    +pa(`M${x0} ${y0-h-14}V${y0}H${x0+w+22}`,'none',K,3)+pa(d,'none',RED,5)+hx(x0-6,y0-h-22,yl,15,RED,'start')+tx(x0+w+24,y0+42,xl,15,K,'end')}};

/* ---------- playthings: small helpers ---------- */
const live=(sel,vb,art,label)=>{const b=$(sel);b.innerHTML=scene(vb,art,label);watch(b);return $('.scene',b)};
const slide=(id,f)=>{const r=$(id),g=()=>f(+r.value);r.addEventListener('input',g);g();return g};
const tween=(ms,f,done)=>{if(reduce){f(1);if(done) done();return()=>{}}
  let t0=0,id;const go=t=>{t0=t0||t;const p=Math.min(1,(t-t0)/ms);f(p);if(p<1) id=requestAnimationFrame(go);else if(done) done()};id=requestAnimationFrame(go);return()=>cancelAnimationFrame(id)};
const say=(id,h)=>{$(id).innerHTML=T(h)};
/* one bar split by where the energy sits */
const ebar=(x,y,w,h,parts,tot)=>{let p=x;return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ded7bf"/>`+parts.map(([v,c,t])=>{const z=Math.max(0,v/tot*w),o=`<rect x="${r1(p)}" y="${y}" width="${r1(z)}" height="${h}" fill="${c}"/>`+(z>t.length*7+12?tx(p+z/2,y+h/2+6,t,16,c===YEL?K:'#fff'):'');p+=z;return o}).join('')+`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${K}" stroke-width="3"/>`};

/* ---------- opening: the skate track ---------- */
{
  const P=$('#park'),C=[[0,8],[.34,0],[.56,3],[.76,0],[1,8]],G=10,uB=.56,out=$('#pkO');
  const seg=['bh','bv','bq'].map(c=>$('#bank .'+c)),tag=seg.map(s=>$('b',s));let wid=[0,0,0];
  const pc=u=>{const i=Math.max(1,C.findIndex(c=>u<=c[0]));return [C[i-1],C[i]]};
  const h=u=>{const [[a,p],[b,q]]=pc(u);return p+(q-p)*(1-Math.cos(Math.PI*(u-a)/(b-a)))/2};
  const dh=u=>{const [[a,p],[b,q]]=pc(u);return (q-p)/2*Math.PI/(b-a)*Math.sin(Math.PI*(u-a)/(b-a))};
  const at=(H,a,b)=>{const s=h(a)>H;for(let i=0;i<40;i++){const m=(a+b)/2;if((h(m)>H)===s) a=m;else b=m}return (a+b)/2};
  const uA=at(7,0,.34),uZ=at(7,.76,1);
  let W=0,H,S,y0,L,z,u=uA,v=0,q=0,E=7,mu=0,dir=1,held=0,run=0,vis=1,raf=0,t0=0,tt=0,el={};
  const Y=u=>y0-h(u)*S;
  const draw=()=>{
    W=P.clientWidth;H=P.clientHeight;const big=W>=700;z=big?.8:.66;y0=H-(big?44:34);S=(y0-(big?100:84))/7;L=W/S;
    let d=`M-6 ${r1(Y(0))}H0`;for(let i=1;i<C.length;i++){const a=C[i-1][0],b=C[i][0],k=.3642*(b-a);d+='C'+[a+k,a,b-k,b,b,b].map((n,j)=>r1(j%2?Y(n):n*W)).join(' ')}d+=`H${W+6}`;
    const bx=uB*W,by=Y(uB),fs=big?19:16,RIM='stroke="#fff4c9" stroke-width="9" stroke-linejoin="round" paint-order="stroke"';
    P.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="รางสเก็ต จุดเริ่ม A สูง 7 เมตร เนิน B สูง 3 เมตร"><path d="${d}V${H}H-6Z" fill="#fff4c9"/><path id="hl" stroke="${PUR}" stroke-width="4" stroke-dasharray="2 9" fill="none"/>
      <path d="${d}" fill="none" stroke="${K}" stroke-width="7"/>${tx(uA*W,Y(uA)+36,'A',22,K,'middle',RIM)}${tx(bx,by+(big?40:62),'B สูง 3 เมตร',fs,K,'middle',RIM)}<g id="bs"></g>
      ${tx(W/2,big?50:34,'','20',K,'middle','id="r1"')}${tx(W/2,big?86:62,'','20',K,'middle','id="r2"')}<g id="va"></g>
      <g id="rd" tabindex="0" role="slider" aria-label="คนเล่นสเก็ต ลูกศรซ้ายขวาเพื่อเลื่อน กด Enter เพื่อปล่อย" aria-valuemin="0" aria-valuemax="7"><circle class="ring" cy="${-46*z}" r="${58*z}" fill="none" stroke="${BLU}" stroke-width="4" opacity="0"/><circle cy="${-46*z}" r="${60*z}" fill="transparent"/><g id="sk">${per(-2,-9,{s:1,lean:14,a:[78,64],b:[-74,-58],l:[52,-26],r:[8,-44],hip:36})+pa('M-27 -13q4 5 10 5h34q6 0 10 -5','none',K,5)+ci(-13,-4,4,'#fff',2.5)+ci(13,-4,4,'#fff',2.5)}</g></g></svg>`;
    ['hl','bs','r1','r2','va','rd','sk'].forEach(i=>{el[i]=$('#'+i,P)});
    [el.r1,el.r2].forEach(e=>e.setAttribute('font-size',big?30:W<380?18:21));el.r1.style.fill='#5a1ea3';el.r2.style.fill='#0c4a9e';
    wid=tag.map(b=>b.offsetWidth);
    const rd=el.rd;rd.addEventListener('keydown',e=>{const k={ArrowLeft:-.02,ArrowRight:.02}[e.key];
      if(k){e.preventDefault();put(u+k)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();drop()}})};
  const paint=t=>{
    const x=u*W,y=Y(u),a=Math.atan(-dh(u)*S/W),H0=h(u),ek=Math.max(0,E-q-H0);
    el.rd.setAttribute('transform',`translate(${r1(x)} ${r1(y-3)}) rotate(${r1(a/rad)})`);el.sk.setAttribute('transform',`scale(${dir*z} ${z})`);
    el.hl.setAttribute('d',H0>.25?`M${r1(x)} ${r1(y+8)}V${r1(y0)}`:'');
    const n=52*z,cx=x+Math.sin(a)*n+Math.cos(a)*dir*34*z,cy=y-Math.cos(a)*n+Math.sin(a)*dir*34*z,l=Math.abs(v)*(W<700?5:7);
    el.va.innerHTML=l>8?arr(cx,cy,cx+Math.cos(a)*dir*l,cy+Math.sin(a)*dir*l,BLU,8):'';
    [H0,ek,q].forEach((p,i)=>{const w=p/7*W;seg[i].style.width=r1(w)+'px';tag[i].style.visibility=w>wid[i]+4?'':'hidden'});
    if(!t||t-tt>110){tt=t||0;el.r1.textContent=`สูง ${H0.toFixed(1)} เมตร`;el.r2.textContent=`เร็ว ${Math.abs(v).toFixed(1)} เมตร/วินาที`;el.rd.setAttribute('aria-valuenow',r1(H0));el.rd.setAttribute('aria-valuetext',`สูง ${H0.toFixed(1)} เมตร`)}};
  const told=()=>{const s=held?`อยู่สูง ${h(u).toFixed(1)} เมตร ยังไม่ขยับ พลังงานทั้งหมดอยู่ที่ความสูง ปล่อยมือได้เลย`
    :!run?(q?'หยุดแล้ว แต่พลังงานไม่ได้หายไปไหน มันกลายเป็นความร้อนที่ล้อกับพื้นหมด':'ลากคนเล่นสเก็ตไปวางตรงไหนของรางก็ได้ แล้วปล่อยมือ')
    :Math.abs(dh(u))<.4&&!v?'ตรงนี้พื้นราบพอดี เลยไม่ไหลไปไหน ลองวางให้สูงขึ้นอีกหน่อย'
    :mu?'พื้นฝืด พลังงานค่อย ๆ กลายเป็นความร้อน (แท่งแดง) เลยขึ้นได้เตี้ยลงทุกรอบ'
    :E<3?'ปล่อยจากที่ต่ำกว่าเนิน B พลังงานไม่พอข้าม เลยแกว่งอยู่ในหลุมเดียว'
    :'ตอนลง แท่งม่วงหดไปเป็นแท่งฟ้า ตอนขึ้นก็กลับกัน แต่รวมกันแล้วยาวเท่าเดิมตลอด';if(out.textContent!==s) out.textContent=s};
  const move=dt=>{const n=Math.max(1,Math.ceil(dt/.004)),d=dt/n;
    for(let i=0;i<n;i++){
      const s=dh(u)/L,c=1/Math.hypot(1,s),pull=-G*s*c,rub=mu*G*c;
      if(!v&&Math.abs(pull)<=rub){run=0;q=E-h(u);told();return}
      let w=v+(pull-(v?Math.sign(v):Math.sign(pull))*rub)*d;
      if(v&&w*v<0&&Math.abs(pull)<=rub) w=0;
      const dx=(v+w)/2*c*d,o=u;u=Math.min(1,Math.max(0,u+dx/L));q+=mu*Math.abs(dx);v=w;
      const k=E-q-h(u);if(v&&k>.02) v=Math.sign(v)*Math.sqrt(2*G*k);
      if((o-uB)*(u-uB)<=0&&o!==u) el.bs.innerHTML=tx(uB*W,Y(uB)+(W>=700?66:52),`ผ่านด้วยความเร็ว ${Math.abs(v).toFixed(1)}`,W>=700?18:15,'#0c4a9e');
    }
    if(Math.abs(v)>.05) dir=Math.sign(v)};
  const frame=t=>{raf=0;if(!run||!vis) return;const dt=Math.min(.034,Math.max(0,(t-t0)/1000));t0=t;move(dt);paint(t);if(run) raf=requestAnimationFrame(frame)};
  const go=()=>{if(!raf&&run&&vis){t0=performance.now();raf=requestAnimationFrame(frame)}};
  const drop=()=>{held=0;v=q=0;E=h(u);run=1;el.bs.innerHTML='';paint();told();go()};
  const put=n=>{held=1;run=0;v=q=0;u=Math.min(uZ,Math.max(uA,n));E=h(u);if(Math.abs(dh(u))>.4) dir=-Math.sign(dh(u));el.bs.innerHTML='';paint();told()};
  const px=e=>{const r=P.getBoundingClientRect();return (e.clientX-r.left)/r.width};
  P.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&!e.target.closest('#rd')) return;e.preventDefault();P.setPointerCapture(e.pointerId);el.rd.focus({preventScroll:true});put(px(e))});
  P.addEventListener('pointermove',e=>{if(held&&P.hasPointerCapture(e.pointerId)) put(px(e))});
  ['pointerup','pointercancel'].forEach(n=>P.addEventListener(n,()=>{if(held) drop()}));
  $('#pkB').addEventListener('click',()=>{u=uA;dir=1;drop()});
  draw();paint();
  chips($('#pkC'),['พื้นลื่น','พื้นฝืด'],i=>{mu=i?2/L:0;told();go()});
  if('ResizeObserver' in window) new ResizeObserver(()=>{if(P.clientWidth!==W){draw();if(mu) mu=2/L;paint()}}).observe(P);
  if('IntersectionObserver' in window) new IntersectionObserver(es=>{vis=es[0].isIntersecting;go()}).observe(P);
  if(document.fonts) document.fonts.ready.then(()=>{wid=tag.map(b=>b.offsetWidth);paint()});
  if(!reduce) setTimeout(()=>{if(!held&&!run) drop()},1100);
}

/* ---------- 1 letters and units ---------- */
Sorter('#unS',{bins:[['แรง','นิวตัน (N)'],['มวล','กิโลกรัม, กรัม'],['ระยะทาง','เมตร, เซนติเมตร'],['ความเร็ว','เมตรต่อวินาที, กม./ชม.'],['เวลา','วินาที, นาที'],['งานหรือพลังงาน','จูล (J)']],items:[
  ['50 นิวตัน',0,'นิวตันเป็นหน่วยของแรงเสมอ'],['2,000 กิโลกรัม',1,'กิโลกรัมคือมวล'],['10 เซนติเมตร',2,'เซนติเมตรคือระยะ ก่อนใช้ต้องแปลงเป็น 0.1 เมตร'],
  ['65 กม./ชม.',3,'บอกว่าในหนึ่งชั่วโมงไปได้ไกลแค่ไหน คือความเร็ว'],['25 วินาที',4,'วินาทีคือเวลา'],['500 จูล',5,'จูลใช้กับงานและพลังงานทุกแบบ'],
  ['200 กรัม',1,'กรัมคือมวล ก่อนใช้ต้องแปลงเป็น 0.2 กิโลกรัม'],['หนัก 750 นิวตัน',0,'ถึงจะมีคำว่าหนัก แต่หน่วยเป็นนิวตัน จึงเป็นแรง (น้ำหนักคือแรงที่โลกดึง)'],
  ['16 เมตรต่อวินาที',3,'หน่วยมีทั้งระยะและเวลา คือความเร็ว'],['0.03 วินาที',4,'สั้นแค่ไหนก็ยังเป็นเวลา'],['สูง 12 เมตร',2,'ความสูงก็คือระยะ แค่วัดในแนวตั้ง'],['2.5 จูล',5,'จูลใช้กับงานและพลังงานทุกแบบ']]});
{
  const V=[
    {n:'ซม. → เมตร',r:[5,100,5,10],u:'เซนติเมตร',f:v=>`$${v} ÷ 100 = ${v/100}$ เมตร`,p:'1 เมตรมี 100 เซนติเมตร จึงเอา 100 ไปหาร',a:v=>box(40,84,300,36,WOD,3)+pa(times(9,i=>`M${70+30*i} 84v14`)+times(10,i=>`M${55+30*i} 84v8`),'none',K,2)+tx(190,144,'ไม้เมตร ยาว 1 เมตรพอดี')+dim(40,60,40+3*v,60,'',K)+hx(Math.max(78,40+1.5*v),40,v+' ซม.',19)},
    {n:'กรัม → กก.',r:[50,1000,50,200],u:'กรัม',f:v=>`$${num(v)} ÷ 1,000 = ${v/1000}$ กิโลกรัม`,p:'1 กิโลกรัมมี 1,000 กรัม จึงเอา 1,000 ไปหาร',a:v=>`<rect x="66" y="${142-v*.112}" width="118" height="${v*.112}" fill="${WOD}"/>`+pa('M64 20q6 60 0 124h122q-6 -64 0 -124','none')+pa('M56 20h138')+pa('M196 30h14','none',K,2)+tx(216,36,'เต็มถุง 1 กก.',16,K,'start')+pa(`M196 ${142-v*.112}h14`,'none',K,2)+(v<900?tx(216,148-v*.112,num(v)+' กรัม',19,K,'start'):'')},
    {n:'กม./ชม. → เมตรต่อวินาที',r:[9,120,1,90],u:'กิโลเมตรต่อชั่วโมง',f:v=>`$${v} × #{5}{18} ${v%18?'≈':'='} ${num(v*5/18)}$ เมตรต่อวินาที`,p:'1 กม. = 1,000 เมตร และ 1 ชม. = 3,600 วินาที เอา 1,000 หาร 3,600 แล้วตัดทอน เหลือ $#{5}{18}$',a:v=>gnd(104,'',0,380,16)+pa(times(8,i=>`M${66+42*i} 104v8`),'none',K,2)+times(8,i=>tx(66+42*i,138,5*i,15))+tx(190,162,'ระยะที่ไปได้ใน 1 วินาที (เมตร)',15)+mv('one',`--x:${r1(v*5/18*8.4)}px`,car(9,104,.57))+hx(190,34,`1 วินาที ไปได้ ${num(v*5/18,1)} เมตร`,19,BLU)},
    {n:'มิลลิวินาที → วินาที',r:[2,500,2,20],u:'มิลลิวินาที',f:v=>`$${v} ÷ 1,000 = ${v/1000}$ วินาที`,p:'1 วินาทีมี 1,000 มิลลิวินาที จึงเอา 1,000 ไปหาร กะพริบตาหนึ่งครั้งก็ราว 100 ถึง 400 มิลลิวินาทีแล้ว',a:v=>{const a=(v*.36-90)*rad;return box(118,8,24,14,STE,3)+ci(130,84,60,'#fff',5)+pa(`M130 84V32A52 52 0 0 1 ${r1(130+52*Math.cos(a))} ${r1(84+52*Math.sin(a))}Z`,K,K,2)+pa(times(12,i=>{const b=i*30*rad;return `M${r1(130+50*Math.cos(b))} ${r1(84+50*Math.sin(b))}L${r1(130+56*Math.cos(b))} ${r1(84+56*Math.sin(b))}`}),'none',K,2)+tx(206,78,'เข็มหมุนครบวง',16,K,'start')+tx(206,102,'คือ 1 วินาที',16,K,'start')}}];
  let c=V[0];const R=$('#cvR'),f=()=>{const v=+R.value;$('#cvN').textContent=num(v)+' '+c.u;live('#cvP','0 0 380 170',c.a(v),c.n);say('#cvO',`<p class="big">${c.f(v)}</p><p>${c.p}</p>`)};
  R.addEventListener('input',f);chips($('#cvC'),V.map(x=>x.n),i=>{c=V[i];[R.min,R.max,R.step]=c.r;R.value=c.r[3];f()});
}
chips($('#wtC'),['บนโลก','บนดวงจันทร์'],i=>{
  const w=i?8:50,y=70+w*.9;
  live('#wtP','0 0 380 220',(i?`<rect y="190" width="380" height="30" fill="#d3d0c6"/>`+pa('M0 190H380')+pa('M40 204q16 -9 32 0M118 212q12 -7 24 0M300 206q20 -10 40 0','none',K,2):gnd(190,'',0,380,30)+pa('M354 190v-30','none',K,5)+ci(354,148,18,'#cfd8a8')+pa('M40 190v-30h50v30','#fff')+pa('M32 162l33 -26 33 26z',STE))
    +pa('M130 16H250')+spr(190,16,190,y,7,11)+gr(190,y,box(-32,0,64,46,WOD,4)+tx(0,29,'5 กก.',18))+`<g class="pop">${arr(236,y+6,236,y+6+w*.9,RED,8)}</g>`+hx(252,y+16+w*.4,w+' นิวตัน',19,RED,'start'),'กล่องมวล 5 กิโลกรัมแขวนกับตาชั่งสปริง');
  say('#wtO',i?'<p class="big">มวล 5 กก. หนัก $5 × 1.6 = 8$ นิวตัน</p><p>ดวงจันทร์ดึงเบากว่าโลกราว 6 เท่า กล่องใบเดิม มวลเท่าเดิม แต่ยกได้สบาย</p>':'<p class="big">มวล 5 กก. หนัก $5 × 10 = 50$ นิวตัน</p><p>โลกดึงของมวล 1 กิโลกรัมด้วยแรงราว 10 นิวตัน (ค่าละเอียดคือ 9.8)</p>');
});
fm('mg',[['F','f','น้ำหนัก','นิวตัน (N)'],'=',['m','','มวล','กิโลกรัม (kg)'],'×',['g','','ค่าแรงดึง<br>ของโลก','ใช้ 10']],'น้ำหนัก เท่ากับ มวลคูณ 10');
$('#letT').innerHTML=[['F','f','แรง','นิวตัน (N)'],['f','f','แรงเสียดทาน (แรงฝืด)','นิวตัน (N)'],['m','','มวล','กิโลกรัม (kg)'],['g','','ค่าแรงดึง|ของโลก','ใช้ 10 (m/s²)'],['s','','ระยะที่ของขยับ','เมตร (m)'],['h','h','ความสูง','เมตร (m)'],['v','v','ความเร็ว (ตอนจบ)','เมตรต่อวินาที'],['u','v','ความเร็ว|ตอนเริ่ม','เมตรต่อวินาที'],['t','','เวลา','วินาที (s)'],['W','w','งาน','จูล (J)'],['E_k','v','พลังงานจลน์','จูล (J)'],['E_p','h','พลังงานศักย์','จูล (J)'],['k','k','ความแข็ง|ของสปริง','นิวตันต่อเมตร'],['x','k','ระยะที่สปริง|ยืดหรือหด','เมตร (m)'],['E_{ps}','k','พลังงาน|ในสปริง','จูล (J)'],['P','','กำลัง (ตัวใหญ่)','วัตต์ (W)'],['p','','โมเมนตัม (ตัวเล็ก)','kg·m/s'],['I','w','การดล','นิวตัน·วินาที'],['θ','','มุมที่เอียง','องศา']]
  .map(([a,c,n,u])=>`<div class="${c}"><b><span class="m" style="font-size:1em">${M(a)}</span></b><span><strong>${n.split(' ').map(w=>w.split('|').map(c=>`<span class="nb">${c}</span>`).join('<wbr>')).join(' ')}</strong>${u}</span></div>`).join('');

/* ---------- 2 work ---------- */
{
  const s=live('#wkP','0 0 380 246','','คนลากกล่องไปบนพื้น แถบเหลืองคืองานที่ทำ'),A=$('#wkF'),B=$('#wkS');
  const f=()=>{
    const F=+A.value,d=+B.value,x=44+d*20,p=per(x+104,118,{walk:1,lean:16,a:[-62,-78],b:[-58,-74],l:[6,-4],r:[-6,-10]}),th=F*.62;
    $('#wkFn').textContent=F+' นิวตัน';$('#wkSn').textContent=d+' เมตร';
    s.innerHTML=gnd(118,'rough',0,380,128)+(d?`<rect x="44" y="124" width="${d*20}" height="${r1(th)}" fill="${YEL}"/>`+pa(`M44 124h${d*20}v${r1(th)}h${-d*20}z`):'')+(d*20>78&&th>22?tx(44+d*10,124+th/2+6,`${num(F*d)} จูล`,18):'')
      +pa(times(11,i=>`M${44+20*i} 202v8`),'none',K,2)+tx(44,228,'0',15)+tx(144,228,'5',15)+tx(244,228,'10 เมตร',15)
      +crate(x,118,58,48,'กล่อง')+pa(`M${x+29} 92L${r1(p.h[0])} ${r1(p.h[1])}`,'none',K,3)+p+arr(x-27,54,x-13+F*.5,54,RED,8)+hx(x-29,38,`${F} นิวตัน`,17,RED,'start');
    say('#wkO',`<p class="big">$W = ${F} × ${d} = ${num(F*d)}$ จูล</p><p>${d?'แถบเหลืองยาวเท่าระยะทาง หนาเท่าแรง <b>พื้นที่ของแถบคืองาน</b>':'ออกแรงอยู่ แต่กล่องยังไม่ขยับ งานจึงเป็น 0'}</p>`)};
  [A,B].forEach(r=>r.addEventListener('input',f));f();
}
fm('w',[['W','w','งาน','จูล (J)'],'=',['F','f','แรง','นิวตัน (N)'],'×',['s','','ระยะที่ของขยับ','เมตร (m)']],'งาน เท่ากับ แรง คูณ ระยะที่ของขยับไปตามแรงนั้น');
{
  const D=[
    ['ดึงไปทางเดียวกับที่ของขยับ',()=>gnd(150,'',0,380,34)+mv('go','--x:70px;--t:3.4s',crate(90,150,58,48)+(p=>pa(`M119 126L${r1(p.h[0])} ${r1(p.h[1])}`)+p)(per(196,150,{walk:1,lean:16,a:[-62,-78],b:[-58,-74]}))+arr(64,86,126,86,RED,8)+hx(62,70,'แรงดึง',17,RED,'start'))+arr(230,30,300,30,BLU,8)+tx(222,36,'ของขยับ',17,BLU,'end'),'<b class="big okc">งานเป็นบวก</b><p>แรงไปทางขวา ของก็ไปทางขวา แรงนี้ช่วยเติมพลังงานให้ของ</p>'],
    ['แรงฝืดสวนทาง',()=>gnd(150,'rough',0,380,34)+mv('go','--x:120px;--t:3.4s;--e:cubic-bezier(.1,.6,.3,1)',crate(130,150,58,48)+arr(98,144,40,144,RED,8)+hx(38,126,'แรงฝืด',17,RED,'start'))+arr(230,30,300,30,BLU,8)+tx(222,36,'ของขยับ',17,BLU,'end'),'<b class="big badc">งานเป็นลบ</b><p>ของไปทางขวา แต่แรงฝืดดึงไปทางซ้าย แรงนี้คอยดูดพลังงานออก ของจึงช้าลง</p>'],
    ['หิ้วกระเป๋าเดินบนพื้นราบ',()=>gnd(150,'',0,380,34)+mv('go','--x:120px;--t:3.8s',(p=>p+gr(p.h[0],p.h[1],pa('M-8 4q8 -10 16 0')+box(-20,4,40,28,WOD,4))+arr(p.h[0]+34,p.h[1]+30,p.h[0]+34,p.h[1]-34,RED,8)+hx(p.h[0]+48,p.h[1]-14,'แรงยก',17,RED,'start'))(per(60,150,{walk:1,a:[14,6],b:[-24,-4]})))+arr(230,30,300,30,BLU,8)+tx(222,36,'ของขยับ',17,BLU,'end'),'<b class="big">งานเป็นศูนย์</b><p>แรงยกชี้ขึ้น แต่กระเป๋าไปข้างหน้า สองอย่างนี้ตั้งฉากกัน แรงยกไม่ได้ช่วยพาไปข้างหน้าเลย</p>'],
    ['ดันกำแพง',()=>gnd(150,'',0,380,34)+wallv(236,24,150,34)+(p=>p+arr(150,40,226,40,RED,8)+gr(p.h[0]-52,60,`<g class="fallr">${pa('M0 0q-5 8 0 11q5 -3 0 -11z','#a9cfe0',K,1.5)}</g>`))(per(176,150,{lean:22,a:[74,88],b:[66,84],l:[4,-10],r:[-34,-30]}))+hx(144,46,'แรงดัน',17,RED,'end'),'<b class="big">งานเป็นศูนย์</b><p>แรงเยอะ เหงื่อก็เยอะ แต่กำแพงไม่ขยับ ระยะเป็น 0 คูณอะไรก็ได้ 0</p>']];
  chips($('#sgC'),D.map(d=>d[0]),i=>{live('#sgP','0 0 380 184',D[i][1](),D[i][0]);$('#sgO').innerHTML=D[i][2]});
}
Sorter('#sgS',{bins:[['บวก','แรงไปทางเดียวกับที่ของขยับ'],['ลบ','แรงสวนทาง'],['ศูนย์','ของไม่ขยับ หรือแรงตั้งฉาก']],items:[
  ['เข็นรถเข็นในห้าง',0,'ดันไปข้างหน้า รถเข็นก็ไปข้างหน้า'],['แรงเบรกของจักรยาน',1,'จักรยานไปข้างหน้า แต่แรงเบรกดึงไปข้างหลัง'],['แบกเป้ยืนรอรถเมล์',2,'เป้ไม่ได้ขยับไปไหน'],
  ['โลกดึงมะม่วงที่กำลังหล่น',0,'โลกดึงลง มะม่วงก็ลง'],['โลกดึงลูกบอลที่กำลังลอยขึ้น',1,'ลูกบอลขึ้น แต่โลกดึงลง'],['แรงฝืดตอนกล่องไถล',1,'แรงฝืดสวนทางกับของเสมอ'],
  ['ยกถังน้ำขึ้นจากพื้น',0,'ออกแรงขึ้น ถังก็ขึ้น'],['ถือแก้วน้ำเดินบนพื้นราบ',2,'แรงยกชี้ขึ้น แต่แก้วไปข้างหน้า ตั้งฉากกัน'],['ดันรถที่ดึงเบรกมือไว้ จนไม่ขยับ',2,'รถไม่ขยับ ระยะเป็น 0']]});

/* ---------- 3 pulling at an angle ---------- */
{
  const s=live('#anP','0 0 380 246','','แรงดึงเฉียงกับเงาของมันบนพื้น');
  slide('#anR',a=>{
    const L=142,x=112,y=150,c=Math.cos(a*rad),n=Math.sin(a*rad),X=x+L*c,Y=y-L*n,u=100*c,q=34;
    $('#anN').textContent=a+'°';
    s.innerHTML=gnd(196,'',0,380,50)+(a>3?pa(times(4,i=>`M${r1(x+(X-x)*(i+1)/4)} ${r1(y-(y-Y)*(i+1)/4+8)}V194`),'none','#b8ae8c',2,'stroke-dasharray="3 7"'):'')
      +pa(`M${x} ${y}H${x+q+14}`,'none',K,2,'stroke-dasharray="4 5"')+(a>6?pa(`M${x+q} ${y}A${q} ${q} 0 0 0 ${r1(x+q*c)} ${r1(y-q*n)}`,'none',K,2.5)+(a<40?hx(x+66-a*a/123,y+9-a*a/76,a+'°',17):hx(x+52*Math.cos(a/2*rad)+4,y-52*Math.sin(a/2*rad)+6,a+'°',17)):'')
      +gr(80,196,pa('M-22 -60v-16h30v16','none',K,5)+box(-34,-62,66,52,'#fff',7)+pa('M-18 -62v52M16 -62v52','none',K,2,'opacity=".4"')+ci(-22,-6,6,K)+ci(20,-6,6,K))
      +arr(x,y,X,Y,'#f0958f',8)+(u>2?arr(x,196,x+L*c,196,RED,11):'')
      +(a<40?hx(X-4,Y-12,'แรงที่ดึง 100 นิวตัน',16,RED,'end'):hx(X+16,Math.max(20,Y+4),'แรงที่ดึง 100 นิวตัน',16,RED,'start'))+tx(x,232,`ใช้ได้จริง ${num(u,1)} นิวตัน`,19,RED,'start');
    say('#anO',`<p class="big">$100 × cos ${a}° ${Math.abs(u-Math.round(u))<1e-9?'=':'≈'} ${num(u,1)}$ นิวตัน</p><p>${a===0?'ดึงขนานกับพื้น ใช้แรงได้เต็ม 100':a===90?'ดึงขึ้นตรง ๆ กระเป๋าไม่ไปข้างหน้าเลย แรงนี้ไม่ทำให้เกิดงาน':a===60?'เอียง 60° ใช้ได้แค่ครึ่งเดียว ตรงกับโจทย์ข้อ 4 พอดี':'ลูกศรแดงเข้มคือ<b>เงาของแรงบนพื้น</b> เฉพาะส่วนนี้ที่พากระเป๋าไปข้างหน้า'}</p>`)});
}
fm('wa',[['W','w','งาน','จูล'],'=',['F','f','แรง','นิวตัน'],'×',['s','','ระยะที่ขยับ','เมตร'],'×',['cos θ','','ส่วนที่ใช้ได้','ดูจากมุม']],'งาน เท่ากับ แรง คูณ ระยะ คูณ ส่วนที่ใช้ได้จริง');
$('#cosT').innerHTML=[['0°','1',''],['30°','#{√3}{2}','0.87'],['37°','#{4}{5}','0.8'],['45°','#{√2}{2}','0.71'],['53°','#{3}{5}','0.6'],['60°','#{1}{2}','0.5'],['90°','0','']].map(([a,c,d])=>`<div>${a}<span class="m">${M(c)}</span><span class="mute">${d}</span></div>`).join('');

/* ---------- 4 area under the graph ---------- */
{
  const G=[
    {n:'แรงเท่าเดิมตลอด',p:[[0,6],[10,6]],xm:10,ym:10,xt:[0,5,10],yt:[6],e:'สี่เหลี่ยม กว้าง 10 สูง 6 ได้ $10 × 6 = 60$ จูล เหมือน $F × s$ เป๊ะ'},
    {n:'สามเหลี่ยม (โจทย์ข้อ 8)',p:[[0,0],[5,10],[10,0]],xm:10,ym:10,xt:[0,5,10],yt:[10],e:'สามเหลี่ยม ฐาน 10 สูง 10 ได้ $½ × 10 × 10 = 50$ จูล'},
    {n:'คางหมู (โจทย์ข้อ 9)',p:[[0,0],[2,2],[3,2],[4,0]],xm:4,ym:2,xt:[0,2,3,4],yt:[2],e:'คางหมู ด้านบน 1 ด้านล่าง 4 สูง 2 ได้ $½ × (1 + 4) × 2 = 5$ จูล'}];
  let g=G[1];const R=$('#arR');
  const F=x=>{for(let i=1;i<g.p.length;i++){const [a,p]=g.p[i-1],[b,q]=g.p[i];if(x<=b+1e-9) return p+(q-p)*(x-a)/(b-a)}return 0};
  const area=x=>{let s=0;for(let i=1;i<g.p.length;i++){const a=g.p[i-1][0],b=Math.min(x,g.p[i][0]);if(b>a) s+=(F(a)+F(b))/2*(b-a)}return s};
  const f=()=>{
    const x=R.value/100*g.xm,A=gra({x0:58,y0:262,w:240,h:128,xm:g.xm,ym:g.ym,xt:g.xt,yt:g.yt,pts:g.p,xl:'ระยะทาง (เมตร)',yl:'แรง (นิวตัน)',area:0}),X=A.X(x),n=F(x);
    const cut=[...g.p.filter(p=>p[0]<x),[x,n]].map(p=>`L${r1(A.X(p[0]))} ${r1(A.Y(p[1]))}`).join('');
    live('#arP','0 0 380 316',gnd(64,'',0,380,14)+crate(X,64,36,34)+arr(X+22,46,X+22+n/g.ym*54,46,RED,8)+`<path d="M58 262${cut}V262Z" fill="${YEL}"/>`+pa(`M${r1(X)} 78V262`,'none',K,2,'stroke-dasharray="4 6"')+A.art+ci(X,A.Y(n),6,'#fff'),'กราฟแรงกับระยะทาง พื้นที่สีเหลืองคืองาน');
    $('#arN').textContent=num(x,1)+' เมตร';say('#arO',`<p class="big">งานที่ทำไปแล้ว ${num(area(x))} จูล</p><p>${+R.value===100?g.e:`แรงตอนนี้ ${num(n)} นิวตัน พื้นที่เหลืองยังไม่เต็ม ลองเลื่อนไปจนสุด`}</p>`)};
  R.addEventListener('input',f);chips($('#arC'),G.map(x=>x.n),i=>{g=G[i];f()},1);
}
$('#shT').innerHTML=[['สี่เหลี่ยม','กว้าง × สูง',`<rect x="40" y="30" width="120" height="70" fill="${YEL}"/>`+pa('M40 30h120v70h-120z')+tx(100,122,'กว้าง')+tx(172,70,'สูง',16,K,'start')],
  ['สามเหลี่ยม','½ × ฐาน × สูง',pa('M30 100L100 22L170 100Z',YEL)+pa('M100 22V100','none',K,2,'stroke-dasharray="4 6"')+tx(100,122,'ฐาน')+tx(106,76,'สูง',16,K,'start')],
  ['คางหมู','½ × (บน + ล่าง) × สูง',pa('M24 100L70 32H124L176 100Z',YEL)+pa('M70 32V100','none',K,2,'stroke-dasharray="4 6"')+tx(97,24,'บน')+tx(100,122,'ล่าง')+tx(77,76,'สูง',16,K,'start')]]
  .map(([n,f,a])=>`<figure>${scene('0 0 200 132',a,n)}<figcaption>${n}<br>${f}</figcaption></figure>`).join('');

/* ---------- 5 kinetic energy ---------- */
{
  const s=live('#brP','0 0 380 208','','รถสองคันเบรก คันบนเร็วเป็นสองเท่าของคันล่าง');
  const lane=(y,i)=>`<rect y="${y}" width="380" height="16" fill="#b9b4a2"/>`+pa(`M0 ${y}H380`)+`<rect id="sk${i}" class="mvt" x="66" y="${y+3}" width="300" height="7" fill="${K}" style="transform-origin:66px 0"/><g id="cr${i}" class="mvt">${car(9,y,.57)}</g>${tx(10,y-56,'',17,K,'start',`id="lb${i}"`)}`;
  s.innerHTML=lane(82,0)+lane(186,1);
  slide('#brR',v=>{const q=[v,v/2].map(k=>(k*5/18)**2/14);$('#brN').textContent=v+' กม./ชม.';
    q.forEach((d,i)=>{$('#sk'+i).style.transform=`scaleX(${r1(d*3.6)/300})`;$('#cr'+i).style.transform=`translateX(${r1(d*3.6)}px)`;$('#lb'+i).textContent=`${num(i?v/2:v)} กม./ชม. ไถล ${num(d,1)} เมตร`});
    say('#brO',`<p class="big">เร็วกว่ากัน 2 เท่า แต่ไถลไกลกว่ากัน ${num(q[0]/q[1],0)} เท่า</p><p>เพราะพลังงานจลน์คิดจากความเร็ว<b>ยกกำลังสอง</b> เร็ว 2 เท่า พลังงานเป็น 2 × 2 = 4 เท่า เบรกต้องดูดออกนานขึ้น 4 เท่า <span class="mute">(คิดถนนแห้ง แรงเบรกราว 0.7 เท่าของน้ำหนักรถ)</span></p>`)});
}
fm('ek',[['E_k','v','พลังงานจลน์','จูล'],'=',['½','','ครึ่งหนึ่ง'],'×',['m','','มวล','กิโลกรัม'],'×',['v^2','v','ความเร็ว<br>ยกกำลังสอง','(m/s)²']],'พลังงานจลน์ เท่ากับ ครึ่งหนึ่งของมวล คูณ ความเร็ว คูณ ความเร็วอีกที');
fm('wek',[['W','w','งาน','จูล'],'=',['½mv^2','v','ตอนจบ','จูล'],'−',['½mu^2','v','ตอนเริ่ม','จูล']],'งานที่ทำ เท่ากับ พลังงานจลน์ตอนจบ ลบ พลังงานจลน์ตอนเริ่ม');
Player('#plEk',{vb:'0 0 380 236',label:'กล่องมวล 10 กิโลกรัม ไถลบนพื้นฝืด 4 เมตร',
  art:gnd(196,'rough')+`<g class="bx">${crate(66,196,60,50,'10 กก.')}</g><g class="v1">${arr(100,172,164,172,BLU,8)+hx(104,152,'6 ม./วิ',17,BLU,'start')}</g><g class="v2">${arr(298,172,340,172,BLU,8)+hx(296,152,'4 ม./วิ',17,BLU,'start')}</g>
    <g class="fr1">${arr(222,190,176,190,RED,8)+hx(198,174,'แรงฝืด <tspan class="fq">f</tspan>',17,RED)}</g><g class="ds">${dim(66,226,264,226,'ไถลไป 4 เมตร',K,0,4)}</g>
    <rect class="b1" x="22" y="40" width="180" height="30" fill="${BLU}"/><g class="t1">${tx(32,61,'ตอนเริ่ม 180 จูล',17,'#fff','start')}</g><rect class="b2" x="22" y="78" width="80" height="30" fill="${BLU}"/><g class="t2">${tx(28,99,'ตอนจบ 80',16,'#fff','start')}</g>
    <g class="b3"><rect x="102" y="78" width="100" height="30" fill="${YEL}" stroke="${K}" stroke-width="2.5" stroke-dasharray="6 5"/>${tx(152,99,'หายไป 100',16)}</g><g class="tt">${tx(22,28,'พลังงานจลน์',16,K,'start')}</g><g class="an">${tx(292,68,'f = 25',26,RED)+tx(292,94,'นิวตัน',18,RED)}</g>`,
  init:{'.bx':'transform:translateX(0px)','.v1':'opacity:1','.v2,.fr1,.ds,.b2,.t2,.b3,.an':'opacity:0','.t1,.b1,.tt':'opacity:0'},
  steps:[{h:'ของหนัก 10 กิโลกรัม วิ่งมาด้วยความเร็ว 6',p:'บนพื้นฝืด ไม่มีใครดันแล้ว'},
    {h:'ตอนเริ่ม มีพลังงาน 180 จูล',p:T('$½ × 10 × 6^2 = 5 × 36 = 180$'),s:{'.b1,.t1,.tt':'opacity:1'}},
    {h:'ไถลไป 4 เมตร เหลือความเร็ว 4',p:'แรงฝืดดึงไปข้างหลังตลอดทาง ของเลยช้าลง',s:{'.bx':'transform:translateX(198px)','.v1':'opacity:0','.v2,.fr1,.ds':'opacity:1;transition-delay:.9s'}},
    {h:'ตอนจบ เหลือพลังงาน 80 จูล',p:T('$½ × 10 × 4^2 = 5 × 16 = 80$'),s:{'.b2,.t2':'opacity:1'}},
    {h:'หายไป 100 จูล',p:'แรงฝืดเป็นคนเอาไป และเปลี่ยนเป็นความร้อน',s:{'.b3':'opacity:1'}},
    {h:'แรงฝืด × 4 เมตร = 100 จูล',p:T('แรงฝืดจึงเท่ากับ $100 ÷ 4 = 25$ นิวตัน จบข้อ'),s:{'.an':'opacity:1'}}]});

/* ---------- 6 potential energy ---------- */
{
  const s=live('#piP','0 0 380 286','','เครื่องตอกเสาเข็ม'),R=$('#piR'),Ms=[50,100,200];let m=100,stop=()=>{};
  const D=()=>{const h=+R.value;return m*10*h/(40000-m*10)};
  /* y: hammer above the pile (m), d: pile gone down (m), e: how the energy is shared [height, speed, work] */
  const paint=(y,d,e)=>{const h=+R.value,top=172+d*150,b=top-y*17,w=62+m*.12,E=m*10*h,Hb=E/12000*190;let q=226;
    s.innerHTML=gnd(226,'',0,380,60)+pa('M116 226V14M224 226V14M104 14H236','none',K,6)+`<rect x="158" y="226" width="24" height="60" fill="#c9bd8f"/>`+box(158,top,24,286-top+10,STE)+pa(`M170 14V${r1(b-40)}`,'none',K,2.5)
      +box(170-w/2,b-40,w,40,'#fff',5)+tx(170,b-14,m+' กก.',16)
      +(d?'':dim(88,b,88,top,`${h} เมตร`,PUR,-12,0,'end'))+(d?dim(198,172,198,top,'',K)+hx(210,Math.max(192,(172+top)/2+6),`จม ${num(d*100,1)} ซม.`,17,K,'start'):'')
      +tx(326,250,'พลังงาน',15)+tx(326,270,num(E)+' จูล',16)+[[e[0],PUR],[e[1],BLU],[e[2],YEL]].map(([v,c])=>{const z=v*Hb;q-=z;return `<rect x="304" y="${r1(q)}" width="44" height="${r1(z)}" fill="${c}"/>`}).join('')+pa(`M304 ${r1(226-Hb)}h44V226h-44z`)};
  const ready=()=>{stop();const h=+R.value;$('#piN').textContent=h+' เมตร';paint(h,0,[1,0,0]);say('#piO',`<p class="big">$E_p = ${m} × 10 × ${h} = ${num(m*10*h)}$ จูล</p><p>พลังงานฝากอยู่ที่ความสูง (ม่วง) กด “ปล่อย” แล้วดูแท่งเปลี่ยนสี</p>`)};
  chips($('#piC'),Ms.map(x=>x+' กก.'),i=>{m=Ms[i];ready()},1);R.addEventListener('input',ready);
  $('#piB').addEventListener('click',()=>{ready();const h=+R.value,d=D();
    stop=tween(Math.sqrt(h/5)*900,p=>paint(h*(1-p*p),0,[1-p*p,p*p,0]),()=>{stop=tween(260,p=>{const k=p*(2-p);paint(0,d*k||1e-6,[0,1-k,k])},()=>say('#piO',`<p class="big">เสาจมลงไป ${num(d*100,1)} เซนติเมตร</p><p>ความสูง (ม่วง) เปลี่ยนเป็นความเร็ว (ฟ้า) แล้วกลายเป็นงานกดเสาลงดิน (เหลือง) ลองเพิ่มความสูงหรือมวลเป็น 2 เท่า แล้วดูว่าจมลึกขึ้นกี่เท่า</p>`))})});
}
fm('ep',[['E_p','h','พลังงานศักย์','จูล'],'=',['m','','มวล','กิโลกรัม'],'×',['g','','ค่าแรงดึง<br>ของโลก','ใช้ 10'],'×',['h','h','ความสูง','เมตร']],'พลังงานศักย์ เท่ากับ น้ำหนักของ คูณ ความสูง');
Player('#plEp',{vb:'0 0 380 262',label:'ลูกกลมมวล 1 กิโลกรัม ตกจากที่สูง 5 เมตร แล้วจมดิน 5 เซนติเมตร',
  art:gnd(214,'',0,176,48)+`<g class="hm">${dim(36,40,36,214,'',PUR)+tx(46,132,'5 เมตร',17,PUR,'start')}</g><g class="bl">${ci(116,28,13,STE)}</g><g class="t0">${tx(136,34,'1 กก.',16,K,'start')}</g>
    <g class="zm"><circle cx="278" cy="126" r="92" fill="#fff"/><path d="M186 126a92 92 0 0 0 184 0z" fill="${GND}"/>${pa('M186 126H370')}<circle cx="278" cy="126" r="92" fill="none" stroke="${K}" stroke-width="4"/>${pa('M130 206L196 170M130 220L214 196','none',K,2,'stroke-dasharray="4 6"')}</g>
    <g class="bz">${ci(278,92,33,STE)}</g><g class="d5">${dim(224,126,224,178,'',PUR)+hx(236,204,'5 ซม.',17,PUR)}</g><g class="fu">${arr(330,214,330,136,RED,9)+hx(326,56,'ดินดันขึ้น',16,RED)}</g><g class="rs">${tx(278,250,'f = 1,010 นิวตัน',20,RED)}</g>`,
  init:{'.zm':'opacity:.3','.bz,.d5,.fu,.rs':'opacity:0','.bl':'transform:translateY(0px)','.bz':'opacity:0;transform:translateY(0px)'},
  steps:[{h:'ยังไม่ปล่อย พลังงานอยู่ที่ความสูง',p:T('มวล 1 กิโลกรัม อยู่สูงจากพื้น 5 เมตร ยังไม่ขยับ $E_k = 0$')},
    {h:'ปล่อยให้ตกถึงผิวดิน',p:'ความสูงหมดลง เปลี่ยนเป็นความเร็ว ตอนถึงผิวดินคือตอนที่เร็วที่สุด <b>ยังไม่หยุด</b>',s:{'.bl':'transform:translateY(173px)'}},
    {h:'ส่องใกล้ ๆ ตรงผิวดิน',p:'จังหวะที่เพิ่งแตะผิวดินพอดี',s:{'.zm,.bz':'opacity:1'}},
    {h:'จมต่ออีก 5 เซนติเมตร แล้วจึงหยุด',p:T('โลกยังดึงของลงต่ออีก 0.05 เมตร ความสูงทั้งหมดที่ลงมาคือ $5 + 0.05 = 5.05$ เมตร'),s:{'.bz':'transform:translateY(52px)','.d5':'opacity:1'}},
    {h:'ดินดันต้านขึ้นมา จนของหยุด',p:T('งานของดินต้องเท่ากับพลังงานที่ของมีมาทั้งหมด $f × 0.05 = 1 × 10 × 5.05$'),s:{'.fu':'opacity:1'}},
    {h:'แรงต้านของดิน 1,010 นิวตัน',p:T('$50.5 ÷ 0.05 = 1010$ ถ้าลืม 5 เซนติเมตรที่จมลงไป จะได้ 1,000 ใกล้มากแต่ยังไม่เป๊ะ'),s:{'.rs':'opacity:1'}}]});

/* ---------- 7 springs ---------- */
{
  const s=live('#spP','0 0 380 318','','ดึงสปริงกับกราฟแรงและระยะยืด'),R=$('#spR'),Ks=[60,200,500];let k=500;
  const f=()=>{const c=+R.value,x=c/100,F=k*x,X=v=>146+v*4.2,Y=v=>280-v*.72,e=k*x*x/2;$('#spN').textContent=c+' เซนติเมตร';
    s.innerHTML=gnd(76,'slick',0,380,14)+wallv(10,14,76,24)+pa('M146 34V96','none',K,2,'stroke-dasharray="4 6"')+spr(34,52,X(c),52,11,13)+ci(X(c)+9,52,9,'#fff')+arr(X(c)+18,52,X(c)+22+F*.2,52,RED,8)
      +(c?dim(146,108,X(c),108,'',GRN):'')+hx(134,114,`ยืด ${c} ซม.`,17,GRN,'end')
      +`<path d="M146 280L${r1(X(c))} ${r1(Y(F))}V280Z" fill="${YEL}"/>`+Ks.map(q=>q===k?'':pa(`M146 280L${r1(X(Math.min(40,20000/q)))} ${r1(Y(Math.min(200,q*.4)))}`,'none','#b9d8c6',3)).join('')+pa(`M146 280L${X(40)} ${r1(Y(k*.4))}`,'none',GRN,4)
      +pa('M146 126V280H330')+[10,20,30,40].map(v=>pa(`M${X(v)} 276v8`,'none',K,2)+tx(X(v),300,v,15)).join('')+[100,200].map(v=>pa(`M142 ${Y(v)}h8`,'none',K,2)+tx(136,Y(v)+5,v,15,K,'end')).join('')+tx(136,166,'แรง (นิวตัน)',15,RED,'end')+tx(136,300,'ยืด (ซม.)',15,GRN,'end')
      +pa(`M${r1(X(c))} 86V${r1(Y(F))}`,'none',K,2,'stroke-dasharray="4 6"')+ci(X(c),Y(F),7,RED);
    say('#spO',`<p>แรงที่ต้องใช้ $F = ${k} × ${x} = ${num(F)}$ นิวตัน</p><p>พลังงานในสปริง $½ × ${k} × ${x}^2 = ${num(e,3)}$ จูล</p><p class="mute">${k===500&&c===10?'ตัวเลขชุดนี้คือโจทย์ข้อ 11':'พื้นที่เหลืองใต้เส้น คือพลังงานที่ซ่อนอยู่ในสปริง'}</p>`)};
  R.addEventListener('input',f);chips($('#spC'),['อ่อน k = 60','กลาง k = 200','แข็ง k = 500'],i=>{k=Ks[i];f()},2);
  const drag=e=>{const r=s.getBoundingClientRect(),c=((e.clientX-r.left)/r.width*380-155)/4.2;R.value=Math.min(40,Math.max(0,Math.round(c)));f()};
  s.style.touchAction='pan-y';s.style.cursor='ew-resize';s.addEventListener('pointerdown',e=>{s.setPointerCapture(e.pointerId);drag(e)});s.addEventListener('pointermove',e=>{if(s.hasPointerCapture(e.pointerId)) drag(e)});
}
fm('kx',[['F','f','แรงดึง','นิวตัน'],'=',['k','k','ความแข็ง','N/m'],'×',['x','k','ระยะยืด','เมตร']],'แรง เท่ากับ ความแข็งของสปริง คูณ ระยะที่ยืด');
fm('es',[['E_{ps}','k','พลังงาน<br>ในสปริง','จูล'],'=',['½','','ครึ่งหนึ่ง'],'×',['k','k','ความแข็ง','N/m'],'×',['x^2','k','ระยะยืด<br>ยกกำลังสอง','เมตร²']],'เรียกเต็ม ๆ ว่า พลังงานศักย์ยืดหยุ่น');

/* ---------- 8 energy changes form ---------- */
{
  /* each case: art(p) and share(p) = [height, speed, spring] in joules, p from 0 to 1 */
  const h15=t=>t<.55?3.5*(1+Math.cos(Math.PI*t/.55)):1.5*(1-Math.cos(Math.PI*(t-.55)/.45)),X15=t=>46+t*270,Y15=h=>186-h*21;
  const trk=times(61,i=>(i?'L':'M')+r1(X15(i/60))+' '+r1(Y15(h15(i/60))));
  const sq=t=>Math.sin(Math.PI/2*Math.max(0,(t-.6)/.4));
  const C=[
    {n:'ไม้ลื่น (โจทย์ข้อ 15)',m:1,E:70,s:p=>[10*h15(p),70-10*h15(p),0],
      a:(p,v)=>{const x=X15(p),y=Y15(h15(p)),q=Math.min(.999,p+.004),o=Math.max(0,p-.004),an=Math.atan2(Y15(h15(q))-Y15(h15(o)),X15(q)-X15(o))/rad;
        return `<path d="${trk}V200H46Z" fill="${GND}"/>`+pa(trk,'none',K,6)+pa('M0 200H380')+pa('M46 39V186M316 123V186','none',PUR,3,'stroke-dasharray="3 8"')+tx(18,34,'A',19)+tx(56,152,'7 เมตร',17,PUR,'start')+tx(350,118,'B',19)+tx(323,164,'3 เมตร',16,PUR,'start')
          +`<g transform="translate(${r1(x)} ${r1(y-3)}) rotate(${r1(an)})">${box(-14,-24,28,24,'#fff',3)}</g>`+(v>.4?hx(Math.min(300,Math.max(120,x+8)),Math.max(24,y-38),`${v.toFixed(1)} ม./วิ`,17,BLU):'')},
      t:p=>p<.02?'อยู่ที่จุด A ยังไม่วิ่ง พลังงานทั้ง 70 จูลอยู่ที่ความสูง':p>.98?'ถึงจุด B ยังสูง 3 เมตร เหลือที่ความสูง 30 จูล อีก 40 จูลเป็นความเร็ว ได้ 8.94 เมตรต่อวินาที ตรงกลางจะมีหลุมหรือไม่มี คำตอบก็เท่านี้':Math.abs(p-.55)<.03?'จุดต่ำสุด ความสูงหมด กลายเป็นความเร็วทั้งหมด เร็วที่สุดตรงนี้':p<.55?'ยิ่งลง ยิ่งเร็ว':'ขึ้นเนิน เริ่มช้าลง'},
    {n:'วิ่งชนสปริง (ข้อ 13)',m:1,E:50,s:p=>{const x=.5*sq(p);return [0,50-200*x*x,200*x*x]},
      a:(p,v)=>{const c=60*sq(p),x=40+Math.min(1,p/.6)*168+c;return gnd(176,'slick',0,380,24)+wallv(346,90,176,24)+spr(x+22,152,346,152,8,14)+box(x-22,132,44,44,WOD,4)+tx(x,160,'1 กก.',15)+(v>.4?arr(x+2,112,x+10+v*6,112,BLU,8)+hx(x+2,96,`${v.toFixed(1)} ม./วิ`,17,BLU,'start'):hx(x,112,'หยุดพอดี',17,BLU))+(c>6?dim(230,62,230+c,62,'',GRN)+hx(222,68,`หด ${num(.5*sq(p),2)} เมตร`,16,GRN,'end'):'')},
      t:p=>p<.6?'พื้นลื่น วิ่งมาด้วยความเร็วเท่าเดิม 50 จูลเป็นความเร็วทั้งหมด':p>.98?'สปริงหดมากที่สุด 0.5 เมตร ของหยุดพอดี พลังงานย้ายเข้าไปอยู่ในสปริงหมด':'สปริงหดเข้าไปเรื่อย ๆ ของช้าลงเรื่อย ๆ'},
    {n:'ตกใส่สปริง (ข้อ 14)',m:.5,E:5.5,s:p=>{const c=.1*sq(p),y=p<.6?1.1-(p/.6)**2:.1-c;return [5*y,Math.max(0,5.5-5*y-550*c*c),550*c*c]},
      a:(p,v)=>{const c=.1*sq(p),b=p<.6?42+(p/.6)**2*84:126+c*260;return gnd(192,'',0,380,8)+spr(150,192,150,b>126?b:126,6,20)+pa(`M126 ${r1(b>126?b:126)}h48`,'none',K,5)+box(130,b-34,40,32,WOD,4)+tx(150,b-12,'0.5',15)+pa('M190 126H318M190 152H318','none',PUR,2,'stroke-dasharray="3 7"')+dim(214,42,214,126,'',PUR)+tx(224,90,'1 เมตร',16,PUR,'start')+dim(214,126,214,152,'',PUR)+tx(224,146,'10 ซม.',16,PUR,'start')+tx(372,186,'(วาดช่วงนี้ใหญ่กว่าจริง)',14,'#645e4d','end')+(v>.3?hx(116,b-12,`${v.toFixed(1)} ม./วิ`,17,BLU,'end'):'')},
      t:p=>p<.02?'วัดความสูงจากจุดต่ำสุดที่ของจะไปหยุด ได้ 1 + 0.1 = 1.1 เมตร':p<.6?'กำลังตก ความสูงเปลี่ยนเป็นความเร็ว':p>.98?'หดสั้นที่สุด ความสูงหมด ความเร็วหมด พลังงานทั้ง 5.5 จูลอยู่ในสปริง':'กดสปริงลงไป ช่วงนี้ความสูงก็ยังลดลงต่อ'}];
  let c=C[0],stop=()=>{},on=0;const R=$('#coR'),B=$('#coB');
  const f=()=>{const p=R.value/100,e=c.s(p),v=Math.sqrt(2*Math.max(0,e[1])/c.m),d=c.E<10?2:0;
    live('#coP','0 0 380 250',c.a(p,v)+ebar(14,210,352,32,[[e[0],PUR,'สูง '+num(e[0],d)],[e[1],BLU,'วิ่ง '+num(e[1],d)],[e[2],GRN,'สปริง '+num(e[2],d)]],c.E),c.n);
    say('#coO',`<p class="big">${e.map((x,i)=>`<span style="color:var(--c${'hvk'[i]})">${num(x,d)}</span>`).join(' + ')} = ${num(c.E,1)} จูล</p><p>${c.t(p)}</p>`)};
  const halt=()=>{stop();on=0;B.textContent='เล่น'};
  R.addEventListener('input',()=>{halt();f()});chips($('#coC'),C.map(x=>x.n),i=>{halt();c=C[i];R.value=0;f()});
  B.addEventListener('click',()=>{if(on) return halt();if(+R.value>99) R.value=0;const a=+R.value;on=1;B.textContent='หยุด';stop=tween(45*(100-a),p=>{R.value=a+(100-a)*p;f()},halt)});
}
fm('co',[['E_k','v','วิ่ง'],'+',['E_p','h','สูง'],'+',['E_{ps}','k','สปริง'],'|','=',['E_k','v','วิ่ง'],'+',['E_p','h','สูง'],'+',['E_{ps}','k','สปริง']],'รวมทั้งหมดตอนเริ่ม (ซ้าย) เท่ากับ รวมทั้งหมดตอนจบ (ขวา) อันไหนไม่มีก็ใส่ 0');

/* ---------- 9 power ---------- */
{
  const Ts=[5,10,25],s=live('#pwP','0 0 380 304',pa('M40 14H340','none',K,7)+pa('M110 14V262M270 14V262','none','#a58a55',5)+gnd(270,'',0,380,34)+dim(190,128,190,262,'',PUR)+hx(190,201,'5 เมตร',17,PUR)+pa('M92 128h36M252 128h36','none',PUR,4)
    +['pA','pB'].map((c,i)=>`<g class="${c}">${per(103+160*i,260,{s:.9,a:[158,172],b:[136,170],l:[48,-18],r:[30,-30],hip:40})}</g>`).join('')+tx(110,293,'25 วินาที',18,K)+tx(270,293,'',18,K,'middle','id="pwT"'),'สองคนแข่งไต่เชือกสูง 5 เมตร');
  let an=[];
  chips($('#pwC'),Ts.map(t=>t+' วินาที'),i=>{const t=Ts[i],P=3750/t,A=$('.pA',s),B=$('.pB',s);an.forEach(a=>a.cancel());an=[];$('#pwT').textContent=t+' วินาที';
    if(reduce||!A.animate){A.style.transform=`translateY(${-134*t/25}px)`;B.style.transform='translateY(-134px)'}
    else an=[[A,5000],[B,t*200]].map(([e,d])=>e.animate([{transform:'translateY(0)'},{transform:'translateY(-134px)',offset:d/6400},{transform:'translateY(-134px)'}],{duration:6400,iterations:Infinity}));
    say('#pwO',`<p>งานเท่ากันทั้งคู่ $750 × 5 = 3,750$ จูล</p><p>คนซ้าย $3,750 ÷ 25 = 150$ วัตต์</p><p class="big">คนขวา $3,750 ÷ ${t} = ${num(P)}$ วัตต์</p><p>${t<25?`เสร็จเร็วกว่า ${25/t} เท่า กำลังจึงมากกว่า ${25/t} เท่า`:'ใช้เวลาเท่ากัน กำลังก็เท่ากัน (นี่คือโจทย์ข้อ 16)'} <span class="mute">ภาพเร่งเวลา 5 เท่า</span></p>`);
    const L=$('#pwL');if(!L.children.length) L.innerHTML=times(75,j=>`<i style="--n:${j}"></i>`);[...L.children].forEach((e,j)=>e.classList.toggle('y',j<Math.floor(P/10)));$('#pwLn').textContent=Math.floor(P/10)},1);
}
fm('p1',[['P','','กำลัง','วัตต์ (W)'],'=',['W','w','งาน','จูล'],'÷',['t','','เวลา','วินาที']],'กำลัง เท่ากับ งาน หาร เวลา');
fm('p2',[['P','','กำลัง','วัตต์ (W)'],'=',['F','f','แรง','นิวตัน'],'×',['v','v','ความเร็ว','เมตรต่อวินาที']],'กำลัง เท่ากับ แรง คูณ ความเร็ว ใช้ตอนของวิ่งด้วยความเร็วเท่าเดิม');
slide('#scR',n=>{const d=['1<em>.</em>79','17<em>.</em>9','179','1,790','17,900','179,000'][n];$('#scN').textContent=n+' ครั้ง';$('#scP').innerHTML=d+(n<5?` <span style="font-size:.5em">× 10<sup style="font-size:.8em">${5-n}</sup></span>`:'')});

/* ---------- 10 simple machines ---------- */
{
  const s=live('#lvP','0 0 380 266','','คานงัดก้อนหิน'),R=$('#lvR');let stop=()=>{},down=0;
  const paint=k=>{const a=+R.value,q=k*11*rad,px=96,py=142,A=46,B=44*a,c=Math.cos(q),n=Math.sin(q),lx=px-A*c,ly=py-A*n,rx=px+B*c,ry=py+B*n,F=90/a;
    s.innerHTML=gnd(208,'',0,380,58)+pa(`M${px} ${py+4}L${px-24} 208h48z`,STE)+`<g transform="rotate(${r1(k*11)} ${px} ${py})">${box(px-A-22,py-5,A+B+34,10,WOD,3)}</g>`
      +`<g transform="translate(${r1(lx)} ${r1(ly-5)}) rotate(${r1(k*11)})">${pa('M-26 0q-6 -22 12 -34q18 -10 32 4q12 14 6 30z',STE)}</g>`+hx(8,ly-52,'หนัก 90 นิวตัน',16,K,'start')
      +arr(rx,ry-26-F*.75,rx,ry-8,RED,9)+hx(Math.min(rx,322),ry-34-F*.75,`กด ${num(F,1)} นิวตัน`,17,RED)
      +(k>.5?dim(22,ly+2,22,py,'',PUR)+hx(12,py+26,'ขึ้น 10 ซม.',15,PUR,'start')+pa(`M${r1(rx+16)} ${py}V${r1(ry)}`,'none',PUR,3)+hx(Math.min(rx+10,372),ry+26,`ลง ${10*a} ซม.`,16,PUR,'end'):'')
      +dim(px-A,230,px,230,'',K)+dim(px,230,px+B,230,'',K)+tx(px-A/2,248,'1 ส่วน',14)+tx(px+B/2,248,`${a} ส่วน`,14)};
  const f=()=>{stop();down=0;$('#lvB').textContent='กดคาน';paint(0);const a=+R.value,F=num(90/a,1);$('#lvN').textContent=a===1?'เท่ากับฝั่งหิน':a+' เท่าของฝั่งหิน';
    say('#lvO',`<p class="big">ออกแรงแค่ ${F} นิวตัน${a>1?` ผ่อนแรง ${a} เท่า`:' ไม่ผ่อนแรงเลย'}</p><p>แต่ถ้าอยากให้หินขึ้น 10 ซม. ต้องกดลง ${10*a} ซม. งานที่ให้กับงานที่ได้จึงเท่ากันคือ 9 จูล (คิดแบบไม่มีแรงฝืด)</p>`)};
  R.addEventListener('input',f);f();
  $('#lvB').addEventListener('click',()=>{stop();const a=down,b=down?0:1;down=b;$('#lvB').textContent=b?'ปล่อยคาน':'กดคาน';stop=tween(900,p=>paint(a+(b-a)*p*p*(3-2*p)))});
}
fm('ma',[['M.A.','','การได้เปรียบเชิงกล','ผ่อนแรงกี่เท่า'],'=',['F_{ได้}','f','น้ำหนักของ','นิวตัน'],'÷',['F_{ให้}','f','แรงที่เราออก','นิวตัน']],'ของหนักเป็นกี่เท่าของแรงที่เราออก');
fm('ef',[['Eff','','ประสิทธิภาพ','ไม่เกิน 100%'],'=',['W_{ได้}','w','งานที่ได้','จูล'],'÷',['W_{ให้}','w','งานที่เราทำ','จูล'],'×',['100','','ทำเป็น %']],'ลงแรงไป 100 ส่วน ได้งานจริงกี่ส่วน');
{
  const W=$('#efW');W.innerHTML=times(100,i=>`<i style="--n:${i}"></i>`);
  chips($('#efC'),['พื้นเอียง โจทย์ข้อ 19','คาน โจทย์ข้อ 20','เครื่องยนต์เบนซิน'],i=>{const n=[50,60,30][i];[...W.children].forEach((e,j)=>e.classList.toggle('y',j<n));
    say('#efO',`<p class="big">ได้จริง ${n} จาก 100 ส่วน</p><p>${['ยกของขึ้นสูงได้งาน 500 จูล แต่เราต้องทำงานไป 1,000 จูล อีก 500 หายไปกับแรงฝืดของพื้น','ให้งานไป 15 จูล หินได้ 9 จูล $#{9}{15} × 100 = 60%$','เครื่องยนต์เบนซินทั่วไปได้งานจริงราว 30% ที่เหลือร้อนทิ้งไปเฉย ๆ เครื่องถึงต้องมีหม้อน้ำ'][i]}</p>`)});
}

/* ---------- 11 momentum ---------- */
{
  const s=live('#moP','0 0 380 306','','รถบั๊มสองคันกับกล่องโมเมนตัม'),A=$('#moA'),B=$('#moB');
  const f=()=>{const a=+A.value,b=+B.value,p=300*a,q=100*b,r=(x,w,v,m)=>pa(`M${x} 270v${-v*11.5}h${w}v${v*11.5}z`,YEL)+tx(x+w/2,290,`มวล ${m}`,15)+(v>1&&w>60?tx(x+w/2,276.5-v*5.75,num(m*v),19):hx(x+w/2,262-v*11.5,num(m*v),19))+hx(x-8,Math.min(263,275-v*5.75),`เร็ว ${v}`,15,BLU,'end');
    $('#moAn').textContent=a+' ม./วิ';$('#moBn').textContent=b+' ม./วิ';
    s.innerHTML=gnd(92,'',0,380,10)+bump(56,92,'#4a463b')+arr(98,66,98+a*9,66,BLU,8)+bump(250,92,'#fff',1,.72)+arr(284,72,284+b*7,72,BLU,8)+pa('M0 270H380')+r(66,120,a,300)+r(280,40,b,100);
    say('#moO',`<p>คันใหญ่ $300 × ${a} = ${num(p)}$ คันเล็ก $100 × ${b} = ${num(q)}$ kg·m/s</p><p class="big">${p===q?'<span class="okc">หยุดยากเท่ากันพอดี</span>':p>q?'คันใหญ่หยุดยากกว่า':'คันเล็กหยุดยากกว่า'}</p><p>${p===q?'คันเล็กเบากว่า 3 เท่า เลยต้องเร็วกว่า 3 เท่า พื้นที่สี่เหลี่ยมถึงจะเท่ากัน':'พื้นที่สี่เหลี่ยม (กว้างเท่ามวล สูงเท่าความเร็ว) คือโมเมนตัม ลองปรับให้เท่ากัน'}</p>`)};
  [A,B].forEach(r=>r.addEventListener('input',f));f();
}
fm('p',[['p','','โมเมนตัม','kg·m/s'],'=',['m','','มวล','กิโลกรัม'],'×',['v','v','ความเร็ว','เมตรต่อวินาที']],'โมเมนตัม เท่ากับ มวล คูณ ความเร็ว และชี้ไปทางเดียวกับที่ของวิ่ง');

/* ---------- 12 impulse ---------- */
{
  const s=live('#imP','0 0 380 262',gnd(104,'',0,380,14)+wallv(12,20,104,26)+`<g class="bb">${ball(0,86,17)}</g><g class="nl"></g>`,'บอลชนกำแพงแล้วเด้ง กับเส้นจำนวนของความเร็ว'),U=$('#imU'),V=$('#imV');let an=0;
  const f=()=>{const u=+U.value,v=+V.value,X=n=>190+n*4,I=.4*(u+v),b=$('.bb',s);$('#imUn').textContent=u+' ม./วิ';$('#imVn').textContent=v?v+' ม./วิ':'0 (หยุดเลย)';
    $('.nl',s).innerHTML=pa('M20 200H360')+times(9,i=>{const n=-40+i*10;return pa(`M${X(n)} 194v12`,'none',K,n?2:4)+tx(X(n),226,num(n),15)})+tx(370,248,'ความเร็ว (ม./วิ)',15,K,'end')+arr(X(-u),172,X(v),172,YEL,13)+hx((X(-u)+X(v))/2,154,`เปลี่ยนไป ${u+v}`,18)+ci(X(-u),200,8,BLU)+ci(X(v),200,8,BLU)+tx(20,248,'ซ้ายคือลบ ขวาคือบวก',15,K,'start');
    if(an) an.cancel();an=0;const a=Math.min(2200,24000/u),c=v?Math.min(2600,24000/v):900,t=a+c+500;
    if(reduce||!b.animate) b.style.transform='translateX(200px)';else an=b.animate([{transform:'translateX(400px)'},{transform:'translateX(56px)',offset:a/t},{transform:'translateX(56px)',offset:(a+60)/t},{transform:`translateX(${v?400:60}px)`,offset:(a+60+c)/t},{transform:`translateX(${v?400:60}px)`}],{duration:t,iterations:Infinity});
    say('#imO',`<p class="big">$v - u = ${v} - (-${u}) = ${u+v}$</p><p>บอลหนัก 0.4 กก. การดล $I = 0.4 × ${u+v} = ${num(I)}$ kg·m/s</p><p>${v?(u===35&&v===25?'ตัวเลขชุดนี้คือโจทย์โมเมนตัมข้อ 6':`ถ้าแค่หยุดไม่เด้ง จะเปลี่ยนแค่ ${u} การเด้งกลับทำให้เปลี่ยนเพิ่มอีก ${v}`):'ชนแล้วหยุดเฉย ๆ เปลี่ยนน้อยที่สุด ลองเลื่อนให้มันเด้งกลับดู'}</p>`)};
  [U,V].forEach(r=>r.addEventListener('input',f));f();
}
fm('i1',[['I','w','การดล','kg·m/s'],'=',['m','','มวล','กิโลกรัม'],'×',['(v - u)','v','ความเร็วที่เปลี่ยนไป','ตอนจบ ลบ ตอนเริ่ม']],'ทางที่ 1 ดูจากความเร็วที่เปลี่ยนไป');
fm('i2',[['I','w','การดล','N·s'],'=',['F','f','แรงกระแทก','นิวตัน'],'×',['t','','เวลาที่โดนกัน','วินาที']],'ทางที่ 2 ดูจากแรงกับเวลา (N·s กับ kg·m/s คือหน่วยเดียวกัน)');

/* ---------- 13 hitting hard or soft ---------- */
{
  const O=[['พื้นปูน',2,150],['กองทราย',20,15],['ฟองน้ำหนา',50,6]],B=$('#egB');let k=0,stop=()=>{};
  const paint=(p,d)=>{const [n,t,F]=O[k],soft=[0,12,30][k],y=26+p*p*150+d*soft,x0=186,X=v=>x0+v*3.1,Y=v=>222-v*1.1;
    const g=[`<rect x="0" y="196" width="150" height="60" fill="${STE}"/>`+pa('M0 196H150')+pa('M20 212h14M70 226h18M112 210h12','none',K,2,'opacity=".4"'),`<path d="M0 206q40 -12 60 ${-8+d*16}q15 ${d*6} 30 0q30 ${-8-d*6} 60 8v50H0z" fill="#e8cd8f"/>`+pa(`M0 206q40 -12 60 ${r1(-8+d*16)}q15 ${r1(d*6)} 30 0q30 ${r1(-8-d*6)} 60 8`),`<path d="M8 196H48Q75 ${r1(196+d*62)} 102 196H142V256H8Z" fill="#ffe9a6"/>`+pa(`M8 256V196H48Q75 ${r1(196+d*62)} 102 196H142V256`)][k];
    live('#egP','0 0 380 270',g+(k===0&&d===1?pa('M48 194q8 -12 18 -5q10 -9 18 0q12 -3 16 5z','#fff')+ci(75,188,8,'#f7a91e')+pa('M36 186l8 -9 7 8M104 184l7 -8 8 9','none',K,2.5):`<ellipse cx="75" cy="${r1(y)}" rx="15" ry="20" fill="#fff" stroke="${K}" stroke-width="3"/>`)
      +(d>0?`<rect x="${x0}" y="${r1(Y(F))}" width="${r1(X(t*d)-x0)}" height="${r1(222-Y(F))}" fill="${YEL}" stroke="${K}" stroke-width="2.5"/>`:'')+pa(`M${x0} 42V222H362`)+[50,100,150].map(v=>pa(`M${x0-4} ${Y(v)}h8`,'none',K,2)+tx(x0-8,Y(v)+5,v,14,K,'end')).join('')+[0,20,50].map(v=>tx(X(v),241,v?v/1000:0,14)).join('')+tx(x0-26,28,'แรง (นิวตัน)',15,RED,'start')+tx(368,262,'เวลา (วินาที)',15,K,'end')+(d===1?tx(X(t)+8,Math.max(60,Y(F)-10),num(F)+' นิวตัน',18,RED,k?'middle':'start'):''),'ไข่ตกใส่'+n);
    if(d===1) say('#egO',`<p class="big">${k?'<span class="okc">ไข่รอด</span>':'<span class="badc">ไข่แตก</span>'} แรง ${num(F)} นิวตัน</p><p>หยุดภายใน ${t/1000} วินาที $F = 0.3 ÷ ${t/1000} = ${num(F)}$</p><p>พื้นที่เหลืองเท่ากันทั้งสามแบบคือ 0.3 (การดลเท่ากัน) ต่างกันแค่จะสูงผอมหรือเตี้ยกว้าง <span class="mute">เวลาที่ใช้หยุดเป็นค่าประมาณ</span></p>`)};
  const go=()=>{stop();$('#egO').innerHTML='<p class="big">กำลังตก</p><p>ไข่ทุกฟองหนัก 60 กรัม ถึงพื้นด้วยความเร็ว 5 เมตรต่อวินาทีเท่ากัน</p>';stop=tween(650,p=>paint(p,0),()=>{stop=tween([90,420,800][k],p=>paint(1,p||.001))})};
  chips($('#egC'),O.map(o=>o[0]),i=>{k=i;go()});B.addEventListener('click',go);
}
fm('f',[['F','f','แรงกระแทก','นิวตัน'],'=',['m(v - u)','w','การดล','โมเมนตัมที่เปลี่ยน'],'÷',['t','','เวลาที่ใช้หยุด','วินาที']],'แรงกระแทก เท่ากับ การดล หาร เวลา เวลายิ่งนาน แรงยิ่งน้อย');

/* ---------- 14 collisions ---------- */
{
  const s=live('#clP','0 0 380 232','','รถบั๊มคันดำกับคันขาวชนกัน'),I=['#clM','#clU','#clN','#clW'].map(x=>$(x));let st=0,stop=()=>{};
  const S=m=>.62+m*.0011,calc=()=>{const [m,u,n,w]=I.map(r=>+r.value),q=-w,p=m*u+n*q,v=p/(m+n);return {m,u,n,q,p,a:st?v:((m-n)*u+2*n*q)/(m+n),b:st?v:((n-m)*q+2*m*u)/(m+n)}};
  const row=(y,t,a,b,p)=>{const X=v=>190+v*.088;return tx(8,y-13,t,15,K,'start')+arr(190,y,X(a),y,K,8)+(Math.abs(b)>1?arr(X(a),y+10,X(a+b),y+10,'#8d8469',8):'')+pa(`M${r1(X(p))} ${y-9}v30`,'none',YEL,6)};
  /* t: -1 to 0 before the hit, 0 to 1.3 after */
  const paint=t=>{const c=calc(),gap=118,w=34*(S(c.m)+S(c.n)),k=gap/(c.u-c.q),x=(t<0?c.u*t:c.a*t)*k+168,z=(t<0?c.q*t:c.b*t)*k+168+w,L=t>=0?[c.a,c.b]:[c.u,c.q];
    s.innerHTML=gnd(98,'slick',0,380,18)+bump(x,98,'#4a463b',1,S(c.m))+bump(z,98,'#fff',-1,S(c.n))+[[x,L[0],c.m],[z,L[1],c.n]].map(([p,v,m],i)=>{const h=98-74*S(m)-8;return Math.abs(v)<.05?hx(p,h,'หยุด',16,BLU):arr(p-Math.sign(v)*12,h-4,p+Math.sign(v)*(8+Math.min(6,Math.abs(v))*4),h-4,BLU,7)}).join('')
      +pa('M190 128V224','none',K,2,'stroke-dasharray="3 6"')+row(150,'ก่อนชน',c.m*c.u,c.n*c.q,c.p)+(t>=0?row(200,'หลังชน',c.m*c.a,c.n*c.b,c.p):'')};
  const v=(x,a)=>Math.abs(x)<.005?'หยุดนิ่ง':`ไปทาง${x>0?'ขวา':'ซ้าย'} ${num(Math.abs(x))} ม./วิ`,sg=x=>x<0?`(${num(x)})`:num(x);
  const f=()=>{stop();const c=calc();['#clMn','#clUn','#clNn','#clWn'].forEach((o,i)=>{$(o).textContent=I[i].value+(i%2?' ม./วิ':' กก.')});paint(-1);
    say('#clO',`<p>ก่อนชน $${c.m} × ${c.u} + ${c.n} × ${sg(c.q)} = ${num(c.p)}$ kg·m/s</p><p>กด “ชนเลย” แล้วดูว่าหลังชนรวมได้เท่าไร</p>`)};
  I.forEach(r=>r.addEventListener('input',f));chips($('#clC'),['เด้งแยกกัน','ชนแล้วติดกัน'],i=>{st=i;f()});
  $('#clB').addEventListener('click',()=>{stop();const c=calc();stop=tween(2300,p=>paint(-1+2.3*p),()=>say('#clO',`<p>คันดำ${v(c.a)} คันขาว${v(c.b)}</p><p>ก่อนชน $${c.m} × ${c.u} + ${c.n} × ${sg(c.q)} = ${num(c.p)}$</p><p>หลังชน $${c.m} × ${sg(c.a)} + ${c.n} × ${sg(c.b)} ${Number.isInteger(r1(c.a*100))&&Number.isInteger(r1(c.b*100))?'=':'≈'} ${num(c.p)}$</p><p class="big okc">เท่ากันพอดี</p>`))});
}
fm('cl',[['m_1u_1','','คันแรก<br>ก่อนชน'],'+',['m_2u_2','','คันที่สอง<br>ก่อนชน'],'|','=',['m_1v_1','','คันแรก<br>หลังชน'],'+',['m_2v_2','','คันที่สอง<br>หลังชน']],'โมเมนตัมรวมก่อนชน เท่ากับ โมเมนตัมรวมหลังชน วิ่งสวนกันอย่าลืมใส่ลบให้คันหนึ่ง');
