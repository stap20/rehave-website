/* Rehave product page: product.html?p=<slug>[&j=story|blocks|path|tabs] and lab/journey-ideas.html (data-mode="ideas").
   Built by build-product.py from index.html. Content: assets/pdp-data.js. Cards, cart, wishlist, variants and quick
   view come from shop.js (window.Rehave) and mix.js (Rehave.cards), so everything stays in sync with the rest of the site. */
(function () {
  const R = window.Rehave, root = document.getElementById('pdp'), DATA = window.REHAVE_PDP;
  if (!R || !R.cards || !root || !DATA) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { P, VAR, CATS, CAT_OF, store, LE } = R, C = R.cards, IDS = Object.keys(P);
  const MODE = root.dataset.mode, Q = new URLSearchParams(location.search);
  const BY_SLUG = Object.fromEntries(IDS.map((id) => [P[id].slug, id]));
  // v119 phones, for the client to pick: ?m=a = shorter, tap for more (default) · ?m=b = everything open
  const PH = matchMedia('(max-width: 809px)').matches, SHORT = PH && Q.get('m') !== 'b';
  const JOURNEYS = ['story', 'blocks', 'path', 'tabs'];
  const PI = 'assets/img/p/', SQ = (id) => `${PI}sq/${id}.webp`;
  const POSTER = { soft: 'poster-caffiplus', repair: 'poster-caffiplus', scalp: 'poster-hairfall', wash: 'poster-dandruff', curly: 'poster-curly', ritual: 'poster-caffiplus' };
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
  const ARR = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'}"/></svg>`;
  const ICON = {
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M9 7 4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10h-2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/></svg>',
    link: '<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    wa: window.Rehave.WA,
    gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6-0 6-1.5S14 5 12 9"/></svg>',
    zoom: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4M11 8v6M8 11h6"/></svg>',
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const vx = (id) => (VAR[id] ? R.vInfo(id) : P[id]);
  const offOf = (id) => { const x = vx(id); return Math.round((1 - x.price / x.old) * 100); };
  const catOf = (id) => CATS.find((c) => c.id === CAT_OF[id]);
  const ingsOf = (id) => (P[id].bundle ? [...new Set(C.BITEMS[id].flatMap((i) => C.ING[i]))] : C.ING[id]);
  const stars = (r, cls = 'pd-stars') => `<span class="${cls}" style="--r:${(r / 5 * 100).toFixed(1)}%" aria-label="${r.toFixed(1)} out of 5"><i>★★★★★</i><b>★★★★★</b></span>`;
  const varLabel = (id) => (VAR[id] ? `${R.vInfo(id).size} · ${R.vInfo(id).scent}` : P[id].size);
  const info = (id) => DATA.D[id] || {};

  /* add n of the current variant (first one flies + toasts through mix.js, the rest just raise the qty) */
  function addN(id, n, src) {
    C.addProduct(id, src);
    if (n > 1) { const cart = store.get('rehave-cart', []), l = cart.find((x) => x.k === R.vKey(id)); if (l) { l.q += n - 1; store.set('rehave-cart', cart); R.sync(); } }
  }

  /* ---------- 1. gallery ---------- */
  function slidesOf(id) {
    const p = P[id], d = info(id);
    if (d.gallery && d.gallery.length) return [{ t: 'blob' }, ...d.gallery.map((src) => ({ t: 'img', src }))];
    const s = [{ t: 'blob' }, { t: 'img', src: SQ(id) }];
    if (id === 'cream') s.push({ t: 'img', src: 'assets/img/z/rehave-jar.webp', fit: 'contain' });
    if (p.bundle) C.BITEMS[id].forEach((i) => s.push({ t: 'img', src: SQ(i), cap: P[i].name }));
    s.push({ t: 'ing' });
    s.push({ t: 'img', src: `${PI}${POSTER[CAT_OF[id]]}.webp`, cap: 'From our campaign' });
    return s;
  }
  const slideHTML = (id, s, i) => {
    const p = P[id];
    if (s.t === 'blob') return `<div class="pd-slide pd-s-blob">${C.blobArt(p, 3)}</div>`;
    if (s.t === 'ing') return `<div class="pd-slide pd-s-ing" style="--g:${C.GRAD[id]}"><small>What's inside</small><ul>${ingsOf(id).slice(0, 5).map((x) => `<li><i></i><b>${x}</b>${C.BENEFIT[x] ? `<span>${C.BENEFIT[x]}</span>` : ''}</li>`).join('')}</ul><img src="${C.cut(p)}" alt=""></div>`;
    return `<div class="pd-slide pd-s-img${s.fit ? ' fit' : ''}"><img src="${s.src}" alt="${esc(s.cap || p.name)}" loading="${i ? 'lazy' : 'eager'}" draggable="false">${s.cap ? `<span class="pd-cap">${esc(s.cap)}</span>` : ''}</div>`;
  };
  const thumbHTML = (id, s, i) => {
    const p = P[id], src = s.t === 'blob' ? C.cut(p) : s.t === 'ing' ? null : s.src;
    return `<button type="button" class="pd-th${i ? '' : ' on'}${s.t === 'blob' ? ' blob' : ''}" data-th="${i}" aria-label="Show image ${i + 1}" style="--g:${C.GRAD[id]}">${src ? `<img src="${src}" alt="" loading="lazy">` : '<span>Ingredients</span>'}</button>`;
  };
  function galleryHTML(id) {
    const s = slidesOf(id);
    return `<div class="pd-gal" data-n="${s.length}">
      <div class="pd-thumbs" role="tablist">${s.map((x, i) => thumbHTML(id, x, i)).join('')}</div>
      <div class="pd-stage" style="--g:${C.GRAD[id]}">
        <div class="pd-track">${s.map((x, i) => slideHTML(id, x, i)).join('')}</div>
        <div class="c-tags pd-tags"><span class="c-off" data-voff="${id}">-${offOf(id)}%</span>${P[id].badges.slice(0, 2).map((b) => `<span class="pd-badge">${b}</span>`).join('')}</div>
        <button type="button" class="pd-nav prev" data-gnav="-1" aria-label="Previous image">${ARR(-1)}</button>
        <button type="button" class="pd-nav next" data-gnav="1" aria-label="Next image">${ARR(1)}</button>
        <button type="button" class="pd-zoom" data-lb aria-label="Open full screen">${ICON.zoom}</button>
        <span class="pd-count"><b>1</b> / ${s.length}</span>
      </div></div>`;
  }
  function wireGallery(id) {
    const gal = $('.pd-gal', root); if (!gal) return;
    const track = $('.pd-track', gal), n = +gal.dataset.n, stage = $('.pd-stage', gal);
    let cur = 0;
    const go = (i) => {
      cur = (i + n) % n; track.style.transform = `translateX(${-cur * 100}%)`;
      $$('.pd-th', gal).forEach((t, k) => t.classList.toggle('on', k === cur));
      $('.pd-count b', gal).textContent = cur + 1;
      const th = $$('.pd-th', gal)[cur]; th && th.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    };
    gal.addEventListener('click', (e) => {
      const t = e.target.closest('[data-th]'); if (t) return go(+t.dataset.th);
      const g = e.target.closest('[data-gnav]'); if (g) return go(cur + +g.dataset.gnav);
      if (e.target.closest('[data-lb]') || (e.target.closest('.pd-slide') && !moved)) openLB(id, cur);
    });
    // hover zoom on photo slides
    stage.addEventListener('mousemove', (e) => {
      const sl = track.children[cur]; if (!sl.classList.contains('pd-s-img')) return;
      const r = stage.getBoundingClientRect(), im = $('img', sl);
      im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; im.classList.add('zm');
    });
    stage.addEventListener('mouseleave', () => $$('img.zm', stage).forEach((im) => im.classList.remove('zm')));
    // swipe
    let x0 = null, moved = false;
    stage.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') return; x0 = e.clientX; moved = false; });
    stage.addEventListener('pointerup', (e) => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) { moved = true; go(cur + (dx < 0 ? 1 : -1)); setTimeout(() => { moved = false; }, 50); } });
    gal._go = go;
  }
  // lightbox
  let lb;
  function openLB(id, start) {
    const s = slidesOf(id); let cur = start;
    if (!lb) { lb = document.createElement('div'); lb.className = 'pd-lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Product images'); document.body.appendChild(lb); }
    const draw = () => { lb.innerHTML = `<button type="button" class="pd-lb-x" aria-label="Close">&#10005;</button>
      <button type="button" class="pd-lb-n prev" aria-label="Previous">${ARR(-1)}</button><div class="pd-lb-in" style="--g:${C.GRAD[id]}">${slideHTML(id, s[cur], 1)}</div><button type="button" class="pd-lb-n next" aria-label="Next">${ARR(1)}</button>
      <div class="pd-lb-dots">${s.map((_, i) => `<i class="${i === cur ? 'on' : ''}"></i>`).join('')}</div>`; };
    draw(); lb.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    const close = () => { lb.classList.remove('on'); document.documentElement.style.overflow = ''; removeEventListener('keydown', key); };
    const step = (d) => { cur = (cur + d + s.length) % s.length; draw(); };
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    addEventListener('keydown', key);
    lb.onclick = (e) => { if (e.target.closest('.pd-lb-x') || e.target === lb) close(); else if (e.target.closest('.pd-lb-n')) step(e.target.closest('.next') ? 1 : -1); };
  }

  /* ---------- 2. buy box ---------- */
  const stockHTML = (p) => p.stock <= 0 ? '<p class="pd-stock out"><i></i>Out of stock</p>'
    : p.stock <= 10 ? `<p class="pd-stock low"><i></i>Only ${p.stock} left in stock<span class="pd-sbar"><b style="width:${Math.max(8, p.stock / p.cap * 100)}%"></b></span></p>`
      : '<p class="pd-stock in"><i></i>In stock, ready to ship</p>';
  function buyHTML(id) {
    const p = P[id], c = catOf(id), x = vx(id), d = info(id), out = p.stock <= 0;
    return `<div class="pd-buy">
      ${c ? `<a class="pd-cat" href="${R.catHref(c.id)}">${c.full}</a>` : ''}
      <h1 class="pd-name">${p.name}</h1>
      ${d.hook ? `<p class="pd-hook">${d.hook}</p>` : ''}
      <div class="pd-rate"><a href="#pd-reviews">${stars(p.rating)}<b>${p.rating.toFixed(1)}</b><span>(${p.reviews} reviews)</span></a><span class="pd-sold">${p.sold.toLocaleString('en-US')} sold</span></div>
      <div class="pd-price"><b data-vnow="${id}">${LE(x.price)}</b><s data-vold="${id}">${LE(x.old)}</s><span class="pd-off" data-voff="${id}">-${offOf(id)}%</span></div>
      <p class="pd-save" data-vsave="${id}">&#9825; You save ${LE(x.old - x.price)}</p>
      ${stockHTML(p)}
      ${VAR[id] ? R.varPick(id) : `<div class="pd-size"><span>Size</span><b>${p.size}</b></div>`}
      ${p.bundle ? `<p class="pd-gift">${ICON.gift}<span><b>Free gift</b> with this set, while stock lasts</span></p>${C.insideList(C.BITEMS[id]).replace('<details class="bn-inside">', '<details class="bn-inside pd-inside" open>')}` : ''}
      ${out ? `<div class="pd-oos"><button type="button" class="pd-btn" data-notify>Notify me when it's back</button><p class="pd-note" hidden>Thanks! We will let you know. (Demo: not connected yet.)</p></div>`
        : `<div class="pd-row"><div class="pd-qty" aria-label="Quantity"><button type="button" data-qn="-1" aria-label="Less">−</button><input type="number" min="1" max="${p.stock}" value="1" aria-label="Quantity"><button type="button" data-qn="1" aria-label="More">+</button></div>
        <button type="button" class="pd-btn pd-add" data-pd-add>${C.BAG}<span>Add to cart</span></button>
        <button type="button" class="pd-heart c-heart" data-wish="${id}" aria-pressed="${C.wish.has(id)}" aria-label="Save ${esc(p.name)}">${C.HEART}</button></div>
        <button type="button" class="pd-btn pd-now" data-pd-now>Buy it now</button>`}
      <div class="pd-share"><span>Share</span><button type="button" data-copy>${ICON.link}<em>Copy link</em></button><a href="https://wa.me/?text=${encodeURIComponent(p.name + ' ' + location.href)}" target="_blank" rel="noopener">${ICON.wa}<em>WhatsApp</em></a></div>
      <ul class="pd-trust"><li>${ICON.truck}<span><b>Free delivery</b> over LE 500</span></li><li>${ICON.cash}<span><b>Cash on delivery</b> all over Egypt</span></li><li>${ICON.back}<span><b>14-day returns</b> unopened</span></li><li>${ICON.leaf}<span><b>No sulfates</b>, silicones or parabens</span></li></ul>
      <a class="pd-cq" href="consult.html"><span class="pd-cq-i" aria-hidden="true">?</span><span><b>Not sure it suits your hair?</b> Ask our expert, free</span><i aria-hidden="true">&rarr;</i></a>
    </div>`;
  }
  function wireBuy(id) {
    const box = $('.pd-buy', root); if (!box) return;
    const qty = $('.pd-qty input', box), img = () => $('.pd-s-blob .fl-cut', root);
    const n = () => Math.max(1, Math.min(+qty.value || 1, P[id].stock));
    box.addEventListener('click', (e) => {
      const q = e.target.closest('[data-qn]'); if (q) { qty.value = Math.max(1, Math.min(P[id].stock, n() + +q.dataset.qn)); return; }
      if (e.target.closest('[data-pd-add]')) { addN(id, n(), img()); flash(e.target.closest('[data-pd-add]')); return; }
      if (e.target.closest('[data-pd-now]')) { addN(id, n(), img()); setTimeout(R.openCart, 500); return; }
      if (e.target.closest('[data-notify]')) { $('.pd-note', box).hidden = false; return; }
      const cp = e.target.closest('[data-copy]');
      if (cp) { (navigator.clipboard ? navigator.clipboard.writeText(location.href) : Promise.reject()).catch(() => {}); $('em', cp).textContent = 'Copied'; setTimeout(() => { $('em', cp).textContent = 'Copy link'; }, 1600); }
    });
  }
  function flash(b) {
    if (!b) return; const o = b.dataset.o || (b.dataset.o = b.innerHTML);
    b.classList.add('ok'); b.innerHTML = `${CHECK}<span>Added</span>`; clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('ok'); b.innerHTML = o; }, 1400);
  }

  /* ---------- 3. sticky bar ---------- */
  function stickyHTML(id) {
    const p = P[id];
    return `<div class="pd-bar" aria-hidden="true"><div class="pd-bar-in"><img src="${C.cut(p)}" alt=""><div class="pd-bar-t"><b>${p.name}</b><span data-pd-var>${varLabel(id)}</span></div>
      <div class="pd-bar-p"><b data-vnow="${id}">${LE(vx(id).price)}</b><s data-vold="${id}">${LE(vx(id).old)}</s></div>
      ${p.stock > 0 ? `<button type="button" class="pd-btn" data-bar-add>${C.BAG}<span>Add to cart</span></button>` : '<span class="pd-stock out"><i></i>Out of stock</span>'}</div></div>`;
  }
  function wireSticky(id) {
    const bar = $('.pd-bar'), buy = $('.pd-buy .pd-row, .pd-buy .pd-oos', root); if (!bar || !buy) return;
    let past = false, end = false; const set = () => { const on = past && !end; bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', String(!on)); };
    new IntersectionObserver(([en]) => { past = !en.isIntersecting && en.boundingClientRect.top < 0; set(); }).observe(buy);
    const ft = PH && $('#footer'); if (ft) new IntersectionObserver(([en]) => { end = en.isIntersecting; set(); }).observe(ft); // phones: out of the way at the footer
    bar.addEventListener('click', (e) => { const b = e.target.closest('[data-bar-add]'); if (b) { addN(id, 1, $('img', bar)); flash(b); } });
  }

  /* ---------- 4. journey description (4 styles: the client picks one in lab/journey-ideas.html) ---------- */
  function stepsOf(id) {
    const d = info(id);
    if (d.how) return d.how.map(([t, x]) => ({ t, x }));
    return C.BITEMS[id].map((i) => ({ t: P[i].name.replace('Caffiplus ', ''), x: C.FDESC[i] || '', img: C.cut(P[i]) }));
  }
  const ingCards = (id) => ingsOf(id).filter((x) => C.BENEFIT[x]).slice(0, 6).map((x, i) => `<li style="--i:${i}"><b>${x}</b><span>${C.BENEFIT[x]}</span></li>`).join('');
  const stepList = (id) => `<ol class="pj-steps">${stepsOf(id).map((s, i) => `<li><span class="n">${i + 1}</span>${s.img ? `<img src="${s.img}" alt="">` : ''}<div><b>${s.t}</b><p>${s.x}</p></div></li>`).join('')}</ol>`;
  const timeline = (id) => `<ol class="pj-time">${(info(id).results || []).map(([w, t]) => `<li><small>${w}</small><p>${t}</p></li>`).join('')}</ol>`;
  const faqHTML = (id) => (info(id).faq || []).length ? `<div class="pj-faq"><h3>Questions, <em>answered</em></h3>${info(id).faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>` : '';
  const art = (id) => `<div class="pj-art" style="--g:${C.GRAD[id]}">${C.blobArt(P[id], 6)}</div>`;
  const CH = ['The problem', 'Key ingredients', 'How to use', 'What to expect'];
  // v93 story (A): the pinned picture changes per chapter (product · ingredients · photo · campaign), and on
  // products with several scents each chapter also shows the next scent's blob colour + a chip that picks it
  const scentsOf = (id) => (VAR[id] && VAR[id].scents.length > 1 ? VAR[id].scents : []);
  function storyArt(id) {
    const p = P[id], d = info(id), photo = (d.gallery && d.gallery[0]) || SQ(id), sc = scentsOf(id);
    const blob = C.blobArt(p, 6).replace(' data-sblob=', ' data-stblob=').replace(/--sc:[^;]*;/, '');
    const bub = ingsOf(id).filter((x) => !/free|alcohol/i.test(x)).slice(0, 3).map((x) => `<i>${x}</i>`).join('');
    return `<div class="pj-art pj-stack" data-ch="0" style="--g:${C.GRAD[id]}${sc.length ? `;--sc:${R.SB[sc[0]] || '#e4d6f1'}` : ''}">
      <div class="pj-ly on" data-ly="0">${blob}</div>
      <div class="pj-ly" data-ly="1">${blob}<span class="pj-bubbles pj-fly">${bub}</span></div>
      <div class="pj-ly pj-ph" data-ly="2"><img src="${photo}" alt="${esc(p.name)}" loading="lazy"><span class="pd-cap">${p.bundle ? 'Everything inside' : 'Apply, massage, glow'}</span></div>
      <div class="pj-ly pj-ph" data-ly="3"><img src="${PI}${POSTER[CAT_OF[id]]}.webp" alt="" loading="lazy"><span class="pd-cap">Real results, real routine</span></div>
      ${sc.length ? `<button type="button" class="pj-chip" data-pick="0" aria-pressed="false"><i style="background:${R.SW[sc[0]] || '#ddd'}"></i><span>${sc[0]}</span><b>Choose</b></button>` : ''}</div>`;
  }
  function journeyHTML(id, j) {
    const p = P[id], d = info(id), pr = d.problem || ['', ''];
    const head = `<div class="pj-head"><p class="s-eyebrow">The ${p.bundle ? 'routine' : 'story'}</p><h2>From <em>problem</em> to <em>glow</em></h2></div>`;
    if (j === 'blocks') return `<section class="pj pj-blocks">${head}<div class="pj-grid">
      <article class="pj-b wide" style="--g:${C.GRAD[id]}"><span class="pj-ic">💜</span><h3>Why you'll love it</h3><p class="pj-q">${pr[0]}</p><p>${pr[1]}</p>${art(id)}</article>
      <article class="pj-b"><span class="pj-ic">🌿</span><h3>Key ingredients</h3><ul class="pj-ings">${ingCards(id)}</ul></article>
      <article class="pj-b"><span class="pj-ic">✨</span><h3>How to use</h3>${stepList(id)}</article>
      <article class="pj-b"><span class="pj-ic">📅</span><h3>What to expect</h3>${timeline(id)}</article>
      ${p.bundle ? `<article class="pj-b"><span class="pj-ic">🎁</span><h3>Free gift</h3><p>Every set ships with a free gift while stock lasts, plus free delivery.</p></article>` : `<article class="pj-b"><span class="pj-ic">💁‍♀️</span><h3>Best for</h3><p class="pj-q">${d.best || ''}</p><p>${p.size} · ${C.ING[id].join(' · ')}</p></article>`}
      </div>${faqHTML(id)}</section>`;
    if (j === 'path') return `<section class="pj pj-path">${head}<div class="pj-road"><svg class="pj-line" viewBox="0 0 100 400" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0 C 90 50, 90 50, 50 100 S 10 150, 50 200 S 90 250, 50 300 S 10 350, 50 400"/></svg>
      ${[[CH[0], `<h3>${pr[0]}</h3><p>${pr[1]}</p>`, `<img class="pj-stop-img" src="${C.cut(p)}" alt="">`],
        [CH[1], `<ul class="pj-ings">${ingCards(id)}</ul>`, `<span class="pj-bubbles">${ingsOf(id).filter((x) => !/free|alcohol/i.test(x)).slice(0, 3).map((x) => `<i>${x}</i>`).join('')}</span>`],
        [CH[2], stepList(id), '<span class="pj-big">1·2·3</span>'],
        [CH[3], timeline(id), '<span class="pj-big">✨</span>']].map(([t, body, ill], i) => `<article class="pj-stop ${i % 2 ? 'r' : 'l'}"><span class="pj-dot">${i + 1}</span><div class="pj-card"><small>Stop ${i + 1} · ${t}</small>${body}</div><div class="pj-ill" style="--g:${C.GRAD[id]}">${ill}</div></article>`).join('')}
      </div>${faqHTML(id)}</section>`;
    if (j === 'tabs') return `<section class="pj pj-tabs">${head}<div class="pj-tabbar" role="tablist">${['Description', 'Ingredients', 'How to use', 'FAQ'].map((t, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${!i}">${t}</button>`).join('')}</div>
      <div class="pj-panes"><div class="pj-pane on"><div class="pj-two"><div><h3>${pr[0]}</h3><p>${pr[1]}</p>${timeline(id)}</div>${art(id)}</div></div>
      <div class="pj-pane"><ul class="pj-ings">${ingCards(id)}</ul></div><div class="pj-pane">${stepList(id)}</div><div class="pj-pane">${faqHTML(id) || '<p>No questions yet.</p>'}</div></div></section>`;
    // story (default): pinned product, 4 chapters
    return `<section class="pj pj-story" data-id="${id}">${head}<div class="pj-sgrid"><div class="pj-pin">${storyArt(id)}<ol class="pj-nav">${CH.map((t, i) => `<li data-nav="${i}"${i ? '' : ' class="on"'}><span>0${i + 1}</span>${t}</li>`).join('')}</ol></div>
      <div class="pj-chaps">
        <article class="pj-ch" data-ch="0"><small>01 · ${CH[0]}</small><h3>${pr[0]}</h3><p>${pr[1]}</p></article>
        <article class="pj-ch" data-ch="1"><small>02 · ${CH[1]}</small><h3>What makes it work</h3><ul class="pj-ings">${ingCards(id)}</ul></article>
        <article class="pj-ch" data-ch="2"><small>03 · ${CH[2]}</small><h3>${p.bundle ? 'Your routine, step by step' : 'Three easy steps'}</h3>${stepList(id)}</article>
        <article class="pj-ch" data-ch="3"><small>04 · ${CH[3]}</small><h3>Your results timeline</h3>${timeline(id)}</article>
      </div></div>${faqHTML(id)}</section>`;
  }
  function wireJourney(host) {
    $$('.pj-tabs', host).forEach((t) => t.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tab]'); if (!b) return;
      $$('[data-tab]', t).forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      $$('.pj-pane', t).forEach((x, i) => x.classList.toggle('on', i === +b.dataset.tab));
    }));
    $$('.pj-story', host).forEach((s) => {
      const nav = $$('[data-nav]', s), art = $('.pj-art', s), id = s.dataset.id, sc = scentsOf(id), chip = $('.pj-chip', s);
      // the chip always tells the truth: "Selected" when its scent is the one picked at the top of the page
      const syncChip = () => { if (!chip) return; const on = R.vInfo(id).c === +chip.dataset.pick; chip.setAttribute('aria-pressed', String(on)); $('b', chip).textContent = on ? 'Selected' : 'Choose'; };
      const show = (i) => {
        nav.forEach((n, k) => n.classList.toggle('on', k === i)); art.dataset.ch = i;
        $$('.pj-ly', art).forEach((l) => l.classList.toggle('on', +l.dataset.ly === i));
        $$('.pj-ch', s).forEach((c) => c.classList.toggle('cur', +c.dataset.ch === i));
        if (!chip) return;
        const n = sc[i % sc.length]; art.style.setProperty('--sc', R.SB[n] || '#e4d6f1');
        chip.dataset.pick = i % sc.length; $('span', chip).textContent = n; $('i', chip).style.background = R.SW[n] || '#ddd'; syncChip();
      };
      const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) show(+en.target.dataset.ch); }), { rootMargin: '-45% 0px -45% 0px' });
      if (chip) chip.addEventListener('click', () => { const b = $(`.pd-buy [data-vc="${chip.dataset.pick}"]`); if (b) b.click(); });
      if (chip) { document.addEventListener('rehave:cart', syncChip); syncChip(); }
      if (SHORT) { show(0); nav.forEach((n) => { n.setAttribute('role', 'button'); n.tabIndex = 0; n.addEventListener('keydown', (e) => { if (e.key === 'Enter') n.click(); }); }); } else $$('.pj-ch', s).forEach((c) => io.observe(c));
      // v95: a chapter lines up with the pinned picture (same top), and invisible space under the last chapter (card keeps its size),
      // so jumping to 04 never scrolls past the section and clips the picture under the header
      const pin = $('.pj-pin', s), last = $('.pj-ch:last-child', s), fit = () => s.style.setProperty('--padb', `${Math.max(0, pin.offsetHeight - last.offsetHeight)}px`);
      fit(); addEventListener('resize', fit); $$('img', pin).forEach((im) => im.addEventListener('load', fit));
      nav.forEach((n) => n.addEventListener('click', () => { const i = +n.dataset.nav; show(i); if (!SHORT) $(`.pj-ch[data-ch="${i}"]`, s).scrollIntoView({ behavior: 'smooth', block: 'start' }); }));
    });
    $$('.pj-path', host).forEach((s) => {
      const path = $('.pj-line path', s), road = $('.pj-road', s), L = path.getTotalLength();
      path.style.strokeDasharray = L; path.style.strokeDashoffset = L;
      const upd = () => { const r = road.getBoundingClientRect(), k = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height)); path.style.strokeDashoffset = L * (1 - k); $$('.pj-stop', s).forEach((st) => st.classList.toggle('in', st.getBoundingClientRect().top < innerHeight * 0.8)); };
      addEventListener('scroll', upd, { passive: true }); upd();
    });
  }

  /* ---------- 5. buy it together ---------- */
  const PAIR = { cream: ['leavein', 'mask'], leavein: ['cream', 'shampoo'], mask: ['cream', 'conditioner'], lotion: ['shampoo', 'conditioner'], dandruff: ['lotion', 'conditioner'], shampoo: ['conditioner', 'lotion'], conditioner: ['shampoo', 'mask'],
    'candy-shampoo': ['candy-cream', 'candy-mask'], 'candy-conditioner': ['candy-shampoo', 'candy-cream'], 'candy-cream': ['candy-shampoo', 'candy-mask'], 'candy-mask': ['candy-shampoo', 'candy-cream'],
    duo: ['shampoo', 'conditioner'], wash: ['cream', 'mask'], set: ['leavein', 'dandruff'], candy: ['candy-conditioner', 'leavein'] };
  const SETS = IDS.filter((i) => P[i].bundle);
  function togetherHTML(id) {
    const ids = [id, ...(PAIR[id] || [])];
    return `<section class="pd-sec pd-fbt" id="pd-fbt"><div class="pd-sh"><div><p class="s-eyebrow">Better together</p><h2>Frequently bought <em>together</em></h2></div></div>
      <div class="pd-fbt-in"><div class="pd-fbt-imgs">${ids.map((i, k) => `${k ? '<i>+</i>' : ''}<a href="${R.prodHref(i)}" class="pd-fbt-img" data-fi="${i}" style="--g:${C.GRAD[i]}"><img src="${C.cut(P[i])}" alt="${esc(P[i].name)}"></a>`).join('')}</div>
      <ul class="pd-fbt-list">${ids.map((i, k) => `<li><label><input type="checkbox" data-fbt="${i}" checked><span class="pd-cb">${CHECK}</span><span class="t">${k ? '' : '<b>This item:</b> '}${P[i].name}<small>${varLabel(i)}</small></span><b class="pr" data-vnow="${i}">${LE(vx(i).price)}</b></label></li>`).join('')}</ul>
      <div class="pd-fbt-tot"><span>Total price</span><b class="tot"></b><s class="was"></s><button type="button" class="pd-btn" data-fbt-add></button><p class="pd-fbt-set"></p></div></div></section>`;
  }
  function wireTogether() {
    const s = $('#pd-fbt'); if (!s) return;
    const upd = () => {
      const on = $$('[data-fbt]', s).filter((c) => c.checked).map((c) => c.dataset.fbt);
      $$('[data-fi]', s).forEach((a) => a.classList.toggle('off', !on.includes(a.dataset.fi)));
      const tot = on.reduce((n, i) => n + vx(i).price, 0), was = on.reduce((n, i) => n + vx(i).old, 0);
      $('.tot', s).textContent = LE(tot); $('.was', s).textContent = on.length ? LE(was) : '';
      const b = $('[data-fbt-add]', s); b.disabled = !on.length; b.innerHTML = `${C.BAG}<span>${on.length > 1 ? `Add all ${on.length} to cart` : on.length ? 'Add to cart' : 'Pick an item'}</span>`;
      const set = on.length > 1 && SETS.find((x) => on.every((i) => C.BITEMS[x].includes(i)) && !on.includes(x));
      $('.pd-fbt-set', s).innerHTML = set ? `or get the <a href="${R.prodHref(set)}">${P[set].name}</a> for ${LE(P[set].price)}${P[set].badges.includes('Free gift') ? ', with a free gift' : ''} →` : '';
    };
    s.addEventListener('change', upd);
    s.addEventListener('click', (e) => {
      const b = e.target.closest('[data-fbt-add]'); if (!b) return;
      $$('[data-fbt]', s).filter((c) => c.checked).forEach((c, k) => setTimeout(() => C.addProduct(c.dataset.fbt, $(`[data-fi="${c.dataset.fbt}"] img`, s)), k * 180));
      flash(b); setTimeout(upd, 1450);
    });
    document.addEventListener('rehave:cart', () => { $$('.pd-fbt-list small', s).forEach((sm, k) => { sm.textContent = varLabel($$('[data-fbt]', s)[k].dataset.fbt); }); upd(); });
    upd();
  }

  /* ---------- 6. reviews (sample data until the real ones come) ---------- */
  const seed = (s) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7);
  function reviewsOf(id) {
    const h = seed(id), pool = DATA.REVIEWS, out = [];
    for (let k = 0; k < 7; k++) {
      const r = pool[(h + k * 3) % pool.length], v = VAR[id], days = 2 + ((h >> k) % 9) + k * 6;
      const vr = v ? `${v.sizes[(h + k) % v.sizes.length][0]} · ${v.scents[(h + k * 2) % v.scents.length]}` : P[id].size;
      out.push({ n: r[0], s: r[1], t: r[2], x: r[3], days, vr, ver: (h + k) % 5 !== 0 });
    }
    return out;
  }
  const dist = (r) => { const p5 = Math.min(92, Math.round((r - 4) * 80 + 12)), rest = 100 - p5; return [p5, Math.round(rest * 0.7), Math.round(rest * 0.18), Math.round(rest * 0.07), Math.max(0, rest - Math.round(rest * 0.7) - Math.round(rest * 0.18) - Math.round(rest * 0.07))]; };
  const ago = (d) => { const [n, u] = d < 7 ? [d, 'day'] : d < 30 ? [Math.round(d / 7), 'week'] : [Math.round(d / 30), 'month']; return `${n} ${u}${n > 1 ? 's' : ''} ago`; };
  function reviewsHTML(id) {
    const p = P[id], ds = dist(p.rating);
    return `<section class="pd-sec pd-rev" id="pd-reviews"><div class="pd-sh"><div><p class="s-eyebrow">Real people, real hair</p><h2>Customer <em>reviews</em></h2></div><button type="button" class="pd-btn ghost" data-wr>Write a review</button></div>
      <div class="pd-rev-in"><aside class="pd-rev-sum"><b class="big">${p.rating.toFixed(1)}</b>${stars(p.rating)}<p>Based on ${p.reviews} reviews</p>
        <ul class="pd-hist">${ds.map((v, i) => `<li><button type="button" data-rs="${5 - i}" aria-pressed="false"><span>${5 - i} ★</span><i><b style="width:${v}%"></b></i><em>${v}%</em></button></li>`).join('')}</ul>
        <p class="pd-rev-rec">${Math.min(99, ds[0] + ds[1])}% would recommend this product</p></aside>
      <div class="pd-rev-main"><form class="pd-wr" hidden><h3>Write a review</h3><div class="pd-wr-stars" role="radiogroup" aria-label="Your rating">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-ws="${n}" aria-label="${n} stars">★</button>`).join('')}</div>
          <input type="text" placeholder="Your name" aria-label="Your name"><textarea rows="3" placeholder="How did it work for your hair?" aria-label="Your review"></textarea><button type="submit" class="pd-btn">Post review</button><p class="pd-note" hidden>Thanks! (Demo: reviews are not connected yet.)</p></form>
        <div class="pd-rev-bar"><span class="pd-rev-f"></span><label>Sort <select data-rsort><option value="new">Newest</option><option value="hi">Highest rated</option><option value="lo">Lowest rated</option></select></label></div>
        <div class="pd-rev-list"></div><button type="button" class="pd-btn ghost pd-rev-all" data-rall hidden>Show all reviews</button><p class="pd-sample">Sample reviews for the demo.</p></div></div></section>`;
  }
  function wireReviews(id) {
    const s = $('#pd-reviews'); if (!s) return;
    const all = reviewsOf(id); let f = 0, sort = 'new', more = !SHORT;
    const draw = () => {
      let l = all.filter((r) => !f || r.s === f);
      l = l.sort(sort === 'hi' ? (a, b) => b.s - a.s : sort === 'lo' ? (a, b) => a.s - b.s : (a, b) => a.days - b.days);
      $('[data-rall]', s).hidden = more || l.length <= 3; if (!more) l = l.slice(0, 3);
      $('.pd-rev-f', s).innerHTML = f ? `Showing ${f}-star reviews <button type="button" data-rclear>Clear ✕</button>` : `Showing ${l.length} of ${P[id].reviews}`;
      $('.pd-rev-list', s).innerHTML = l.length ? l.map((r) => `<article class="pd-rc"><header><span class="av">${r.n[0]}</span><div><b>${r.n}</b>${r.ver ? `<small class="ver">${CHECK} Verified buyer</small>` : ''}</div><time>${ago(r.days)}</time></header>${stars(r.s, 'pd-stars sm')}<h4>${r.t}</h4><p>${r.x}</p><small class="vr">Bought: ${r.vr}</small></article>`).join('')
        : `<p class="pd-rev-none">No ${f}-star reviews yet.</p>`;
      $$('[data-rs]', s).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.rs === f)));
    };
    s.addEventListener('click', (e) => {
      const b = e.target.closest('[data-rs]'); if (b) { f = f === +b.dataset.rs ? 0 : +b.dataset.rs; return draw(); }
      if (e.target.closest('[data-rclear]')) { f = 0; return draw(); }
      if (e.target.closest('[data-wr]')) { const w = $('.pd-wr', s); w.hidden = !w.hidden; if (PH && !w.hidden) w.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (e.target.closest('[data-rall]')) { more = true; draw(); const n = $$('.pd-rc', s)[3]; if (n) { n.tabIndex = -1; n.focus({ preventScroll: true }); } return; }
      const w = e.target.closest('[data-ws]'); if (w) $$('[data-ws]', s).forEach((x) => x.classList.toggle('on', +x.dataset.ws <= +w.dataset.ws));
    });
    $('[data-rsort]', s).addEventListener('change', (e) => { sort = e.target.value; draw(); });
    $('.pd-wr', s).addEventListener('submit', (e) => { e.preventDefault(); $('.pd-wr .pd-note', s).hidden = false; });
    draw();
  }

  /* ---------- 7. compare with similar items ---------- */
  const REL_CAT = { soft: ['curly', 'repair'], repair: ['soft', 'curly'], scalp: ['wash', 'repair'], wash: ['scalp', 'curly'], curly: ['soft', 'wash'], ritual: ['ritual'] };
  function similar(id) {
    const c = CAT_OF[id], same = (i) => i !== id && !!P[i].bundle === !!P[id].bundle;
    const a = IDS.filter((i) => same(i) && CAT_OF[i] === c), b = IDS.filter((i) => same(i) && (REL_CAT[c] || []).includes(CAT_OF[i]) && !a.includes(i));
    return [...a, ...b].slice(0, 3);
  }
  function compareHTML(id) {
    const ids = [id, ...similar(id)];
    const row = (lab, f) => `<tr><th scope="row">${lab}</th>${ids.map((i, k) => `<td${k ? '' : ' class="me"'}>${f(i)}</td>`).join('')}</tr>`;
    return `<section class="pd-sec pd-cmp"><div class="pd-sh"><div><p class="s-eyebrow">Still deciding?</p><h2>Compare with <em>similar items</em></h2></div></div>
      <p class="pd-swipe">Swipe to compare <span aria-hidden="true">&rarr;</span></p><div class="pd-cmp-wrap" tabindex="0" role="region" aria-label="Compare with similar items"><table><thead><tr><th></th>${ids.map((i, k) => `<th scope="col"${k ? '' : ' class="me"'}>${k ? '' : '<span class="pd-this">This item</span>'}<a href="${R.prodHref(i)}" class="pd-cmp-p"><span style="--g:${C.GRAD[i]}"><img src="${C.cut(P[i])}" alt=""></span><b>${P[i].name}</b></a></th>`).join('')}</tr></thead><tbody>
      ${row('Customer rating', (i) => `${stars(P[i].rating, 'pd-stars sm')} <small>${P[i].rating.toFixed(1)} (${P[i].reviews})</small>`)}
      ${row('Price', (i) => `<b data-vnow="${i}">${LE(vx(i).price)}</b> <s data-vold="${i}">${LE(vx(i).old)}</s>`)}
      ${row('Size', (i) => VAR[i] ? VAR[i].sizes.map((z) => z[0]).join(' / ') : P[i].size)}
      ${row('Key ingredients', (i) => ingsOf(i).filter((x) => !/free|alcohol/i.test(x)).slice(0, 3).join(', '))}
      ${row('Best for', (i) => info(i).best || catOf(i).k)}
      ${row('', (i) => P[i].stock > 0 ? `<button type="button" class="pd-btn sm" data-cmp-add="${i}">${C.BAG}<span>Add</span></button>` : '<span class="pd-stock out"><i></i>Out of stock</span>')}
      </tbody></table></div></section>`;
  }

  /* ---------- 8-10. deals, best sellers, recently viewed (the real site cards) ---------- */
  const railHTML = (cls, eb, h, sub, inner, more) => `<section class="pd-sec ${cls}"><div class="pd-sh"><div><p class="s-eyebrow">${eb}</p><h2>${h}</h2></div>${more || `<p class="s-sub">${sub}</p>`}</div><div class="hd-grid hd-3 pd-grid">${inner}</div></section>`;
  function extrasHTML(id) {
    const deals = C.HOT.filter((i) => i !== id).slice(0, 3);
    const best = IDS.filter((i) => i !== id && P[i].single).sort((a, b) => P[b].sold - P[a].sold).slice(0, 3);
    const seen = store.get('rehave-seen', []).filter((i) => i !== id && P[i]).slice(0, 4);
    return railHTML('pd-deals', 'Today only', 'Hot <em>deals</em>', 'Softly priced while stock lasts.', deals.map(C.deal).join(''))
      + railHTML('pd-best', 'The leaderboard', 'Best <em>sellers</em>', '', best.map((i, k) => C.flip(P[i], k)).join(''), '<a class="pd-more" href="shop.html">Shop all <span aria-hidden="true">&rarr;</span></a>')
      + (seen.length >= 2 ? `<section class="pd-sec pd-seen"><div class="pd-sh"><div><p class="s-eyebrow">Pick up where you left off</p><h2>Recently <em>viewed</em></h2></div></div><div class="pd-seen-row">${seen.map((i) => `<a href="${R.prodHref(i)}" class="pd-seen-c"><span style="--g:${C.GRAD[i]}"><img src="${C.cut(P[i])}" alt=""></span><b>${P[i].name}</b><em data-vnow="${i}">${LE(vx(i).price)}</em></a>`).join('')}</div></section>` : '');
  }

  /* ---------- page ---------- */
  function crumbHTML(id) {
    const c = catOf(id);
    return `<nav class="pd-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><i>/</i><a href="shop.html">Shop</a>${c ? `<i>/</i><a href="${R.catHref(c.id)}">${c.full}</a>` : ''}<i>/</i><span>${P[id].name}</span></nav>`;
  }
  function meta(id) {
    const p = P[id]; document.title = `${p.name} | Rehave`;
    let m = $('meta[name="description"]'); if (!m) { m = document.createElement('meta'); m.name = 'description'; document.head.appendChild(m); }
    m.content = `${p.name}: ${info(id).hook || ''} ${C.ING[id] ? C.ING[id].join(', ') + '.' : ''}`.trim();
  }
  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
    $$('.pd-sec, .pj-ch, .pj-b', root).forEach((el) => { el.classList.add('rv'); io.observe(el); });
  }
  function pageInit() {
    let id = BY_SLUG[Q.get('p')];
    if (!Q.get('p')) id = 'cream';
    if (!id) {
      root.innerHTML = `<div class="pd-wrap"><div class="pd-404"><p class="s-eyebrow">Hmm</p><h1>Product <em>not found</em></h1><p>This link may be old. Here is what everyone is loving right now.</p><a class="pd-btn" href="shop.html">Shop all products</a></div>${extrasHTML('')}</div>`;
      return reveal();
    }
    const j = JOURNEYS.includes(Q.get('j')) ? Q.get('j') : 'story';
    meta(id);
    const seen = [id, ...store.get('rehave-seen', []).filter((i) => i !== id)].slice(0, 8);
    root.innerHTML = `<div class="pd-wrap">${crumbHTML(id)}<div class="pd-main">${galleryHTML(id)}${buyHTML(id)}</div>
      ${journeyHTML(id, j)}${togetherHTML(id)}${reviewsHTML(id)}${compareHTML(id)}${extrasHTML(id)}</div>${stickyHTML(id)}${PH ? `<div class="st-demo" role="navigation" aria-label="Preview states"><span>Preview</span>${[['A: shorter', 'a'], ['B: all open', 'b']].map(([t, m]) => { const q = new URLSearchParams(location.search); q.set('m', m); return `<a href="product.html?${esc(q.toString())}" class="${(m === 'a') === SHORT ? 'on' : ''}">${t}</a>`; }).join('')}</div>` : ''}`;
    root.classList.toggle('m-a', SHORT); root.classList.toggle('m-b', PH && !SHORT);
    store.set('rehave-seen', seen);
    wireGallery(id); wireBuy(id); wireSticky(id); wireJourney(root); wireTogether(); wireReviews(id);
    root.addEventListener('click', (e) => { const b = e.target.closest('[data-cmp-add]'); if (b) { C.addProduct(b.dataset.cmpAdd, $('img', b.closest('table').querySelector(`a[href="${R.prodHref(b.dataset.cmpAdd)}"]`))); flash(b); } });
    document.addEventListener('rehave:cart', () => { const v = $('[data-pd-var]'); if (v) v.textContent = varLabel(id); });
    reveal();
  }

  /* ---------- lab/journey-ideas.html: the same product in all 4 styles ---------- */
  const IDEAS = [
    ['story', 'A', 'Scroll story (chosen)', 'The product stays pinned while 4 chapters scroll past: problem, ingredients, how to use, results.', ['Feels premium and guided', 'Tells the whole story in order'], ['Long on phones', 'Needs good copy for every chapter']],
    ['blocks', 'B', 'Flair-style blocks', 'Colorful rounded cards with icons, like the Flair product pages.', ['Easy to scan', 'Easy for the client to edit'], ['Less of a "journey"', 'Can look busy with many cards']],
    ['path', 'C', 'Journey path', 'A winding line draws as you scroll and stops at each step of the journey.', ['Most playful and memorable', 'Fits the "journey" idea best'], ['Takes the most space', 'Animation-heavy']],
    ['tabs', 'D', 'Tabs', 'Description, Ingredients, How to use and FAQ in tabs.', ['Shortest page', 'Familiar from big shops'], ['Hides content behind clicks', 'Closest to "text only"']],
  ];
  function ideasInit() {
    let id = BY_SLUG[Q.get('p')] || 'cream';
    const draw = () => {
      root.innerHTML = `<div class="pd-wrap"><header class="ji-head"><p class="s-eyebrow">For the client</p><h1>Product description: <em>pick a style</em></h1><p>Four ways to tell the product story on the product page. All four use the same content. Switch the product to compare.</p>
        <label class="ji-pick">Product <select data-ji>${IDS.map((i) => `<option value="${i}"${i === id ? ' selected' : ''}>${P[i].name}</option>`).join('')}</select></label>
        <nav class="ji-jump">${IDEAS.map(([k, L, t]) => `<a href="#ji-${k}"><b>${L}</b>${t}</a>`).join('')}</nav></header>
        ${IDEAS.map(([k, L, t, d, pro, con]) => `<section class="ji" id="ji-${k}"><div class="ji-info"><span class="ji-l">${L}</span><div><h2>${t}</h2><p>${d}</p></div>
          <ul class="ji-pc">${pro.map((x) => `<li class="p">+ ${x}</li>`).join('')}${con.map((x) => `<li class="c">− ${x}</li>`).join('')}</ul><a class="pd-btn sm" href="product.html?p=${P[id].slug}&j=${k}">Open on the real page →</a></div>
          <div class="ji-demo">${journeyHTML(id, k)}</div></section>`).join('')}</div>`;
      wireJourney(root); reveal();
      $('[data-ji]', root).addEventListener('change', (e) => { id = e.target.value; history.replaceState(null, '', `?p=${P[id].slug}`); draw(); });
    };
    document.title = 'Product description styles | Rehave';
    draw();
  }

  MODE === 'ideas' ? ideasInit() : pageInit();
  window.REHAVE_PDP.rerender = () => (MODE === 'ideas' ? ideasInit() : pageInit()); // test hook
})();
