/* Rehave shop pages: shop.html (all products) and shop/<category>.html. Built by build-shop.py from index.html.
   One filter engine (search, category, price, deals, type, rating, ingredient, size, scent, sort). The cards are the
   real site cards from mix.js (window.Rehave.cards), so flip, options panel, quick view, wishlist and cart all work.
   Desktop (>=1024px): fixed filter sidebar. Smaller: the sidebar becomes a drawer opened by the Filters button. */
(function () {
  const R = window.Rehave, root = document.getElementById('shop');
  if (!R || !R.cards || !root) return;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const { P, VAR } = R, { ING, BENEFIT, BITEMS } = R.cards, IDS = Object.keys(P);
  const LE = (n) => 'LE ' + Math.round(n).toLocaleString('en-US');
  const S = 'assets/img/shop/';

  /* ---------- categories (slug = page file in shop/) ---------- */
  const CAT = R.CATS, CAT_OF = R.CAT_OF;
  const CATN = Object.fromEntries(CAT.map((c) => [c.id, c]));
  const BG = { soft: 'linear-gradient(160deg,#f4ecfa,#d9c1ec)', repair: 'linear-gradient(160deg,#f8eef4,#e3c2d9)', scalp: 'linear-gradient(160deg,#eef0fa,#c6c8ee)', wash: 'linear-gradient(160deg,#f1ebfb,#cbb8ef)', curly: 'linear-gradient(160deg,#fdeef5,#efc6de)', ritual: 'linear-gradient(160deg,#9a78b8,#5b3f78)' };
  const href = (c) => (c ? `shop/${c.slug}.html` : 'shop.html'); // pages in shop/ use <base href="../">

  /* ---------- product facts the filters use ---------- */
  const ingOf = (id) => (P[id].bundle ? [...new Set(BITEMS[id].flatMap((i) => ING[i]))] : ING[id]);
  const ACTIVE = ['Avocado oil', 'Shea butter', 'Vitamin E', 'Keratin', 'Argan oil', 'Caffeine', 'Saw palmetto', 'Vitamin B5', 'Tea tree oil', 'Peppermint oil', 'Honey', 'Sweet almond oil', 'Wheat protein'];
  const FREE = ['Sulfate free', 'Silicone free', '0% alcohol'];
  const SYN = { soft: 'frizz frizzy soft softness smooth define definition leave', repair: 'dry damaged split ends broken repair weak', scalp: 'hair fall hairfall hair loss thinning shedding growth grow scalp roots dandruff flakes itchy', wash: 'wash clean shampoo conditioner oily', curly: 'curly curls curl kids kid children child coily bouncy candy protein', ritual: 'set sets bundle gift routine kit ritual' };
  const sizesOf = (id) => (VAR[id] ? VAR[id].sizes.map((z) => z[0]) : []);
  const scentsOf = (id) => (VAR[id] ? VAR[id].scents : []);
  const minPrice = (id) => (VAR[id] ? Math.min(...VAR[id].sizes.map((z) => z[1])) : P[id].price);
  const off = (id) => Math.round((1 - P[id].price / P[id].old) * 100);
  const num = (s) => (/kg/.test(s) ? parseFloat(s) * 1000 : parseFloat(s));
  const SIZEB = { mini: 'Mini (200 or less)', reg: 'Regular', value: 'Value (500+)' };
  const sizeB = (id) => new Set(sizesOf(id).map((s) => { const n = num(s); return n <= 200 ? 'mini' : n >= 500 ? 'value' : 'reg'; }));
  const SW = { Lavender: '#b48ad6', Vanilla: '#f3e2bd', Unscented: '#ffffff', Coconut: '#e8d6c0', 'Fresh mint': '#9ed8bf' };
  const TXT = Object.fromEntries(IDS.map((id) => { const p = P[id], c = CATN[CAT_OF[id]]; return [id, [p.name, p.size, c.full, c.k, SYN[c.id], ...ingOf(id), ...p.badges, ...sizesOf(id), ...scentsOf(id), p.bundle ? 'set bundle' : ''].join(' ').toLowerCase()]; }));
  /* Arabic pages: the search text also holds the Arabic names, ingredients and a few Arabic hair words */
  const I18 = window.REHAVE_I18N, nAr = (t) => t.replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  const SYN_AR = { soft: 'هيشان نعومه ناعم تعريف كيرل', repair: 'جاف تالف تقصف تكسير اصلاح', scalp: 'تساقط وقوع فروه نمو قشره خفيف', wash: 'شامبو غسيل بلسم تنظيف', curly: 'كيرلي مجعد اطفال اولاد', ritual: 'مجموعه مجموعات باكدج عرض هديه' };
  if (I18) IDS.forEach((id) => { const p = P[id], c = CATN[CAT_OF[id]]; TXT[id] += ' ' + nAr([p.name, c.full, c.k, ...ingOf(id), ...p.badges].map((x) => I18.tr(String(x))).join(' ') + ' ' + (SYN_AR[c.id] || '')).toLowerCase(); });
  const SORTS = { best: (a, b) => P[b].sold - P[a].sold, low: (a, b) => minPrice(a) - minPrice(b), high: (a, b) => minPrice(b) - minPrice(a), save: (a, b) => off(b) - off(a), rate: (a, b) => P[b].rating - P[a].rating || P[b].reviews - P[a].reviews };
  const PMAX = 1200;

  /* ---------- state + filter engine ---------- */
  const CUR = CATN[root.dataset.cat] ? root.dataset.cat : 'all', CC = CATN[CUR];
  const DEF = () => ({ cat: new Set(CC ? [CUR] : []), q: '', sort: 'best', pmax: PMAX, save: false, isNew: false, rate: false, type: 'all', ing: new Set(), size: new Set(), scent: new Set() });
  const st = DEF();
  st.q = (new URLSearchParams(location.search).get('q') || '').trim().slice(0, 60);
  const words = (q) => (I18 ? nAr(q) : q).toLowerCase().split(/\s+/).filter(Boolean);
  function match(id, s) {
    const p = P[id];
    if (s.cat.size && !s.cat.has(CAT_OF[id])) return false;
    if (s.q && !words(s.q).every((w) => TXT[id].includes(w))) return false;
    if (minPrice(id) > s.pmax) return false;
    if (s.save && off(id) < 20) return false;
    if (s.isNew && !p.isNew) return false;
    if (s.rate && p.rating < 4.8) return false;
    if (s.type === 'single' && p.bundle) return false;
    if (s.type === 'set' && !p.bundle) return false;
    if (s.ing.size && ![...s.ing].every((x) => ingOf(id).includes(x))) return false;
    if (s.size.size && ![...s.size].some((b) => sizeB(id).has(b))) return false;
    if (s.scent.size && ![...s.scent].some((x) => scentsOf(id).includes(x))) return false;
    return true;
  }
  const results = () => IDS.filter((id) => match(id, st)).sort(SORTS[st.sort]);
  const copy = (s) => ({ ...s, cat: new Set(s.cat), ing: new Set(s.ing), size: new Set(s.size), scent: new Set(s.scent) });
  const countWith = (k, v) => { const t = copy(st); t[k] = new Set([...t[k], v]); return IDS.filter((id) => match(id, t)).length; };
  // a category's count = what you'd see with only that category ticked (the group is "any of")
  const countCat = (v) => { const t = copy(st); t.cat = new Set([v]); return IDS.filter((id) => match(id, t)).length; };
  const isDefCat = () => (CC ? st.cat.size === 1 && st.cat.has(CUR) : !st.cat.size);

  /* ---------- markup ---------- */
  const ICON_S = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
  const ICON_F = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';
  const em = (s) => s.replace(/ (\S+)$/, ' <em>$1</em>');
  const opt = (k, v, label, sw = '') => `<button type="button" class="sp-opt" data-set="${k}" data-v="${v}">${sw}<span>${label}</span><small data-n-set="${k}|${v}"></small></button>`;
  const keys = (c) => `<ul class="sp-keys">${c.keys.map((k) => `<li><b>${k}</b>${BENEFIT[k] ? ` <span>· ${BENEFIT[k]}</span>` : ''}</li>`).join('')}</ul>`;
  const POSTER = { curly: 'poster-curly', scalp: 'poster-hairfall', wash: 'poster-dandruff', ritual: 'poster-caffiplus' };
  const BLOB = '--r1:58% 42% 55% 45%/48% 58% 42% 52%;--r2:42% 58% 45% 55%/58% 44% 56% 42%;--r3:52% 48% 38% 62%/46% 52% 48% 54%';
  // category pages are their own pages: a cover banner. Shop all: a slim header
  const head = CC
    ? `<header class="sp-hero${CUR === 'ritual' ? ' dark' : ''}${POSTER[CUR] ? ' has-poster' : ''}" style="--g:${BG[CUR]}"><div><small>${CC.k}</small><h1>${em(CC.full)}</h1><p>${CC.p}</p>${keys(CC)}</div>
        <div class="sp-art"><span class="s-blob" style="background:rgba(255,255,255,.55);${BLOB}"></span><img src="${CC.img}" alt=""></div>${POSTER[CUR] ? `<figure class="sp-poster"><img src="assets/img/p/${POSTER[CUR]}.webp" alt="Rehave ${CC.full} campaign poster"></figure>` : ''}</header>`
    : `<header class="sp-head"><h1>Shop <em>all</em></h1><p>Hair care that works from the inside out. ${IDS.length} products for ${CAT.length - 1} hair concerns.</p></header>`;
  // Category filter: Shop all only (a category page is that category)
  const concern = CC ? '' : `<div class="sp-fg"><h4>Category</h4>${CAT.map((c) => `<button type="button" class="sp-opt" data-set="cat" data-v="${c.id}"><span>${c.t}</span><small data-n-cat="${c.id}"></small></button>`).join('')}</div>`;
  const filters = `${concern}
    <div class="sp-fg"><h4>Price</h4><div class="sp-range"><span>Up to <b data-pmaxl></b> <small>(any size)</small></span><input type="range" data-f="pmax" min="200" max="${PMAX}" step="50" value="${PMAX}" aria-label="Maximum price"></div></div>
    <div class="sp-fg"><h4>Deals</h4><button type="button" class="sp-tog" data-tog="save">Save 20% or more</button><button type="button" class="sp-tog" data-tog="isNew">New in</button></div>
    <div class="sp-fg"><h4>Type</h4><div class="sp-seg"><button type="button" data-type="all">All</button><button type="button" data-type="single">Singles</button><button type="button" data-type="set">Sets</button></div></div>
    <div class="sp-fg"><h4>Rating</h4><button type="button" class="sp-tog" data-tog="rate">4.8★ &amp; up</button></div>
    <div class="sp-fg"><h4>Ingredient</h4>${ACTIVE.map((x) => opt('ing', x, x)).join('')}</div>
    <div class="sp-fg"><h4>Free from</h4>${FREE.map((x) => opt('ing', x, x === '0% alcohol' ? 'Alcohol' : x.replace(' free', 's'))).join('')}</div>
    <div class="sp-fg"><h4>Size</h4>${Object.entries(SIZEB).map(([k, l]) => opt('size', k, l)).join('')}</div>
    <div class="sp-fg"><h4>Scent</h4>${Object.keys(SW).map((x) => opt('scent', x, x, `<i class="sp-sw" style="background:${SW[x]}"></i>`)).join('')}</div>`;

  /* ---------- smart links between categories ---------- */
  const REL = {
    soft: [['repair', 'Pair softness with strength'], ['curly', 'Curly or kids\' hair? Try Candy']],
    repair: [['soft', 'Then lock in softness'], ['ritual', 'The full ritual, with a free gift']],
    scalp: [['wash', 'Start with a clean scalp'], ['repair', 'Strengthen what grows']],
    wash: [['scalp', 'Add a root treatment'], ['curly', 'Gentle wash for curls & kids']],
    curly: [['wash', 'Grown-up wash day care'], ['soft', 'More softness for curls']],
    ritual: [['curly', 'The Candy routine for curls'], ['scalp', 'Targeted scalp care']],
  };
  // what each category page adds on top of the products (used by the "Visit the page" tip)
  const HAS = { soft: 'sets that save you more', repair: 'sets that save you more', scalp: 'a 3-step routine', wash: 'a 3-step routine', curly: 'a 3-step routine', ritual: 'every set side by side' };
  const nIn = (id) => IDS.filter((x) => CAT_OF[x] === id).length;
  const thumb = (c) => `<span class="sp-ci"><img src="${c.img}" alt="" loading="lazy"></span>`;
  function linksHTML() {
    if (CC) {
      const rel = REL[CUR], rest = CAT.filter((c) => c.id !== CUR && !rel.some(([id]) => id === c.id));
      return `<section class="sp-extra sp-links"><div class="sp-sub"><h2>Also good <em>for you</em></h2><p>Other Rehave categories that work well with ${CC.t}.</p></div>
        <div class="sp-pairs">${rel.map(([id, why]) => { const c = CATN[id]; return `<a class="sp-pair" href="${href(c)}">${thumb(c)}<span><small>${why}</small><b>${c.full}</b><i>${nIn(id)} product${nIn(id) === 1 ? '' : 's'}</i></span><span class="sp-go">Visit <span aria-hidden="true">&rarr;</span></span></a>`; }).join('')}</div>
        <p class="sp-more">More concerns: ${rest.map((c) => `<a href="${href(c)}">${c.t}</a>`).join(' · ')} · <a href="shop.html">All products</a></p></section>`;
    }
    return `<section class="sp-extra sp-links"><div class="sp-sub"><h2>Shop by <em>concern</em></h2><p>Each concern has its own page, with tips, routines and sets.</p></div>
      <div class="sp-explore">${CAT.map((c) => `<a class="sp-ex" href="${href(c)}">${thumb(c)}<b>${c.t}</b><small>${c.k}</small><i>${nIn(c.id)} product${nIn(c.id) === 1 ? '' : 's'}</i></a>`).join('')}</div></section>`;
  }
  // the hint above the grid: "Visit the page" when exactly one other category is ticked, else a search suggestion
  function hintHTML() {
    if (st.cat.size === 1) {
      const id = [...st.cat][0];
      if (id !== CUR) { const c = CATN[id]; return `<a class="sp-hint" href="${href(c)}">${thumb(c)}<span><b>${c.full}</b> has its own page with ${HAS[id]}.</span><span class="sp-go">Visit page <span aria-hidden="true">&rarr;</span></span></a>`; }
    }
    if (st.q) {
      const ws = words(st.q).filter((w) => w.length >= 3);
      const c = CAT.find((x) => x.id !== CUR && !st.cat.has(x.id) && ws.some((w) => SYN[x.id].split(' ').some((y) => y.startsWith(w))));
      if (c) return `<a class="sp-hint soft" href="${href(c)}">${thumb(c)}<span>Looks like <b>${c.full}</b>. See the page for ${HAS[c.id]}.</span><span class="sp-go">See the page <span aria-hidden="true">&rarr;</span></span></a>`;
    }
    return '';
  }

  /* category extras: routine (Scalp, Wash day) or "Save with a set" (Softness, Deep repair) */
  const ROUT = {
    scalp: { h: 'Your scalp &amp; growth <em>routine</em>', sub: '3 steps, 3 minutes, 3 times a week.', set: 'wash', steps: [['shampoo', 'Wash', 'Sulfate free, keeps the scalp clean'], ['lotion', 'Treat', 'Massage into the scalp, no rinse'], ['conditioner', 'Condition', 'Mid-lengths to ends only']] },
    wash: { h: 'The full wash day <em>routine</em>', sub: 'Clean, treat the roots, then condition.', set: 'wash', steps: [['shampoo', 'Wash', 'Gentle, sulfate-free clean'], ['lotion', 'Treat the roots', 'A few drops on the scalp, no rinse'], ['conditioner', 'Condition', 'Smooth and detangle the ends']] },
    curly: { h: 'The Candy curl <em>routine</em>', sub: 'Wash, moisturize, deep treat. Made for curly and kids\' hair.', set: 'candy', steps: [['candy-shampoo', 'Wash', 'Gentle, low-protein clean with argan oil and honey'], ['candy-cream', 'Moisturize', 'A little cream every day for soft, defined curls'], ['candy-mask', 'Deep treat', 'Once a week, leave on for 10 minutes']] },
  };
  const SETS_FOR = { soft: ['duo', 'set'], repair: ['duo', 'set'] }; // curly: the routine bar already sells the Candy set
  const SET_ITEM = { soft: 'Hair Cream', repair: 'Hair Mask' };
  function extraHTML() {
    const r = ROUT[CUR];
    if (r) {
      const sum = r.steps.reduce((n, [id]) => n + P[id].price, 0), W = P[r.set];
      return `<section class="sp-extra"><div class="sp-sub"><h2>${r.h}</h2><p>${r.sub}</p></div>
        <div class="sp-steps">${r.steps.map(([id, t, d], i) => `<div class="sp-step"><b class="n">${i + 1}</b><img src="${R.cards.cut(P[id])}" alt=""><div><small>${t}</small><strong>${P[id].name}</strong><span>${d}</span></div><button type="button" data-qv="${id}">View</button></div>`).join('')}</div>
        <div class="sp-rbar"><span class="sp-rimgs">${r.steps.map(([id]) => `<img src="${R.cards.cut(P[id])}" alt="">`).join('')}</span><div><strong>Get all 3 as the ${W.name}</strong><span>Separately <s>${LE(sum)}</s> · together</span><b class="p">${LE(W.price)}</b><span>You save ${LE(sum - W.price)}</span></div><button type="button" class="sp-btn" data-addp="${r.set}">Add whole routine</button></div></section>`;
    }
    if (SETS_FOR[CUR]) return `<section class="sp-extra"><div class="sp-sub"><h2>Buy it in a set <em>and save</em></h2><p>These sets include the ${SET_ITEM[CUR]}, cost less than buying each one, and come with a free gift.</p></div><div class="hd-grid hd-3 sp-sets" data-sets></div></section>`;
    return '';
  }

  root.innerHTML = `<div class="sp-wrap">
    <nav class="sp-crumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / ${CC ? `<a href="shop.html">Shop</a> / <span>${CC.full}</span>` : '<span>Shop</span>'}</nav>
    ${head}
    <div class="sp-layout">
      <div class="sp-scrim" data-dclose></div>
      <aside class="sp-side" id="sp-filters" aria-label="Filters">
        <div class="sp-dh"><b>Filters</b><button type="button" class="sp-x" data-dclose aria-label="Close filters">✕</button></div>
        <div class="sp-db">${filters}</div>
        <div class="sp-df"><button type="button" class="sp-btn ghost" data-clear>Clear all</button><button type="button" class="sp-btn" data-dclose data-showbtn></button></div>
      </aside>
      <div class="sp-main">
        <nav class="sp-cats" aria-label="Categories"><a href="shop.html"${CC ? '' : ' class="on" aria-current="page"'}>All</a>${CAT.map((c) => `<a href="${href(c)}"${c.id === CUR ? ' class="on" aria-current="page"' : ''}>${c.t}</a>`).join('')}</nav>
        <div class="sp-top"><span class="sp-count" data-count aria-live="polite"></span>
          <div class="sp-tools"><button type="button" class="sp-fbtn" data-drawer aria-controls="sp-filters">${ICON_F}<span>Filters</span><i data-fcount></i></button>
            <label class="sp-search">${ICON_S}<input type="search" data-f="q" placeholder="${CC ? 'Search in ' + CC.t : 'Search products or ingredients'}" aria-label="Search"></label>
            <label class="sp-sort"><span>Sort by</span><select data-f="sort"><option value="best">Best selling</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="save">Biggest saving</option><option value="rate">Top rated</option></select></label></div></div>
        <div class="sp-pills" data-pills></div>
        <div data-hint></div>
        <div class="hd-grid hd-3 sp-grid two-up"></div>
      </div>
    </div>
    ${extraHTML()}
    ${linksHTML()}
  </div>`;

  /* ---------- cards: built once, re-ordered on every change ---------- */
  const tmp = document.createElement('div');
  const mk = (id, i) => { tmp.innerHTML = R.cards.flip(P[id], i); return tmp.firstElementChild; };
  const CARDS = Object.fromEntries(IDS.map((id, i) => [id, mk(id, i)]));
  const setsEl = $('[data-sets]', root);
  if (setsEl) setsEl.append(...SETS_FOR[CUR].map((id) => mk(id, 0)));
  const grid = $('.sp-grid', root);
  // category pages: hide filter options no product here can match (e.g. Coconut on Scalp & growth),
  // groups left empty, and Type when the page has only one type
  if (CC) {
    const own = IDS.filter((id) => CAT_OF[id] === CUR);
    $$('[data-set]', root).forEach((btn) => { const k = btn.dataset.set; if (!own.some((id) => match(id, Object.assign(DEF(), { [k]: new Set([btn.dataset.v]) })))) btn.hidden = true; });
    $$('.sp-fg', root).forEach((g) => { const o = $$('[data-set]', g); if (o.length && o.every((b) => b.hidden)) g.hidden = true; });
    const nb = own.filter((id) => P[id].bundle).length, tg = $('[data-type]', root);
    if (tg && (!nb || nb === own.length)) tg.closest('.sp-fg').hidden = true;
  }
  function pillList() {
    const a = [];
    if (!isDefCat()) st.cat.forEach((v) => a.push(['cat|' + v, CATN[v].t]));
    if (st.q) a.push(['q', `"${st.q}"`]);
    if (st.pmax < PMAX) a.push(['pmax', 'Up to ' + LE(st.pmax)]);
    if (st.save) a.push(['save', 'Save 20%+']);
    if (st.isNew) a.push(['isNew', 'New in']);
    if (st.rate) a.push(['rate', '4.8★ & up']);
    if (st.type !== 'all') a.push(['type', st.type === 'set' ? 'Sets' : 'Singles']);
    ['ing', 'size', 'scent'].forEach((k) => st[k].forEach((v) => a.push([k + '|' + v, k === 'size' ? SIZEB[v] : v])));
    return a;
  }
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function emptyHTML() {
    const all = st.q && CC ? `<a class="sp-btn ghost" href="shop.html?q=${encodeURIComponent(st.q)}">Search all products for "${esc(st.q)}"</a>` : '';
    return `<div class="sp-empty"><b>No products match${CC ? ' in ' + CC.full : ''}</b><p>Try fewer filters, or have a look at our best sellers:</p>
      <div class="sp-sugg">${['cream', 'mask', 'shampoo'].map((id) => `<button type="button" data-qv="${id}"><img src="assets/img/p/sq/${id}.webp" alt="">${P[id].name.replace('Caffiplus ', '')}</button>`).join('')}</div>
      <div class="sp-empty-b"><button type="button" class="sp-btn" data-clear>Clear all filters</button>${all}</div></div>`;
  }
  const plural = (n) => `${n} product${n === 1 ? '' : 's'}`;
  /* v99: free consultation card after the 2nd row of products */
  const CQ = document.createElement('a'); CQ.className = 'sp-cq'; CQ.href = 'consult.html';
  CQ.innerHTML = `<span class="sp-cq-b" aria-hidden="true"><img src="assets/img/p/caf-lotion.webp" alt=""></span><p class="sp-cq-e">Free consultation</p><b>Not sure what to pick?</b><p>Answer a few quick questions and our expert sends you a routine on WhatsApp.</p><span class="sp-cq-go">Take the 3-min consult <span aria-hidden="true">&rarr;</span></span>`;
  function render() {
    const ids = results();
    if (ids.length) { const els = ids.map((id) => CARDS[id]); els.forEach((c, i) => c.classList.toggle('wide', i === els.length - 1 && i % 2 === 0)); // phones: an odd last card fills its row
      if (els.length >= 2) els.splice(Math.min(6, els.length), 0, CQ); grid.replaceChildren(...els); } else grid.innerHTML = emptyHTML();
    $$('[data-tog]', root).forEach((b) => b.setAttribute('aria-pressed', String(!!st[b.dataset.tog])));
    $$('[data-type]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === st.type)));
    $$('[data-set]', root).forEach((b) => b.setAttribute('aria-pressed', String(st[b.dataset.set].has(b.dataset.v))));
    $$('input[data-f="q"]', root).forEach((i) => { if (i.value.trim() !== st.q) i.value = st.q; });
    $$('select[data-f="sort"]', root).forEach((i) => { i.value = st.sort; });
    $$('input[data-f="pmax"]', root).forEach((i) => { i.value = st.pmax; });
    $$('[data-pmaxl]', root).forEach((e) => { e.textContent = LE(st.pmax); });
    $$('[data-n-cat]', root).forEach((e) => { const n = countCat(e.dataset.nCat); e.textContent = n; e.parentNode.toggleAttribute('data-zero', !n); });
    $('[data-hint]', root).innerHTML = hintHTML();
    $$('[data-n-set]', root).forEach((e) => { const [k, v] = e.dataset.nSet.split('|'); const n = st[k].has(v) ? ids.length : countWith(k, v); e.textContent = n; e.parentNode.toggleAttribute('data-zero', !n); });
    $$('[data-count]', root).forEach((e) => { e.innerHTML = `<b>${ids.length}</b> ${ids.length === 1 ? 'product' : 'products'}`; });
    const pl = pillList(), nf = pl.filter(([k]) => k !== 'q').length;
    $('[data-pills]', root).innerHTML = pl.map(([k, l]) => `<button type="button" class="sp-pill" data-rm="${esc(k)}" aria-label="Remove ${esc(l)}">${esc(l)}</button>`).join('') + (pl.length ? '<button type="button" class="sp-clr" data-clear>Clear all</button>' : '');
    $$('[data-fcount]', root).forEach((e) => { e.textContent = nf || ''; });
    $$('[data-showbtn]', root).forEach((e) => { e.textContent = 'Show ' + plural(ids.length); });
  }

  if (matchMedia('(max-width: 809px)').matches) $('.sp-search input', root).placeholder = 'Search'; // the field is short there
  const catOn = $('.sp-cats .on', root), catBar = catOn.parentElement; catBar.scrollLeft += catOn.getBoundingClientRect().left + catOn.offsetWidth / 2 - innerWidth / 2;

  /* ---------- events ---------- */
  let qT;
  root.addEventListener('input', (e) => {
    const f = e.target.dataset.f; if (!f) return;
    if (f === 'q') { clearTimeout(qT); qT = setTimeout(() => { st.q = e.target.value.trim().slice(0, 60); render(); }, 120); return; }
    if (f === 'pmax') st.pmax = +e.target.value; else if (f === 'sort') st.sort = e.target.value;
    render();
  });
  const side = $('.sp-side', root), scrim = $('.sp-scrim', root);
  const setDr = (on) => { side.classList.toggle('on', on); scrim.classList.toggle('on', on); document.documentElement.classList.toggle('sp-lock', on); if (on) $('.sp-x', side).focus(); };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && side.classList.contains('on')) setDr(false); });
  root.addEventListener('click', (e) => {
    const t = e.target; let b;
    if (t.closest('[data-drawer]')) return setDr(true);
    if (t.closest('[data-dclose]')) return setDr(false);
    if ((b = t.closest('[data-tog]'))) { st[b.dataset.tog] = !st[b.dataset.tog]; return render(); }
    if ((b = t.closest('[data-type]'))) { st.type = b.dataset.type; return render(); }
    if ((b = t.closest('[data-set]'))) { const set = st[b.dataset.set], v = b.dataset.v; set.has(v) ? set.delete(v) : set.add(v); return render(); }
    if ((b = t.closest('[data-rm]'))) {
      const k = b.dataset.rm;
      if (k.includes('|')) { const [a, v] = k.split('|'); st[a].delete(v); } else if (k === 'q') st.q = ''; else if (k === 'pmax') st.pmax = PMAX; else if (k === 'type') st.type = 'all'; else st[k] = false;
      return render();
    }
    if (t.closest('[data-clear]')) { Object.assign(st, DEF(), { sort: st.sort }); return render(); }
  });
  render();
})();
