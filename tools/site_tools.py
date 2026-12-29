"""Shared helpers for the tools/build-*.py scripts (run them from anywhere; they work from the site root)."""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HOME_TITLE = '<title>Rehave | Hair care</title>'


def one(s, old, new):
    assert s.count(old) == 1, (old[:70], s.count(old))
    return s.replace(old, new)


def finish(s, out, title=None, desc=None, extra_head=''):
    """Per-page <head>: title, description + Open Graph copies, optional extra tags, and
    <base href="../"> for pages in a subfolder (shop/, help/, account/, lab/) so every
    relative path written for the root (assets/, shop.html, help/faq.html...) still works.
    Also points the language switch and hreflang links at this page."""
    s = lang_links(s, out)
    if title:
        s = one(s, HOME_TITLE, f'<title>{title}</title>')
        s = one(s, '<meta property="og:title" content="Rehave | Hair care">', f'<meta property="og:title" content="{title}">')
    if desc:
        s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', s, count=1)
        s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{desc}">', s, count=1)
    head = ''
    if '/' in out: head += '\n  <base href="../">'
    if extra_head: head += '\n  ' + extra_head
    if head: s = one(s, '<meta charset="utf-8">', '<meta charset="utf-8">' + head)
    return s


def write(out, s):
    d = os.path.dirname(out)
    if d: os.makedirs(d, exist_ok=True)
    open(out, 'w', encoding='utf-8', newline='').write(s)


# ---------------- Arabic (/ar/) ----------------
SITE = 'https://stap20.github.io/rehave-website/'   # live address: used by hreflang links (change with a custom domain)
LANG_SW = re.compile(r'(<a class="lang-sw" data-lang-sw href=")[^"]*(")')
HREFLANG = re.compile(r'(<link rel="alternate" hreflang="(en|ar|x-default)" href=")[^"]*(">)')


def lang_links(s, out, lang='en'):
    """Point the header language switch and the hreflang links at this page (out = path without ar/)."""
    s = LANG_SW.sub(lambda m: m.group(1) + (out if lang == 'ar' else 'ar/' + out) + m.group(2), s)
    if out.startswith('lab/'): return HREFLANG.sub('', s).replace('\n  \n', '\n')
    return HREFLANG.sub(lambda m: m.group(1) + SITE + ('ar/' if m.group(2) == 'ar' else '') + out + m.group(3), s)


def load_ar():
    import json
    t = open(os.path.join(ROOT, 'assets', 'i18n-ar.js'), encoding='utf-8').read()
    return json.loads(t.split('window.REHAVE_AR =', 1)[1].strip().rstrip(';'))


class Arabic:
    """Same rules as assets/i18n.js (keep in step): exact text, {n} number templates, {s} patterns, ' · ' / ' / ' parts, words."""
    NUM = re.compile(r'\d+(?:[,.]\d+)*')
    KEEP = re.compile(r'^(?:[A-Z]{2,}[-\d][\w-]*|[\w.+-]+@[\w.-]+|\+?[\dX\s•()-]{6,}|[\w-]+\.(?:jpg|jpeg|png|webp|pdf)|@[\w.]+|[A-Z]+\d+|Rehave|Caffiplus|Candy|InstaPay|English|i|[A-Z]{1,2})$')

    def __init__(self):
        D = load_ar(); self.ui = D['ui']; self.words = D.get('words', {}); self.html = D.get('html', {}); self.attr = D.get('attr', {})
        self.pat = []
        for en, ar in D.get('pat', []):
            self.pat.append((re.compile('^' + re.escape(en).replace(re.escape('{s}'), '(.+?)') + '$'), ar))
        self.missing = set()

    def look(self, s):
        if s in self.ui: return self.ui[s]
        nums = self.NUM.findall(s)
        if nums:
            k = self.NUM.sub('{n}', s)
            if k in self.ui:
                it = iter(nums); return re.sub(r'\{n\}', lambda m: next(it, ''), self.ui[k])
        for rx, ar in self.pat:
            m = rx.match(s)
            if m:
                sub = self.look(m.group(1))
                if sub is None and re.search('[A-Za-z]', m.group(1)) and not self.KEEP.match(m.group(1)): self.missing.add(m.group(1))
                return ar.replace('{s}', m.group(1) if sub is None else sub)
        for sep in (' · ', ' / '):
            if sep in s:
                parts = [self.look(x.strip()) if re.search('[A-Za-z]', x) and not self.KEEP.match(x.strip()) else x for x in s.split(sep)]
                if all(x is not None for x in parts): return sep.join(parts)
        toks = re.split(r'(\s+)', s)
        if all(not re.search('[A-Za-z]', t) or t in self.words for t in toks):
            return ''.join(self.words.get(t, t) for t in toks)
        return None

    @staticmethod
    def digits(s):
        AD = '٠١٢٣٤٥٦٧٨٩'
        def one(m):
            x = re.sub(r'(\d),(?=\d)', '\\1٬', m.group(0)); x = re.sub(r'(\d)\.(?=\d)', '\\1٫', x)
            return ''.join(AD[int(c)] if c.isdigit() else c for c in x)
        return re.sub(r'(?<![A-Za-z]-)(?<![A-Za-z\d])\d+(?:[.,]\d+)*(?![A-Za-z\d])', one, s)

    def tr(self, t):
        core = re.sub(r'\s+', ' ', t).strip()
        if not core or self.KEEP.match(core): return t
        r = self.look(core) if re.search('[A-Za-z]', core) and not re.search('[\u0600-\u06FF]', core) else core
        if r is None: self.missing.add(core); r = core
        return (' ' if re.match(r'\s', t) else '') + re.sub('([٠-٩])%', '\\1٪', self.digits(r)) + (' ' if re.search(r'\s$', t) else '')


PAGE_HREF = re.compile(r'^(?!ar/|[a-z]+:|#|//|assets/)[\w./-]+\.html(?:[?#].*)?$', re.I)


def arabize(s, out, ar, V):
    """English page HTML (as written for `out`) -> its ar/ copy: RTL, Arabic text, links kept inside ar/."""
    import html as H
    depth = out.count('/') + 1
    s = one(s, '<html lang="en">', '<html lang="ar" dir="rtl">')
    s = re.sub(r'\n  <base href="[^"]*">', '', s, count=1)
    s = one(s, '<meta charset="utf-8">', '<meta charset="utf-8">\n  <base href="' + '../' * depth + '">')
    for en, a in ar.html.items(): s = s.replace(en, a)
    s = s.replace('</head>', '  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n'
                  f'  <link rel="stylesheet" href="assets/rtl-auto.css?v={V}">\n  <link rel="stylesheet" href="assets/rtl.css?v={V}">\n</head>', 1)
    first = re.search(r'<script src="assets/', s)
    s = s[:first.start()] + f'<script src="assets/i18n-ar.js?v={V}"></script>\n<script src="assets/i18n.js?v={V}"></script>\n' + s[first.start():]
    s = lang_links(s, out, 'ar')

    def tag(t):
        if t.startswith('<!--') or t.startswith('<script') or t.startswith('<style'): return t
        def attr(a):
            def f(mm):
                v = H.unescape(mm.group(2)); return mm.group(1) + H.escape(ar.attr.get(v.strip()) or ar.tr(v), quote=True) + '"'
            return f
        for a in ('placeholder', 'aria-label', 'alt', 'title'):
            t = re.sub(r'(\s' + a + r'=")([^"]*[A-Za-z\d][^"]*)"', attr(a), t)
        if re.match(r'<meta (?:name="description"|property="og:(?:title|description)")', t):
            t = re.sub(r'(content=")([^"]*)"', attr('content'), t)
        if t.startswith('<form '):  # phone search sheet
            t = re.sub(r'(\saction=")([^"]*)"', lambda mm: mm.group(1) + ('ar/' + mm.group(2) if PAGE_HREF.match(mm.group(2)) else mm.group(2)) + '"', t)
        if t.startswith('<a ') and 'data-lang-sw' not in t:
            t = re.sub(r'(\shref=")([^"]*)"', lambda mm: mm.group(1) + ('ar/' + mm.group(2) if PAGE_HREF.match(mm.group(2)) else mm.group(2)) + '"', t)
        return t
    parts = re.split(r'(<!--.*?-->|<script\b.*?</script>|<style\b.*?</style>|<[^>]+>)', s, flags=re.S)
    for i, p in enumerate(parts):
        if i % 2: parts[i] = tag(p)
        elif p.strip() and re.search(r'[A-Za-z\d]', p):
            parts[i] = H.escape(ar.tr(H.unescape(p)), quote=False)
    s = ''.join(parts)
    s = re.sub(r'(data-lang-sw href="[^"]*") hreflang="ar" lang="ar">عربي</a>', r'\1 hreflang="en" lang="en">English</a>', s)  # header + phone shop sheet
    return s
