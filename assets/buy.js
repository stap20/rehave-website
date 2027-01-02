/* Rehave store pages (DESIGN ONLY, sample content): cart, checkout, order, track, account, wishlist, contact, faq,
   shipping, privacy, terms, 404, consult (shell only: consult.js fills #cq). Built by build-store.py from index.html into <main id="st" data-page="...">.
   v116: the bag page, checkout, order and track pages follow the shopper's real bag, but only in this browser: nothing is
   sent, no payment, no upload. ?demo=1 shows the sample bag / order instead (the "Preview" bar), without touching the real one.
   Product cards come from mix.js (Rehave.cards.flip), so they match the rest of the site. */
(function () {
  const R = window.Rehave, root = document.getElementById('st');
  if (!R || !R.cards || !root) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { P, store, LE } = R, C = R.cards, PAGE = root.dataset.page, Q = new URLSearchParams(location.search);
  const EMPTY = Q.get('empty') === '1';

  /* sample text the client will replace (fees, handles, numbers); not used for real maths */
  const CFG = {
    instapay: 'rehave@instapay', wallet: '010 1234 5678', whatsapp: '+20 100 123 4567', phone: '+20 2 2345 6789', email: 'hello@rehave.com',
    hours: 'Sat to Thu, 10 am to 8 pm', freeFrom: 500, express: 60,
    zones: [['Cairo & Giza', 50, '1 to 2 days'], ['Alexandria & Delta', 60, '2 to 3 days'], ['Canal cities', 65, '2 to 4 days'], ['Upper Egypt', 70, '3 to 5 days'], ['Red Sea, Sinai & Matrouh', 85, '4 to 6 days']],
  };
  const GOV = ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Sharqia', 'Dakahlia', 'Gharbia', 'Monufia', 'Beheira', 'Kafr El Sheikh', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Faiyum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'New Valley', 'Matrouh', 'North Sinai', 'South Sinai'];

  /* the bag: the shopper's real one (same 'rehave-cart' key as the drawer), or the sample with ?demo=1 */
  const DEMO = Q.get('demo') === '1', DQ = DEMO ? '?demo=1' : '';
  const SAMPLE = [{ ...R.lineOf('cream', 1, 0), q: 1 }, { ...R.lineOf('mask', 1, 1), q: 2 }, { ...R.lineOf('set'), q: 1 }];
  const CODES = { WELCOME15: 15 }; // promo code -> % off
  const mem = { cart: SAMPLE, later: [], promo: 'WELCOME15', note: '' };
  const get = (k, d) => (DEMO ? mem[k] ?? d : store.get('rehave-' + k, d));
  const put = (k, v) => { if (DEMO) mem[k] = v; else store.set('rehave-' + k, v); };
  const pid = (l) => (l.v && l.v.id) || l.k;
  const oldOf = (l) => (l.v && R.VAR[l.v.id] ? R.VAR[l.v.id].sizes[l.v.s][2] : P[pid(l)] ? P[pid(l)].old : l.p);
  const sums = (lines, code) => {
    const sub = lines.reduce((t, l) => t + l.p * l.q, 0), old = lines.reduce((t, l) => t + oldOf(l) * l.q, 0), disc = Math.round(sub * (CODES[code] || 0) / 100);
    return { sub, old, disc, net: sub - disc, n: lines.reduce((t, l) => t + l.q, 0) };
  };
  const bag = () => get('cart', []), promo = () => (CODES[get('promo', '')] ? get('promo', '') : '');
  const esc = (t) => String(t).replace(/[&<>"]/g, (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]));
  /* the order shown on Order confirmed and Track: the last one placed on this device, or the sample */
  const SORDER = { no: 'RH-10234', lines: SAMPLE, code: 'WELCOME15', ship: CFG.express, express: true, pay: 'cod', covers: 'all', st: 'Shipped', sample: true };
  const lastOrder = () => (DEMO ? null : store.get('rehave-last-order', null));
  const PAST = [ // sample history: SORDER first
    { ...SORDER, st: 'Shipped', at: +new Date(2026, 11, 27, 11, 2) },
    { no: 'RH-10188', lines: [{ ...R.lineOf('lotion', 1, 0), q: 1 }, { ...R.lineOf('shampoo', 1, 0), q: 1 }], code: '', ship: 0, pay: 'ip', st: 'Delivered', at: +new Date(2026, 11, 2, 10, 20), sample: true },
    { no: 'RH-10102', lines: [{ ...R.lineOf('candy'), q: 1 }], code: '', ship: 0, pay: 'ip', st: 'Delivered', at: +new Date(2026, 10, 14, 13, 5), sample: true },
  ];

  const IC = {
    check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M9 7 4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10h-2"/></svg>',
    warn: '<svg viewBox="0 0 24 24"><path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5M12 17v.3"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 0 6-1.5S14 5 12 9"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 11a8 8 0 0 1 14-4.5L20.5 9M20.5 4v5h-5M20 13a8 8 0 0 1-14 4.5L3.5 15M3.5 20v-5h5"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 7V4.5h4V7M6.5 7l1 13h9l1-13"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3"/></svg>',
    wa: R.WA,
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 7 8.5 6 8.5-6"/></svg>',
    call: '<svg viewBox="0 0 24 24"><path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>',
    clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>',
    box: '<svg viewBox="0 0 24 24"><path d="m3.5 7.5 8.5-4 8.5 4v9l-8.5 4-8.5-4z"/><path d="m3.5 7.5 8.5 4 8.5-4M12 11.5v9"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/></svg>',
    out: '<svg viewBox="0 0 24 24"><path d="M14 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H14M10 12h10M16.5 8.5 20 12l-3.5 3.5"/></svg>',
    card: '<svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
    plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
    chev: '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8-4.3-4.1 5.9-.8z"/></svg>',
  };
  const pic = (id) => P[id].img || P[id].imgs[0];
  const thumb = (id, cls = '') => `<span class="st-th ${cls}" style="--g:${C.GRAD[id] || 'radial-gradient(circle at 50% 30%,#fff,#f1e6f8)'}"><img src="${pic(id)}" alt=""></span>`;
  const crumb = (...a) => `<nav class="pd-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a>${a.map((x, i) => (i < a.length - 1 ? `<i>/</i><a href="${x[1]}">${x[0]}</a>` : `<i>/</i><span>${x}</span>`)).join('')}</nav>`;
  const head = (eb, h, p, side = '') => `<header class="st-head"><div><p class="s-eyebrow">${eb}</p><h1>${h}</h1>${p ? `<p class="st-lead">${p}</p>` : ''}</div>${side}</header>`;
  const sec = (eb, h, inner, more = '') => `<section class="pd-sec"><div class="pd-sh"><div><p class="s-eyebrow">${eb}</p><h2>${h}</h2></div>${more}</div>${inner}</section>`;
  const grid = (ids) => `<div class="hd-grid hd-3 pd-grid">${ids.filter((i) => P[i]).map((i, k) => C.flip(P[i], k)).join('')}</div>`;
  const best = (n = 3, not = []) => Object.keys(P).filter((i) => !not.includes(i)).sort((a, b) => P[b].sold - P[a].sold).slice(0, n);
  const bestSec = (not) => sec('The leaderboard', 'Best <em>sellers</em>', grid(best(3, not)), '<a class="pd-more" href="shop.html">Shop all <span aria-hidden="true">&rarr;</span></a>');
  const field = (label, input, opt) => `<label class="st-f"><span>${label}${opt ? ' <i>(optional)</i>' : ''}</span>${input}</label>`;
  const inp = (ph, val = '', type = 'text', attrs = '') => `<input class="st-in" type="${type}" placeholder="${ph}" value="${val}" ${attrs}>`;
  const sel = (opts, cur) => `<span class="st-sel"><select class="st-in">${opts.map((o) => `<option${o === cur ? ' selected' : ''}>${o}</option>`).join('')}</select>${IC.chev}</span>`;
  const chk = (label, on) => `<label class="st-chk"><input type="checkbox"${on ? ' checked' : ''}><i>${IC.check}</i><span>${label}</span></label>`;
  const row = (a, b, cls = '') => `<div class="st-row ${cls}"><span>${a}</span><b>${b}</b></div>`;
  const btn = (t, href, cls = '') => `<a class="pd-btn ${cls}" href="${href}">${t}</a>`;
  /* preview bar: lets the client / UX designer switch between the designed states of a page */
  const demo = (states) => `<div class="st-demo" role="navigation" aria-label="Preview states"><span>Preview</span>${states.map(([t, q]) => `<a href="${location.pathname}${q}" class="${(location.search || '?') === (q || '?') ? 'on' : ''}">${t}</a>`).join('')}</div>`;
  const toast = (t, act, fn) => { // act + fn: a worded button, e.g. Undo
    let el = $('.st-toast'); if (!el) { el = document.createElement('div'); el.className = 'st-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = `<span>${t}</span>${act ? `<button type="button">${act}</button>` : ''}`; el.classList.toggle('act', !!act); el.classList.add('on');
    if (act) $('button', el).addEventListener('click', () => { el.classList.remove('on'); fn(); });
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), act ? 6000 : 1800);
  };
  // copy buttons answer on the button itself; if the browser blocks copying, the number is selected instead
  const copyBtn = (t) => `<button type="button" class="st-cp" data-copy="${t}" aria-live="polite">${IC.copy}<span>Copy</span></button>`;
  async function copyNo(b) {
    const box = b.parentElement, v = $('[data-cv]', box), old = box.nextElementSibling; let ok = true;
    if (old && old.matches('.st-cp-no')) old.remove();
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (_) {
      getSelection().selectAllChildren(v); try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      if (ok) getSelection().removeAllRanges();
    }
    if (!ok) return box.insertAdjacentHTML('afterend', `<p class="st-cp-no" role="alert">${matchMedia('(pointer: coarse)').matches ? 'Hold the number to copy' : 'Press Ctrl+C to copy'}</p>`);
    b.classList.add('ok'); b.innerHTML = `${IC.check}<span>Copied</span>`; clearTimeout(b._t);
    b._t = setTimeout(() => { b.classList.remove('ok'); b.innerHTML = `${IC.copy}<span>Copy</span>`; }, 2000);
  }
  const steps = (list, cur) => `<ol class="st-steps">${list.map((s, i) => `<li class="${i < cur ? 'done' : i === cur ? 'cur' : ''}"><i>${i < cur ? IC.check : i + 1}</i><span>${s}</span></li>`).join('')}</ol>`;
  const seen = () => store.get('rehave-seen', []).filter((i) => P[i]).slice(0, 4);
  const seenSec = () => (seen().length >= 2 ? sec('Pick up where you left off', 'Recently <em>viewed</em>', `<div class="pd-seen-row">${seen().map((i) => `<a href="${R.prodHref(i)}" class="st-seen">${thumb(i)}<b>${P[i].name}</b><span>${LE(P[i].price)}</span></a>`).join('')}</div>`) : '');
  const trust = `<ul class="st-trust"><li>${IC.cash}<span><b>Cash on delivery</b>Pay when it arrives</span></li><li>${IC.phone}<span><b>InstaPay & wallets</b>Transfer and upload proof</span></li><li>${IC.back}<span><b>14-day returns</b>Unopened products</span></li></ul>`;

  /* ================= CART ================= */
  const lname = (l) => (P[pid(l)] ? P[pid(l)].name : l.n);
  const lthumb = (l, cls) => (P[pid(l)] ? thumb(pid(l), cls) : `<span class="st-th ${cls || ''}" style="--g:#f1e6f8"><img src="${l.img}" alt=""></span>`);
  const lsub = (l) => (l.v ? l.s : P[pid(l)] ? P[pid(l)].size : l.s || '');
  const link = (l) => (P[pid(l)] ? `<a class="st-name" href="${R.prodHref(pid(l))}">${lname(l)}</a>` : `<span class="st-name">${lname(l)}</span>`);
  const mini = (lines) => `<ul class="st-mini">${lines.map((l) => `<li>${lthumb(l)}<em>${l.q}</em><div><b>${lname(l)}</b><small>${lsub(l)}</small></div><span>${LE(l.p * l.q)}</span></li>`).join('')}</ul>`;
  // size and scent: said in words, changed in one small panel (inline on desktop, bottom sheet on phones)
  let chg = null; // { k, s, c } = the open panel's line and its new choice
  const phone = () => matchMedia('(max-width: 809px)').matches;
  const pick = (l, i) => { const v = R.VAR[l.v.id], on = chg && chg.k === l.k && !phone(); return `<div class="st-var"><i style="--sw:${R.SW[v.scents[l.v.c]]}"></i><span>${v.sizes[l.v.s][0]} · ${v.scents[l.v.c]}</span><button type="button" data-chg="${i}" data-f="g${i}" aria-expanded="${!!on}" aria-label="Change size and scent">Change</button></div>${on ? `<div class="st-chg">${chgForm(l)}</div>` : ''}`; };
  const chgForm = (l) => {
    const v = R.VAR[l.v.id];
    return `<div class="st-chg-r" role="group" aria-label="Size"><b>Size</b><div>${v.sizes.map((z, k) => `<button type="button" data-cs="${k}" aria-pressed="${k === chg.s}"><span>${z[0]}</span><small>${LE(z[1])}</small></button>`).join('')}</div></div>
      <div class="st-chg-r" role="group" aria-label="Scent"><b>Scent</b><div>${v.scents.map((t, k) => `<button type="button" data-cc="${k}" aria-pressed="${k === chg.c}"><i style="--sw:${R.SW[t]}"></i><span>${t}</span></button>`).join('')}</div></div>
      <div class="st-chg-a"><button type="button" class="pd-btn sm" data-cgo>Update</button><button type="button" class="st-cx" data-cx>Cancel</button></div>`;
  };
  function bagLive(err, typed) { // everything on the bag page that changes with the bag
    const B = EMPTY ? [] : bag(), later = EMPTY ? [] : get('later', []), code = promo(), T = sums(B, code), GIFT = 750;
    const saved = later.length ? `<section class="st-later"><h2>Saved for later</h2><ul class="st-card st-lines">${later.map((l, i) => `<li class="st-line sm">${lthumb(l)}<div class="st-line-b"><div class="st-line-t"><div>${link(l)}<p class="st-inc">${lsub(l)}</p></div><div class="st-price"><b>${LE(l.p)}</b></div></div>
        <div class="st-acts"><button type="button" class="pd-btn ghost sm" data-back="${i}">Move to bag</button><button type="button" class="pd-btn ghost sm" data-dropl="${i}">${IC.trash}Remove</button></div></div></li>`).join('')}</ul></section>` : '';
    if (!B.length) return `${head('Your bag', 'Your bag is <em>empty</em>', '')}
      <div class="st-empty"><img src="assets/img/z/rehave-jar.webp" alt=""><h2>A little softness is <em>one tap away</em></h2><p>Start with a best seller, or find the routine for your hair.</p><div class="st-btns eq">${btn('Shop all products', 'shop.html')}${btn('Find my routine', 'consult.html', 'ghost')}</div></div>${saved}`;
    const line = (l, i) => `<li class="st-line">${lthumb(l, 'lg')}
      <div class="st-line-b"><div class="st-line-t">${link(l)}<div class="st-price"><b>${LE(l.p * l.q)}</b>${oldOf(l) > l.p ? `<s>${LE(oldOf(l) * l.q)}</s>` : ''}</div></div>
        ${l.v && R.VAR[l.v.id] ? pick(l, i) : `<p class="st-inc">${C.BITEMS[pid(l)] ? C.BITEMS[pid(l)].map((x) => P[x] ? P[x].name.replace('Caffiplus ', '') : x).join(' · ') : lsub(l)}</p>`}
        <div class="st-line-f"><span class="qty st-qty"><button type="button" data-f="m${i}" data-dq="-1" data-i="${i}" aria-label="Decrease">−</button><span aria-live="polite">${l.q}</span><button type="button" data-f="p${i}" data-dq="1" data-i="${i}" aria-label="Increase">+</button></span>
          <span class="st-acts"><button type="button" data-save="${i}">${IC.heart}Save for later</button><button type="button" data-rm="${i}">${IC.trash}Remove</button></span></div></div></li>`;
    const rem = Math.max(0, GIFT - T.sub), left = CFG.freeFrom - T.sub, off = T.old - T.sub + T.disc;
    return `${head('Your bag', 'Your <em>bag</em>', `${T.n} item${T.n > 1 ? 's' : ''}${off > 0 ? ` · you save ${LE(off)} today` : ''}`, btn('Continue shopping', 'shop.html', 'ghost'))}
      <div class="st-2col"><div>
        <div class="st-card st-gift">${IC.gift}<div>${rem ? `Spend ${LE(rem)} more to unlock a free silk scrunchie` : '<b>Free silk scrunchie unlocked.</b> It is in your bag.'}<div class="gift-bar mt-2"><span style="width:${Math.min(100, T.sub / GIFT * 100)}%"></span></div></div></div>
        <ul class="st-card st-lines">${B.map(line).join('')}</ul>${saved}
        <div class="st-card st-note"><label class="st-f"><span>Note for your order <i>(optional)</i></span><textarea class="st-in" rows="2" data-f="note" data-note placeholder="Gift message, delivery time, anything we should know">${esc(get('note', ''))}</textarea></label></div>
      </div>
      <aside class="st-card st-sum"><h3>Order summary</h3>
        ${code ? applied(code, true) : `<form class="st-promo" data-promo><input class="st-in" data-f="code" placeholder="Promo code" aria-label="Promo code" value="${esc(typed || '')}" autocomplete="off"${err ? ' aria-invalid="true" aria-describedby="promo-err"' : ''}><button class="pd-btn sm">Apply</button></form>${err ? `<p class="st-err st-perr" id="promo-err" role="alert">${err}</p>` : ''}`}
        ${row('Subtotal', LE(T.sub))}${code ? row(`Promo (${code})`, '−' + LE(T.disc), 'disc') : ''}${row('Delivery', 'Calculated at checkout', 'mut')}
        <p class="st-free">${IC.truck}<span>${left > 0 ? `Add ${LE(left)} more for free standard delivery` : 'You have free standard delivery'}</span></p>
        ${row('Total', LE(T.net), 'tot')}
        <a href="checkout.html${DQ}" class="sbtn mt-4 w-full"><span class="ov"></span><span class="lbl"><span>Checkout</span><span>Checkout</span></span></a>
        <p class="st-secure">${IC.lock}Secure checkout · no account needed</p>${trust}</aside></div>
      <div class="st-cbar" aria-hidden="true" inert><span>Total<b>${LE(T.net)}</b></span><a class="pd-btn" href="checkout.html${DQ}">Checkout</a></div>`;
  }
  const applied = (code, rm) => `<p class="st-applied">${IC.check}<b>${code}</b><span>${CODES[code]}% off</span>${rm ? '<button type="button" data-rmcode data-f="rmcode">Remove</button>' : ''}</p>`;
  function cart() {
    return `${crumb(['Shop', 'shop.html'], 'Bag')}<div data-bag>${bagLive()}</div>
      ${sec('Complete the routine', 'Pairs well <em>with</em>', grid(['lotion', 'leavein', 'shampoo']))}${seenSec()}
      ${demo([['My bag', '?'], ['Full bag', '?demo=1'], ['Empty bag', '?empty=1']])}`;
  }
  function wireCart() {
    const box = $('[data-bag]', root); let shown = '';
    const sig = () => JSON.stringify([bag(), get('later', []), promo()]);
    // phones: total + Checkout stay above the app bar until the real button is on screen
    let io; const watch = () => { if (io) io.disconnect(); const b = $('.st-sum .sbtn', box), bar = $('.st-cbar', box); if (!b) return;
      io = new IntersectionObserver(([en]) => { const on = !en.isIntersecting && en.boundingClientRect.top > 0; bar.classList.toggle('on', on); bar.inert = !on; bar.setAttribute('aria-hidden', String(!on)); }, { rootMargin: '0px 0px -70px 0px' }); io.observe(b); };
    const draw = (err, typed) => {
      const a = document.activeElement, f = a && box.contains(a) ? a.dataset.f : ''; shown = sig();
      const code = $('[data-f=code]', box); box.innerHTML = bagLive(err, typed ?? (code ? code.value : '')); watch();
      if (f) { const n = $(`[data-f="${f}"]`, box) || $('[data-f=code], [data-f^=p], .pd-btn', box); if (n) n.focus({ preventScroll: true }); }
    };
    const save = (cart, later) => { put('cart', cart); if (later) put('later', later); if (!DEMO) R.sync(); if (sig() !== shown) draw(); };
    const add = (list, l) => { const ex = list.find((x) => x.k === l.k); if (ex) ex.q += l.q; else list.push(l); return list; };
    const undoable = (msg, fn) => { const was = JSON.stringify([bag(), get('later', [])]); fn(); toast(msg, 'Undo', () => save(...JSON.parse(was))); };
    const copy = (k) => JSON.parse(JSON.stringify(get(k, [])));
    if (!EMPTY) document.addEventListener('rehave:cart', () => { if (sig() !== shown) draw(); }); // changed in the drawer, on a card or in another tab
    shown = sig(); watch();
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset, B = copy('cart'), L = copy('later');
      const rm = (i) => undoable('Removed from your bag', () => { B.splice(i, 1); save(B); });
      if (d.dq) { const l = B[+d.i]; if (l.q + +d.dq < 1) return rm(+d.i); l.q += +d.dq; return save(B); }
      if (d.rm) return rm(+d.rm);
      if (d.save) return undoable('Saved for later', () => { add(L, B.splice(+d.save, 1)[0]); save(B, L); });
      if (d.back) { add(B, L.splice(+d.back, 1)[0]); save(B, L); return toast('Moved to your bag'); }
      if (d.dropl) return undoable('Removed', () => { L.splice(+d.dropl, 1); save(B, L); });
      if ('rmcode' in d) { put('promo', ''); draw(); }
    });
    const close = () => { const i = bag().findIndex((l) => chg && l.k === chg.k); chg = null; const d = $('.st-dlg', root); if (d) d.close(); draw(); const b = $(`[data-chg="${i}"]`, box); if (b) b.focus({ preventScroll: true }); };
    const update = () => {
      const B = copy('cart'), i = B.findIndex((l) => l.k === chg.k), o = B[i]; if (!o) return close();
      const x = R.lineOf(o.v.id, chg.s, chg.c), ex = B.findIndex((l, j) => j !== i && l.k === x.k), at = ex >= 0 ? (ex > i ? ex - 1 : ex) : i;
      if (x.k === o.k) return close();
      if (ex >= 0) { B[ex].q += o.q; B.splice(i, 1); } else B[i] = { ...o, k: x.k, s: x.s, p: x.p, v: x.v };
      chg = null; const d = $('.st-dlg', root); if (d) d.close(); save(B); toast('Your bag is updated'); const b = $(`[data-chg="${at}"]`, box); if (b) b.focus({ preventScroll: true });
    };
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-chg], [data-cs], [data-cc], [data-cgo], [data-cx]'); if (!b) return; const d = b.dataset;
      if (d.chg) {
        const l = bag()[+d.chg]; if (chg && chg.k === l.k) return close();
        chg = { k: l.k, s: l.v.s, c: l.v.c };
        if (phone()) { const g = openDlg(lname(l), `<div class="st-chg">${chgForm(l)}</div>`); g.addEventListener('close', () => { chg = null; }); } else { draw(); $('.st-chg [aria-pressed=true]', box).focus({ preventScroll: true }); }
        return;
      }
      if ('cgo' in d) return update(); if ('cx' in d) return close();
      if (d.cs) chg.s = +d.cs; else chg.c = +d.cc;
      $$('button', b.parentElement).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && chg) close(); });
    box.addEventListener('input', (e) => { if ('note' in e.target.dataset) put('note', e.target.value); });
    box.addEventListener('submit', (e) => {
      e.preventDefault(); const v = $('[data-f=code]', box).value.trim(), code = v.toUpperCase();
      if (CODES[code]) { put('promo', code); draw(); toast('Promo code applied'); } else draw(v ? 'This code is not valid. Check the spelling.' : 'Enter a promo code first.', v);
    });
  }

  /* ================= CHECKOUT ================= */
  function checkout() {
    const T = sums(bag(), promo()), code = promo();
    return `<div class="st-slim"><a href="index.html"><img src="assets/img/z/rehave-logo.webp" alt="Rehave"></a><span>${IC.lock}Secure checkout</span><a href="cart.html${DQ}" class="pd-more">&larr; Back to bag</a></div>
      ${steps(['Bag', 'Details & payment', 'Done'], 1)}
      <div class="st-2col st-co"><form class="st-form" onsubmit="return false">
        <section class="st-card st-blk"><h3><i>1</i>Contact</h3><p class="st-hint">Already have an account? <a href="account/index.html?guest=1">Sign in</a> for faster checkout.</p>
          <div class="st-g2">${field('Full name', inp('e.g. Mariam Ahmed', '', 'text', 'data-k="name" data-err="Please enter your name"'))}${field('Mobile number', `<span class="st-pre"><b>+20</b>${inp('10 1234 5678', '', 'tel', 'data-k="phone" data-err="Enter an Egyptian mobile number, 11 digits"')}</span>`)}</div>
          ${field('Email', inp('For your order receipt', '', 'email'), 1)}</section>
        <section class="st-card st-blk"><h3><i>2</i>Delivery address</h3>
          <div class="st-g2">${field('Governorate', sel(GOV, 'Cairo').replace('<select', '<select data-gov'))}${field('City / area', inp('e.g. Nasr City', '', 'text', 'data-k="area" data-err="Please enter your area"'))}</div>
          ${field('Street address', inp('Street name and number', '', 'text', 'data-k="street" data-err="Please enter your street"'))}
          <div class="st-g3">${field('Building', inp('No.'))}${field('Floor', inp('No.'))}${field('Apartment', inp('No.'))}</div>
          ${field('Landmark', inp('Near a school, mosque, mall...'), 1)}${field('Delivery notes', inp('Best time to call, gate code...'), 1)}
          ${chk('Save this address for next time', true)}</section>
        <section class="st-card st-blk"><h3><i>3</i>Delivery speed</h3><div class="st-opts" data-grp="ship">
          <label class="st-opt"><input type="radio" name="ship" value="std"${DEMO ? '' : ' checked'}>${IC.truck}<span><b>Standard</b><small data-amt="stdt"></small></span><em data-amt="std"></em></label>
          <label class="st-opt"><input type="radio" name="ship" value="exp"${DEMO ? ' checked' : ''}>${IC.box}<span><b>Express</b><small>Next day · Cairo & Giza only</small></span><em>${LE(CFG.express)}</em></label></div></section>
        <section class="st-card st-blk"><h3><i>4</i>Payment</h3><div class="st-opts" data-grp="pay">
          <label class="st-opt on"><input type="radio" name="pay" value="cod" checked>${IC.cash}<span><b>Cash on delivery</b><small>Pay the courier in cash when it arrives</small></span></label>
          <div class="st-panel" data-for="cod"><p>${IC.check}Have the exact amount ready if you can. The courier will call you before arriving.</p></div>
          <label class="st-opt"><input type="radio" name="pay" value="ip">${IC.phone}<span><b>InstaPay / mobile wallet</b><small>Transfer now, upload a screenshot, we confirm it</small></span><span class="st-logos"><b>InstaPay</b><b>Vodafone Cash</b></span></label>
          <div class="st-panel st-ip" data-for="ip">
            <ol class="st-ipsteps">
              <li><b>1. Send the money to</b><div class="st-copy"><span><small>InstaPay</small><span data-cv>${CFG.instapay}</span></span>${copyBtn(CFG.instapay)}</div><div class="st-copy"><span><small>Wallet (Vodafone Cash, Etisalat, Orange)</small><span data-cv>${CFG.wallet}</span></span>${copyBtn(CFG.wallet)}</div></li>
              <li><b>2. What did you transfer?</b><div class="st-opts sm" data-grp="covers">
                <label class="st-opt on"><input type="radio" name="covers" value="all" checked><span><b>Items + delivery</b><small>Nothing to pay at the door</small></span><em data-amt="all"></em></label>
                <label class="st-opt"><input type="radio" name="covers" value="items"><span><b>Items only</b><small>I'll pay <span data-amt="ship"></span> delivery to the courier</small></span><em data-amt="items"></em></label></div></li>
              <li><b>3. Upload the transfer screenshot</b>
                <input type="file" accept="image/png,image/jpeg" data-file hidden>
                <button type="button" class="st-drop" data-drop>${IC.up}<span><b>Click to upload</b> or drag the screenshot here<small>JPG or PNG, up to 5 MB</small></span></button>
                <div class="st-proof" hidden><span class="st-rcpt" data-shot><i>${IC.check}</i><b>InstaPay</b><small>Transfer successful</small><strong data-amt="sent"></strong></span><div><b data-fname translate="no">instapay-transfer.jpg</b><small><span data-fsize>240 KB</span> · uploaded</small></div><button type="button" class="pd-btn ghost sm" data-drop>${IC.swap}Replace photo</button></div>
                <p class="st-err" data-ferr role="alert" hidden></p>
                ${field('Transfer reference number', inp('Found on the InstaPay receipt'), 1)}</li>
            </ol>
            ${chk('I confirm I transferred <b data-amt="sent"></b> to Rehave', false)}
            <p class="st-hint dk">We check every transfer by hand, usually within 2 hours. Your order ships once it is confirmed.</p></div>
        </div></section>
        ${chk('Create an account with these details, to track orders and reorder faster', false)}
        <a href="order.html${DQ}" class="sbtn st-place w-full" data-place><span class="ov"></span><span class="lbl"><span>Place order · <b data-amt="total"></b></span><span>Place order · <b data-amt="total"></b></span></span></a>
        <p class="st-secure">${IC.lock}By placing your order you agree to our <a href="help/terms.html">terms</a> and <a href="help/privacy.html">privacy policy</a>.</p>
      </form>
      <aside class="st-card st-sum"><button type="button" class="st-ost" data-ost aria-expanded="false"><span>Your order</span><b data-amt="total"></b><em>Show</em></button><h3>Your order <a href="cart.html${DQ}" class="pd-more">Edit</a></h3>${mini(bag())}
        ${row('Subtotal', LE(T.sub))}${code ? row(`Promo (${code})`, '−' + LE(T.disc), 'disc') : ''}${row('Delivery', '<span data-amt="ship"></span>')}<div data-cod>${row('Cash on delivery fee', 'Free')}</div>
        ${row('Total', '<span data-amt="total"></span>', 'tot')}<div data-ipdue>${row('Pay at the door', '<span data-amt="door"></span>', 'mut')}</div>${trust}</aside></div>
      <div class="st-slimfoot"><a href="help/shipping-returns.html">Shipping & returns</a><a href="help/privacy.html">Privacy</a><a href="help/terms.html">Terms</a><a href="help/contact.html">Need help?</a></div>
      ${demo([['My bag', '?'], ['Sample', '?demo=1'], ['InstaPay', '?demo=1&pay=ip'], ['Field errors', '?demo=1&err=1']])}`;
  }
  function wireCheckout() {
    const f = $('.st-form', root);
    const T = sums(bag(), promo()), gov = $('[data-gov]', f), exp = $('input[value=exp]', f), std = $('input[value=std]', f);
    // governorate -> row of CFG.zones (Upper Egypt covers the rest)
    const zone = () => { const g = GOV[gov.selectedIndex]; return CFG.zones[/^(Cairo|Giza)$/.test(g) ? 0 : /^(Alexandria|Qalyubia|Sharqia|Dakahlia|Gharbia|Monufia|Beheira|Kafr El Sheikh|Damietta)$/.test(g) ? 1 : /^(Port Said|Ismailia|Suez)$/.test(g) ? 2 : /^(Red Sea|Matrouh|North Sinai|South Sinai)$/.test(g) ? 4 : 3]; };
    const read = () => {
      const near = /^(Cairo|Giza)$/.test(GOV[gov.selectedIndex]); exp.disabled = !near; if (!near) std.checked = true;
      const fee = T.sub >= CFG.freeFrom ? 0 : zone()[1], express = exp.checked, ship = express ? CFG.express : fee;
      return { fee, express, ship, ip: $('input[name=pay]:checked', f).value === 'ip', all: $('input[name=covers]:checked', f).value === 'all' };
    };
    const calc = () => {
      const { fee, ship, ip, all } = read();
      const total = T.net + ship, set = (k, v) => $$(`[data-amt="${k}"]`).forEach((e) => { e.textContent = v; });
      set('std', fee ? LE(fee) : 'Free'); set('stdt', zone()[2]);
      set('ship', ship ? LE(ship) : 'Free'); set('total', LE(total)); set('all', LE(total)); set('items', LE(T.net));
      set('sent', LE(ip && !all ? T.net : total)); set('door', ip ? (all || !ship ? LE(0) : LE(ship)) : LE(total));
      $('[data-cod]').hidden = ip; $('[data-ipdue]').hidden = !ip;
      $$('.st-panel', f).forEach((p) => p.classList.toggle('on', p.dataset.for === (ip ? 'ip' : 'cod')));
      $$('.st-opt', f).forEach((o) => { const i = $('input', o); o.classList.toggle('on', i.checked); o.classList.toggle('dis', i.disabled); });
      if (DEMO) $('[data-place]').setAttribute('href', R.url(ip ? 'order.html?demo=1&pay=ip' : 'order.html?demo=1'));
    };
    // the chosen picture is only shown here, it never leaves the browser
    const file = $('[data-file]', f), proof = $('.st-proof', f), drop = $('.st-drop', f), ferr = $('[data-ferr]', f);
    const showFile = (x) => {
      if (!x) return; const bad = badPic(x);
      ferr.hidden = !bad; if (bad) { ferr.textContent = 'Please choose a JPG or PNG picture, up to 5 MB.'; return; }
      const im = new Image(); im.alt = ''; im.src = URL.createObjectURL(x);
      const sh = $('[data-shot]', f); sh.classList.add('ph'); sh.replaceChildren(im);
      $('[data-fname]', f).textContent = x.name; $('[data-fsize]', f).textContent = x.size < 1048576 ? `${Math.max(1, Math.round(x.size / 1024))} KB` : `${(x.size / 1048576).toFixed(1)} MB`;
      proof.hidden = false; drop.hidden = true;
    };
    file.addEventListener('change', () => { const had = !proof.hidden; showFile(file.files[0]); file.value = ''; if (!had && !proof.hidden) $('[data-drop]', proof).focus({ preventScroll: true }); });
    [drop, proof].forEach((z) => { z.addEventListener('dragover', (e) => { e.preventDefault(); z.classList.add('over'); }); z.addEventListener('dragleave', () => z.classList.remove('over')); z.addEventListener('drop', (e) => { e.preventDefault(); z.classList.remove('over'); showFile(e.dataTransfer.files[0]); }); });
    // place order: kept in this browser only, then the bag is emptied
    $('[data-place]').addEventListener('click', () => {
      if (DEMO) return;
      const { ship, express, ip, all } = read(), v = (k) => $(`[data-k="${k}"]`, f).value.trim(), last = store.get('rehave-last-order', null), at = new Date();
      const eta = new Date(at); eta.setDate(eta.getDate() + (express ? 1 : +zone()[2].match(/(\d+) days/)[1]));
      const o = { no: 'RH-' + (last && last.no ? +last.no.slice(3) + 1 : 10235), lines: bag(), code: promo(), ship, express, pay: ip ? 'ip' : 'cod', covers: all ? 'all' : 'items', at: +at, eta: +eta, name: v('name'), phone: v('phone'), street: v('street'), area: v('area'), gov: GOV[gov.selectedIndex] };
      store.set('rehave-orders', [o, ...store.get('rehave-orders', last ? [last] : [])].slice(0, 20)); store.set('rehave-last-order', o);
      store.set('rehave-cart', []); store.set('rehave-promo', ''); store.set('rehave-note', '');
    });
    f.addEventListener('change', calc);
    f.addEventListener('click', (e) => {
      if (e.target.closest('[data-drop]')) file.click();
    });
    if (Q.get('pay') === 'ip') { $('input[value=ip]', f).checked = true; if (DEMO) { proof.hidden = false; drop.hidden = true; } }
    if (Q.get('err') === '1') $$('[data-err]', f).forEach((i) => { const l = i.closest('.st-f'); l.classList.add('err'); l.insertAdjacentHTML('beforeend', `<em class="st-err">${i.dataset.err}</em>`); });
    calc();
    const ost = $('[data-ost]', root); ost.addEventListener('click', () => { const on = ost.parentElement.classList.toggle('open'); ost.setAttribute('aria-expanded', String(on)); $('em', ost).textContent = on ? 'Hide' : 'Show'; });
  }

  /* ================= ORDER CONFIRMED ================= */
  const ADDR = '<b>Mariam Ahmed</b><br>14 Abbas El Akkad St, Building 7, Floor 3, Apt 12<br>Nasr City, Cairo<br>Near City Stars<br>+20 10 1234 4821';
  const addrOf = (o) => {
    if (o.sample) return ADDR;
    const own = [o.name && `<b>${esc(o.name)}</b>`, o.street && esc(o.street), o.area && esc(o.area), o.phone && `+20 ${esc(o.phone)}`].filter(Boolean);
    return own.length ? own.map((t) => `<span translate="no">${t}</span>`).join('<br>') + `<br><span>${o.gov}</span>` : ADDR; // nothing typed: sample address
  };
  const day = (t) => { const d = new Date(t); return `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]} ${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]}`; };
  const dateOf = (t) => { const d = new Date(t); return `${String(d.getDate()).padStart(2, '0')} ${day(t).split(' ')[2]} ${d.getFullYear()}`; };
  const clock = (t) => { const d = new Date(t), h = d.getHours(); return `${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
  const etaOf = (o) => (o.sample ? 'Mon 28 Dec' : day(o.eta));
  function order() {
    const o = lastOrder() || { ...SORDER, pay: Q.get('pay') === 'ip' ? 'ip' : 'cod' }, T = sums(o.lines, o.code), ip = o.pay === 'ip', tot = T.net + o.ship, sent = o.covers === 'items' ? T.net : tot;
    const flow = ip ? ['Placed', 'Payment check', 'Prepared', 'Shipped', 'Delivered'] : ['Placed', 'Prepared', 'Shipped', 'Delivered'];
    const first = o.sample ? 'Mariam' : esc((o.name || '').split(/\s+/)[0]), ph = o.sample ? '+20 10 •••• 4821' : o.phone ? `+20 •••• ${esc(o.phone.replace(/\D/g, '').slice(-4))}` : '';
    return `<div class="st-thanks st-card"><span class="st-ok">${IC.check}</span><p class="s-eyebrow">Order confirmed</p><h1>${first ? `Thank you, <em${o.sample ? '' : ' translate="no"'}>${first}!</em>` : 'Thank <em>you!</em>'}</h1>
        <p class="st-lead"><span>${ip ? 'We received your order and your transfer screenshot.' : 'Your order is in. We will call you to confirm before it ships.'}</span> ${ph ? `<span>A text with the details is on its way to</span> <span class="ltr">${ph}</span>` : '<span>A text with the details is on its way.</span>'}</p>
        <div class="st-no"><span>Order number</span><b data-cv>${o.no}</b>${copyBtn(o.no)}</div>
        ${steps(flow, 1)}
        ${ip ? `<div class="st-check">${IC.clock}<div><b>We're checking your InstaPay transfer</b><p><strong>${LE(sent)}</strong> <span>${o.covers === 'items' ? 'for your items' : 'for items + delivery'}</span></p><p>Usually confirmed within 2 hours. We will text you once it is approved.</p></div><span class="st-rcpt sm"><i>${IC.check}</i><b>InstaPay</b><strong>${LE(sent)}</strong></span></div>` : ''}
        <div class="st-btns eq">${btn('Track your order', 'account/track.html' + DQ)}<a class="pd-btn ghost" href="#">${IC.wa}Message us on WhatsApp</a>${btn('Continue shopping', 'shop.html', 'ghost')}</div></div>
      <div class="st-g3 st-ordgrid">
        <div class="st-card st-blk"><h3>${IC.box}Items</h3>${mini(o.lines)}</div>
        <div class="st-card st-blk"><h3>${IC.pin}Delivering to</h3><p class="st-addr">${addrOf(o)}</p><p class="st-hint">${IC.truck} ${o.express ? 'Express' : 'Standard'} · arriving <b>${etaOf(o)}</b></p></div>
        <div class="st-card st-blk"><h3>${IC.card}Payment</h3><p class="st-addr"><b>${ip ? 'InstaPay transfer' : 'Cash on delivery'}</b><br>${ip ? 'Screenshot received, under review' : `Pay ${LE(tot)} to the courier`}</p>
          ${row('Subtotal', LE(T.sub))}${T.disc ? row(`Promo (${o.code})`, '−' + LE(T.disc), 'disc') : ''}${row(o.express ? 'Express delivery' : 'Standard delivery', o.ship ? LE(o.ship) : 'Free')}${row('Total', LE(tot), 'tot')}${ip && o.covers === 'items' && o.ship ? row('Pay at the door', LE(o.ship), 'mut') : ''}</div></div>
      ${sec('Made for your routine', 'You may also <em>like</em>', grid(['lotion', 'leavein', 'conditioner']))}
      ${demo([['Last order', '?'], ['Cash on delivery', '?demo=1'], ['InstaPay', '?demo=1&pay=ip']])}`;
  }

  /* ================= TRACK ================= */
  const signed = () => store.get('rehave-in', 0) === 1; // the signed-in preview is on
  const mine = () => { const l = store.get('rehave-orders', null), o = store.get('rehave-last-order', null); return l || (o ? [o] : []); }; // orders placed on this device, newest first
  const orderNo = (t) => { const d = String(t).replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, ''); return d ? 'RH-' + d : ''; };
  const findOrder = (no) => mine().find((o) => o.no === no) || PAST.find((o) => o.no === no) || null;
  /* problem requests: kept in this browser only, each one belongs to an order */
  const reqs = () => store.get('rehave-reqs', []); // newest first
  const SREQ = { id: 'HR-48213', no: 'RH-10188', t: 'Something is damaged', items: [0], st: 1, sample: 1 };
  let shown = null; // the sample request, only when it was asked for
  const reqsOf = (o) => [...reqs(), ...(shown ? [shown] : [])].filter((q) => q.no === o.no);
  // finds an order by its own number (RH) or by the number of a request on it (HR)
  function lookup(t) {
    const no = orderNo(t); if (!no) return { no: '' };
    const id = 'HR-' + no.slice(3), hr = /^\s*hr/i.test(t), q = reqs().find((x) => x.id === id) || (id === SREQ.id ? SREQ : null), o = hr ? null : findOrder(no);
    if (o || !q) return { no: hr ? id : no, o };
    if (q.sample) shown = shown || q; return { no: id, o: findOrder(q.no), q };
  }
  function reqCard(q, o) {
    const at = q.at || o.at + 52 * 36e5, st = q.st || 0, when = (t) => `${day(t)} · ${clock(t)}`;
    const T = [['Received', when(at)], ['In review', 'We usually reply within 2 hours, Sat to Thu, 10 am to 8 pm'], ['Solved', st === 2 ? when(at + 5 * 36e5) : 'We will call or text you with the answer']];
    return `<section class="st-req" data-req="${q.id}"><div class="st-req-h"><div><p class="s-eyebrow">Your request</p><h3 tabindex="-1">${q.t}</h3><small class="ltr">${q.id}</small></div><span class="st-badge ${st === 2 ? 'ok' : 'ship'}">${st === 2 ? IC.check : IC.clock}${T[st][0]}</span></div>
      <ol class="st-tl">${T.map(([t, d], i) => `<li class="${i <= st ? 'done' : ''}${i === st && st < 2 ? ' cur" aria-current="step' : ''}"><i>${i <= st ? IC.check : ''}</i><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ol>
      ${(q.items || []).length ? `<ul class="st-req-i">${q.items.map((i) => o.lines[i]).filter(Boolean).map((l) => `<li>${lthumb(l)}<span><b>${lname(l)}</b><small>${lsub(l)}</small></span></li>`).join('')}</ul>` : ''}
      ${q.addr ? `<p class="st-req-n"><b>New address</b><span translate="no">${esc(q.addr)}</span></p>` : ''}${q.note ? `<p class="st-req-n"><b>Your note</b><span translate="no">${esc(q.note)}</span></p>` : ''}
      <a class="pd-btn ghost sm" href="#">${IC.wa}WhatsApp us</a></section>`;
  }
  function goReq(id) {
    const c = $(`[data-req="${id}"]`, root); if (!c) return; const li = c.closest('.st-ord'), t = li && $('[data-toggle]', li);
    if (li && !li.classList.contains('open')) t.click();
    $('h3', c).focus({ preventScroll: true }); c.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  const stOf = (o) => o.st || 'Placed';
  const badge = (s) => `<span class="st-badge ${s === 'Delivered' ? 'ok' : 'ship'}">${s === 'Shipped' ? IC.truck : IC.check}${s}</span>`;
  // an order number is easy to guess, so anyone who is not the buyer sees only a short, masked version of the address
  const ownOrder = (o) => (o.sample ? signed() && !DEMO : true);
  const maskAddr = '<b>Mariam A.</b><br><span>Nasr City, Cairo</span><br><span>Phone ending in</span> <span class="ltr">4821</span>';
  function timeline(o) {
    if (stOf(o) === 'Delivered') {
      const at = (h) => `${day(o.at + h * 36e5)} · ${clock(o.at + h * 36e5)}`;
      return [['Order placed', at(0), 1], ['Prepared', at(3), 1], ['Shipped', at(7), 1], ['Out for delivery', at(46), 1], ['Delivered', at(49), 1]];
    }
    if (o.sample) return [['Order placed', 'Sun 27 Dec · 11:02 am', 1], ['Prepared', 'Sun 27 Dec · 2:15 pm · packed with care', 1], ['Shipped', 'Sun 27 Dec · 6:40 pm · handed to Bosta', 1], ['Out for delivery', 'Courier will call before arriving', 0], ['Delivered', 'Expected Mon 28 Dec', 0]];
    return [['Order placed', `${day(o.at)} · ${clock(o.at)}`, 1], ...(o.pay === 'ip' ? [['Payment check', 'Usually confirmed within 2 hours', 0]] : []), ['Prepared', 'We will call you to confirm first', 0], ['Shipped', 'We will text you the tracking number', 0], ['Out for delivery', 'Courier will call before arriving', 0], ['Delivered', `Expected ${day(o.eta)}`, 0]];
  }
  function trackRes(o) {
    const T = sums(o.lines, o.code), s = stOf(o), done = s === 'Delivered', tl = timeline(o), cur = tl.filter((x) => x[2]).length - 1, own = ownOrder(o);
    return `<div class="st-2col st-tr"><div class="st-trl"><div class="st-card st-blk"><div class="st-trh"><div><p class="s-eyebrow">Order ${o.no}</p><h2 tabindex="-1">${done ? 'Delivered, <em>enjoy!</em>' : s === 'Shipped' ? 'On its <em>way</em>' : 'We have your <em>order</em>'}</h2><p class="st-hint">${done ? `<span>Arrived</span> <b>${day(o.at + 49 * 36e5)}</b>` : `${o.express ? 'Express delivery' : 'Standard delivery'} · arriving <b>${etaOf(o)}</b>`}</p></div>${badge(s)}</div>
          <div class="st-bar"><span style="width:${done ? 100 : s === 'Shipped' ? 62 : 12}%"></span></div>
          <ol class="st-tl">${tl.map(([t, d, on], i) => `<li class="${on ? 'done' : ''}${i === cur && !done ? ' cur" aria-current="step' : ''}"><i>${on ? IC.check : ''}</i><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ol>
          ${s === 'Shipped' ? `<div class="st-courier">${IC.box}<div><b>Bosta · tracking BST-8841 2207</b><small>Your courier will call from an unknown number, please answer</small></div></div>` : ''}</div>${reqsOf(o).map((q) => `<div class="st-card st-blk">${reqCard(q, o)}</div>`).join('')}</div>
        <aside class="st-card st-blk"><h3>${IC.box}In this order</h3>${mini(o.lines)}${row('Total', LE(T.net + o.ship), 'tot')}<p class="st-addr st-sm">${own ? addrOf(o) : maskAddr}</p>
          ${own ? '' : `<p class="st-priv">${IC.lock}<span>We hide the full address to protect your privacy. <a href="account/index.html?guest=1">Sign in</a> to see it.</span></p>`}
          <button type="button" class="pd-btn ghost w-full" data-prob="${o.no}">Problem with this order?</button></aside></div>`;
  }
  const trackForm = (no, small) => `<form class="st-trf${small ? ' sm' : ''}" data-track novalidate><label class="st-f"><span>${small ? 'Track another order or request' : 'Order number'}</span><span class="st-trf-r"><input class="st-in" data-no placeholder="e.g. RH-10234" value="${esc(no)}" autocomplete="off" autocapitalize="characters"><button class="pd-btn">Track</button></span></label>${small ? '' : '<p class="st-hint">Following a problem? Type your request number, it starts with HR.</p>'}</form>`;
  // o = the order to show, null = not found, undefined = nothing searched yet
  function trackView(o, no = '') {
    if (o) return `${head('Where is my order?', 'Track your <em>order</em>', '', trackForm('', 1))}${trackRes(o)}`;
    const stages = [[IC.check, 'Placed', 'We call you to confirm'], [IC.box, 'Prepared', 'Packed with care, by hand'], [IC.truck, 'Shipped', 'We text you the courier details'], [IC.heart, 'Delivered', 'The courier calls before arriving']];
    return `<div class="st-t0"><div class="st-t0-l">${head('Where is my order?', 'Track your <em>order</em>', 'Type your order number to see where your order is. No account needed.')}
          <div class="st-card st-blk">${trackForm(no)}
            ${o === null ? `<div class="st-nf" role="alert">${IC.search}<div>${/^HR/.test(no) ? `<b>We couldn't find this request</b><p>Check the number and try again. You can also type your order number to see its requests.</p>` : `<b>We couldn't find this order</b><p>Check the number in your text message and try again. New orders can take a few minutes to show.</p>`}</div></div>` : ''}
            <div class="st-where"><b>Where do I find my order number?</b><p>It is in the text message we sent after you ordered, and on the order confirmed page. It starts with RH.</p></div></div></div>
        <div class="st-t0-r" aria-hidden="true"><div class="st-sms"><div class="st-sms-h"><img src="assets/img/z/rehave-logo.webp" alt=""><small>Text message</small></div>
          <div class="st-sms-b"><p>Thank you for your order! We will call you to confirm it.</p><p>Your order number is</p><mark>RH-10234</mark></div><span class="st-sms-tip">${IC.up}<b>This is your order number</b></span></div></div></div>
      <section class="st-t0-s"><h2>What happens after you order</h2><ol>${stages.map(([i, t, d]) => `<li class="st-card">${i}<b>${t}</b><small>${d}</small></li>`).join('')}</ol></section>
      <div class="st-card st-stuck">${IC.wa}<div><h3>Can't find <em>your number?</em></h3><p>Message us with your name and we will look it up for you.</p></div><div class="st-btns"><a class="pd-btn" href="#">WhatsApp us</a>${btn('Read the FAQ', 'help/faq.html', 'ghost')}</div></div>`;
  }
  function track() {
    const rq = +Q.get('req'); if (rq) shown = { ...SREQ, st: rq === 2 ? 2 : 1 };
    const { no: asked, o: hit } = lookup(rq ? SREQ.id : Q.get('no') || ''), o = EMPTY ? null : DEMO ? SORDER : asked ? hit || null : Q.get('new') === '1' ? undefined : mine()[0];
    return `${crumb('Track order')}<div data-trres>${trackView(o, EMPTY ? 'RH-99999' : asked)}</div>
      ${demo([['My order', '?'], ['First visit', '?new=1'], ['Order found', '?demo=1'], ['Not found', '?empty=1'], ['Request in review', '?req=1'], ['Request solved', '?req=2']])}`;
  }
  function wireTrack() {
    const box = $('[data-trres]', root), h = lookup(Q.get('no') || ''); if (h.q) requestAnimationFrame(() => goReq(h.q.id));
    box.addEventListener('submit', (e) => {
      e.preventDefault(); const i = $('[data-no]', e.target), { no, o, q } = lookup(i.value), l = i.closest('.st-f'), was = $('.st-err', l);
      if (was) was.remove(); l.classList.toggle('err', !no);
      if (!no) { l.insertAdjacentHTML('beforeend', '<em class="st-err" role="alert">Enter your order or request number</em>'); return i.focus(); }
      box.innerHTML = trackView(o || null, no); if (o) history.replaceState(null, '', `${location.pathname}?no=${no}`); if (q) return goReq(q.id);
      const f = $(o ? '.st-trh h2' : '[data-no]', box); f.focus({ preventScroll: true }); if (o) f.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }

  /* ================= POP-UPS (bottom sheet on phones) ================= */
  function openDlg(title, body, cls = '') {
    const d = document.createElement('dialog'), from = document.activeElement; d.className = `st-dlg ${cls}`; d.setAttribute('aria-label', title.replace(/<[^>]+>/g, ''));
    d.innerHTML = `<div class="st-dlg-in"><div class="st-dlg-h"><h2>${title}</h2><button type="button" class="st-dlg-x" data-dx>Close</button></div>${body}</div>`;
    root.appendChild(d); d.showModal(); document.documentElement.classList.add('sheet-lock');
    d.addEventListener('mousedown', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('click', (e) => { if (e.target.closest('[data-dx]')) d.close(); });
    d.addEventListener('close', () => { document.documentElement.classList.remove('sheet-lock'); d.remove(); if (from && from.isConnected) from.focus({ preventScroll: true }); });
    return d;
  }
  // marks every empty [data-err] field in f; true when all are filled in
  function valid(f) {
    let bad = null;
    $$('[data-err]', f).forEach((i) => {
      const l = i.closest('.st-f'), was = $('.st-err', l), v = i.value.trim(); if (was) was.remove();
      const m = !i.closest('[hidden]') && (i.type === 'tel' ? !/^(?:20)?0?1\d{9}$/.test(v.replace(/\D/g, '')) : v.length < (+i.dataset.min || 1)); l.classList.toggle('err', m);
      if (m) { l.insertAdjacentHTML('beforeend', `<em class="st-err">${i.dataset.err}</em>`); bad = bad || i; }
    });
    if (bad) bad.focus(); return !bad;
  }
  const badPic = (x) => !/^image\/(png|jpeg)$/.test(x.type) || x.size > 5 * 1024 * 1024;

  /* problem with an order: every option shows only the questions it needs; nothing is sent */
  function problem(no) {
    const o = findOrder(no); if (!o) return; const s = stOf(o), out = s !== 'Placed';
    const KIND = [s === 'Delivered' ? ['late', 'It never arrived', IC.clock] : ['late', 'It is late', IC.clock], ...(out ? [['missing', 'An item is missing', IC.box], ['damaged', 'Something is damaged', IC.warn], ['wrong', 'I got the wrong item', IC.swap]] : []),
      ...(s === 'Delivered' ? [] : [['address', 'Change the address', IC.pin]]), ...(out ? [] : [['cancel', 'Cancel the order', IC.trash]]), ['other', 'Something else', IC.mail]];
    const d = openDlg('Problem with <em>your order</em>', `<form novalidate><p class="st-hint dk"><span>Order</span> <b class="ltr">${o.no}</b></p>
      <fieldset class="st-kinds"><legend>What went wrong?</legend><div>${KIND.map(([k, t, i]) => `<label><input type="radio" name="kind" value="${k}">${i}<span>${t}</span></label>`).join('')}</div></fieldset><p class="st-err" data-e="kind" role="alert" hidden>Pick what went wrong first</p>
      ${out ? `<p class="st-hint">Shipped orders can't be cancelled, but you can return unopened products within 14 days. <a href="help/shipping-returns.html">How returns work</a></p>` : ''}
      <div data-on="missing damaged wrong" hidden><p class="st-dl">Which items?</p><div class="st-pits">${o.lines.map((l, i) => `<label class="st-chk"><input type="checkbox" name="item" value="${i}"><i>${IC.check}</i>${lthumb(l)}<span><b>${lname(l)}</b><small>${lsub(l)}</small></span></label>`).join('')}</div><p class="st-err" data-e="item" role="alert" hidden>Tick at least one item</p></div>
      <div data-on="damaged wrong" hidden><p class="st-dl"><span>Photo of the item</span> <i>(optional)</i></p><input type="file" accept="image/png,image/jpeg" hidden><button type="button" class="st-drop" data-pick>${IC.up}<span><b>Add a photo</b><small>JPG or PNG, up to 5 MB</small></span></button>
        <div class="st-proof" hidden><span class="st-rcpt ph sm" data-shot></span><div><b data-fname translate="no"></b><small>Photo added</small></div><button type="button" class="pd-btn ghost sm" data-pick>${IC.swap}Replace photo</button></div><p class="st-err" data-e="file" role="alert" hidden>Please choose a JPG or PNG picture, up to 5 MB.</p></div>
      <div data-on="address" hidden>${field('New address', inp('Street, building, area and city', '', 'text', 'data-err="Please enter the new address"'))}</div>
      <div data-on="late missing damaged wrong address cancel other" hidden><label class="st-f"><span><span data-nl>Tell us more</span> <i data-nopt>(optional)</i></span><textarea class="st-in" rows="3" data-note2 placeholder="Anything that helps us fix it faster"></textarea></label></div>
      <button class="pd-btn w-full">Send</button></form>`, 'prob');
    const f = $('form', d), note = $('[data-note2]', d), file = $('input[type=file]', d), kind = () => (f.elements.kind.value || '');
    const err = (k, on) => { $(`[data-e="${k}"]`, d).hidden = !on; return on; };
    f.addEventListener('change', (e) => {
      if (e.target === file) {
        const x = file.files[0]; file.value = ''; if (!x || err('file', badPic(x))) return;
        const im = new Image(); im.alt = ''; im.src = URL.createObjectURL(x); $('[data-shot]', d).replaceChildren(im); $('[data-fname]', d).textContent = x.name; $('.st-proof', d).hidden = false; $('.st-drop', d).hidden = true; return;
      }
      if (e.target.name === 'item') return err('item', false);
      if (e.target.name !== 'kind') return;
      err('kind', false); err('item', false); $$('[data-on]', d).forEach((x) => { x.hidden = !x.dataset.on.split(' ').includes(kind()); });
      const other = kind() === 'other'; $('[data-nopt]', d).hidden = other;
      if (other) note.dataset.err = 'Tell us what happened'; else { delete note.dataset.err; const l = note.closest('.st-f'), m = $('.st-err', l); l.classList.remove('err'); if (m) m.remove(); }
    });
    f.addEventListener('click', (e) => { if (e.target.closest('[data-pick]')) file.click(); });
    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (err('kind', !kind())) return $('input[name=kind]', f).focus();
      if (err('item', /^(missing|damaged|wrong)$/.test(kind()) && !$('input[name=item]:checked', f))) return $('input[name=item]', f).focus();
      if (!valid(f)) return;
      let n = Date.now() % 1e5; const id = () => 'HR-' + String(n).padStart(5, '0'); while (reqs().some((x) => x.id === id())) n = (n + 1) % 1e5;
      const its = /^(missing|damaged|wrong)$/.test(kind()), q = { id: id(), no: o.no, t: KIND.find((x) => x[0] === kind())[1], items: its ? $$('input[name=item]:checked', f).map((i) => +i.value) : [], addr: kind() === 'address' ? $('[data-on=address] input', f).value.trim() : '', note: note.value.trim(), at: Date.now(), st: 0 };
      store.set('rehave-reqs', [q, ...reqs()].slice(0, 30));
      const li = $(`[data-ord="${o.no}"]`, root), tr = $('[data-trres]', root); // show it on the page behind the pop-up
      if (tr) tr.innerHTML = trackView(o); if (li) { const op = li.classList.contains('open'); li.outerHTML = ord(o, op ? 0 : 1); }
      d.addEventListener('close', () => { if (d.returnValue === 'go') { if (tr) history.replaceState(null, '', `${location.pathname}?no=${q.id}`); goReq(q.id); } else { const b = $(`[data-prob="${o.no}"]`, root); if (b) b.focus({ preventScroll: true }); } });
      const b = $('.st-dlg-in', d); f.remove();
      b.insertAdjacentHTML('beforeend', `<div class="st-got" role="status"><span class="st-ok">${IC.check}</span><h3 tabindex="-1">We got <em>it</em></h3><p>We usually reply within 2 hours, Sat to Thu, 10 am to 8 pm. We will call or text the mobile number on the order.</p><div class="st-no"><span>Request number</span><b data-cv>${q.id}</b>${copyBtn(q.id)}</div><div class="st-btns eq"><button type="button" class="pd-btn" data-go>Follow my request</button><a class="pd-btn ghost" href="#">${IC.wa}WhatsApp us</a></div></div>`);
      $('[data-go]', d).addEventListener('click', () => d.close('go')); $('.st-got h3', d).focus();
    });
  }

  /* put lines in the shopper's real bag, joining the ones already there */
  function addLines(lines) {
    const c = store.get('rehave-cart', []); lines.forEach((l) => { const ex = c.find((x) => x.k === l.k); if (ex) ex.q += l.q; else c.push(l); });
    store.set('rehave-cart', c); R.sync(true); toast('Added to your bag', 'View bag', () => { location.href = R.url('cart.html'); });
  }

  /* ================= ACCOUNT (kept in this browser only) ================= */
  const ME = { first: 'Mariam', last: 'Ahmed', phone: '010 1234 4821', email: 'mariam@example.com', birth: '1998-04-12', hair: 'Curly', con: ['Frizz', 'Hair fall'], sms: true };
  const me = () => store.get('rehave-prof', ME);
  const ADDRS = [{ id: 1, label: 'Home', def: 1, name: 'Mariam Ahmed', gov: 'Cairo', area: 'Nasr City', street: '14 Abbas El Akkad St', b: '7', f: '3', a: '12', phone: '010 1234 4821' }, { id: 2, label: 'Work', name: 'Mariam Ahmed', gov: 'Cairo', area: 'New Cairo', street: '90 Street', b: 'B2', f: '5', a: '', phone: '010 1234 4821' }];
  const addrs = () => store.get('rehave-addr', ADDRS);
  const own = (t, was) => `<span${was.includes(t) ? '' : ' translate="no"'}>${esc(t)}</span>`; // typed text is never translated
  const meCard = () => { const m = me(), n = `${m.first} ${m.last}`.trim(); return `<span class="st-av" translate="no">${esc((m.first[0] || '') + (m.last[0] || '')).toUpperCase()}</span><div><b>${own(n, ['Mariam Ahmed'])}</b><small>Member since Mar 2026</small></div>`; };
  function accountShell(cur, inner) {
    const t = (k, i, l, h) => `<a href="${h}" data-nav="${k}"${k === cur ? ' class="on" aria-current="page"' : ''}>${i}${l}</a>`;
    return `<div class="st-acc"><aside class="st-card st-side"><div class="st-me">${meCard()}</div>
        <nav class="st-tabs v" aria-label="My account">${t('orders', IC.box, 'My orders', 'account/index.html#orders')}${t('addr', IC.pin, 'Addresses', 'account/index.html#addr')}${t('wish', IC.heart, 'Wishlist', 'account/wishlist.html')}${t('prof', IC.user, 'Profile', 'account/index.html#prof')}${t('out', IC.out, 'Sign out', 'account/index.html?guest=1')}</nav>
        <div class="st-perk">${IC.gift}<div><b>320 points</b><small>LE 32 off your next order</small></div></div></aside>
      <div class="st-acc-m">${inner}</div></div>`;
  }
  const addrList = () => `${addrs().map((a) => `<div class="st-card st-adr${a.def ? ' def' : ''}"><div class="st-adr-h"><b>${IC.pin}${R.AR && a.label === 'Home' ? 'البيت' : own(a.label, ['Home', 'Work'])}</b>${a.def ? '<span class="st-badge ok">Default</span>' : `<button type="button" class="pd-more st-sm" data-adef="${a.id}">Set as default</button>`}</div>
      <p class="st-addr"><b>${own(a.name, ['Mariam Ahmed'])}</b><br>${own(a.street, ['14 Abbas El Akkad St', '90 Street'])}<br>${[['Building', a.b], ['Floor', a.f], ['Apartment', a.a]].filter((x) => x[1]).map(([t, v]) => `<span>${t}</span> <span translate="no">${esc(v)}</span>`).join(' · ') + (a.b || a.f || a.a ? '<br>' : '')}${own(a.area, ['Nasr City', 'New Cairo'])} · <span>${a.gov}</span><br><span class="ltr">${esc(a.phone)}</span></p>
      <div class="st-adr-a"><button type="button" class="pd-more" data-aedit="${a.id}">Edit</button><button type="button" class="pd-more" data-adel="${a.id}">Delete</button></div></div>`).join('')}<button type="button" class="st-card st-adr st-add" data-aedit="0">${IC.plus}<b>Add a new address</b></button>`;
  const profForm = () => { const m = me(), v = (k) => esc(m[k] || ''); return `<div class="st-g2">${field('First name', inp('', v('first'), 'text', 'data-k="first" data-err="Please enter your name"'))}${field('Last name', inp('', v('last'), 'text', 'data-k="last"'))}${field('Mobile number', inp('', v('phone'), 'tel', 'data-k="phone" data-err="Enter an Egyptian mobile number, 11 digits"'))}${field('Email', inp('', v('email'), 'email', 'data-k="email"'))}${field('Birthday', inp('', v('birth'), 'date', 'data-k="birth"'), 1)}</div>
          <div class="st-f"><span>My hair type <i>(helps us recommend)</i></span><div class="st-chips" data-one>${['Straight', 'Wavy', 'Curly', 'Coily'].map((h) => `<button type="button" data-v="${h}" aria-pressed="${h === m.hair}" class="${h === m.hair ? 'on' : ''}">${h}</button>`).join('')}</div></div>
          <div class="st-f"><span>My concerns</span><div class="st-chips" data-con>${['Frizz', 'Dryness', 'Hair fall', 'Dandruff', 'Damage'].map((h) => `<button type="button" data-v="${h}" aria-pressed="${m.con.includes(h)}" class="${m.con.includes(h) ? 'on' : ''}">${h}</button>`).join('')}</div></div>
          ${chk('Send me offers and routine tips by SMS', m.sms)}<div class="st-btns"><button class="pd-btn">Save changes</button><button type="button" class="pd-btn ghost" data-pass>Change password</button></div>`; };
  const ord = (o, i) => { const T = sums(o.lines, o.code), s = stOf(o), tot = LE(T.net + o.ship); return `<li class="st-card st-ord${i === 0 ? ' open' : ''}" data-ord="${o.no}"><div class="st-ord-h"><div class="st-stack">${o.lines.slice(0, 3).map((l) => lthumb(l)).join('')}</div><div><b>${o.no}</b><small>${dateOf(o.at)} · ${T.n} item${T.n > 1 ? 's' : ''}</small>${reqsOf(o).some((q) => (q.st || 0) < 2) ? `<span class="st-rqo">${IC.clock}Request open</span>` : ''}</div>${badge(s)}<b class="st-ord-t">${tot}</b>
        <div class="st-ord-a"><button type="button" class="pd-btn ghost sm" data-toggle aria-expanded="${i === 0}">${i === 0 ? 'Hide details' : 'Details'}</button>${s === 'Delivered' ? `<button type="button" class="pd-btn sm" data-reorder="${o.no}">Reorder</button>` : btn('Track', 'account/track.html?no=' + o.no, 'sm')}</div></div>
        <div class="st-ord-d">${mini(o.lines)}<div class="st-g2"><p class="st-addr st-sm">${addrOf(o)}</p><div>${row('Payment', o.pay === 'ip' ? 'InstaPay' : 'Cash on delivery')}${T.disc ? row(`Promo (${o.code})`, '−' + LE(T.disc), 'disc') : ''}${row('Delivery', o.ship ? LE(o.ship) : 'Free')}${row('Total', tot, 'tot')}</div></div>
          ${reqsOf(o).map((q) => reqCard(q, o)).join('')}<div class="st-btns st-ord-f">${s === 'Delivered' ? '' : `<button type="button" class="pd-btn ghost sm" data-reorder="${o.no}">Reorder</button>`}<button type="button" class="pd-btn ghost sm" data-prob="${o.no}">Problem with this order?</button></div></div></li>`; };
  function account() {
    store.set('rehave-in', Q.get('guest') === '1' ? 0 : 1); // the header's account menu follows this preview
    if (Q.get('guest') === '1') return `${crumb('Account')}<div class="st-auth"><div class="st-auth-art"><img src="${pic('set')}" alt=""><h2>Your hair, <em>remembered</em></h2><ul><li>${IC.check}Track every order</li><li>${IC.check}Reorder your routine in one tap</li><li>${IC.check}Saved addresses, faster checkout</li><li>${IC.check}Birthday treat and early access to deals</li></ul></div>
      <div class="st-card st-auth-f"><div class="st-tabs" data-tabs><button type="button" class="on" data-tab="in">Sign in</button><button type="button" data-tab="up">Create account</button></div>
        <div data-pane="in">${field('Mobile number or email', inp('010 1234 5678'))}${field('Password', inp('Your password', '', 'password'))}<a class="pd-more st-sm" href="#">Forgot password?</a>${btn('Sign in', 'account/index.html', 'w-full mt-4')}<p class="st-or"><span>or</span></p><a class="pd-btn ghost w-full" href="account/index.html">${IC.phone}Sign in with a one-time code</a></div>
        <div data-pane="up" hidden><div class="st-g2">${field('First name', inp('Mariam'))}${field('Last name', inp('Ahmed'))}</div>${field('Mobile number', inp('010 1234 5678', '', 'tel'))}${field('Email', inp('you@example.com', '', 'email'), 1)}${field('Password', inp('At least 8 characters', '', 'password'))}${chk('Send me offers and routine tips', true)}${btn('Create account', 'account/index.html', 'w-full mt-4')}</div>
        <p class="st-hint st-c">No account? You can still <a href="checkout.html">check out as a guest</a>.</p></div></div>
      ${demo([['Signed in', '?'], ['Sign in / sign up', '?guest=1']])}`;
    const all = [...mine(), ...PAST], sum = all.reduce((t, o) => t + sums(o.lines, o.code).net + o.ship, 0);
    return `${crumb('My account')}${accountShell('orders', `
        <div data-pane="orders">${head('Welcome back', 'My <em>orders</em>', `${all.length} orders · ${LE(sum)} with Rehave`)}<ul class="st-ords">${all.map(ord).join('')}</ul></div>
        <div data-pane="addr" hidden>${head('Faster checkout', 'Saved <em>addresses</em>', '')}<div class="st-g2" data-addrs>${addrList()}</div></div>
        <div data-pane="prof" hidden>${head('Your details', 'My <em>profile</em>', '')}<form class="st-card st-blk" data-prof novalidate>${profForm()}</form></div>`)}${demo([['Signed in', '?'], ['Sign in / sign up', '?guest=1']])}`;
  }
  function editAddr(id) {
    const a = addrs().find((x) => x.id === id) || {}, v = (k) => esc(a[k] || ''), E = 'data-err="Please enter ';
    const d = openDlg(id ? 'Edit <em>address</em>' : 'New <em>address</em>', `<form novalidate>${field('Label', inp('Home, Work, Mum\'s...', v('label'), 'text', `data-k="label" ${E}a label"`))}
      <div class="st-g2">${field('Full name', inp('e.g. Mariam Ahmed', v('name'), 'text', `data-k="name" ${E}your name"`))}${field('Mobile number', inp('010 1234 5678', v('phone'), 'tel', 'data-k="phone" data-err="Enter an Egyptian mobile number, 11 digits"'))}</div>
      <div class="st-g2">${field('Governorate', sel(GOV, a.gov || 'Cairo'))}${field('City / area', inp('e.g. Nasr City', v('area'), 'text', `data-k="area" ${E}your area"`))}</div>
      ${field('Street address', inp('Street name and number', v('street'), 'text', `data-k="street" ${E}your street"`))}
      <div class="st-g3">${field('Building', inp('No.', v('b'), 'text', 'data-k="b"'))}${field('Floor', inp('No.', v('f'), 'text', 'data-k="f"'))}${field('Apartment', inp('No.', v('a'), 'text', 'data-k="a"'))}</div>
      ${a.def ? '' : chk('Make this my default address', false)}<div class="st-btns eq"><button class="pd-btn">Save address</button><button type="button" class="pd-btn ghost" data-dx>Cancel</button></div></form>`);
    $('form', d).addEventListener('submit', (e) => {
      e.preventDefault(); const f = e.target; if (!valid(f)) return;
      const n = { ...a, id: id || Date.now(), gov: GOV[$('select', f).selectedIndex] }; $$('[data-k]', f).forEach((i) => { n[i.dataset.k] = i.value.trim(); });
      const c = $('input[type=checkbox]', f), l = id ? addrs().map((x) => (x.id === id ? n : { ...x })) : [...addrs().map((x) => ({ ...x })), n];
      if ((c && c.checked) || l.length === 1) l.forEach((x) => { x.def = x.id === n.id ? 1 : 0; });
      store.set('rehave-addr', l); d.close(); $('[data-addrs]', root).innerHTML = addrList(); toast('Address saved');
    });
  }
  function wireAccount() {
    const show = () => { const k = location.hash.slice(1), t = $(`[data-pane="${k}"]`, root) ? k : 'orders'; $$('[data-pane]', root).forEach((p) => { p.hidden = p.dataset.pane !== t; }); $$('[data-nav]', root).forEach((a) => { const on = a.dataset.nav === t; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); };
    addEventListener('hashchange', show); show();
    const box = $('[data-addrs]', root), put2 = (l) => { store.set('rehave-addr', l); box.innerHTML = addrList(); };
    box.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset, l = addrs().map((x) => ({ ...x }));
      if (d.aedit) return editAddr(+d.aedit);
      if (d.adef) { l.forEach((x) => { x.def = x.id === +d.adef ? 1 : 0; }); put2(l); return toast('Default address changed'); }
      if (d.adel) { const was = addrs(), n = l.filter((x) => x.id !== +d.adel); if (n.length && !n.some((x) => x.def)) n[0].def = 1; put2(n); toast('Address deleted', 'Undo', () => put2(was)); }
    });
    const f = $('[data-prof]', root);
    f.addEventListener('submit', (e) => {
      e.preventDefault(); if (!valid(f)) return; const m = { ...me() };
      $$('[data-k]', f).forEach((i) => { m[i.dataset.k] = i.value.trim(); });
      const h = $('[data-one] .on', f); m.hair = h ? h.dataset.v : ''; m.con = $$('[data-con] .on', f).map((x) => x.dataset.v); m.sms = $('input[type=checkbox]', f).checked;
      store.set('rehave-prof', m); $('.st-me', root).innerHTML = meCard(); toast('Changes saved');
    });
    $('[data-pass]', f).addEventListener('click', () => {
      const d = openDlg('Change <em>password</em>', `<form novalidate>${field('Current password', inp('', '', 'password', 'autocomplete="off" data-err="Enter your current password"'))}${field('New password', inp('At least 8 characters', '', 'password', 'autocomplete="new-password" data-min="8" data-new data-err="Use at least 8 characters"'))}<div class="st-btns eq"><button class="pd-btn">Change password</button><button type="button" class="pd-btn ghost" data-dx>Cancel</button></div></form>`);
      $('form', d).addEventListener('submit', (e) => { e.preventDefault(); if (valid(e.target)) { d.close(); toast('Password changed (preview)'); } });
    });
  }

  /* ================= WISHLIST: the hearts saved on this device; ?list=a,b is a list someone shared ================= */
  let wdemo = ['cream', 'lotion', 'candy-cream', 'set'];
  const LIST = (Q.get('list') || '').split(',').filter((i, k, a) => Object.prototype.hasOwnProperty.call(P, i) && a.indexOf(i) === k), SHARED = LIST.length > 0;
  const wids = () => (EMPTY ? [] : SHARED ? LIST : DEMO ? wdemo : [...C.wish].filter((i) => P[i]).reverse());
  function wishView() {
    const ids = wids(), n = `${ids.length} product${ids.length > 1 ? 's' : ''}`;
    if (!ids.length) return `${head('Saved for later', 'Your <em>wishlist</em>', '')}<div class="st-empty"><span class="st-bigic">${IC.heart}</span><h2>Nothing saved <em>yet</em></h2><p>Tap the heart on any product to keep it here for later.</p><div class="st-btns">${btn('Shop all products', 'shop.html')}</div></div>`;
    const add = '<button type="button" class="pd-btn" data-addall>Add all to bag</button>';
    return `${SHARED ? head('Shared with you', 'A shared <em>wishlist</em>', n, `<div class="st-btns"><button type="button" class="pd-btn ghost" data-saveall>${IC.heart}Save to my wishlist</button>${add}</div>`)
      : head('Saved for later', 'Your <em>wishlist</em>', n, `<div class="st-btns"><button type="button" class="pd-btn ghost" data-share>${IC.copy}Share list</button>${add}</div>`)}
      ${SHARED || signed() ? '' : `<p class="st-guest">${IC.phone}<span><span>Saved on this device only.</span> <a href="account/index.html?guest=1&tab=up">Create an account</a> <span>to keep it everywhere.</span></span></p>`}
      <div class="hd-grid hd-3 pd-grid st-wgrid two-up">${ids.map((i, k) => C.flip(P[i], k)).join('')}</div>`;
  }
  function wishlist() {
    const v = `<div data-wbox>${wishView()}</div>`, ids = wids();
    return `${crumb(...(signed() && !SHARED ? [['My account', 'account/index.html'], 'Wishlist'] : ['Wishlist']))}${signed() && !SHARED ? accountShell('wish', v) : v}
      ${ids.length ? sec('Others also saved', 'You might <em>love</em>', grid(best(3, ids))) : bestSec()}${demo([['My wishlist', '?'], ['With items', '?demo=1'], ['Empty', '?empty=1']])}`;
  }
  function wireWish() {
    const box = $('[data-wbox]', root), saveWish = (l) => { C.wish.clear(); l.forEach((i) => C.wish.add(i)); store.set('rehave-wish', l); $$('[data-wish]', root).forEach((b) => b.setAttribute('aria-pressed', String(C.wish.has(b.dataset.wish)))); };
    const draw = () => { box.innerHTML = wishView(); if (DEMO) $$('[data-wish]', box).forEach((b) => b.setAttribute('aria-pressed', 'true')); R.railDots(box); };
    if (DEMO) { // samples: the hearts work on the sample list, never on the shopper's own
      draw();
      addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-wbox] [data-wish]'); if (!b) return; e.stopPropagation(); e.preventDefault(); const was = wdemo; wdemo = wdemo.filter((i) => i !== b.dataset.wish); draw(); toast('Removed from your wishlist', 'Undo', () => { wdemo = was; draw(); }); }, true);
    } else if (!SHARED && !EMPTY) document.addEventListener('rehave:wish', (e) => {
      draw(); if (!e.detail.on) toast('Removed from your wishlist', 'Undo', () => { saveWish(e.detail.was); draw(); });
    });
    box.addEventListener('click', (e) => {
      if (e.target.closest('[data-addall]')) addLines(wids().map((i) => ({ ...R.lineOf(i), q: 1 })));
      if (e.target.closest('[data-saveall]')) { saveWish([...new Set([...C.wish, ...LIST])]); toast('Saved to your wishlist', 'View', () => { location.href = R.url('account/wishlist.html'); }); }
      if (e.target.closest('[data-share]')) {
        const u = `${location.origin}${location.pathname}?list=${wids().join(',')}`;
        (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => toast('Link copied'), () => { const d = openDlg('Share <em>list</em>', `<p class="st-hint dk">Copy this link to share your list.</p><input class="st-in" readonly dir="ltr" value="${esc(u)}" aria-label="Link">`); $('input', d).select(); });
      }
    });
  }

  /* ================= CONTACT ================= */
  function contact() {
    const card = (ic, t, d, a) => `<a class="st-card st-ci" href="${a}">${ic}<span><b>${t}</b><small>${d}</small></span></a>`;
    const sent = Q.get('sent') === '1';
    return `${crumb('Contact')}<div class="st-contact"><div>${head('Contact us', 'We\'d love to <em>hear from you</em>', 'Questions about an order, your hair or wholesale? A real person answers, usually within a few hours.')}
        <div class="st-cis">${card(IC.wa, 'WhatsApp', CFG.whatsapp + ' · fastest reply', '#')}${card(IC.call, 'Call us', CFG.phone, '#')}${card(IC.mail, 'Email', CFG.email, '#')}${card(IC.ig, 'Instagram', '@rehave.eg · DMs open', '#')}</div>
        <p class="st-hours">${IC.clock}${CFG.hours}</p>
        <a class="st-card st-cqc" href="consult.html"><span class="st-cqc-i">${IC.star}</span><span><b>Get a personal routine</b><small>Answer a few questions about your hair or skin. Our expert replies on WhatsApp within 24 hours.</small></span><i aria-hidden="true">&rarr;</i></a></div>
      ${sent ? `<div class="st-card st-blk st-sent"><span class="st-ok">${IC.check}</span><h2>Message <em>sent</em></h2><p>Thanks, Mariam. We will reply to your WhatsApp or email within a few hours.</p>${btn('Back to shopping', 'shop.html', 'ghost')}</div>`
      : `<form class="st-card st-blk" onsubmit="return false"><h3>Send a message</h3><div class="st-f"><span>What is it about?</span><div class="st-chips">${['Order question', 'Product advice', 'Wholesale', 'Other'].map((h, i) => `<button type="button" class="${i ? '' : 'on'}">${h}</button>`).join('')}</div></div>
        <div class="st-g2">${field('Name', inp('Your name'))}${field('Mobile number', inp('010 1234 5678', '', 'tel'))}</div>${field('Email', inp('you@example.com', '', 'email'), 1)}${field('Order number', inp('e.g. RH-10234'), 1)}
        ${field('Message', '<textarea class="st-in" rows="5" placeholder="How can we help?"></textarea>')}<a class="pd-btn w-full" href="help/contact.html?sent=1">Send message</a></form>`}</div>
      ${sec('Quick answers', 'Before you <em>write</em>', `<div class="st-g3">${[['When will my order arrive?', 'Cairo & Giza in 1 to 2 days, the rest of Egypt in 2 to 6 days.'], ['How does InstaPay payment work?', 'Transfer, upload the screenshot at checkout, and we confirm it within about 2 hours.'], ['Can I return a product?', 'Unopened products within 14 days. Opened ones if they arrived damaged.']].map(([q, a]) => `<div class="st-card st-blk"><h3>${q}</h3><p class="st-hint">${a}</p></div>`).join('')}</div>`, '<a class="pd-more" href="help/faq.html">All questions &rarr;</a>')}
      ${demo([['Form', '?'], ['Message sent', '?sent=1']])}`;
  }

  /* ================= FAQ ================= */
  const FAQ = [
    ['Orders & delivery', [['How long does delivery take?', 'Cairo and Giza: 1 to 2 working days. Alexandria and the Delta: 2 to 3. Upper Egypt, Red Sea and Sinai: 3 to 6. Express next-day delivery is available in Cairo and Giza.'], ['How much is delivery?', 'From LE 50 depending on your governorate. Standard delivery is free on orders over LE 500.'], ['Can I change or cancel my order?', 'Yes, until it ships. Message us on WhatsApp with your order number.'], ['How do I track my order?', 'Use the Track order page with your order number. It is in the text message we sent you.']]],
    ['Payment', [['Which payment methods do you accept?', 'Cash on delivery, InstaPay, and mobile wallets (Vodafone Cash, Etisalat Cash, Orange Cash).'], ['How does InstaPay payment work?', 'At checkout choose InstaPay, transfer the amount to our handle, then upload a screenshot of the transfer. Tell us if you paid for delivery too or only the items. We check it by hand, usually within 2 hours, and then ship.'], ['Is there a fee for cash on delivery?', 'No, cash on delivery is free.']]],
    ['Products & hair types', [['Which products are right for my hair?', 'Take our free consultation: answer a few quick questions and a Rehave expert sends you a personal routine on WhatsApp within 24 hours. <a href="consult.html">Start the consultation</a>. You can also shop by concern: softness, repair, scalp and growth, wash day or curly care.'], ['Are Rehave products safe for kids?', 'The Candy range is made gentle and low-protein for curly and kids\' hair.'], ['Do the products contain sulfates or alcohol?', 'Our shampoos are sulfate-free and the scalp lotion has zero alcohol. Full ingredients are on every product page.']]],
    ['Returns & refunds', [['What is your return policy?', 'Unopened products can be returned within 14 days of delivery. Opened products only if they arrived damaged or wrong.'], ['How do refunds work?', 'Once we receive the return, we refund by InstaPay or wallet within 5 working days.']]],
  ];
  function faq() {
    return `${crumb('FAQ')}<div class="st-faqhero">${head('Help centre', 'How can we <em>help?</em>', '')}<label class="st-search">${IC.search}<input class="st-in" placeholder="Search questions, e.g. InstaPay, delivery, returns" data-faqq></label>
        <nav class="st-chips st-faqnav">${FAQ.map(([g], i) => `<a href="#faq-${i}">${g}</a>`).join('')}</nav></div>
      <div class="st-faq">${FAQ.map(([g, qs], i) => `<section id="faq-${i}" class="st-faqg"><h2>${g}</h2>${qs.map(([q, a], k) => `<details class="st-card st-q"${i === 0 && k === 0 ? ' open' : ''}><summary>${q}${IC.plus}</summary><p>${a}</p></details>`).join('')}</section>`).join('')}
        <p class="st-none" hidden>No questions match. Try another word, or <a href="help/contact.html">ask us</a>.</p></div>
      <div class="st-card st-stuck">${IC.wa}<div><h3>Still <em>stuck?</em></h3><p>Message us and a real person will answer, usually within a few hours.</p></div><div class="st-btns"><a class="pd-btn" href="#">WhatsApp us</a>${btn('Contact form', 'help/contact.html', 'ghost')}</div></div>`;
  }
  function wireFaq() {
    const q = $('[data-faqq]', root); if (!q) return;
    q.addEventListener('input', () => {
      const t = q.value.trim().toLowerCase(); let any = 0;
      $$('.st-q', root).forEach((d) => { const m = !t || d.textContent.toLowerCase().includes(t); d.hidden = !m; if (m) any = 1; if (t && m) d.open = true; });
      $$('.st-faqg', root).forEach((g) => { g.hidden = !$$('.st-q', g).some((d) => !d.hidden); });
      $('.st-none', root).hidden = !!any;
    });
  }

  /* ================= SHIPPING & RETURNS ================= */
  function shipping() {
    const stat = (ic, b, s) => `<div class="st-card st-stat">${ic}<b>${b}</b><small>${s}</small></div>`;
    return `${crumb('Shipping & returns')}${head('Delivery anywhere in Egypt', 'Shipping & <em>returns</em>', 'Everything about getting your order, and sending it back if it is not right.')}
      <div class="st-g3">${stat(IC.truck, 'Free delivery', `Standard, on orders over ${LE(CFG.freeFrom)}`)}${stat(IC.box, 'Next-day Express', `Cairo & Giza · ${LE(CFG.express)}`)}${stat(IC.back, '14-day returns', 'Unopened products')}</div>
      ${sec('Fees & times', 'Delivery <em>by area</em>', `<div class="st-card st-tblw"><table class="st-tbl"><thead><tr><th>Area</th><th>Standard fee</th><th>Delivery time</th><th>Over ${LE(CFG.freeFrom)}</th></tr></thead><tbody>${CFG.zones.map(([a, f, t]) => `<tr><td>${a}</td><td>${LE(f)}</td><td>${t}</td><td class="ok">Free</td></tr>`).join('')}<tr><td>Express (Cairo & Giza)</td><td>${LE(CFG.express)}</td><td>Next working day</td><td>${LE(CFG.express)}</td></tr></tbody></table></div><p class="st-hint">Orders placed before 2 pm ship the same day. InstaPay orders ship once the transfer is confirmed. Fridays and public holidays are not working days.</p>`)}
      ${sec('Changed your mind?', 'How to <em>return</em>', `<ol class="st-rsteps">${[['Message us', 'Within 14 days of delivery, on WhatsApp or the contact form, with your order number.'], ['Pack it', 'Unopened, in the original packaging. Add the order number on a note.'], ['We collect it', 'A courier picks it up from your address. Free if the product was damaged or wrong.'], ['Get your refund', 'By InstaPay or wallet within 5 working days of receiving it.']].map(([t, d], i) => `<li class="st-card"><i>${i + 1}</i><b>${t}</b><p>${d}</p></li>`).join('')}</ol>
        <div class="st-g2 st-rules"><div class="st-card st-blk"><h3>${IC.check}We accept</h3><ul><li>Unopened products within 14 days</li><li>Products that arrived damaged or leaking</li><li>A wrong product or size</li></ul></div><div class="st-card st-blk no"><h3>×  We can't accept</h3><ul><li>Opened or used products (for hygiene)</li><li>Free gifts on their own</li><li>Returns after 14 days</li></ul></div></div>`)}
      <p class="st-ph">Placeholder policy: replace fees, times and rules with the client's approved text.</p>`;
  }

  /* ================= LEGAL ================= */
  const LEGAL = {
    privacy: ['Privacy <em>policy</em>', ['Information we collect', 'What we use it for', 'Payments and transfer screenshots', 'Cookies', 'Sharing with couriers', 'How long we keep it', 'Your rights', 'Contact']],
    terms: ['Terms of <em>service</em>', ['Using this website', 'Orders and acceptance', 'Prices and promo codes', 'Payment (cash on delivery and InstaPay)', 'Delivery', 'Returns and refunds', 'Product use and allergies', 'Liability', 'Changes to these terms', 'Contact']],
  };
  function legal() {
    const [h, secs] = LEGAL[PAGE];
    const lorem = 'This section is placeholder text. Replace it with the client\'s approved wording. Keep sentences short and plain, say what happens and what the customer can do, and link to the related pages like shipping and returns or the contact form.';
    return `${crumb(h.replace(/<\/?em>/g, ''))}${head('Last updated 27 Dec 2026', h, '')}<p class="st-ph">Placeholder text: replace with the client's approved policy before launch.</p>
      <div class="st-legal"><nav class="st-card st-toc"><b>On this page</b>${secs.map((s, i) => `<a href="#l-${i}">${i + 1}. ${s}</a>`).join('')}</nav>
        <article class="st-card st-art">${secs.map((s, i) => `<section id="l-${i}"><h2>${i + 1}. ${s}</h2><p>${lorem}</p>${i % 3 === 0 ? '<ul><li>First point the customer should know.</li><li>Second point, in plain words.</li><li>Third point, with a link to <a href="help/contact.html">contact us</a>.</li></ul>' : ''}</section>`).join('')}</article></div>`;
  }

  /* ================= 404 ================= */
  function notFound() {
    return `<div class="st-404"><p class="st-4"><span>4</span><img src="assets/img/z/rehave-jar.webp" alt=""><span>4</span></p><h1>This page took a <em>wash day</em></h1><p class="st-lead">The link may be old or mistyped. Search for what you need, or start from our best sellers.</p>
        <form class="st-search" action="shop.html">${IC.search}<input class="st-in" name="q" placeholder="Search products, e.g. hair mask"><button class="pd-btn sm">Search</button></form>
        <div class="st-btns">${btn('Back to home', 'index.html', 'ghost')}${btn('Shop all products', 'shop.html')}</div></div>${bestSec()}${seenSec()}`;
  }

  /* ================= shared wiring ================= */
  function wire() {
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) { const box = t.closest('[data-tabs]'); $$('[data-tab]', box).forEach((b) => b.classList.toggle('on', b === t)); $$('[data-pane]', root).forEach((p) => { p.hidden = p.dataset.pane !== t.dataset.tab; }); }
      const ch = e.target.closest('.st-chips button'); if (ch) { if (ch.closest('[data-one]')) $$('button', ch.parentElement).forEach((b) => { if (b !== ch) { b.classList.remove('on'); b.setAttribute('aria-pressed', 'false'); } }); ch.setAttribute('aria-pressed', String(ch.classList.toggle('on'))); }
      const tg = e.target.closest('[data-toggle]'); if (tg) { const on = tg.closest('.st-ord').classList.toggle('open'); tg.setAttribute('aria-expanded', String(on)); tg.textContent = on ? 'Hide details' : 'Details'; }
      const pr = e.target.closest('[data-prob]'); if (pr) problem(pr.dataset.prob);
      const re = e.target.closest('[data-reorder]'); if (re) addLines(findOrder(re.dataset.reorder).lines.map((l) => ({ ...(l.v ? R.lineOf(l.v.id, l.v.s, l.v.c) : l), q: l.q })));
      const cp = e.target.closest('[data-copy]'); if (cp) copyNo(cp);
    });
  }
  const WA = `<a class="st-wa" href="#" aria-label="Chat with us on WhatsApp">${IC.wa}<span>Chat with us</span></a>`;

  const consult = () => `${crumb('Free consultation')}<div id="cq" class="cq"></div>`;
  if (PAGE === 'checkout' && !bag().length) { location.replace(R.url('cart.html')); return; } // nothing to check out
  const PAGES = { consult, cart, checkout, order, track, account, wishlist, contact, faq, shipping, privacy: legal, terms: legal, 404: notFound };
  root.innerHTML = `<div class="pd-wrap">${(PAGES[PAGE] || notFound)()}</div>${PAGE === 'checkout' ? '' : WA}`;
  wire();
  if (PAGE === 'cart') wireCart();
  if (PAGE === 'checkout') wireCheckout();
  if (PAGE === 'track') wireTrack();
  if (PAGE === 'account' && Q.get('tab') === 'up') { const t = $('[data-tab=up]', root); if (t) t.click(); }
  if (PAGE === 'account' && Q.get('guest') !== '1') wireAccount();
  if (PAGE === 'wishlist') wireWish();
  if (PAGE === 'faq') wireFaq();
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.pd-sec', root).forEach((el) => { el.classList.add('rv'); io.observe(el); });
})();
