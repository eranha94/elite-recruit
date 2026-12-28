/* ==========================================================================
   Math learning bank (300 questions, 3 levels, topics in teaching order)
   + math simulation (5 per function) + black/white shapes generator
   ========================================================================== */

/* ---------- seeded randomness (so the bank is the same for everyone) ---------- */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function withSeed(seed,fn){const r=Math.random;Math.random=mulberry32(seed);try{return fn()}finally{Math.random=r}}
const gcd=(a,b)=>b?gcd(b,a%b):a;
const frac=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?String(n):`${n}/${d}`};
const eq=s=>lt(s);

/* ---------- topics ---------- */
const MTOP=[
 ['add',{he:'חיבור',ar:'الجمع'}],['sub',{he:'חיסור',ar:'الطرح'}],['mul',{he:'כפל',ar:'الضرب'}],['div',{he:'חילוק',ar:'القسمة'}],
 ['frac',{he:'שברים',ar:'الكسور'}],['pct',{he:'אחוזים',ar:'النسب المئوية'}],['eq',{he:'משוואות',ar:'المعادلات'}]];
const MCOUNT=[14,14,14,14,14,15,15]; // = 100 per level

function qNum(expr,ans,exHe,exAr,extra){return{prompt:{he:`כמה זה ${eq(expr)}?`,ar:`كم يساوي ${eq(expr)}؟`},opts:numDistract(ans,extra||[]),explain:{he:exHe,ar:exAr}}}

const MGEN={
add(l){let a,b,c=0;
  if(l===1){a=rnd(11,59);b=rnd(11,39)}else if(l===2){a=rnd(120,780);b=rnd(105,690)}else{a=rnd(1200,6800);b=rnd(350,2900);if(Math.random()<.4)c=rnd(110,690)}
  const s=a+b+c,expr=c?`${a} + ${b} + ${c}`:`${a} + ${b}`;
  return qNum(expr,s,`מחברים בשלבים: קודם ${a} + ${b} = ${a+b}${c?`, ואז ${a+b} + ${c} = ${s}`:''}. טיפ: מחברים קודם עשרות/מאות ואחר כך אחדות.`,`نجمع بمراحل: أولًا ${a} + ${b} = ${a+b}${c?`، ثم ${a+b} + ${c} = ${s}`:''}. نصيحة: نجمع العشرات/المئات أولًا ثم الآحاد.`,[s+10,s-10,s+100])},
sub(l){let a,b;if(l===1){a=rnd(30,99);b=rnd(11,a-5)}else if(l===2){a=rnd(300,950);b=rnd(105,a-50)}else{a=rnd(2000,9800);b=rnd(450,a-300)}
  const d=a-b;return qNum(`${a} − ${b}`,d,`${a} − ${b} = ${d}. בדיקה: ${d} + ${b} = ${a}.`,`${a} − ${b} = ${d}. للتحقق: ${d} + ${b} = ${a}.`,[d+10,d-10,a+b])},
mul(l){let a,b;if(l===1){a=rnd(2,9);b=rnd(2,9)}else if(l===2){a=rnd(12,49);b=rnd(3,9)}else{a=rnd(12,29);b=rnd(11,25)}
  const p=a*b;let he,ar;
  if(l===1){he=`לוח הכפל: ${a} × ${b} = ${p}.`;ar=`جدول الضرب: ${a} × ${b} = ${p}.`}
  else{const t1=b-b%10,o=b%10;if(l===2){const tn=a-a%10,on=a%10;he=`מפרקים: ${tn}×${b} = ${tn*b}, ועוד ${on}×${b} = ${on*b}. ביחד ${p}.`;ar=`نفكّك: ${tn}×${b} = ${tn*b}، و ${on}×${b} = ${on*b}. المجموع ${p}.`}
    else{he=`מפרקים את ${b}: ${a}×${t1} = ${a*t1}, ועוד ${a}×${o} = ${a*o}. ביחד ${p}.`;ar=`نفكّك ${b}: ${a}×${t1} = ${a*t1}، و ${a}×${o} = ${a*o}. المجموع ${p}.`}}
  return qNum(`${a} × ${b}`,p,he,ar,[p+a,p-b,p+10])},
div(l){let d,q;if(l===1){d=rnd(2,9);q=rnd(2,9)}else if(l===2){d=rnd(3,9);q=rnd(11,35)}else{d=rnd(11,25);q=rnd(4,30)}
  const a=d*q;return qNum(`${a} ÷ ${d}`,q,`שואלים: ${d} כפול כמה שווה ${a}? ${d} × ${q} = ${a}, לכן התשובה ${q}.`,`نسأل: ${d} ضرب كم يساوي ${a}؟ ${d} × ${q} = ${a}، إذن الجواب ${q}.`,[q+1,q-1,q*2])},
frac(l){
  if(l===1){const d=pick([2,4,10]),B=d*rnd(2,12),ans=B/d;
    return{prompt:{he:`כמה זה ${eq('1/'+d)} מתוך ${B}?`,ar:`كم يساوي ${eq('1/'+d)} من ${B}؟`},opts:numDistract(ans,[B-ans,B/2===ans?ans*2:B/2]),explain:{he:`${eq('1/'+d)} מתוך מספר = מחלקים אותו ב־${d}: ${B} ÷ ${d} = ${ans}.`,ar:`${eq('1/'+d)} من عدد = نقسمه على ${d}: ${B} ÷ ${d} = ${ans}.`}}}
  if(l===2){const d=pick([3,4,5,6,8]),n=rnd(2,d-1),B=d*rnd(3,15),ans=B/d*n;
    return{prompt:{he:`כמה זה ${eq(n+'/'+d)} מתוך ${B}?`,ar:`كم يساوي ${eq(n+'/'+d)} من ${B}؟`},opts:numDistract(ans,[B/d,B-ans]),explain:{he:`מחלקים במכנה: ${B} ÷ ${d} = ${B/d}. כופלים במונה: ${B/d} × ${n} = ${ans}.`,ar:`نقسم على المقام: ${B} ÷ ${d} = ${B/d}. نضرب بالبسط: ${B/d} × ${n} = ${ans}.`}}}
  const b=pick([2,3,4]),k=pick([2,3]),d=b*k,n1=rnd(1,b-1),n2=rnd(1,d-1),num=n1*k+n2,ans=frac(num,d);
  const wrong=[frac(n1+n2,b+d),frac(n1+n2,d),frac(num+1,d),frac(num,d*2)].filter(x=>x!==ans);
  return{prompt:{he:`כמה זה ${eq(`${n1}/${b} + ${n2}/${d}`)}?`,ar:`كم يساوي ${eq(`${n1}/${b} + ${n2}/${d}`)}؟`},opts:optsFrom(ans,wrong).map(o=>({...o,label:eq(o.label)})),
    explain:{he:`מביאים למכנה משותף ${d}: ${eq(`${n1}/${b} = ${n1*k}/${d}`)}. מחברים מונים: ${eq(`${n1*k}/${d} + ${n2}/${d} = ${num}/${d}`)}${frac(num,d)!==`${num}/${d}`?`, ומצמצמים: ${eq(ans)}`:''}. לא מחברים מכנים!`,
      ar:`نوحّد المقام إلى ${d}: ${eq(`${n1}/${b} = ${n1*k}/${d}`)}. نجمع البسط: ${eq(`${n1*k}/${d} + ${n2}/${d} = ${num}/${d}`)}${frac(num,d)!==`${num}/${d}`?`، ثم نختصر: ${eq(ans)}`:''}. لا نجمع المقامات!`}}},
pct(l){
  if(l===1){const p=pick([10,50,25]),B=pick([20,40,60,80,100,120,200,400]),ans=B*p/100;const tip={10:['10% = מחלקים ב־10.','10% = نقسم على 10.'],50:['50% = חצי.','50% = نصف.'],25:['25% = רבע.','25% = ربع.']}[p];
    return{prompt:{he:`כמה זה ${eq(p+'%')} מתוך ${B}?`,ar:`كم يساوي ${eq(p+'%')} من ${B}؟`},opts:numDistract(ans,[B-ans,p]),explain:{he:`${tip[0]} ${B} → ${ans}.`,ar:`${tip[1]} ${B} → ${ans}.`}}}
  if(l===2){const p=5*rnd(1,19),B=20*rnd(2,20),ans=B*p/100;
    return{prompt:{he:`כמה זה ${eq(p+'%')} מתוך ${B}?`,ar:`كم يساوي ${eq(p+'%')} من ${B}؟`},opts:numDistract(ans,[B/10,B-ans]),explain:{he:`מוצאים 1%: ${B} ÷ 100 = ${B/100}. כופלים ב־${p}: ${eq(`${B/100} × ${p} = ${ans}`)}.`,ar:`نجد 1%: ${B} ÷ 100 = ${B/100}. نضرب في ${p}: ${eq(`${B/100} × ${p} = ${ans}`)}.`}}}
  if(Math.random()<.5){const Y=pick([20,40,50,80,200,400]),p=pick([5,10,20,25,40,50,75]),X=Y*p/100;
    if(!Number.isInteger(X))return MGEN.pct(3);
    return{prompt:{he:`${X} הוא כמה אחוזים מתוך ${Y}?`,ar:`${X} هو كم بالمئة من ${Y}؟`},opts:optsFrom(p+'%',[p*2,p/2,100-p,p+10].filter(v=>v>0&&v<=100&&v!==p).map(v=>v+'%')),
      explain:{he:`מחלקים חלק בשלם וכופלים ב־100: ${eq(`${X} ÷ ${Y} × 100 = ${p}%`)}.`,ar:`نقسم الجزء على الكل ونضرب في 100: ${eq(`${X} ÷ ${Y} × 100 = ${p}%`)}.`}}}
  const P=pick([80,120,150,200,240,300,400]),p=pick([10,15,20,25,50]),inc=P*p/100,ans=P+inc;
  return{prompt:{he:`מחיר מוצר היה ${P} ₪ ועלה ב־${p}%. מה המחיר החדש?`,ar:`كان سعر منتج ${P} ₪ وارتفع بنسبة ${p}%. ما السعر الجديد؟`},opts:numDistract(ans,[inc,P-inc,P+p]),
    explain:{he:`ההתייקרות: ${P} × ${p} ÷ 100 = ${inc}. המחיר החדש: ${P} + ${inc} = ${ans} ₪.`,ar:`الزيادة: ${P} × ${p} ÷ 100 = ${inc}. السعر الجديد: ${P} + ${inc} = ${ans} ₪.`}}},
eq(l){
  if(l===1){const x=rnd(2,40),a=rnd(3,30),b=x+a;return{prompt:{he:`מצאו את x: ${eq(`x + ${a} = ${b}`)}`,ar:`جد قيمة x: ${eq(`x + ${a} = ${b}`)}`},opts:numDistract(x,[b+a,b]),explain:{he:`מחסירים ${a} משני הצדדים: ${eq(`x = ${b} − ${a} = ${x}`)}.`,ar:`نطرح ${a} من الطرفين: ${eq(`x = ${b} − ${a} = ${x}`)}.`}}}
  if(l===2){const a=rnd(2,9),x=rnd(2,15),b=rnd(1,30),c=a*x+b;return{prompt:{he:`מצאו את x: ${eq(`${a}x + ${b} = ${c}`)}`,ar:`جد قيمة x: ${eq(`${a}x + ${b} = ${c}`)}`},opts:numDistract(x,[x+2,c-b,Math.round(c/a)]),
    explain:{he:`מחסירים ${b}: ${eq(`${a}x = ${c-b}`)}. מחלקים ב־${a}: ${eq(`x = ${x}`)}.`,ar:`نطرح ${b}: ${eq(`${a}x = ${c-b}`)}. نقسم على ${a}: ${eq(`x = ${x}`)}.`}}}
  if(Math.random()<.5){const a=rnd(2,6),x=rnd(1,12),b=rnd(1,9),c=a*(x+b);return{prompt:{he:`מצאו את x: ${eq(`${a}(x + ${b}) = ${c}`)}`,ar:`جد قيمة x: ${eq(`${a}(x + ${b}) = ${c}`)}`},opts:numDistract(x,[c/a,x+b,c-b]),
    explain:{he:`מחלקים ב־${a}: ${eq(`x + ${b} = ${c/a}`)}. מחסירים ${b}: ${eq(`x = ${x}`)}.`,ar:`نقسم على ${a}: ${eq(`x + ${b} = ${c/a}`)}. نطرح ${b}: ${eq(`x = ${x}`)}.`}}}
  const c=rnd(2,5),a=c+rnd(1,4),x=rnd(2,12),b=rnd(1,15),d=a*x-c*x-b;
  if(d<=0)return MGEN.eq(3);
  return{prompt:{he:`מצאו את x: ${eq(`${a}x − ${b} = ${c}x + ${d}`)}`,ar:`جد قيمة x: ${eq(`${a}x − ${b} = ${c}x + ${d}`)}`},opts:numDistract(x,[x+1,(d+b)/(a+c)|0,d+b]),
    explain:{he:`מעבירים אגפים: ${eq(`${a}x − ${c}x = ${d} + ${b}`)}, כלומר ${eq(`${a-c}x = ${d+b}`)}. מחלקים: ${eq(`x = ${x}`)}.`,ar:`ننقل الحدود: ${eq(`${a}x − ${c}x = ${d} + ${b}`)}، أي ${eq(`${a-c}x = ${d+b}`)}. نقسم: ${eq(`x = ${x}`)}.`}}}};

let MBANK=null;
function mathBank(){if(MBANK)return MBANK;MBANK={};
  for(const l of [1,2,3]){MBANK[l]={};MTOP.forEach(([k],ti)=>{MBANK[l][k]=withSeed(l*1009+ti*97+7,()=>Array.from({length:MCOUNT[ti]},()=>({...MGEN[k](l),topic:k,level:l})))})}
  return MBANK}

/* math simulation: 5 from each function, real-exam order, level 2 mostly */
const MSIM_ORDER=['mul','sub','frac','eq','pct','div'];
function genMaSim(n){const per=Math.max(1,Math.round(n/MSIM_ORDER.length)),out=[];
  for(const k of MSIM_ORDER)for(let i=0;i<per;i++)out.push(MGEN[k](i===per-1&&per>2?3:2));
  return out.slice(0,n)}

/* ==========================================================================
   Shapes — black & white, in the style of the computerised exams:
   row series, 3x3 matrices and shape analogies. Every option has a reason.
   ========================================================================== */
const SNAME={circle:{he:'עיגול',ar:'دائرة'},square:{he:'ריבוע',ar:'مربع'},triangle:{he:'משולש',ar:'مثلث'},diamond:{he:'מעוין',ar:'معيّن'}};
const FNAME={w:{he:'לבן (ריק)',ar:'أبيض (فارغ)'},b:{he:'שחור',ar:'أسود'},g:{he:'אפור',ar:'رمادي'}};
const FCOL={w:'#fff',b:'#111',g:'#9a9a9a'};
const SLOTS={1:[[50,50]],2:[[30,50],[70,50]],3:[[50,28],[28,70],[72,70]],4:[[30,30],[70,30],[70,70],[30,70]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]]};
const CORNER={he:['שמאלית עליונה','ימנית עליונה','ימנית תחתונה','שמאלית תחתונה'],ar:['العلوية اليسرى','العلوية اليمنى','السفلية اليمنى','السفلية اليسرى']};
function glyph(sh,x,y,s,f,rot=0){const st=`fill="${FCOL[f]}" stroke="#111" stroke-width="3" stroke-linejoin="round"`;
  if(sh==='circle')return`<circle cx="${x}" cy="${y}" r="${s}" ${st}/>`;
  if(sh==='square')return`<rect x="${x-s}" y="${y-s}" width="${2*s}" height="${2*s}" ${st}/>`;
  if(sh==='diamond')return`<polygon points="${x},${y-s*1.2} ${x+s},${y} ${x},${y+s*1.2} ${x-s},${y}" ${st}/>`;
  return`<polygon points="${x},${y-s} ${x+s},${y+s*.85} ${x-s},${y+s*.85}" ${st} transform="rotate(${rot} ${x} ${y})"/>`}
// frame = {items:[{sh,f,rot}], layout:'count'|'corners', hl:index-of-filled-corner}
function frameSVG(fr,cls='sf'){let g='';
  if(fr.corners){fr.corners.forEach((it,i)=>{const [x,y]=SLOTS[4][i];g+=glyph(it.sh,x,y,13,it.f,it.rot||0)})}
  else{const pos=SLOTS[fr.items.length]||SLOTS[5];const s=fr.items.length<=1?24:fr.items.length<=2?17:13;fr.items.forEach((it,i)=>{const [x,y]=pos[i];g+=glyph(it.sh,x,y,fr.big?28:s,it.f,it.rot||0)})}
  return`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><rect x="2" y="2" width="96" height="96" fill="#fff" stroke="#9aa3ab" stroke-width="2"/>${g}</svg>`}
const fkey=fr=>JSON.stringify(fr);
const W=(he,ar)=>({he,ar});

/* build 5 options from the correct frame + labelled mutations */
function shapeOpts(ans,muts,okWhy){const seen=new Set([fkey(ans)]),opts=[{fr:ans,ok:true,why:okWhy}];
  for(const m of shuffle(muts)){if(opts.length>=5)break;const k=fkey(m.fr);if(!seen.has(k)){seen.add(k);opts.push({fr:m.fr,ok:false,why:m.why})}}
  let guard=0;while(opts.length<5&&guard++<60){const m=clone(ans),arr=m.corners||m.items,i=rnd(0,arr.length-1);
    if(Math.random()<.5){const o=arr[i].f;arr[i].f=pick(['w','g','b'].filter(x=>x!==o))}else{const o=arr[i].sh;arr[i].sh=pick(SH3.filter(x=>x!==o))}
    const k=fkey(m);if(!seen.has(k)){seen.add(k);opts.push({fr:m,ok:false,why:W('אחת הצורות שונה (בסוג או במילוי) ממה שהכלל קובע.','أحد الأشكال مختلف (في النوع أو التعبئة) عمّا تحدده القاعدة.')})}}
  return shuffle(opts)}
const clone=o=>JSON.parse(JSON.stringify(o));
const SH3=['circle','square','triangle','diamond'];

/* --- row series types --- */
function serMoving(){const sh=pick(SH3),start=rnd(0,3),dir=pick([1,3]);const at=i=>({corners:[0,1,2,3].map(c=>({sh,f:c===(start+dir*i)%4?'b':'w'}))});
  const fr=[0,1,2,3].map(at),ans=at(4),pos=(start+dir*4)%4,dirHe=dir===1?'עם כיוון השעון':'נגד כיוון השעון',dirAr=dir===1?'مع اتجاه عقارب الساعة':'عكس اتجاه عقارب الساعة';
  const muts=[1,2,3].map(k=>{const m=clone(ans);m.corners.forEach((c,i)=>c.f=i===(pos+k)%4?'b':'w');return{fr:m,why:W(`הצורה השחורה בפינה הלא נכונה. היא צריכה להיות בפינה ה${CORNER.he[pos]}.`,`الشكل الأسود في الزاوية الخطأ. يجب أن يكون في الزاوية ${CORNER.ar[pos]}.`)}});
  const m2=clone(ans);m2.corners[(pos+2)%4].f='b';muts.push({fr:m2,why:W('יש כאן שתי צורות שחורות, ובכל שלב יש רק אחת.','هنا شكلان أسودان، وفي كل خطوة يوجد واحد فقط.')});
  const m3=clone(ans);m3.corners.forEach(c=>c.sh=SH3[(SH3.indexOf(sh)+1)%4]);muts.push({fr:m3,why:W(`סוג הצורה השתנה ל${SNAME[m3.corners[0].sh].he}, אבל לאורך כל הסדרה יש רק ${SNAME[sh].he}.`,`نوع الشكل تغيّر إلى ${SNAME[m3.corners[0].sh].ar}، لكن في كل السلسلة يوجد ${SNAME[sh].ar} فقط.`)});
  return{fr,ans,muts,rule:W(`הצורה השחורה זזה בכל שלב לפינה הבאה ${dirHe}.`,`ينتقل الشكل الأسود في كل خطوة إلى الزاوية التالية ${dirAr}.`)}}
function serCount(){const sh=pick(SH3),f=pick(['w','b','g']),s0=rnd(1,2);const at=i=>({items:Array.from({length:s0+i},()=>({sh,f}))});
  const fr=[0,1,2].map(at),ans=at(3),n=s0+3;
  const muts=[{fr:at(2),why:W(`יש ${n-1} צורות. בכל שלב נוספת צורה אחת, לכן צריך ${n}.`,`يوجد ${n-1} أشكال. في كل خطوة يُضاف شكل، لذا نحتاج ${n}.`)}];
  if(n<5)muts.push({fr:at(4),why:W(`יש ${n+1} צורות — הוספת שתיים במקום אחת.`,`يوجد ${n+1} أشكال — أُضيف اثنان بدل واحد.`)});
  const of=f==='b'?'w':'b';const m1=clone(ans);m1.items.forEach(x=>x.f=of);muts.push({fr:m1,why:W(`המספר נכון, אבל המילוי ${FNAME[of].he} — בסדרה כל הצורות ${FNAME[f].he}.`,`العدد صحيح، لكن التعبئة ${FNAME[of].ar} — في السلسلة كل الأشكال ${FNAME[f].ar}.`)});
  const os=SH3[(SH3.indexOf(sh)+1)%4];const m2=clone(ans);m2.items.forEach(x=>x.sh=os);muts.push({fr:m2,why:W(`המספר נכון, אבל הצורה ${SNAME[os].he} במקום ${SNAME[sh].he}.`,`العدد صحيح، لكن الشكل ${SNAME[os].ar} بدل ${SNAME[sh].ar}.`)});
  const m3=clone(ans);m3.items[0].f=of;muts.push({fr:m3,why:W('אחת הצורות במילוי שונה. כל הצורות בשלב צריכות להיות זהות.','أحد الأشكال بتعبئة مختلفة. يجب أن تكون كل الأشكال في الخطوة متطابقة.')});
  return{fr,ans,muts,rule:W(`בכל שלב נוסף עוד ${SNAME[sh].he} אחד, לכן בשלב הבא יהיו ${n}.`,`في كل خطوة يُضاف ${SNAME[sh].ar} آخر، لذا في الخطوة التالية سيكون ${n}.`)}}
function serCycle(){const cyc=shuffle(SH3).slice(0,3),fl=pick([['w','b'],['w','g'],['b','g']]);const at=i=>({items:[{sh:cyc[i%3],f:fl[i%2]}],big:1});
  const fr=[0,1,2,3,4].map(at),ans=at(5),sh=cyc[5%3],f=fl[5%2],of=fl[(5+1)%2];
  const muts=cyc.filter(s=>s!==sh).map(s=>({fr:{items:[{sh:s,f}],big:1},why:W(`המילוי נכון, אבל הצורה צריכה להיות ${SNAME[sh].he} (הסדר חוזר: ${cyc.map(c=>SNAME[c].he).join(' ← ')}).`,`التعبئة صحيحة، لكن الشكل يجب أن يكون ${SNAME[sh].ar} (الترتيب يتكرر: ${cyc.map(c=>SNAME[c].ar).join(' ← ')}).`)}));
  muts.push({fr:{items:[{sh,f:of}],big:1},why:W(`הצורה נכונה, אבל המילוי מתחלף בכל שלב — עכשיו תורו של ${FNAME[f].he}.`,`الشكل صحيح، لكن التعبئة تتبدل في كل خطوة — الآن دور ${FNAME[f].ar}.`)});
  cyc.filter(s=>s!==sh).forEach(s=>muts.push({fr:{items:[{sh:s,f:of}],big:1},why:W('גם הצורה וגם המילוי לא נכונים.','الشكل والتعبئة كلاهما خطأ.')}));
  return{fr,ans,muts,rule:W(`שני כללים: הצורות חוזרות בסדר ${cyc.map(c=>SNAME[c].he).join(' ← ')}, והמילוי מתחלף לסירוגין (${FNAME[fl[0]].he} / ${FNAME[fl[1]].he}).`,`قاعدتان: الأشكال تتكرر بالترتيب ${cyc.map(c=>SNAME[c].ar).join(' ← ')}، والتعبئة تتبدل بالتناوب (${FNAME[fl[0]].ar} / ${FNAME[fl[1]].ar}).`)}}
function serTwo(){const cyc=shuffle(SH3).slice(0,3),fc=['w','g','b'],sh2=pick(SH3);
  const at=i=>({items:[{sh:cyc[i%3],f:'w'},{sh:sh2,f:fc[i%3]}]});const fr=[0,1,2,3].map(at),ans=at(4);
  const muts=[];cyc.filter(s=>s!==cyc[4%3]).forEach(s=>{const m=clone(ans);m.items[0].sh=s;muts.push({fr:m,why:W(`הצורה השמאלית לא נכונה: אחרי ${SNAME[cyc[3%3]].he} מגיע ${SNAME[cyc[4%3]].he}.`,`الشكل الأيمن خطأ: بعد ${SNAME[cyc[3%3]].ar} يأتي ${SNAME[cyc[4%3]].ar}.`)})});
  fc.filter(f=>f!==fc[4%3]).forEach(f=>{const m=clone(ans);m.items[1].f=f;muts.push({fr:m,why:W(`המילוי של הצורה הימנית לא נכון: הסדר הוא לבן ← אפור ← שחור, ועכשיו ${FNAME[fc[4%3]].he}.`,`تعبئة الشكل الأيسر خطأ: الترتيب أبيض ← رمادي ← أسود، والآن ${FNAME[fc[4%3]].ar}.`)})});
  const m=clone(ans);m.items.reverse();muts.push({fr:m,why:W('הצורות הוחלפו במקומן.','تبدّل مكان الشكلين.')});
  return{fr,ans,muts,rule:W(`לצורה השמאלית יש סדר קבוע: ${cyc.map(c=>SNAME[c].he).join(' ← ')}. הצורה הימנית נשארת ${SNAME[sh2].he}, והמילוי שלה משתנה: לבן ← אפור ← שחור.`,`للشكل الأيسر ترتيب ثابت: ${cyc.map(c=>SNAME[c].ar).join(' ← ')}. الشكل الأيمن يبقى ${SNAME[sh2].ar}، وتعبئته تتغير: أبيض ← رمادي ← أسود.`)}}

/* --- 3x3 matrix --- */
function genMatrix(){const shs=shuffle(SH3).slice(0,3),fls=shuffle(['w','g','b']);const ps=shuffle([0,1,2]),pf=shuffle([0,1,2]);
  const cell=(r,c)=>({items:Array.from({length:c+1},()=>({sh:shs[(r+ps[c])%3],f:fls[(r*2+pf[c])%3]}))});
  const grid=[0,1,2].map(r=>[0,1,2].map(c=>cell(r,c))),ans=grid[2][2],sh=ans.items[0].sh,f=ans.items[0].f;
  const muts=[];shs.filter(s=>s!==sh).forEach(s=>{const m=clone(ans);m.items.forEach(x=>x.sh=s);muts.push({fr:m,why:W(`${SNAME[s].he} כבר מופיע בשורה התחתונה (או בעמודה). בכל שורה ובכל עמודה כל צורה מופיעה פעם אחת.`,`${SNAME[s].ar} موجود في الصف السفلي (أو في العمود). في كل صف وكل عمود يظهر كل شكل مرة واحدة.`)})});
  ['w','g','b'].filter(x=>x!==f).forEach(x=>{const m=clone(ans);m.items.forEach(y=>y.f=x);muts.push({fr:m,why:W(`המילוי ${FNAME[x].he} כבר קיים בשורה/בעמודה. חסר רק ${FNAME[f].he}.`,`التعبئة ${FNAME[x].ar} موجودة في الصف/العمود. ينقص فقط ${FNAME[f].ar}.`)})});
  const m1=clone(ans);m1.items.pop();muts.push({fr:m1,why:W('מספר הצורות לא נכון: בעמודה השמאלית תמיד יש 3.','عدد الأشكال خطأ: في العمود الأيسر دائمًا 3.')});
  return{kind:'matrix',grid,ans,muts,rule:W('שלושה כללים: בכל שורה ובכל עמודה יש שלוש צורות שונות ושלושה מילויים שונים, ומספר הצורות נקבע לפי העמודה (1, 2, 3).','ثلاث قواعد: في كل صف وكل عمود ثلاثة أشكال مختلفة وثلاث تعبئات مختلفة، وعدد الأشكال يحدده العمود (1، 2، 3).')}}

/* --- analogy A : B = C : ? --- */
function genAnalogy(){const tr=pick(['invert','add','rotate','swap']);const sh=pick(SH3),sh2=pick(SH3.filter(s=>s!==sh));
  const mk=(s,f,n,rot=0)=>({items:Array.from({length:n},()=>({sh:s,f,rot}))});
  let A,B,C,D,why,muts=[];
  if(tr==='invert'){const n1=rnd(1,3),n2=rnd(1,3);A=mk(sh,'w',n1);B=mk(sh,'b',n1);C=mk(sh2,'b',n2);D=mk(sh2,'w',n2);
    why=W('המילוי מתהפך: לבן הופך לשחור ושחור הופך ללבן. הצורה והמספר לא משתנים.','التعبئة تنقلب: الأبيض يصبح أسود والأسود أبيض. الشكل والعدد لا يتغيران.');
    muts=[{fr:C,why:W('זו בדיוק הצורה C — לא הופעל השינוי.','هذا هو الشكل C نفسه — لم يُطبّق التغيير.')},{fr:mk(sh2,'w',n2===3?2:n2+1),why:W('המילוי נכון, אבל מספר הצורות השתנה.','التعبئة صحيحة، لكن عدد الأشكال تغيّر.')},{fr:mk(sh,'w',n2),why:W(`הצורה צריכה להישאר ${SNAME[sh2].he}.`,`يجب أن يبقى الشكل ${SNAME[sh2].ar}.`)},{fr:mk(sh2,'g',n2),why:W('אפור הוא לא ההפך של שחור בכלל הזה.','الرمادي ليس عكس الأسود في هذه القاعدة.')}]}
  else if(tr==='add'){const f=pick(['w','b','g']),n1=rnd(1,2),n2=rnd(1,3);A=mk(sh,f,n1);B=mk(sh,f,n1+2);C=mk(sh2,f,n2);D=mk(sh2,f,n2+2);
    why=W('מוסיפים 2 צורות זהות. הצורה והמילוי לא משתנים.','نضيف شكلين متطابقين. الشكل والتعبئة لا يتغيران.');
    muts=[{fr:mk(sh2,f,n2+1),why:W('נוספה רק צורה אחת — צריך שתיים.','أُضيف شكل واحد فقط — نحتاج اثنين.')},{fr:mk(sh2,f,Math.min(5,n2+3)),why:W('נוספו יותר משתי צורות.','أُضيف أكثر من شكلين.')},{fr:mk(sh,f,n2+2),why:W(`הצורה צריכה להישאר ${SNAME[sh2].he}.`,`يجب أن يبقى الشكل ${SNAME[sh2].ar}.`)},{fr:mk(sh2,f==='b'?'w':'b',n2+2),why:W('המספר נכון, אבל המילוי השתנה.','العدد صحيح، لكن التعبئة تغيّرت.')}]}
  else if(tr==='rotate'){const r0=pick([0,90]),f=pick(['w','b']),f2=pick(['w','b','g']);A=mk('triangle',f,1,r0);B=mk('triangle',f,1,r0+90);C=mk('triangle',f2,2,r0+90);D=mk('triangle',f2,2,r0+180);
    A.big=B.big=1;why=W('המשולש מסתובב 90° עם כיוון השעון. המילוי והמספר לא משתנים.','المثلث يدور 90° مع اتجاه عقارب الساعة. التعبئة والعدد لا يتغيران.');
    muts=[{fr:mk('triangle',f2,2,r0),why:W('הסיבוב הפוך — 90° נגד כיוון השעון.','الدوران معكوس — 90° عكس عقارب الساعة.')},{fr:C,why:W('המשולש לא הסתובב בכלל.','المثلث لم يدُر أبدًا.')},{fr:mk('triangle',f2,2,r0+270),why:W('המשולש הסתובב 180° במקום 90°.','المثلث دار 180° بدل 90°.')},{fr:mk('triangle',f2==='b'?'w':'b',2,r0+180),why:W('הכיוון נכון, אבל המילוי השתנה.','الاتجاه صحيح، لكن التعبئة تغيّرت.')}]}
  else{const f=pick(['w','b','g']),n1=rnd(1,3),n2=rnd(1,3),sh3=pick(SH3.filter(s=>s!==sh&&s!==sh2));A=mk(sh,f,n1);B=mk(sh2,f,n1);C=mk(sh2,f,n2);D=mk(sh,f,n2);
    why=W(`${SNAME[sh].he} ו${SNAME[sh2].he} מתחלפים זה בזה. המילוי והמספר לא משתנים.`,`${SNAME[sh].ar} و${SNAME[sh2].ar} يتبادلان. التعبئة والعدد لا يتغيران.`);
    muts=[{fr:C,why:W('לא בוצעה ההחלפה.','لم يتم التبديل.')},{fr:mk(sh3,f,n2),why:W(`${SNAME[sh3].he} לא מופיע בכלל בכלל הזה.`,`${SNAME[sh3].ar} لا يظهر في هذه القاعدة.`)},{fr:mk(sh,f,n2===3?2:n2+1),why:W('הצורה נכונה, אבל המספר השתנה.','الشكل صحيح، لكن العدد تغيّر.')},{fr:mk(sh,f==='b'?'w':'b',n2),why:W('הצורה נכונה, אבל המילוי השתנה.','الشكل صحيح، لكن التعبئة تغيّرت.')}]}
  return{kind:'analogy',fr:[A,B,C],ans:D,muts,rule:why}}

function genShapeQ(hard){const r=Math.random();let g;
  if(hard)g=r<.35?genMatrix():r<.6?genAnalogy():r<.8?serTwo():serCycle();
  else g=r<.22?serMoving():r<.42?serCount():r<.6?serCycle():r<.75?serTwo():r<.9?genMatrix():genAnalogy();
  const okWhy=W(`נכון. ${g.rule.he}`,`صحيح. ${g.rule.ar}`);
  const opts=shapeOpts(g.ans,g.muts,okWhy).map(o=>({label:frameSVG(o.fr,'sfo'),ok:o.ok,raw:true,why:o.ok?okWhy:W(`לא נכון: ${o.why.he}`,`غير صحيح: ${o.why.ar}`)}));
  let fig;
  if(g.kind==='matrix')fig=`<div class="mx">${g.grid.flat().map((c,i)=>i===8?'<div class="mxq">?</div>':frameSVG(c)).join('')}</div>`;
  else if(g.kind==='analogy')fig=`<div class="srow an">${frameSVG(g.fr[0])}<b>:</b>${frameSVG(g.fr[1])}<b>=</b>${frameSVG(g.fr[2])}<b>:</b><div class="sq">?</div></div>`;
  else fig=`<div class="srow" style="--n:${g.fr.length+1}">${g.fr.map(f=>frameSVG(f)).join('')}<div class="sq">?</div></div>`;
  const prompt=g.kind==='matrix'?W('איזו צורה משלימה את המטריצה?','أي شكل يُكمل المصفوفة؟'):g.kind==='analogy'?W('הקשר בין הצורה הראשונה לשנייה זהה לקשר בין השלישית לרביעית. מהי הצורה החסרה?','العلاقة بين الشكل الأول والثاني هي نفسها بين الثالث والرابع. ما الشكل الناقص؟'):W('איזו צורה ממשיכה את הסדרה?','أي شكل يُكمل السلسلة؟');
  return{kind:'shape2',fig,prompt,opts,explain:g.rule}}
const genShapes=n=>Array.from({length:n},()=>genShapeQ(false));
const genShapesHard=n=>Array.from({length:n},()=>genShapeQ(true));

/* ---------- math bank page ---------- */
let mLevel=1;
function drawMathBank(){stopAll();const B=mathBank(),b=store.get();
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><h2>${t('ma')}</h2><p class="lead">${t('maBankP')}</p>
  <div class="tabs">${[1,2,3].map(l=>`<button class="tab" data-ml="${l}" aria-pressed="${l===mLevel}">${t('lvl'+l)}</button>`).join('')}</div>
  <div class="stages">${MTOP.map(([k,nm],i)=>{const v=b[`ma-${mLevel}-${k}`];return`<button class="stage" data-mb="${k}"><span class="n">${i+1}</span><span><b>${L(nm)}</b><small>${B[mLevel][k].length} ${t('qs')}</small></span><span class="best ${v>=80?'g':''}">${v!==undefined?`${t('best')}: ${v}%`:t('notYet')}</span></button>`}).join('')}</div>
  <p class="note" style="border:0;padding-top:14px">${t('maBankNote')}</p></div></section>`}
function startMathTopic(k){const B=mathBank(),nm=MTOP.find(x=>x[0]===k)[1];
  startQuiz('ma','learn',{qs:B[mLevel][k],key:`ma-${mLevel}-${k}`,back:'ma',title:{he:`${T.he['lvl'+mLevel]} · ${nm.he}`,ar:`${T.ar['lvl'+mLevel]} · ${nm.ar}`}});window.scrollTo(0,0)}

/* ---------- final exam grade (0–10) ---------- */
function gradeOf(pct){const s=Math.round(pct/10);return{s,k:s>=10?'grA':s>=7?'grB':s>=4?'grC':'grD'}}
