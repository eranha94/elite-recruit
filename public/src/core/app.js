function route(){const h=location.hash.slice(1);Q=null;SIM=null;
  if(authState==='pending'&&(!h||h==='vision')){h==='vision'?drawVision():drawHome();return}
  if(authState==='pending'){app.innerHTML=`<section class="login"><div class="wrap"><p>${t('loading')}</p></div></section>`;return}
  if(authState==='out'){if(h==='vision')drawVision();else if(!h)drawHome();else {if(TRACKS[h])curTrack=h;drawLogin()}window.scrollTo(0,0);return}
  if(h==='admin'){ADM.sel=null;drawAdmin();window.scrollTo(0,0);return}
  if(authState==='in'&&gateOn()){const m=myTrack();
    if(!m){if(!['vision'].includes(h)){drawNoSub();window.scrollTo(0,0);return}}
    else{curTrack=m;const ok=['diag','full','me','vision'].includes(h)||TRACKS[m].mods.includes(h)||h===m;if(!ok){drawTrack(m);window.scrollTo(0,0);return}}}
  if(TRACKS[h])drawTrack(h);else if(h==='vision')drawVision();else if(h==='me')drawMe();else if(h==='plans')drawPlans();else if(h==='diag'||h==='full')drawSimIntro(h);else if(t(h)!==undefined&&(CFG[h]||['s4','s6','fit','iv','pers'].includes(h)))drawModule(h);else drawHome();
  window.scrollTo(0,0)}
function setLang(l){lang=l;try{localStorage.setItem('er_lang',l)}catch(e){}document.documentElement.lang=l;document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));drawAuth();$('#foot').textContent=t('foot');
  if(Q)drawQ();else if(!G)route()}
document.addEventListener('click',e=>{const el=e.target.closest('button');if(!el)return;
  if(location.hash==='#admin'&&isAdminUser()&&adminClick(el))return;
  if((el.dataset.rq||el.dataset.rqedit)&&reqClick(el))return;
  if(el.dataset.lang){setLang(el.dataset.lang);return}
  if(el.id==='home-btn'){go('');return}
  if(el.id==='auth'){window.erCloud&&user&&window.erCloud.signOut();return}
  if(el.id==='gsign'){el.disabled=true;window.erCloud.signIn().then(err=>{if(authState==='out')drawLogin(err||false)});return}
  if(el.id==='lswap'){lmode=lmode==='in'?'up':'in';drawLogin();return}
  if(el.id==='lforgot'){const em=$('#email').value.trim();if(!em){drawLogin(false,null);$('#email').focus();app.querySelector('.lks').insertAdjacentHTML('afterend',`<p class="lerr">${t('needEmail')}</p>`);return}
    window.erCloud.resetPassword(em).then(c=>{drawLogin(c||false,c?null:t('resetSent'));$('#email').value=em});return}
  if(el.dataset.go!==undefined){go(el.dataset.go);return}
  if(el.dataset.again){const s=el.dataset.again;startQuiz(s,el.dataset.mode);window.scrollTo(0,0);return}
  if(el.dataset.k!==undefined&&Q){choose(+el.dataset.k);return}
  if(el.id==='nx'){advance();return}
  if(el.id==='gstart'){startGame();return}
  if(el.dataset.key&&G){G.press(el.dataset.key);return}
  if(el.id==='pgo'){drawPers(false);window.scrollTo(0,0);return}
  if(el.dataset.pq){PSEL[el.dataset.pq]=+el.dataset.v;el.parentNode.querySelectorAll('.sopt').forEach(b=>b.setAttribute('aria-pressed',b===el));return}
  if(el.id==='pnext'){if(PCAT<8){PCAT++;drawPers(false);window.scrollTo(0,0)}else persEnd();return}
  if(el.id==='pprev'){PCAT--;drawPers(false);window.scrollTo(0,0);return}
  if(el.dataset.st!==undefined){storyI=+el.dataset.st;drawStory();return}
  if(el.dataset.sim){simStart(el.dataset.sim);return}
  if(el.id==='simgo'){simRun();return}
  if(el.dataset.ml){mLevel=+el.dataset.ml;drawMathBank();return}
  if(el.dataset.mb){startMathTopic(el.dataset.mb);return}
});
document.addEventListener('keydown',e=>{if(G&&/^[1-46-9]$/.test(e.key)){e.preventDefault();G.press(e.key)}});
function go(h){stopAll();Q=null;SIM=null;if(location.hash.slice(1)===h)route();else location.hash=h}
window.addEventListener('hashchange',route);
/* ---------- cloud bridge (firebase.js) ---------- */
let user=null;
let pendingNotice=null;
function drawAuth(){drawAdminBtn&&setTimeout(drawAdminBtn,0);const b=$('#auth');if(!b)return;b.hidden=!user;if(user)b.innerHTML=`${t('signOut')}${user.name?`<span class="nm"> · ${esc(user.name)}</span>`:''}`}
const GLOGO='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
let lmode='in';
const errMsg=c=>c?`${(t('errs')[c])||t('lgErr')}<code>${esc(c)}</code>`:'';
function drawLogin(err,ok){if(!err&&pendingNotice){err=pendingNotice;pendingNotice=null}const up=lmode==='up';app.innerHTML=`<section class="login cinema-login">${cinematicScene()}<div class="wrap"><div class="login-panel"><button class="lk" data-go="">→ ${t('back')}</button><div class="login-eyebrow">ELITE / ACCESS</div><h1>${t('lgH')}</h1><p>${t('lgP')}</p>
  <button class="gbtn" id="gsign">${GLOGO}${t('lgBtn')}</button>
  <div class="or">${t('or')}</div>
  <form class="ef" id="ef" novalidate>${up?`<input id="ename" autocomplete="name" placeholder="${t('name')}">`:''}
  <input id="email" type="email" dir="ltr" autocomplete="email" placeholder="${t('email')}" required>
  <input id="epw" type="password" dir="ltr" autocomplete="${up?'new-password':'current-password'}" placeholder="${t('pw')}" required>
  <button class="cta" type="submit">${up?t('doUp'):t('doIn')}</button></form>
  <div class="lks"><button class="lk" id="lswap">${up?t('toIn'):t('toUp')}</button>${up?'':`<button class="lk" id="lforgot">${t('forgot')}</button>`}</div>
  ${err?`<p class="lerr">${err===true?t('lgErr'):errMsg(err)}</p>`:''}${ok?`<p class="lerr okm">${ok}</p>`:''}<small>${t('lgNote')}</small><button class="lk" data-go="vision" style="margin-top:10px">${t('vLink')} ←</button></div><div class="pic academy-login-art cinema-login-copy"><span>ELITE RECRUIT / ACADEMY</span><strong>${lang==='ar'?'استعد.<br>تدرّب.<br>تقدّم.':'תתכונן.<br>תתאמן.<br>תתקדם.'}</strong></div></div></section>`;
  $('#ef').addEventListener('submit',async e=>{e.preventDefault();const em=$('#email').value.trim(),pw=$('#epw').value,nm=$('#ename')?.value.trim();if(!window.erCloud)return;
    e.target.querySelector('button').disabled=true;
    const c=up?await window.erCloud.signUpEmail(nm,em,pw):await window.erCloud.signInEmail(em,pw);
    if(c&&authState==='out'){drawLogin(c);$('#email').value=em}})}
window.erApp={notice(c){pendingNotice=c},onAccess(){if(authState==='in'&&!Q&&!G&&!SIM)route()},ready(){drawAuth()},onUser(u,cloudBest){const was=authState;user=u;authState=u?'in':'out';if(u&&cloudBest){const m=store.merge(cloudBest);window.erCloud.save(m)}drawAuth();
  if(was!==authState){stopAll();Q=null;route()}else if(!Q&&!G&&location.hash==='#ips')drawTrack()}};
setTimeout(()=>{if(authState==='pending'){authState='off';route()}},6000);
setLang(lang);