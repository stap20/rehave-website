/* Rehave "Petal Store": shop home. Catalog, cart (shared 'rehave-cart' key with the other pages),
   petal cards, podium, tabbed rail (GSAP Flip), concern filter, flash deal, ritual builder, looks, reviews. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const Z = 'assets/img/z/', S = 'assets/img/shop/', PH = S + 'studio/';
  const LE = (n) => 'LE ' + Math.round(n).toLocaleString('en-US');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasFlip = typeof Flip !== 'undefined';
  if (hasFlip) gsap.registerPlugin(Flip);
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- catalog (placeholder, prices in EGP; same as shop.js) ---------- */
  const PRODUCTS = [
    { id: 'cream', name: 'Caffiplus Hair Cream', size: '250 g', price: 320, old: 420, img: Z + 'rehave-cream.webp', rating: 4.9, reviews: 412, sold: 2140, stock: 12, cap: 60, badges: ['Best seller'], single: true },
    { id: 'mask', name: 'Caffiplus Hair Mask', size: '500 g', price: 390, old: 480, img: Z + 'rehave-mask.webp', rating: 4.8, reviews: 286, sold: 1630, stock: 18, cap: 60, badges: ['Keratin'], single: true },
    { id: 'lotion', name: 'Anti Hair-Loss Lotion', size: '150 ml', price: 280, old: 350, img: S + 'lotion.webp', rating: 4.7, reviews: 131, sold: 980, stock: 7, cap: 40, badges: ['New'], isNew: true, single: true },
    { id: 'shampoo', name: 'Grow & Glow Shampoo', size: '400 ml', price: 240, old: 300, img: S + 'shampoo.webp', rating: 4.8, reviews: 174, sold: 1210, stock: 22, cap: 60, badges: ['Sulfate free'], isNew: true, single: true },
    { id: 'conditioner', name: 'Grow & Glow Conditioner', size: '400 ml', price: 240, old: 290, img: S + 'conditioner.webp', rating: 4.6, reviews: 98, sold: 760, stock: 25, cap: 60, badges: ['New'], isNew: true, single: true },
    { id: 'cream-xl', name: 'Hair Cream XL', size: '500 g', price: 540, old: 690, img: Z + 'hero-product-cream.webp', rating: 4.9, reviews: 203, sold: 890, stock: 9, cap: 40, badges: ['Value size'], single: true },
    { id: 'duo', name: 'Softness Duo', size: 'Cream + Mask', price: 610, old: 710, imgs: [Z + 'rehave-mask.webp', Z + 'rehave-cream.webp'], rating: 4.9, reviews: 77, sold: 640, stock: 14, cap: 40, badges: ['Free gift'], bundle: true },
    { id: 'wash', name: 'Wash Day Trio', size: 'Shampoo + Lotion + Conditioner', price: 599, old: 760, imgs: [S + 'shampoo.webp', S + 'lotion.webp', S + 'conditioner.webp'], rating: 4.7, reviews: 52, sold: 410, stock: 11, cap: 40, badges: ['Save LE 161'], bundle: true },
    { id: 'set', name: 'The Full Ritual', size: '5 pieces', price: 1190, old: 1470, img: Z + 'hero-set-rehave.webp', rating: 5.0, reviews: 64, sold: 520, stock: 6, cap: 30, badges: ['Best value'], bundle: true },
  ];
  const P = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const off = (p) => Math.round((1 - p.price / p.old) * 100);
  const cut = (p) => p.img || p.imgs[1] || p.imgs[0];
  const ALT = { cream: 'cream-open-b' };
  const ING = {
    cream: ['Avocado oil', 'Shea butter', 'Vitamin E'], 'cream-xl': ['Avocado oil', 'Shea butter', 'Vitamin E'],
    mask: ['Keratin', 'Shea butter', 'Argan oil'], lotion: ['Caffeine', 'Saw palmetto', '0% alcohol'],
    shampoo: ['Keratin', 'Vitamin B5', 'Sulfate free'], conditioner: ['Keratin', 'Argan oil', 'Silicone free'],
    duo: ['Cream', 'Mask', 'Free gift'], wash: ['Shampoo', 'Lotion', 'Conditioner'], set: ['5 pieces', 'Full routine'],
  };
  const DESC = {
    cream: 'Whipped avocado oil, shea butter and vitamin E. Melts into lengths and ends for soft, frizz-free hair all day.',
    mask: 'A weekly deep treatment with keratin, shea butter and argan oil to strengthen and smooth from root to tip.',
    lotion: 'A light scalp lotion with caffeine and saw palmetto. Zero alcohol, silicone and parabens.',
    shampoo: 'Sulfate and silicone free cleanse with keratin and vitamin B5 for fuller-looking hair.',
    conditioner: 'Detangles and seals in moisture with keratin and argan oil. Silicone and paraben free.',
    'cream-xl': 'Our best-selling hair cream in a value size, for the whole family or the long-hair ritual.',
  };
  const desc = (p) => DESC[p.id] || `${p.size}. A Rehave ritual set, curated so every step works together.`;
  const CONCERNS = [
    { id: 'soft', t: 'Curls & frizz', ids: ['cream', 'cream-xl', 'duo'], img: Z + 'rehave-cream.webp', g: 'linear-gradient(160deg,#f4ecfa,#d9c1ec)' },
    { id: 'repair', t: 'Dry ends', ids: ['mask', 'duo', 'set'], img: Z + 'rehave-mask.webp', g: 'linear-gradient(160deg,#f8eef4,#e3c2d9)' },
    { id: 'scalp', t: 'Scalp & growth', ids: ['lotion', 'wash'], img: S + 'lotion.webp', g: 'linear-gradient(160deg,#eef0fa,#c6c8ee)' },
    { id: 'wash', t: 'Wash day', ids: ['shampoo', 'conditioner', 'wash'], img: S + 'shampoo.webp', g: 'linear-gradient(160deg,#f1ebfb,#cbb8ef)' },
    { id: 'ritual', t: 'Bundles', ids: ['duo', 'wash', 'set'], img: Z + 'hero-set-rehave.webp', g: 'linear-gradient(160deg,#ecdff7,#b896d0)' },
    { id: 'new', t: 'New in', ids: ['lotion', 'shampoo', 'conditioner'], img: S + 'conditioner.webp', g: 'linear-gradient(160deg,#fbeff5,#e7c9e0)' },
  ];
  const GRAD = { cream: CONCERNS[0].g, 'cream-xl': CONCERNS[0].g, mask: CONCERNS[1].g, lotion: CONCERNS[2].g, shampoo: CONCERNS[3].g, conditioner: CONCERNS[5].g, duo: CONCERNS[1].g, wash: CONCERNS[3].g, set: CONCERNS[4].g };

  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- icons ---------- */
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></svg>';
  const BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H7.7A1.5 1.5 0 0 1 6.2 19z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';

  /* ---------- cart ---------- */
  let cart = store.get('rehave-cart', []);
  const GIFT = 750;
  const total = () => cart.reduce((a, l) => a + l.p * l.q, 0);
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  const qtyOf = (id) => (cart.find((l) => l.k === id) || {}).q || 0;
  const save = () => { store.set('rehave-cart', cart); renderCart(true); syncCTAs(); };
  function addLine(line, src) {
    const ex = cart.find((l) => l.k === line.k);
    ex ? ex.q++ : cart.push({ ...line, q: 1 });
    save(); if (src) fly(src); toast(line);
  }
  const addProduct = (id, src) => { const p = P[id]; addLine({ k: id, n: p.name, s: p.size, img: cut(p), p: p.price }, src); };
  function stepQty(id, d, src) {
    const l = cart.find((x) => x.k === id);
    if (!l) return addProduct(id, src);
    if (d > 0) return addLine(l, src);
    l.q += d; if (l.q <= 0) cart = cart.filter((x) => x !== l); save();
  }
  function renderCart(bump) {
    const c = count(), t = total(), bub = $('#cart-count');
    bub.textContent = c; bub.classList.toggle('on', c > 0);
    if (bump) { bub.classList.remove('bump'); void bub.offsetWidth; bub.classList.add('bump'); }
    $('#d-count').textContent = `(${c})`; $('#d-sub').textContent = LE(t);
    $('#d-lines').innerHTML = cart.length ? cart.map((l) => `
      <li class="flex items-center gap-4 border-b border-black/5 py-4" data-k="${l.k}">
        <img src="${l.img}" alt="" class="h-[76px] w-[76px] shrink-0 rounded-[18px] object-contain p-1" style="background:radial-gradient(circle at 50% 30%,#fff,#f1e6f8)">
        <div class="min-w-0 flex-1"><p class="text-[17px] font-medium leading-tight">${l.n}</p><p class="mt-1 truncate text-[14px] text-[#6b5a7b]">${l.s}</p>
          <div class="mt-2 flex items-center justify-between"><span class="qty"><button type="button" data-q="-1" aria-label="Decrease">−</button><span>${l.q}</span><button type="button" data-q="1" aria-label="Increase">+</button></span>
          <span class="text-[19px] font-bold text-[#5b3f78]">${LE(l.p * l.q)}</span></div></div>
      </li>`).join('') : `<li class="flex flex-col items-center gap-3 py-16 text-center"><img src="${Z}rehave-jar.webp" alt="" class="h-[120px] opacity-60"><p class="text-[20px] font-medium">Your bag is empty</p><p class="text-[16px] text-[#6b5a7b]">A little softness is one tap away.</p></li>`;
    const rem = Math.max(0, GIFT - t), pct = Math.min(100, (t / GIFT) * 100) + '%';
    const msg = rem ? `Spend ${LE(rem)} more to unlock a free silk scrunchie` : 'Free silk scrunchie unlocked. It is in your bag';
    $('#gift-msg').textContent = msg; $('#d-gift').textContent = msg;
    $('#gift-fill').style.width = pct; $('#d-gift-fill').style.width = pct;
  }
  $('#d-lines').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const l = cart.find((x) => x.k === b.closest('[data-k]').dataset.k);
    l.q += +b.dataset.q; if (l.q <= 0) cart = cart.filter((x) => x !== l);
    save();
  });
  // other tabs/pages share the cart
  addEventListener('storage', (e) => { if (e.key === 'rehave-cart') { cart = store.get('rehave-cart', []); renderCart(); syncCTAs(); } });

  const drawer = $('#drawer'), scrim = $('#scrim');
  const openCart = () => { drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); };
  $('#cart-btn').addEventListener('click', openCart);
  $$('.js-open-cart').forEach((b) => b.addEventListener('click', openCart));
  scrim.addEventListener('click', closeCart);
  $('.js-close', drawer).addEventListener('click', closeCart);

  let tT;
  function toast(l) {
    const t = $('#toast'); t.innerHTML = `<img src="${l.img}" alt="">Added to your bag <span style="color:#d9bfea">${LE(l.p)}</span>`;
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

  /* ---------- wishlist ---------- */
  const wish = new Set(store.get('rehave-wish', []));
  const renderWish = () => { const b = $('#wish-count'); b.textContent = wish.size; b.classList.toggle('on', wish.size > 0); updateSavedTab(); };
  function burst(btn) {
    const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const cols = ['#b48ad6', '#e3c2d9', '#7d5a9b', '#d9bfea'];
    for (let i = 0; i < 12; i++) {
      const s = document.createElement('i'); s.className = 'petal'; s.style.left = cx + 'px'; s.style.top = cy + 'px'; s.style.background = cols[i % 4];
      document.body.appendChild(s);
      const a = (Math.PI * 2 * i) / 12 + Math.random() * 0.4, R = 34 + Math.random() * 30;
      gsap.fromTo(s, { scale: 0.4, rotation: Math.random() * 180 }, { x: Math.cos(a) * R, y: Math.sin(a) * R - 10, rotation: '+=' + (120 + Math.random() * 200), scale: 1, opacity: 0, duration: 0.9, ease: 'power3.out', onComplete: () => s.remove() });
    }
    gsap.fromTo(btn, { scale: 0.6 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1,0.35)', clearProps: 'transform' });
  }
  function toggleWish(id, btn) {
    const on = !wish.has(id); on ? wish.add(id) : wish.delete(id);
    store.set('rehave-wish', [...wish]);
    $$(`[data-wish="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', String(on)));
    if (on) burst(btn);
    renderWish();
    if (listKey === 'saved') applyList('saved', true);
  }

  /* ---------- card markup ---------- */
  const ctaInner = (id) => {
    const q = qtyOf(id);
    return q ? `<div class="pc-step"><button type="button" data-step="-1" aria-label="Remove one">−</button><span>${q}</span><button type="button" data-step="1" aria-label="Add one">+</button></div>`
      : `<button type="button" class="pc-add" data-addp="${id}">${BAG}<span>Add</span></button>`;
  };
  const cta = (id) => `<div class="pc-cta" data-cta="${id}">${ctaInner(id)}</div>`;
  function syncCTAs(silent) {
    $$('[data-cta]').forEach((el) => {
      const q = qtyOf(el.dataset.cta); if (el._q === q) return;
      const was = el._q; el._q = q; el.innerHTML = ctaInner(el.dataset.cta);
      if (!silent && was !== undefined && (!was || !q)) gsap.from(el.firstElementChild, { scale: 0.7, opacity: 0, duration: 0.45, ease: 'back.out(2.2)', clearProps: 'all' });
    });
  }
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

  /* ---------- hero: hotspots + quick add ---------- */
  const HS = [
    { t: 'Whipped, never greasy', x: 'A light cream that melts into lengths and ends.' },
    { t: 'Avocado, shea, vitamin E', x: 'Three nourishing oils for softness and shine.' },
    { t: 'Caffiplus Hair Cream', x: '250 g jar. Rated 4.9 by 412 people.', buy: 'cream' },
  ];
  const pop = $('#s-pop'), arch = $('.s-arch');
  let hsOn = null;
  function openHS(btn) {
    const i = +btn.dataset.hs, h = HS[i];
    if (hsOn === btn) return closeHS();
    closeHS(); hsOn = btn; btn.classList.add('on');
    const p = P.cream;
    pop.innerHTML = `<h4>${h.t}</h4><p>${h.x}</p><div class="s-pop-row"><b>${LE(p.price)} <s style="color:#b9a6c9;font-weight:400;font-size:13px">${LE(p.old)}</s></b><button type="button" class="s-mini-add" data-add="cream">Add to bag</button></div>`;
    pop.hidden = false;
    const ar = arch.getBoundingClientRect(), br = btn.getBoundingClientRect();
    const w = pop.offsetWidth, h2 = pop.offsetHeight;
    let left = br.left - ar.left + 26, top = br.top - ar.top - h2 / 2 + 17;
    if (left + w > ar.width) left = br.left - ar.left - w - 10;
    left = Math.max(-8, left); top = Math.max(0, Math.min(ar.height - h2, top));
    Object.assign(pop.style, { left: left + 'px', top: top + 'px' });
    gsap.fromTo(pop, { opacity: 0, y: 10, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'back.out(1.8)' });
  }
  function closeHS() { if (!hsOn) return; hsOn.classList.remove('on'); hsOn = null; pop.hidden = true; }
  arch.addEventListener('click', (e) => { const b = e.target.closest('.s-hs'); if (b) { e.stopPropagation(); openHS(b); } });
  document.addEventListener('click', (e) => { if (hsOn && !e.target.closest('.s-pop')) closeHS(); });

  $('#s-quick').innerHTML = ['cream', 'mask', 'lotion'].map((id) => { const p = P[id]; return `
    <div class="s-qi"><img src="${cut(p)}" alt="${p.name}" data-qv="${id}">
      <div class="min-w-0"><p class="n">${p.name}</p><p class="p"><b>${LE(p.price)}</b> · ${p.size}</p></div>
      <button type="button" class="s-plus" data-add="${id}" aria-label="Add ${p.name} to bag">${PLUS}</button></div>`; }).join('');

  /* ---------- concern bubbles ---------- */
  $('#s-bubbles').innerHTML = CONCERNS.map((c) => `
    <button type="button" class="s-bub" data-concern="${c.id}">
      <span class="s-bub-ring"><span style="--g:${c.g}"><img src="${c.img}" alt="" loading="lazy"></span></span>
      <span><b>${c.t}</b><small>${c.ids.length} products</small></span>
    </button>`).join('');

  /* ---------- podium ---------- */
  const top3 = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 3);
  const maxSold = top3[0].sold;
  $('#s-podium').innerHTML = top3.map((p, i) => `
    <article class="s-step r${i + 1}" data-id="${p.id}">
      <span class="s-rank"><small>№</small>${i + 1}</span>
      ${i ? '' : `<span class="s-loved">${HEART.replace('<svg', '<svg width="13"')} Most loved</span>`}
      <div class="s-step-media" data-qv="${p.id}" role="button" tabindex="0" aria-label="Quick view ${p.name}"><span class="s-blob" style="--g:${GRAD[p.id]}"></span><img src="${cut(p)}" alt="${p.name}" loading="lazy"></div>
      <h3>${p.name}</h3>
      <div class="pc-top"><span class="pc-rate">${STAR}${p.rating.toFixed(1)} <em>(${p.reviews} reviews)</em></span><span>${p.size}</span></div>
      <div class="s-wk"><div class="s-wk-top"><span>Sold this month</span><b data-count="${p.sold}">${p.sold.toLocaleString('en-US')}</b></div><div class="s-wk-bar"><i style="--w:${(p.sold / maxSold).toFixed(3)}"></i></div></div>
      <div class="s-step-foot"><div class="pc-price"><b>${LE(p.price)}</b><span><s>${LE(p.old)}</s><em>-${off(p)}%</em></span></div>${cta(p.id)}</div>
    </article>`).join('');

  /* ---------- tabbed rail (Flip) ---------- */
  const TABS = [{ k: 'best', t: 'Best sellers' }, { k: 'new', t: 'New in' }, { k: 'bundles', t: 'Bundles' }, { k: 'u300', t: 'Under LE 300' }, { k: 'saved', t: 'Saved' }];
  const LIST = {
    best: () => [...PRODUCTS].sort((a, b) => b.sold - a.sold).map((p) => p.id),
    new: () => [...PRODUCTS.filter((p) => p.isNew), P['cream-xl'], P.duo].map((p) => p.id),
    bundles: () => PRODUCTS.filter((p) => p.bundle).map((p) => p.id),
    u300: () => PRODUCTS.filter((p) => p.price < 300).sort((a, b) => a.price - b.price).map((p) => p.id),
    saved: () => PRODUCTS.filter((p) => wish.has(p.id)).map((p) => p.id),
  };
  const tabs = $('#s-tabs'), ind = $('.s-tab-ind', tabs), rail = $('#s-rail'), fchip = $('#s-filter');
  tabs.insertAdjacentHTML('beforeend', TABS.map((t, i) => `<button type="button" class="s-tab" role="tab" data-tab="${t.k}" aria-selected="${!i}">${t.t}${t.k === 'saved' ? '<sup id="s-saved-n"></sup>' : ''}</button>`).join(''));
  rail.innerHTML = PRODUCTS.map(card).join('');
  const cardEl = Object.fromEntries($$('.pc', rail).map((c) => [c.dataset.id, c]));
  let listKey = 'best';
  function updateSavedTab() { const n = $('#s-saved-n'); if (n) n.textContent = wish.size || ''; }
  const moveInd = () => {
    const b = $('[aria-selected="true"]', tabs);
    tabs.classList.toggle('dim', !b); if (!b) return;
    ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`;
  };
  function applyList(key, animate) {
    listKey = key;
    const ids = key.startsWith('c:') ? CONCERNS.find((c) => c.id === key.slice(2)).ids : LIST[key]();
    const state = animate && hasFlip ? Flip.getState($$('.pc', rail)) : null;
    if (state) rail.style.minHeight = rail.offsetHeight + 'px'; // absolute Flip would collapse the rail
    PRODUCTS.forEach((p) => { cardEl[p.id].style.display = ids.includes(p.id) ? '' : 'none'; });
    ids.forEach((id) => rail.appendChild(cardEl[id]));
    rail.scrollLeft = 0;
    $('#s-empty').hidden = ids.length > 0;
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
  function setTab(k) {
    $$('[data-tab]', tabs).forEach((x) => x.setAttribute('aria-selected', String(x.dataset.tab === k)));
    fchip.hidden = true; $$('.s-bub, .s-cats [data-concern]').forEach((b) => b.classList.remove('on', 'is-on')); $('.s-cats a.s-pill').classList.add('is-on');
    moveInd(); applyList(k, true);
  }
  function setConcern(id, scroll = true) {
    const c = CONCERNS.find((x) => x.id === id); if (!c) return;
    $$('[data-tab]', tabs).forEach((x) => x.setAttribute('aria-selected', 'false'));
    moveInd();
    $('b', fchip).textContent = c.t; fchip.hidden = false;
    $$('.s-bub').forEach((b) => b.classList.toggle('on', b.dataset.concern === id));
    $$('.s-cats .s-pill').forEach((b) => b.classList.toggle('is-on', b.dataset.concern === id));
    if (scroll) {
      const y = $('.s-rail-head').getBoundingClientRect().top + scrollY - $('#nav').offsetHeight - 20;
      scrollTo({ top: y, behavior: 'smooth' });
      setTimeout(() => applyList('c:' + id, true), 450);
    } else applyList('c:' + id, true);
  }
  tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); b && setTab(b.dataset.tab); });
  $('button', fchip).addEventListener('click', () => setTab('best'));
  addEventListener('resize', moveInd);
  document.fonts && document.fonts.ready.then(moveInd);

  // rail: arrows, progress, mouse drag
  const prog = $('#s-prog');
  function railProg() {
    const max = rail.scrollWidth - rail.clientWidth, vis = Math.min(1, rail.clientWidth / rail.scrollWidth);
    prog.style.width = vis * 100 + '%';
    prog.style.transform = `translateX(${max > 0 ? (rail.scrollLeft / max) * (1 / vis - 1) * 100 : 0}%)`;
    prog.parentElement.style.opacity = vis >= 0.999 ? 0 : 1;
  }
  rail.addEventListener('scroll', railProg, { passive: true }); addEventListener('resize', railProg);
  $$('[data-rail]').forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * (rail.clientWidth * 0.8), behavior: 'smooth' })));
  let dx0 = null, sl0 = 0, moved = false;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; dx0 = e.clientX; sl0 = rail.scrollLeft; moved = false; });
  addEventListener('pointermove', (e) => { if (dx0 === null) return; const d = e.clientX - dx0; if (Math.abs(d) > 5) { moved = true; rail.classList.add('drag'); } if (moved) rail.scrollLeft = sl0 - d; });
  addEventListener('pointerup', () => { if (dx0 === null) return; dx0 = null; if (moved) { const x = rail.scrollLeft; rail.classList.remove('drag'); rail.scrollLeft = x; } });
  rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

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
    // touch: gently alternate the two studio shots on cards that are on screen
    const seen = new Set();
    const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting && e.intersectionRatio > 0.6 ? seen.add(e.target) : seen.delete(e.target))), { threshold: [0, 0.6, 1] });
    $$('.pc').forEach((c) => io.observe(c));
    setInterval(() => seen.forEach((c) => c.classList.toggle('flip')), 3200);
  }

  /* ---------- quick view ---------- */
  const qv = $('#qv-view');
  function quickView(id) {
    const p = P[id];
    $('#qv-img').src = `${PH}${p.id}-a.webp`; $('#qv-img').alt = p.name;
    $('#qv-badges').innerHTML = `<span class="badge off">-${off(p)}%</span>` + p.badges.map((x) => `<span class="badge lav">${x}</span>`).join('');
    $('#qv-name').textContent = p.name;
    $('#qv-meta').innerHTML = `${p.size} · <span class="pc-rate">${STAR}${p.rating.toFixed(1)}</span> (${p.reviews} reviews)`;
    $('#qv-price').textContent = LE(p.price); $('#qv-old').textContent = LE(p.old);
    $('#qv-desc').textContent = desc(p);
    $('#qv-ings').innerHTML = ING[p.id].map((x) => `<span>${x}</span>`).join('');
    const c = $('#qv-cta'); c.innerHTML = cta(id); c.firstElementChild._q = qtyOf(id);
    qv.classList.add('on'); qv.setAttribute('aria-hidden', 'false');
  }
  const closeQV = () => { qv.classList.remove('on'); qv.setAttribute('aria-hidden', 'true'); };
  $('.js-close', qv).addEventListener('click', closeQV);
  qv.addEventListener('click', (e) => { if (e.target === qv) closeQV(); });

  /* ---------- one click handler for the whole shop ---------- */
  const hostImg = (el) => { const h = el.closest('.pc, .s-step, .s-qi, .s-deal, .qv-frame, .s-tagbar, .s-arch'); return h && ($('.pc-a, .s-step-media img, .s-deal-art img, #qv-img, img', h)); };
  document.addEventListener('click', (e) => {
    const t = e.target;
    let b;
    if ((b = t.closest('[data-flipimg]'))) { e.stopPropagation(); b.closest('.pc').classList.toggle('flip'); return; }
    if ((b = t.closest('[data-wish]'))) return toggleWish(b.dataset.wish, b);
    if ((b = t.closest('[data-addp]'))) return addProduct(b.dataset.addp, hostImg(b));
    if ((b = t.closest('[data-step]'))) return stepQty(b.closest('[data-cta]').dataset.cta, +b.dataset.step, +b.dataset.step > 0 ? hostImg(b) : null);
    if ((b = t.closest('[data-add]'))) {
      addProduct(b.dataset.add, hostImg(b));
      if (b.classList.contains('s-plus')) { b.classList.add('ok'); b.innerHTML = CHECK; clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('ok'); b.innerHTML = PLUS; }, 1300); }
      if (b.classList.contains('s-mini-add')) { b.textContent = 'Added ✓'; setTimeout(closeHS, 700); }
      return;
    }
    if ((b = t.closest('[data-concern]'))) return setConcern(b.dataset.concern);
    if ((b = t.closest('[data-qv]'))) return quickView(b.dataset.qv);
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-qv][role="button"]')) { e.preventDefault(); quickView(e.target.dataset.qv); }
  });

  /* ---------- flash deal ---------- */
  const DEAL = P.mask;
  $('#s-deal').innerHTML = `
    <div class="s-deal-art" data-qv="${DEAL.id}"><span class="s-blob"></span><img src="${cut(DEAL)}" alt="${DEAL.name}" loading="lazy"><span class="s-sticker"><span><small>SAVE</small>${off(DEAL)}%</span></span></div>
    <div class="s-deal-body">
      <span class="s-deal-k"><span class="s-dot" style="background:#fff"></span>Flash deal · today only</span>
      <h3>${DEAL.name}</h3>
      <p>${desc(DEAL)}</p>
      <div class="s-deal-price"><b>${LE(DEAL.price)}</b><s>${LE(DEAL.old)}</s></div>
      <div class="s-cd" id="s-cd"></div>
      <div class="s-claim"><div class="s-claim-top"><span>${DEAL.cap - DEAL.stock} claimed</span><span>${DEAL.stock} left at this price</span></div><div class="s-claim-bar"><i style="width:${((DEAL.cap - DEAL.stock) / DEAL.cap) * 100}%"></i></div></div>
      <div>${cta(DEAL.id)}</div>
    </div>`;
  const cd = $('#s-cd');
  cd.innerHTML = ['Hours', 'Mins', 'Secs'].map((l, i) => `${i ? '<span class="s-cd-sep">:</span>' : ''}<div><span class="s-cd-box"><span class="s-cd-d"><span>0</span></span><span class="s-cd-d"><span>0</span></span></span><small>${l}</small></div>`).join('');
  const dEls = $$('.s-cd-d', cd); let last = '';
  function tick() {
    const n = new Date(), end = new Date(n); end.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((end - n) / 1000));
    const str = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((v) => String(v).padStart(2, '0')).join('');
    [...str].forEach((d, i) => {
      if (d === last[i]) return;
      const box = dEls[i], old = box.lastElementChild, nu = document.createElement('span'); nu.textContent = d; box.appendChild(nu);
      if (!last) { old.remove(); return; }
      gsap.fromTo(nu, { yPercent: -100 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' });
      gsap.to(old, { yPercent: 100, opacity: 0, duration: 0.45, ease: 'power3.out', onComplete: () => old.remove() });
    });
    last = str;
  }
  tick(); setInterval(tick, 1000);

  /* ---------- ritual builder ---------- */
  const SINGLES = PRODUCTS.filter((p) => p.single && p.id !== 'cream-xl');
  const RATE = { 2: 0.1, 3: 0.2 };
  let pick = [];
  const picks = $('#s-picks');
  picks.innerHTML = SINGLES.map((p) => `
    <button type="button" class="s-pk" data-pick="${p.id}" aria-pressed="false">
      <span class="s-pk-check">${CHECK.replace('stroke="currentColor"', '')}</span>
      <span class="s-pk-img" style="--g:${GRAD[p.id]}"><img src="${cut(p)}" alt="" loading="lazy"></span>
      <b>${p.name.replace('Caffiplus ', '').replace('Grow & Glow ', '')}</b><span>${LE(p.price)}</span>
    </button>`).join('');
  const money = { sub: 0, off: 0, tot: 0 };
  function renderBundle(changed) {
    $$('[data-pick]', picks).forEach((c) => { const on = pick.includes(c.dataset.pick); c.setAttribute('aria-pressed', String(on)); c.disabled = !on && pick.length >= 3; });
    $('#s-slots').innerHTML = [0, 1, 2].map((i) => { const id = pick[i]; return id
      ? `<span class="s-slot full" style="--g:${GRAD[id]}"><em>${i + 1}</em><img src="${cut(P[id])}" alt=""></span>`
      : `<span class="s-slot"><em>${i + 1}</em>+</span>`; }).join('');
    if (changed) { const el = $$('.s-slot')[pick.indexOf(changed)]; el && gsap.from($('img', el), { y: 60, scale: 0.6, rotation: -12, opacity: 0, duration: 0.7, ease: 'back.out(1.6)' }); }
    $('#s-lines').innerHTML = pick.length ? pick.map((id) => `<li><span>${P[id].name}</span><span>${LE(P[id].price)}</span></li>`).join('') : '<li>Nothing picked yet. Choose at least two.</li>';
    const sub = pick.reduce((a, id) => a + P[id].price, 0), rate = RATE[pick.length] || 0, offV = Math.round(sub * rate);
    $('#s-boff-l').textContent = rate ? `Ritual saving (${rate * 100}%)` : 'Pick 2 to save 10%';
    gsap.to(money, { sub, off: offV, tot: sub - offV, duration: 0.6, ease: 'power2.out', onUpdate: () => {
      $('#s-bsub').textContent = LE(money.sub); $('#s-boff').textContent = '- ' + LE(money.off); $('#s-btot').textContent = LE(money.tot);
    } });
    $('#s-badd').disabled = pick.length < 2;
  }
  picks.addEventListener('click', (e) => {
    const c = e.target.closest('[data-pick]'); if (!c || c.disabled) return; const id = c.dataset.pick;
    const adding = !pick.includes(id);
    pick = adding ? (pick.length < 3 ? [...pick, id] : pick) : pick.filter((x) => x !== id);
    renderBundle(adding ? id : null);
  });
  $('#s-badd').addEventListener('click', () => {
    const sub = pick.reduce((a, id) => a + P[id].price, 0), tot = sub - Math.round(sub * (RATE[pick.length] || 0));
    addLine({ k: 'b:' + [...pick].sort().join('+'), n: 'My ritual bundle', s: pick.map((id) => P[id].name.replace('Caffiplus ', '')).join(' + '), img: cut(P[pick[0]]), p: tot }, $('.s-slot img'));
    pick = []; renderBundle();
  });
  renderBundle();

  /* ---------- shop the look ---------- */
  const tagHTML = (p) => `<img src="${cut(p)}" alt=""><span class="min-w-0 flex-1"><span class="n">${p.name}</span><span class="p">${LE(p.price)}</span></span><button type="button" class="s-plus" data-add="${p.id}" aria-label="Add ${p.name} to bag">${PLUS}</button>`;
  $$('.s-look').forEach((l) => l.insertAdjacentHTML('beforeend', `<div class="s-tagbar">${tagHTML(P[l.dataset.p])}</div>`));
  const vv = $('#video-view'), vvid = $('#vv-video');
  $('#s-looks').addEventListener('click', (e) => {
    const l = e.target.closest('.s-look'); if (!l || e.target.closest('[data-add]')) return;
    vvid.src = l.dataset.vid; vvid.muted = false; vvid.currentTime = 0;
    vvid.play().catch(() => { vvid.muted = true; vvid.play().catch(() => {}); });
    $('#vv-bar').innerHTML = tagHTML(P[l.dataset.p]);
    vv.classList.add('on'); vv.setAttribute('aria-hidden', 'false');
  });
  const closeVideo = () => { vv.classList.remove('on'); vv.setAttribute('aria-hidden', 'true'); vvid.pause(); };
  $('.js-close', vv).addEventListener('click', closeVideo);
  vv.addEventListener('click', (e) => { if (e.target === vv) closeVideo(); });

  /* ---------- reviews marquee ---------- */
  const REVIEWS = [
    { name: 'Ava Miller', img: 'review-1', p: 'cream', text: 'Caffiplus is the little reset I reach for after wash day. It melts in so softly and my curls stay soft and defined all week.' },
    { name: 'Harper Davis', img: 'review-2', p: 'mask', text: 'Rehave completely changed my hair routine. Within a few weeks my hair felt smoother, shinier and so much less frizzy.' },
    { name: 'Chloe Wilson', img: 'review-3', p: 'cream', text: 'I have a sensitive scalp and finding something gentle that still nourishes is hard. The cream has become a staple in my routine.' },
  ];
  const revHTML = (r, hide) => `<article class="s-rev"${hide ? ' aria-hidden="true"' : ''}><span class="s-rev-stars">${STAR.repeat(5)}</span><q>${r.text}</q>
    <div class="s-rev-who"><img src="${Z}${r.img}.webp" alt=""><div><b>${r.name}</b><span class="s-rev-prod"><img src="${cut(P[r.p])}" alt="">${P[r.p].name}</span></div></div></article>`;
  const revSet = (hide) => [...REVIEWS, ...REVIEWS].map((r) => revHTML(r, hide)).join('');
  $('#s-revs').innerHTML = revSet(false) + revSet(true);

  /* ---------- search ---------- */
  const q = $('#s-q'), sug = $('#s-suggest');
  function suggest() {
    const v = q.value.trim().toLowerCase();
    if (!v) { sug.hidden = true; return; }
    const hits = PRODUCTS.filter((p) => (p.name + ' ' + p.size + ' ' + ING[p.id].join(' ')).toLowerCase().includes(v)).slice(0, 5);
    sug.innerHTML = hits.length ? hits.map((p) => `<button type="button" role="option" data-qv="${p.id}"><img src="${cut(p)}" alt=""><span><span class="n block">${p.name}</span><span class="p">${LE(p.price)} · ${p.size}</span></span></button>`).join('')
      : `<p class="none">No match for “${q.value.replace(/[<>&]/g, '')}”. Try cream, mask or scalp.</p>`;
    sug.hidden = false;
  }
  q.addEventListener('input', suggest);
  q.addEventListener('focus', suggest);
  q.addEventListener('blur', () => setTimeout(() => { sug.hidden = true; $('#nav').classList.remove('find'); }, 180));

  /* ---------- header, tab bar, newsletter ---------- */
  const nav = $('#nav');
  const navSolid = () => nav.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', navSolid, { passive: true }); navSolid();
  $('#wish-btn').addEventListener('click', () => { setTab('saved'); $('#bestsellers').scrollIntoView({ behavior: 'smooth' }); });
  $('.s-tabbar').addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    e.preventDefault();
    if (b.dataset.act === 'top') scrollTo({ top: 0, behavior: 'smooth' });
    if (b.dataset.act === 'search') { nav.classList.add('find'); q.focus(); }
    if (b.dataset.act === 'wish') { setTab('saved'); $('#bestsellers').scrollIntoView({ behavior: 'smooth' }); }
  });
  $('#s-news').addEventListener('submit', (e) => {
    e.preventDefault(); e.currentTarget.hidden = true; const ok = $('#s-news-ok'); ok.hidden = false;
    gsap.from(ok, { y: 12, opacity: 0, duration: 0.5, ease: 'power3.out' });
  });

  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCart(); closeQV(); closeVideo(); closeHS(); sug.hidden = true; } });

  /* ---------- initial render ---------- */
  renderCart(); renderWish(); syncCTAs(true); moveInd(); applyList('best', false);

  /* ---------- motion ---------- */
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.s-kicker', { y: 16, opacity: 0, duration: 0.6 })
    .from('.s-h1 .s-line', { yPercent: 60, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.1)
    .from(['.s-lead', '.s-cta-row', '.s-trust'], { y: 20, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.4)
    .from('.s-arch', { scale: 0.9, opacity: 0, duration: 1.1, ease: 'expo.out' }, 0.1)
    .from('#s-hero-jar', { yPercent: 30, opacity: 0, rotation: -6, duration: 1.2, ease: 'back.out(1.3)' }, 0.35)
    .from('.s-hs', { scale: 0, duration: 0.6, stagger: 0.12, ease: 'back.out(2.4)' }, 1)
    .from('.s-price-tag', { y: 30, opacity: 0, rotation: -14, duration: 0.8, ease: 'back.out(1.6)' }, 0.9)
    .from(['.s-quick', '.s-giftc'], { y: 30, opacity: 0, duration: 0.7, stagger: 0.1 }, 0.7);
  gsap.to('#s-hero-jar', { y: -12, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.6 });
  gsap.to('#s-hero-jar', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: '.s-hero', start: 'top top', end: 'bottom top', scrub: true } });

  const rv = (sel, trig, vars = {}) => gsap.from(sel, { y: 50, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', transition: 'none', clearProps: 'transform,opacity,transition', ...vars, scrollTrigger: { trigger: trig, start: 'top 85%', once: true } });
  $$('.s-sh').forEach((h) => rv(h.children, h));
  rv('.s-bub', '#s-bubbles', { y: 30, scale: 0.8, ease: 'back.out(1.7)' });
  rv('.s-step', '#s-podium', { y: 80, stagger: 0.12 });
  ScrollTrigger.create({ trigger: '#s-podium', start: 'top 75%', once: true, onEnter: () => {
    gsap.from('.s-wk-bar i', { scaleX: 0, duration: 1.6, stagger: 0.15, ease: 'power3.out' });
    $$('[data-count]').forEach((el) => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString('en-US')) }); });
  } });
  rv('#s-rail .pc', '#s-rail', { x: 60, y: 0 });
  rv('.s-deal', '#deal', { y: 60, scale: 0.97 });
  ScrollTrigger.create({ trigger: '#deal', start: 'top 70%', once: true, onEnter: () => gsap.from('.s-claim-bar i', { scaleX: 0, duration: 1.4, ease: 'power3.out' }) });
  gsap.fromTo('.s-deal-art img', { yPercent: 8, rotation: -4 }, { yPercent: -8, rotation: 3, ease: 'none', scrollTrigger: { trigger: '#deal', start: 'top bottom', end: 'bottom top', scrub: true } });
  rv('.s-pk', '#s-picks', { y: 40, stagger: 0.06 });
  rv('.s-sum', '.s-build', { y: 40 });
  rv('.s-look', '#s-looks', { y: 70, stagger: 0.1 });
  rv('.s-perks > div', '.s-perks', { y: 30 });
  rv('.s-news', '.s-news', { y: 40 });
  ScrollTrigger.refresh();
  document.fonts && document.fonts.ready.then(() => { ScrollTrigger.refresh(); moveInd(); railProg(); });
  addEventListener('load', () => ScrollTrigger.refresh());
})();
