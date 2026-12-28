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

/* ---------- student: request a package ---------- */
const LH=(he,ar)=>lang==='ar'?ar:he;
let REQ={edit:false,track:null,err:''};
const waLink=ph=>'https://wa.me/972'+String(ph||'').replace(/\D/g,'').replace(/^0/,'');
function reqFormHTML(pre){const tr=REQ.track||pre||null,r=window.erCloud&&window.erCloud.req;
  const nm=(r&&r.name)||(user&&user.name)||'',ph=(r&&r.phone)||'';
  return`<form id="reqf" class="reqf" novalidate>
  <ol class="rsteps">
   <li><b>${LH('בוחרים קורס','اختر الدورة')}</b><small>${LH('החבילה פותחת קורס אחד','الباقة تفتح دورة واحدة')}</small>
    <div class="cgrid">${['ips','pol','mgb','fire'].map(k=>`<button type="button" class="ccard ${tr===k?'on':''}" data-rq="${k}" aria-pressed="${tr===k}"><b>${t(k)}</b><small>${t(k+'S')||''}</small></button>`).join('')}</div></li>
   <li><b>${LH('פרטים ליצירת קשר','بيانات التواصل')}</b><small>${LH('כדי שנחזור אליך להסדרת התשלום','لنتواصل معك لترتيب الدفع')}</small>
    <div class="rfields"><label>${LH('שם מלא','الاسم الكامل')}<input id="rqname" autocomplete="name" value="${esc(nm)}" required></label>
    <label>${LH('טלפון','الهاتف')}<input id="rqphone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="050-0000000" value="${esc(ph)}" required></label></div></li>
  </ol>
  <div class="pkgline"><span>${LH('מערכת + קבוצת זום','النظام + مجموعة زوم')}</span><b>${PKG.days} ${t('daysW')} · ${PKG.price}</b></div>
  ${REQ.err?`<p class="aerr">${esc(REQ.err)}</p>`:''}
  <button class="cta" type="submit" ${tr?'':'disabled'}>${tr?LH(`שליחת בקשה · ${T.he[tr]}`,`إرسال الطلب · ${T.ar[tr]}`):LH('בחרו קורס כדי להמשיך','اختر دورة للمتابعة')}</button>
  </form>`}
function drawNoSub(){stopAll();const C=window.erCloud||{},s=C.sub,r=C.req,td=todayIso();
  const expired=s&&s.track&&s.until&&s.until<td;
  let head,body;
  if(r&&r.status==='pending'&&!REQ.edit){
    head=`<span class="rstate ok">✓</span><h2>${LH('הבקשה התקבלה','تم استلام طلبك')}</h2><p class="lead">${LH('ניצור איתך קשר בהקדם להסדרת התשלום. אחרי האישור הקורס ייפתח כאן אוטומטית.','سنتواصل معك قريبًا لترتيب الدفع. بعد الموافقة ستُفتح الدورة هنا تلقائيًا.')}</p>`;
    body=`<div class="rsum"><div><small>${LH('קורס','الدورة')}</small><b>${t(r.track)}</b></div><div><small>${LH('טלפון','الهاتف')}</small><b dir="ltr">${esc(r.phone)}</b></div><div><small>${LH('נשלחה','أُرسل')}</small><b>${heDate((r.at||'').slice(0,10))}</b></div></div>
    <ol class="rtrack"><li class="done">${LH('שליחת בקשה','إرسال الطلب')}</li><li class="cur">${LH('הסדרת תשלום מול המנהל','ترتيب الدفع مع المسؤول')}</li><li>${LH('הקורס נפתח','فتح الدورة')}</li></ol>
    <div class="row" style="justify-content:center"><button class="ghost" data-rqedit="1">${LH('שינוי הבקשה','تعديل الطلب')}</button><button class="ghost" data-go="vision">${t('vLink')}</button></div>`}
  else{
    if(r&&r.status==='rejected'&&!REQ.edit)head=`<h2>${LH('הבקשה הקודמת לא אושרה','لم تتم الموافقة على الطلب السابق')}</h2><p class="lead">${LH('אפשר לשלוח בקשה חדשה, ונחזור אליך.','يمكنك إرسال طلب جديد وسنتواصل معك.')}</p>`;
    else if(expired)head=`<h2>${t('subExpH')}</h2><p class="lead">${T[lang].subExpP(t(s.track),heDate(s.until))} ${LH('אפשר לבקש חידוש כאן:','يمكنك طلب التجديد هنا:')}</p>`;
    else head=`<h2>${LH('בחירת חבילה','اختيار الباقة')}</h2><p class="lead">${LH('שני צעדים קצרים, ואנחנו חוזרים אליך להסדרת התשלום ופותחים לך את הקורס.','خطوتان قصيرتان، ثم نتواصل معك لترتيب الدفع ونفتح لك الدورة.')}</p>`;
    body=reqFormHTML(expired?s.track:(r&&r.track))}
  app.innerHTML=`<section class="sec"><div class="wrap"><div class="box reqbox">${head}${body}</div></div></section>`;
  const f=$('#reqf');if(f)f.addEventListener('submit',async e=>{e.preventDefault();const tr=REQ.track||f.querySelector('.ccard.on')?.dataset.rq;
    const nm=$('#rqname').value.trim(),ph=$('#rqphone').value.trim();
    if(!tr){REQ.err=LH('בחרו קורס','اختر دورة');drawNoSub();return}
    if(nm.length<2){REQ.err=LH('נא למלא שם מלא','يرجى إدخال الاسم الكامل');keep();return}
    if(ph.replace(/\D/g,'').length<9){REQ.err=LH('מספר הטלפון לא תקין','رقم الهاتف غير صحيح');keep();return}
    function keep(){drawNoSub();$('#rqname').value=nm;$('#rqphone').value=ph}
    const btn=f.querySelector('[type=submit]');btn.disabled=true;btn.textContent=LH('שולח…','جارٍ الإرسال…');
    const err=await window.erCloud.requestPackage(tr,nm,ph);
    if(err){REQ.err=LH('השליחה נכשלה, נסו שוב','فشل الإرسال، حاول مرة أخرى');keep();return}
    window.erCloud.req={track:tr,name:nm,phone:ph,status:'pending',at:new Date().toISOString()};REQ={edit:false,track:null,err:''};drawNoSub();window.scrollTo(0,0)})}
function reqClick(el){const d=el.dataset;
  if(d.rq){const f=$('#reqf'),nm=$('#rqname')?.value,ph=$('#rqphone')?.value;REQ.track=d.rq;REQ.err='';drawNoSub();if(nm!=null){$('#rqname').value=nm;$('#rqphone').value=ph}return true}
  if(d.rqedit){REQ.edit=true;REQ.track=window.erCloud?.req?.track||null;drawNoSub();return true}
  return false}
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
  const st=ADM.rows.map(r=>({r,s:subStatus(r.sub),rq:!!(r.req&&r.req.status==='pending')}));
  const match=(x,k)=>k==='all'||(k==='req'?x.rq:(x.s.k===k||(k==='act'&&x.s.k==='soon')));
  const cnt=k=>st.filter(x=>match(x,k)).length;
  const q=ADM.q.trim().toLowerCase();
  const pr={soon:0,act:1,exp:2,none:3};
  const list=st.filter(x=>match(x,ADM.filter)&&(!q||(x.r.email||'').toLowerCase().includes(q)||(x.r.name||'').toLowerCase().includes(q)))
    .sort((a,b)=>(b.rq-a.rq)||pr[a.s.k]-pr[b.s.k]||(a.s.left??99)-(b.s.left??99)||(a.r.name||a.r.email||'').localeCompare(b.r.name||b.r.email||''));
  const tile=(k,label,hint)=>`<button class="atile ${ADM.filter===k?'on':''} t-${k}" data-af="${k}"><b>${cnt(k)}</b><span>${label}</span><small>${hint}</small></button>`;
  app.innerHTML=`<section class="sec adm2"><div class="wrap">
  <div class="ahead"><div><h2>מערכת ניהול</h2><p class="lead">חבילה: ${PKG.name} · ${PKG.days} יום · ${PKG.price}. לכל לקוח קורס אחד.</p></div><button class="ghost" data-areload="1">רענון</button></div>
  <div class="atabs"><button class="atab" data-atab="cust" aria-pressed="${ADM.tab==='cust'}">לקוחות</button><button class="atab" data-atab="res" aria-pressed="${ADM.tab==='res'}">תוצאות מבחנים</button></div>
  ${ADM.tab==='res'?adminResultsHTML(ADM.res):`
  ${cnt('req')?`<button class="reqbar ${ADM.filter==='req'?'on':''}" data-af="${ADM.filter==='req'?'all':'req'}"><b>${cnt('req')}</b><span>${cnt('req')===1?'בקשה ממתינה לטיפול':'בקשות ממתינות לטיפול'}</span><small>${ADM.filter==='req'?'הצגת כל הלקוחות':'לצפייה ←'}</small></button>`:''}
  <div class="atiles">${tile('all','כל הלקוחות','')}${tile('act','מנוי פעיל','')}${tile('soon','מסתיים השבוע','7 ימים או פחות')}${tile('exp','פג תוקף','צריך לחדש')}${tile('none','ללא מנוי','נרשמו ועוד לא שילמו')}</div>
  <input type="search" id="admq" placeholder="חיפוש לפי שם או אימייל" value="${esc(ADM.q)}">
  <div class="alist">${list.map(({r,s,rq})=>`<button class="arow" data-acust="${r.uid}"><span class="av">${esc(initials(r))}</span>
    <span class="who"><b>${esc(r.name||'ללא שם')}</b><small dir="ltr">${esc(r.email||r.uid)}</small></span>
    <span class="crs">${r.sub&&r.sub.track?esc(T.he[r.sub.track]):'—'}</span>
    ${rq?`<span class="stt s-req">בקשה · ${esc(T.he[r.req.track])}</span>`:`<span class="stt s-${s.k}">${s.label}</span>`}<span class="chev" aria-hidden="true">‹</span></button>`).join('')||`<p class="aempty">${q?'לא נמצאו לקוחות בחיפוש הזה.':'אין לקוחות בקטגוריה הזו.'}</p>`}</div>
  <p class="note" style="border:0">לקוח מופיע כאן אחרי שהתחבר לאתר לפחות פעם אחת.</p>`}
  </div></section>`;
  const i=$('#admq');if(i)i.addEventListener('input',e=>{ADM.q=e.target.value;const pos=e.target.selectionStart;drawAdmin(false);const j=$('#admq');j.focus();j.setSelectionRange(pos,pos)})}

function adminResultsHTML(res){return`<div class="alist">${res.map(x=>`<div class="arow static"><span class="av">${x.score}</span>
  <span class="who"><b>${esc(x.name||x.email||'')}</b><small dir="ltr">${esc(x.email||'')}</small></span><span class="crs">${esc(T.he[x.track]||x.track)}</span>
  <span class="stt s-${x.score>=7?'act':x.score>=4?'soon':'exp'}">${x.score}/10 · ${esc(x.label||'')}</span><span class="chev">${x.at?new Date(x.at).toLocaleDateString('he-IL'):''}</span></div>`).join('')||'<p class="aempty">עוד אין תוצאות של מבחנים מסכמים.</p>'}</div>`}

function drawAdminCustomer(){const r=ADM.rows.find(x=>x.uid===ADM.sel);if(!r){ADM.sel=null;drawAdmin(false);return}
  const s=subStatus(r.sub),sub=r.sub||{},td=todayIso(),active=s.k==='act'||s.k==='soon';
  const start=ADM.start||td,pick=ADM.pick||(active?null:(r.req&&r.req.status==='pending'?r.req.track:sub.track))||null;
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
  const rq=r.req&&r.req.status==='pending'?r.req:null;
  const reqHTML=rq?`<div class="acard reqcard"><h3>בקשה חדשה לחבילה</h3>
    <div class="subnow"><div><small>קורס מבוקש</small><b>${esc(T.he[rq.track])}</b></div><div><small>טלפון</small><b dir="ltr">${esc(rq.phone)}</b></div><div><small>נשלחה</small><b>${heDate((rq.at||'').slice(0,10))}</b></div></div>
    <div class="row"><a class="ghost wa" href="${waLink(rq.phone)}" target="_blank" rel="noopener">וואטסאפ</a><a class="ghost" href="tel:${esc(rq.phone)}">התקשרות</a></div>
    <p class="lead" style="margin:12px 0 10px">אחרי שהתשלום הוסדר${active?'':` · נפתח ${esc(T.he[rq.track])} מהיום עד ${heDate(addDays(td,PKG.days))}`}:</p>
    <div class="row"><button class="cta" data-areqok="1">${active?`אישור והארכה ב־${PKG.days} יום`:`אישור ופתיחה ל־${PKG.days} יום`}</button>
    <button class="ghost danger" data-areqno="1">${ADM.confirm==='rej'?'לחצו שוב לאישור הדחייה':'דחיית הבקשה'}</button></div></div>`:'';
  app.innerHTML=`<section class="sec adm2"><div class="wrap">
  <button class="back" data-aback="1">→ לכל הלקוחות</button>
  <div class="chead"><span class="av big">${esc(initials(r))}</span><div><h2>${esc(r.name||'ללא שם')}</h2><small dir="ltr">${esc(r.email||r.uid)}</small>${r.phone?` · <small dir="ltr">${esc(r.phone)}</small>`:''}<br><small>כניסה אחרונה: ${r.lastSeen?new Date(r.lastSeen).toLocaleDateString('he-IL'):'—'}</small></div><span class="stt s-${s.k}">${s.label}</span></div>
  ${reqHTML}${rq&&!active?`<details class="acard manual"><summary>פתיחה ידנית בקורס או בתאריך אחר</summary>`:`<div class="acard">`}${subHTML}<p class="note" style="border:0;padding:12px 0 0">חבילה: ${PKG.name} · ${PKG.days} יום · ${PKG.price}</p>
  ${hist.length?`<details class="hist"><summary>היסטוריית מנוי</summary><ul>${hist.map(h=>`<li>${new Date(h.at).toLocaleDateString('he-IL')} · ${esc(h.note||'')}${h.track?` · ${esc(T.he[h.track])}`:''}${h.until?` · עד ${heDate(h.until)}`:''}</li>`).join('')}</ul></details>`:''}${rq&&!active?'</details>':'</div>'}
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
  if(d.aopen&&r&&TRK_ORDER.includes(ADM.pick||'')){const start=ADM.start||todayIso(),tr=ADM.pick;adminDo(async()=>{await window.erCloud.writeSub(r.uid,{track:tr,start,until:addDays(start,PKG.days)},'פתיחת מנוי');if(r.req)await window.erCloud.setRequest(r.uid,null)});return true}
  if(d.aext&&r){const s=r.sub;adminDo(()=>window.erCloud.writeSub(r.uid,{track:s.track,start:s.start||todayIso(),until:addDays(s.until,PKG.days)},`הארכה ב־${PKG.days} יום`));return true}
  if(d.adoswitch&&r&&TRK_ORDER.includes(ADM.pick)){const s=r.sub,tr=ADM.pick;adminDo(()=>window.erCloud.writeSub(r.uid,{track:tr,start:s.start||todayIso(),until:s.until},'החלפת קורס'));return true}
  if(d.acancel&&r){if(ADM.confirm!=='cancel'){ADM.confirm='cancel';drawAdminCustomer();return true}adminDo(()=>window.erCloud.writeSub(r.uid,null,'ביטול מנוי'));return true}
  if(d.areqok&&r&&r.req){const q=r.req,s=r.sub,act=s&&s.track&&s.until>=todayIso();
    adminDo(async()=>{await window.erCloud.writeSub(r.uid,act?{track:s.track,start:s.start||todayIso(),until:addDays(s.until,PKG.days)}:{track:q.track,start:todayIso(),until:addDays(todayIso(),PKG.days)},act?'אישור בקשה · הארכה':'אישור בקשה · פתיחת מנוי');await window.erCloud.setRequest(r.uid,null)});return true}
  if(d.areqno&&r){if(ADM.confirm!=='rej'){ADM.confirm='rej';drawAdminCustomer();return true}adminDo(()=>window.erCloud.setRequest(r.uid,'rejected'));return true}
  if(d.aresetdev&&r){adminDo(()=>window.erCloud.resetDevices(r.uid));return true}
  if(d.aresetfin&&r){adminDo(()=>window.erCloud.resetFinals(r.uid));return true}
  return false}
function drawAdminBtn(){let b=$('#admbtn');if(isAdminUser()&&user){if(!b){$('#auth')?.insertAdjacentHTML('beforebegin',`<button class="auth" id="admbtn" data-go="admin">${t('admBtn')}</button>`)}else b.textContent=t('admBtn')}else if(b)b.remove()}
