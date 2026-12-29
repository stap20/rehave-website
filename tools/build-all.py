"""Rebuild every generated page, the RTL overrides, English pages, then the Arabic copies in ar/. Run after editing index.html or assets/i18n-ar.js."""
import os, subprocess, sys
here = os.path.dirname(os.path.abspath(__file__))
for f in ['build-rtl.py', 'build-variants.py', 'build-hero.py', 'build-shop.py', 'build-product.py', 'build-store.py', 'build-ar.py', 'build-tw.py']:
    print('==', f); subprocess.run([sys.executable, os.path.join(here, f)], check=True)
