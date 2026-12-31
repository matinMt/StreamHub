/* Shared message actions for the local beta stream and full chat. */
(() => {
 const fa=()=>document.documentElement.lang!=='en';
 const label=(f,e)=>fa()?f:e;
 const el=(tag,cls,text)=>{const n=document.createElement(tag);n.className=cls||'';if(text!=null)n.textContent=text;return n;};
 let popup=null;
 const close=()=>{popup?.remove();popup=null;};
 const page=id=>window.StreamHubRoutes?.page('profile?user='+encodeURIComponent(id))||'profile?user='+encodeURIComponent(id);
 const clearReply=()=>{window.__streamHubReply=null;document.querySelectorAll('.chat-reply-bar').forEach(n=>n.remove());};
 function reply(info){
   clearReply();window.__streamHubReply={id:info.id,name:info.name};
   const bar=el('div','chat-reply-bar');bar.append(el('span','',label('پاسخ به ','Replying to ')+info.name));
   const cancel=el('button','', '×');cancel.type='button';cancel.setAttribute('aria-label','Cancel reply');cancel.onclick=clearReply;bar.append(cancel);
   const input=info.input;if(input){(input.closest('.fullchat-input-area,.chat-input-area')||input.parentElement).before(bar);input.focus();}
 }
 function open(info){
   close();const {row,anchor,userId,name,streamId,canModerate}=info;if(!userId||!row)return;
   const backend=window.streamHubBackend,own=backend?.user?.id===userId,admin=['owner','admin'].includes(backend?.profile?.role);
   popup=el('section','chat-person-card');popup.setAttribute('role','dialog');popup.setAttribute('aria-label',label('گزینه‌های کاربر','User actions'));
   const header=el('div','chat-person-header'),link=el('a','chat-person-link',name);
   link.href=page(userId);
   const avatar=el('span','chat-person-avatar',name.slice(0,1).toUpperCase());
   const image=row.querySelector('.chat-avatar img');if(image){const img=el('img');img.src=image.src;img.alt='';img.onerror=()=>img.remove();avatar.append(img);}
   const avatarLink=el('a','chat-person-avatar-link');avatarLink.href=page(userId);avatarLink.setAttribute('aria-label',name);avatarLink.append(avatar);
   header.append(avatarLink,link);const dismiss=el('button','chat-person-close','×');dismiss.type='button';dismiss.onclick=close;header.append(dismiss);popup.append(header);
   const actions=el('div','chat-person-actions');popup.append(actions);
   const action=(symbol,title,fn,danger=false)=>{const btn=el('button',danger?'danger-action':'',symbol+' '+title);btn.type='button';btn.onclick=async()=>{try{await fn();close();}catch(e){alert(label('عملیات انجام نشد.','Action failed.'));}};actions.append(btn);};
   action('↩',label('پاسخ','Reply'),()=>reply(info));
   action('@',label('اشاره','Mention'),()=>{if(info.input){info.input.value+=' @'+name+' ';info.input.focus();}});
   action('▣',label('کپی پیام','Copy message'),()=>navigator.clipboard.writeText(info.body||''));
   action('!',label('گزارش پیام','Report message'),async()=>{
     if(!backend?.user){location.href=window.StreamHubRoutes.page('login?next='+encodeURIComponent(location.href));return;}
     const reason=await window.StreamHubAsk(label('دلیل گزارش را بنویسید','Describe the issue'));
     if(reason?.trim())await backend.createReport({streamId,category:'chat_message',reason:('Message #'+info.id+' · '+name+' · '+reason).slice(0,2000)});
   });
   action('🎁',label('هدیه اشتراک','Gift subscription'),()=>window.StreamHubGiftPreview(name));
   if(own) action('×',label('حذف پیام','Delete message'),async()=>{if(await window.StreamHubAsk(label('پیام حذف شود؟','Delete message?'),'',true)){await backend.moderateChatMessage(info.id);row.remove();}},true);
   if(canModerate&&!own){
     action('◷',label('محدودیت موقت','Timeout'),async()=>{const n=Number(await window.StreamHubAsk(label('مدت به دقیقه','Minutes'),'10'));if(n>0&&n<=10080)await backend.timeoutChatUser(streamId,userId,n,'Chat moderation');});
     action('⊘',label('بن دائمی چت کانال','Ban from channel'),async()=>{if(await window.StreamHubAsk(label('بن دائمی چت کانال؟','Permanently ban from channel?'),'',true))await backend.banChatUser(streamId,userId);},true);
     action('×',label('حذف پیام','Delete message'),async()=>{if(await window.StreamHubAsk(label('پیام حذف شود؟','Delete message?'),'',true)){await backend.moderateChatMessage(info.id);row.remove();}},true);
   }
   if(admin&&!own){
     action('⊘',label('بن چت در همه کانال‌ها','Ban from all chats'),async()=>{if(await window.StreamHubAsk(label('بن دائمی همه چت‌ها؟','Permanently ban from all chats?'),'',true))await backend.banUserAllChats(userId);},true);
     action('⊗',label('مسدودسازی حساب','Ban account'),async()=>{if(await window.StreamHubAsk(label('حساب مسدود شود؟','Ban this account?'),'',true))await backend.adminAction('ban_account',null,{user_id:userId});},true);
   }
   document.body.append(popup);if(popup.showPopover){popup.setAttribute('popover','manual');popup.showPopover();}
   const r=anchor.getBoundingClientRect(),box=popup.getBoundingClientRect();
   popup.style.setProperty('left',Math.max(8,Math.min(r.left,innerWidth-box.width-8))+'px','important');
   popup.style.setProperty('top',Math.max(8,Math.min(r.bottom+6+box.height<innerHeight?r.bottom+6:r.top-box.height-6,innerHeight-box.height-8))+'px','important');
 }
 window.StreamHubChatActions={open,close,clearReply,reply};
 const prepareAvatars=()=>document.querySelectorAll('.chat-message-item .chat-avatar').forEach(node=>{
   node.tabIndex=0;node.setAttribute('role','button');node.setAttribute('aria-label',label('گزینه‌های کاربر','User actions'));
 });
 new MutationObserver(records=>{
   if(records.some(record=>[...record.addedNodes].some(node=>node.nodeType===1&&(node.matches('.chat-message-item,.chat-avatar')||node.querySelector('.chat-avatar')))))prepareAvatars();
 }).observe(document.documentElement,{childList:true,subtree:true});
 document.addEventListener('keydown',event=>{
   if(event.target.matches('.chat-message-item .chat-avatar')&&['Enter',' '].includes(event.key)){event.preventDefault();event.target.click();}
 });
 document.addEventListener('click',e=>{if(popup&&!popup.contains(e.target)&&!e.target.closest('.chat-user-trigger,.chat-user-menu-trigger,.chat-reply-trigger'))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();clearReply();}});
 window.StreamHubGiftPreview=name=>{
   document.getElementById('giftPreviewDialog')?.remove();
   const dialog=el('dialog','gift-preview');dialog.id='giftPreviewDialog';
   const x=el('button','gift-close','×');x.type='button';x.onclick=()=>dialog.close();dialog.append(x);
   dialog.append(el('div','gift-preview-mark','✦'),el('small','gift-eyebrow','STREAMHUB SUBSCRIPTIONS'),el('h2','',label('هدیه اشتراک','Gift a subscription')),el('p','',label('از جامعه ','Support ')+name));
   const perks=el('div','gift-perks');[label('نشان اختصاصی چت','Chat badge'),label('ایموجی اختصاصی','Exclusive emoji'),label('استیکر ویژه استریم','Channel stickers')].forEach(t=>perks.append(el('span','',t)));dialog.append(perks);
   const choices=el('div','gift-choices');let amount=1;
   const buy=el('button','gift-buy');buy.disabled=true;
   const update=()=>buy.textContent=label('خرید به‌زودی · ','Coming soon · ')+(amount*150000).toLocaleString(fa()?'fa-IR':'en-US')+label(' تومان',' toman');
   [1,5,10,25].forEach(n=>{const b=el('button',n===1?'active':'',String(n));b.type='button';b.onclick=()=>{amount=n;choices.querySelectorAll('button').forEach(v=>v.classList.toggle('active',v===b));update();};choices.append(b);});
   dialog.append(choices,buy);update();
   dialog.addEventListener('close',()=>dialog.remove());document.body.append(dialog);dialog.showModal();
 };
})();
