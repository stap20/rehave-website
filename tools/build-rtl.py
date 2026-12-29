"""Write assets/rtl-auto.css: right-to-left overrides for the ar/ pages, generated from the site CSS.
For every rule that uses a physical side (left/right, margin/padding/border sides, 4-value margin/padding,
border-radius corners, text-align, float, background-position) it writes the mirrored rule under [dir="rtl"].
Centred (left: 50% + translate(-50%)) and symmetric values are re-stated unchanged, so media-query rules
keep winning over a mirrored base rule (all overrides share the same [dir] specificity, in source order).
Hand-written fixes (fonts, sliders, arrows) live in assets/rtl.css. Re-run after editing any of the CSS files below
(tools/build-all.py runs it first)."""
import os, re
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from site_tools import ROOT
os.chdir(ROOT)
FILES = ['zestia.css', 'store.css', 'mix.css', 'hero-loop.css', 'shop-page.css', 'pdp.css', 'buy.css', 'consult.css']
SIDES = ('margin', 'padding')


def blocks(css):
    """Yield (prelude, body) pairs; @media blocks yield ('@media ...', [(sel, body), ...]); @keyframes are skipped."""
    i, n = 0, len(css)
    while i < n:
        j = css.find('{', i)
        if j < 0: return
        pre = css[i:j].strip()
        depth, k = 1, j + 1
        while depth and k < n:
            depth += {'{': 1, '}': -1}.get(css[k], 0); k += 1
        body = css[j + 1:k - 1]
        if pre.startswith('@media') or pre.startswith('@supports'): yield pre, list(blocks(body))
        elif not pre.startswith('@'): yield pre, body
        i = k


def decls(body):
    out = []
    for d in re.split(r';(?![^(]*\))', body):
        if ':' in d:
            p, v = d.split(':', 1); out.append((p.strip().lower(), v.strip()))
    return out


def split_vals(v):
    return re.findall(r'(?:[^\s(]+\([^)]*\)[^\s]*|[^\s]+)', v.replace('!important', '').strip())


def four(v):
    a = split_vals(v)
    if len(a) == 1: a = a * 4
    elif len(a) == 2: a = a * 2
    elif len(a) == 3: a = [a[0], a[1], a[2], a[1]]
    return a[:4]


def mirror(body):
    D = decls(body); dd = dict(D); imp = lambda v: ' !important' if '!important' in v else ''
    out = []
    centred = any(re.search(r'translate(?:X)?\(\s*-?50%', v) or (p == 'translate' and re.match(r'-?50%', v)) for p, v in D)
    L, R = dd.get('left'), dd.get('right')
    if (L or R) and (centred and (L == '50%' or R == '50%')):
        out += [f'left: {L or "auto"}', f'right: {R or "auto"}']   # centred: re-state as is, so a mirrored base rule can't win
    elif L or R:
        out += [f'left: {R or "auto"}', f'right: {L or "auto"}']
        tf = dd.get('transform', '')   # off-canvas panels: translateX(105%) -> translateX(-105%)
        if re.search(r'translateX\(\s*-?\d', tf):
            out.append('transform: ' + re.sub(r'translateX\(\s*(-?)([\d.]+)', lambda m: 'translateX(' + ('' if m.group(1) else '-') + m.group(2), tf))
    for s in SIDES:   # effective 4 sides from this rule's own declarations, in order
        side = None
        for p, v in D:
            if p == s: side = four(v)
            elif p in (f'{s}-left', f'{s}-right', f'{s}-inline'):
                side = side or [None] * 4
                if p == f'{s}-left': side[3] = v
                elif p == f'{s}-right': side[1] = v
                else: side = None; break   # logical: already flips
        if side:   # also when symmetric: re-state, so a mirrored rule earlier in the cascade can't win
            out += [f'{s}-left: {side[1] or "0"}', f'{s}-right: {side[3] or "0"}']
    for part in ('', '-width', '-style', '-color'):
        bl, br = dd.get(f'border-left{part}'), dd.get(f'border-right{part}')
        if bl or br:
            out += [f'border-left{part}: {br or ("0" if part in ("", "-width") else "initial")}', f'border-right{part}: {bl or ("0" if part in ("", "-width") else "initial")}']
    br = dd.get('border-radius')
    if br and '/' not in br:
        a = split_vals(br)
        if len(a) in (2, 3, 4):
            a = (a * 2)[:4] if len(a) == 2 else ([a[0], a[1], a[2], a[1]] if len(a) == 3 else a)
            m = [a[1], a[0], a[3], a[2]]
            if m != a: out.append('border-radius: ' + ' '.join(m) + imp(br))
    for c1, c2 in (('top-left', 'top-right'), ('bottom-left', 'bottom-right')):
        x, y = dd.get(f'border-{c1}-radius'), dd.get(f'border-{c2}-radius')
        if (x or y) and x != y: out += [f'border-{c1}-radius: {y or 0}', f'border-{c2}-radius: {x or 0}']
    for p in ('text-align', 'float', 'clear'):
        v = dd.get(p)
        if v in ('left', 'right'): out.append(f'{p}: {"right" if v == "left" else "left"}')
        elif v in ('center', 'none', 'justify') and p != 'clear': out.append(f'{p}: {v}')
    for p in ('background-position', 'transform-origin'):
        v = dd.get(p)
        if v and re.search(r'\b(left|right)\b', v):
            out.append(p + ': ' + re.sub(r'\b(left|right)\b', lambda m: 'right' if m.group(1) == 'left' else 'left', v))
    bg = dd.get('background')
    if bg and re.search(r'\)\s*no-repeat\s+(left|right)\b|\b(right|left)\s+\d+px\s+center', bg):
        out.append('background-position: ' + re.sub(r'\b(left|right)\b', lambda m: 'right' if m.group(1) == 'left' else 'left',
                   re.search(r'\b((?:left|right)\s+\d+px\s+center|(?:left|right)\s+center)', bg).group(1)))
    return out


SKIP = re.compile(r'tab-ind|\.petal\b|\.slot\b|\.pd-nav')   # positioned from the left by JS, or arrows of a left-to-right slider


def scope(sel):
    return ', '.join('[dir="rtl"] ' + s.strip() for s in sel.split(',') if s.strip())


res = ['/* Generated by tools/build-rtl.py from the site CSS: do not edit. Hand-written RTL fixes are in assets/rtl.css. */']
count = 0
for f in FILES:
    css = re.sub(r'/\*.*?\*/', '', open('assets/' + f, encoding='utf-8').read(), flags=re.S)
    res.append(f'\n/* ---- {f} ---- */')
    for pre, body in blocks(css):
        if isinstance(body, list):
            inner = [f'  {scope(s)} {{ {"; ".join(m)}; }}' for s, b in body if isinstance(b, str) and not SKIP.search(s) for m in [mirror(b)] if m]
            if inner: res.append(pre + ' {\n' + '\n'.join(inner) + '\n}'); count += len(inner)
        elif not SKIP.search(pre):
            m = mirror(body)
            if m: res.append(f'{scope(pre)} {{ {"; ".join(m)}; }}'); count += 1
open('assets/rtl-auto.css', 'w', encoding='utf-8', newline='\n').write('\n'.join(res) + '\n')
print('assets/rtl-auto.css:', count, 'mirrored rules')
