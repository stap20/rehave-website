"""Write the Arabic copy of every shopper page into ar/ (same layout: ar/index.html, ar/shop/*.html, ar/help/*.html ...).
Run it LAST, after the other builders (or just run tools/build-all.py). Text comes from assets/i18n-ar.js; any English
it can't translate is listed at the end ("missing"): add those lines to i18n-ar.js and run again.
The lab/ comparison pages stay English."""
import os, glob
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from site_tools import ROOT, write, arabize, Arabic
os.chdir(ROOT)
V = open('index.html', encoding='utf-8').read().split('assets/mix.css?v=')[1].split('"')[0]
PAGES = ['index.html', 'shop.html', 'product.html', 'cart.html', 'checkout.html', 'order.html', 'consult.html', '404.html'] + \
        sorted(p.replace('\\', '/') for d in ('shop', 'help', 'account') for p in glob.glob(d + '/*.html'))
ar = Arabic()
for out in PAGES:
    s = open(out, encoding='utf-8').read()
    s = s.replace('<!doctype html>', '<!doctype html>\n<!-- Arabic copy written by tools/build-ar.py: edit the English source / assets/i18n-ar.js and re-run. -->', 1)
    write('ar/' + out, arabize(s, out, ar, V))
print(len(PAGES), 'Arabic pages v=' + V)
print('missing:', len(ar.missing))
for m in sorted(ar.missing): print('  ', m)
