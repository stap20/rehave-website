/* Rehave store pages (DESIGN ONLY, sample content): cart, checkout, order, track, account, wishlist, contact, faq,
   shipping, privacy, terms, 404, consult (shell only: consult.js fills #cq). Built by build-store.py from index.html into <main id="st" data-page="...">.
   No real logic yet: no saved orders, no validation, no uploads. The only behaviour is switching visual states
   (payment panels, tabs, accordions, empty states) so the client and UX designer can see every screen.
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

  /* sample bag and orders */
  const BAG = [
    { id: 'cream', v: ['250 g', 'Lavender'], q: 1, p: 320, o: 420 },
    { id: 'mask', v: ['500 g', 'Vanilla'], q: 2, p: 390, o: 480 },
    { id: 'set', v: null, q: 1, p: 1190, o: 1470 },
  ];
  const SUB = BAG.reduce((t, l) => t + l.p * l.q, 0), OLD = BAG.reduce((t, l) => t + l.o * l.q, 0), DISC = Math.round(SUB * 0.15), NET = SUB - DISC;
  const ORDERS = [
    { no: 'RH-10234', date: '27 Dec 2026', st: 'Shipped', ids: ['cream', 'mask', 'set'], n: 4, tot: NET + CFG.express },
    { no: 'RH-10188', date: '02 Dec 2026', st: 'Delivered', ids: ['lotion', 'shampoo'], n: 2, tot: 560 },
    { no: 'RH-10102', date: '14 Nov 2026', st: 'Delivered', ids: ['candy'], n: 1, tot: 549 },
  ];

  const IC = {
    check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M9 7 4 12l5 5"/><path d="M4 12h11a5 5 0 0 1 0 10h-2"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    gift: '<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-2-4-6-4-6-1.5S10 9 12 9c2 0 6 0 6-1.5S14 5 12 9"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M10 7V4.5h4V7M6.5 7l1 13h9l1-13"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/></svg>',
    up: '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.3 2 2.5 4.3 4.6 4.8l1.2-1.2 1.8.8c-.2 1.3-1.2 2-2.4 1.9-3-.3-6.3-3.6-6.6-6.6C7.5 8 8.3 7 9.6 6.9l.8 1.8z"/></svg>',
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
  const demo = (states) => `<div class="st-demo" role="navigation" aria-label="Preview states"><span>Preview</span>${states.map(([t, q]) => `<a href="${q}" class="${(location.search || '?') === (q || '?') ? 'on' : ''}">${t}</a>`).join('')}</div>`;
  const toast = (t) => { let el = $('.st-toast'); if (!el) { el = document.createElement('div'); el.className = 'st-toast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1800); };
  const steps = (list, cur) => `<ol class="st-steps">${list.map((s, i) => `<li class="${i < cur ? 'done' : i === cur ? 'cur' : ''}"><i>${i < cur ? IC.check : i + 1}</i><span>${s}</span></li>`).join('')}</ol>`;
  const seen = () => store.get('rehave-seen', []).filter((i) => P[i]).slice(0, 4);
  const seenSec = () => (seen().length >= 2 ? sec('Pick up where you left off', 'Recently <em>viewed</em>', `<div class="pd-seen-row">${seen().map((i) => `<a href="${R.prodHref(i)}" class="st-seen">${thumb(i)}<b>${P[i].name}</b><span>${LE(P[i].price)}</span></a>`).join('')}</div>`) : '');
  const trust = `<ul class="st-trust"><li>${IC.cash}<span><b>Cash on delivery</b>Pay when it arrives</span></li><li>${IC.phone}<span><b>InstaPay & wallets</b>Transfer and upload proof</span></li><li>${IC.back}<span><b>14-day returns</b>Unopened products</span></li></ul>`;

  /* ================= CART ================= */
  function cart() {
    if (EMPTY) return `${crumb('Bag')}${head('Your bag', 'Your bag is <em>empty</em>', '')}
      <div class="st-empty"><img src="assets/img/z/rehave-jar.webp" alt=""><h2>A little softness is <em>one tap away</em></h2><p>Start with a best seller, or find the routine for your hair.</p><div class="st-btns">${btn('Shop all products', 'shop.html')}${btn('Find my routine', 'index.html#goals', 'ghost')}</div></div>
      ${bestSec()}${seenSec()}${demo([['Full bag', '?'], ['Empty bag', '?empty=1']])}`;
    const line = (l) => `<li class="st-line">${thumb(l.id, 'lg')}
      <div class="st-line-b"><div class="st-line-t"><a class="st-name" href="${R.prodHref(l.id)}">${P[l.id].name}</a><div class="st-price"><b>${LE(l.p * l.q)}</b><s>${LE(l.o * l.q)}</s></div></div>
        ${l.v ? `<div class="st-vars"><button type="button" class="st-var"><small>Size</small>${l.v[0]}${IC.chev}</button><button type="button" class="st-var"><small>Scent</small><i style="--sw:${R.SW[l.v[1]]}"></i>${l.v[1]}${IC.chev}</button></div>` : `<p class="st-inc">${C.BITEMS[l.id] ? C.BITEMS[l.id].map((i) => P[i] ? P[i].name.replace('Caffiplus ', '') : i).join(' · ') : P[l.id].size}</p>`}
        <div class="st-line-f"><span class="qty st-qty"><button type="button" aria-label="Decrease">−</button><span>${l.q}</span><button type="button" aria-label="Increase">+</button></span>
          <span class="st-acts"><button type="button">${IC.heart}Save for later</button><button type="button">${IC.trash}Remove</button></span></div></div></li>`;
    return `${crumb(['Shop', 'shop.html'], 'Bag')}${head('Your bag', 'Your <em>bag</em>', `${BAG.reduce((t, l) => t + l.q, 0)} items · you save ${LE(OLD - SUB + DISC)} today`, btn('Continue shopping', 'shop.html', 'ghost'))}
      <div class="st-2col"><div>
        <div class="st-card st-gift">${IC.gift}<div><b>Free silk scrunchie unlocked.</b> It is in your bag.<div class="gift-bar mt-2"><span style="width:100%"></span></div></div></div>
        <ul class="st-card st-lines">${BAG.map(line).join('')}</ul>
        <div class="st-card st-note"><label class="st-f"><span>Note for your order <i>(optional)</i></span><textarea class="st-in" rows="2" placeholder="Gift message, delivery time, anything we should know"></textarea></label></div>
      </div>
      <aside class="st-card st-sum"><h3>Order summary</h3>
        <div class="st-promo"><input class="st-in" placeholder="Promo code" value="WELCOME15"><button type="button" class="pd-btn sm">Apply</button></div>
        <p class="st-applied">${IC.check}<b>WELCOME15</b> applied: 15% off your first order <button type="button" aria-label="Remove code">×</button></p>
        ${row('Subtotal', LE(SUB))}${row('Promo (WELCOME15)', '−' + LE(DISC), 'disc')}${row('Delivery', 'Calculated at checkout', 'mut')}
        <p class="st-free">${IC.truck}Standard delivery is <b>free</b> on orders over ${LE(CFG.freeFrom)}</p>
        ${row('Total', LE(NET), 'tot')}
        <a href="checkout.html" class="sbtn mt-4 w-full"><span class="ov"></span><span class="lbl"><span>Checkout</span><span>Checkout</span></span></a>
        <p class="st-secure">${IC.lock}Secure checkout · no account needed</p>${trust}</aside></div>
      ${sec('Complete the routine', 'Pairs well <em>with</em>', grid(['lotion', 'leavein', 'shampoo']))}${seenSec()}
      ${demo([['Full bag', '?'], ['Empty bag', '?empty=1']])}`;
  }

  /* ================= CHECKOUT ================= */
  function checkout() {
    const lines = BAG.map((l) => `<li>${thumb(l.id)}<em>${l.q}</em><div><b>${P[l.id].name}</b><small>${l.v ? l.v.join(' · ') : P[l.id].size}</small></div><span>${LE(l.p * l.q)}</span></li>`).join('');
    return `<div class="st-slim"><a href="index.html"><img src="assets/img/z/rehave-logo.webp" alt="Rehave"></a><span>${IC.lock}Secure checkout</span><a href="cart.html" class="pd-more">&larr; Back to bag</a></div>
      ${steps(['Bag', 'Details & payment', 'Done'], 1)}
      <div class="st-2col st-co"><form class="st-form" onsubmit="return false">
        <section class="st-card st-blk"><h3><i>1</i>Contact</h3><p class="st-hint">Already have an account? <a href="account/index.html?guest=1">Sign in</a> for faster checkout.</p>
          <div class="st-g2">${field('Full name', inp('e.g. Mariam Ahmed', '', 'text', 'data-err="Please enter your name"'))}${field('Mobile number', `<span class="st-pre"><b>+20</b>${inp('10 1234 5678', '', 'tel', 'data-err="Enter an Egyptian mobile number, 11 digits"')}</span>`)}</div>
          ${field('Email', inp('For your order receipt', '', 'email'), 1)}</section>
        <section class="st-card st-blk"><h3><i>2</i>Delivery address</h3>
          <div class="st-g2">${field('Governorate', sel(GOV, 'Cairo'))}${field('City / area', inp('e.g. Nasr City', '', 'text', 'data-err="Please enter your area"'))}</div>
          ${field('Street address', inp('Street name and number', '', 'text', 'data-err="Please enter your street"'))}
          <div class="st-g3">${field('Building', inp('No.'))}${field('Floor', inp('No.'))}${field('Apartment', inp('No.'))}</div>
          ${field('Landmark', inp('Near a school, mosque, mall...'), 1)}${field('Delivery notes', inp('Best time to call, gate code...'), 1)}
          ${chk('Save this address for next time', true)}</section>
        <section class="st-card st-blk"><h3><i>3</i>Delivery speed</h3><div class="st-opts" data-grp="ship">
          <label class="st-opt"><input type="radio" name="ship" value="0">${IC.truck}<span><b>Standard</b><small>2 to 4 working days</small></span><em>Free</em></label>
          <label class="st-opt on"><input type="radio" name="ship" value="${CFG.express}" checked>${IC.box}<span><b>Express</b><small>Next day · Cairo & Giza only</small></span><em>${LE(CFG.express)}</em></label></div></section>
        <section class="st-card st-blk"><h3><i>4</i>Payment</h3><div class="st-opts" data-grp="pay">
          <label class="st-opt on"><input type="radio" name="pay" value="cod" checked>${IC.cash}<span><b>Cash on delivery</b><small>Pay the courier in cash when it arrives</small></span></label>
          <div class="st-panel" data-for="cod"><p>${IC.check}Have the exact amount ready if you can. The courier will call you before arriving.</p></div>
          <label class="st-opt"><input type="radio" name="pay" value="ip">${IC.phone}<span><b>InstaPay / mobile wallet</b><small>Transfer now, upload a screenshot, we confirm it</small></span><span class="st-logos"><b>InstaPay</b><b>Vodafone Cash</b></span></label>
          <div class="st-panel st-ip" data-for="ip">
            <ol class="st-ipsteps">
              <li><b>1. Send the money to</b><div class="st-copy"><span><small>InstaPay</small>${CFG.instapay}</span><button type="button" data-copy="${CFG.instapay}">${IC.copy}Copy</button></div><div class="st-copy"><span><small>Wallet (Vodafone Cash, Etisalat, Orange)</small>${CFG.wallet}</span><button type="button" data-copy="${CFG.wallet}">${IC.copy}Copy</button></div></li>
              <li><b>2. What did you transfer?</b><div class="st-opts sm" data-grp="covers">
                <label class="st-opt on"><input type="radio" name="covers" value="all" checked><span><b>Items + delivery</b><small>Nothing to pay at the door</small></span><em data-amt="all"></em></label>
                <label class="st-opt"><input type="radio" name="covers" value="items"><span><b>Items only</b><small>I'll pay <span data-amt="ship"></span> delivery to the courier</small></span><em data-amt="items"></em></label></div></li>
              <li><b>3. Upload the transfer screenshot</b>
                <button type="button" class="st-drop" data-drop>${IC.up}<span><b>Click to upload</b> or drag the screenshot here<small>JPG or PNG, up to 5 MB</small></span></button>
                <div class="st-proof" hidden><span class="st-rcpt"><i>${IC.check}</i><b>InstaPay</b><small>Transfer successful</small><strong data-amt="sent"></strong></span><div><b>instapay-transfer.jpg</b><small>240 KB · uploaded</small></div><button type="button" class="pd-more" data-drop>Replace</button></div>
                ${field('Transfer reference number', inp('Found on the InstaPay receipt'), 1)}</li>
            </ol>
            ${chk('I confirm I transferred <b data-amt="sent"></b> to Rehave', false)}
            <p class="st-hint">We check every transfer by hand, usually within 2 hours. Your order ships once it is confirmed.</p></div>
        </div></section>
        ${chk('Create an account with these details, to track orders and reorder faster', false)}
        <a href="order.html" class="sbtn st-place w-full" data-place><span class="ov"></span><span class="lbl"><span>Place order · <b data-amt="total"></b></span><span>Place order · <b data-amt="total"></b></span></span></a>
        <p class="st-secure">${IC.lock}By placing your order you agree to our <a href="help/terms.html">terms</a> and <a href="help/privacy.html">privacy policy</a>.</p>
      </form>
      <aside class="st-card st-sum"><h3>Your order <a href="cart.html" class="pd-more">Edit</a></h3><ul class="st-mini">${lines}</ul>
        <p class="st-applied">${IC.check}<b>WELCOME15</b> applied</p>
        ${row('Subtotal', LE(SUB))}${row('Promo (WELCOME15)', '−' + LE(DISC), 'disc')}${row('Delivery', '<span data-amt="ship"></span>')}<div data-cod>${row('Cash on delivery fee', 'Free')}</div>
        ${row('Total', '<span data-amt="total"></span>', 'tot')}<div data-ipdue>${row('Pay at the door', '<span data-amt="door"></span>', 'mut')}</div>${trust}</aside></div>
      <div class="st-slimfoot"><a href="help/shipping-returns.html">Shipping & returns</a><a href="help/privacy.html">Privacy</a><a href="help/terms.html">Terms</a><a href="help/contact.html">Need help?</a></div>
      ${demo([['Normal', '?'], ['InstaPay', '?pay=ip'], ['Field errors', '?err=1']])}`;
  }
  function wireCheckout() {
    const f = $('.st-form', root);
    const calc = () => {
      const ship = +$('input[name=ship]:checked', f).value, ip = $('input[name=pay]:checked', f).value === 'ip', all = $('input[name=covers]:checked', f).value === 'all';
      const total = NET + ship, set = (k, v) => $$(`[data-amt="${k}"]`).forEach((e) => { e.textContent = v; });
      set('ship', ship ? LE(ship) : 'Free'); set('total', LE(total)); set('all', LE(total)); set('items', LE(NET));
      set('sent', LE(ip && !all ? NET : total)); set('door', ip ? (all || !ship ? LE(0) : LE(ship)) : LE(total));
      $('[data-cod]').hidden = ip; $('[data-ipdue]').hidden = !ip;
      $$('.st-panel', f).forEach((p) => p.classList.toggle('on', p.dataset.for === (ip ? 'ip' : 'cod')));
      $$('.st-opt', f).forEach((o) => o.classList.toggle('on', $('input', o).checked));
      $('[data-place]').href = ip ? 'order.html?pay=ip' : 'order.html';
    };
    f.addEventListener('change', calc);
    f.addEventListener('click', (e) => {
      const c = e.target.closest('[data-copy]'); if (c) { navigator.clipboard && navigator.clipboard.writeText(c.dataset.copy); toast('Copied'); }
      if (e.target.closest('[data-drop]')) { const pr = $('.st-proof', f); pr.hidden = !pr.hidden; $('.st-drop', f).hidden = !pr.hidden; }
    });
    if (Q.get('pay') === 'ip') { $('input[value=ip]', f).checked = true; $('[data-drop]', f).click(); }
    if (Q.get('err') === '1') $$('[data-err]', f).forEach((i) => { const l = i.closest('.st-f'); l.classList.add('err'); l.insertAdjacentHTML('beforeend', `<em class="st-err">${i.dataset.err}</em>`); });
    calc();
  }

  /* ================= ORDER CONFIRMED ================= */
  const ORDER_LINES = () => `<ul class="st-mini">${BAG.map((l) => `<li>${thumb(l.id)}<em>${l.q}</em><div><b>${P[l.id].name}</b><small>${l.v ? l.v.join(' · ') : P[l.id].size}</small></div><span>${LE(l.p * l.q)}</span></li>`).join('')}</ul>`;
  const ADDR = '<b>Mariam Ahmed</b><br>14 Abbas El Akkad St, Building 7, Floor 3, Apt 12<br>Nasr City, Cairo<br>Near City Stars<br>+20 10 1234 4821';
  function order() {
    const ip = Q.get('pay') === 'ip', tot = NET + CFG.express;
    const flow = ip ? ['Placed', 'Payment check', 'Prepared', 'Shipped', 'Delivered'] : ['Placed', 'Prepared', 'Shipped', 'Delivered'];
    return `<div class="st-thanks st-card"><span class="st-ok">${IC.check}</span><p class="s-eyebrow">Order confirmed</p><h1>Thank you, <em>Mariam!</em></h1>
        <p class="st-lead">${ip ? 'We received your order and your transfer screenshot.' : 'Your order is in. We will call you to confirm before it ships.'} A text with the details is on its way to +20 10 •••• 4821.</p>
        <div class="st-no"><span>Order number</span><b>RH-10234</b><button type="button" data-copy="RH-10234">${IC.copy}Copy</button></div>
        ${steps(flow, 1)}
        ${ip ? `<div class="st-check">${IC.clock}<div><b>We're checking your InstaPay transfer</b><p>${LE(tot)} · items + delivery · usually confirmed within 2 hours. We will text you as soon as it is approved.</p></div><span class="st-rcpt sm"><i>${IC.check}</i><b>InstaPay</b><strong>${LE(tot)}</strong></span></div>` : ''}
        <div class="st-btns">${btn('Track your order', 'account/track.html')}<a class="pd-btn ghost" href="#">${IC.wa}Message us on WhatsApp</a>${btn('Continue shopping', 'shop.html', 'ghost')}</div></div>
      <div class="st-g3 st-ordgrid">
        <div class="st-card st-blk"><h3>${IC.box}Items</h3>${ORDER_LINES()}</div>
        <div class="st-card st-blk"><h3>${IC.pin}Delivering to</h3><p class="st-addr">${ADDR}</p><p class="st-hint">${IC.truck} Express · arriving <b>Mon 28 Dec</b></p></div>
        <div class="st-card st-blk"><h3>${IC.card}Payment</h3><p class="st-addr"><b>${ip ? 'InstaPay transfer' : 'Cash on delivery'}</b><br>${ip ? 'Screenshot received, under review' : `Pay ${LE(tot)} to the courier`}</p>
          ${row('Subtotal', LE(SUB))}${row('Promo (WELCOME15)', '−' + LE(DISC), 'disc')}${row('Express delivery', LE(CFG.express))}${row('Total', LE(tot), 'tot')}</div></div>
      ${sec('Made for your routine', 'You may also <em>like</em>', grid(['lotion', 'leavein', 'conditioner']))}
      ${demo([['Cash on delivery', '?'], ['InstaPay', '?pay=ip']])}`;
  }

  /* ================= TRACK ================= */
  function track() {
    const form = `<form class="st-card st-trackf" onsubmit="return false"><div>${field('Order number', inp('e.g. RH-10234', EMPTY ? 'RH-99999' : 'RH-10234'))}</div><div>${field('Mobile number', inp('The number used at checkout', '010 1234 4821', 'tel'))}</div><a class="pd-btn" href="account/track.html">Track</a></form>`;
    const tl = [['Order placed', 'Sun 27 Dec · 11:02 am', 1], ['Prepared', 'Sun 27 Dec · 2:15 pm · packed with care', 1], ['Shipped', 'Sun 27 Dec · 6:40 pm · handed to Bosta', 1], ['Out for delivery', 'Courier will call before arriving', 0], ['Delivered', 'Expected Mon 28 Dec', 0]];
    const res = EMPTY ? `<div class="st-empty sm"><span class="st-bigic">${IC.search}</span><h2>We couldn't find <em>that order</em></h2><p>Check the order number in your text message, and use the mobile number you ordered with.</p><div class="st-btns">${btn('Contact us', 'help/contact.html')}<a class="pd-btn ghost" href="#">${IC.wa}WhatsApp</a></div></div>`
      : `<div class="st-2col st-tr"><div class="st-card st-blk"><div class="st-trh"><div><p class="s-eyebrow">Order RH-10234</p><h2>On its <em>way</em></h2><p class="st-hint">Express delivery · arriving <b>Mon 28 Dec</b></p></div><span class="st-badge ship">${IC.truck}Shipped</span></div>
          <div class="st-bar"><span style="width:62%"></span></div>
          <ol class="st-tl">${tl.map(([t, d, on], i) => `<li class="${on ? 'done' : ''}${i === 2 ? ' cur' : ''}"><i>${on ? IC.check : ''}</i><div><b>${t}</b><small>${d}</small></div></li>`).join('')}</ol>
          <div class="st-courier">${IC.box}<div><b>Bosta · tracking BST-8841 2207</b><small>Your courier will call from an unknown number, please answer</small></div></div></div>
        <aside class="st-card st-blk"><h3>${IC.box}In this order</h3>${ORDER_LINES()}${row('Total', LE(NET + CFG.express), 'tot')}<p class="st-addr st-sm">${ADDR}</p><a class="pd-btn ghost w-full" href="help/contact.html">Problem with this order?</a></aside></div>`;
    return `${crumb('Track order')}${head('Where is my order?', 'Track your <em>order</em>', 'Enter your order number and the mobile number you used at checkout.')}${form}${res}
      ${demo([['Order found', '?'], ['Not found', '?empty=1']])}`;
  }

  /* ================= ACCOUNT ================= */
  function account() {
    if (Q.get('guest') === '1') return `${crumb('Account')}<div class="st-auth"><div class="st-auth-art"><img src="${pic('set')}" alt=""><h2>Your hair, <em>remembered</em></h2><ul><li>${IC.check}Track every order</li><li>${IC.check}Reorder your routine in one tap</li><li>${IC.check}Saved addresses, faster checkout</li><li>${IC.check}Birthday treat and early access to deals</li></ul></div>
      <div class="st-card st-auth-f"><div class="st-tabs" data-tabs><button type="button" class="on" data-tab="in">Sign in</button><button type="button" data-tab="up">Create account</button></div>
        <div data-pane="in">${field('Mobile number or email', inp('010 1234 5678'))}${field('Password', inp('Your password', '', 'password'))}<a class="pd-more st-sm" href="#">Forgot password?</a>${btn('Sign in', 'account/index.html', 'w-full mt-4')}<p class="st-or"><span>or</span></p><a class="pd-btn ghost w-full" href="account/index.html">${IC.phone}Sign in with a one-time code</a></div>
        <div data-pane="up" hidden><div class="st-g2">${field('First name', inp('Mariam'))}${field('Last name', inp('Ahmed'))}</div>${field('Mobile number', inp('010 1234 5678', '', 'tel'))}${field('Email', inp('you@example.com', '', 'email'), 1)}${field('Password', inp('At least 8 characters', '', 'password'))}${chk('Send me offers and routine tips', true)}${btn('Create account', 'account/index.html', 'w-full mt-4')}</div>
        <p class="st-hint st-c">No account? You can still <a href="checkout.html">check out as a guest</a>.</p></div></div>
      ${demo([['Signed in', '?'], ['Sign in / sign up', '?guest=1']])}`;
    const badge = (s) => `<span class="st-badge ${s === 'Shipped' ? 'ship' : 'ok'}">${s === 'Shipped' ? IC.truck : IC.check}${s}</span>`;
    const ord = (o, i) => `<li class="st-card st-ord${i === 0 ? ' open' : ''}"><div class="st-ord-h"><div class="st-stack">${o.ids.map((id) => thumb(id)).join('')}</div><div><b>${o.no}</b><small>${o.date} · ${o.n} item${o.n > 1 ? 's' : ''}</small></div>${badge(o.st)}<b class="st-ord-t">${LE(o.tot)}</b>
        <div class="st-ord-a"><button type="button" class="pd-btn ghost sm" data-toggle>Details</button>${o.st === 'Shipped' ? btn('Track', 'account/track.html', 'sm') : '<button type="button" class="pd-btn sm" data-reorder>Reorder</button>'}</div></div>
        <div class="st-ord-d">${i === 0 ? ORDER_LINES() : `<ul class="st-mini">${o.ids.map((id) => `<li>${thumb(id)}<em>1</em><div><b>${P[id].name}</b><small>${P[id].size}</small></div><span>${LE(P[id].price)}</span></li>`).join('')}</ul>`}<div class="st-g2"><p class="st-addr st-sm">${ADDR}</p><div>${row('Payment', i === 0 ? 'Cash on delivery' : 'InstaPay')}${row('Total', LE(o.tot), 'tot')}</div></div></div></li>`;
    const addr = (t, def, a) => `<div class="st-card st-adr${def ? ' def' : ''}"><div class="st-adr-h"><b>${IC.pin}${t}</b>${def ? '<span class="st-badge ok">Default</span>' : '<button type="button" class="pd-more st-sm">Set as default</button>'}</div><p class="st-addr">${a}</p><div class="st-adr-a"><button type="button" class="pd-more">Edit</button><button type="button" class="pd-more">Delete</button></div></div>`;
    return `${crumb('My account')}<div class="st-acc"><aside class="st-card st-side"><div class="st-me"><span class="st-av">MA</span><div><b>Mariam Ahmed</b><small>Member since Mar 2026</small></div></div>
        <nav class="st-tabs v" data-tabs><button type="button" class="on" data-tab="orders">${IC.box}My orders</button><button type="button" data-tab="addr">${IC.pin}Addresses</button><a href="account/wishlist.html">${IC.heart}Wishlist</a><button type="button" data-tab="prof">${IC.user}Profile</button><a href="account/index.html?guest=1">${IC.out}Sign out</a></nav>
        <div class="st-perk">${IC.gift}<div><b>320 points</b><small>LE 32 off your next order</small></div></div></aside>
      <div class="st-acc-m">
        <div data-pane="orders">${head('Welcome back', 'My <em>orders</em>', '3 orders · LE ' + (ORDERS.reduce((t, o) => t + o.tot, 0)).toLocaleString('en-US') + ' with Rehave')}<ul class="st-ords">${ORDERS.map(ord).join('')}</ul></div>
        <div data-pane="addr" hidden>${head('Faster checkout', 'Saved <em>addresses</em>', '')}<div class="st-g2">${addr('Home', 1, ADDR)}${addr('Work', 0, '<b>Mariam Ahmed</b><br>90 Street, Building B2, Floor 5<br>New Cairo, Cairo<br>+20 10 1234 4821')}
          <button type="button" class="st-card st-adr st-add" data-addaddr>${IC.plus}<b>Add a new address</b></button></div>
          <div class="st-card st-blk st-newaddr" hidden><h3>New address</h3><div class="st-g2">${field('Label', inp('Home, Work, Mum\'s...'))}${field('Governorate', sel(GOV, 'Cairo'))}</div>${field('Street address', inp('Street name and number'))}<div class="st-g3">${field('Building', inp('No.'))}${field('Floor', inp('No.'))}${field('Apartment', inp('No.'))}</div>${chk('Make this my default address', false)}<div class="st-btns"><button type="button" class="pd-btn">Save address</button><button type="button" class="pd-btn ghost" data-addaddr>Cancel</button></div></div></div>
        <div data-pane="prof" hidden>${head('Your details', 'My <em>profile</em>', '')}<div class="st-card st-blk"><div class="st-g2">${field('First name', inp('', 'Mariam'))}${field('Last name', inp('', 'Ahmed'))}${field('Mobile number', inp('', '010 1234 4821', 'tel'))}${field('Email', inp('', 'mariam@example.com', 'email'))}${field('Birthday', inp('', '1998-04-12', 'date'), 1)}</div>
          <div class="st-f"><span>My hair type <i>(helps us recommend)</i></span><div class="st-chips">${['Straight', 'Wavy', 'Curly', 'Coily'].map((h) => `<button type="button" class="${h === 'Curly' ? 'on' : ''}">${h}</button>`).join('')}</div></div>
          <div class="st-f"><span>My concerns</span><div class="st-chips">${['Frizz', 'Dryness', 'Hair fall', 'Dandruff', 'Damage'].map((h) => `<button type="button" class="${['Frizz', 'Hair fall'].includes(h) ? 'on' : ''}">${h}</button>`).join('')}</div></div>
          ${chk('Send me offers and routine tips by SMS', true)}<div class="st-btns"><button type="button" class="pd-btn">Save changes</button><button type="button" class="pd-btn ghost">Change password</button></div></div></div>
      </div></div>${demo([['Signed in', '?'], ['Sign in / sign up', '?guest=1']])}`;
  }

  /* ================= WISHLIST ================= */
  function wishlist() {
    const ids = ['cream', 'lotion', 'candy-cream', 'set'];
    if (EMPTY) return `${crumb('Wishlist')}${head('Saved for later', 'Your <em>wishlist</em>', '')}<div class="st-empty"><span class="st-bigic">${IC.heart}</span><h2>Nothing saved <em>yet</em></h2><p>Tap the heart on any product to keep it here for later.</p><div class="st-btns">${btn('Shop all products', 'shop.html')}</div></div>${bestSec()}${demo([['With items', '?'], ['Empty', '?empty=1']])}`;
    return `${crumb('Wishlist')}${head('Saved for later', 'Your <em>wishlist</em>', `${ids.length} products · prices and stock update live`, `<div class="st-btns"><button type="button" class="pd-btn ghost" data-share>${IC.copy}Share list</button><button type="button" class="pd-btn" data-addall>Add all to bag</button></div>`)}
      <div class="hd-grid hd-3 pd-grid st-wgrid">${ids.map((i, k) => C.flip(P[i], k)).join('')}</div>
      ${sec('Others also saved', 'You might <em>love</em>', grid(best(3, ids)))}${demo([['With items', '?'], ['Empty', '?empty=1']])}`;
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
    ['Orders & delivery', [['How long does delivery take?', 'Cairo and Giza: 1 to 2 working days. Alexandria and the Delta: 2 to 3. Upper Egypt, Red Sea and Sinai: 3 to 6. Express next-day delivery is available in Cairo and Giza.'], ['How much is delivery?', 'From LE 50 depending on your governorate. Standard delivery is free on orders over LE 500.'], ['Can I change or cancel my order?', 'Yes, until it ships. Message us on WhatsApp with your order number.'], ['How do I track my order?', 'Use the Track order page with your order number and mobile number, or follow the link in your text message.']]],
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
      const ch = e.target.closest('.st-chips button'); if (ch) ch.classList.toggle('on');
      const tg = e.target.closest('[data-toggle]'); if (tg) tg.closest('.st-ord').classList.toggle('open');
      if (e.target.closest('[data-addaddr]')) { const n = $('.st-newaddr', root); n.hidden = !n.hidden; }
      const cp = e.target.closest('[data-copy]'); if (cp && PAGE !== 'checkout') { navigator.clipboard && navigator.clipboard.writeText(cp.dataset.copy); toast('Copied'); }
      if (e.target.closest('[data-share]')) toast('Link copied');
      if (e.target.closest('[data-reorder]') || e.target.closest('[data-addall]')) toast('Added to your bag (preview)');
    });
  }
  const WA = `<a class="st-wa" href="#" aria-label="Chat with us on WhatsApp">${IC.wa}<span>Chat with us</span></a>`;

  const consult = () => `${crumb('Free consultation')}<div id="cq" class="cq"></div>`;
  const PAGES = { consult, cart, checkout, order, track, account, wishlist, contact, faq, shipping, privacy: legal, terms: legal, 404: notFound };
  root.innerHTML = `<div class="pd-wrap">${(PAGES[PAGE] || notFound)()}</div>${PAGE === 'checkout' ? '' : WA}`;
  wire();
  if (PAGE === 'checkout') wireCheckout();
  if (PAGE === 'faq') wireFaq();
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.pd-sec', root).forEach((el) => { el.classList.add('rv'); io.observe(el); });
})();
