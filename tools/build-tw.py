"""Compile Tailwind into assets/tw.css and swap the old CDN <script> block in every page for a <link>
(subfolder pages have <base href="../">, so the root-relative path works everywhere).
Run from anywhere; build-all runs it last so it sees every generated page."""
import os, re, subprocess, glob
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
V = open('index.html', encoding='utf-8').read().split('assets/mix.css?v=')[1].split('"')[0]
CDN = re.compile(r'  <script src="https://cdn\.tailwindcss\.com/[^"]*"></script>\n  <script>\n    tailwind\.config = [^\n]*\n')
fixed = 0
for f in [p for p in glob.glob('**/*.html', recursive=True) if not p.startswith(('_archive', 'node_modules'))]:
    s = open(f, encoding='utf-8').read()
    if 'cdn.tailwindcss' not in s: continue
    n = CDN.sub(f'  <link rel="stylesheet" href="assets/tw.css?v={V}">\n  <script>\n', s)
    if n != s: open(f, 'w', encoding='utf-8', newline='').write(n); fixed += 1
    else: print('!! CDN block not matched in', f)
subprocess.run('npx --yes tailwindcss@3.4.16 -c tools/tailwind.config.js -i tools/tw.in.css -o assets/tw.css --minify', shell=True, check=True)
print('tw.css', os.path.getsize('assets/tw.css'), 'bytes; pages patched', fixed)
