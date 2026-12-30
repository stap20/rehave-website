/* Rehave "Mix": Classic base + Journey "The secret is inside" hero + Petal Store podium, tabbed rail and flash deal.
   Cart lives in shop.js (window.Rehave); this file writes the same 'rehave-cart' key and asks shop.js to re-render. */
(function () {
  if (!window.gsap || !window.ScrollTrigger) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Z = 'assets/img/z/', S = 'assets/img/shop/', PH = S + 'studio/';
  const LE = (n) => 'LE ' + Math.round(n).toLocaleString('en-US');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mob = matchMedia('(max-width: 809px)').matches;
  const hasFlip = typeof Flip !== 'undefined';
  gsap.registerPlugin(ScrollTrigger); if (hasFlip) gsap.registerPlugin(Flip);
  const VW = innerWidth, VH = innerHeight;

  /* ================= HERO: the secret is inside (from journey.js chapter 3) ================= */
  const splitWords = (el) => {
    [...el.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
          const s = document.createElement('span'); s.className = 'ch'; s.textContent = w; f.appendChild(s);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') n.classList.add('ch');
    });
    return $$('.ch', el);
  };
  /* pages in a subfolder use <base href="../">, which would send "#x" links to the site root: keep them on this page */
  if (document.querySelector('base[href]')) document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented) return;
    e.preventDefault();
    const id = a.getAttribute('href').slice(1), t = id && document.getElementById(id);
    if (t) { t.scrollIntoView({ behavior: 'smooth' }); history.replaceState(null, '', '#' + id); }
  });
  const hero = $('#j-secret');
  if (hero) {
    if ('scrollRestoration' in history && !location.hash) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }
    const sw = splitWords($('#j-secret-t'));
    const ings = $$('.j-ing', hero);
    const RX = mob ? VW * 0.27 : Math.min(VW * 0.3, 460), RY = Math.max(VH, 620) * (!mob && VH < 1000 ? 0.16 : 0.2);
    const IS = mob ? (VW < 380 ? 0.8 : 0.88) : 1; // pill scale: smaller on narrow phones so the top pair never touch
    const cnt = $('[data-jcount]', hero), co = { v: 0 };
    const N = +cnt.dataset.jcount;
    const pos = (el, k = 1) => ({ x: +el.dataset.x * RX * k, y: +el.dataset.y * RY * k });
    // idle loop once the intro has landed: jar floats, pills drift, splash turns slowly
    const idle = () => {
      gsap.to('#j-core img', { y: -12, rotation: -3, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to('#j-splash', { rotation: '+=360', duration: 90, ease: 'none', repeat: -1 });
      ings.forEach((el, i) => gsap.to(el, { y: pos(el).y + (i % 2 ? 8 : -8), duration: 2.4 + i * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }));
    };
    // hide everything before the first paint so nothing flashes, then play the whole scene on load (no scroll needed)
    gsap.set(sw, { yPercent: 110, opacity: 0, rotation: 6 });
    gsap.set('#j-core', { scale: 0.4, opacity: 0 });
    gsap.set(ings, { xPercent: -50, yPercent: -50, x: 0, y: 0, scale: 0.2, opacity: 0 }); // explicit centring: GSAP could read the first pill's CSS translate as 0%
    if (false) { // always animate, like zestia.js: the OS 'animation effects off' / 'remove animations' setting froze the hero
      gsap.set('#j-k3', { opacity: 0.8 }); gsap.set(sw, { yPercent: 0, opacity: 1, rotation: 0 }); gsap.set('#j-core', { scale: 1, opacity: 1 });
      gsap.set('#j-splash', { scale: 0.92, opacity: 1, rotation: 10 }); ings.forEach((el) => gsap.set(el, { ...pos(el), scale: IS, opacity: 1 }));
      gsap.set(['#j-stat', '.j-hint'], { opacity: 1 }); cnt.textContent = N;
    } else {
      const intro = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' }, onComplete: idle })
        .fromTo('#j-k3', { opacity: 0, y: 12 }, { opacity: 0.8, y: 0, duration: 0.6 })
        .to(sw, { yPercent: 0, opacity: 1, rotation: 0, stagger: 0.08, duration: 0.9 }, 0.1)
        .to('#j-core', { scale: 1, opacity: 1, duration: 1.1, ease: 'back.out(1.6)' }, 0.45)
        .fromTo('#j-splash', { scale: 0.2, opacity: 0, rotation: -20 }, { scale: 0.92, opacity: 1, rotation: 10, duration: 1.4, ease: 'expo.out' }, 1.1)
        .to(ings, { x: (i, el) => pos(el).x, y: (i, el) => pos(el).y, scale: IS, opacity: 1, duration: 0.9, ease: 'back.out(1.5)', stagger: 0.14 }, 1.45)
        .fromTo('#j-stat', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, 2.2)
        .to(co, { v: N, duration: 1.3, ease: 'power2.out', onUpdate: () => (cnt.textContent = Math.round(co.v)) }, 2.2)
        .fromTo('.j-hint', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 2.8);
      // start as soon as the hero's own images (jar + splash) are ready, not after every image on the page
      let started = false;
      const go = () => { if (started) return; started = true; requestAnimationFrame(() => intro.play()); };
      const heroImgs = $$('#j-splash, #j-core img', hero);
      Promise.all(heroImgs.map((im) => (im.decode ? im.decode() : Promise.resolve()).catch(() => {}))).then(go);
      setTimeout(go, 1200); // a slow network must not hold the hero back
    }
  }

  /* ================= SHOP: petal cards, podium, rail, flash deal (from store.js) ================= */
  const R = window.Rehave;
  if (!R) return;
  const P = R.P, PRODUCTS = Object.values(P);
  const off = (p) => Math.round((1 - p.price / p.old) * 100);
  const cut = (p) => p.img || p.imgs[1] || p.imgs[0];
  const ALT = { cream: 'cream-open-b' };
  const ING = {
    cream: ['Avocado oil', 'Shea butter', 'Vitamin E'], leavein: ['Keratin', 'Sweet almond oil', 'Wheat protein'],
    dandruff: ['Tea tree oil', 'Peppermint oil', 'Sulfate free'],
    'candy-shampoo': ['Argan oil', 'Honey', 'Sulfate free'], 'candy-conditioner': ['Argan oil', 'Shea butter'],
    'candy-cream': ['Shea butter', 'Argan oil'], 'candy-mask': ['Shea butter', 'Argan oil', 'Honey'],
    mask: ['Keratin', 'Shea butter', 'Argan oil'], lotion: ['Caffeine', 'Saw palmetto', '0% alcohol'],
    shampoo: ['Keratin', 'Vitamin B5', 'Sulfate free'], conditioner: ['Keratin', 'Argan oil', 'Silicone free'],
    duo: ['Cream', 'Mask', 'Free gift'], wash: ['Shampoo', 'Lotion', 'Conditioner'], set: ['5 pieces', 'Full routine'], candy: ['Shampoo', 'Cream', 'Mask'],
  };
  /* one-line benefit per ingredient, shown as rows on the Look inside card back */
  const BENEFIT = { 'Avocado oil': 'Deep moisture', 'Shea butter': 'Softens and seals', 'Vitamin E': 'Protects and adds shine', Keratin: 'Rebuilds strength', 'Argan oil': 'Smooth, frizz-free hair', Caffeine: 'Wakes up the roots', 'Saw palmetto': 'Helps reduce hair fall', '0% alcohol': 'Gentle on the scalp', 'Vitamin B5': 'Fuller-looking hair', 'Sulfate free': 'Mild daily cleanse', 'Silicone free': 'No build-up', 'Tea tree oil': 'Fights dandruff', 'Peppermint oil': 'Fresh, cool scalp', Honey: 'Locks in moisture', 'Sweet almond oil': 'Smooth, light shine', 'Wheat protein': 'Strengthens strands' };
  const DESC = { mask: 'A weekly deep treatment with keratin, shea butter and argan oil to strengthen and smooth from root to tip.' };
  const G = { soft: 'linear-gradient(160deg,#f4ecfa,#d9c1ec)', repair: 'linear-gradient(160deg,#f8eef4,#e3c2d9)', scalp: 'linear-gradient(160deg,#eef0fa,#c6c8ee)', wash: 'linear-gradient(160deg,#f1ebfb,#cbb8ef)', ritual: 'linear-gradient(160deg,#ecdff7,#b896d0)', fresh: 'linear-gradient(160deg,#fbeff5,#e7c9e0)', curly: 'linear-gradient(160deg,#fdeef5,#f0c3dc)', mint: 'linear-gradient(160deg,#eef7f3,#bfe2d4)' };
  const GRAD = { cream: G.soft, leavein: G.fresh, mask: G.repair, lotion: G.scalp, dandruff: G.mint, shampoo: G.wash, conditioner: G.fresh, 'candy-shampoo': G.curly, 'candy-conditioner': G.curly, 'candy-cream': G.curly, 'candy-mask': G.curly, duo: G.repair, wash: G.wash, set: G.ritual, candy: G.curly };
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>';
  const BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H7.7A1.5 1.5 0 0 1 6.2 19z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>';

  /* ---------- cart: same key as shop.js, which owns the drawer, count and gift meter ---------- */
  const getCart = () => store.get('rehave-cart', []);
  const qtyOf = (id) => (getCart().find((l) => l.k === R.vKey(id)) || {}).q || 0;
  function write(cart, bump) { store.set('rehave-cart', cart); R.sync(bump); }
  let tT;
  function toast(l) {
    const t = $('#toast'); t.innerHTML = `<img src="${l.img}" alt="">Added to your bag <span style="color:#d9bfea">${l.v ? l.s + ' · ' : ''}${LE(l.p)}</span>`;
    t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2200);
  }
  function fly(src) {
    const a = src.getBoundingClientRect(), b = $('#cart-btn').getBoundingClientRect();
    if (!a.width || !b.width) return;
    const im = document.createElement('img'); im.src = src.currentSrc || src.src; im.className = 'fly';
    Object.assign(im.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', borderRadius: '24px', objectFit: 'cover' });
    document.body.appendChild(im);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    gsap.timeline({ onComplete: () => im.remove() })
      .to(im, { x: dx, duration: 0.8, ease: 'power2.inOut' }, 0)
      .to(im, { y: dy, duration: 0.8, ease: 'back.in(1.4)' }, 0)
      .to(im, { scale: 0.08, rotation: 25, borderRadius: '50%', duration: 0.8, ease: 'power2.in' }, 0)
      .to(im, { opacity: 0, duration: 0.15 }, 0.65);
  }
  function addProduct(id, src) {
    const p = P[id], cart = getCart(), line = { ...R.lineOf(id), img: cut(p) }, ex = cart.find((l) => l.k === line.k);
    ex ? ex.q++ : cart.push({ ...line, q: 1 });
    write(cart, true); if (src) fly(src); toast(line);
  }
  function stepQty(id, d, src) {
    if (d > 0) return addProduct(id, src);
    let cart = getCart(); const k = R.vKey(id), l = cart.find((x) => x.k === k); if (!l) return;
    l.q += d; if (l.q <= 0) cart = cart.filter((x) => x !== l);
    write(cart);
  }

  /* ---------- wishlist ---------- */
  const wish = new Set(store.get('rehave-wish', []));
  function burst(btn) {
    const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ['#b48ad6', '#e3c2d9', '#7d5a9b', '#d9bfea'];
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('i'); s.className = 'petal'; s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.background = cols[i % 4];
      document.body.appendChild(s);
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4, rr = 34 + Math.random() * 30;
      gsap.fromTo(s, { scale: 0.4, rotation: Math.random() * 180 }, { x: Math.cos(a) * rr, y: Math.sin(a) * rr - 10, rotation: '+=' + (120 + Math.random() * 200), scale: 1, opacity: 0, duration: 0.9, ease: 'power3.out', onComplete: () => s.remove() });
    }
    gsap.fromTo(btn, { scale: 0.6 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1,0.35)', clearProps: 'transform' });
  }
  function toggleWish(id, btn) {
    const on = !wish.has(id); on ? wish.add(id) : wish.delete(id);
    store.set('rehave-wish', [...wish]);
    $$(`[data-wish="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(on)));
    if (on) burst(btn);
    updateSavedTab();
  }

  /* ---------- card markup ---------- */
  const ctaInner = (id) => {
    const q = qtyOf(id);
    return q ? `<div class="pc-step"><button type="button" data-step="-1" aria-label="Remove one">−</button><span>${q}</span><button type="button" data-step="1" aria-label="Add one">+</button></div>`
      : `<button type="button" class="pc-add" data-addp="${id}">${BAG}<span>Add</span></button>`;
  };
  const vx = (p) => (R.VAR[p.id] ? R.vInfo(p.id) : p);
  const vOff = (p) => { const x = vx(p); return Math.round((1 - x.price / x.old) * 100); };
  const vNow = (p) => `data-vnow="${p.id}"`, vOld = (p) => `data-vold="${p.id}"`;
  const cta = (id) => `<div class="pc-cta" data-cta="${id}">${ctaInner(id)}</div>`;
  /* shared card corners: heart top-left, -% + tags top-right (same on every card) */
  const heartBtn = (p) => `<button type="button" class="c-heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${p.name}">${HEART}</button>`;
  const corner = (p) => `${heartBtn(p)}<div class="c-tags"><span class="c-off" data-voff="${p.id}">-${vOff(p)}%</span></div>`;
  /* ingredient tags in the card body (bundles: the main ingredients of their items) */
  const ings = (p) => `<div class="c-ings">${(p.bundle ? [...new Set(BITEMS[p.id].flatMap((i) => ING[i].filter((x) => !/free|alcohol/i.test(x))))].slice(0, 4) : ING[p.id]).map((x) => `<span>${x}</span>`).join('')}</div>`;
  function syncCTAs(silent) {
    $$('[data-cta]').forEach((el) => {
      const q = qtyOf(el.dataset.cta); if (el._q === q) return;
      const was = el._q; el._q = q; el.innerHTML = ctaInner(el.dataset.cta);
      if (!silent && was !== undefined && (!was || !q)) gsap.from(el.firstElementChild, { scale: 0.7, opacity: 0, duration: 0.45, ease: 'back.out(2.2)', clearProps: 'all' });
    });
  }
  document.addEventListener('rehave:cart', () => syncCTAs());
  addEventListener('storage', (e) => { if (e.key === 'rehave-cart') R.sync(); });
  const card = (p) => `
    <article class="pc" data-id="${p.id}" data-flip-id="${p.id}">
      ${p.badges[0] ? `<span class="pc-tag">${p.badges[0]}</span>` : ''}
      <button type="button" class="pc-heart" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${p.name}">${HEART}</button>
      <div class="pc-media" data-qv="${p.id}" role="button" tabindex="0" aria-label="Quick view ${p.name}">
        <img class="pc-a" src="${PH}${p.id}-a.webp" alt="${p.name}" loading="lazy" draggable="false">
        <img class="pc-b" src="${PH}${ALT[p.id] || p.id + '-b'}.webp" alt="" loading="lazy" draggable="false">
        <span class="pc-sheen"></span>
        <div class="pc-ings">${ING[p.id].map((x) => `<span>${x}</span>`).join('')}</div>
        <span class="pc-dots" data-flipimg aria-hidden="true"><i></i><i></i></span>
      </div>
      <div class="pc-body">
        <div class="pc-top"><span class="pc-rate">${STAR}${p.rating.toFixed(1)} <em>(${p.reviews})</em></span><span>${p.size}</span></div>
        <h3 class="pc-name">${p.name}</h3>
        ${p.stock <= 10 ? `<p class="pc-stock"><span class="pc-sbar"><i style="width:${Math.max(8, (p.stock / p.cap) * 100)}%"></i></span>Only ${p.stock} left</p>` : ''}
        <div class="pc-foot">
          <div class="pc-price"><b>${LE(p.price)}</b><span><s>${LE(p.old)}</s><em>-${off(p)}%</em></span></div>
          ${cta(p.id)}
        </div>
      </div>
    </article>`;

  /* ---------- short product descriptions (product page, quick view) ---------- */
  const FDESC = { cream: 'Whipped avocado oil, shea butter and vitamin E. Melts in for soft, frizz-free hair all day.', mask: 'A weekly deep treatment that strengthens and smooths from root to tip.', lotion: 'A light scalp lotion. Zero alcohol, silicone and parabens.', shampoo: 'A sulfate and silicone free cleanse for fuller-looking hair.', conditioner: 'Detangles and seals in moisture. Silicone and paraben free.', duo: 'The cream and the mask together, with a free gift.', wash: 'Your full wash day: shampoo, lotion and conditioner.', set: 'All five pieces for the complete Rehave ritual.', leavein: 'A no-rinse leave-in that detangles, smooths and strengthens.', dandruff: 'Tea tree oil fights dandruff, peppermint leaves the scalp fresh and cool.', 'candy-shampoo': 'A gentle, low-protein wash for curly and kids\' hair.', 'candy-conditioner': 'Melts knots away so curls comb through easily.', 'candy-cream': 'Daily moisture for soft, bouncy, defined curls.', 'candy-mask': 'A weekly deep treat that brings back the bounce.', candy: 'The 3-step Candy routine: wash, moisturize, deep treat.' };
  /* 10 blob shapes for the Look inside cards (Most-loved morph style). Fixed per card for now; random later: BLOBS[Math.random() * BLOBS.length | 0] */
  const BLOBS = [
    '--r1:58% 42% 55% 45%/48% 58% 42% 52%;--r2:42% 58% 45% 55%/58% 44% 56% 42%;--r3:52% 48% 38% 62%/46% 52% 48% 54%',
    '--r1:63% 37% 54% 46%/55% 48% 52% 45%;--r2:40% 60% 60% 40%/45% 62% 38% 55%;--r3:55% 45% 40% 60%/60% 40% 60% 40%',
    '--r1:45% 55% 62% 38%/52% 40% 60% 48%;--r2:60% 40% 42% 58%/40% 58% 42% 60%;--r3:38% 62% 55% 45%/58% 46% 54% 42%',
    '--r1:50% 50% 35% 65%/60% 45% 55% 40%;--r2:62% 38% 58% 42%/42% 60% 40% 58%;--r3:44% 56% 48% 52%/55% 38% 62% 45%',
    '--r1:40% 60% 50% 50%/62% 50% 50% 38%;--r2:55% 45% 65% 35%/48% 55% 45% 52%;--r3:62% 38% 45% 55%/40% 56% 44% 60%',
    '--r1:57% 43% 38% 62%/44% 61% 39% 56%;--r2:43% 57% 60% 40%/60% 42% 58% 40%;--r3:50% 50% 55% 45%/38% 54% 46% 62%',
    '--r1:66% 34% 48% 52%/50% 42% 58% 50%;--r2:46% 54% 36% 64%/56% 60% 40% 44%;--r3:54% 46% 60% 40%/44% 48% 52% 56%',
    '--r1:48% 52% 58% 42%/38% 56% 44% 62%;--r2:58% 42% 44% 56%/62% 40% 60% 38%;--r3:40% 60% 52% 48%/50% 62% 38% 50%',
    '--r1:54% 46% 42% 58%/60% 38% 62% 40%;--r2:38% 62% 56% 44%/44% 56% 44% 56%;--r3:60% 40% 46% 54%/52% 44% 56% 48%',
    '--r1:44% 56% 50% 50%/46% 64% 36% 54%;--r2:60% 40% 38% 62%/58% 46% 54% 42%;--r3:48% 52% 62% 38%/40% 52% 48% 60%'
  ];
  /* product cutout in front of a morphing blob: shared by every product card (Look inside, Best sellers, Flash, Hot deals) */
  const sbl = (p) => (R.VAR[p.id] ? ` data-sblob="${p.id}"` : ''), sbc = (p) => (R.VAR[p.id] ? `--sc:${R.blobC(p.id)};` : ''); // v85 blob = scent tint
  const blobArt = (p, i = 0) => `<span class="s-blob fl-blob"${sbl(p)} style="--g:${GRAD[p.id]};${sbc(p)}${BLOBS[i % BLOBS.length]};animation-delay:-${(i * 1.7).toFixed(1)}s"></span><img class="pc-a fl-cut" src="${cut(p)}" alt="${p.name}" loading="lazy" draggable="false">`;
  const optBtn = (p, cls) => `<button type="button" class="${cls}" ${R.VAR[p.id] ? `data-opn="${p.id}" aria-haspopup="dialog"` : `data-addp="${p.id}"`}>${BAG}<span>Add To Cart</span></button>`; // v82: opens the options panel
  /* v108 plain card: the hot-deals look with no stock bar. Replaces the flip card everywhere (hover flips don't work on phones) */
  const plainCard = (p, i = 0) => `
    <article class="pc pc-pl hd-card" data-id="${p.id}">${corner(p)}
      <div class="bm-media" data-go="${p.id}" role="link" tabindex="0" aria-label="${p.name}, view details">${blobArt(p, i)}</div>
      <div class="hd-pad"><h3 class="hd-name"><a href="${R.prodHref(p.id)}">${p.name}</a></h3>${ings(p)}
        <div class="pl-row"><div class="hd-price"><span class="hd-now" ${vNow(p)}>${LE(vx(p).price)}</span><s class="hd-was" ${vOld(p)}>${LE(vx(p).old)}</s></div><span class="pc-rate">${STAR}${p.rating.toFixed(1)} <em>(${p.reviews})</em></span></div>
        <a class="pl-more" href="${R.prodHref(p.id)}">View details &rarr;</a>
        ${optBtn(p, 'hd-btn')}${R.optPanel(p.id)}</div></article>`;
  /* v109: Look inside flip card back on desktop (mouse + hover); touch screens get plainCard (hover flips don't work there) */
  const ingRows = (p) => `<ul class="fl-ings" style="--g:${GRAD[p.id]}">${ING[p.id].map((x) => `<li><i></i><b>${x}</b>${BENEFIT[x] ? `<span>${BENEFIT[x]}</span>` : ''}</li>`).join('')}</ul>`;
  const flMeta = (p) => `<div class="fl-meta"><div class="fl-price"><span class="fl-now" ${vNow(p)}>${LE(vx(p).price)}</span><s class="fl-was" ${vOld(p)}>${LE(vx(p).old)}</s></div><span class="fl-sr">${R.VAR[p.id] ? '' : p.size + ' · '}<span class="pc-rate">${STAR}${p.rating.toFixed(1)} <em>(${p.reviews})</em></span></span></div>`; // price on the back too: it has its own Add To Cart
  const flipCard = (p, i = 0) => `
    <article class="pc pc-fl" data-id="${p.id}" data-flip-id="${p.id}"><div class="fl-inner">
      <div class="fl-face fl-front">${corner(p)}
        <div class="fl-media" data-go="${p.id}" role="link" tabindex="0" aria-label="${p.name}, view details">${blobArt(p, i)}<button type="button" class="fl-info" data-fl aria-label="Show what is inside">i</button></div>
        <div class="fl-pad"><h3 class="fl-name"><a href="${R.prodHref(p.id)}">${p.name}</a></h3><div class="fl-price"><span class="fl-now" ${vNow(p)}>${LE(vx(p).price)}</span><s class="fl-was" ${vOld(p)}>${LE(vx(p).old)}</s></div>
          <button type="button" class="fl-btn fl-add" data-addp="${p.id}">${BAG}<span>Add To Cart</span></button></div></div>
      <div class="fl-face fl-back" data-go="${p.id}">${heartBtn(p)}<h4>What's inside</h4>${ingRows(p)}<p>${FDESC[p.id]}</p>${flMeta(p)}
        <a class="pl-more fl-more" href="${R.prodHref(p.id)}">View details &rarr;</a>${optBtn(p, 'fl-btn')}${R.optPanel(p.id)}</div>
    </div></article>`;
  const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const mainCard = FINE ? flipCard : plainCard;
  /* ---------- bundle card: set body + fanned product animation ---------- */
  const BITEMS = { duo: ['cream', 'mask'], wash: ['shampoo', 'lotion', 'conditioner'], set: ['cream', 'mask', 'lotion', 'shampoo', 'conditioner'], candy: ['candy-shampoo', 'candy-cream', 'candy-mask'] };
  /* "What's inside" list (from the old fan bundle card), now on the Pair & save card */
  const insideList = (it) => `<details class="bn-inside"><summary>What's inside (${it.length})</summary><ul>${it.map((i) => `<li><img src="assets/img/p/sq/${i}.webp" alt="" loading="lazy"><span>${P[i].name.replace('Caffiplus ', '')}</span><em>${LE(P[i].price)}</em></li>`).join('')}</ul></details>`;

  /* ---------- equation card ("A + B = price") ---------- */
  const eqCard = (p) => { const it = BITEMS[p.id]; return `
    <article class="hd-card eq-card" data-id="${p.id}">${corner(p)}
      <div class="eq-row" style="--g:${GRAD[p.id]}" data-go="${p.id}" role="link" tabindex="0" aria-label="${p.name}, view details">${it.slice(0, 3).map((i, n) => `${n ? '<i>+</i>' : ''}<img src="${cut(P[i])}" alt="${P[i].name}" loading="lazy">`).join('')}${it.length > 3 ? `<i>+${it.length - 3}</i>` : ''}</div>
      <div class="eq-res"><div class="eq-circle"><div><small>ONLY</small><b>${LE(p.price)}</b></div></div>
        <div class="eq-txt"><h3><a href="${R.prodHref(p.id)}">${p.name}</a></h3>${ings(p)}<div><s>${LE(p.old)}</s> <span class="eq-save">&#9825; You save ${LE(p.old - p.price)}</span></div></div></div>
      ${insideList(it)}
      <button type="button" class="bn-btn" data-addp="${p.id}">${BAG}<span>Add bundle</span></button>
    </article>`; };

  /* ---------- clicks (quick view [data-qv] and [data-add] stay with shop.js) ---------- */
  const hostImg = (el) => { const h = el.closest('.pc, .s-step, .s-deal, .hd-card, .qv-prow'); return h && $('.pc-a, .cl-img, .eq-row img, .s-step-media img, .s-deal-art img, .hd-media img, .qv-prow img', h); };

  document.addEventListener('click', (e) => {
    const t = e.target; let b;
    if ((b = t.closest('[data-fl]'))) { e.stopPropagation(); b.closest('.pc-fl').classList.toggle('flipped'); return; }
    if ((b = t.closest('[data-flipimg]'))) { e.stopPropagation(); b.closest('.pc').classList.toggle('flip'); return; }
    if (!t.closest('.op') && !t.closest('[data-opn]') && $('.op-on') && matchMedia('(max-width: 809px)').matches) { e.preventDefault(); e.stopPropagation(); $$('.op-on').forEach((c) => c.classList.remove('op-on')); return; } // phones: tap outside the options sheet closes it
    if ((b = t.closest('[data-opn]'))) { e.stopPropagation(); const h = b.closest('.pc, .hd-card'); $$('.op-on').forEach((c) => c !== h && c.classList.remove('op-on')); h.classList.add('op-on'); return; }
    if ((b = t.closest('[data-opx]'))) { e.stopPropagation(); b.closest('.op-on').classList.remove('op-on'); return; }
    if ((b = t.closest('[data-wish]'))) return toggleWish(b.dataset.wish, b);
    if ((b = t.closest('[data-addp]'))) { addProduct(b.dataset.addp, hostImg(b)); const h = b.closest('.op-on'); if (h) setTimeout(() => h.classList.remove('op-on'), 450); return; }
    if ((b = t.closest('[data-step]'))) return stepQty(b.closest('[data-cta]').dataset.cta, +b.dataset.step, +b.dataset.step > 0 ? hostImg(b) : null);
  }, true);
  document.addEventListener('click', (e) => { const g = e.target.closest('[data-go]'); if (g && !e.target.closest('button, a, .op')) location.href = R.prodHref(g.dataset.go); });
  document.addEventListener('keydown', (e) => { const g = (e.key === 'Enter') && e.target.closest && e.target.closest('[data-go]'); if (g && e.target === g) location.href = R.prodHref(g.dataset.go); });
  document.addEventListener('mouseleave', (e) => { const h = e.target.closest && e.target.closest('.op-on'); if (h && e.target === h) h.classList.remove('op-on'); }, true);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $$('.op-on').forEach((c) => c.classList.remove('op-on')); });

  /* v108 phones: dots under sideways rows (deal rows, product page rails); the home Look inside rows keep their progress bar */
  R.railDots = (root = document) => {
    if (!matchMedia('(max-width: 809px)').matches) return;
    $$('.hd-grid:not(.sp-grid):not(.sp-sets)', root).forEach((g) => {
      if (g.dataset.dots || g.children.length < 2) return; g.dataset.dots = 1;
      const d = document.createElement('div'); d.className = 'rail-dots'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = [...g.children].map(() => '<i></i>').join(''); g.after(d);
      const set = () => { const w = g.children[0].offsetWidth + 14, i = Math.min(g.children.length - 1, Math.round(Math.abs(g.scrollLeft) / w)); [...d.children].forEach((x, n) => x.classList.toggle('on', n === i)); };
      g.addEventListener('scroll', set, { passive: true }); set();
    });
  };
  addEventListener('load', () => R.railDots()); // after every page script has drawn its rows
  /* shop pages (shop.html, shop/*.html) use the same cards; everything below is the home page only */
  R.cards = { flip: mainCard, plain: plainCard, eq: eqCard, GRAD, ING, BENEFIT, BITEMS, FDESC, cut, blobArt, addProduct, toggleWish, insideList, ings, corner, optBtn, STAR, HEART, BAG, wish, qtyOf };
  if (!$('#s-rail')) return;

  /* ---------- podium ---------- */
  const top3 = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 3);
  const maxSold = top3[0].sold;
  $('#s-podium').innerHTML = top3.map((p, i) => `
    <article class="s-step r${i + 1}" data-id="${p.id}">
      <span class="s-rank"><small>№</small>${i + 1}</span>
      ${i ? '' : `<span class="s-loved">${HEART.replace('<svg', '<svg width="13"')} Most loved</span>`}
      <div class="s-step-media" data-go="${p.id}" role="link" tabindex="0" aria-label="${p.name}, view details"><span class="s-blob"${sbl(p)} style="--g:${GRAD[p.id]};${sbc(p)}"></span><img src="${cut(p)}" alt="${p.name}" loading="lazy"></div>
      <h3><a href="${R.prodHref(p.id)}">${p.name}</a></h3>
      <div class="pc-top"><span class="pc-rate">${STAR}${p.rating.toFixed(1)} <em>(${p.reviews} reviews)</em></span>${R.VAR[p.id] ? '' : `<span>${p.size}</span>`}</div>
      ${R.varPick(p.id)}<div class="s-wk"><div class="s-wk-top"><span>Sold this month</span><b data-pcount="${p.sold}">${p.sold.toLocaleString('en-US')}</b></div><div class="s-wk-bar"><i style="--w:${(p.sold / maxSold).toFixed(3)}"></i></div></div>
      <div class="s-step-foot"><div class="pc-price"><b ${vNow(p)}>${LE(vx(p).price)}</b><span><s ${vOld(p)}>${LE(vx(p).old)}</s><em data-voff="${p.id}">-${vOff(p)}%</em></span></div>${cta(p.id)}</div>
    </article>`).join('');

  /* ---------- row 1: Best sellers (Flair cards). The goal cards (shop.js) filter it. ---------- */
  const SINGLES = PRODUCTS.filter((p) => !p.bundle);
  const LIST = { best: () => [...SINGLES].sort((a, b) => b.sold - a.sold).map((p) => p.id) };
  const rail = $('#s-rail'), fchip = $('#s-filter');
  rail.innerHTML = SINGLES.map(mainCard).join(''); // v109: flip card on desktop, plain card on touch
  let cardEl = Object.fromEntries($$('.pc', rail).map((c) => [c.dataset.id, c])), watchCards = () => {};
  /* row 2: Look inside */
  const rail2 = $('#s-rail2');
  if (rail2) rail2.innerHTML = [...SINGLES.filter((p) => p.isNew), ...SINGLES.filter((p) => !p.isNew)].map(mainCard).join('');
  let goalIds = null;
  function updateSavedTab() {}
  const moveInd = () => {};
  function applyList(key, animate) {
    const ids = key === 'goal' ? goalIds : LIST.best();
    const state = animate && hasFlip ? Flip.getState($$('.pc', rail)) : null;
    if (state) rail.style.minHeight = rail.offsetHeight + 'px'; // absolute Flip would collapse the rail
    SINGLES.forEach((p) => { cardEl[p.id].style.display = ids.includes(p.id) ? '' : 'none'; });
    ids.forEach((id) => cardEl[id] && rail.appendChild(cardEl[id]));
    rail.scrollLeft = 0;
    $('#s-empty').hidden = ids.some((id) => cardEl[id]);
    if (state) {
      Flip.from(state, { duration: 0.7, ease: 'power3.inOut', absolute: true, scale: false, nested: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 40, scale: 0.92, transition: 'none' }, { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.05, delay: 0.15, ease: 'back.out(1.5)', clearProps: 'transform,opacity,transition' }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.88, duration: 0.35, ease: 'power2.in' }),
        onComplete: () => { rail.style.minHeight = ''; railProg(); } });
    } else if (animate) {
      gsap.from($$('.pc', rail).filter((c) => c.style.display !== 'none'), { y: 40, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'back.out(1.4)', transition: 'none', clearProps: 'transform,opacity,transition' });
    }
    railProg();
  }
  const setTab = () => { fchip.hidden = true; applyList('best', true); };
  // "What does your hair need?" goal cards (shop.js) filter the Best sellers row
  document.addEventListener('rehave:goal', (e) => {
    const g = e.detail; goalIds = g.ids;
    $('b', fchip).textContent = g.t; fchip.hidden = false;
    const go = $('.s-filter-go', fchip); if (go && R.catHref) go.href = R.catHref(g.id); // its own category page
    const y = $('#bestsellers .s-rail-head').getBoundingClientRect().top + scrollY - ($('#nav') ? $('#nav').offsetHeight : 0) - 20;
    scrollTo({ top: y, behavior: 'smooth' });
    setTimeout(() => applyList('goal', true), 450);
  });
  document.addEventListener('rehave:tab', setTab);
  $('button', fchip).addEventListener('click', setTab);

  const progOf = (r, bar) => () => {
    if (!r || !bar) return;
    const max = r.scrollWidth - r.clientWidth, vis = Math.min(1, r.clientWidth / r.scrollWidth);
    bar.style.width = vis * 100 + '%';
    bar.style.transform = `translateX(${max > 0 ? (r.scrollLeft / max) * (1 / vis - 1) * 100 : 0}%)`;
    bar.parentElement.style.opacity = vis >= 0.999 ? 0 : 1;
  };
  const railProg = progOf(rail, $('#s-prog')), railProg2 = progOf(rail2, $('#s-prog2'));
  rail.addEventListener('scroll', railProg, { passive: true }); rail2 && rail2.addEventListener('scroll', railProg2, { passive: true });
  addEventListener('resize', () => { railProg(); railProg2(); });
  $$('[data-srail]').forEach((b) => b.addEventListener('click', () => { const r = $('.s-rail', b.closest('.wrap')); r.scrollBy({ left: +b.dataset.srail * (r.clientWidth * 0.8), behavior: 'smooth' }); }));
  // mouse drag-to-scroll on both rails
  const dragRail = (r) => {
    let dx0 = null, sl0 = 0, moved = false;
    r.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; dx0 = e.clientX; sl0 = r.scrollLeft; moved = false; });
    addEventListener('pointermove', (e) => { if (dx0 === null) return; const d = e.clientX - dx0; if (Math.abs(d) > 5) { moved = true; r.classList.add('drag'); } if (moved) r.scrollLeft = sl0 - d; });
    addEventListener('pointerup', () => { if (dx0 === null) return; dx0 = null; if (moved) { const x = r.scrollLeft; r.classList.remove('drag'); r.scrollLeft = x; } });
    r.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  };
  dragRail(rail); rail2 && dragRail(rail2);

  /* ---------- card micro-interactions ---------- */
  if (fine) {
    let cur = null;
    document.addEventListener('pointermove', (e) => {
      const m = e.target.closest && e.target.closest('.pc-media');
      if (cur && cur !== m) { cur.classList.remove('tilt'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur = null; }
      if (!m || rail.classList.contains('drag')) return;
      cur = m; m.classList.add('tilt');
      const r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      m.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg'); m.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg');
      m.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); m.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    }, { passive: true });
  } else {
    const seen = new Set();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting && e.intersectionRatio > 0.6 ? seen.add(e.target) : seen.delete(e.target))), { threshold: [0, 0.6, 1] });
    watchCards = () => { io.disconnect(); seen.clear(); $$('.pc:not(.pc-pl):not(.pc-cl)').forEach((c) => io.observe(c)); };
    watchCards();
    setInterval(() => seen.forEach((c) => c.classList.toggle('flip')), 3200);
  }


  /* ---------- flash deal ---------- */
  const DEAL = P.mask;
  $('#s-deal').innerHTML = `
    <div class="s-deal-art" data-go="${DEAL.id}" role="link" tabindex="0" aria-label="${DEAL.name}, view details"><span class="s-blob"></span><img src="${cut(DEAL)}" alt="${DEAL.name}" loading="lazy"><span class="s-sticker"><span><small>SAVE</small>${off(DEAL)}%</span></span></div>
    <div class="s-deal-body">
      <span class="s-deal-k"><span class="s-dot" style="background:#fff"></span>Flash deal · today only</span>
      <h3><a href="${R.prodHref(DEAL.id)}">${DEAL.name}</a></h3>
      <p>${DESC.mask}</p>
      <div class="s-deal-price"><b>${LE(DEAL.price)}</b><s>${LE(DEAL.old)}</s></div>
      <div class="s-cd" id="s-cd"></div>
      <div class="s-claim"><div class="s-claim-top"><span>${DEAL.cap - DEAL.stock} claimed</span><span>${DEAL.stock} left at this price</span></div><div class="s-claim-bar"><i style="width:${((DEAL.cap - DEAL.stock) / DEAL.cap) * 100}%"></i></div></div>
      <div>${cta(DEAL.id)}</div>
    </div>`;
  /* more flash items (small deal cards) and the Hot deals row (low stock) */
  const SQ = (id) => `assets/img/p/sq/${id}.webp`;
  const hdPrice = (p) => `<div class="hd-price"><span class="hd-now" ${vNow(p)}>${LE(vx(p).price)}</span><s class="hd-was" ${vOld(p)}>${LE(vx(p).old)}</s></div>`;
  const hdBtn = (id) => `${optBtn(P[id], 'hd-btn')}${R.optPanel(id)}`;
  const D = '<span class="s-cd-d"><span>0</span></span>';
  const mini = `<div class="hd-cd" aria-label="Ends at midnight">${[0, 1, 2].map((i) => `${i ? '<i>:</i>' : ''}${D}${D}`).join('')}</div>`;
  const d2 = (id, i = 0) => { const p = P[id], cl = p.cap - p.stock; return `<article class="hd-card hd-d2">${corner(p)}
    <div class="bm-media" data-go="${id}" role="link" tabindex="0" aria-label="${p.name}, view details">${blobArt(p, i + 5)}${mini}</div>
    <div class="hd-pad"><h3 class="hd-name"><a href="${R.prodHref(id)}">${p.name}</a></h3>${ings(p)}${hdPrice(p)}<div class="hd-claim"><div><span>${cl} claimed</span><span>${p.stock} left</span></div><span class="hd-bar"><i style="width:${cl / p.cap * 100}%"></i></span></div>${hdBtn(id)}</div></article>`; };
  const d4 = (id, i = 0) => { const p = P[id]; return `<article class="hd-card hd-d4">${corner(p)}
    <div class="bm-media" data-go="${id}" role="link" tabindex="0" aria-label="${p.name}, view details">${blobArt(p, i + 1)}</div>
    <div class="hd-pad"><span class="hd-urg"><i></i>Only ${p.stock} left</span><span class="hd-bar"><i style="width:${Math.max(10, p.stock / p.cap * 100)}%"></i></span><h3 class="hd-name"><a href="${R.prodHref(id)}">${p.name}</a></h3>${ings(p)}${hdPrice(p)}${hdBtn(id)}</div></article>`; };
  const FLASH = ['cream', 'lotion', 'shampoo'], HOT = ['cream', 'leavein', 'mask', 'lotion', 'dandruff', 'candy-cream'];
  $('#s-deal-more').innerHTML = FLASH.map(d2).join('');
  $('#s-hot').innerHTML = HOT.map(d4).join('');
  /* v83: one bundle section, Pair & save equation card + What's inside list */
  const SETS = ['duo', 'set', 'candy']; // v90: 3 per row on home; all 4 on shop/sets.html
  $('#s-eq').innerHTML = SETS.map((id) => eqCard(P[id])).join('');

  const cd = $('#s-cd');
  cd.innerHTML = ['Hours', 'Mins', 'Secs'].map((l, i) => `${i ? '<span class="s-cd-sep">:</span>' : ''}<div><span class="s-cd-box"><span class="s-cd-d"><span>0</span></span><span class="s-cd-d"><span>0</span></span></span><small>${l}</small></div>`).join('');
  const groups = [cd, ...$$('.hd-cd')].map((t) => $$('.s-cd-d', t)); let last = '';
  function tick() {
    const n = new Date(), end = new Date(n); end.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((end - n) / 1000));
    const str = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((v) => String(v).padStart(2, '0')).join('');
    [...str].forEach((d, i) => {
      if (d === last[i]) return;
      groups.forEach((dEls) => {
        const box = dEls[i], old = box.lastElementChild, nu = document.createElement('span'); nu.textContent = d; box.appendChild(nu);
        if (!last) { old.remove(); return; }
        gsap.fromTo(nu, { yPercent: -100 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' });
        gsap.to(old, { yPercent: 100, opacity: 0, duration: 0.45, ease: 'power3.out', onComplete: () => old.remove() });
      });
    });
    last = str;
  }
  tick(); setInterval(tick, 1000);

  /* ---------- initial render + motion ---------- */
  updateSavedTab(); syncCTAs(true); moveInd(); applyList('best', false);
  const rv = (sel, trig, vars = {}) => gsap.from(sel, { y: 50, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', transition: 'none', clearProps: 'transform,opacity,transition', // v109: no CSS transition fighting the tween (cards drifted up after fading in)
    ...vars, scrollTrigger: { trigger: trig, start: 'top 85%', once: true } });
  $$('.s-sh').forEach((h) => rv(h.children, h));
  rv('.s-step', '#s-podium', { y: 80, stagger: 0.12 });
  ScrollTrigger.create({ trigger: '#s-podium', start: 'top 75%', once: true, onEnter: () => {
    gsap.from('.s-wk-bar i', { scaleX: 0, duration: 1.6, stagger: 0.15, ease: 'power3.out' });
    $$('[data-pcount]').forEach((el) => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.pcount, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')) }); });
  } });
  rv('#s-rail .pc', '#s-rail', { x: 60, y: 0 });
  rv('.s-deal', '#deal', { y: 60, scale: 0.97 });
  ScrollTrigger.create({ trigger: '#deal', start: 'top 70%', once: true, onEnter: () => gsap.from('.s-claim-bar i', { scaleX: 0, duration: 1.4, ease: 'power3.out' }) });
  gsap.fromTo('.s-deal-art img', { yPercent: 8, rotation: -4 }, { yPercent: -8, rotation: 3, ease: 'none', scrollTrigger: { trigger: '#deal', start: 'top bottom', end: 'bottom top', scrub: true } });
  rv('#s-deal-more .hd-card', '#s-deal-more');
  rv('#s-hot .hd-card', '#s-hot'); rv('#s-eq .hd-card', '#s-eq');
  ['#s-deal-more', '#s-hot'].forEach((g) => ScrollTrigger.create({ trigger: g, start: 'top 80%', once: true, onEnter: () => gsap.from(`${g} .hd-bar i`, { scaleX: 0, transformOrigin: 'left', duration: 1.4, stagger: 0.12, ease: 'power3.out' }) }));
  /* testimonials: customer quote cards, endless loop */
  const QUOTES = [
    ['cream', 'Melts in, smells like a spa, and my curls finally behave.', 'Nour, Cairo', 1],
    ['mask', 'Ten minutes and my hair feels brand new. My weekly treat.', 'Salma, Alexandria', 2],
    ['lotion', 'Less hair in the shower after a month. I am a believer.', 'Mariam, Giza', 3],
    ['shampoo', 'Gentle, no squeaky feeling, and my roots stay fresh for days.', 'Yara, Mansoura', 1],
    ['conditioner', 'Detangles in seconds. My brush glides now, no more tears.', 'Hana, Tanta', 2],
    ['candy-cream', 'My daughter\'s curls finally stay soft and she loves the smell. No more tears at bedtime.', 'Laila, Cairo', 3],
  ];
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const qCard = ([id, q, who, av]) => { const p = P[id]; return `<article class="qv-card"><div class="qv-stars">${STAR.repeat(5)}</div><blockquote>"${q}"</blockquote>
    <div class="qv-who"><img src="assets/img/z/review-${av}.webp" alt="" loading="lazy"><div><b>${who}</b>Verified buyer</div></div>
    <div class="qv-prow"><img src="${SQ(id)}" alt="${p.name}" loading="lazy" data-go="${id}" role="link"><div><h3 class="qv-name"><a href="${R.prodHref(id)}">${p.name}</a></h3><span class="qv-now">${LE(p.price)}</span> <s class="qv-was">${LE(p.old)}</s></div><button type="button" class="qv-rnd" data-addp="${id}" aria-label="Add ${p.name}">${PLUS}</button></div></article>`; };
  const qHtml = QUOTES.map(qCard).join('');
  { const lk = document.querySelector('.lk-track'); if (lk) lk.innerHTML += lk.innerHTML.replace(/<a class="lk"/g, '<a class="lk" aria-hidden="true" tabindex="-1"'); } // v90 poster strip loop
  $('#q-track').innerHTML = qHtml + qHtml.replace(/<article class="qv-card">/g, '<article class="qv-card" aria-hidden="true">');

  /* coupon ticket: the small WELCOME15 code copies too */
  $$('.tkt-mini').forEach((b) => b.addEventListener('click', () => {
    (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.code) : Promise.reject()).catch(() => {});
    b.classList.add('ok'); b.textContent = 'Copied'; setTimeout(() => { b.classList.remove('ok'); b.textContent = b.dataset.code; }, 1600);
  }));
  ScrollTrigger.refresh();
  document.fonts && document.fonts.ready.then(() => { ScrollTrigger.refresh(); railProg(); railProg2(); });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
