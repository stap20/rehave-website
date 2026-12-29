/** Tailwind build for the static site (replaces the in-browser CDN script, which flashed unstyled pages on load).
    Run from the project root: python tools/build-tw.py (build-all runs it last). */
module.exports = {
  content: ['./*.html', './ar/**/*.html', './shop/**/*.html', './help/**/*.html', './account/**/*.html', './lab/**/*.html', './assets/*.js'],
  theme: { extend: { screens: { tab: '810px', desk: '1200px' } } },
};
