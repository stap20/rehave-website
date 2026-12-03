"""Generate the colour variants of mix.html. Re-run after editing mix.html.
   mix-dark.html  Deep plum night  (body.theme-dark + assets/dark.css)
   mix-deep.html  Deeper lavender  (body.theme-deep + assets/deep.css)"""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
SRC = open('mix.html', encoding='utf-8').read()
V = SRC.split('assets/mix.css?v=')[1].split('"')[0]
MAIN_BG = 'style="background:linear-gradient(#f1e6f8 0%,#fff 12%,#fff 100%)"'

VARIANTS = {
    'mix-dark.html': dict(cls='theme-dark', css='dark.css', title='[Dark] ',
                          main='style="background:linear-gradient(#2a1838 0%,#1c0f27 12%,#1c0f27 100%)"',
                          swaps=[('stroke="#2e1f3d"', 'stroke="#f6eefb"'), ('fill="#6b5a7b"', 'fill="#b9a6c9"')]),
    'mix-deep.html': dict(cls='theme-deep', css='deep.css', title='[Deep] ',
                          main='style="background:linear-gradient(#e4d2f0 0%,#efe4f6 12%,#efe4f6 100%)"',
                          swaps=[('stroke="#2e1f3d"', 'stroke="#1f1230"')]),
}

for out, o in VARIANTS.items():
    s = SRC
    def sub(old, new, every=False):
        global s
        n = s.count(old); assert n == 1 or (every and n), (out, old[:60], n)
        s = s.replace(old, new)
    sub('<body class="mix">', f'<body class="mix {o["cls"]}">')
    sub(f'<link rel="stylesheet" href="assets/mix.css?v={V}">',
        f'<link rel="stylesheet" href="assets/mix.css?v={V}">\n  <link rel="stylesheet" href="assets/{o["css"]}?v={V}">')
    sub(MAIN_BG, o['main'])
    for a, b in o['swaps']: sub(a, b, every=True)
    sub('<title>', '<title>' + o['title'])
    open(out, 'w', encoding='utf-8', newline='').write(s)
    print(out, 'v=' + V)

# mix-test.html: same page, "See inside" recommendation on the #inside cards (body data-flip="rec")
s = SRC
assert s.count('<body class="mix">') == 1 and s.count('<title>') == 1
s = s.replace('<body class="mix">', '<body class="mix" data-flip="rec">').replace('<title>', '<title>[Test] ')
s = s.replace('Hover a card, or tap the i, to see what is in every bottle.', 'Tap &ldquo;See inside&rdquo; to flip a card and read what is in every bottle.')
open('mix-test.html', 'w', encoding='utf-8', newline='').write(s)
print('mix-test.html v=' + V)
