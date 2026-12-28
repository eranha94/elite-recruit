/* ---------- access per subscription ---------- */
const hasAccess=tr=>!window.erCloud||!window.erCloud.hasAccess||window.erCloud.hasAccess(tr);
const isAdminUser=()=>!!(window.erCloud&&window.erCloud.admin);
function drawLocked(tr){stopAll();const mine=Object.keys(TRACKS).filter(k=>hasAccess(k));
  app.innerHTML=`<section class="sec"><div class="wrap"><button class="back" data-go="">→ ${t('back')}</button>
  <div class="box lockcard"><b>${t('trk')} ${t(tr)}</b><p class="lead">${t(mine.length?'lockOther':'lockNone')}</p>
  ${mine.length?`<div class="row" style="justify-content:center">${mine.map(k=>`<button class="cta" data-go="${k}">${t('trk')} ${t(k)}</button>`).join('')}</div>`:''}
  <div class="row" style="justify-content:center;margin-top:12px"><button class="ghost" data-go="plans">${t('plH')}</button></div></div></div></section>`}

/* ---------- admin panel ---------- */
const plusDays=n=>{const d=new Date();d.setDate(d.getDate()+n);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
let ADM={rows:[],res:[],q:'',busy:false};
async function drawAdmin(reload=true){stopAll();if(!isAdminUser()){drawHome();return}
  if(reload){app.innerHTML=`<section class="sec"><div class="wrap"><h2>${t('admH')}</h2><p class="lead">${t('loading')}</p></div></section>`;
    try{[ADM.rows,ADM.res]=await Promise.all([window.erCloud.adminList(),window.erCloud.adminResults()])}catch(e){app.innerHTML=`<section class="sec"><div class="wrap"><h2>${t('admH')}</h2><p class="lerr" style="color:var(--red)">${esc(e.code||e.message||e)}</p></div></section>`;return}}
  const q=ADM.q.toLowerCase(),rows=ADM.rows.filter(r=>!q||(r.email||'').toLowerCase().includes(q)||(r.name||'').toLowerCase().includes(q));
  const dt=d=>d?new Date(d).toLocaleDateString('he-IL'):'—';
  app.innerHTML=`<section class="sec adm"><div class="wrap"><button class="back" data-go="">→ ${t('back')}</button><h2>${t('admH')}</h2><p class="lead">${t('admP')}</p>
  <input type="search" id="admq" placeholder="${t('admSearch')}" value="${esc(ADM.q)}">
  <table><thead><tr><th>${t('admUser')}</th><th>${t('admTracks')}</th><th>${t('admUntil')}</th><th>${t('admDev')}</th><th>${t('admFin')}</th></tr></thead><tbody>
  ${rows.map(r=>{const until=Object.values(r.tracks||{})[0]?.until||plusDays(90);return`<tr>
    <td><b>${esc(r.name||'—')}</b><br><small dir="ltr">${esc(r.email||r.uid)}</small><br><small>${t('admSeen')}: ${dt(r.lastSeen)}</small></td>
    <td><div class="chips">${Object.keys(TRACKS).map(k=>{const on=!!r.tracks?.[k];return`<button class="chip ${on?'on':''}" data-sub="${r.uid}|${k}">${t(k)}${on&&r.tracks[k].until?` · ${esc(r.tracks[k].until.slice(5).split('-').reverse().join('/'))}`:''}</button>`}).join('')}</div></td>
    <td><input type="date" id="u_${r.uid}" value="${esc(until)}" style="font:inherit;font-size:16px;padding:6px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--ink)"></td>
    <td>${r.devices}/3 ${r.devices?`<button class="chip" data-resetdev="${r.uid}">${t('admReset')}</button>`:''}</td>
    <td>${Object.entries(r.finals||{}).map(([k,v])=>`${t(k)}: ${v}/10`).join('<br>')||'—'} ${Object.keys(r.finals||{}).length?`<button class="chip" data-resetfin="${r.uid}">${t('admReset')}</button>`:''}</td></tr>`}).join('')||`<tr><td colspan="5">${t('admEmpty')}</td></tr>`}
  </tbody></table>
  <h3 style="margin-top:28px">${t('admRes')}</h3>
  <table><thead><tr><th>${t('admUser')}</th><th>${t('trk')}</th><th>${t('admScore')}</th><th>${t('admDate')}</th></tr></thead><tbody>
  ${ADM.res.map(x=>`<tr><td>${esc(x.name||'')}<br><small dir="ltr">${esc(x.email||'')}</small></td><td>${t(x.track)}</td><td><b>${x.score}/10</b> · ${esc(x.label||'')}</td><td>${dt(x.at)}</td></tr>`).join('')||`<tr><td colspan="4">${t('admEmpty')}</td></tr>`}
  </tbody></table></div></section>`;
  $('#admq').addEventListener('input',e=>{ADM.q=e.target.value;const pos=e.target.selectionStart;drawAdmin(false);const i=$('#admq');i.focus();i.setSelectionRange(pos,pos)})}
async function adminClick(el){if(ADM.busy)return true;
  if(el.dataset.sub){const [uid,tr]=el.dataset.sub.split('|'),r=ADM.rows.find(x=>x.uid===uid),on=!!r.tracks?.[tr],until=$('#u_'+uid)?.value||plusDays(90);
    ADM.busy=true;el.disabled=true;try{await window.erCloud.setSub(uid,tr,on?null:until);r.tracks=r.tracks||{};if(on)delete r.tracks[tr];else r.tracks[tr]={until}}finally{ADM.busy=false}drawAdmin(false);return true}
  if(el.dataset.resetdev){ADM.busy=true;try{await window.erCloud.resetDevices(el.dataset.resetdev);ADM.rows.find(x=>x.uid===el.dataset.resetdev).devices=0}finally{ADM.busy=false}drawAdmin(false);return true}
  if(el.dataset.resetfin){ADM.busy=true;try{await window.erCloud.resetFinals(el.dataset.resetfin);ADM.rows.find(x=>x.uid===el.dataset.resetfin).finals={}}finally{ADM.busy=false}drawAdmin(false);return true}
  return false}
function drawAdminBtn(){let b=$('#admbtn');if(isAdminUser()&&user){if(!b){$('#auth')?.insertAdjacentHTML('beforebegin',`<button class="auth" id="admbtn" data-go="admin">${t('admBtn')}</button>`)}else b.textContent=t('admBtn')}else if(b)b.remove()}
