/* ==========================================================================
   Access (one package = one course, 30 days) + admin system
   ========================================================================== */
const PKG={name:'מערכת + קבוצת זום',days:30,price:'549 ₪'};
const hasAccess=tr=>!window.erCloud||!window.erCloud.hasAccess||window.erCloud.hasAccess(tr);
const isAdminUser=()=>!!(window.erCloud&&window.erCloud.admin);
const gateOn=()=>!!(window.erCloud&&window.erCloud.gate&&!window.erCloud.admin);
const myTrack=()=>window.erCloud&&window.erCloud.myTrack?window.erCloud.myTrack():null;
const isoDay=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const todayIso=()=>isoDay(new Date());
const addDays=(iso,n)=>{const [y,m,d]=iso.split('-').map(Number);return isoDay(new Date(y,m-1,d+n))};
const daysBetween=(a,b)=>{const [y1,m1,d1]=a.split('-').map(Number),[y2,m2,d2]=b.split('-').map(Number);return Math.round((new Date(y2,m2-1,d2)-new Date(y1,m1-1,d1))/864e5)};
const heDate=iso=>iso?iso.split('-').reverse().join('.'):'—';

/* ---------- student: no active subscription ---------- */
function drawNoSub(){stopAll();const s=window.erCloud&&window.erCloud.sub,expired=s&&s.track&&s.until&&s.until<todayIso();
  app.innerHTML=`<section class="sec"><div class="wrap"><div class="box lockcard">
  <b>${t(expired?'subExpH':'subNoneH')}</b><p class="lead">${expired?T[lang].subExpP(t(s.track),heDate(s.until)):t('subNoneP')}</p>
  <div class="pkgcard"><small>${t('pkgLabel')}</small><b>${lang==='ar'?'النظام + مجموعة زوم':PKG.name}</b><span>${PKG.days} ${t('daysW')} · ${PKG.price}</span></div>
  <div class="row" style="justify-content:center;margin-top:14px"><button class="ghost" data-go="vision">${t('vLink')}</button></div></div></div></section>`}
function drawLocked(tr){const m=myTrack();if(m&&m!==tr){go(m);return}drawNoSub()}

/* ==========================================================================
   Admin
   ========================================================================== */
let ADM={rows:[],res:[],q:'',filter:'all',tab:'cust',sel:null,pick:null,start:null,confirm:null,busy:false,loaded:false};
function subStatus(sub){const td=todayIso();
  if(!sub||!sub.track)return{k:'none',label:'ללא מנוי',left:null};
  if(!sub.until||sub.until<td)return{k:'exp',label:`פג תוקף · ${heDate(sub.until)}`,left:0};
  const left=daysBetween(td,sub.until);
  return{k:left<=7?'soon':'act',label:left===0?'פעיל · מסתיים היום':`פעיל · עוד ${left} ימים`,left}}
const uaShort=ua=>{ua=ua||'';const os=/iPhone|iPad/.test(ua)?'iPhone/iPad':/Android/.test(ua)?'Android':/Windows/.test(ua)?'Windows':/Mac OS/.test(ua)?'Mac':'מכשיר';const br=/Edg\//.test(ua)?'Edge':/Chrome\//.test(ua)?'Chrome':/Safari\//.test(ua)?'Safari':/Firefox\//.test(ua)?'Firefox':'';return`${os}${br?' · '+br:''}`};
const initials=r=>(r.name||r.email||'?').trim().charAt(0).toUpperCase();
const TRK_ORDER=['ips','pol','mgb','fire'];

async function drawAdmin(reload=true){stopAll();if(!isAdminUser()){drawHome();return}
  if(reload||!ADM.loaded){app.innerHTML=`<section class="sec adm2"><div class="wrap"><h2>מערכת ניהול</h2><p class="lead">טוען נתונים…</p></div></section>`;
    try{[ADM.rows,ADM.res]=await Promise.all([window.erCloud.adminList(),window.erCloud.adminResults()]);ADM.loaded=true}
    catch(e){app.innerHTML=`<section class="sec adm2"><div class="wrap"><h2>מערכת ניהול</h2><p class="aerr">לא הצלחנו לטעון את הנתונים: ${esc(e.code||e.message||e)}</p></div></section>`;return}}
  if(ADM.sel){drawAdminCustomer();return}
  const st=ADM.rows.map(r=>({r,s:subStatus(r.sub)}));
  const cnt=k=>st.filter(x=>k==='all'||x.s.k===k||(k==='act'&&x.s.k==='soon')).length;
  const q=ADM.q.trim().toLowerCase();
  const pr={soon:0,act:1,exp:2,none:3};
  const list=st.filter(x=>(ADM.filter==='all'||x.s.k===ADM.filter||(ADM.filter==='act'&&x.s.k==='soon'))&&(!q||(x.r.email||'').toLowerCase().includes(q)||(x.r.name||'').toLowerCase().includes(q)))
    .sort((a,b)=>pr[a.s.k]-pr[b.s.k]||(a.s.left??99)-(b.s.left??99)||(a.r.name||a.r.email||'').localeCompare(b.r.name||b.r.email||''));
  const tile=(k,label,hint)=>`<button class="atile ${ADM.filter===k?'on':''} t-${k}" data-af="${k}"><b>${cnt(k)}</b><span>${label}</span><small>${hint}</small></button>`;
  app.innerHTML=`<section class="sec adm2"><div class="wrap">
  <div class="ahead"><div><h2>מערכת ניהול</h2><p class="lead">חבילה: ${PKG.name} · ${PKG.days} יום · ${PKG.price}. לכל לקוח קורס אחד.</p></div><button class="ghost" data-areload="1">רענון</button></div>
  <div class="atabs"><button class="atab" data-atab="cust" aria-pressed="${ADM.tab==='cust'}">לקוחות</button><button class="atab" data-atab="res" aria-pressed="${ADM.tab==='res'}">תוצאות מבחנים</button></div>
  ${ADM.tab==='res'?adminResultsHTML(ADM.res):`
  <div class="atiles">${tile('all','כל הלקוחות','')}${tile('act','מנוי פעיל','')}${tile('soon','מסתיים השבוע','7 ימים או פחות')}${tile('exp','פג תוקף','צריך לחדש')}${tile('none','ללא מנוי','נרשמו ועוד לא שילמו')}</div>
  <input type="search" id="admq" placeholder="חיפוש לפי שם או אימייל" value="${esc(ADM.q)}">
  <div class="alist">${list.map(({r,s})=>`<button class="arow" data-acust="${r.uid}"><span class="av">${esc(initials(r))}</span>
    <span class="who"><b>${esc(r.name||'ללא שם')}</b><small dir="ltr">${esc(r.email||r.uid)}</small></span>
    <span class="crs">${r.sub&&r.sub.track?esc(T.he[r.sub.track]):'—'}</span>
    <span class="stt s-${s.k}">${s.label}</span><span class="chev" aria-hidden="true">‹</span></button>`).join('')||`<p class="aempty">${q?'לא נמצאו לקוחות בחיפוש הזה.':'אין לקוחות בקטגוריה הזו.'}</p>`}</div>
  <p class="note" style="border:0">לקוח מופיע כאן אחרי שהתחבר לאתר לפחות פעם אחת.</p>`}
  </div></section>`;
  const i=$('#admq');if(i)i.addEventListener('input',e=>{ADM.q=e.target.value;const pos=e.target.selectionStart;drawAdmin(false);const j=$('#admq');j.focus();j.setSelectionRange(pos,pos)})}

function adminResultsHTML(res){return`<div class="alist">${res.map(x=>`<div class="arow static"><span class="av">${x.score}</span>
  <span class="who"><b>${esc(x.name||x.email||'')}</b><small dir="ltr">${esc(x.email||'')}</small></span><span class="crs">${esc(T.he[x.track]||x.track)}</span>
  <span class="stt s-${x.score>=7?'act':x.score>=4?'soon':'exp'}">${x.score}/10 · ${esc(x.label||'')}</span><span class="chev">${x.at?new Date(x.at).toLocaleDateString('he-IL'):''}</span></div>`).join('')||'<p class="aempty">עוד אין תוצאות של מבחנים מסכמים.</p>'}</div>`}

function drawAdminCustomer(){const r=ADM.rows.find(x=>x.uid===ADM.sel);if(!r){ADM.sel=null;drawAdmin(false);return}
  const s=subStatus(r.sub),sub=r.sub||{},td=todayIso(),active=s.k==='act'||s.k==='soon';
  const start=ADM.start||td,pick=ADM.pick||(active?null:sub.track)||null;
  const myRes=ADM.res.filter(x=>x.uid===r.uid);
  const courseCards=sel=>`<div class="cgrid">${TRK_ORDER.map(k=>`<button class="ccard ${sel===k?'on':''}" data-apick="${k}"><b>${T.he[k]}</b><small>${T.he[k+'S']||''}</small></button>`).join('')}</div>`;
  let subHTML;
  if(!active){
    subHTML=`<h3>${s.k==='exp'?'חידוש מנוי':'פתיחת מנוי'}</h3>
    ${s.k==='exp'?`<p class="lead">המנוי לקורס ${esc(T.he[sub.track])} הסתיים ב־${heDate(sub.until)}.</p>`:''}
    <ol class="steps"><li><b>בוחרים קורס</b>${courseCards(pick)}</li>
    <li><b>תאריך התחלה</b><div class="drow"><input type="date" id="astart" value="${esc(start)}"><span>בתוקף עד <b>${heDate(addDays(start,PKG.days))}</b> (${PKG.days} יום)</span></div></li></ol>
    <button class="cta" data-aopen="1" ${pick?'':'disabled'}>${pick?`פתיחת מנוי ל${esc(T.he[pick])}`:'בחרו קורס כדי להמשיך'}</button>`}
  else{const total=Math.max(1,daysBetween(sub.start||td,sub.until)),used=Math.min(total,Math.max(0,daysBetween(sub.start||td,td)));
    subHTML=`<h3>מנוי פעיל</h3>
    <div class="subnow"><div><small>קורס</small><b>${esc(T.he[sub.track])}</b></div><div><small>תקופה</small><b>${heDate(sub.start)} – ${heDate(sub.until)}</b></div><div><small>נותרו</small><b>${s.left} ימים</b></div></div>
    <div class="dbar"><i style="width:${Math.round(used/total*100)}%"></i></div>
    <div class="row"><button class="cta" data-aext="1">הארכה ב־${PKG.days} יום (עד ${heDate(addDays(sub.until,PKG.days))})</button>
    <button class="ghost" data-aswitch="1">${ADM.pick==='__switch'||TRK_ORDER.includes(ADM.pick)?'סגירת החלפה':'החלפת קורס'}</button>
    <button class="ghost danger" data-acancel="1">${ADM.confirm==='cancel'?'לחצו שוב לאישור הביטול':'ביטול מנוי'}</button></div>
    ${ADM.pick==='__switch'||TRK_ORDER.includes(ADM.pick)?`<div class="switchbox"><b>החלפת קורס (התוקף נשאר עד ${heDate(sub.until)})</b>${courseCards(ADM.pick)}<button class="cta" data-adoswitch="1" ${TRK_ORDER.includes(ADM.pick)&&ADM.pick!==sub.track?'':'disabled'}>החלפה</button></div>`:''}`}
  const hist=(sub.history||[]).slice(-5).reverse();
  app.innerHTML=`<section class="sec adm2"><div class="wrap">
  <button class="back" data-aback="1">→ לכל הלקוחות</button>
  <div class="chead"><span class="av big">${esc(initials(r))}</span><div><h2>${esc(r.name||'ללא שם')}</h2><small dir="ltr">${esc(r.email||r.uid)}</small><br><small>כניסה אחרונה: ${r.lastSeen?new Date(r.lastSeen).toLocaleDateString('he-IL'):'—'}</small></div><span class="stt s-${s.k}">${s.label}</span></div>
  <div class="acard">${subHTML}<p class="note" style="border:0;padding:12px 0 0">חבילה: ${PKG.name} · ${PKG.days} יום · ${PKG.price}</p>
  ${hist.length?`<details class="hist"><summary>היסטוריית מנוי</summary><ul>${hist.map(h=>`<li>${new Date(h.at).toLocaleDateString('he-IL')} · ${esc(h.note||'')}${h.track?` · ${esc(T.he[h.track])}`:''}${h.until?` · עד ${heDate(h.until)}`:''}</li>`).join('')}</ul></details>`:''}</div>
  <div class="agrid2">
  <div class="acard"><h3>מכשירים <span class="cnt">${r.devices||0}/3</span></h3>
    ${(r.deviceList||[]).map(d=>`<div class="dev"><b>${esc(uaShort(d.ua))}</b><small>IP ${esc(d.ip||'—')} · אחרון ${d.last?new Date(d.last).toLocaleDateString('he-IL'):'—'}</small></div>`).join('')||'<p class="lead">עוד לא נרשמו מכשירים.</p>'}
    ${r.devices?`<button class="ghost" data-aresetdev="1">איפוס מכשירים</button>`:''}<p class="note" style="border:0;padding-top:8px">מעבר ל־3 מכשירים הכניסה נחסמת. איפוס מאפשר ללקוח להתחבר ממכשיר חדש.</p></div>
  <div class="acard"><h3>מבחן מסכם</h3>
    ${Object.keys(r.finals||{}).length?Object.entries(r.finals).map(([k,v])=>`<div class="dev"><b>${esc(T.he[k])}</b><small>${v}/10 ניסיונות נוצלו</small></div>`).join(''):'<p class="lead">עוד לא התחיל מבחן מסכם.</p>'}
    ${myRes.slice(0,5).map(x=>`<div class="dev"><b>${x.score}/10 · ${esc(x.label||'')}</b><small>${esc(T.he[x.track]||'')} · ${x.at?new Date(x.at).toLocaleDateString('he-IL'):''}</small></div>`).join('')}
    ${Object.keys(r.finals||{}).length?`<button class="ghost" data-aresetfin="1">איפוס ניסיונות</button>`:''}</div>
  </div></div></section>`;
  const sd=$('#astart');if(sd)sd.addEventListener('change',e=>{ADM.start=e.target.value||td;drawAdminCustomer()})}

async function adminDo(fn){if(ADM.busy)return;ADM.busy=true;document.querySelectorAll('.adm2 button').forEach(b=>b.disabled=true);
  try{await fn();ADM.rows=await window.erCloud.adminList()}catch(e){alertBox('הפעולה לא הצליחה: '+(e.code||e.message||e))}
  finally{ADM.busy=false;ADM.pick=null;ADM.start=null;ADM.confirm=null;drawAdmin(false)}}
function alertBox(msg){const w=app.querySelector('.wrap');if(w)w.insertAdjacentHTML('afterbegin',`<p class="aerr">${esc(msg)}</p>`)}
function adminClick(el){const d=el.dataset,r=ADM.rows.find(x=>x.uid===ADM.sel);
  if(d.af){ADM.filter=d.af;drawAdmin(false);return true}
  if(d.atab){ADM.tab=d.atab;drawAdmin(false);return true}
  if(d.areload){drawAdmin(true);return true}
  if(d.acust){ADM.sel=d.acust;ADM.pick=null;ADM.start=null;ADM.confirm=null;drawAdmin(false);window.scrollTo(0,0);return true}
  if(d.aback){ADM.sel=null;drawAdmin(false);return true}
  if(d.apick){ADM.pick=d.apick;ADM.confirm=null;drawAdminCustomer();return true}
  if(d.aswitch){ADM.pick=ADM.pick?null:'__switch';drawAdminCustomer();return true}
  if(d.aopen&&r&&TRK_ORDER.includes(ADM.pick||'')){const start=ADM.start||todayIso(),tr=ADM.pick;adminDo(()=>window.erCloud.writeSub(r.uid,{track:tr,start,until:addDays(start,PKG.days)},'פתיחת מנוי'));return true}
  if(d.aext&&r){const s=r.sub;adminDo(()=>window.erCloud.writeSub(r.uid,{track:s.track,start:s.start||todayIso(),until:addDays(s.until,PKG.days)},`הארכה ב־${PKG.days} יום`));return true}
  if(d.adoswitch&&r&&TRK_ORDER.includes(ADM.pick)){const s=r.sub,tr=ADM.pick;adminDo(()=>window.erCloud.writeSub(r.uid,{track:tr,start:s.start||todayIso(),until:s.until},'החלפת קורס'));return true}
  if(d.acancel&&r){if(ADM.confirm!=='cancel'){ADM.confirm='cancel';drawAdminCustomer();return true}adminDo(()=>window.erCloud.writeSub(r.uid,null,'ביטול מנוי'));return true}
  if(d.aresetdev&&r){adminDo(()=>window.erCloud.resetDevices(r.uid));return true}
  if(d.aresetfin&&r){adminDo(()=>window.erCloud.resetFinals(r.uid));return true}
  return false}
function drawAdminBtn(){let b=$('#admbtn');if(isAdminUser()&&user){if(!b){$('#auth')?.insertAdjacentHTML('beforebegin',`<button class="auth" id="admbtn" data-go="admin">${t('admBtn')}</button>`)}else b.textContent=t('admBtn')}else if(b)b.remove()}
