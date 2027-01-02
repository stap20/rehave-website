/* Rehave home hero: 3 products, each with its nature ingredient, loop in the hero (index.html #hl-hero).
   Chosen: D "Twist" (reverse intro into the centre, then the intro for the next product) at Calm speed (6 s per product).
   lab/hero-loop.html (build-hero.py) is the comparison page: only there ?t=a|b|c|d|e and ?s=normal switch the style, with a preview bar.
   Before launch: edit LOOP below (swap the placeholder splash .svg for real transparent .webp photos). */
(function () {
  const hero = document.getElementById('hl-hero');
  if (!hero || !window.gsap) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const P = (window.Rehave && window.Rehave.P) || {};
  const Z = 'assets/img/z/', PI = 'assets/img/p/';

  /* ===================== edit here before launch ===================== */
  const LOOP = [
    { id: 'cream', short: 'Cream', name: 'Caffiplus Hair Cream', ing: 'Avocado', img: Z + 'rehave-jar.webp', w: 1,
      splash: Z + 'hero-splash-avocado.webp', tint: '#d3eab9', drop: '#9cc46a',
      stat: ['97%', 'felt softer after<br>the very first use'], shop: 'Shop the cream',
      pills: null }, // null = keep the 4 pills already in the page (Caffeine, Avocado oil, Shea butter, ...)
    { id: 'lotion', short: 'Lotion', name: 'Anti Hair-Loss Lotion', ing: 'Rosemary', img: PI + 'caf-lotion.webp', w: 0.36,
      splash: Z + 'hero-splash-rosemary.svg', tint: '#c3e2c8', drop: '#5f9a5c',
      stat: ['4 wks', 'less hair on the brush<br>with regular use'], shop: 'Shop the lotion',
      pills: [['Caffeine', 'Wakes up the roots'], ['Saw palmetto', 'Calms hair fall'], ['Zero alcohol', 'Never stings or dries'], ['Water-light', 'Absorbs in seconds']] },
    { id: 'candy-cream', short: 'Curls', name: 'Candy Moisturizing Cream', ing: 'Coconut', img: PI + 'candy-cream.webp', w: 0.9,
      splash: Z + 'hero-splash-coconut.svg', tint: '#f7d9e4', drop: '#fff6ea',
      stat: ['Day 1', 'soft, defined curls<br>from the first use'], shop: 'Shop the curl cream',
      pills: [['Shea butter', 'Soft, bouncy curls'], ['Argan oil', 'Shine without grease'], ['No crunch', 'Soft, light definition'], ['Gentle', 'Made for kids & curls']] },
  ];
  /* =================================================================== */

  const TEST = /hero-loop\.html$/.test(location.pathname);
  const Q = new URLSearchParams(TEST ? location.search : '');
  const STYLES = [['a', 'Burst', 'Ingredient burst'], ['b', 'Orbit', 'Orbit carousel'], ['c', 'Pour', 'Pour / drop'], ['d', 'Twist', 'Twist out → intro in'], ['e', 'Wipe', 'Liquid wipe']];
  const MODE = STYLES.some(([k]) => k === Q.get('t')) ? Q.get('t') : 'd';
  const CALM = Q.get('s') !== 'normal', DUR = CALM ? 6 : 4.5;
  const N = LOOP.length;
  const mob = matchMedia('(max-width: 809px)').matches, VW = innerWidth, VH = innerHeight;
  const slug = (p) => (P[p.id] && P[p.id].slug) || p.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  /* ---------- build the scenes, dots, preview switcher ---------- */
  $('#hl-scenes').innerHTML = LOOP.map((p, k) => `<div class="hl-scene" data-k="${k}"><div class="hl-splash"><img src="${p.splash}" alt="" aria-hidden="true"></div>`
    + `<div class="hl-core" style="--w:${p.w}"><img src="${p.img}" alt="${p.name}"></div></div>`).join('');
  const S = $$('.hl-scene').map((el) => ({ el, sp: $('.hl-splash', el), co: $('.hl-core', el) }));
  // centre with GSAP percents (stay relative to the element even before the image has loaded)
  S.forEach((s) => gsap.set([s.sp, s.co], { xPercent: -50, yPercent: -50, x: 0, y: 0 }));
  const dotsEl = $('#hl-dots');
  dotsEl.innerHTML = LOOP.map((p, k) => `<button class="hl-dot" role="tab" aria-selected="false" aria-label="${p.name}" data-k="${k}" tabindex="-1">`
    + `<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="bg" cx="12" cy="12" r="9"/><circle class="fg" cx="12" cy="12" r="9"/><circle class="th" cx="12" cy="12" r="3.2"/></svg><span>${p.short}</span></button>`).join('');
  const dots = $$('.hl-dot', dotsEl), RING = 2 * Math.PI * 9;
  dots.forEach((d) => { $('.fg', d).style.strokeDasharray = RING; $('.fg', d).style.strokeDashoffset = RING; });
  const demo = document.createElement('nav');
  demo.className = 'hl-demo'; demo.setAttribute('aria-label', 'Preview hero styles');
  const url = (t, s) => `?t=${t}${s ? '' : '&s=normal'}`; // calm is the default
  demo.innerHTML = `<span>Hero</span>${STYLES.map(([k, t, full]) => `<a href="${url(k, CALM)}" title="${full}" class="${k === MODE ? 'on' : ''}">${k.toUpperCase()} · ${t}</a>`).join('')}`
    + `<i></i><a href="${url(MODE, false)}" class="${CALM ? '' : 'on'}">Normal</a><a href="${url(MODE, true)}" class="${CALM ? 'on' : ''}">Calm</a>`;
  if (TEST) document.body.appendChild(demo);

  /* ---------- pills: same layout maths as the current hero (mix.js) ---------- */
  const pills = $$('#hl-ings .j-ing');
  const DEF = pills.map((el) => [$('b', el).textContent, $('small', el).textContent]);
  const RX = mob ? VW * 0.27 : Math.min(VW * 0.3, 460), RY = Math.max(VH, 620) * (mob ? 0.17 : VH < 1000 ? 0.16 : 0.2); // phone: a bit tighter than today so the stat + shop row fit below
  const IS = 1;
  /* v120 phones: 4 versions to compare (?h=a|b|c|d) and 2 titles for small phones (?t=1|2).
     a = all 4 cards around the product, b = 2 cards then the other 2, c = one swipe row, d = small tags that open on tap */
  const HQ = new URLSearchParams(location.search), pick = (k, all) => (all.includes(HQ.get(k)) ? HQ.get(k) : all[0]);
  const HV = mob ? pick('h', ['a', 'b', 'c', 'd']) : '', TV = pick('t', ['1', '2']);
  const ings = $('#hl-ings'), stage = $('.j-stage', hero), L = {};
  if (mob) hero.classList.add('h-' + HV, 't-' + TV);
  // rows and product centre come from the free space between the title and the stat pill
  const layout = () => {
    if (!mob) return;
    const h = $('#j-secret-t'), top = h.offsetTop + h.offsetHeight, end = $('#hl-stat').offsetTop, ph = pills[0].offsetHeight, half = ph / 2 + (HV === 'd' ? 18 : 12); // d: room for an open tag
    L.w = stage.clientWidth;
    let space; // height the product may use
    if (HV === 'c') {
      ings.style.top = `${end - 10 - ings.offsetHeight}px`;
      L.cy = (top + end - ings.offsetHeight) / 2; space = end - ings.offsetHeight - top - 30;
    } else if (HV === 'b') {
      L.y0 = top + half; const a = L.y0 + ph / 2 - 6, b = end - 14;
      L.cy = (a + b) / 2; space = b - a;
    } else {
      const ry = Math.min((end - top) / 2 - half, Math.max(150, VH * 0.17));
      L.cy = (top + end) / 2; L.ry = ry; space = 2 * ry - ph + 12;
    }
    stage.style.setProperty('--cy', `${Math.round(L.cy)}px`);
    S.forEach((s, k) => s.co.style.setProperty('--mh', `${Math.round(space + (LOOP[k].w < 0.5 && HV !== 'c' ? 34 : 0))}px`)); // the slim bottle may reach between the cards
  };
  const mpos = (el) => {
    if (HV === 'c') return { x: 0, y: 0 };
    return { x: +el.dataset.x * Math.min(L.w * 0.27, L.w / 2 - 8 - el.offsetWidth / 2), y: HV === 'b' ? L.y0 - L.cy : +el.dataset.y * L.ry };
  };
  let half = 0; // version b: which pair is on screen
  const op = (j) => (HV === 'b' && (j < 2 ? 0 : 1) !== half ? 0 : 1);
  const swapPair = () => {
    half = 1;
    gsap.to(pills.slice(0, 2), { opacity: 0, scale: 0.7, duration: 0.35, ease: 'power2.in', stagger: 0.06 });
    gsap.fromTo(pills.slice(2), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: IS, duration: 0.6, ease: 'back.out(1.5)', stagger: 0.1, delay: 0.35 });
  };
  const PK = MODE === 'b' && !mob ? 1.28 : 1; // orbit: pills sit a little wider so the side products stay clear
  const pos = (el, k = 1) => (mob ? mpos(el) : { x: +el.dataset.x * RX * k * PK, y: +el.dataset.y * RY * k });
  const setPills = (n) => pills.forEach((el, j) => { const t = (LOOP[n].pills || DEF)[j] || DEF[j]; $('b', el).textContent = t[0]; $('small', el).textContent = t[1]; });

  /* ---------- copy: kicker, stat, shop button, tint ---------- */
  const kick = $('#hl-k'), stat = $('#hl-stat'), shop = $('#hl-shop'), tint = $('.hl-tint');
  const setCopy = (n) => {
    const p = LOOP[n];
    kick.textContent = `${p.name} · ${p.ing}`;
    $('b', stat).textContent = p.stat[0]; $('span', stat).innerHTML = p.stat[1];
    $('span', shop).textContent = p.shop; shop.href = `product.html?p=${slug(p)}`;
  };
  // the stat's number counts up from 0 every time it appears (97%, 4 wks, Day 1), like the original hero's counter
  const countUp = () => {
    const b = $('b', stat), txt = LOOP[i].stat[0], m = txt.match(/\d+/);
    if (!m) return gsap.timeline();
    const o = { v: 0 }, end = +m[0], put = () => { b.textContent = txt.replace(m[0], Math.round(o.v)); };
    put();
    return gsap.to(o, { v: end, duration: Math.min(1.3, 0.5 + end * 0.01), ease: 'power2.out', onUpdate: put });
  };
  const setDots = (n) => dots.forEach((d, k) => { d.setAttribute('aria-selected', k === n); d.tabIndex = k === n ? 0 : -1; if (k !== n) $('.fg', d).style.strokeDashoffset = RING; });

  /* ---------- orbit placement (style B) ---------- */
  const OR = mob ? VW * 0.3 : Math.min(VW * 0.26, 400), OY = VH * 0.1, ob = { a: 0 };
  const orbit = (a) => S.forEach((s, k) => {
    const ang = ((k - a) * 2 * Math.PI) / N, depth = Math.cos(ang), t = (depth + 1) / 2;
    gsap.set(s.co, { x: Math.sin(ang) * OR, y: -(1 - depth) * OY, scale: 0.4 + 0.6 * t ** 1.6, opacity: 0.45 + 0.55 * t });
    gsap.set(s.sp, { opacity: Math.max(0, (depth - 0.55) / 0.45), scale: 0.92 * (0.55 + 0.45 * t) });
    s.el.style.zIndex = Math.round(depth * 10) + 10;
  });

  /* ---------- the five hand-overs: (timeline, from, to) ---------- */
  const SWAP = { a: 0.55, b: 0.6, c: 1.25, d: 1.05, e: 0.7 }[MODE]; // when the copy / pills change inside each timeline
  const drop = $('.hl-drop'), wave = $('.hl-wave');
  gsap.set(wave, { xPercent: -100, visibility: 'visible' }); // v111: CSS keeps it hidden until here (it flashed green over the hero on load)
  const T = {
    a(tl, f, n) { // ingredient burst
      const F = S[f], X = S[n];
      tl.to(F.sp, { scale: 1.55, opacity: 0, filter: 'blur(14px)', duration: 0.9, ease: 'power2.in' }, 0)
        .to(F.co, { y: 140, scale: 0.8, opacity: 0, duration: 0.6, ease: 'power2.in' }, 0)
        .fromTo(X.sp, { scale: 0.2, rotation: -40, opacity: 0, filter: 'blur(0px)' }, { scale: 0.92, rotation: 10, opacity: 1, duration: 1.4, ease: 'expo.out' }, 0.55)
        .fromTo(X.co, { y: 160, scale: 0.6, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 1, ease: 'back.out(1.6)' }, 0.65)
        .set(F.co, { y: 0, scale: 1 }).set(F.sp, { filter: 'blur(0px)', scale: 0.92 });
    },
    b(tl, f, n) { // orbit carousel: always turns forward
      const d = (n - f + N) % N;
      tl.to(ob, { a: ob.a + d, duration: 1.1 + 0.35 * d, ease: 'power3.inOut', onUpdate: () => orbit(ob.a) }, 0);
    },
    c(tl, f, n) { // pour / drop
      const F = S[f], X = S[n], st = hero.getBoundingClientRect(), cr = F.co.getBoundingClientRect();
      const land = cr.top - st.top + cr.height * 0.08 - 46;
      tl.set(drop, { '--hl-d': LOOP[n].drop, y: -60, scaleX: 1, scaleY: 1, opacity: 1 }, 0)
        .to(drop, { y: land, duration: 0.6, ease: 'power2.in' }, 0)
        .to(drop, { scaleX: 1.8, scaleY: 0.3, opacity: 0, duration: 0.18, ease: 'power1.out' }, 0.6)
        .to(F.co, { scaleY: 0.9, scaleX: 1.07, transformOrigin: '50% 100%', duration: 0.14, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.6)
        .to(F.co, { x: -VW * 0.6, rotation: -14, opacity: 0, duration: 0.7, ease: 'power3.in' }, 0.95)
        .to(F.sp, { x: -VW * 0.3, opacity: 0, duration: 0.7, ease: 'power2.in' }, 0.95)
        .fromTo(X.co, { x: VW * 0.6, rotation: 14, opacity: 0 }, { x: 0, rotation: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, 1.4)
        .fromTo(X.sp, { x: VW * 0.3, opacity: 0, scale: 0.8, rotation: -10 }, { x: 0, opacity: 1, scale: 0.92, rotation: 10, duration: 1.1, ease: 'power3.out' }, 1.4)
        .set(F.co, { x: 0, rotation: 0 }).set(F.sp, { x: 0, rotation: 10 });
    },
    d(tl, f, n) { // twist: the page-load intro played backwards into the centre, then the intro again for the next product
      const F = S[f], X = S[n];
      tl.to(F.sp, { scale: 0.2, rotation: '-=200', opacity: 0, duration: 0.85, ease: 'power3.in' }, 0.1)
        .to(F.co, { scale: 0.2, rotation: '+=180', opacity: 0, duration: 0.75, ease: 'back.in(1.4)' }, 0.25)
        .fromTo(X.co, { scale: 0.4, opacity: 0, rotation: -90 }, { scale: 1, opacity: 1, rotation: 0, duration: 1.1, ease: 'back.out(1.6)' }, SWAP)
        .fromTo(X.sp, { scale: 0.2, opacity: 0, rotation: -20 }, { scale: 0.92, opacity: 1, rotation: 10, duration: 1.4, ease: 'expo.out' }, SWAP + 0.4)
        .set(F.co, { scale: 1, rotation: 0 }).set(F.sp, { scale: 0.92, rotation: 10 });
    },
    e(tl, f, n) { // liquid wipe in the next ingredient's colour
      const F = S[f], X = S[n];
      tl.fromTo(wave, { xPercent: -100 }, { xPercent: -18.75, duration: 0.7, ease: 'power2.in' }, 0)
        .set([F.sp, F.co], { opacity: 0 }, 0.7).set(X.sp, { opacity: 1, scale: 0.92 }, 0.7).set(X.co, { opacity: 1 }, 0.7)
        .to(wave, { xPercent: 100, duration: 0.95, ease: 'power2.out' }, 0.75)
        .fromTo(X.co, { scale: 0.85 }, { scale: 1, duration: 0.9, ease: 'back.out(1.5)' }, 0.75)
        .fromTo(X.sp, { rotation: -25 }, { rotation: 10, duration: 1.3, ease: 'expo.out' }, 0.75);
    },
  };

  /* ---------- loop engine ---------- */
  let i = 0, busy = false, timer = null;
  const prog = { v: 0 }, why = new Set();
  const ring = () => { $('.fg', dots[i]).style.strokeDashoffset = RING * (1 - prog.v); };
  const startTimer = () => {
    if (timer) timer.kill();
    prog.v = 0; ring();
    timer = gsap.to(prog, { v: 1, duration: DUR, ease: 'none', onUpdate: () => { ring(); if (HV === 'b' && !half && prog.v >= 0.5) swapPair(); }, onComplete: () => go((i + 1) % N) });
    if (why.size) timer.pause();
  };
  const hold = (k, on) => {
    if (on) why.add(k); else why.delete(k);
    hero.classList.toggle('is-paused', why.size > 0);
    if (timer && !busy) why.size ? timer.pause() : timer.resume();
  };
  const AMP = mob ? 5 : 8;
  const drift = () => HV !== 'c' && pills.forEach((el, j) => gsap.to(el, { y: pos(el).y + (j % 2 ? AMP : -AMP), duration: 2.4 + j * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
  // version d: a tag opens its benefit line on tap; the loop waits while it is open
  let openTag = null, tagT = null;
  const fit = (el) => gsap.to(el, { x: pos(el).x, duration: 0.3, ease: 'power2.out' });
  function closeTag() {
    clearTimeout(tagT);
    if (!openTag) return;
    const el = openTag; openTag = null;
    el.classList.remove('on'); el.setAttribute('aria-expanded', 'false'); if (!busy) fit(el);
    hold('tag', false);
  }
  if (HV === 'd') {
    pills.forEach((el) => {
      el.setAttribute('role', 'button'); el.tabIndex = 0; el.setAttribute('aria-expanded', 'false');
      const tap = () => {
        if (busy) return;
        const was = openTag === el; closeTag(); if (was) return;
        openTag = el; el.classList.add('on'); el.setAttribute('aria-expanded', 'true'); fit(el);
        hold('tag', true); tagT = setTimeout(closeTag, 5000);
      };
      el.addEventListener('click', tap);
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } });
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('#hl-ings .j-ing')) closeTag(); });
  }
  // version c: the loop waits while the row is being swiped
  if (HV === 'c') {
    let t = null;
    ings.addEventListener('touchstart', () => { clearTimeout(t); hold('row', true); }, { passive: true });
    ['touchend', 'touchcancel'].forEach((ev) => ings.addEventListener(ev, () => { clearTimeout(t); t = setTimeout(() => hold('row', false), 2500); }, { passive: true }));
  }
  function go(n) {
    if (busy || n === i) return;
    busy = true;
    if (timer) timer.kill();
    const f = i; i = n;
    setDots(n); prog.v = 0; ring();
    closeTag();
    gsap.killTweensOf(pills);
    const tl = gsap.timeline({ onComplete: () => { busy = false; drift(); startTimer(); } });
    T[MODE](tl, f, n);
    if (MODE === 'd') { // reverse intro: pills pull into the centre, copy fades; then the intro brings everything back
      tl.to(pills, { x: 0, y: 0, scale: 0.2, opacity: 0, duration: 0.55, ease: 'power2.in', stagger: { each: 0.08, from: 'end' } }, 0)
        .to([kick, stat], { opacity: 0, y: 10, duration: 0.35, ease: 'power2.in' }, 0.1)
        .add(() => { half = 0; setPills(n); setCopy(n); layout(); ings.scrollLeft = 0; gsap.set(pills, { x: 0, y: 0, scale: 0.2 }); gsap.set(stat, { y: 30 }); }, SWAP)
        .to(tint, { '--hl-c': LOOP[n].tint, duration: 1.2, ease: 'sine.inOut' }, SWAP - 0.4)
        .to(kick, { opacity: 0.8, y: 0, duration: 0.6, ease: 'power3.out' }, SWAP)
        .to(pills, { x: (j, el) => pos(el).x, y: (j, el) => pos(el).y, scale: IS, opacity: op, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.14 }, SWAP + 0.8)
        .to(stat, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, SWAP + 1.2)
        .add(() => countUp(), SWAP + 1.2);
      return;
    }
    // pills scatter out, swap, fly back; copy fades and swaps at the same moment
    tl.to(pills, { x: (j, el) => pos(el, 1.6).x, y: (j, el) => pos(el, 1.6).y, scale: IS * 0.6, opacity: 0, duration: 0.4, ease: 'power2.in', stagger: 0.04 }, Math.max(0, SWAP - 0.45))
      .to([kick, stat], { opacity: 0, y: 10, duration: 0.3, ease: 'power2.in' }, Math.max(0, SWAP - 0.3))
      .add(() => { setPills(n); setCopy(n); gsap.set(pills, { x: 0, y: 0, scale: 0.2 }); }, SWAP)
      .to(tint, { '--hl-c': LOOP[n].tint, duration: 1.2, ease: 'sine.inOut' }, Math.max(0, SWAP - 0.4))
      .to(kick, { opacity: 0.8, y: 0, duration: 0.5, ease: 'power3.out' }, SWAP + 0.05)
      .to(stat, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, SWAP + 0.15)
      .add(() => countUp(), SWAP + 0.15)
      .to(pills, { x: (j, el) => pos(el).x, y: (j, el) => pos(el).y, scale: IS, opacity: 1, duration: 0.8, ease: 'back.out(1.5)', stagger: 0.09 }, SWAP + 0.35);
  }

  /* ---------- controls: dots, keyboard, swipe, hover / focus / hidden tab pause ---------- */
  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  dotsEl.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const n = (i + (e.key === 'ArrowRight' ? 1 : N - 1)) % N;
    go(n); dots[n].focus();
  });
  let tx = null;
  hero.addEventListener('touchstart', (e) => { tx = HV === 'c' && e.target.closest('#hl-ings') ? null : e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) go((i + (dx < 0 ? 1 : N - 1)) % N);
  }, { passive: true });
  [...S.map((s) => s.co), $('.hl-ctl')].forEach((el) => {
    el.addEventListener('mouseenter', () => hold('hover', true));
    el.addEventListener('mouseleave', () => hold('hover', false));
  });
  hero.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) hold('focus', true); }); // keyboard focus only: a mouse click on a dot must not stop the loop
  hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) hold('focus', false); });
  document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));

  /* ---------- idle: products float, splashes turn (inner images, so the hand-overs never fight them) ---------- */
  S.forEach((s, k) => {
    gsap.to($('img', s.sp), { rotation: 360, duration: 90, ease: 'none', repeat: -1 });
    gsap.to($('img', s.co), { y: -12, rotation: -3, duration: 3 + k * 0.3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });

  /* ---------- intro (same feel as today's hero), then the loop starts ---------- */
  const h1 = $('#j-secret-t'), H1 = h1.innerHTML;
  [...h1.childNodes].forEach((nd) => {
    if (nd.nodeType === 3) {
      const fr = document.createDocumentFragment();
      nd.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) fr.appendChild(document.createTextNode(w)); else { const sp = document.createElement('span'); sp.className = 'ch'; sp.textContent = w; fr.appendChild(sp); } });
      nd.replaceWith(fr);
    } else nd.classList.add('ch');
  });
  const words = $$('.ch', h1);
  setPills(0); setCopy(0); setDots(0);
  gsap.set(tint, { '--hl-c': LOOP[0].tint });
  gsap.set(words, { yPercent: 110, opacity: 0, rotation: 6 });
  layout();
  gsap.set(pills, { xPercent: HV === 'c' ? 0 : -50, yPercent: HV === 'c' ? 0 : -50, x: 0, y: 0, scale: 0.2, opacity: 0 });
  S.forEach((s) => { gsap.set(s.sp, { opacity: 0, scale: 0.92, rotation: 10 }); gsap.set(s.co, { opacity: 0 }); });
  const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' }, onComplete: () => { drift(); startTimer(); } })
    .fromTo(kick, { opacity: 0, y: 12 }, { opacity: 0.8, y: 0, duration: 0.6 })
    .to(words, { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.08, duration: 0.9 }, 0.1);
  if (MODE === 'b') {
    orbit(0);
    const cores = S.map((s) => s.co);
    intro.from(cores, { scale: 0.2, opacity: 0, duration: 1.1, ease: 'back.out(1.6)', stagger: 0.12 }, 0.45)
      .fromTo(S[0].sp, { scale: 0.2, opacity: 0, rotation: -20 }, { scale: 0.92, opacity: 1, rotation: 10, duration: 1.4, ease: 'expo.out' }, 1.1);
  } else {
    intro.fromTo(S[0].co, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'back.out(1.6)' }, 0.45)
      .fromTo(S[0].sp, { scale: 0.2, opacity: 0, rotation: -20 }, { scale: 0.92, opacity: 1, rotation: 10, duration: 1.4, ease: 'expo.out' }, 1.1);
  }
  intro.to(pills, { x: (j, el) => pos(el).x, y: (j, el) => pos(el).y, scale: IS, opacity: op, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.14 }, 1.45)
    .fromTo(stat, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, 2.2)
    .add(() => countUp(), 2.2)
    .fromTo('.hl-ctl', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, 2.35)
    .fromTo('#hl-hero .j-hint', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2.8);

  // preload every loop image so no hand-over waits on the network, start once the first scene is ready
  LOOP.forEach((p) => { [p.img, p.splash].forEach((src) => { const im = new Image(); im.src = src; }); });
  let started = false;
  const start = () => { if (started) return; started = true; layout(); requestAnimationFrame(() => intro.play()); };
  const replace = () => { layout(); if (started && !busy && intro.progress() === 1) { gsap.killTweensOf(pills, 'x,y'); pills.forEach((el) => gsap.set(el, pos(el))); drift(); } };
  if (mob) {
    if (document.fonts) document.fonts.ready.then(replace); // the title may wrap differently once its font is in
    addEventListener('resize', () => { if (stage.clientWidth !== L.w) replace(); });
  }
  Promise.all([...$$('img', S[0].el).map((im) => (im.decode ? im.decode() : Promise.resolve()).catch(() => {})), mob && document.fonts ? document.fonts.ready : 0]).then(start);
  setTimeout(start, 1200);

  /* ---------- Preview tab (phones, until a version is chosen) ---------- */
  if (mob && !TEST) {
    const small = VW < 386;
    const bar = document.createElement('div');
    bar.className = 'st-demo'; bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', 'Preview states');
    bar.innerHTML = `<span>Preview</span>${[['a', 'A: all 4 around'], ['b', 'B: 2 that swap'], ['c', 'C: swipe row'], ['d', 'D: small tags']].map(([h, t]) => `<a href="${location.pathname}?h=${h}&t=${TV}" class="${h === HV ? 'on' : ''}">${t}</a>`).join('')}`
      + (small ? [['1', 'Title: one line'], ['2', 'Title: two lines']].map(([t, x]) => `<a href="${location.pathname}?h=${HV}&t=${t}" class="${t === TV ? 'on' : ''}">${x}</a>`).join('') : '<a href="#" data-tt>Compare titles</a>');
    document.body.appendChild(bar);
    const tt = $('[data-tt]', bar);
    if (tt) tt.addEventListener('click', (e) => {
      e.preventDefault(); bar.classList.remove('on');
      const d = document.createElement('dialog');
      d.className = 'hl-tt';
      d.innerHTML = `<p>On small phones (360 px)</p><div><small>Title: one line</small><h2 class="t1">${H1}</h2></div><div><small>Title: two lines</small><h2>${H1}</h2></div><button type="button">Close</button>`;
      document.body.appendChild(d); d.showModal();
      $('button', d).addEventListener('click', () => d.close()); d.addEventListener('close', () => d.remove());
    });
  }
  window.RehaveHeroLoop = { go, get i() { return i; }, get busy() { return busy; }, LOOP, MODE };
})();
