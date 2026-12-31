/* GitHub Pages uses clean URLs. Direct file previews use the matching HTML files. */
(() => {
  const local = location.protocol === 'file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  const pages = new Set(['home','index','profile','stream','dashboard','settings','support','terms','about','following','categories','admin-panel','login','Fullchat']);
  function page(value) {
    if (!local) return value;
    return String(value).replace(/^((?:\.\/)?)([A-Za-z-]+)(?=\?|#|$)/, (all, prefix, name) =>
      pages.has(name) ? prefix + name + '.html' : all);
  }
  function fixLink(a) {
    const href = a.getAttribute('href');
    if (href) { const next = page(href); if (next !== href) a.setAttribute('href', next); }
  }
  window.StreamHubRoutes = {local, page, go: value => { location.href = page(value); }};
  if (!local) return;
  const scan = root => {
    if (root.matches?.('a[href]')) fixLink(root);
    root.querySelectorAll?.('a[href]').forEach(fixLink);
  };
  document.addEventListener('DOMContentLoaded', () => {
    scan(document);
    new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
      if (node.nodeType === 1) scan(node);
    }))).observe(document.documentElement, {childList:true, subtree:true});
  }, {once:true});
  document.addEventListener('click', event => {
    const a = event.target.closest?.('a[href]'); if (a) fixLink(a);
  }, true);
})();
