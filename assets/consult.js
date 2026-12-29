/* Rehave free consultation (DESIGN ONLY): the client's WhatsApp questionnaire as a step-by-step form.
   Rendered by buy.js as <div id="cq"> on consult.html (build-store.py). Answers are kept in localStorage
   ('rehave-consult'); "Send" only shows the thank-you screen. Later: notify the team (email / WhatsApp / sheet).
   Language: every label is an [en, ar] pair (Arabic = the client's own wording). The form follows the site
   language (English for now); LANG_SWITCH = true brings back the EN | عربي switch when the site gets its own. */
(function () {
  const host = document.getElementById('cq');
  if (!host) return;
  const $ = (s, r = host) => r.querySelector(s), $$ = (s, r = host) => [...r.querySelectorAll(s)];
  const KEY = 'rehave-consult', Q = new URLSearchParams(location.search);
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const LANG_SWITCH = false; // site-wide language option comes later
  let S = load() || { lang: 'en', at: 'who', a: {}, back: false };
  if (!LANG_SWITCH) S.lang = document.documentElement.lang === 'ar' ? 'ar' : 'en'; // follows the page (ar/consult.html = Arabic)

  const f = document.createElement('link'); f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap'; document.head.appendChild(f);

  const IC = {
    check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    left: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 0 6-1.5S14 5 12 9"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2 2.5 4.3 4.6 4.8l1.2-1.2 1.8.8c-.2 1.3-1.2 2-2.4 1.9-3-.3-6.3-3.6-6.6-6.6C7.5 8 8.3 7 9.6 6.9l.8 1.8z"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    straight: '<svg viewBox="0 0 48 48"><path d="M14 6v36M24 6v36M34 6v36"/></svg>',
    wavy: '<svg viewBox="0 0 48 48"><path d="M14 6c6 6-6 12 0 18s-6 12 0 18M24 6c6 6-6 12 0 18s-6 12 0 18M34 6c6 6-6 12 0 18s-6 12 0 18"/></svg>',
    curly: '<svg viewBox="0 0 48 48"><path d="M14 6c5 0 5 5 0 5s-5 5 0 5 5 5 0 5-5 5 0 5 5 5 0 5-5 5 0 5M24 6c5 0 5 5 0 5s-5 5 0 5 5 5 0 5-5 5 0 5 5 5 0 5-5 5 0 5M34 6c5 0 5 5 0 5s-5 5 0 5 5 5 0 5-5 5 0 5 5 5 0 5-5 5 0 5"/></svg>',
  };
  const T = (p) => (Array.isArray(p) ? p[S.lang === 'ar' ? 1 : 0] : p);
  const o = (v, en, ar, pic) => ({ v, l: [en, ar], pic });
  const YES = o('yes', 'Yes', 'أيوه'), NO = o('no', 'No', 'لا');
  const kid = (a) => a.who === 'child';
  const hair = (a) => ['hair', 'both'].includes(a.topic), skin = (a) => ['skin', 'both'].includes(a.topic);

  /* sec: you | hair | skin | end. kind: one | many | text | contact | review | done. follow: sub-fields shown when the answer is in `on` */
  const STEPS = [
    { id: 'who', sec: 'you', kind: 'one', q: ['Who is this consultation for?', 'الاستشارة دي لمين؟'], h: ['For a child we skip the questions that don\'t apply.', 'لو الاستفسار لطفلة فهنتخطى بعض الأسئلة.'],
      opts: [o('me', 'Me', 'ليا أنا'), o('child', 'My child', 'لطفلة / طفل')] },
    { id: 'topic', sec: 'you', kind: 'one', when: (a) => !kid(a), q: ['What would you like help with?', 'محتاجة استشارة في إيه؟'],
      opts: [o('hair', '🌼 Hair', '🌼 الشعر'), o('skin', '✨ Skin', '✨ البشرة'), o('both', '🌼✨ Both', '🌼✨ الاتنين')] },
    { id: 'age', sec: 'you', kind: 'one', when: (a) => !kid(a), q: ['How old are you?', 'عمر حضرتك؟'],
      opts: [o('u25', 'Under 25', 'أقل من 25'), o('25-30', '25 to 30', 'من 25 لـ 30'), o('o30', 'Over 30', 'أكتر من 30')] },
    { id: 'health', sec: 'you', kind: 'many', none: 'none', when: (a) => !kid(a), q: ['Do any of these apply to you?', 'هل عندك أي مرض وراثي أو مزمن، أنيميا، أو بتاخدي أدوية بانتظام؟'],
      h: ['Pick all that apply. It helps us avoid anything that doesn\'t suit you.', 'اختاري كل اللي ينطبق عليكي.'],
      opts: [o('none', 'None of these', 'لا، مفيش'), o('hered', 'A hereditary hair or skin condition', 'مرض وراثي في الشعر أو البشرة'), o('anemia', 'Anemia', 'أنيميا'), o('chronic', 'A chronic condition', 'مرض مزمن'), o('meds', 'I take medication regularly', 'باخد أدوية بشكل منتظم')],
      follow: { on: ['hered', 'anemia', 'chronic', 'meds'], items: [{ id: 'healthNote', kind: 'text', opt: 1, q: ['Tell us a little more', 'اكتبيلنا التفاصيل'], ph: ['e.g. thyroid, iron tablets daily', 'مثلاً: غدة، أقراص حديد يومياً'] }] } },

    { id: 'heat', sec: 'hair', kind: 'one', when: hair, q: ['Is your hair exposed to heat often?', 'شعرك بيتعرض للحرارة بشكل متكرر؟'], h: ['Straightener, curling iron or a hot blow-dry.', 'مكواة، بيبي ليس أو سشوار سخن.'],
      opts: [NO, YES], follow: { on: ['yes'], items: [{ id: 'heatFreq', kind: 'one', q: ['How often?', 'كام مرة؟'], opts: [o('w1', '1 to 2 times a week', 'مرة أو مرتين في الأسبوع'), o('w3', '3+ times a week', '3 مرات أو أكتر في الأسبوع'), o('m', 'A few times a month', 'كام مرة في الشهر')] }] } },
    { id: 'colour', sec: 'hair', kind: 'one', when: (a) => hair(a) && !kid(a), q: ['Is your hair coloured?', 'الشعر مصبوغ أو مسحوب منه لون؟'],
      opts: [o('none', 'No, natural colour', 'لا، لونه طبيعي'), o('dyed', 'Dyed', 'مصبوغ'), o('bleach', 'Bleached or lightened', 'مسحوب منه لون')] },
    { id: 'chem', sec: 'hair', kind: 'one', when: (a) => hair(a) && !kid(a), q: ['Is your hair chemically treated?', 'شعرك معالج كيميائياً؟'], h: ['Straightened, or a silk repair treatment.', 'مفرود أو اتعمله ترميم حريري.'],
      opts: [NO, YES], follow: { on: ['yes'], items: [
        { id: 'chemType', kind: 'one', q: ['Which treatment?', 'نوع الفرد إيه؟'], opts: [o('keratin', 'Keratin', 'كيراتين'), o('protein', 'Protein', 'بروتين'), o('silk', 'Silk repair', 'ترميم حريري'), o('relax', 'Relaxer', 'فرد كيميائي'), o('other', 'Other', 'حاجة تانية')] },
        { id: 'chemWhen', kind: 'one', q: ['When was the last time?', 'آخر مرة اتعمل امتى؟'], opts: [o('1', 'Under 1 month', 'أقل من شهر'), o('3', '1 to 3 months', 'من شهر لـ 3'), o('6', '3 to 6 months', 'من 3 لـ 6 شهور'), o('6+', 'Over 6 months', 'أكتر من 6 شهور')] }] } },
    { id: 'fall', sec: 'hair', kind: 'one', when: hair, q: ['Do you have hair fall?', 'هل بتعاني من التساقط؟'],
      opts: [o('no', 'No', 'لا'), o('little', 'A little', 'شوية'), o('lot', 'A lot', 'كتير')] },
    { id: 'dandruff', sec: 'hair', kind: 'one', when: hair, q: ['Do you have dandruff?', 'هل بتعاني من القشرة؟'],
      opts: [NO, YES], follow: { on: ['yes'], items: [{ id: 'dType', kind: 'one', q: ['What kind?', 'القشرة جافة ولا دهنية؟'], opts: [o('dry', 'Dry, falls like flakes', 'جافة'), o('oily', 'Oily, sticks to the scalp', 'دهنية'), o('ns', 'Not sure', 'مش متأكدة')] }] } },
    { id: 'type', sec: 'hair', kind: 'one', pics: 1, when: hair, q: ['What is your hair type?', 'شعرك ليس، مموج ولا مجعد؟'],
      opts: [o('straight', 'Straight', 'ليس', 'straight'), o('wavy', 'Wavy', 'مموج', 'wavy'), o('curly', 'Curly', 'مجعد', 'curly')] },
    { id: 'dry', sec: 'hair', kind: 'one', when: hair, q: ['How long does your hair take to dry fully after washing?', 'شعرك بياخد وقت قد إيه عشان ينشف تماماً بعد غسله؟'], h: ['Air-drying, without a blow-dryer.', 'من غير سشوار.'],
      opts: [o('1', 'Under 1 hour', 'أقل من ساعة'), o('3', '1 to 3 hours', 'من ساعة لـ 3'), o('3+', 'More than 3 hours', 'أكتر من 3 ساعات')] },
    { id: 'comb', sec: 'hair', kind: 'one', when: hair, q: ['When it\'s wet and you comb it with a wide-tooth comb, what happens?', 'وشعرك مبلول لو سرحتيه بمشط واسع، بيكش لفوق ويموج ولا لأ؟'],
      opts: [o('spring', 'It springs up and waves', 'بيكش لفوق ويموج'), o('flat', 'It stays straight', 'بيفضل مفرود'), o('ns', 'Not sure', 'مش متأكدة')] },

    { id: 'oily', sec: 'skin', kind: 'many', none: 'none', when: skin, q: ['Where does your face get oily the most?', 'بشرتك بتفرز دهون من أي منطقة في الوش أكتر؟'], h: ['Pick all that apply.', 'تقدري تختاري أكتر من منطقة 🌸'],
      opts: [o('forehead', 'Forehead', 'الجبهة'), o('nose', 'Nose', 'الأنف'), o('cheeks', 'Cheeks', 'الخد'), o('chin', 'Chin', 'الدقن'), o('none', 'Not oily anywhere', 'مش دهنية')] },
    { id: 'lines', sec: 'skin', kind: 'many', none: 'none', when: skin, q: ['Do you have expression lines or dark spots?', 'فيه خطوط تعبيرية أو بقع سمرا؟'],
      opts: [o('lines', 'Expression lines', 'خطوط تعبيرية'), o('spots', 'Dark spots', 'بقع سمرا'), o('none', 'Neither', 'لا')] },
    { id: 'allergy', sec: 'skin', kind: 'one', when: skin, q: ['Are you sensitive to any ingredients?', 'فيه حساسية من مواد معينة؟'],
      opts: [NO, YES], follow: { on: ['yes'], items: [{ id: 'allergyWhat', kind: 'text', q: ['Which ones?', 'إيه هي؟'], ph: ['e.g. fragrance, salicylic acid', 'مثلاً: العطور، السالسليك أسيد'] }] } },
    { id: 'eyes', sec: 'skin', kind: 'one', when: skin, q: ['Do you have dark circles or puffiness around the eyes?', 'هل بتعاني من الهالات أو انتفاخ حول العين؟'],
      opts: [o('no', 'No', 'لا'), o('circles', 'Dark circles', 'هالات'), o('puffy', 'Puffiness', 'انتفاخ'), o('both', 'Both', 'الاتنين')],
      follow: { on: ['circles', 'puffy', 'both'], items: [{ id: 'sinus', kind: 'chk', opt: 1, q: ['I don\'t have chronic or hereditary sinus problems', 'أأكد إني مش بعاني من جيوب أنفية مزمنة أو وراثية'] }] } },
    { id: 'pimples', sec: 'skin', kind: 'many', none: 'none', when: skin, q: ['Do you get pimples? Which kind?', 'هل بتعاني من حبوب؟'], h: ['Pick all that apply.', 'اختاري كل اللي ينطبق.'],
      opts: [o('none', 'No pimples', 'لا'), o('under', 'Under the skin', 'تحت الجلد'), o('small', 'Small and painful', 'صغيرة ومؤلمة'), o('head', 'Filled, with a head', 'معبية ولها راس'), o('red', 'Red and inflamed', 'ملتهبة وحمرا')] },
    { id: 'heads', sec: 'skin', kind: 'many', none: 'none', when: skin, q: ['Do you have whiteheads or blackheads?', 'هل بتعاني من رؤوس بيضا أو سودا؟'],
      opts: [o('white', 'Whiteheads', 'رؤوس بيضا'), o('black', 'Blackheads', 'رؤوس سودا'), o('none', 'Neither', 'لا')] },
    { id: 'facial', sec: 'skin', kind: 'one', when: skin, q: ['Have you had a facial or derma pen recently?', 'عملتي تنضيف بشرة أو ديرما بن قريب؟'],
      opts: [o('no', 'No', 'لا'), o('2w', 'In the last 2 weeks', 'في آخر أسبوعين'), o('1m', 'In the last month', 'في آخر شهر')] },

    { id: 'products', sec: 'end', kind: 'text', opt: 1, q: ['Which products have you been using lately?', 'وأخيراً قوليلنا المنتجات اللي بتستخدميها مؤخراً ❤️'], h: ['Shampoo, creams, serums, anything. Brand names help.', 'شامبو، كريمات، سيرم… أي حاجة.'], ph: ['e.g. a sulfate-free shampoo, coconut oil once a week', 'مثلاً: شامبو من غير سلفات، زيت جوز هند مرة في الأسبوع'] },
    { id: 'contact', sec: 'end', kind: 'contact', q: ['Where should our expert reply?', 'نرد على حضرتك فين؟'], h: ['We reply on WhatsApp within 24 hours, Saturday to Thursday.', 'هنرد على الواتساب خلال 24 ساعة.'] },
    { id: 'review', sec: 'end', kind: 'review', q: ['Check your answers', 'راجعي إجاباتك'], h: ['Tap Edit to change anything.', 'دوسي تعديل لو حابة تغيري حاجة.'] },
    { id: 'done', sec: 'end', kind: 'done' },
  ];
  const SEC = { you: ['About you', 'عنك'], hair: ['🌼 Hair', '🌼 الشعر'], skin: ['✨ Skin', '✨ البشرة'], end: ['Almost done', 'خلاص قربنا'] };
  const UI = {
    eyebrow: ['Free consultation', 'استشارة مجانية'], title: ['Find your <em>routine</em>', 'نرشحلك <em>روتينك</em>'],
    lead: ['A few quick questions, and a Rehave expert will recommend the right products and routine for your hair or skin.', 'مجموعة أسئلة هتاخد من وقتك دقايق وهتساعدنا نرشح أنسب منتجات وروتين عناية لشعرك 🤍'],
    p1: ['Free, no purchase needed', 'مجانية ومن غير أي شراء'], p2: ['Read by a real expert, not a bot', 'بيقراها خبير حقيقي'], p3: ['Your reply on WhatsApp within 24 h', 'الرد على الواتساب خلال 24 ساعة'],
    p4: ['Takes about 3 minutes', 'هتاخد حوالي 3 دقايق'], priv: ['Your answers are private and only used for your recommendation.', 'إجاباتك سرية ومش هتستخدم غير في الترشيح.'],
    step: ['Step', 'خطوة'], of: ['of', 'من'], back: ['Back', 'رجوع'], next: ['Next', 'التالي'], skip: ['Skip', 'تخطي'], toReview: ['Back to review', 'ارجعي للمراجعة'],
    send: ['Send to the Rehave team', 'ابعتي للفريق'], pick: ['Pick an answer to continue', 'اختاري إجابة عشان تكملي'], pickMany: ['Pick all that apply', 'اختاري كل اللي ينطبق'], opt: ['optional', 'اختياري'], edit: ['Edit', 'تعديل'],
    name: ['Your name', 'الاسم'], wa: ['WhatsApp number', 'رقم الواتساب'], prefer: ['How should we contact you?', 'نتواصل إزاي؟'], waC: ['WhatsApp message', 'رسالة واتساب'], call: ['Phone call', 'مكالمة'],
    email: ['Email', 'الإيميل'], consent: ['Rehave may use these answers to recommend my routine. <a href="help/privacy.html">Privacy policy</a>', 'أوافق إن ريهاف تستخدم إجاباتي عشان ترشحلي روتين. <a href="help/privacy.html">سياسة الخصوصية</a>'],
    need: ['Please fill this in', 'من فضلك اكتبي ده'], needC: ['Please tick to continue', 'من فضلك وافقي عشان تكملي'],
    thanks: ['Thanks', 'شكراً'], doneP: ['Our expert has your answers and will message you on WhatsApp within 24 hours with your routine.', 'الخبير وصلته إجاباتك وهيبعتلك روتينك على الواتساب خلال 24 ساعة 🌸'],
    ref: ['Reference', 'رقم الطلب'], n1: ['Answers sent', 'الإجابات اتبعتت'], n2: ['Expert reviews them', 'الخبير بيراجعها'], n3: ['Routine on WhatsApp', 'الروتين على الواتساب'],
    shop: ['Browse the shop', 'تصفحي المتجر'], home: ['Back to home', 'الرئيسية'], again: ['Start a new consultation', 'ابدأي استشارة جديدة'],
    note: ['Design preview: answers are not sent yet. On the live site they go to the Rehave team.', 'معاينة للتصميم: الإجابات لسه مش بتتبعت.'],
    you: ['About you', 'عنك'], det: ['Your details', 'بياناتك'], prods: ['Products you use', 'المنتجات اللي بتستخدميها'],
  };
  const SAMPLE = { who: 'me', topic: 'both', age: '25-30', health: ['anemia'], healthNote: 'Iron tablets daily', heat: 'yes', heatFreq: 'w1', colour: 'dyed', chem: 'yes', chemType: 'keratin', chemWhen: '3',
    fall: 'lot', dandruff: 'yes', dType: 'oily', type: 'wavy', dry: '3', comb: 'spring', oily: ['forehead', 'nose'], lines: ['spots'], allergy: 'no', eyes: 'circles', sinus: true,
    pimples: ['small'], heads: ['black'], facial: 'no', products: 'A drugstore shampoo, coconut oil once a week', name: 'Sara Mahmoud', wa: '010 1234 5678', prefer: 'wa', consent: true };
  if (Q.get('demo') === 'review' || Q.get('demo') === 'done') S = { lang: S.lang, at: Q.get('demo'), a: { ...SAMPLE }, back: false };

  const live = () => STEPS.filter((s) => !s.when || s.when(S.a));
  const get = (id) => STEPS.find((s) => s.id === id);
  const label = (st, v) => { const x = (st.opts || []).find((k) => k.v === v); return x ? T(x.l) : v; };
  const answered = (st) => {
    const a = S.a, v = a[st.id];
    if (st.kind === 'one' && !v) return false;
    if (st.kind === 'many' && !(v && v.length)) return false;
    if (st.kind === 'contact') return !!(a.name && a.wa && a.consent);
    const fl = st.follow && [].concat(v).some((x) => st.follow.on.includes(x)) ? st.follow.items : [];
    return fl.every((it) => it.opt || (it.kind === 'chk' ? a[it.id] : !!a[it.id]));
  };
  const showFollow = (st) => st.follow && [].concat(S.a[st.id] || []).some((x) => st.follow.on.includes(x));

  /* ---------- markup ---------- */
  const optBtn = (st, k, on, many) => `<button type="button" class="cq-opt${on ? ' on' : ''}${k.pic ? ' pic' : ''}" data-q="${st.id}" data-v="${k.v}" aria-pressed="${on}">
      ${k.pic ? `<span class="cq-pic">${IC[k.pic]}</span>` : ''}<i class="cq-mk ${many ? 'sq' : ''}">${IC.check}</i><span>${T(k.l)}</span></button>`;
  const opts = (st) => { const v = S.a[st.id], many = st.kind === 'many';
    return `<div class="cq-opts${st.pics ? ' pics' : ''}${st.opts.length > 4 ? ' long' : ''}" role="group">${st.opts.map((k) => optBtn(st, k, many ? (v || []).includes(k.v) : v === k.v, many)).join('')}</div>`; };
  const fieldTxt = (id, ph, area) => (area ? `<textarea class="st-in" rows="4" data-t="${id}" placeholder="${T(ph)}">${S.a[id] || ''}</textarea>` : `<input class="st-in" data-t="${id}" placeholder="${T(ph || ['', ''])}" value="${S.a[id] || ''}">`);
  const chkBox = (id, html, err) => `<label class="st-chk cq-chk${err ? ' err' : ''}"><input type="checkbox" data-c="${id}"${S.a[id] ? ' checked' : ''}><i>${IC.check}</i><span>${html}</span></label>`;
  const follow = (st) => (showFollow(st) ? `<div class="cq-follow">${st.follow.items.map((it) => `<div class="cq-sub">${it.kind === 'chk' ? chkBox(it.id, T(it.q)) : `<p class="cq-subq">${T(it.q)}${it.opt ? ` <i>(${T(UI.opt)})</i>` : ''}</p>
      ${it.kind === 'one' ? `<div class="cq-opts sm">${it.opts.map((k) => optBtn({ id: it.id }, k, S.a[it.id] === k.v)).join('')}</div>` : fieldTxt(it.id, it.ph)}`}</div>`).join('')}</div>` : '');

  function body(st, err) {
    if (st.kind === 'one' || st.kind === 'many') return opts(st) + follow(st);
    if (st.kind === 'text') return fieldTxt(st.id, st.ph, 1);
    if (st.kind === 'contact') {
      const e = (k) => err && !S.a[k];
      return `<div class="st-g2"><label class="st-f${e('name') ? ' err' : ''}"><span>${T(UI.name)}</span>${fieldTxt('name', ['e.g. Sara Mahmoud', 'مثلاً: سارة محمود'])}${e('name') ? `<em class="st-err">${T(UI.need)}</em>` : ''}</label>
        <label class="st-f${e('wa') ? ' err' : ''}"><span>${T(UI.wa)}</span><span class="cq-tel"><b>+20</b>${fieldTxt('wa', ['010 1234 5678', '010 1234 5678'])}</span>${e('wa') ? `<em class="st-err">${T(UI.need)}</em>` : ''}</label></div>
        <div class="st-f"><span>${T(UI.prefer)}</span><div class="cq-opts sm">${[o('wa', UI.waC[0], UI.waC[1]), o('call', UI.call[0], UI.call[1])].map((k) => optBtn({ id: 'prefer' }, k, (S.a.prefer || 'wa') === k.v)).join('')}</div></div>
        <label class="st-f"><span>${T(UI.email)} <i>(${T(UI.opt)})</i></span>${fieldTxt('email', ['you@example.com', 'you@example.com'])}</label>
        ${chkBox('consent', T(UI.consent), err && !S.a.consent)}${err && !S.a.consent ? `<em class="st-err">${T(UI.needC)}</em>` : ''}`;
    }
    if (st.kind === 'review') {
      const groups = {};
      live().filter((s) => !['contact', 'review', 'done'].includes(s.kind)).forEach((s) => {
        const v = S.a[s.id]; if (v == null || (Array.isArray(v) && !v.length) || v === '') return;
        let txt = [].concat(v).map((x) => label(s, x)).join(', ');
        if (showFollow(s)) s.follow.items.forEach((it) => { const fv = S.a[it.id]; if (fv) txt += ` · ${it.kind === 'one' ? label(it, fv) : it.kind === 'chk' ? '✓ ' + T(it.q) : fv}`; });
        const g = s.sec === 'end' ? 'prods' : s.sec; (groups[g] = groups[g] || []).push([s, txt]);
      });
      const name = { you: UI.you, hair: SEC.hair, skin: SEC.skin, prods: UI.prods };
      const det = `${S.a.name || ''} · +20 ${S.a.wa || ''} · ${T((S.a.prefer || 'wa') === 'wa' ? UI.waC : UI.call)}${S.a.email ? ' · ' + S.a.email : ''}`;
      return `<div class="cq-rev">${Object.entries(groups).map(([g, rows]) => `<section><h3>${T(name[g])}</h3><dl>${rows.map(([s, txt]) => `<div><dt>${T(s.q)}</dt><dd>${txt}</dd><button type="button" class="cq-edit" data-go="${s.id}">${IC.edit}${T(UI.edit)}</button></div>`).join('')}</dl></section>`).join('')}
        <section><h3>${T(UI.det)}</h3><dl><div><dt>${T(get('contact').q)}</dt><dd>${det}</dd><button type="button" class="cq-edit" data-go="contact">${IC.edit}${T(UI.edit)}</button></div></dl></section></div>`;
    }
    return '';
  }

  const langSw = () => !LANG_SWITCH ? '' : `<div class="cq-lang" role="group" aria-label="Language"><button type="button" data-lang="en" class="${S.lang === 'en' ? 'on' : ''}">EN</button><button type="button" data-lang="ar" class="${S.lang === 'ar' ? 'on' : ''}">عربي</button></div>`;
  function card(err) {
    const st = get(S.at) || live()[0];
    if (st.kind === 'done') {
      const ref = 'CONS-' + (1000 + ((S.a.wa || '').replace(/\D/g, '').slice(-3) | 0) + 42);
      return `<div class="cq-card st-card cq-done">${LANG_SWITCH ? `<div class="cq-dlang">${langSw()}</div>` : ''}<span class="st-ok">${IC.check}</span><h2>${T(UI.thanks)}${S.a.name ? ', ' + S.a.name.split(' ')[0] : ''} <em>🤍</em></h2><p>${T(UI.doneP)}</p>
        <p class="cq-ref">${T(UI.ref)}: <b>${ref}</b></p>
        <ol class="st-steps"><li class="done"><i>${IC.check}</i><span>${T(UI.n1)}</span></li><li class="cur"><i>2</i><span>${T(UI.n2)}</span></li><li><i>3</i><span>${T(UI.n3)}</span></li></ol>
        <div class="st-btns"><a class="pd-btn" href="shop.html">${T(UI.shop)}</a><a class="pd-btn ghost" href="index.html">${T(UI.home)}</a></div>
        <button type="button" class="cq-again" data-reset>${T(UI.again)}</button><p class="st-ph cq-note">${T(UI.note)}</p></div>`;
    }
    const L = live().filter((s) => s.kind !== 'done'), i = L.indexOf(st), n = L.length, pct = Math.round(((i + (answered(st) ? 1 : 0)) / n) * 100);
    const ok = answered(st) || st.opt, last = st.kind === 'review';
    const nextLbl = nextLabel(st);
    return `<div class="cq-card st-card">
      <div class="cq-top"><span class="cq-sec">${T(SEC[st.sec])}</span><span class="cq-count">${T(UI.step)} ${i + 1} ${T(UI.of)} ${n}</span>
        ${langSw()}</div>
      <div class="cq-bar"><i style="width:${pct}%"></i></div>
      <div class="cq-body" key="${st.id}"><h2 class="cq-q">${T(st.q)}${st.opt && st.kind === 'text' ? ` <i>(${T(UI.opt)})</i>` : ''}</h2>${st.h ? `<p class="cq-h">${T(st.h)}</p>` : st.kind === 'many' ? `<p class="cq-h">${T(UI.pickMany)}</p>` : ''}${body(st, err)}</div>
      <div class="cq-foot">${i > 0 ? `<button type="button" class="cq-back" data-back>${IC.left}${T(UI.back)}</button>` : '<span></span>'}
        <button type="button" class="pd-btn cq-next" data-next${ok ? '' : ' disabled aria-disabled="true"'}>${nextLbl}${last ? IC.wa : IC.right}</button></div></div>`;
  }

  const intro = () => `<div class="cq-intro"><p class="s-eyebrow">${T(UI.eyebrow)}</p><h1>${T(UI.title)}</h1><p class="st-lead">${T(UI.lead)}</p>
      <ul class="cq-prom"><li>${IC.gift}<span>${T(UI.p1)}</span></li><li>${IC.user}<span>${T(UI.p2)}</span></li><li>${IC.wa}<span>${T(UI.p3)}</span></li><li>${IC.clock}<span>${T(UI.p4)}</span></li></ul>
      <div class="cq-art" aria-hidden="true"><span class="cq-blob"></span><img src="assets/img/p/caf-lotion.webp" alt=""><img src="assets/img/p/candy-cream.webp" alt=""></div>
      <p class="cq-priv">${IC.lock}${T(UI.priv)}</p></div>`;

  function nextLabel(st) { return st.kind === 'review' ? T(UI.send) : S.back && st.kind !== 'contact' ? T(UI.toReview) : st.opt && !S.a[st.id] ? T(UI.skip) : T(UI.next); }
  /* update the picked state in place, so the follow-up box doesn't flash */
  const lock = (nb, ok) => { nb.disabled = !ok; nb.setAttribute('aria-disabled', !ok); };
  function sync(id) {
    const st = get(S.at), vals = [].concat(S.a[id] || []);
    $$(`[data-q="${id}"]`).forEach((b) => { const on = vals.includes(b.dataset.v); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const nb = $('[data-next]'), ok = answered(st) || st.opt;
    if (nb) { lock(nb, ok); const t = nb.firstChild; if (t && t.nodeType === 3) t.textContent = nextLabel(st); }
    save();
  }
  let dropIn = false;
  function render(err, anim) {
    host.setAttribute('dir', S.lang === 'ar' ? 'rtl' : 'ltr');
    host.classList.toggle('ar', S.lang === 'ar');
    host.innerHTML = `<div class="cq-grid">${intro()}${card(err)}</div>`;
    if (anim) { const b = $('.cq-body') || $('.cq-done'); if (b) b.classList.add('in-' + anim); }
    if (dropIn) { const f = $('.cq-follow'); if (f) f.classList.add('in'); dropIn = false; }
    save();
  }
  function go(id, anim) { S.at = id; render(false, anim); const c = $('.cq-card'); if (c && c.getBoundingClientRect().top < 70) c.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function next() {
    const st = get(S.at), L = live().filter((s) => s.kind !== 'done');
    if (!(answered(st) || st.opt)) return render(true);
    if (st.kind === 'review') return go('done', 'f');
    if (S.back && st.kind !== 'contact') { S.back = false; return go('review', 'f'); }
    go(L[L.indexOf(st) + 1].id, 'f');
  }
  function back() { const L = live(), i = L.indexOf(get(S.at)); if (i > 0) go(L[i - 1].id, 'b'); }

  host.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.lang) { S.lang = b.dataset.lang; return render(); }
    if (b.hasAttribute('data-next')) return next();
    if (b.hasAttribute('data-back')) return back();
    if (b.hasAttribute('data-reset')) { S = { lang: S.lang, at: 'who', a: {}, back: false }; history.replaceState(null, '', location.pathname); return go('who', 'f'); }
    if (b.dataset.go) { S.back = true; return go(b.dataset.go, 'b'); }
    if (b.dataset.q) {
      const id = b.dataset.q, v = b.dataset.v, st = get(id), cur0 = get(S.at), was = showFollow(cur0);
      if (st && st.kind === 'many') {
        let cur = S.a[id] || [];
        cur = cur.includes(v) ? cur.filter((x) => x !== v) : v === st.none ? [v] : cur.filter((x) => x !== st.none).concat(v);
        S.a[id] = cur;
      } else {
        S.a[id] = v;
        if (id === 'who' && v === 'child') { S.a.topic = 'hair'; S.a.auto = 1; }
        if (id === 'who' && v === 'me' && S.a.auto) { delete S.a.topic; delete S.a.auto; }
        if (id === 'topic') delete S.a.auto;
      }
      const now = showFollow(cur0);
      if (was === now && id !== 'who' && id !== 'topic') return sync(id);
      dropIn = now && !was; render();
    }
  });
  host.addEventListener('input', (e) => { const t = e.target.dataset.t; if (t) { S.a[t] = e.target.value; save(); const nb = $('[data-next]'); if (nb) { const st = get(S.at); lock(nb, answered(st) || st.opt); const t = nb.firstChild; if (t && t.nodeType === 3) t.textContent = nextLabel(st); } } });
  host.addEventListener('change', (e) => { const c = e.target.dataset.c; if (c) { S.a[c] = e.target.checked; const l = e.target.closest('.st-chk'); if (l && e.target.checked) { l.classList.remove('err'); if (l.nextElementSibling?.classList.contains('st-err')) l.nextElementSibling.remove(); } sync(c); } });
  host.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && !e.target.closest('button')) { e.preventDefault(); const nb = $('[data-next]'); if (nb && !nb.disabled) next(); } });

  if (!get(S.at) || (S.at !== 'done' && !live().includes(get(S.at)))) S.at = 'who';
  render();
  /* preview pill: jump to the screens the client wants to review */
  const pill = document.createElement('div'); pill.className = 'st-demo'; pill.setAttribute('role', 'navigation');
  pill.innerHTML = `<span>Preview</span>${[['Questions', '?'], ['Review (sample)', '?demo=review'], ['Thank you', '?demo=done']].map(([t, q]) => `<a href="consult.html${q === '?' ? '' : q}" class="${(location.search || '?') === q ? 'on' : ''}">${t}</a>`).join('')}`;
  document.body.appendChild(pill);
})();
