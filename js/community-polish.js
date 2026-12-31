(() => {
 const fa=()=>document.documentElement.lang!=='en';
 const t=(a,b)=>fa()?a:b;
 function ask(message, initial='', confirmOnly=false){
  return new Promise(resolve=>{
   const d=document.createElement('dialog');d.className='sh-action-dialog';
   const h=document.createElement('h2');h.textContent=message;d.append(h);
   const field=document.createElement('textarea');field.value=initial;field.maxLength=1000;
   if(!confirmOnly)d.append(field);
   const actions=document.createElement('div');actions.className='sh-dialog-actions';
   const cancel=document.createElement('button');cancel.textContent=t('انصراف','Cancel');
   const ok=document.createElement('button');ok.textContent=t('تأیید','Confirm');
   let value=null;cancel.onclick=()=>d.close();ok.onclick=()=>{value=confirmOnly?true:field.value;d.close()};
   actions.append(cancel,ok);d.append(actions);document.body.append(d);
   d.addEventListener('close',()=>{d.remove();resolve(value)},{once:true});d.showModal();if(!confirmOnly)field.focus();
  });
 }
 window.StreamHubAsk=ask;
 function init(){
  const nav=document.querySelector('.bottom-nav-mobile');
  if(nav){
   let compact=false,scheduled=false;
   const update=()=>{scheduled=false;const next=window.scrollY>90;if(next!==compact){compact=next;nav.classList.toggle('sh-nav-compact',next)}};
   window.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});update();
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

document.addEventListener('DOMContentLoaded',()=>{
 const count=document.getElementById('profileFollowers'),list=document.getElementById('profileFollowersList');
 if(count&&list){
  const button=document.createElement('button');button.type='button';button.className='sh-followers-button';button.textContent=document.documentElement.lang==='en'?'Followers list':'فهرست دنبال‌کنندگان';
  count.parentElement.append(button);
  button.onclick=()=>{
   const d=document.createElement('dialog');d.className='sh-action-dialog';const h=document.createElement('h2');h.textContent=button.textContent;d.append(h);
   const content=list.querySelector('div').cloneNode(true);d.append(content);
   const close=document.createElement('button');close.textContent=document.documentElement.lang==='en'?'Close':'بستن';close.onclick=()=>d.close();d.append(close);
   document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();
  };
  list.style.display='none';
 }
 const bio=document.querySelector('label[data-i18n="bio"]');
 if(bio){const update=()=>bio.textContent=document.documentElement.lang==='en'?'About':'درباره';update();window.addEventListener('streamhub:language-change',update);}
 const observer=new MutationObserver(()=>{
  const bioText=document.getElementById('profileBio'),area=bioText?.closest('.profile-bio');
  if(bioText)bioText.hidden=!bioText.textContent.trim();
  if(area)area.hidden=!bioText.textContent.trim()&&!area.querySelector('.social-links-profile a:not([href="#"])');
 });
 const bioText=document.getElementById('profileBio');if(bioText)observer.observe(bioText,{childList:true,characterData:true,subtree:true});
});

(() => {
 let stop=null,active=null;
 const sync=()=>{
  const api=window.streamHubBackend,id=api?.user?.id||null;
  if(id===active)return;
  stop?.();stop=null;active=id;
  if(id)stop=api.subscribeNotifications(()=>{if(typeof refreshAccountNotifications==='function')refreshAccountNotifications();});
 };
 window.addEventListener('streamhub:auth-change',sync);
 window.streamHubBackend?.ready?.then(sync);
 window.addEventListener('pagehide',()=>{stop?.();stop=null;active=null;});
})();
