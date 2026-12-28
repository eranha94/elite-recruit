function academyArt(k='all'){const shapes={pol:'M100 28L158 50V103Q158 146 100 174Q42 146 42 103V50Z M72 99L92 119L132 76',mgb:'M100 28L170 148H30Z M65 128L100 68L135 128',fire:'M100 24C125 70 155 80 155 118A55 55 0 0 1 45 118C45 90 72 75 76 52L92 88Z M100 104Q130 140 100 158Q70 140 100 104',ips:'M45 38H155V162H45Z M72 38V162M100 38V162M128 38V162',all:'M100 20L178 65V135L100 180L22 135V65Z M55 105L100 65L145 105M55 135L100 95L145 135'};return `<svg class="academy-art" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="94" fill="none" stroke="currentColor" opacity=".22"/><circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" stroke-dasharray="2 7" opacity=".5"/><path d="${shapes[k]||shapes.all}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M0 100H20M180 100H200M100 0V20M100 180V200" stroke="currentColor"/></svg>`}
function cinematicScene(){return `<div class="cinema-scene" aria-hidden="true"><div class="cinema-sky"></div><div class="cinema-grid"></div><div class="cinema-horizon"></div><div class="cinema-beacon"><div class="beacon-ring ring-a"></div><div class="beacon-ring ring-b"></div><div class="beacon-ring ring-c"></div><div class="beacon-core">${academyArt()}</div></div><div class="cinema-particles">${Array.from({length:18},(_,i)=>`<i style="--x:${(i*37+13)%100}%;--y:${(i*23+9)%100}%;--d:${i%7}s"></i>`).join('')}</div><div class="cinema-vignette"></div></div>`}
function drawHome(){delete document.body.dataset.unit;stopAll();if(document.documentElement.dataset.personality==='tactical'&&window.erTactical){app.innerHTML=window.erTactical.home();return;}const bi=(he,ar)=>lang==='ar'?ar:he;app.innerHTML=`
<section class="academy-front cinema-front">${cinematicScene()}<div class="wrap"><div class="front-copy"><div class="front-kicker"><i></i> ELITE RECRUIT / ACADEMY</div><h1>${bi("הדרך שלך<br>למדים מתחילה<br><em>כאן.</em>","طريقك إلى<br>الزي الرسمي<br><em>يبدأ هنا.</em>")}</h1><p>${t('tag')} · ${t('heroP')}</p><div class="row"><button class="cta" data-go="${curTrack}">${t('start')} ←</button><button class="ghost lt2" data-go="vision">${t('vLink')}</button></div></div><div class="front-art cinema-caption"><span>PREPARE / TRAIN / ADVANCE</span><strong>04</strong></div></div></section>
<section class="wrap">${window.erWarmup.markup()}</section><section class="sec academy-divisions"><div class="wrap"><div class="division-heading"><div><small>02 / TRAINING DIVISIONS</small><h2>${t('tracksH')}</h2><p class="lead">${t('tracksP')}</p></div><strong>04</strong></div><div class="division-grid">${['pol','mgb','fire','ips'].map((k,i)=>`<button class="division-card" data-go="${k}"><span class="division-index">0${i+1} / ${({pol:'POLICE',mgb:'BORDER POLICE',fire:'FIRE & RESCUE',ips:'PRISON SERVICE'})[k]}</span>${academyArt(k)}<span class="division-copy"><b>${t(k)}${authState==='in'&&!hasAccess(k)?` <em class="lockpill">${t('locked')}</em>`:''}</b><small>${t(k+'S')}</small><span class="division-bottom"><span>${TRACKS[k].mods.length} ${t('stagesW')}</span><span aria-hidden="true">←</span></span></span></button>`).join('')}</div></div></section>
<section class="sec academy-method"><div class="wrap"><small>03 / THE METHOD</small><h2>${t('whyH')}</h2><div class="feat">${['f1','f2','f3'].map((f,i)=>`<div><span>0${i+1}</span><b>${t(f)}</b><p>${t(f+'p')}</p></div>`).join('')}</div></div></section>`}
function modDone(id,b,h){if(id==='ma')return Object.keys(b).filter(k=>/^ma-\d-/.test(k)&&b[k]>=70).length>=7;
  if(id==='s6'){try{return Object.values(JSON.parse(localStorage.getItem('er_story3')||'{}')).some(x=>x&&x.trim().split(/\s+/).length>=40)}catch(e){return false}}
  if(SCORED(id))return b[id]>=70;return h.some(x=>x.k===id)}
function trackPlan(tr){const b=store.get(),h=store.hist(),diag=b[`diag-${tr}`];
  const chs=TRACKS[tr].ch.map(([ck,ms])=>({ck,ms,done:ms.every(m=>modDone(m,b,h))}));
  let next;if(diag===undefined)next={id:'diag',name:t('diagH'),d:t('diagP')};
  else{for(const c of chs){const m=c.ms.find(x=>!modDone(x,b,h));if(m){next={id:m,name:t(m),d:t(m+'d'),ch:c.ck};break}}if(!next)next={id:'full',name:t('fullH'),d:t('fullP')}}
  const doneN=chs.filter(c=>c.done).length+(diag!==undefined?1:0),total=chs.length+2;
  return{b,h,diag,chs,next,pct:Math.round(doneN/total*100)}}
function drawTrack(tr){document.body.dataset.unit=tr;stopAll();curTrack=tr;try{localStorage.setItem('er_track',tr)}catch(e){}
  const P=trackPlan(tr),sub=window.erCloud&&window.erCloud.sub,gated=gateOn(),fin=window.erCloud?.finalState?.[tr]?.used||0;
  const left=gated&&sub&&sub.until?daysBetween(todayIso(),sub.until):null;
  let n=1;const stepCls=(done,cur)=>done?'done':cur?'cur':'';
  const diagCur=P.next.id==='diag',finCur=P.next.id==='full';
  app.innerHTML=`<section class="sec course"><div class="wrap">
  ${gated?'':`<button class="back" data-go="">→ ${t('back')}</button>`}
  <div class="chead2">${academyArt(tr)}<div class="cht"><small>${t('myCourse')}</small><h2>${t(tr)}</h2>${left!==null?`<span class="subbadge ${left<=7?'soon':''}">${T[lang].subLeft(heDate(sub.until),left)}</span>`:''}</div>
    <div class="cprog"><strong>${P.pct}%</strong><small>${t('pathDone')}</small><div><i style="width:${P.pct}%"></i></div></div></div>
  <div class="nextcard"><small>${t('nextStep')}</small><b>${esc(P.next.name)}</b><p>${esc(P.next.d||'')}</p><button class="cta" data-go="${P.next.id}">${t('goNext')} ←</button></div>
  <h3 class="pathh">${t('pathH')}</h3>
  <ol class="path">
    <li class="pstep ${stepCls(P.diag!==undefined,diagCur)}"><span class="pn">${n++}</span><div class="pb"><b>${t('diagH')}</b><small>${P.diag!==undefined?T[lang].diagDone(P.diag):t('diagS')}</small><div class="pm"><button class="pmod" data-go="diag">${t(P.diag!==undefined?'again':'start2')}</button></div></div></li>
    ${P.chs.map(c=>`<li class="pstep ${stepCls(c.done,P.next.ch===c.ck)}"><span class="pn">${n++}</span><div class="pb"><b>${t(c.ck)}</b><div class="pm">${c.ms.map(m=>{const v=P.b[m],dn=modDone(m,P.b,P.h);return`<button class="pmod ${dn?'ok':''} ${P.next.id===m?'nx':''}" data-go="${m}"><span>${t(m)}</span>${SCORED(m)&&v!==undefined?`<em>${v}%</em>`:dn?'<em>✓</em>':''}</button>`}).join('')}</div></div></li>`).join('')}
    <li class="pstep ${stepCls(false,finCur)}"><span class="pn">${n++}</span><div class="pb"><b>${t('fullH')}</b><small>${T[lang].finLeft(Math.max(0,10-fin),10)}</small><div class="pm"><button class="pmod" data-go="full">${t('start2')}</button></div></div></li>
  </ol>
  <div class="row" style="margin-top:18px"><button class="ghost" data-go="me">${t('meH')}</button></div>
  <p class="note" style="border:0;padding-top:14px">${t(tr==='fire'?'srcFire':'srcA')}</p></div></section>`}

function drawStage(s){stopAll();app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><span class="pill">${idxIn(s)||''}</span><h2>${t(s)}</h2><p class="lead">${t(s+'d')}</p>
  <div class="modes"><button class="mode" data-again="${s}" data-mode="learn"><b>${t('learn')}</b><span>${t('learnD')}</span></button><button class="mode t" data-again="${s}" data-mode="test"><b>${t('test')}</b><span>${t('testD')} (${CFG[s].n} ${t('qs')} · ${CFG[s].per?`${CFG[s].per} ${t('secPerQ')}`:fmt(CFG[s].lim)})</span></button></div></div></section>`}
function drawModule(id){if(id==='ma')drawMathBank();else if(id==='pers')drawPers(true);else if(id==='s4')drawGameIntro();else if(id==='s5')drawQ5Intro();else if(id==='s6')drawStory();else if(id==='fit')drawFit();else if(id==='iv')drawIv();else drawStage(id)}

/* ---------- simulations ---------- */
let SIM=null;
const simName=k=>t(k==='diag'?'diagH':'fullH');
function drawSimIntro(kind){stopAll();SIM=null;const secs=TRACKS[curTrack][kind],tot=secs.reduce((a,x)=>a+(x.per?x.per*x.n:x.lim||x.dur/1000),0);const fin=kind==='full'?finalInfo():null;
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><h2>${simName(kind)} · ${t(curTrack)}</h2><p class="lead">${t(kind==='diag'?'diagP':'fullP')}</p>
  <div class="box"><div class="mist">${secs.map((x,i)=>`<div><b>${t('part')} ${i+1}: ${t(x.s)}</b><small>${x.n?`${x.n} ${t('qs')} · `:''}${x.per?`${x.per} ${t('secPerQ')}`:fmt(x.lim||x.dur/1000)}</small></div>`).join('')}</div>
  <p class="lead" style="margin-top:14px">${t('simTot')}: ${fmt(tot)} · ${t('simNote')}</p>${fin?`<div class="fb" style="margin-bottom:14px"><b>${t('finAttempts')}</b>${fin}</div>`:''}<button class="cta" data-sim="${kind}">${t('simGo')} ←</button></div></div></section>`}
function finalInfo(){const st=window.erCloud?.finalState?.[curTrack];const used=st?st.used:0;return T[lang].finLeft(Math.max(0,10-used),10)}
async function simStart(kind){let attempt=null;
  if(kind==='full'&&window.erCloud?.startFinal){const r=await window.erCloud.startFinal(curTrack);if(!r.ok){app.querySelector('.box').insertAdjacentHTML('beforeend',`<p class="lerr" style="color:var(--red)">${t(r.code==='limit'?'finLimit':'finErr')}</p>`);return}attempt=r.attemptId}
  SIM={kind,secs:TRACKS[curTrack][kind],idx:0,res:[],attempt,track:curTrack};simSection()}
function simSection(){const x=SIM.secs[SIM.idx];stopAll();
  app.innerHTML=`<section class="sec"><div class="wrap"><div class="box"><p class="pill">${simName(SIM.kind)} · ${t('part')} ${SIM.idx+1}/${SIM.secs.length}</p><h2>${t(x.s)}</h2>
  <p class="lead">${t(x.s+'d')}</p>${x.s==='s4'?`<table class="kt"><thead><tr><th>${t('gSign')}</th><th>${t('gRk')}</th><th>${t('gLk')}</th></tr></thead><tbody>${SGK.map(k=>`<tr><td><span class="kti">${SG[k]}</span>${SGN[k][lang==='ar'?1:0]}</td><td>${SGKEY.R[k]}</td><td>${SGKEY.L[k]}</td></tr>`).join('')}</tbody></table>`:''}
  <p><b>${x.n?`${x.n} ${t('qs')} · `:''}${x.per?`${x.per} ${t('secPerQ')}`:fmt(x.lim||x.dur/1000)}</b></p><button class="cta" id="simgo">${t('startPart')} ←</button></div></div></section>`}
function simRun(){const x=SIM.secs[SIM.idx];if(x.s==='s4')startGame(x.dur);else startQuiz(x.s,'test',{n:x.n,lim:x.lim||0,per:x.per||0});window.scrollTo(0,0)}
function simNext(r){SIM.res.push(r);SIM.idx++;if(SIM.idx<SIM.secs.length){simSection();return}
  const res=SIM.res,kind=SIM.kind,attempt=SIM.attempt,trk=SIM.track,tot=Math.round(res.reduce((a,x)=>a+x.pct,0)/res.length);SIM=null;const gr=gradeOf(tot);
  if(kind==='full'&&attempt&&window.erCloud?.submitFinal)window.erCloud.submitFinal({attemptId:attempt,track:trk,pct:tot,sections:res.map(x=>({s:x.s,name:T.he[x.s]||x.s,pct:x.pct}))});store.set(simKey(kind),tot);store.log(simKey(kind),tot,'sim');
  const weak=res.slice().sort((a,z)=>a.pct-z.pct)[0];
  app.innerHTML=`<section class="sec"><div class="wrap"><div class="box"><h2>${t('resH')} · ${simName(kind)}</h2>
  ${kind==='full'?`<div class="grade ${gr.k}"><b>${gr.s}<small>/10</small></b><span>${t(gr.k)}</span></div><p class="lead">${t('finMail')}</p>`:`<div class="stats"><div class="stat"><b>${tot}%</b><span>${t('simAvg')}</span></div></div>`}
  <div class="meters">${res.map(x=>`<div class="meter"><span>${t(x.s)}</span><div><i style="width:${x.pct}%;background:${x.pct>=80?'var(--ok)':x.pct>=60?'var(--blue)':'var(--red)'}"></i></div><b>${x.pct}%</b></div>`).join('')}</div>
  <div class="fb"><b>${t('recH')}</b>${t('recP')} <b style="display:inline">${t(weak.s)}</b> (${weak.pct}%).</div>
  <div class="row" style="margin-top:18px"><button class="cta" data-go="${weak.s}">${t('recGo')} ←</button><button class="ghost" data-go="me">${t('meH')}</button></div></div></div></section>`;window.scrollTo(0,0)}

/* ---------- personal area ---------- */
const KNAME=k=>{const m=/^(diag|full)-?(\w*)$/.exec(k);if(m)return simName(m[1])+(m[2]?` · ${t(m[2])}`:'');return t(k)};
function drawMe(){document.body.dataset.unit=curTrack;stopAll();const b=store.get(),h=store.hist().slice().reverse(),stg=TRACKS[curTrack].mods.filter(SCORED);
  const todo=stg.filter(i=>b[i]===undefined||b[i]<70);
  const dt=ts=>new Date(ts).toLocaleDateString(lang==='ar'?'ar':'he-IL',{day:'numeric',month:'numeric'})+' '+new Date(ts).toLocaleTimeString(lang==='ar'?'ar':'he-IL',{hour:'2-digit',minute:'2-digit'});
  const dg=b[simKey('diag')],fl=b[simKey('full')];
  const scored=stg.filter(i=>Number.isFinite(b[i])),coverage=stg.length?Math.round(scored.length/stg.length*100):0;
  const avg=scored.length?Math.round(scored.reduce((sum,i)=>sum+b[i],0)/scored.length):null;
  const next=todo.slice().sort((a,z)=>(b[a]??-1)-(b[z]??-1))[0];
  const bi=(he,ar)=>lang==='ar'?ar:he;
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><h2>${t('meH')}${user&&user.name?` · ${esc(user.name)}`:''}</h2><p class="lead">${t('meP')}</p>
  <div class="academy-dashboard"><div class="academy-progress"><div class="academy-ring" style="--progress:${coverage}%"><strong>${coverage}%</strong></div><div><small>${bi('כיסוי תרגול במסלול','تغطية التدريب في المسار')}</small><h3>${scored.length} / ${stg.length}</h3><p>${bi('שלבים עם ציון שמור, לא סיכויי קבלה','مراحل لها نتيجة محفوظة، وليس احتمال القبول')}</p></div></div><div class="academy-next"><small>${bi('הצעד הבא שלך','خطوتك التالية')}</small><h3>${next?t(next):bi('כל הכבוד','أحسنت')}</h3><button class="cta" data-go="${next||curTrack}">${bi('המשך אימון','متابعة التدريب')} ←</button></div><div class="academy-average"><small>${bi('ממוצע ציוני שיא במסלול','متوسط أفضل النتائج في المسار')}</small><strong>${avg===null?'—':avg+'%'}</strong></div></div>
  <div class="stats"><div class="stat"><b>${h.length}</b><span>${t('meCount')}</span></div><div class="stat"><b>${dg!==undefined?dg+'%':'—'}</b><span>${t('diagH')}</span></div><div class="stat"><b>${fl!==undefined?fl+'%':'—'}</b><span>${t('fullH')}</span></div></div>
  <h3>${t('meBest')} · ${t(curTrack)}</h3><div class="meters">${stg.map(i=>{const v=b[i];return`<div class="meter"><span>${t(i)}</span><div><i style="width:${v||0}%;background:${v>=80?'var(--ok)':v>=60?'var(--blue)':'var(--red)'}"></i></div><b>${v!==undefined?v+'%':'—'}</b></div>`}).join('')}</div>
  <div class="fb" style="margin-bottom:22px"><b>${t('recH')}</b>${todo.length?`${t('meRec')}<div class="row" style="margin-top:10px">${todo.map(i=>`<button class="ghost" data-go="${i}">${t(i)}</button>`).join('')}</div>`:t('meAllGood')}</div>
  <h3>${t('meHist')}</h3><div class="mist">${h.length?h.slice(0,20).map(x=>`<div><b>${KNAME(x.k)} · ${x.pct}%</b><small>${dt(x.ts)} · ${x.mode==='sim'?t('simW'):x.mode==='learn'?t('learn'):t('test')}</small></div>`).join(''):`<div>${t('meEmpty')}</div>`}</div></div></section>`}

/* ---------- plans ---------- */
function drawPlans(){stopAll();const P=[['plFree','0 ₪','plFreeD',['plF1','plF2','plF3']],['plFull','149 ₪','plFullD',['plU1','plU2','plU3']],['plPers','349 ₪','plPersD',['plP1','plP2','plP3']]];
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="${curTrack}">→ ${t('back')}</button><h2>${t('plH')}</h2><p class="lead">${t('plP')}</p>
  <div class="plans">${P.map((p,i)=>`<div class="plan ${i===1?'hot':''}"><b>${t(p[0])}</b><div class="price">${p[1]}</div><small>${t(p[2])}</small><ul>${p[3].map(k=>`<li>${t(k)}</li>`).join('')}</ul>
  ${i===0?`<span class="tag on">${t('plNow')}</span>`:`<button class="ghost" disabled>${t('soon')}</button>`}</div>`).join('')}</div>
  <p class="note" style="border:0">${t('plNote')}</p></div></section>`}

/* ---------- vision ---------- */
const VIS_ADV=[['vA1','vA1p'],['vA2','vA2p'],['vA3','vA3p'],['vA4','vA4p'],['vA5','vA5p'],['vA6','vA6p']];
function drawVision(){stopAll();app.innerHTML=`
  <section class="hero vis"><div class="wrap"><div class="txt"><p class="eyebrow">${t('vEye')}</p><h1>${t('tag')}</h1><p>${t('vLead')}</p>
  <div class="row"><button class="cta" data-go="${authState==='out'?'':curTrack}">${t(authState==='out'?'vJoin':'start')} ←</button></div></div>${HERO}</div></section>
  <section class="sec"><div class="wrap vgrid"><div><h2>${t('vIdeaH')}</h2><p class="vtxt">${t('vIdea')}</p></div>
  <div class="vquote"><b>15</b><span>${t('vFounder')}</span></div></div></section>
  <section class="sec vband"><div class="wrap"><h2>${t('vForH')}</h2><p class="vtxt">${t('vFor')}</p>
  <div class="vtr">${['ips','pol','mgb','fire'].map(k=>`<span>${t(k)}</span>`).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><h2>${t('vAdvH')}</h2><p class="lead">${t('vAdvP')}</p><div class="feat vfeat">${VIS_ADV.map(([h,p])=>`<div><b>${t(h)}</b><p>${t(p)}</p></div>`).join('')}</div></div></section>
  <section class="sec" style="padding-top:0"><div class="wrap"><h2>${t('vPrinH')}</h2><div class="cards vcards">${['vP1','vP2','vP3','vP4'].map(k=>`<div><b>${t(k)}</b>${t(k+'p')}</div>`).join('')}</div>
  <div class="row" style="margin-top:20px"><button class="cta" data-go="${authState==='out'?'':curTrack}">${t(authState==='out'?'vJoin':'start')} ←</button></div></div></section>`;window.scrollTo(0,0)}
let authState='pending';

window.addEventListener('er-personality-change',()=>{if(!location.hash||location.hash==='#')drawHome()});