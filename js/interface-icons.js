(() => {
  const paths={
    '🏠':'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
    '🔍':'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    '⭐':'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>',
    '👤':'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    '📊':'<path d="M4 20V4m0 16h17M8 16v-5m5 5V7m5 9v-7"/>',
    '⚙️':'<path d="m9.5 3-.7 2.4-2 .9-2.2-1.2-2.1 3.6 2 1.6-.1 2.3-2 1.6 2.1 3.6 2.4-.7 1.9 1 .7 2.5h4.2l.7-2.5 2-1 2.3.7 2.1-3.6-2-1.6v-2.3l2-1.6-2.1-3.6-2.3 1.2-2-.9-.7-2.4z"/><circle cx="11.6" cy="11.5" r="3"/>',
    '🎫':'<path d="M3 7h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v2m0 3v2m0 3v1"/>',
    '📜':'<path d="M6 3h12v15a3 3 0 0 1-3 3H5a3 3 0 0 0 3-3V5a2 2 0 0 0-4 0v2h4m3 2h4m-4 4h4"/>',
    'ℹ️':'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v1"/>',
    '⚠️':'<path d="m12 3 10 18H2zM12 9v5m0 3v1"/>',
    '🌐':'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    '🚪':'<path d="M4 21h16M7 21V4l10-2v19m-4-9h1"/>',
    '🛠️':'<path d="m14 6 4 4 3-3a6 6 0 0 1-8 8l-6 6-4-4 6-6a6 6 0 0 1 5-8z"/>',
    '🔔':'<path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-9 12h6"/>',
    '🌙':'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12z"/>',
    '☀️':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>'
  };
  const selector='.nav-link span,.header-btn,.notification-trigger,.mobile-side-menu a,.mobile-side-menu button,.dropdown-item,.streamhub-rail-link';
  function decorate(root){
    const nodes=[...(root.matches?.(selector)?[root]:[]),...(root.querySelectorAll?.(selector)||[])];
    for(const node of nodes){
      for(const child of [...node.childNodes]){
        if(child.nodeType!==3)continue;
        const value=child.textContent.trim();if(!paths[value])continue;
        const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
        icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('class','sh-icon');
        icon.setAttribute('aria-hidden','true');icon.innerHTML=paths[value];child.replaceWith(icon);
      }
    }
  }
  const start=()=>{decorate(document);new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1)decorate(node);else if(node.nodeType===3&&node.parentElement?.matches(selector))decorate(node.parentElement);}).observe(document.body,{childList:true,subtree:true});};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
