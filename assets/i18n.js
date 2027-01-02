/* Arabic pages (ar/): translates the text the scripts render at runtime, using window.REHAVE_AR (assets/i18n-ar.js).
   The static HTML is already translated by tools/build-ar.py with the same rules (keep the two in step).
   Also: keeps page links inside ar/ (Rehave.url), and window.REHAVE_I18N.missing lists any English left on the page. */
(function () {
  const D = window.REHAVE_AR;
  if (!D || document.documentElement.lang !== 'ar') return;
  const UI = D.ui, W = D.words || {}, HTML = D.html || {}, ATTR = D.attr || {};
  const NUM = /\d+(?:[,.]\d+)*/g;
  const AD = '٠١٢٣٤٥٦٧٨٩';
  const KEEP = /^(?:[A-Z]{2,}[-\d][\w-]*|[\w.+-]+@[\w.-]+|\+?[\dX\s•()-]{6,}|[\w-]+\.(?:jpg|jpeg|png|webp|pdf)|@[\w.]+|[A-Z]+\d+|Rehave|Caffiplus|Candy|InstaPay|English|i|[A-Z]{1,2})$/;
  const PAT = (D.pat || []).map(([en, ar]) => [new RegExp('^' + en.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace('\\{s\\}', '(.+?)').replace('{s}', '(.+?)') + '$'), ar]);
  const missing = new Set();

  const fill = (tpl, nums) => { let i = 0; return tpl.replace(/\{n\}/g, () => (nums[i++] ?? '')); };
  function look(s) {
    if (Object.prototype.hasOwnProperty.call(UI, s)) return UI[s];
    const nums = s.match(NUM);
    if (nums) { const k = s.replace(NUM, '{n}'); if (Object.prototype.hasOwnProperty.call(UI, k)) return fill(UI[k], nums); }
    for (const [re, ar] of PAT) { const m = s.match(re); if (m) { const sub = look(m[1]); if (sub == null && /[A-Za-z]/.test(m[1]) && !KEEP.test(m[1])) missing.add(m[1]); return ar.replace('{s}', sub == null ? m[1] : sub); } }
    for (const sep of [' · ', ' / ']) {
      if (s.includes(sep)) { const parts = s.split(sep).map((x) => (/[A-Za-z]/.test(x) && !KEEP.test(x.trim()) ? look(x.trim()) : x)); if (parts.every((x) => x != null)) return parts.join(sep); }
    }
    const toks = s.split(/(\s+)/);
    if (toks.every((t) => !/[A-Za-z]/.test(t) || Object.prototype.hasOwnProperty.call(W, t))) return toks.map((t) => (Object.prototype.hasOwnProperty.call(W, t) ? W[t] : t)).join('');
    return null;
  }
  const digits = (s) => s.replace(/(?<![A-Za-z]-)(?<![A-Za-z\d])\d+(?:[.,]\d+)*(?![A-Za-z\d])/g, (m) => m.replace(/(\d)[,](?=\d)/g, '$1٬').replace(/(\d)\.(?=\d)/g, '$1٫').replace(/\d/g, (d) => AD[d]));
  function tr(t) {
    const core = t.replace(/\s+/g, ' ').trim();
    if (!core || KEEP.test(core)) return t;
    let r = /[A-Za-z]/.test(core) && !/[\u0600-\u06FF]/.test(core) ? look(core) : core; // already Arabic (brand names inside): digits only
    if (r == null) { missing.add(core); r = core; }
    const lead = /^\s/.test(t) ? ' ' : '', trail = /\s$/.test(t) ? ' ' : '';
    return lead + digits(r).replace(/([٠-٩])%/g, '$1٪') + trail;
  }
  const norm = (h) => h.replace(/\s+/g, ' ').trim();
  const SKIP = 'script,style,noscript,textarea,code,[translate="no"],.ltr,[dir="ltr"]';
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title'];
  const PAGE = /^(?!ar\/|[a-z]+:|#|\/\/|assets\/)[\w./-]+\.html(?:[?#].*)?$/i;
  const url = (h) => (typeof h === 'string' && h[0] !== '/' && PAGE.test(h) ? 'ar/' + h : h);

  function doText(n) {
    const p = n.parentElement;
    if (!p || p.closest(SKIP)) return;
    const v = n.nodeValue, nv = tr(v);
    if (nv !== v) n.nodeValue = nv;
  }
  function doEl(el) {
    if (el.tagName !== 'TEXTAREA' && el.closest && el.closest(SKIP)) return; // a textarea keeps its typed text, but its placeholder is translated
    ATTRS.forEach((a) => { const v = el.getAttribute(a); if (v && /[A-Za-z\d]/.test(v)) { const nv = Object.prototype.hasOwnProperty.call(ATTR, v.trim()) ? ATTR[v.trim()] : tr(v); if (nv !== v) el.setAttribute(a, nv); } });
    if (el.tagName === 'A') { const h = el.getAttribute('href'), nh = url(h); if (nh !== h && !el.hasAttribute('data-lang-sw')) el.setAttribute('href', nh); }
  }
  function walk(root) {
    if (root.nodeType === 3) { doText(root); return; }
    if (root.nodeType !== 1) return;
    root.querySelectorAll('em, i').forEach((em) => { const p = em.parentElement, k = p && norm(p.innerHTML); if (k && HTML[k]) p.innerHTML = HTML[k]; });
    doEl(root); root.querySelectorAll('*').forEach(doEl);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) doText(n);
  }

  window.REHAVE_I18N = { AR: true, tr, url, missing };
  walk(document.body);
  const t = document.querySelector('title'); if (t) t.textContent = tr(t.textContent);
  new MutationObserver((ms) => {
    ms.forEach((m) => {
      if (m.type === 'characterData') doText(m.target);
      else if (m.type === 'attributes') doEl(m.target);
      else m.addedNodes.forEach(walk);
    });
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat('href') });
})();
