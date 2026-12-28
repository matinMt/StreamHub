(() => {
  const pass=()=>{
    if(document.getElementById('streamPassDialog'))return;
    const dialog=document.createElement('dialog');dialog.id='streamPassDialog';dialog.className='pass-dialog';
    document.body.append(dialog);
    const render=()=>{
      const fa=document.documentElement.lang!=='en';
      const plans=[{n:1,p:700000},{n:2,p:1330000},{n:3,p:1890000},{n:12,p:6300000}];
      const num=n=>n.toLocaleString(fa?'fa-IR':'en-US');
      dialog.innerHTML=`<button class="pass-close" type="button" aria-label="${fa?'بستن':'Close'}">×</button>
      <div class="pass-heading"><span class="pass-mark">✦</span><small>STREAMHUB PREMIUM</small><h2>Stream Pass</h2>
      <p>${fa?'پیش‌نمایش امکانات ویژه جامعه StreamHub':'Preview the premium StreamHub experience'}</p></div>
      <div class="pass-benefits">${(fa?['نام کاربری رنگی','پروفایل متحرک','نشان ویژه چت','قاب اختصاصی پروفایل','استیکرهای ویژه']:['Colored username','Animated profile','Chat badge','Exclusive profile frame','Premium stickers']).map(x=>`<span>✦ ${x}</span>`).join('')}</div>
      <h3>${fa?'تعرفه‌ها':'Plans'}</h3><div class="pass-plans">${plans.map(p=>`<article><strong>${p.n===12?(fa?'یک ساله':'1 year'):num(p.n)+(fa?' ماهه':' months')}</strong><b>${num(p.p)}</b><small>${fa?'تومان':'Toman'}</small>${p.n>1?`<em>${num(Math.round((1-p.p/(700000*p.n))*100))}% ${fa?'تخفیف':'off'}</em>`:''}</article>`).join('')}</div>
      <p class="pass-note">${fa?'خرید به‌زودی فعال می‌شود.':'Purchases are coming soon.'}</p><button class="pass-purchase" disabled>${fa?'خرید غیرفعال است':'Purchase unavailable'}</button>`;
      dialog.querySelector('.pass-close').onclick=()=>dialog.close();
    };
    render();window.addEventListener('streamhub:language-change',render);
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  };
  const install=()=>{
    pass();
    const about={title:['صدای جامعه‌های زنده','The voice of live communities'],intro:['StreamHub جایی برای کشف کانال‌ها، گفت‌وگو و کنار هم بودن در جامعه استریمرهاست.','StreamHub brings channels, conversations, and streaming communities together.'],browse:['مرور کانال‌ها ↗','Explore channels ↗'],discover:['کشف کانال‌ها','Discover channels'],discoverText:['از دسته‌بندی‌ها شروع کن و سازنده‌های مورد علاقه‌ات را پیدا کن.','Explore categories to find your favorite creators.'],connect:['گفت‌وگوی زنده','Live conversations'],connectText:['با حساب کاربری در گفت‌وگوی کانال‌ها شرکت کن و جامعه‌ات را دنبال کن.','Sign in to join channel conversations and follow your community.'],community:['جامعه امن‌تر','Safer communities'],communityText:['با ابزارهای مدیریت و گزارش، به حفظ احترام در جامعه کمک کن.','Moderation and reporting tools help keep communities respectful.'],contact:['با ما در ارتباط باش','Get in touch'],support:['مرکز پشتیبانی ↗','Support center ↗']};
    const localizeAbout=()=>document.querySelectorAll('[data-about]').forEach(el=>el.textContent=about[el.dataset.about][document.documentElement.lang==='en'?1:0]);
    localizeAbout();window.addEventListener('streamhub:language-change',localizeAbout);
    const guest=()=>{
      const trigger=document.querySelector('.profile-trigger');
      if(trigger&&!window.streamHubBackend?.user){
        trigger.classList.add('profile-trigger-guest');trigger.classList.remove('has-avatar');
        trigger.textContent=document.documentElement.lang==='en'?'Sign in / Sign up':'ورود / ثبت‌نام';
      }
    };
    window.streamHubBackend?.ready?.then(guest);window.addEventListener('streamhub:auth-change',guest);
    window.addEventListener('streamhub:language-change',guest);
    const add=()=>{
      const nav=document.querySelector('.streamhub-side-nav');
      const makeButton=()=>{const a=document.createElement('button');a.type='button';a.className='streamhub-rail-link stream-pass-link';
        a.innerHTML='<span class="streamhub-rail-icon" aria-hidden="true">✦</span><span>Stream Pass</span>';
        a.onclick=()=>document.getElementById('streamPassDialog').showModal();return a;};
      if(nav&&!nav.querySelector('.stream-pass-link'))nav.querySelector('[data-route="following"]')?.after(makeButton());
      const header=document.querySelector('.header-buttons');
      if(header&&!header.querySelector('.stream-pass-header')){
        const button=document.createElement('button');
        button.type='button';button.className='header-btn stream-pass-header';
        button.setAttribute('aria-label','Stream Pass');button.title='Stream Pass';
        button.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m12 2 3 6.6 7 3.4-7 3.3-3 6.7-3.2-6.7L2 12l6.8-3.4Z" stroke-linejoin="round"/></svg>';
        button.onclick=()=>document.getElementById('streamPassDialog').showModal();
        header.prepend(button);
      }
    };
    add();new MutationObserver(records=>{
      if(records.some(record=>[...record.addedNodes].some(node=>node.nodeType===1&&(node.matches?.('.streamhub-side-nav,.mobile-side-menu,[data-route="following"],.drawer-logout-link')||node.querySelector?.('.streamhub-side-nav,.mobile-side-menu')))))add();
    }).observe(document.body,{childList:true,subtree:true});
    initMobileNav(); initSnow();
    document.querySelectorAll('.profile-trigger img,.header-buttons img').forEach(fixImage);
    new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1){if(node.matches?.('.profile-trigger img,.header-buttons img'))fixImage(node);node.querySelectorAll?.('.profile-trigger img,.header-buttons img').forEach(fixImage)}}).observe(document.body,{childList:true,subtree:true});
  };
  function initMobileNav(){
    let pending=false;
    const update=()=>{pending=false;const y=Math.max(0,window.scrollY);
      if(y>100)document.body.classList.add('mobile-nav-compact');
      else if(y<45)document.body.classList.remove('mobile-nav-compact');
    };
    window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});update();
  }
  function initSnow(){
    const layer=document.createElement('div');layer.className='season-snow';layer.setAttribute('aria-hidden','true');
    const update=()=>{
      if(document.documentElement.dataset.season!=='winter'){layer.remove();return}
      if(!layer.childElementCount){
        for(let i=0;i<24;i++){
          const flake=document.createElement('i');
          flake.style.cssText='--x:'+((i*37+7)%100)+'%;--size:'+(3+(i*7)%5)+'px;--duration:'+(8+(i*3)%9)+'s;--delay:-'+((i*13)%17)+'s;--drift:'+(-45+(i*17)%90)+'px';
          layer.append(flake);
        }
      }
      if(!layer.isConnected)document.body.append(layer);
    };
    new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['data-season']});update();
  }
  function fixImage(img){
    const fallback=()=>{const span=document.createElement('span');span.textContent='👤';img.replaceWith(span);const trigger=span.closest('.profile-trigger');if(trigger)trigger.classList.remove('has-avatar')};
    img.alt='';img.addEventListener('error',fallback,{once:true});if(img.complete&&!img.naturalWidth)fallback();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();
