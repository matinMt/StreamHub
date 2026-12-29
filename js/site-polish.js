/* Shared interaction refinements for the site shell. */
(() => {
  const start = () => {
    // Normalize legacy channel links once the directory has resolved.
    const normalizeLinks=()=>{
      document.querySelectorAll('a[href^="stream?id="]').forEach(a=>{
        const id=Number(new URL(a.href).searchParams.get('id'));
        if(typeof streamRoute==='function')a.setAttribute('href',streamRoute(id));
      });
    };
    window.addEventListener('streamhub:directory-updated',normalizeLinks);
    normalizeLinks();
    const maintenance = () => document.body.classList.toggle('maintenance-active', typeof isSiteMaintenance === 'function' && isSiteMaintenance());
    maintenance(); window.addEventListener('siteMaintenanceChanged', maintenance);
    window.streamHubBackend?.ready?.then(()=>setTimeout(maintenance,0));
    let picker = document.getElementById('emojiPicker');
    const toggle = document.getElementById('emojiBtn');
    const input = document.getElementById('chatInput');
    if (picker && toggle && input) {
      const freshPicker = picker.cloneNode(true);
      picker.replaceWith(freshPicker); picker = freshPicker;
      // The picker lives in the top layer so chat overflow cannot clip it.
      picker.removeAttribute('style');
      picker.hidden = true;
      picker.setAttribute('popover', 'manual');
      document.body.append(picker);
      let group = 'smileys';
      const close = () => {
        if (picker.hidePopover && picker.matches(':popover-open')) picker.hidePopover();
        picker.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
      };
      const render = () => {
        window.StreamHubEmojiUI.render(document.getElementById('emojiList'), group);
        picker.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('active', b.dataset.cat === group));
      };
      // Replace the legacy handlers attached to the original controls.
      const fresh = toggle.cloneNode(true);
      toggle.replaceWith(fresh);
      fresh.setAttribute('aria-label', document.documentElement.lang === 'fa' ? 'ایموجی' : 'Emoji');
      fresh.setAttribute('aria-expanded', 'false');
      fresh.addEventListener('click', e => {
        e.stopPropagation();
        if (!picker.hidden) { close(); return; }
        render(); picker.hidden = false;
        if (picker.showPopover) picker.showPopover();
        else picker.style.display = 'block';
        fresh.setAttribute('aria-expanded', 'true');
        const r = fresh.getBoundingClientRect(), box = picker.getBoundingClientRect();
        picker.style.setProperty('left',Math.max(8, Math.min(r.left, innerWidth-box.width-8))+'px','important');
        picker.style.setProperty('top',Math.max(8, r.top-box.height-8)+'px','important');
      });
      picker.addEventListener('click', e => {
        const cat = e.target.closest('[data-cat]');
        if (cat) { group = cat.dataset.cat; render(); return; }
        const item = e.target.closest('.emoji-item, .chat-sticker');
        if (!item) return;
        const start = input.selectionStart ?? input.value.length, end = input.selectionEnd ?? start;
        input.setRangeText(item.textContent, start, end, 'end');
        input.dispatchEvent(new Event('input', {bubbles:true}));
        close(); input.focus();
      });
      document.addEventListener('click', e => { if (!picker.contains(e.target) && !fresh.contains(e.target)) close(); });
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !picker.hidden) { close(); fresh.focus(); } });
      window.addEventListener('resize', () => { if (!picker.hidden) close(); }, {passive:true});
    }
    const wrapper = document.querySelector('.three-dots-wrapper');
    if (wrapper) {
      const button = wrapper.querySelector('button'), menu = wrapper.querySelector('.three-dots-menu-stream');
      button.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
      menu.setAttribute('popover','manual');
      button.setAttribute('aria-expanded','false');
      const set = open => {
        wrapper.classList.toggle('is-open',open); button.setAttribute('aria-expanded',String(open));
        if (!open) {
          if(menu.hidePopover && menu.matches(':popover-open')) menu.hidePopover();
          return;
        }
        if(menu.showPopover) menu.showPopover();
        const r=button.getBoundingClientRect(), m=menu.getBoundingClientRect();
        const card=wrapper.closest('.streamer-card-new')?.getBoundingClientRect()||wrapper.getBoundingClientRect();
        menu.style.setProperty('left',Math.max(8,Math.min(Math.max(card.left,r.right-m.width),innerWidth-m.width-8))+'px','important');
        menu.style.setProperty('top',Math.max(8,Math.min(r.bottom+6>=innerHeight-m.height-8?r.top-m.height-6:r.bottom+6,innerHeight-m.height-8))+'px','important');
      };
      button.addEventListener('click',e=>{e.stopPropagation();set(!wrapper.classList.contains('is-open'));});
      menu.addEventListener('click',()=>set(false));
      document.addEventListener('click',e=>{if(!wrapper.contains(e.target))set(false);});
      document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false);});
    }
    document.addEventListener('click', async e => {
      const button=e.target.closest('.card-share-button');
      if (!button) return;
      e.preventDefault(); e.stopImmediatePropagation();
      const id=button.closest('[data-stream-id]')?.dataset.streamId;
      if (!id) return;
      const url=new URL(typeof streamRoute==='function'?streamRoute(Number(id)):'stream?id='+encodeURIComponent(id),document.baseURI).href;
      try { await navigator.clipboard.writeText(url); button.classList.add('copied');
        button.setAttribute('aria-label',document.documentElement.lang==='fa'?'لینک کپی شد':'Link copied');
        setTimeout(()=>button.classList.remove('copied'),1500);
      } catch (_) { prompt(document.documentElement.lang==='fa'?'لینک کانال':'Channel link',url); }
    },true);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true}); else start();
})();
