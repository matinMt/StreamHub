/* Load public presentation settings independently of authentication and the SDK. */
(() => {
  const root=document.documentElement;
  const cacheKey='streamhub:public-presentation:v1';
  const seasons=new Set(['default','eid','halloween','winter','yalda']);
  const apply=settings=>{
    if(!settings || !seasons.has(settings.appearance?.season))return;
    root.dataset.season=settings.appearance.season;
    window.streamHubPresentation=settings;
    try{localStorage.setItem(cacheKey,JSON.stringify(settings));}catch(_){}
    window.dispatchEvent(new CustomEvent('streamhub:presentation-change',{detail:settings}));
  };
  window.applyStreamHubPresentation=apply;
  try{const saved=JSON.parse(localStorage.getItem(cacheKey));if(saved)apply(saved);}catch(_){}
  const refresh=async()=>{
    const config=window.STREAMHUB_CONFIG;
    if(!config?.supabaseUrl || !config?.supabaseAnonKey)return window.streamHubPresentation||null;
    try{
      const url=new URL('/rest/v1/site_settings',config.supabaseUrl);
      url.searchParams.set('select','key,value');
      url.searchParams.set('key','in.(appearance,announcement)');
      const controller=new AbortController();
      const timeout=setTimeout(()=>controller.abort(),8000);
      let response;
      try{response=await fetch(url,{headers:{apikey:config.supabaseAnonKey},cache:'no-store',signal:controller.signal});}
      finally{clearTimeout(timeout);}
      if(!response.ok)throw new Error('Presentation unavailable');
      const rows=await response.json();
      const settings=Object.fromEntries(rows.map(row=>[row.key,row.value]));
      apply(settings);
      return settings;
    }catch(_){return window.streamHubPresentation||null;}
  };
  window.refreshStreamHubPresentation=refresh;
  window.streamHubPresentationReady=refresh();
  window.addEventListener('pageshow',event=>{if(event.persisted)refresh();});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh();});
  window.addEventListener('storage',event=>{
    if(event.key===cacheKey&&event.newValue){try{apply(JSON.parse(event.newValue));}catch(_){}}
  });
})();
