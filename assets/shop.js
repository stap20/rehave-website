/* Rehave shop layer: stories, hot deals, best sellers, bundle builder, shoppable videos, extra offers, cart drawer.
   Placeholder catalog. Swap PRODUCTS for the real one (prices in EGP). */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = false; // always animate, same as zestia.js
  const Z = 'assets/img/z/', S = 'assets/img/shop/', PI = 'assets/img/p/';
  const LE = (n) => 'LE ' + Math.round(n).toLocaleString('en-US');
  const LE2 = (n) => 'LE ' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- catalog ---------- */
  const PRODUCTS = [
    { id: 'cream', name: 'Caffiplus Hair Cream', size: '250 g', price: 320, old: 420, img: PI + 'caf-cream.webp', alt: Z + 'rehave-jar.webp', rating: 4.9, reviews: 412, sold: 2140, stock: 12, cap: 60, badges: ['Best seller'], single: true },
    { id: 'mask', name: 'Caffiplus Hair Mask', size: '500 g', price: 390, old: 480, img: PI + 'caf-mask.webp', rating: 4.8, reviews: 286, sold: 1630, stock: 18, cap: 60, badges: ['Keratin'], single: true },
    { id: 'lotion', name: 'Anti Hair-Loss Lotion', size: '150 ml', price: 280, old: 350, img: PI + 'caf-lotion.webp', rating: 4.7, reviews: 131, sold: 980, stock: 7, cap: 40, badges: ['New'], isNew: true, single: true },
    { id: 'shampoo', name: 'Grow & Glow Shampoo', size: '400 ml', price: 240, old: 300, img: PI + 'caf-shampoo.webp', rating: 4.8, reviews: 174, sold: 1210, stock: 22, cap: 60, badges: ['Sulfate free'], isNew: true, single: true },
    { id: 'conditioner', name: 'Grow & Glow Conditioner', size: '400 ml', price: 240, old: 290, img: PI + 'caf-conditioner.webp', rating: 4.6, reviews: 98, sold: 760, stock: 25, cap: 60, badges: ['New'], isNew: true, single: true },
    { id: 'duo', name: 'Softness Duo', size: 'Cream + Mask', price: 610, old: 710, imgs: [PI + 'caf-mask.webp', PI + 'caf-cream.webp'], rating: 4.9, reviews: 77, sold: 640, stock: 14, cap: 40, badges: ['Free gift'], bundle: true },
    { id: 'wash', name: 'Wash Day Trio', size: 'Shampoo + Lotion + Conditioner', price: 599, old: 760, imgs: [PI + 'caf-shampoo.webp', PI + 'caf-lotion.webp', PI + 'caf-conditioner.webp'], rating: 4.7, reviews: 52, sold: 410, stock: 11, cap: 40, badges: ['Save LE 161'], bundle: true },
    { id: 'set', name: 'The Full Ritual', size: '5 pieces', price: 1190, old: 1470, img: PI + 'set-caffiplus.webp', rating: 5.0, reviews: 64, sold: 520, stock: 6, cap: 30, badges: ['Best value', 'Free gift'], bundle: true },
    { id: 'leavein', name: 'Caffiplus Leave-in Conditioner', size: '120 ml', price: 210, old: 270, img: PI + 'caf-leavein.webp', rating: 4.7, reviews: 88, sold: 540, stock: 16, cap: 40, badges: ['New'], isNew: true, single: true },
    { id: 'dandruff', name: 'Anti-Dandruff Shampoo', size: '250 ml', price: 230, old: 290, img: PI + 'dandruff-shampoo.webp', rating: 4.8, reviews: 119, sold: 820, stock: 8, cap: 40, badges: ['Tea tree'], isNew: true, single: true },
    { id: 'candy-shampoo', name: 'Candy Hair Shampoo', size: '250 ml', price: 190, old: 240, img: PI + 'candy-shampoo.webp', rating: 4.9, reviews: 156, sold: 930, stock: 20, cap: 60, badges: ['For kids & curls'], single: true },
    { id: 'candy-conditioner', name: 'Candy Hair Conditioner', size: '250 ml', price: 190, old: 240, img: PI + 'candy-conditioner.webp', rating: 4.8, reviews: 102, sold: 640, stock: 18, cap: 60, badges: ['For kids & curls'], single: true },
    { id: 'candy-cream', name: 'Candy Moisturizing Cream', size: '250 g', price: 220, old: 280, img: PI + 'candy-cream.webp', rating: 4.9, reviews: 141, sold: 870, stock: 10, cap: 40, badges: ['For kids & curls'], single: true },
    { id: 'candy-mask', name: 'Candy Deep Treat Mask', size: '250 g', price: 250, old: 320, img: PI + 'candy-mask.webp', rating: 4.8, reviews: 93, sold: 590, stock: 13, cap: 40, badges: ['For kids & curls'], single: true },
    { id: 'candy', name: 'Candy Curl Routine', size: 'Shampoo + Cream + Mask', price: 549, old: 660, img: PI + 'set-candy.webp', rating: 4.9, reviews: 46, sold: 380, stock: 12, cap: 40, badges: ['Save LE 111', 'Free gift'], bundle: true },
  ];
  /* v91: product page = product.html?p=<slug>; slug comes from the name unless set */
  PRODUCTS.forEach((p) => { p.slug = p.slug || p.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); });
  const L10N = window.REHAVE_I18N, url = L10N ? L10N.url : (h) => h; // Arabic pages: keep links inside ar/
  const prodHref = (id) => url(`product.html?p=${P[id].slug}`);
  const P = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
  const off = (p) => Math.round((1 - p.price / p.old) * 100);
  const pic = (p) => p.img || p.imgs[1] || p.imgs[0];

  const STORIES = [
    { label: 'Hair cream', av: PI + 'sq/cream.webp', slides: [
      { src: Z + 'rehave-jar.webp', t: 'Melts in. Softness stays.', x: 'Avocado oil, shea butter and vitamin E in one whipped cream.', go: '#bestsellers', tab: 'best' },
      { prod: 'cream', t: 'Our number one jar', x: 'Over 2,000 jars this month. Now 24% off.', go: '#deals' } ] },
    { label: 'Scalp care', av: PI + 'sq/lotion.webp', slides: [
      { img: Z + 'review-3.webp', t: 'Start at the root', x: 'A light lotion with caffeine and saw palmetto for a stronger scalp.', go: '#bestsellers', tab: 'new' },
      { prod: 'lotion', t: 'Anti hair-loss lotion', x: 'Zero alcohol, zero silicone, zero parabens.', go: '#deals' },
      { prod: 'dandruff', t: 'Flake-free, fresh scalp', x: 'Tea tree oil fights dandruff, peppermint cools. Sulfate free.', go: '#deals' } ] },
    { label: 'Curly care', av: PI + 'sq/candy-cream.webp', slides: [
      { img: PI + 'poster-curly.webp', t: 'Happy, bouncy curls', x: 'Candy care is gentle and low in protein, made for curly and kids\' hair.', go: 'shop/curly-care.html' },
      { prod: 'candy', t: 'Candy Curl Routine', x: 'Wash, moisturize, deep treat. 3 steps for LE 549.', go: 'shop/curly-care.html' } ] },
    { label: 'Wash day', av: PI + 'sq/shampoo.webp', slides: [
      { img: Z + 'review-2.webp', t: 'Wash. Condition. Glow.', x: 'The Grow & Glow pair, sulfate and silicone free.', go: '#bundles' },
      { prod: 'wash', t: 'Wash Day Trio', x: 'Three steps for LE 599.', go: '#bundles' } ] },
    { label: 'Masks', av: PI + 'sq/mask.webp', slides: [
      { prod: 'mask', t: 'Ten minutes for you', x: 'Keratin, shea butter and argan oil. Leave it on, breathe out.', go: '#bestsellers', tab: 'top' } ] },
    { label: 'Bundles', av: PI + 'sq/set.webp', slides: [
      { prod: 'set', t: 'The full ritual', x: 'Five pieces, one routine. Save LE 280 plus a free gift.', go: '#bundles' } ] },
    { label: 'Offers', av: Z + 'avocado-dewy.webp', slides: [
      { img: Z + 'review-1.webp', t: '15% off your first order', x: 'Use WELCOME15 at checkout. Free delivery over LE 500.', go: '#offers' } ] },
  ];

  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- markup helpers ---------- */
  const STAR = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>';
  const PLUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>';
  const CHECK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const stars = (r) => `<span class="stars">${STAR.repeat(5)}</span><span class="text-[14px] text-[#666]">${r.toFixed(1)}</span>`;
  // Flair-style studio photos (3:4): main + hover shot
  const PH = 'assets/img/shop/studio/';
  const ALT = { cream: 'cream-open-b' };
  const imgsHTML = (p) => `<img class="photo main has-alt" src="${PH}${p.id}-a.webp" alt="${p.name}" loading="lazy"><img class="photo alt" src="${PH}${ALT[p.id] || p.id + '-b'}.webp" alt="" loading="lazy">`;
  const imgsHTML0 = (p) => p.imgs
    ? `<div class="multi">${p.imgs.map((s) => `<img src="${s}" alt="" loading="lazy">`).join('')}</div>`
    : `<img class="main${p.alt ? ' has-alt' : ''}" src="${p.img}" alt="${p.name}" loading="lazy">${p.alt ? `<img class="alt" src="${p.alt}" alt="" loading="lazy">` : ''}`;

  const MAG = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 3.5 3.5"/></svg>';
  const DESC = {
    cream: 'Whipped avocado oil, shea butter and vitamin E. Melts into lengths and ends for soft, frizz-free hair all day.',
    mask: 'A weekly deep treatment with keratin, shea butter and argan oil to strengthen and smooth from root to tip.',
    lotion: 'A light scalp lotion with caffeine and saw palmetto. Zero alcohol, silicone and parabens.',
    shampoo: 'Sulfate and silicone free cleanse with keratin and vitamin B5 for fuller-looking hair.',
    conditioner: 'Detangles and seals in moisture with keratin and argan oil. Silicone and paraben free.',
    leavein: 'A light leave-in with keratin, sweet almond oil and wheat protein. Detangles, smooths and strengthens with no rinse.',
    dandruff: 'A fresh, sulfate-free shampoo with tea tree oil to fight dandruff and peppermint oil for a cool, clean scalp.',
    'candy-shampoo': 'A gentle, low-protein shampoo with argan oil and honey. Cleans curls softly, no tears, no frizz.',
    'candy-conditioner': 'Argan oil and shea butter melt knots away so curly and kids\' hair combs through easily.',
    'candy-cream': 'A daily moisturizing cream with shea butter and argan oil for soft, bouncy, defined curls.',
    'candy-mask': 'A weekly deep treat with shea butter, argan oil and honey to nourish curls and bring back the bounce.',
  };
  const desc = (p) => DESC[p.id] || `${p.size}. A Rehave ritual set, curated so every step works together. ${p.badges.includes('Free gift') ? 'Comes with a free gift.' : ''}`;

  // Flair "ff-card": white bordered card, square shot, % pill, sale price, "You save" chip, full-width Add To Cart
  const BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 1.9-1.5L21 8H6.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="10" cy="20" r="1.4" fill="currentColor"/><circle cx="17" cy="20" r="1.4" fill="currentColor"/></svg>';
  function card(p, o = {}) {
    return `<article class="pcard ffc${o.cls ? ' ' + o.cls : ''}" data-id="${p.id}">
      <div class="ff-media" data-go="${p.id}" role="link" tabindex="0" aria-label="${p.name}, view details"><span class="ff-off">-${off(p)}%</span><img src="${PH}${p.id}-sq.webp" alt="${p.name}" loading="lazy"></div>
      <div class="ff-info">
        <h3 class="ff-name"><a href="${prodHref(p.id)}">${p.name}</a></h3>
        <div class="ff-price"><span class="ff-now">${LE2(p.price)}</span><s class="ff-was">${LE2(p.old)}</s></div>
        <span class="ff-save">&#9825; You save ${LE2(p.old - p.price)}</span>
        <button type="button" class="ff-btn" data-add="${p.id}">${BAG} Add To Cart</button>
      </div>
    </article>`;
  }

  /* ---------- cart ---------- */
  let cart = store.get('rehave-cart', []);
  const GIFT = 750;
  const total = () => cart.reduce((a, l) => a + l.p * l.q, 0);
  const count = () => cart.reduce((a, l) => a + l.q, 0);

  function addLine(line, srcImg) {
    const ex = cart.find((l) => l.k === line.k);
    ex ? ex.q++ : cart.push({ ...line, q: 1 });
    store.set('rehave-cart', cart); renderCart(true);
    if (srcImg) fly(srcImg); toast(line);
  }
  /* ---------- variants: size + scent. Placeholder values: edit sizes [label, price, old price] and scents here ---------- */
  const SC = ['Lavender', 'Vanilla', 'Unscented'], SC2 = ['Lavender', 'Coconut', 'Unscented'];
  const VAR = {
    cream: { sizes: [['150 g', 220, 290], ['250 g', 320, 420], ['500 g', 540, 690]], scents: SC },
    mask: { sizes: [['250 g', 230, 290], ['500 g', 390, 480], ['1 kg', 690, 850]], scents: SC },
    lotion: { sizes: [['75 ml', 160, 200], ['150 ml', 280, 350], ['300 ml', 490, 610]], scents: ['Unscented', 'Fresh mint'] },
    shampoo: { sizes: [['200 ml', 140, 180], ['400 ml', 240, 300], ['800 ml', 420, 520]], scents: SC2 },
    conditioner: { sizes: [['200 ml', 140, 170], ['400 ml', 240, 290], ['800 ml', 420, 510]], scents: SC2 },
    leavein: { sizes: [['120 ml', 210, 270], ['250 ml', 360, 450]], scents: SC },
    dandruff: { sizes: [['250 ml', 230, 290], ['500 ml', 410, 510]], scents: ['Fresh mint', 'Unscented'] },
    'candy-shampoo': { sizes: [['250 ml', 190, 240], ['500 ml', 340, 420]], scents: SC },
    'candy-conditioner': { sizes: [['250 ml', 190, 240], ['500 ml', 340, 420]], scents: SC },
    'candy-cream': { sizes: [['150 g', 150, 190], ['250 g', 220, 280]], scents: SC },
    'candy-mask': { sizes: [['250 g', 250, 320], ['500 g', 440, 550]], scents: SC },
  };
  const sel = store.get('rehave-sel', {});
  const vSel = (id) => { const v = VAR[id], s = sel[id] || {}; return { s: s.s ?? Math.max(0, v.sizes.findIndex((x) => x[0] === P[id].size)), c: s.c ?? 0 }; };
  const vInfo = (id, s, c) => {
    const v = VAR[id], o = s == null ? vSel(id) : { s, c }, z = v.sizes[o.s];
    return { s: o.s, c: o.c, size: z[0], price: z[1], old: z[2], scent: v.scents[o.c], k: `${id}|${o.s}|${o.c}` };
  };
  const vKey = (id) => (VAR[id] ? vInfo(id).k : id);
  const lineOf = (id, s, c) => {
    const p = P[id]; if (!VAR[id]) return { k: id, n: p.name, s: p.size, img: pic(p), p: p.price };
    const x = vInfo(id, s, c); return { k: x.k, n: p.name, s: `${x.size} · ${x.scent}`, img: pic(p), p: x.price, v: { id, s: x.s, c: x.c } };
  };
  // worded pills: one row of sizes, one row of scents. Every picker of the same product stays in sync.
  // labelled rows ("Size", "Scent: Lavender") so they never read as the ingredient tags. Card pickers also carry
  // a <select> per row: body[data-vp] picks the look (seg = joined bar, sw = scent swatches, dd = dropdowns).
  // v85: the product blob takes a soft tint of the selected scent (swatch colours are too pale/white for a blob)
  const SB = { Lavender: '#d6bdeb', Vanilla: '#f5d9b8', Unscented: '#dfdce6', Coconut: '#e9dccb', 'Fresh mint': '#bfe6d4' };
  const blobC = (id) => (VAR[id] ? SB[vInfo(id).scent] || '#e4d6f1' : '');
  const SW = { Lavender: '#b48ad6', Vanilla: '#f3e2bd', Unscented: '#ffffff', Coconut: '#e8d6c0', 'Fresh mint': '#9ed8bf' };
  const pills = (v, x, a, dd) => `<div class="vp-row" role="group" aria-label="Size"><span class="vp-lab">Size</span><div class="vp-opts">${v.sizes.map((z, i) => `<button type="button" data-${a}s="${i}" aria-pressed="${i === x.s}">${z[0]}</button>`).join('')}</div>${dd ? `<select class="vp-dd" data-vds aria-label="Size">${v.sizes.map((z, i) => `<option value="${i}"${i === x.s ? ' selected' : ''}>${z[0]}</option>`).join('')}</select>` : ''}</div>
    <div class="vp-row vp-sc" role="group" aria-label="Scent"><span class="vp-lab">Scent<b class="vp-cur">${v.scents[x.c]}</b></span><div class="vp-opts">${v.scents.map((n, i) => `<button type="button" data-${a}c="${i}" aria-pressed="${i === x.c}" style="--sw:${SW[n] || '#ddd'}" title="${n}"><span>${n}</span></button>`).join('')}</div>${dd ? `<select class="vp-dd" data-vdc aria-label="Scent">${v.scents.map((n, i) => `<option value="${i}"${i === x.c ? ' selected' : ''}>${n}</option>`).join('')}</select>` : ''}</div>`;
  const varPick = (id) => (VAR[id] ? `<div class="vp" data-vp="${id}">${pills(VAR[id], vSel(id), 'v', 1)}</div>` : '');
  // v82 options panel: the card's Add To Cart slides this up (size, scent, confirm). Same picker rows, same sync.
  const BAG2 = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11a1.5 1.5 0 0 1-1.5 1.3H7.7A1.5 1.5 0 0 1 6.2 19z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>';
  const optPanel = (id) => (VAR[id] ? `<div class="op" role="dialog" aria-label="Choose size and scent"><div class="op-h"><b>Choose your options</b><button type="button" class="op-x" data-opx aria-label="Close options">&#10005;</button></div>`
    + `<div class="vp" data-vp="${id}">${pills(VAR[id], vSel(id), 'v', 0)}</div>`
    + `<button type="button" class="op-go" data-addp="${id}">${BAG2}<span>Add To Cart · <b data-vnow="${id}">${LE(vInfo(id).price)}</b></span></button></div>` : '');
  const offOf = (x) => Math.round((1 - x.price / x.old) * 100);
  let qvId = null;
  function syncVar(id) {
    const x = vInfo(id);
    $$(`[data-vp="${id}"]`).forEach((w) => {
      $$('[data-vs]', w).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.vs === x.s)));
      $$('[data-vc]', w).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.vc === x.c)));
      $$('.vp-cur', w).forEach((e) => { e.textContent = x.scent; });
      $$('[data-vds]', w).forEach((e) => { e.value = x.s; }); $$('[data-vdc]', w).forEach((e) => { e.value = x.c; });
    });
    $$(`[data-sblob="${id}"]`).forEach((e) => e.style.setProperty('--sc', blobC(id)));
    $$(`[data-vnow="${id}"]`).forEach((e) => { e.textContent = LE(x.price); });
    $$(`[data-vold="${id}"]`).forEach((e) => { e.textContent = LE(x.old); });
    $$(`[data-voff="${id}"]`).forEach((e) => { e.textContent = `-${offOf(x)}%`; });
    $$(`[data-vsave="${id}"]`).forEach((e) => { e.innerHTML = `&#9825; You save ${LE(x.old - x.price)}`; });
    if (qvId === id) qvFill(id);
    document.dispatchEvent(new CustomEvent('rehave:cart')); // steppers re-read the qty of the newly picked variant
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-vs], [data-vc]'), w = b && b.closest('[data-vp]'); if (!w) return;
    e.stopPropagation();
    const id = w.dataset.vp, o = vSel(id);
    sel[id] = { s: b.dataset.vs != null ? +b.dataset.vs : o.s, c: b.dataset.vc != null ? +b.dataset.vc : o.c };
    store.set('rehave-sel', sel); syncVar(id);
  }, true);
  document.addEventListener('change', (e) => {
    const d = e.target.closest('[data-vds], [data-vdc]'), w = d && d.closest('[data-vp]'); if (!w) return;
    const id = w.dataset.vp, o = vSel(id);
    sel[id] = { s: d.matches('[data-vds]') ? +d.value : o.s, c: d.matches('[data-vdc]') ? +d.value : o.c };
    store.set('rehave-sel', sel); syncVar(id);
  });
  // cart line: pills to switch the variant, plus a nudge to the next size up when it is cheaper per 100 g/ml
  const amt = (l) => { const m = l.match(/([\d.]+)\s*(kg|g|ml|l)\b/i), n = +m[1], u = m[2].toLowerCase(); return { n: u === 'kg' || u === 'l' ? n * 1000 : n, u: u.includes('g') ? 'g' : 'ml' }; };
  const linePick = (l) => {
    const v = VAR[l.v.id], x = { s: l.v.s, c: l.v.c }, up = v.sizes[x.s + 1];
    let hint = '';
    if (up) {
      const a = amt(v.sizes[x.s][0]), b = amt(up[0]), save = Math.round((v.sizes[x.s][1] / a.n - up[1] / b.n) * 100);
      if (save > 0) hint = `<button type="button" class="vp-up" data-ls="${x.s + 1}">Go ${up[0]} and save ${LE(save)} per 100 ${a.u}</button>`;
    }
    return `<div class="vp vp-line">${pills(v, x, 'l')}</div>${hint}`;
  };
  function switchLine(l, s, c) {
    const nl = lineOf(l.v.id, s, c), ex = cart.find((x) => x !== l && x.k === nl.k);
    if (ex) { ex.q += l.q; cart = cart.filter((x) => x !== l); } else Object.assign(l, { k: nl.k, s: nl.s, p: nl.p, v: nl.v });
    store.set('rehave-cart', cart); renderCart();
  }
  const addProduct = (id, srcImg) => addLine(lineOf(id), srcImg);

  function renderCart(bump) {
    const c = count(), t = total(), bub = $('#cart-count');
    bub.textContent = c; bub.classList.toggle('on', c > 0);
    $$('[data-cart-count]').forEach((x) => { x.textContent = c; x.classList.toggle('on', c > 0); if (bump) { x.classList.remove('bump'); void x.offsetWidth; x.classList.add('bump'); } }); // phone app bar
    if (bump) { bub.classList.remove('bump'); void bub.offsetWidth; bub.classList.add('bump'); }
    $('#d-count').textContent = `(${c})`; $('#d-sub').textContent = LE(t);
    $('#d-lines').innerHTML = cart.length ? cart.map((l) => `
      <li class="flex items-center gap-4 border-b border-black/5 py-4" data-k="${l.k}">
        <img src="${l.img}" alt="" class="h-[76px] w-[76px] shrink-0 rounded-[14px] object-contain p-1" style="background:radial-gradient(circle at 50% 30%,#fff,#f1e6f8)">
        <div class="min-w-0 flex-1"><p class="pname">${P[(l.v && l.v.id) || l.k] ? `<a href="${prodHref((l.v && l.v.id) || l.k)}">${l.n}</a>` : l.n}</p>${l.v && VAR[l.v.id] ? linePick(l) : `<p class="mt-1 truncate text-[15px] text-[#666]">${l.s}</p>`}
          <div class="mt-2 flex items-center justify-between"><span class="qty"><button type="button" data-q="-1" aria-label="Decrease">−</button><span>${l.q}</span><button type="button" data-q="1" aria-label="Increase">+</button></span>
          <span class="text-[20px] font-bold">${LE(l.p * l.q)}</span></div></div>
      </li>`).join('') : `<li class="flex flex-col items-center gap-3 py-16 text-center"><img src="${Z}rehave-jar.webp" alt="" class="h-[120px] opacity-60"><p class="pname">Your bag is empty</p><p class="text-[17px] text-[#666]">A little softness is one tap away.</p></li>`;
    const rem = Math.max(0, GIFT - t), pct = Math.min(100, (t / GIFT) * 100) + '%';
    const msg = rem ? `Spend ${LE(rem)} more to unlock a free silk scrunchie` : 'Free silk scrunchie unlocked. It is in your bag';
    const txt = (sel, v) => { const e = $(sel); if (e) e.textContent = v; }, wid = (sel) => { const e = $(sel); if (e) e.style.width = pct; }; // #gift-* is on the home page only
    txt('#gift-msg', msg); txt('#d-gift', msg); wid('#gift-fill'); wid('#d-gift-fill');
    document.dispatchEvent(new CustomEvent('rehave:cart'));
  }
  // other scripts on the page (mix.js) write the same 'rehave-cart' key, then call sync()
  /* categories: one source for the shop pages (shop-page.js), quick view and the home goal bar. slug = file in shop/ */
  const CATS = [
    { id: 'soft', slug: 'softness', t: 'Softness', full: 'Softness & definition', k: 'For curls & frizz', img: PI + 'caf-cream.webp', p: 'Soft, defined curls without the frizz, all day.', keys: ['Avocado oil', 'Shea butter', 'Vitamin E'] },
    { id: 'repair', slug: 'deep-repair', t: 'Deep repair', full: 'Deep repair', k: 'For dry, tired ends', img: PI + 'caf-mask.webp', p: 'Strength and shine back in dry, tired ends.', keys: ['Keratin', 'Shea butter', 'Argan oil'] },
    { id: 'scalp', slug: 'scalp-growth', t: 'Scalp & growth', full: 'Scalp & growth', k: 'For thinning & shedding', img: PI + 'caf-lotion.webp', p: 'Wake up the roots and calm hair fall, gently, with zero alcohol.', keys: ['Caffeine', 'Saw palmetto', '0% alcohol'] },
    { id: 'wash', slug: 'wash-day', t: 'Wash day', full: 'Wash day', k: 'For a gentle clean', img: PI + 'caf-shampoo.webp', p: 'A gentle clean that keeps hair full and soft.', keys: ['Keratin', 'Vitamin B5', 'Sulfate free'] },
    { id: 'curly', slug: 'curly-care', t: 'Curly care', full: 'Curly care', k: 'For curly & kids\' hair', img: PI + 'candy-cream.webp', p: 'Gentle, low-protein care for bouncy, happy curls.', keys: ['Argan oil', 'Shea butter', 'Honey'] },
    { id: 'ritual', slug: 'sets', t: 'Sets', full: 'Rituals & sets', k: 'For the full routine', img: PI + 'set-caffiplus.webp', p: 'Everything together, for less, with a free gift.', keys: ['Save up to 21%', 'Free gift', 'Full routine'] },
  ];
  const CAT_OF = { cream: 'soft', leavein: 'soft', mask: 'repair', lotion: 'scalp', dandruff: 'scalp', shampoo: 'wash', conditioner: 'wash', 'candy-shampoo': 'curly', 'candy-conditioner': 'curly', 'candy-cream': 'curly', 'candy-mask': 'curly', duo: 'ritual', wash: 'ritual', set: 'ritual', candy: 'ritual' };
  const catHref = (id) => { const c = CATS.find((x) => x.id === id); return url(c ? `shop/${c.slug}.html` : 'shop.html'); };
  // language switch (header): same page in the other language, keeping ?p= and #hash; the choice is remembered
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-lang-sw]'); if (!a) return; e.preventDefault(); store.set('rehave-lang', a.getAttribute('hreflang')); location.href = a.href.split(/[?#]/)[0] + location.search + location.hash; });
  const WA = '<svg class="ic-wa" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'; // WhatsApp logo: the one shared copy
  window.Rehave = { WA, P, VAR, CATS, CAT_OF, catHref, prodHref, url, AR: !!L10N, store, LE, vInfo, vKey, lineOf, varPick, optPanel, blobC, SB, SW, sync(bump) { cart = store.get('rehave-cart', []); renderCart(bump); }, openCart: () => openCart() };
  $('#d-lines').addEventListener('click', (e) => {
    const v = e.target.closest('[data-ls], [data-lc]');
    if (v) { const l = cart.find((x) => x.k === v.closest('[data-k]').dataset.k); if (l && l.v) switchLine(l, v.dataset.ls != null ? +v.dataset.ls : l.v.s, v.dataset.lc != null ? +v.dataset.lc : l.v.c); return; }
    const b = e.target.closest('[data-q]'); if (!b) return;
    const l = cart.find((x) => x.k === b.closest('[data-k]').dataset.k);
    l.q += +b.dataset.q; if (l.q <= 0) cart = cart.filter((x) => x !== l);
    store.set('rehave-cart', cart); renderCart();
  });

  // drawer open/close
  const drawer = $('#drawer'), scrim = $('#scrim');
  const openCart = () => { drawer.classList.add('on'); scrim.classList.add('on'); drawer.setAttribute('aria-hidden', 'false'); };
  const closeCart = () => { drawer.classList.remove('on'); scrim.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); };
  $('#cart-btn').addEventListener('click', openCart);
  $$('.js-open-cart').forEach((b) => b.addEventListener('click', openCart));
  scrim.addEventListener('click', closeCart);
  $$('[data-open-cart]').forEach((b) => b.addEventListener('click', openCart));

  /* ---------- v108 phone app bar + bottom sheets ---------- */
  const appbar = $('#appbar');
  if (appbar) { // active tab from the page path
    const file = location.pathname.split('/').pop() || 'index.html';
    const dir = location.pathname.split('/').slice(-2, -1)[0];
    const tab = file === 'index.html' && dir !== 'account' && dir !== 'help' && dir !== 'shop' ? 'home' : file === 'consult.html' ? 'consult' : file === 'wishlist.html' ? 'wish' : (file === 'cart.html' || file === 'checkout.html') ? 'bag' : (dir === 'shop' || /^(shop|product|bundles)\.html$/.test(file)) ? 'shop' : '';
    const on = tab && $(`[data-ab="${tab}"]`, appbar); if (on) { on.classList.add('on'); on.setAttribute('aria-current', 'page'); }
  }
  const mqPh = matchMedia('(max-width: 809px)'); mqPh.addEventListener('change', () => closeSheet(true));
  let shOpen = null, shFrom = null;
  const openSheet = (id, from) => {
    const sh = document.getElementById(id); if (!sh) return;
    if (shOpen) closeSheet(true);
    sh.classList.add('on'); sh.setAttribute('aria-hidden', 'false'); shOpen = sh; shFrom = from || null;
    if (id !== 'sh-shop' || mqPh.matches) document.documentElement.classList.add('sheet-lock'); // the desktop Shop panel doesn't lock: hiding the scrollbar would shift the page
    if (shFrom && shFrom.hasAttribute('aria-expanded')) shFrom.setAttribute('aria-expanded', 'true');
    const f = $('input', sh); setTimeout(() => (f ? f.focus() : $('.sheet-x', sh).focus()), 260);
  };
  function closeSheet(quiet) {
    if (!shOpen) return; const sh = shOpen; shOpen = null;
    sh.classList.remove('on'); sh.setAttribute('aria-hidden', 'true'); sh.querySelector('.sheet-pn').style.transform = '';
    document.documentElement.classList.remove('sheet-lock');
    if (shFrom && shFrom.hasAttribute('aria-expanded')) shFrom.setAttribute('aria-expanded', 'false');
    if (!quiet && shFrom) shFrom.focus({ preventScroll: true });
  }
  window.Rehave.openSheet = openSheet; window.Rehave.closeSheet = closeSheet;
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-sheet]'); if (o) { e.preventDefault(); return shOpen && shOpen.id === o.dataset.sheet ? closeSheet() : openSheet(o.dataset.sheet, o); }
    if (e.target.closest('[data-sheet-x]')) return closeSheet();
    if (shOpen && shOpen.id === 'sh-shop' && !shOpen.contains(e.target)) closeSheet(true); // header or app bar click
  });
  document.addEventListener('keydown', (e) => { // Tab stays inside the open sheet
    if (e.key !== 'Tab' || !shOpen) return;
    const f = $$('a, button, input', shOpen).filter((x) => x.offsetParent), i = f.indexOf(document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === f.length - 1)) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
  });
  // drag the handle area down to close
  $$('.sheet:not(#sh-shop)').forEach((sh) => {
    const pn = $('.sheet-pn', sh), hd = $('.sheet-hd', sh); let y0 = null, dy = 0;
    hd.addEventListener('touchstart', (e) => { y0 = e.touches[0].clientY; dy = 0; pn.style.transition = 'none'; }, { passive: true });
    hd.addEventListener('touchmove', (e) => { if (y0 === null) return; dy = Math.max(0, e.touches[0].clientY - y0); if (sh.classList.contains('sheet-top')) dy = 0; pn.style.transform = `translateY(${dy}px)`; }, { passive: true });
    hd.addEventListener('touchend', () => { pn.style.transition = ''; if (dy > 90) closeSheet(); else pn.style.transform = ''; y0 = null; });
  });
  // phones: the header slides away while scrolling down and comes back on the way up
  const navH = $('#nav'); let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY; if (!navH) return;
    navH.classList.toggle('nav-hide', mqPh.matches && y > 140 && y > lastY + 4 && !shOpen);
    if (y < lastY - 4 || y < 140) navH.classList.remove('nav-hide');
    document.documentElement.classList.toggle('scr-dn', navH.classList.contains('nav-hide')); // the WhatsApp button hides with the header
    lastY = y;
  }, { passive: true });
  $('.js-close', drawer).addEventListener('click', closeCart);

  /* ---------- v116 account menu (desktop) + guest order tracking ----------
     'rehave-in' = the signed-in preview is on; 'rehave-last-order' = the order placed on this device (both design only) */
  const accB = $('#acc-btn'), accM = $('#acc-menu'), signedIn = () => store.get('rehave-in', 0) === 1;
  if (!signedIn()) $$('.sh-links a[href$="account/index.html"]').forEach((a) => a.setAttribute('href', a.getAttribute('href') + '?guest=1'));
  const accLinks = () => (signedIn()
        ? [['My orders', 'account/index.html'], ['Track my order', 'account/track.html'], ['Wishlist', 'account/wishlist.html'], ['Sign out', 'account/index.html?guest=1']]
        : [['Track my order', 'account/track.html'], ['Sign in', 'account/index.html?guest=1'], ['Create account', 'account/index.html?guest=1&tab=up']]).map(([t, h]) => `<a href="${url(h)}">${t}</a>`).join('');
  // phones: the same choices in a bottom sheet, filled when it opens
  const accS = $('[data-acc-links]'); if (accS) document.addEventListener('click', (e) => { if (e.target.closest('[data-sheet="sh-acc"]')) accS.innerHTML = accLinks(); }, true);
  if (accB && accM) {
    const accShow = (on, focus) => {
      if (on) accM.innerHTML = accLinks();
      accM.hidden = !on; accB.setAttribute('aria-expanded', String(on));
      if (focus) (on ? $('a', accM) : accB).focus();
    };
    accB.addEventListener('click', (e) => { e.preventDefault(); accShow(accM.hidden, e.detail === 0); });
    accB.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); accShow(true, true); } });
    document.addEventListener('click', (e) => { if (!accM.hidden && !e.target.closest('.acc')) accShow(false); });
    accB.parentElement.addEventListener('focusout', (e) => { if (!accM.hidden && e.relatedTarget && !e.relatedTarget.closest('.acc')) accShow(false); });
    accB.parentElement.addEventListener('keydown', (e) => {
      if (accM.hidden) return;
      if (e.key === 'Escape') return accShow(false, true);
      const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (!d || e.target === accB) return;
      e.preventDefault(); const a = $$('a', accM); a[(a.indexOf(document.activeElement) + d + a.length) % a.length].focus();
    });
  }
  /* phones: footer lists open on tap; the designer's Preview switch is a small side tab */
  const foldFoot = () => {
    const ft = $('#footer'); if (!mqPh.matches || !ft || ft.classList.contains('ft-fold')) return; ft.classList.add('ft-fold');
    $$('nav > div', ft).forEach((d) => { const h = $('h4', d), b = document.createElement('button'); b.type = 'button'; b.className = 'ft-b'; b.setAttribute('aria-expanded', 'false'); b.append(...h.childNodes); h.append(b);
      b.addEventListener('click', () => b.setAttribute('aria-expanded', String(d.classList.toggle('on')))); });
  };
  foldFoot(); mqPh.addEventListener('change', foldFoot);
  document.addEventListener('click', (e) => {
    const t = e.target.closest('.st-demo > span'), d = $('.st-demo.on'); if (t) return t.parentElement.classList.toggle('on');
    if (d && !e.target.closest('.st-demo')) d.classList.remove('on');
  });
  const lastO = store.get('rehave-last-order', null);
  if ($('#hl-hero') && lastO && lastO.no && store.get('rehave-obar-x', '') !== lastO.no) { // home: a way back to tracking after closing the site
    const b = document.createElement('div'); b.className = 'obar'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Your order');
    b.innerHTML = `<b>Order ${lastO.no}</b><a href="${url('account/track.html')}">Track</a><button type="button">Close</button>`;
    $('button', b).addEventListener('click', () => { store.set('rehave-obar-x', lastO.no); b.remove(); });
    document.body.appendChild(b);
  }

  // feedback
  let tT;
  function toast(l) {
    const t = $('#toast'); t.innerHTML = `<img src="${l.img}" alt="">Added to your bag <span class="text-[#d9bfea]">${l.v ? l.s + ' · ' : ''}${LE(l.p)}</span>`;
    t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2200);
  }
  function fly(src) {
    if (reduce) return;
    const ab = $('[data-ab="bag"]'), tg = ab && ab.offsetParent ? ab : $('#cart-btn'); // phones: fly to the app bar bag
    const a = src.getBoundingClientRect(), b = tg.getBoundingClientRect();
    if (!a.width) return;
    const im = document.createElement('img'); im.src = src.currentSrc || src.src; im.className = 'fly';
    Object.assign(im.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
    document.body.appendChild(im);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    gsap.timeline({ onComplete: () => im.remove() })
      .to(im, { x: dx, duration: 0.8, ease: 'power2.inOut' }, 0)
      .to(im, { y: dy, duration: 0.8, ease: 'back.in(1.4)' }, 0)
      .to(im, { scale: 0.08, rotation: 25, duration: 0.8, ease: 'power2.in' }, 0)
      .to(im, { opacity: 0, duration: 0.15 }, 0.65);
  }

  // every add button on the page
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.stopPropagation();
    const host = b.closest('.pcard, .vid, #vv-bar, .qv-frame');
    addProduct(b.dataset.add, host && $('img', host));
    if (b.classList.contains('sbtn')) return;
    const orig = b.dataset.orig || (b.dataset.orig = b.innerHTML);
    b.classList.add('ok'); b.innerHTML = b.classList.contains('ff-btn') ? CHECK + ' Added To Cart' : CHECK;
    clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('ok'); b.innerHTML = orig; }, 1400);
  });

  /* ---------- 1. stories ---------- */
  const seen = new Set(store.get('rehave-stories', []));
  const storyRow = $('#story-row') || document.createElement('div');
  storyRow.innerHTML = STORIES.map((s, i) => `
    <button type="button" class="story${seen.has(i) ? ' seen' : ''}" data-story="${i}" aria-label="Open ${s.label} story">
      <span class="ring"><span><img class="cut" src="${s.av}" alt=""></span></span><span class="lbl2">${s.label}</span>
    </button>`).join('');
  const sv = $('#story-view'); let si = 0, ss = 0, sTw;
  function showSlide() {
    const st = STORIES[si], sl = st.slides[ss];
    $('#sv-bars').innerHTML = st.slides.map((_, i) => `<span><i style="width:${i < ss ? 100 : 0}%"></i></span>`).join('');
    $('#sv-av').src = st.av; $('#sv-name').textContent = st.label;
    const im = $('#sv-img');
    if (sl.prod || sl.src) { im.src = sl.src || pic(P[sl.prod]); im.style.objectFit = 'contain'; im.style.padding = '90px 40px 200px'; im.style.background = 'radial-gradient(120% 80% at 50% 30%,#fff,#f1e6f8 55%,#d9bfea)'; }
    else { im.src = sl.img; im.style.objectFit = 'cover'; im.style.padding = '0'; im.style.background = '#000'; }
    $('#sv-title').textContent = sl.t; $('#sv-text').textContent = sl.x;
    gsap.fromTo(['#sv-title', '#sv-text', '#sv-cta'], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
    sTw && sTw.kill();
    sTw = gsap.to($$('#sv-bars i')[ss], { width: '100%', duration: 5, ease: 'none', onComplete: nextSlide });
  }
  function openStory(i) { si = i; ss = 0; sv.classList.add('on'); sv.setAttribute('aria-hidden', 'false'); markSeen(i); showSlide(); }
  function markSeen(i) { seen.add(i); store.set('rehave-stories', [...seen]); const b = $(`[data-story="${i}"]`); b && b.classList.add('seen'); }
  function nextSlide() {
    if (ss < STORIES[si].slides.length - 1) { ss++; return showSlide(); }
    if (si < STORIES.length - 1) { si++; ss = 0; markSeen(si); return showSlide(); }
    closeStory();
  }
  function prevSlide() {
    if (ss > 0) ss--; else if (si > 0) { si--; ss = 0; } showSlide();
  }
  function closeStory() { sTw && sTw.kill(); sv.classList.remove('on'); sv.setAttribute('aria-hidden', 'true'); }
  storyRow.addEventListener('click', (e) => { const b = e.target.closest('[data-story]'); b && openStory(+b.dataset.story); });
  $('#sv-next').addEventListener('click', nextSlide);
  $('#sv-prev').addEventListener('click', prevSlide);
  $('.js-close', sv).addEventListener('click', closeStory);
  sv.addEventListener('click', (e) => { if (e.target === sv) closeStory(); });
  $('#sv-cta').addEventListener('click', () => {
    const sl = STORIES[si].slides[ss]; closeStory();
    if (sl.tab) setTab(sl.tab);
    if (!sl.go.startsWith('#')) { location.href = url(sl.go); return; }
    const el = $(sl.go); el && el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
  let sy0 = null;
  sv.addEventListener('pointerdown', (e) => { sy0 = e.clientY; sTw && sTw.pause(); });
  sv.addEventListener('pointerup', (e) => { if (sy0 !== null && e.clientY - sy0 > 90) closeStory(); else sTw && sTw.resume(); sy0 = null; });

  /* ---------- 2. hot deals: countdown + rail ---------- */
  const navEl = $('#nav'); const navSolid = () => navEl && navEl.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', navSolid, { passive: true }); navSolid();
  const cd = $('#countdown');
  if (cd) {
  cd.innerHTML = ['Hours', 'Mins', 'Secs'].map((l, i) => `${i ? '<span class="cd-sep">:</span>' : ''}<div class="cd-unit"><div class="cd-digits"><span class="cd-d"><span>0</span></span><span class="cd-d"><span>0</span></span></div><span class="cd-l">${l}</span></div>`).join('');
  const dEls = $$('.cd-d', cd); let last = '';
  function tick() {
    const n = new Date(), end = new Date(n); end.setHours(24, 0, 0, 0);
    let s = Math.max(0, Math.floor((end - n) / 1000));
    const str = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((v) => String(v).padStart(2, '0')).join('');
    [...str].forEach((d, i) => {
      if (d === last[i]) return;
      const box = dEls[i], old = box.firstElementChild, nu = document.createElement('span'); nu.textContent = d; box.appendChild(nu);
      if (reduce || !last) { old.remove(); return; }
      gsap.fromTo(nu, { yPercent: -100 }, { yPercent: 0, duration: 0.45, ease: 'power3.out' });
      gsap.to(old, { yPercent: 100, opacity: 0, duration: 0.45, ease: 'power3.out', onComplete: () => old.remove() });
    });
    last = str;
  }
  tick(); setInterval(tick, 1000);

  const DEALS = ['cream', 'mask', 'set', 'lotion', 'dandruff', 'candy-cream', 'shampoo', 'conditioner', 'duo'];
  $('#deal-track').innerHTML = DEALS.map((id) => card(P[id], { deal: true, cls: 'rv' })).join('');
  const rail = $('#deal-rail'), bar = $('#deal-bar');
  const railProg = () => {
    const max = rail.scrollWidth - rail.clientWidth, vis = rail.clientWidth / rail.scrollWidth;
    bar.style.width = vis * 100 + '%'; bar.style.transform = `translateX(${max ? (rail.scrollLeft / max) * (1 / vis - 1) * 100 : 0}%)`;
  };
  rail.addEventListener('scroll', railProg, { passive: true }); addEventListener('resize', railProg); railProg();
  $$('[data-rail]').forEach((b) => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * 300, behavior: 'smooth' })));
  // mouse drag (touch scrolls natively)
  let dx0 = null, sl0 = 0, moved = false;
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.target.closest('button')) return; dx0 = e.clientX; sl0 = rail.scrollLeft; moved = false; });
  addEventListener('pointermove', (e) => { if (dx0 === null) return; const d = e.clientX - dx0; if (Math.abs(d) > 4) { moved = true; rail.classList.add('drag'); } rail.scrollLeft = sl0 - d; });
  addEventListener('pointerup', () => { if (dx0 === null) return; dx0 = null; rail.classList.remove('drag'); });
  rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  rail.addEventListener('dragstart', (e) => e.preventDefault());
  }

  /* ---------- 3. best sellers: tabs ---------- */
  const LISTS = {
    best: () => [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 6),
    top: () => [...PRODUCTS].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 6),
    new: () => [...PRODUCTS.filter((p) => p.isNew), P['candy'], P['duo']].slice(0, 6),
  };
  const grid = $('#best-grid'), tabs = $('#tabs'), ind = tabs && $('.tab-ind', tabs);
  const moveInd = () => { if (!tabs) return; const b = $('[aria-selected="true"]', tabs); ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  function renderGrid(animate) {
    if (!grid) return;
    const key = $('[aria-selected="true"]', tabs).dataset.tab;
    grid.innerHTML = LISTS[key]().map((p) => card(p)).join('');
    if (animate && !reduce) gsap.from($$('.pcard', grid), { y: 40, opacity: 0, duration: 0.7, stagger: 0.07, ease: 'back.out(1.4)', clearProps: 'transform' });
  }
  function setTab(k) {
    if (!tabs) return;
    const b = $(`[data-tab="${k}"]`, tabs); if (!b || b.getAttribute('aria-selected') === 'true') return;
    $$('[data-tab]', tabs).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    moveInd(); renderGrid(true);
  }
  tabs && tabs.addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); b && setTab(b.dataset.tab); });
  addEventListener('resize', moveInd);
  renderGrid(false); grid && $$('.pcard', grid).forEach((c) => c.classList.add('rv')); moveInd();
  document.fonts && document.fonts.ready.then(moveInd);

  /* ---------- 3b. shop by hair goal (accordion -> each goal opens its category page) ---------- */
  const GOALS = [
    { id: 'soft', k: 'For curls & frizz', t: 'Softness & definition', ids: ['cream', 'leavein'], img: PI + 'caf-cream.webp', s: .3, g: 'linear-gradient(160deg,#f4ecfa 0%,#d9c1ec 100%)' },
    { id: 'repair', k: 'For dry, tired ends', t: 'Deep repair', ids: ['mask'], img: PI + 'caf-mask.webp', s: .42, g: 'linear-gradient(160deg,#f8eef4 0%,#e3c2d9 100%)' },
    { id: 'scalp', k: 'For thinning & shedding', t: 'Scalp & growth', ids: ['lotion', 'dandruff'], img: PI + 'caf-lotion.webp', s: .6, g: 'linear-gradient(160deg,#eef0fa 0%,#c6c8ee 100%)' },
    { id: 'wash', k: 'For a gentle clean', t: 'Wash day', ids: ['shampoo', 'conditioner'], img: PI + 'caf-shampoo.webp', s: .6, g: 'linear-gradient(160deg,#f1ebfb 0%,#cbb8ef 100%)' },
    { id: 'curly', k: 'For curly & kids\' hair', t: 'Curly care', ids: ['candy-shampoo', 'candy-conditioner', 'candy-cream', 'candy-mask'], img: PI + 'candy-cream.webp', s: .32, g: 'linear-gradient(160deg,#fbeef6 0%,#e6c6e4 100%)' },
    { id: 'ritual', k: 'For the full routine', t: 'Rituals & bundles', ids: ['duo', 'wash', 'set', 'candy'], img: PI + 'set-caffiplus.webp', s: .4, g: 'linear-gradient(160deg,#9a78b8 0%,#5b3f78 100%)', dark: true },
  ];
  const goalRow = $('#goal-row');
  if (goalRow) {
    goalRow.innerHTML = GOALS.map((g, i) => {
      const ps = g.ids.map((x) => P[x]), from = Math.min(...ps.map((p) => p.price));
      return `<article class="goal${i ? '' : ' on'}${g.dark ? ' dark' : ''}" style="--g:${g.g};--s:${g.s}" data-goal="${g.id}" tabindex="0" role="link" aria-label="Shop ${g.t}">
        <span class="goal-num" aria-hidden="true">0${i + 1}</span>
        <span class="goal-v" aria-hidden="true">${g.t}</span>
        <img class="goal-img" src="${g.img}" alt="" loading="lazy">
        <div class="goal-body">
          <p class="goal-k">${g.k}</p>
          <h3 class="goal-t">${g.t}</h3>
          <p class="goal-m">${ps.length} product${ps.length > 1 ? 's' : ''} &middot; from ${LE2(from)}</p>
          <span class="goal-cta">Shop now <span aria-hidden="true">&rarr;</span></span>
        </div>
      </article>`;
    }).join('');
    const wide = matchMedia('(min-width: 810px)');
    const openGoal = (el) => { if (!el || el.classList.contains('on')) return; $$('.goal', goalRow).forEach((x) => x.classList.toggle('on', x === el)); };
    goalRow.addEventListener('mouseover', (e) => wide.matches && openGoal(e.target.closest('.goal')));
    goalRow.addEventListener('focusin', (e) => wide.matches && openGoal(e.target.closest('.goal')));
    goalRow.addEventListener('click', (e) => {
      const el = e.target.closest('.goal'); if (!el) return;
      if (wide.matches && !el.classList.contains('on')) { openGoal(el); return; } // touch tablets: first tap opens
      location.href = catHref(el.dataset.goal);
    });
    goalRow.addEventListener('keydown', (e) => { const el = e.target.closest('.goal'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); location.href = catHref(el.dataset.goal); } });
  }

  /* ---------- 4. bundle builder ---------- */
  const SINGLES = PRODUCTS.filter((p) => p.single);
  const RATE = { 2: 0.1, 3: 0.2 };
  let pick = [];
  const chips = $('#chips'), tray = $('#tray'), slots = new Map();
  if (chips) {
  chips.innerHTML = SINGLES.map((p) => `<button type="button" class="chip" data-pick="${p.id}" aria-pressed="false"><img src="${p.img}" alt="">${p.name.replace('Caffiplus ', '').replace('Grow & Glow ', '')}</button>`).join('');
  const POS = { 1: [29], 2: [12, 46], 3: [2, 29, 56] };
  const money = { sub: 0, off: 0, tot: 0 };
  function renderBundle() {
    $$('[data-pick]', chips).forEach((c) => {
      const on = pick.includes(c.dataset.pick);
      c.setAttribute('aria-pressed', String(on)); c.disabled = !on && pick.length >= 3;
    });
    $('#tray-hint').style.opacity = pick.length ? 0 : 1;
    // tray slots
    slots.forEach((el, id) => { if (!pick.includes(id)) { slots.delete(id); gsap.to(el, { y: 160, opacity: 0, rotation: 10, duration: 0.45, ease: 'power3.in', onComplete: () => el.remove() }); } });
    pick.forEach((id, i) => {
      let el = slots.get(id); const left = POS[pick.length][i] + '%';
      if (!el) {
        el = document.createElement('img'); el.src = P[id].img; el.alt = ''; el.className = 'slot'; el.style.left = left; tray.appendChild(el); slots.set(id, el);
        reduce || gsap.from(el, { y: 180, opacity: 0, rotation: -12, scale: 0.7, duration: 0.8, ease: 'back.out(1.5)' });
      } else gsap.to(el, { left, duration: 0.6, ease: 'power3.out' });
      el.style.zIndex = pick.length === 3 && i === 1 ? 2 : 1;
    });
    $$('.b-pip').forEach((p) => p.classList.toggle('on', +p.dataset.pip <= pick.length));
    $('#b-step').textContent = `${pick.length} / 3`;
    $('#b-lines').innerHTML = pick.length ? pick.map((id) => `<li class="flex justify-between"><span>${P[id].name}</span><span>${LE(P[id].price)}</span></li>`).join('')
      : '<li class="text-[#999]">Nothing picked yet. Choose at least two.</li>';
    const sub = pick.reduce((a, id) => a + P[id].price, 0), rate = RATE[pick.length] || 0, offV = Math.round(sub * rate);
    $('#b-off-l').textContent = rate ? `Bundle saving (${rate * 100}%)` : 'Pick 2 to save 10%';
    gsap.to(money, { sub, off: offV, tot: sub - offV, duration: reduce ? 0 : 0.6, ease: 'power2.out', onUpdate: () => {
      $('#b-sub').textContent = LE(money.sub); $('#b-off').textContent = '- ' + LE(money.off); $('#b-total').textContent = LE(money.tot);
    } });
    $('#b-add').disabled = pick.length < 2;
  }
  chips.addEventListener('click', (e) => {
    const c = e.target.closest('[data-pick]'); if (!c) return; const id = c.dataset.pick;
    pick = pick.includes(id) ? pick.filter((x) => x !== id) : pick.length < 3 ? [...pick, id] : pick;
    renderBundle();
  });
  $('#b-add').addEventListener('click', () => {
    const sub = pick.reduce((a, id) => a + P[id].price, 0), tot = sub - Math.round(sub * (RATE[pick.length] || 0));
    const ids = [...pick].sort();
    addLine({ k: 'b:' + ids.join('+'), n: 'My ritual bundle', s: pick.map((id) => P[id].name.replace('Caffiplus ', '')).join(' + '), img: P[pick[0]].img, p: tot }, slots.get(pick[0]));
    pick = []; renderBundle();
  });
  renderBundle();
  $('#bundle-grid').innerHTML = ['duo', 'wash', 'set'].map((id) => card(P[id], { cls: 'rv' })).join('');
  }

  /* ---------- 5. shoppable videos ---------- */
  $$('.vtag').forEach((t) => {
    const p = P[t.dataset.p];
    t.innerHTML = `<img src="${pic(p)}" alt=""><span class="min-w-0"><span class="block truncate text-[15px] font-medium leading-tight">${p.name}</span><span class="text-[15px] text-[#545454]">${LE(p.price)}</span></span><button type="button" class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">${PLUS}</button>`;
  });
  const vv = $('#video-view'), vvid = $('#vv-video'), snd = $('#vv-sound');
  const SND_ON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  const SND_OFF = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4zM16 9.5l5 5m0-5-5 5"/></svg>';
  const sndIcon = () => (snd.innerHTML = vvid.muted ? SND_OFF : SND_ON);
  $('#ticker')?.addEventListener('click', (e) => {
    const v = e.target.closest('.vid'); if (!v || e.target.closest('[data-add]')) return;
    const p = P[v.dataset.p];
    vvid.src = v.dataset.vid; vvid.muted = false; vvid.currentTime = 0; vvid.play().catch(() => { vvid.muted = true; vvid.play().catch(() => {}); sndIcon(); });
    sndIcon();
    $('#vv-bar').innerHTML = `<img src="${pic(p)}" alt=""><span class="min-w-0"><span class="block truncate text-[16px] font-medium leading-tight">${p.name}</span><span class="text-[15px] text-[#545454]">${LE(p.price)} <s class="text-[#999]">${LE(p.old)}</s></span></span><button type="button" class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">${PLUS}</button>`;
    vv.classList.add('on'); vv.setAttribute('aria-hidden', 'false');
  });
  snd.addEventListener('click', () => { vvid.muted = !vvid.muted; sndIcon(); });
  const closeVideo = () => { vv.classList.remove('on'); vv.setAttribute('aria-hidden', 'true'); vvid.pause(); };
  $('.js-close', vv).addEventListener('click', closeVideo);
  vv.addEventListener('click', (e) => { if (e.target === vv) closeVideo(); });

  const qv = $('#qv-view');
  function quickView(id) {
    const p = P[id];
    $('#qv-img').src = pic(p); $('#qv-img').alt = p.name;
    $('#qv-badges').innerHTML = `<span class="badge off">-${off(p)}%</span>` + p.badges.map((x) => `<span class="badge lav">${x}</span>`).join('');
    $('#qv-name').textContent = p.name;
    let qvc = $('#qv-cat'), cid = CAT_OF[id], cc = CATS.find((x) => x.id === cid);
    if (!qvc) { qvc = document.createElement('a'); qvc.id = 'qv-cat'; qvc.className = 'qv-cat'; $('#qv-name').after(qvc); }
    qvc.hidden = !cc || document.getElementById('shop')?.dataset.cat === cid; // already on that page
    if (cc) { qvc.href = catHref(cid); qvc.innerHTML = `More in ${cc.t} <span aria-hidden="true">&rarr;</span>`; }
    qvId = VAR[id] ? id : null;
    let qvv = $('#qv-var');
    if (!qvv) { qvv = document.createElement('div'); qvv.id = 'qv-var'; $('#qv-price').parentNode.after(qvv); }
    qvv.innerHTML = varPick(id); qvv.hidden = !VAR[id];
    qvFill(id);
    $('#qv-desc').textContent = desc(p);
    let qvd = $('#qv-more'); if (!qvd) { qvd = document.createElement('a'); qvd.id = 'qv-more'; qvd.className = 'qv-more'; $('#qv-desc').after(qvd); }
    qvd.href = prodHref(id); qvd.innerHTML = 'View full details <span aria-hidden="true">&rarr;</span>';
    $('#qv-add').dataset.add = id;
    qv.classList.add('on'); qv.setAttribute('aria-hidden', 'false');
  }
  function qvFill(id) {
    const p = P[id], x = VAR[id] ? vInfo(id) : { size: p.size, price: p.price, old: p.old };
    $('#qv-meta').innerHTML = `${VAR[id] ? '' : x.size + ' · '}${stars(p.rating)} <span>(${p.reviews} reviews)</span>`;
    $('#qv-price').textContent = LE2(x.price); $('#qv-old').textContent = LE2(x.old);
  }
  const closeQV = () => { qv.classList.remove('on'); qv.setAttribute('aria-hidden', 'true'); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-qv]'); b && quickView(b.dataset.qv); });
  document.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const b = e.target.closest && e.target.closest('.ff-media[data-qv]'); if (b) { e.preventDefault(); quickView(b.dataset.qv); } });
  $('.js-close', qv).addEventListener('click', closeQV);
  qv.addEventListener('click', (e) => { if (e.target === qv) closeQV(); });
  $('#qv-add').addEventListener('click', () => setTimeout(closeQV, 350));

  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeStory(); closeVideo(); closeCart(); closeQV(); closeSheet(); }
    if (sv.classList.contains('on')) { if (e.key === 'ArrowRight') nextSlide(); if (e.key === 'ArrowLeft') prevSlide(); }
  });

  /* ---------- 6. offers: copy codes + scratch card ---------- */
  $$('.code-pill').forEach((b) => b.addEventListener('click', () => {
    const ic = $('.code-ic', b);
    (navigator.clipboard ? navigator.clipboard.writeText(b.dataset.code) : Promise.reject()).catch(() => {});
    b.classList.add('ok'); ic.textContent = 'Copied';
    reduce || gsap.fromTo(b, { scale: 0.94 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.4)' });
    setTimeout(() => { b.classList.remove('ok'); ic.textContent = 'Copy'; }, 1800);
  }));

  const cv = $('#scratch'), cx = cv && cv.getContext('2d');
  if (cv) { // home page only (shop pages have no scratch card)
  let scratched = false;
  function paintScratch() {
    if (scratched) return;
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    if (!r.width) return;
    cv.width = r.width * d; cv.height = r.height * d; cx.setTransform(d, 0, 0, d, 0, 0);
    const g = cx.createLinearGradient(0, 0, r.width, r.height); g.addColorStop(0, '#9670b4'); g.addColorStop(0.55, '#d9bfea'); g.addColorStop(1, '#b896d0');
    cx.globalCompositeOperation = 'source-over'; cx.fillStyle = g; cx.fillRect(0, 0, r.width, r.height);
    cx.fillStyle = 'rgba(255,255,255,.18)';
    for (let i = 0; i < 70; i++) { cx.beginPath(); cx.arc(Math.random() * r.width, Math.random() * r.height, Math.random() * 2.2 + 0.4, 0, 7); cx.fill(); }
    cx.fillStyle = '#fff'; cx.textAlign = 'center';
    cx.font = '700 14px "DM Sans"'; cx.fillText('MYSTERY OFFER', r.width / 2, r.height / 2 - 30);
    cx.font = '700 34px "DM Sans"'; cx.fillText('Scratch me', r.width / 2, r.height / 2 + 14);
    cx.font = '400 14px "DM Sans"'; cx.fillText('Drag your finger or mouse', r.width / 2, r.height / 2 + 42);
  }
  let scr = false, n = 0;
  const scratchAt = (e) => {
    const r = cv.getBoundingClientRect(), z = r.width / cv.offsetWidth || 1;
    cx.globalCompositeOperation = 'destination-out'; cx.beginPath();
    cx.arc((e.clientX - r.left) / z, (e.clientY - r.top) / z, 26, 0, 7); cx.fill();
    if (++n % 12 === 0) {
      const data = cx.getImageData(0, 0, cv.width, cv.height).data; let clear = 0;
      for (let i = 3; i < data.length; i += 64) if (data[i] === 0) clear++;
      if (clear / (data.length / 64) > 0.45) { scratched = true; cv.classList.add('done'); reduce || gsap.fromTo(cv.parentElement, { scale: 0.97 }, { scale: 1, duration: 0.8, ease: 'elastic.out(1,0.4)' }); }
    }
  };
  cv.addEventListener('pointerdown', (e) => { scr = true; cv.setPointerCapture(e.pointerId); scratchAt(e); });
  cv.addEventListener('pointermove', (e) => scr && scratchAt(e));
  cv.addEventListener('pointerup', () => (scr = false));
  paintScratch();
  document.fonts && document.fonts.ready.then(paintScratch);
  addEventListener('resize', paintScratch);
  }

  /* ---------- reveals + refresh ---------- */
  renderCart();
  if (!reduce) {
    gsap.set('.pcard.rv', { opacity: 0, y: 50 });
    ScrollTrigger.batch('.pcard.rv', { start: 'top 92%', once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'back.out(1.3)', overwrite: true, clearProps: 'transform' }) });
    $$('.story').forEach((s, i) => gsap.from(s, { scale: 0.6, opacity: 0, duration: 0.7, delay: i * 0.06, ease: 'back.out(1.8)', scrollTrigger: { trigger: '#story-row', start: 'top 90%', once: true } }));
    gsap.from('.goal', { y: 70, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', transition: 'none', clearProps: 'transform,opacity,transition', scrollTrigger: { trigger: '#goal-row', start: 'top 88%', once: true } });
    $$('.stock > span').forEach((s) => gsap.from(s, { scaleX: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: s, start: 'top 95%', once: true } }));
  }
  ScrollTrigger.refresh();
  // web-font swap (DM Sans) changes text heights after first layout: re-measure every trigger
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
