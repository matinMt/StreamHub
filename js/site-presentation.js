(() => {
  const api=window.streamHubBackend;
  const apply=settings=>{
    if(!settings)return;
    window.applyStreamHubPresentation?.(settings);
    document.documentElement.dataset.season=settings.appearance?.season||'default';
    const announcement=settings.announcement;
    document.querySelectorAll('.notification-text').forEach(text=>{
      const banner=text.closest('.notification-bar-new,.notification-bar')||text.parentElement;
      if(!announcement)return;
      banner.hidden=!announcement.enabled;
      const en=document.documentElement.lang==='en';
      text.textContent=announcement[en?'en':'fa']||'';
    });
    document.documentElement.classList.add('presentation-ready');
  };
  let settings;
  const form=document.getElementById('presentationForm');
  const labels={appearance:['ظاهر و اعلامیه سایت','Site appearance and announcement'],season:['تم سراسری','Global theme'],enabled:['نمایش اعلامیه','Show announcement'],fa:['متن فارسی','Persian text'],en:['متن انگلیسی','English text'],save:['ذخیره تنظیمات','Save settings']};
  const localize=()=>{
    const en=document.documentElement.lang==='en';
    document.querySelectorAll('[data-presentation-label]').forEach(el=>el.textContent=labels[el.dataset.presentationLabel][en?1:0]);
    if(form){
      const names=en?['Default','Nowruz','Halloween','Winter','Yalda']:['پیش‌فرض','نوروز','هالووین','زمستان','یلدا'];
      [...document.getElementById('siteSeason').options].forEach((option,i)=>option.textContent=names[i]);
    }
  };
  if(form){
    form.addEventListener('submit',async event=>{
      event.preventDefault();
      const status=document.getElementById('presentationStatus'),button=form.querySelector('button');
      const en=document.documentElement.lang==='en';button.disabled=true;
      try{
        const appearance=await api.setPresentation('appearance',{season:document.getElementById('siteSeason').value});
        const announcement=await api.setPresentation('announcement',{enabled:document.getElementById('announcementEnabled').checked,fa:document.getElementById('announcementFa').value,en:document.getElementById('announcementEn').value});
        settings={appearance,announcement};apply(settings);
        status.textContent=en?'Settings saved.':'تنظیمات ذخیره شد.';
      }catch(error){status.textContent=(en?'Save failed. ':'ذخیره انجام نشد. ')+(error.message||'');}
      finally{button.disabled=false;}
    });
  }
  const load=async()=>{
    if(window.streamHubPresentationReady){
      settings=await window.streamHubPresentationReady;
      if(settings){apply(settings);if(form)fillForm(settings);return;}
    }
    if(!api)return;
    await api.ready;
    try{settings=await api.getPresentation();apply(settings);
      if(form&&settings)fillForm(settings);
    }catch(_){document.documentElement.classList.add('presentation-ready');}
  };
  function fillForm(settings){
    document.getElementById('siteSeason').value=settings.appearance?.season||'default';
    const a=settings.announcement||{};
    document.getElementById('announcementEnabled').checked=!!a.enabled;
    document.getElementById('announcementFa').value=a.fa||'';
    document.getElementById('announcementEn').value=a.en||'';
  }
  window.addEventListener('streamhub:presentation-change',event=>{
    settings=event.detail;
    if(!settings)return;
    document.querySelectorAll('.notification-text').forEach(text=>{
      const banner=text.closest('.notification-bar-new,.notification-bar')||text.parentElement;
      if(!settings.announcement)return;
      banner.hidden=!settings.announcement.enabled;
      text.textContent=settings.announcement[document.documentElement.lang==='en'?'en':'fa']||'';
    });
    document.documentElement.classList.add('presentation-ready');
  });
  localize();
  window.addEventListener('streamhub:language-change',()=>{
    localize();apply(settings);
    if(document.body.classList.contains('page-home')){
      window.renderHomeSlider?.();
      if(typeof initCategories==='function')initCategories();
      if(typeof renderHomeStreams==='function')renderHomeStreams();
    }
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',load,{once:true});else load();
})();
