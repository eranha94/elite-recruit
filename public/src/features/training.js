function drawPers(intro){stopAll();if(intro){PSEL={};PCAT=0;
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn('pers')||''}</span><h2>${t('pers')}</h2><p class="lead">${t('persP')}</p>
  <div class="cards"><div><b>${t('pc1')}</b>${t('pc1p')}</div><div><b>${t('pc2')}</b>${t('pc2p')}</div><div><b>${t('pc3')}</b>${t('pc3p')}</div><div><b>${t('pc4')}</b>${t('pc4p')}</div>${curTrack==='pol'?`<div><b>${t('c5')}</b>${t('c5p')}</div>`:''}</div>
  <button class="cta" id="pgo">${t('persGo')} ←</button></div></section>`;return}
  const [nm,qs]=PERS[PCAT],base=PCAT*10;
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button>
  <div class="bar"><span>${t('part')} ${PCAT+1}/9 · <b>${nm[lang==='ar'?1:0]}</b></span><div class="prog"><i style="width:${PCAT/9*100}%"></i></div></div>
  <p class="lead" style="font-size:14px">${t('persNote')}</p>
  <div class="plist">${qs.map((q,i)=>{const n=base+i+1,sc=q[2]==='yn'?SCYN:SC4;return`<div class="pq"><b>${n}. ${q[0]}</b>${lang==='ar'?`<small>${q[1]}</small>`:''}
    <div class="scale">${sc.map((o,j)=>`<button class="sopt" data-pq="${n}" data-v="${j}" aria-pressed="${PSEL[n]===j}">${o[0]}${lang==='ar'?`<small>${o[1]}</small>`:''}</button>`).join('')}</div>
    ${q[3]==='sup'?`<p class="sup">${t('supNote')}</p>`:''}</div>`}).join('')}</div>
  <div class="row" style="margin-top:16px">${PCAT>0?`<button class="ghost" id="pprev">${t('prevP')}</button>`:''}<button class="cta" id="pnext">${PCAT<8?t('nextP'):t('finish')} ←</button></div></div></section>`}
function persEnd(){PSEL={};store.log('pers',100,'learn');
  app.innerHTML=`<section class="sec"><div class="wrap"><div class="box"><h2>${t('persDoneH')}</h2><p class="lead">${t('persDoneP')}</p>
  <h3>${t('pairsH')}</h3><p class="lead">${t('pairsP')}</p><div class="mist">${[[2,62],[41,85],[36,82],[46,65],[7,88],[42,45]].map(([a,b])=>{const q=n=>PERS[Math.floor((n-1)/10)][1][(n-1)%10];return`<div><b>${a}. ${q(a)[0]}</b><b>${b}. ${q(b)[0]}</b>${lang==='ar'?`<small>${q(a)[1]} · ${q(b)[1]}</small>`:''}</div>`}).join('')}</div>
  <div class="row" style="margin-top:18px"><button class="cta" data-go="${curTrack}">${t('toTrack')}</button><button class="ghost" data-go="s5">${t('s5')}</button></div></div></div></section>`;window.scrollTo(0,0)}

/* ---------- signs & divided attention (spec) ---------- */
const TRI=(inner)=>`<svg viewBox="0 0 64 60"><polygon points="32,4 61,55 3,55" fill="#fff" stroke="#e63946" stroke-width="6" stroke-linejoin="round"/>${inner}</svg>`;
const SG={
train:TRI('<rect x="17" y="30" width="26" height="12" rx="2" fill="#14212b"/><rect x="34" y="24" width="9" height="8" fill="#14212b"/><rect x="21" y="25" width="4" height="6" fill="#14212b"/><circle cx="22" cy="45" r="3" fill="#14212b"/><circle cx="38" cy="45" r="3" fill="#14212b"/><rect x="14" y="48" width="34" height="2" fill="#14212b"/>'),
slip:TRI('<rect x="23" y="27" width="18" height="9" rx="3" fill="#14212b" transform="rotate(-12 32 31)"/><circle cx="25" cy="38" r="2.5" fill="#14212b"/><circle cx="38" cy="35" r="2.5" fill="#14212b"/><path d="M20 49c3-4 5 0 8-4M30 50c3-4 5 0 8-4" stroke="#14212b" stroke-width="2" fill="none"/>'),
light:TRI('<rect x="26" y="20" width="12" height="30" rx="3" fill="#14212b"/><circle cx="32" cy="26" r="3.2" fill="#e63946"/><circle cx="32" cy="35" r="3.2" fill="#e9a400"/><circle cx="32" cy="44" r="3.2" fill="#1f9d55"/>'),
noent:'<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="#e63946" stroke="#fff" stroke-width="3"/><rect x="12" y="27" width="40" height="10" fill="#fff"/></svg>'};
const SGK=['train','slip','light','noent'],SGKEY={R:{train:8,slip:6,light:7,noent:9},L:{train:1,slip:4,light:2,noent:3}};
const SGN={train:['רכבת','قطار'],slip:['זהירות, כביש מחליק','احذر طريق زلق'],light:['רמזור','إشارة ضوئية'],noent:['אין כניסה','ممنوع الدخول']};
let G=null,gLegend=true;
function legendHTML(side){return SGK.map(k=>`<span class="lg">${SG[k]}<b>${SGKEY[side][k]}</b></span>`).join('')}
function drawGameIntro(){stopAll();app.innerHTML=`<section class="sec"><div class="wrap">
  <button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn('s4')||''}</span><h2>${t('s4')}</h2><p class="lead">${t('s4d')}</p>
  <div class="box"><h3>${t('gRules')}</h3><p>${t('gR1')}</p>
  <table class="kt"><thead><tr><th>${t('gSign')}</th><th>${t('gRk')}</th><th>${t('gLk')}</th></tr></thead><tbody>${SGK.map(k=>`<tr><td><span class="kti">${SG[k]}</span>${SGN[k][lang==='ar'?1:0]}</td><td>${SGKEY.R[k]}</td><td>${SGKEY.L[k]}</td></tr>`).join('')}</tbody></table>
  <p class="lead">${t('gR2')}</p><label class="tg"><input type="checkbox" id="glg" ${gLegend?'checked':''}> ${t('gLeg')}</label>
  <div class="row" style="margin-top:12px"><button class="cta" id="gstart">${t('gStart')}</button></div></div></div></section>`;
  $('#glg').addEventListener('change',e=>{gLegend=e.target.checked})}
function startGame(dur=120000){stopAll();
  const pad=side=>`<div class="kp">${(side==='L'?[1,2,3,4]:[6,7,8,9]).map(d=>`<button class="pad" data-key="${d}">${d}</button>`).join('')}</div>`;
  app.innerHTML=`<section class="sec"><div class="wrap"><div class="bar gbar"><b>${SIM?`${t('part')} ${SIM.idx+1}/${SIM.secs.length} · `:''}${t('s4')}</b><span class="pill" id="glv" style="margin:0">1/8</span><div class="prog"><i id="gp" style="width:0%"></i></div><span class="tm" id="gtm">${fmt(dur/1000)}</span></div>
  <div class="arena" id="arena"><div class="lane" id="laneL"><span class="lbl">${t('sL')}</span></div><div class="lane" id="laneR"><span class="lbl">${t('sR')}</span></div></div>
  ${gLegend?`<div class="legs"><div class="leg">${legendHTML('L')}</div><div class="leg">${legendHTML('R')}</div></div>`:''}
  <div class="pads2">${pad('L')}${pad('R')}</div></div></section>`;
  const t0=performance.now(),H=$('#arena').clientHeight,lvlMs=dur/8;let raf=0,alive=true;
  const st={L:{ok:0,err:0,miss:0,rts:[]},R:{ok:0,err:0,miss:0,rts:[]}},cur={L:null,R:null};
  const fallMs=lv=>6000-(lv-1)*(3600/7);
  function spawn(side,now,delay=0){const type=pick(SGK.filter(k=>!cur[side]||k!==cur[side].type||Math.random()<.3)),el=document.createElement('div');el.className='sign';el.innerHTML=SG[type];$('#lane'+side).appendChild(el);
    const lv=Math.min(8,Math.floor((now-t0)/lvlMs)+1);cur[side]={type,el,born:now+delay,fall:fallMs(lv)};el.style.top='-70px'}
  function flash(el,c){el.classList.add(c);setTimeout(()=>el.remove(),180)}
  function loop(now){if(!alive)return;const e=now-t0;if(e>=dur){finish();return}
    const lv=Math.min(8,Math.floor(e/lvlMs)+1);$('#glv').textContent=lv+'/8';
    for(const side of ['L','R']){const c=cur[side];if(!c){spawn(side,now,side==='R'?400:0);continue}const p=(now-c.born)/c.fall;if(p<0)continue;c.el.style.top=(p*(H+70)-70)+'px';
      if(p>=1){st[side].miss++;flash(c.el,'fa');cur[side]=null}}
    $('#gp').style.width=(e/dur*100)+'%';$('#gtm').textContent=fmt(Math.ceil((dur-e)/1000));raf=requestAnimationFrame(loop)}
  function press(d){d=+d;const side=d<=4?'L':d>=6?'R':null;if(!side)return;const c=cur[side],now=performance.now();if(!c||now<c.born)return;
    if(SGKEY[side][c.type]===d){st[side].ok++;st[side].rts.push(now-c.born);flash(c.el,'hit');cur[side]=null}else{st[side].err++;c.el.classList.add('shake');setTimeout(()=>c.el.classList.remove('shake'),200)}}
  function finish(){alive=false;cancelAnimationFrame(raf);G=null;
    const tot=s=>s.ok+s.err+s.miss,all={ok:st.L.ok+st.R.ok,err:st.L.err+st.R.err,miss:st.L.miss+st.R.miss},rts=st.L.rts.concat(st.R.rts);
    const acc=tot(all)?Math.round(all.ok/tot(all)*100):0,rt=rts.length?Math.round(rts.reduce((a,b)=>a+b,0)/rts.length):0;
    if(SIM){simNext({s:'s4',pct:acc,ok:all.ok,n:tot(all)});return}store.set('s4',acc);store.log('s4',acc,'test');
    app.innerHTML=`<section class="sec"><div class="wrap"><div class="box"><h2>${t('resH')}</h2>
    <div class="stats"><div class="stat"><b>${acc}%</b><span>${t('acc')}</span></div><div class="stat"><b>${rt} <small>${t('ms')}</small></b><span>${t('rt')}</span></div></div>
    <table class="kt"><thead><tr><th></th><th>${t('gOk')}</th><th>${t('gErr')}</th><th>${t('miss')}</th></tr></thead><tbody>${['R','L'].map(s=>`<tr><td><b>${t(s==='R'?'sR':'sL')}</b></td><td>${st[s].ok}</td><td>${st[s].err}</td><td>${st[s].miss}</td></tr>`).join('')}</tbody></table>
    <p class="lead">${t('gExplain')}</p>
    <div class="row"><button class="cta" id="gstart">${t('again')}</button><button class="ghost" data-go="${curTrack}">${t('toTrack')}</button></div></div></div></section>`}
  G={press,stop(){alive=false;cancelAnimationFrame(raf);G=null}};raf=requestAnimationFrame(loop)}

/* ---------- story writing (3 pictures) ---------- */
let storyI=0;
function stDraft(){try{return JSON.parse(localStorage.getItem('er_story3')||'{}')}catch(e){return{}}}
function drawStory(){stopAll();const cnt=s=>s.trim()?s.trim().split(/\s+/).length:0,d=stDraft(),cur=d[storyI]||'';
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn('s6')||''}</span><h2>${t('storyH')}</h2><p class="lead">${t('storyP')}</p>
  <div class="tabs">${[0,1,2].map(i=>`<button class="tab" data-st="${i}" aria-pressed="${i===storyI}">${t('img')} ${i+1}${d[i]&&d[i].trim()?' ✓':''}</button>`).join('')}</div>
  <figure class="simg"><img src="story${storyI+1}.webp" alt="${t('img')} ${storyI+1}" loading="lazy"></figure>
  <div class="box"><div class="cards" style="margin-top:0"><div><b>${t('stB')}</b>${t('stBp')}</div><div><b>${t('stN')}</b>${t('stNp')}</div><div><b>${t('stA')}</b>${t('stAp')}</div></div>
  <h3>${t('linkW')}</h3><div class="words">${LINKW.map(w=>`<span>${w[0]}${lang==='ar'?` · ${w[1]}`:''}</span>`).join('')}</div>
  <div class="bar"><button class="ghost" id="st">${t('startT')}</button><span class="tm" id="tm">15:00</span><span id="wc" style="color:var(--mute)">${T[lang].wordsN(cnt(cur))}</span></div>
  <textarea id="story" dir="rtl" lang="he" aria-label="${t('storyH')}">${esc(cur)}</textarea><small style="color:var(--mute)">${t('saved')} · ${t('stNote')}</small>
  <h3 style="margin-top:20px">${t('chkH')}</h3><div class="chk">${['k1','k2','k3','k4','k5','k6'].map(k=>`<label><input type="checkbox">${t(k)}</label>`).join('')}</div></div></div></section>`;
  $('#story').addEventListener('input',e=>{const d2=stDraft();d2[storyI]=e.target.value;$('#wc').textContent=T[lang].wordsN(cnt(e.target.value));try{localStorage.setItem('er_story3',JSON.stringify(d2))}catch(_){}});
  $('#st').addEventListener('click',()=>{clearInterval(tick);const t0=Date.now();tick=setInterval(()=>{const el=$('#tm');if(!el){clearInterval(tick);return}const left=900-Math.floor((Date.now()-t0)/1000);el.textContent=fmt(Math.max(0,left));el.classList.toggle('low',left<=60);if(left<=0)clearInterval(tick)},500)})}

/* ---------- Stage 5 intro ---------- */
function drawQ5Intro(){stopAll();app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn('s5')||''}</span><h2>${t('s5')}</h2><p class="lead">${t('q5P')}</p>
  <h3>${t('q5H')}</h3><div class="cards">${(curTrack==='pol'?['c5','c1','c2','c3','c4']:['c1','c2','c3','c4']).map(c=>`<div><b>${t(c)}</b>${t(c+'p')}</div>`).join('')}</div>
  <button class="cta" data-again="s5" data-mode="learn">${t('q5Go')} ←</button></div></section>`}

/* ---------- tracks ---------- */
/* ---------- tracks ---------- */
const CH_A=[['chMath',['ma']],['chHeb',['hb']],['chShape',['s2']],['chDiag',['s3','mem','s4']],['chPers',['pers','s5']],['chStory',['s6']]];
const SIM_A={diag:[{s:'ma',n:8,lim:480},{s:'hb',n:8,lim:420},{s:'s2',n:6,lim:360},{s:'s3',n:10,lim:120},{s:'s4',dur:60000}],full:[{s:'ma',n:30,lim:1500},{s:'hb',n:30,lim:1200},{s:'s2',n:30,lim:1200},{s:'s3',n:30,lim:300},{s:'s4',dur:120000}]};
const TRACKS={ips:{ch:CH_A,...SIM_A},pol:{ch:CH_A,...SIM_A},mgb:{ch:CH_A,...SIM_A},
fire:{ch:[['chFm',['fm']],['chFh',['fh']],['chEn',['en']],['chFs',['s2h']],['chSp',['sp']],['chMc',['mc']]],
 diag:[{s:'fm',n:5,lim:300},{s:'fh',n:5,lim:240},{s:'en',n:4,lim:240},{s:'s2h',n:4,lim:300},{s:'sp',n:5,lim:150},{s:'mc',n:4,lim:240}],
 full:[{s:'fm',n:20,lim:1200},{s:'fh',n:20,lim:1000},{s:'en',n:10,lim:600},{s:'s2h',n:15,lim:900},{s:'sp',n:20,lim:400},{s:'mc',n:10,lim:600}]}};
for(const k in TRACKS)TRACKS[k].mods=TRACKS[k].ch.flatMap(c=>c[1]);
let curTrack='ips';try{curTrack=localStorage.getItem('er_track')||'ips'}catch(e){}
if(!TRACKS[curTrack])curTrack='ips';
const SCORED=id=>!!CFG[id]&&id!=='s5'&&id!=='mem'||id==='s4'||id==='mem';
const idxIn=id=>TRACKS[curTrack].mods.indexOf(id)+1;
const simKey=k=>`${k}-${curTrack}`;

/* ---------- fitness ---------- */
const FIT=[
{he:'שבועות 1–2: בסיס',ar:'الأسبوعان 1–2: أساس',w:[['ריצה קלה 20 דקות','ركض خفيف 20 دقيقة'],['שכיבות סמיכה 3×8','تمارين الضغط 3×8'],['בטן 3×15','تمارين البطن 3×15'],['תלייה על מוט 3× ככל שאפשר','التعلق على العقلة 3× قدر الإمكان']]},
{he:'שבועות 3–4: בנייה',ar:'الأسبوعان 3–4: بناء',w:[['ריצה 25 דקות + 6 ספרינטים של 200 מ׳','ركض 25 دقيقة + 6 سباقات 200 م'],['שכיבות סמיכה 3×12','تمارين الضغط 3×12'],['בטן 3×20','تمارين البطن 3×20'],['מתח 3× מקסימום (או מתח בעזרה)','العقلة 3× أقصى عدد (أو بمساعدة)']]},
{he:'שבועות 5–6: לקראת המבחן',ar:'الأسبوعان 5–6: قبل الاختبار',w:[['ריצת 3 ק״מ על זמן + 8×200 מ׳','ركض 3 كم مع توقيت + 8×200 م'],['שכיבות סמיכה 4×15','تمارين الضغط 4×15'],['בטן 4×20','تمارين البطن 4×20'],['מתח 4× מקסימום','العقلة 4× أقصى عدد']]}];
const FIT_X={mgb:[['ספרינטים וזחילה קצרה, נשיאת חבר/משקל 50 מ׳','سباقات قصيرة وزحف، حمل زميل/ثقل 50 م'],['הליכה עם תיק משקל 30–45 דקות','مشي مع حقيبة ثقيلة 30–45 دقيقة']],
 fire:[['עליית מדרגות 10 דקות עם תיק משקל','صعود الدرج 10 دقائق مع حقيبة ثقيلة'],['גרירה ונשיאה: דלי/בקבוקים מלאים 4×30 מ׳','السحب والحمل: دلو/زجاجات ممتلئة 4×30 م'],['אחיזה: תלייה ונשיאת משקל בידיים','قوة القبضة: التعلق وحمل الأثقال باليدين']]};
function fitDone(){try{return JSON.parse(localStorage.getItem('er_fit_'+curTrack)||'{}')}catch(e){return{}}}
function drawFit(){stopAll();const d=fitDone(),x=FIT_X[curTrack]||[];let total=0,done=0;
  const blk=FIT.map((wk,wi)=>`<div class="box" style="margin-bottom:12px"><h3>${wk[lang]}</h3><p class="lead" style="margin:4px 0 8px">${t('fitSess')}</p><ul>${wk.w.concat(x).map(e=>`<li>${e[lang==='ar'?1:0]}</li>`).join('')}</ul>
   <div class="chk" style="grid-template-columns:repeat(auto-fit,minmax(120px,1fr))">${[1,2,3,4,5,6].map(s=>{const k=`${wi}-${s}`;total++;if(d[k])done++;return`<label><input type="checkbox" data-fit="${k}" ${d[k]?'checked':''}>${t('fitS')} ${s}</label>`}).join('')}</div></div>`).join('');
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn('fit')}</span><h2>${t('fit')}</h2><p class="lead">${t('fitP')}</p>
  <div class="fb" style="margin-bottom:16px"><b>${t('fitWarnH')}</b>${t('fitWarn')}</div>
  <div class="meters"><div class="meter"><span>${t('fitProg')}</span><div><i style="width:${Math.round(done/total*100)}%;background:var(--ok)"></i></div><b>${done}/${total}</b></div></div>${blk}</div></section>`;
  app.querySelectorAll('[data-fit]').forEach(c=>c.addEventListener('change',()=>{const d2=fitDone();d2[c.dataset.fit]=c.checked;try{localStorage.setItem('er_fit_'+curTrack,JSON.stringify(d2))}catch(e){}drawFit()}))}

/* ---------- interview ---------- */
const IVQ={pol:[['ספר/י על עצמך בשתי דקות.','تحدّث عن نفسك في دقيقتين.'],['למה בחרת דווקא במשטרה?','لماذا اخترت الشرطة بالذات؟'],['ספר/י על מצב שבו פעלת תחת לחץ.','تحدّث عن موقف تصرفت فيه تحت ضغط.'],['מה תעשה אם תראה שוטר אחר מפר נוהל?','ماذا تفعل إذا رأيت شرطيًا آخر يخالف الإجراءات؟'],['מה לדעתך התכונה החשובה ביותר לשוטר?','ما الصفة الأهم للشرطي برأيك؟'],['ספר/י על טעות שעשית ומה למדת ממנה.','تحدّث عن خطأ ارتكبته وماذا تعلمت منه.']],
 fire:[['ספר/י על עצמך בשתי דקות.','تحدّث عن نفسك في دقيقتين.'],['למה דווקא כבאות והצלה?','لماذا الإطفاء والإنقاذ بالذات؟'],['איך את/ה מתמודד/ת עם משמרות ארוכות ועבודה בצוות?','كيف تتعامل مع الورديات الطويلة والعمل ضمن فريق؟'],['ספר/י על מצב שבו עזרת למישהו בשעת חירום.','تحدّث عن موقف ساعدت فيه شخصًا في حالة طوارئ.'],['מה תעשה אם מפקד ייתן הוראה שאתה לא מסכים איתה?','ماذا تفعل إذا أعطاك القائد أمرًا لا توافق عليه؟'],['איך את/ה שומר/ת על כושר?','كيف تحافظ على لياقتك؟']]};
const REQ_FIRE=[['מעל גיל 18','فوق سن 18'],['12 שנות לימוד לפחות','12 سنة تعليمية على الأقل'],['ידיעת השפה העברית','معرفة اللغة العبرية'],['רישיון נהיגה בתוקף, לפחות דרגה B','رخصة قيادة سارية، درجة B على الأقل'],['עמידה בדרישות הבריאות','استيفاء المتطلبات الصحية'],['מגורים כ־50 ק״מ מתחנת הכיבוי','السكن على بعد نحو 50 كم من محطة الإطفاء']];
function ivDraft(){try{return JSON.parse(localStorage.getItem('er_iv_'+curTrack)||'{}')}catch(e){return{}}}
function drawIv(){stopAll();const qs=IVQ[curTrack]||IVQ.pol,d=ivDraft();
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn('iv')}</span><h2>${t('iv')}</h2><p class="lead">${t('ivP')}</p>
  ${curTrack==='fire'?`<h3>${t('reqH')}</h3><div class="chk">${REQ_FIRE.map(r=>`<label><input type="checkbox">${r[lang==='ar'?1:0]}</label>`).join('')}</div><p class="lead" style="font-size:14px">${t('reqSrc')}</p>`:''}
  <h3>${t('ivTipsH')}</h3><div class="cards">${['iv1','iv2','iv3','iv4'].map(c=>`<div><b>${t(c)}</b>${t(c+'p')}</div>`).join('')}</div>
  <h3>${t('ivQH')}</h3><p class="lead">${t('ivQP')}</p>
  ${qs.map((q,i)=>`<div class="box" style="margin-bottom:12px"><b>${i+1}. ${q[0]}</b>${lang==='ar'?`<p class="help" style="margin-top:6px">${q[1]}</p>`:''}<textarea data-iv="${i}" style="min-height:110px;margin-top:8px" dir="rtl">${esc(d[i]||'')}</textarea></div>`).join('')}
  <small style="color:var(--mute)">${t('saved')}</small></div></section>`;
  app.querySelectorAll('[data-iv]').forEach(a=>a.addEventListener('input',()=>{const d2=ivDraft();d2[a.dataset.iv]=a.value;try{localStorage.setItem('er_iv_'+curTrack,JSON.stringify(d2))}catch(e){}}))}

/* ---------- pages ---------- */

const HERO=`<svg viewBox="0 0 520 300" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3e4c"/><stop offset="1" stop-color="#1f2d38"/></linearGradient></defs>
<rect width="520" height="300" fill="url(#sky)"/><polygon points="230,40 290,40 470,300 50,300" fill="#14212b"/><polygon points="230,40 290,40 470,300 50,300" fill="none" stroke="#ffffff30" stroke-width="2"/>
${[0,1,2,3,4].map(i=>{const y=60+i*i*10+i*28,h=8+i*5,w=3+i*2.2;return`<rect x="${260-w/2}" y="${y}" width="${w}" height="${h}" fill="#fff" opacity=".85"/>`}).join('')}
<g transform="translate(70 120)"><rect x="-3" y="40" width="6" height="140" fill="#9db0bd"/><g transform="translate(-34 -26) scale(1.06)">${SIG.stop.replace('<svg viewBox="0 0 64 64">','').replace('</svg>','')}</g></g>
<g transform="translate(430 140)"><rect x="-3" y="34" width="6" height="130" fill="#9db0bd"/><g transform="translate(-30 -28) scale(.95)">${SIG.noentry.replace('<svg viewBox="0 0 64 64">','').replace('</svg>','')}</g></g>
<g transform="translate(190 96)"><rect x="-2" y="20" width="4" height="50" fill="#9db0bd"/><g transform="translate(-14 -10) scale(.44)">${SIG.yield.replace('<svg viewBox="0 0 64 64">','').replace('</svg>','')}</g></g>
<g transform="translate(335 100)"><rect x="-2" y="20" width="4" height="56" fill="#9db0bd"/><g transform="translate(-15 -12) scale(.48)">${SIG.speed.replace('<svg viewBox="0 0 64 64">','').replace('</svg>','')}</g></g>
<rect x="200" y="210" width="120" height="14" rx="3" fill="#e63946"/><rect x="200" y="210" width="20" height="14" fill="#fff"/><rect x="240" y="210" width="20" height="14" fill="#fff"/><rect x="280" y="210" width="20" height="14" fill="#fff"/><rect x="204" y="224" width="5" height="40" fill="#9db0bd"/><rect x="311" y="224" width="5" height="40" fill="#9db0bd"/></svg>`;
