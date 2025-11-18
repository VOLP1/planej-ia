// Global configuration for GitHub Pages deployment
// How it works:
// - Sets window.API_BASE from ?api= URL param, or localStorage.API_BASE, or default
// - Monkey-patches window.fetch to rewrite requests
//   - Replaces old base 'https://finance.astraflow.io' with API_BASE
//   - If a request starts with '/', it prefixes API_BASE
// Usage overrides:
// - Set via URL:   https://<user>.github.io/<repo>/frontend/pages/dashboard.html?api=https://seu-backend.com
// - Or in console: localStorage.setItem('API_BASE', 'https://seu-backend.com'); location.reload();
(function () {
  var DEFAULT_API_BASE = 'https://finance.astraflow.io';
  var params = new URLSearchParams(window.location.search);
  var apiParam = params.get('api');
  var ls = null;
  try { ls = localStorage.getItem('API_BASE'); } catch (e) {}
  var selected = apiParam || ls || DEFAULT_API_BASE;
  // normalize no trailing slash
  if (selected.endsWith('/')) selected = selected.slice(0, -1);
  window.API_BASE = selected;

  var OLD_BASE = 'https://finance.astraflow.io';
  var originalFetch = window.fetch ? window.fetch.bind(window) : null;
  if (!originalFetch) return;

  window.fetch = function(input, init) {
    try {
      var url = (typeof input === 'string') ? input : (input && input.url) ? input.url : '';
      if (!url) return originalFetch(input, init);

      // Replace old absolute base
      if (url.indexOf(OLD_BASE) === 0) {
        url = window.API_BASE + url.substring(OLD_BASE.length);
      }
      // Handle absolute-path requests ("/users/...")
      if (url[0] === '/' && url.indexOf('//') !== 0) {
        url = window.API_BASE + url;
      }
      // Update Request object if needed
      if (typeof input !== 'string' && input) {
        input = new Request(url, input);
      } else {
        input = url;
      }
      return originalFetch(input, init);
    } catch (e) {
      return originalFetch(input, init);
    }
  };
})();
