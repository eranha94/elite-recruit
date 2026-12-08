window.erTactical=(()=>{const T = {
        he: {
          nav: { home: 'ראשי', units: 'זירות אימון', sim: 'סימולטור חי', dash: 'מדד כשירות', login: 'כניסה למערכת' },
          signIn: 'התחברות',
          signOut: 'יציאה',
          lgBadge: 'CLEARANCE LEVEL 01 // AUTHENTICATION',
          lgH: 'ברוכים הבאים ל־Elite Recruit',
          lgP: 'התחברו כדי להתחיל לתרגל. ההתקדמות והשיאים שלכם נשמרים בענן, ואפשר להמשיך מכל מכשיר.',
          lgGoogle: 'התחברות עם Google',
          lgOr: 'או עם אימייל',
          lgName: 'שם מלא',
          lgEmail: 'אימייל',
          lgPw: 'סיסמה',
          lgDoIn: 'כניסה למערכת ←',
          lgDoUp: 'יצירת חשבון חדש ←',
          lgToUp: 'אין לך חשבון? להרשמה',
          lgToIn: 'כבר יש לך חשבון? לכניסה',
          lgForgot: 'שכחתי סיסמה',
          lgResetSent: 'שלחנו קישור לאיפוס סיסמה לאימייל שלך.',
          lgNeedEmail: 'כתבו קודם את כתובת האימייל שלכם.',
          lgNote: 'אנחנו שומרים רק שם, אימייל ותוצאות תרגול. לא נאסף שום מידע אישי רגיש.',
          lgVision: 'החזון שלנו ←',
          lgMotto: 'תתכונן.<br>תתאמן.<br><span style="color:var(--accent)">תתקדם.</span>',
          lgAuthLoading: 'מאמת הרשאות גישה...',
          eyebrow: 'ELITE RECRUIT // תדריך מבצעי',
          h1Top: 'אל תגיע ליום המבחן לקוות.',
          h1Bot: 'תגיע לעבור.',
          sub: 'הכנה מבצעית למבחני המיון של משטרת ישראל, מג״ב, שב״ס וכבאות והצלה — בעברית ובערבית.',
          ctaMain: 'התחל אימון מבצעי ←',
          ctaReflex: 'בדוק זמן תגובה עכשיו ⚡',
          tel1: '4 זירות', tel1s: 'משטרה · מג״ב · שב״ס · כבאות',
          tel2: '2 שפות', tel2s: 'הסברים מלאים בעברית ובערבית',
          tel3: '100% שטח', tel3s: 'סימולטור תמרורים ומבחן דיוק',
          refTitle: 'מבחן רפלקס חי // REACTION',
          refIdle: 'לחץ להפעלת חיישן תגובה',
          refIdleSub: 'בדוק את מהירות התגובה שלך במילישניות',
          refArmed: 'המתן לאות ירוק...',
          refArmedSub: 'אל תלחץ לפני הזמן',
          refGo: 'הגב עכשיו!',
          refGoSub: 'לחץ הכי מהר שאפשר',
          refEarly: 'מוקדם מדי!',
          refEarlySub: 'לחץ שוב כדי לנסות מחדש',
          refAgain: 'לחץ שוב לשיפור השיא',
          refElite: 'כשירות עלית 🔥',
          refSharp: 'חד ומוכן ⚡',
          refWarm: 'צריך חימום 🎯',
          bestRec: 'שיא אישי',
          unitsEye: '02 // זירות אימון',
          unitsH: 'בחר את הזירה שלך',
          unitsSub: 'עבור עם העכבר או לחץ על יחידה כדי לטעון את פרופיל האימון שלה.',
          enterUnit: 'היכנס למסלול ←',
          uNames: { pol: 'משטרת ישראל', mgb: 'מג״ב', fire: 'כבאות והצלה', ips: 'שירות בתי הסוהר' },
          uDescs: {
            pol: '6 פרקים · אבחון, דיוק, תמרורים, אישיות וראיון',
            mgb: '6 פרקים · פסיכוטכני, צורות, אבחנה וכושר',
            fire: '6 פרקים · אנגלית, חשיבה מכנית, זריזות ודיוק',
            ips: '6 פרקים · מסלול שב״ס המלא כולל סיפור ותמרורים'
          },
          mDiag: 'מבחן אבחון מהיר ←',
          mFull: 'סימולציה מלאה תחת שעון',
          mReady: 'כשירות במסלול',
          stages: [
            { name: 'פסיכוטכני — מתמטיקה', desc: 'ארבע פעולות, שברים, אחוזים, משוואות ובעיות מילוליות', score: 92, tab: 'acc' },
            { name: 'עברית והבנת הוראות', desc: 'השלמת משפטים, הבנת הנקרא וחילוץ אותיות ממילים', score: 86, tab: 'acc' },
            { name: 'חשיבה צורנית', desc: 'סדרות צורניות — סיבוב, צבע, מיקום ומספר פריטים', score: 68, tab: 'acc' },
            { name: 'מבחן דיוק והשוואת אותיות', desc: 'איתור אות מוחלפת בשני רצפים תחת לחץ זמן', score: 94, tab: 'acc' },
            { name: 'תמרורים וחלוקת קשב', desc: 'שני נתיבים במקביל, 4 תמרורים, תגובה מהירה ומדויקת', score: 81, tab: 'signs' },
            { name: 'שאלון אישיות ואמינות', desc: '90 שאלות תרגול להכרת הסגנון והבנת עקביות', score: null, tab: 'acc' }
          ],
          notYet: 'טרם תורגל',
          simH: 'סימולטור מבצעי חי',
          tabSigns: 'תמרורים וחלוקת קשב',
          tabAcc: 'מבחן דיוק וחשבון מהיר',
          hudTime: 'זמן נותר',
          hudCombo: 'רצף COMBO',
          hudAcc: 'דיוק',
          hudRt: 'ממוצע תגובה',
          signsIntroH: 'תמרורים וחלוקת קשב — בליץ 30 שניות',
          signsIntroP: 'בכל נתיב נופל תמרור. לחץ על המקש המתאים (מקלדת 1-4 לשמאל, 6-9 לימין, או הכפתורים למטה) לפני שהתמרור פוגע בקו האדום.',
          startBlitz: 'הפעל סימולטור ←',
          laneL: 'LEFT // KEYS 1-4',
          laneR: 'RIGHT // KEYS 6-9',
          debriefH: 'סיכום משימה // DEBRIEF',
          again: 'שחק שוב ↻',
          accPrompt: 'צד ימין הוא המקור. בצד שמאל הוחלפה אות אחת. איזו אות מהמקור הוחלפה?',
          accR: 'ימין — מקור',
          accL: 'שמאל — השוואה',
          right: 'פגיעה מדויקת!',
          wrong: 'החטאה — בדוק את ההסבר',
          nextQ: 'לשאלה הבאה ←',
          dashEye: '04 // TELEMETRY',
          dashH: 'מדד כשירות אישי',
          kpiRt: 'ממוצע תגובה',
          kpiStreak: 'רצף אימונים',
          kpiStreakV: '5 ימים',
          kpiDone: 'פרקים שהושלמו',
          recEye: 'משימה מומלצת להיום',
          recH: 'חיזוק חשיבה צורנית + בליץ תמרורים',
          recP: 'הציון שלך בחשיבה צורנית עומד על 68%. סשן ממוקד של 5 דקות יקפיץ את מדד הכשירות מעל 85%.',
          recBtn: 'צא למשימה ←',
          foot: 'Elite Recruit — פלטפורמת הכנה עצמאית למבחני המיון של גופי הביטחון.'
        },
        ar: {
          nav: { home: 'الرئيسية', units: 'مسارات التدريب', sim: 'محاكاة حية', dash: 'مؤشر الجاهزية', login: 'تسجيل الدخول' },
          signIn: 'تسجيل الدخول',
          signOut: 'خروج',
          lgBadge: 'CLEARANCE LEVEL 01 // AUTHENTICATION',
          lgH: 'أهلًا بك في Elite Recruit',
          lgP: 'سجّل الدخول لتبدأ التدريب. يُحفظ تقدّمك وأرقامك القياسية في السحابة ويمكنك المتابعة من أي جهاز.',
          lgGoogle: 'تسجيل الدخول عبر Google',
          lgOr: 'أو بالبريد الإلكتروني',
          lgName: 'الاسم الكامل',
          lgEmail: 'البريد الإلكتروني',
          lgPw: 'كلمة المرور',
          lgDoIn: 'دخول إلى النظام ←',
          lgDoUp: 'إنشاء حساب جديد ←',
          lgToUp: 'ليس لديك حساب؟ سجّل الآن',
          lgToIn: 'لديك حساب؟ ادخل',
          lgForgot: 'نسيت كلمة المرور',
          lgResetSent: 'أرسلنا رابطًا لإعادة تعيين كلمة المرور إلى بريدك.',
          lgNeedEmail: 'اكتب بريدك الإلكتروني أولًا.',
          lgNote: 'نحفظ فقط الاسم والبريد الإلكتروني ونتائج التدريب. لا نجمع أي معلومات شخصية حساسة.',
          lgVision: 'رؤيتنا ←',
          lgMotto: 'استعد.<br>تدرّب.<br><span style="color:var(--accent)">تقدّم.</span>',
          lgAuthLoading: 'جارٍ التحقق من الصلاحيات...',
          eyebrow: 'ELITE RECRUIT // إيجاز عملياتي',
          h1Top: 'لا تصل يوم الامتحان لتتمنى.',
          h1Bot: 'صِل لتنجح.',
          sub: 'تحضير عملياتي لامتحانات القبول في شرطة إسرائيل، حرس الحدود، مصلحة السجون والإطفاء والإنقاذ — بالعبرية والعربية.',
          ctaMain: 'ابدأ التدريب العملياتي ←',
          ctaReflex: 'افحص سرعة استجابتك الآن ⚡',
          tel1: '4 مسارات', tel1s: 'الشرطة · حرس الحدود · السجون · الإطفاء',
          tel2: 'لغتان', tel2s: 'شروحات كاملة بالعبرية والعربية',
          tel3: '100% واقعي', tel3s: 'محاكاة إشارات وامتحان دقة',
          refTitle: 'اختبار رد الفعل الحي // REACTION',
          refIdle: 'اضغط لتفعيل مستشعر الاستجابة',
          refIdleSub: 'افحص سرعة استجابتك بالملي ثانية',
          refArmed: 'انتظر الإشارة الخضراء...',
          refArmedSub: 'لا تضغط قبل الوقت',
          refGo: 'استجب الآن!',
          refGoSub: 'اضغط بأقصى سرعة',
          refEarly: 'مبكر جدًا!',
          refEarlySub: 'اضغط مجددًا للمحاولة',
          refAgain: 'اضغط مجددًا لتحسين الرقم',
          refElite: 'جاهزية نخبة 🔥',
          refSharp: 'حاد وجاهز ⚡',
          refWarm: 'يحتاج إحماء 🎯',
          bestRec: 'أفضل رقم',
          unitsEye: '02 // مسارات التدريب',
          unitsH: 'اختر مسارك',
          unitsSub: 'مرّر المؤشر أو اضغط على وحدة لتحميل ملف التدريب الخاص بها.',
          enterUnit: 'ادخل إلى المسار ←',
          uNames: { pol: 'شرطة إسرائيل', mgb: 'حرس الحدود', fire: 'الإطفاء والإنقاذ', ips: 'مصلحة السجون' },
          uDescs: {
            pol: '6 فصول · تشخيص، دقة، إشارات، شخصية ومقابلة',
            mgb: '6 فصول · سيكوتقني، أشكال، تمييز ولياقة',
            fire: '6 فصول · إنجليزية، ميكانيكا، سرعة ودقة',
            ips: '6 فصول · مسار مصلحة السجون الكامل'
          },
          mDiag: 'امتحان تشخيصي سريع ←',
          mFull: 'محاكاة كاملة تحت الساعة',
          mReady: 'الجاهزية في المسار',
          stages: [
            { name: 'سيكوتقني — رياضيات', desc: 'العمليات الأربع، الكسور، النسب المئوية والمعادلات', score: 92, tab: 'acc' },
            { name: 'العبرية وفهم التعليمات', desc: 'إكمال الجمل، فهم المقروء واستخراج الحروف', score: 86, tab: 'acc' },
            { name: 'التفكير الشكلي', desc: 'سلاسل الأشكال — الدوران، اللون، الموقع والعدد', score: 68, tab: 'acc' },
            { name: 'امتحان الدقة ومقارنة الحروف', desc: 'اكتشاف الحرف المستبدل تحت ضغط الوقت', score: 94, tab: 'acc' },
            { name: 'الإشارات وتوزيع الانتباه', desc: 'مساران متوازيان، 4 إشارات، استجابة سريعة ودقيقة', score: 81, tab: 'signs' },
            { name: 'استبيان الشخصية والمصداقية', desc: '90 سؤال تدريب للتعرف على الأسلوب والاتساق', score: null, tab: 'acc' }
          ],
          notYet: 'لم تتدرب بعد',
          simH: 'المحاكاة العملياتية الحية',
          tabSigns: 'الإشارات وتوزيع الانتباه',
          tabAcc: 'امتحان الدقة والحساب السريع',
          hudTime: 'الوقت المتبقي',
          hudCombo: 'سلسلة COMBO',
          hudAcc: 'الدقة',
          hudRt: 'متوسط الاستجابة',
          signsIntroH: 'الإشارات وتوزيع الانتباه — جولة 30 ثانية',
          signsIntroP: 'تسقط إشارة في كل جهة. اضغط المفتاح الصحيح (1-4 لليسار، 6-9 لليمين، أو الأزرار بالأسفل) قبل وصولها للخط الأحمر.',
          startBlitz: 'ابدأ المحاكاة ←',
          laneL: 'LEFT // KEYS 1-4',
          laneR: 'RIGHT // KEYS 6-9',
          debriefH: 'ملخص المهمة // DEBRIEF',
          again: 'العب مجددًا ↻',
          accPrompt: 'الجهة اليمنى هي الأصل. في الجهة اليسرى استُبدل حرف واحد. أي حرف من الأصل استُبدل؟',
          accR: 'يمين — الأصل',
          accL: 'يسار — المقارنة',
          right: 'إصابة دقيقة!',
          wrong: 'خطأ — راجع الشرح',
          nextQ: 'السؤال التالي ←',
          dashEye: '04 // TELEMETRY',
          dashH: 'مؤشر الجاهزية الشخصي',
          kpiRt: 'متوسط الاستجابة',
          kpiStreak: 'سلسلة التدريب',
          kpiStreakV: '5 أيام',
          kpiDone: 'فصول مكتملة',
          recEye: 'المهمة الموصى بها اليوم',
          recH: 'تقوية التفكير الشكلي + جولة إشارات',
          recP: 'علامتك في التفكير الشكلي 68%. جلسة مركزة لـ 5 دقائق سترفع جاهزيتك فوق 85%.',
          recBtn: 'انطلق للمهمة ←',
          foot: 'Elite Recruit — منصة تحضير مستقلة لامتحانات القبول في الأجهزة الأمنية.'
        }
      };
const UNITS = {
        default: { hex: '#FF5500', rgb: '255, 85, 0' },
        pol:     { hex: '#0077FF', rgb: '0, 119, 255', code: '01 // POLICE' },
        mgb:     { hex: '#22C55E', rgb: '34, 197, 94', code: '02 // BORDER' },
        fire:    { hex: '#EF4444', rgb: '239, 68, 68', code: '03 // FIRE' },
        ips:     { hex: '#0EA5E9', rgb: '14, 165, 233', code: '04 // IPS' }
      };
const EMBLEMS = {
        pol: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3"><path d="M100 22L166 48V104Q166 152 100 180Q34 152 34 104V48Z"/><path d="M70 100L92 122L136 74" stroke-width="5"/><circle cx="100" cy="100" r="88" stroke-dasharray="4 8" opacity=".4"/></svg>',
        mgb: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3"><polygon points="100,24 176,158 24,158"/><polygon points="100,66 140,136 60,136"/><circle cx="100" cy="112" r="14" stroke-width="4"/></svg>',
        fire: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3"><path d="M100 22C132 70 160 84 160 124A60 60 0 0 1 40 124C40 92 70 74 76 48L94 88Z"/><path d="M100 104Q132 142 100 162Q68 142 100 104"/></svg>',
        ips: '<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="3"><rect x="42" y="34" width="116" height="132"/><path d="M71 34V166M100 34V166M129 34V166M42 78H158M42 122H158"/></svg>'
      };
let audioCtx = null;
      let sfxEnabled = false;

      function ensureAudio() {
        if (!sfxEnabled) return null;
        if (!audioCtx) {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
      }

      const SFX = {
        tick() {
          const ctx = ensureAudio(); if (!ctx) return;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(880, ctx.currentTime);
          o.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.03);
          g.gain.setValueAtTime(0.04, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
          o.connect(g); g.connect(ctx.destination);
          o.start(); o.stop(ctx.currentTime + 0.035);
        },
        click() {
          const ctx = ensureAudio(); if (!ctx) return;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(420, ctx.currentTime);
          o.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.06);
          g.gain.setValueAtTime(0.07, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.065);
          o.connect(g); g.connect(ctx.destination);
          o.start(); o.stop(ctx.currentTime + 0.07);
        },
        hit() {
          const ctx = ensureAudio(); if (!ctx) return;
          const now = ctx.currentTime;
          [523.25, 659.25, 783.99].forEach((freq, idx) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'triangle';
            o.frequency.setValueAtTime(freq, now + idx * 0.035);
            g.gain.setValueAtTime(0.08, now + idx * 0.035);
            g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.035 + 0.16);
            o.connect(g); g.connect(ctx.destination);
            o.start(now + idx * 0.035); o.stop(now + idx * 0.035 + 0.17);
          });
        },
        err() {
          const ctx = ensureAudio(); if (!ctx) return;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(140, ctx.currentTime);
          o.frequency.exponentialRampToValueAtTime(55, ctx.currentTime + 0.18);
          g.gain.setValueAtTime(0.11, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
          o.connect(g); g.connect(ctx.destination);
          o.start(); o.stop(ctx.currentTime + 0.21);
        },
        warn() {
          const ctx = ensureAudio(); if (!ctx) return;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(1100, ctx.currentTime);
          g.gain.setValueAtTime(0.05, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
          o.connect(g); g.connect(ctx.destination);
          o.start(); o.stop(ctx.currentTime + 0.075);
        }
      };

      
let refState='idle',refTimer=null,refT0=0,refLast=null,refBest=null;const t=k=>T[document.documentElement.lang==='ar'?'ar':'he'][k];function reflexMarkup() {
        let cls = '', main = t('refIdle'), sub = t('refIdleSub'), msHtml = '';
        if (refState === 'armed') { cls = 'state-armed'; main = t('refArmed'); sub = t('refArmedSub'); }
        else if (refState === 'go') { cls = 'state-go'; main = t('refGo'); sub = t('refGoSub'); }
        else if (refState === 'early') { cls = 'state-fail'; main = t('refEarly'); sub = t('refEarlySub'); }
        else if (refState === 'done') {
          const rating = refLast < 240 ? t('refElite') : refLast < 320 ? t('refSharp') : t('refWarm');
          msHtml = `<div class="reflex-ms">${refLast} <span style="font-size:20px;color:var(--accent)">ms</span></div>`;
          main = rating;
          sub = t('refAgain');
        }
        return `
          <div class="reflex-box chamfer" id="reflex-section">
            <div class="reflex-head">
              <small>${t('refTitle')}</small>
              <span class="mono" style="font-size:11px;color:var(--mute)">${refBest ? `${t('bestRec')}: ${refBest}ms` : 'READY'}</span>
            </div>
            <button class="reflex-pad chamfer-sm ${cls}" id="reflex-pad">
              ${msHtml}
              <div class="reflex-status">${main}</div>
              <div class="reflex-sub">${sub}</div>
            </button>
            <div class="reflex-footer">
              <span>SENSOR // 1000Hz</span>
              <span>TARGET &lt; 250ms</span>
            </div>
          </div>
        `;
      }

      function renderHome() {
        
        return `
          <section class="hero-stage fade-in">
            <div class="wrap hero-grid">
              <div>
                <div class="eyebrow">${t('eyebrow')}</div>
                <h1 class="hero-h1">
                  ${t('h1Top')}
                  <span class="ignite">${t('h1Bot')}</span>
                </h1>
                <p class="hero-sub">${t('sub')}</p>
                <div class="hero-actions">
                  <button class="btn-primary chamfer" data-go="diag">${t('ctaMain')}</button>
                  <button class="btn-ghost chamfer" id="jump-reflex">${t('ctaReflex')}</button>
                </div>
                </div><div id="reflex-slot">${window.erWarmup.markup()}</div>
            </div>
          </section>

          <section class="sec fade-in">
            <div class="wrap">
              <div class="sec-head">
                <div>
                  <div class="eyebrow" style="margin-bottom:4px">${t('unitsEye')}</div>
                  <h2>${t('unitsH')}</h2>
                </div>
                <p style="margin:0;color:var(--mute);max-width:40ch">${t('unitsSub')}</p>
              </div>
              <div class="units-stage">
                ${['pol', 'mgb', 'fire', 'ips'].map((k) => `
                  <button class="unit-panel chamfer" data-go="${k}" style="--u-rgb:${UNITS[k].rgb}">
                    <div class="unit-top"><span class="unit-code">${UNITS[k].code}</span></div>
                    <div class="unit-emblem">${EMBLEMS[k]}</div>
                    <div class="unit-bottom">
                      <h3>${t('uNames')[k]}</h3>
                      <p>${t('uDescs')[k]}</p>
                      <span class="unit-enter chamfer-sm">${t('enterUnit')}</span>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          </section>
        `;
      }

      
document.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;if(btn.id==='jump-reflex'){document.getElementById('reflex-section')?.scrollIntoView({behavior:'smooth'});return}if(btn.id==='tactical-sound'){sfxEnabled=!sfxEnabled;btn.setAttribute('aria-pressed',String(sfxEnabled));btn.textContent=sfxEnabled?'SFX ON':'SFX OFF';return}if (btn.id === 'reflex-pad') {
          if (refState === 'idle' || refState === 'done' || refState === 'early') {
            SFX.tick();
            refState = 'armed';
            document.getElementById('reflex-slot').innerHTML = reflexMarkup();
            const delay = 1400 + Math.random() * 2200;
            refTimer = setTimeout(() => {
              refState = 'go';
              refT0 = performance.now();
              SFX.warn();
              const slot = document.getElementById('reflex-slot');
              if (slot) slot.innerHTML = reflexMarkup();
            }, delay);
          } else if (refState === 'armed') {
            clearTimeout(refTimer);
            refState = 'early';
            SFX.err();
            document.getElementById('reflex-slot').innerHTML = reflexMarkup();
          } else if (refState === 'go') {
            refLast = Math.round(performance.now() - refT0);
            if (!refBest || refLast < refBest) refBest = refLast;
            refState = 'done';
            SFX.hit();
            document.getElementById('reflex-slot').innerHTML = reflexMarkup();
          }
          return;
        }

        });return {home:()=>'<div class="tactical-home"><button id="tactical-sound" aria-pressed="'+sfxEnabled+'">SFX '+(sfxEnabled?'ON':'OFF')+'</button>'+renderHome()+'</div>'}})();