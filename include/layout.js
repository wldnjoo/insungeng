// Insert the layout during parsing so the existing menu scripts see it on ready.
(function () {
  const script = document.currentScript;
  const sharedRoot = new URL('./', script.src);
  const file = script.dataset.include;
  const name = file.slice(0, -5);
  const home = script.hasAttribute('data-home');

  if (sharedRoot.protocol === 'file:' && !window.InsungLayoutCache && !script.hasAttribute('data-cache-loaded')) {
    const replay = script.cloneNode();
    replay.setAttribute('data-cache-loaded', '');
    document.write('<script src="' + new URL('layout-cache.js', sharedRoot).href + '"><\/script>' + replay.outerHTML);
    return;
  }

  function readFragment() {
    if (sharedRoot.protocol === 'file:') return window.InsungLayoutCache?.[name];
    const request = new XMLHttpRequest();
    request.open('GET', new URL(file, sharedRoot), false);
    request.send();
    if (request.status === 200) return request.responseText;
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  const fragment = readFragment();
  if (typeof fragment !== 'string') throw new Error('Unable to include ' + file);
  const html = fragment
    .replace(/<!-- home-only -->[\s\S]*?<!-- \/home-only -->/g, section => home ? section : '')
    .replace('{{header-class}}', name === 'header-ko' && !home ? ' class="sub"' : '')
    .replace('{{skip-target}}', home ? 'fullpage' : 'container')
    .replace(/\{\{active-(\d+)\}\}/g, (_, index) => Number(index) === Number(script.dataset.active) ? ' on' : '')
    .replace(/\b(href|src)=(["'])(\.\.?\/[^"']+)\2/g, (_, attr, quote, url) =>
      attr + '=' + quote + new URL(url, sharedRoot).href + quote)
    .replace('{{title}}', () => escapeHtml(script.dataset.title || ''));
  document.write(html);
})();
