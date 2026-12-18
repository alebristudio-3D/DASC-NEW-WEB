function watchPrivacy(){
 const banner=document.querySelector<HTMLElement>('.privacy-banner');
 if(!banner)return false;
 new ResizeObserver(()=>document.documentElement.style.setProperty('--privacy-height',`${banner.hidden?0:Math.ceil(banner.getBoundingClientRect().height)}px`)).observe(banner);
 return true;
}
if(!watchPrivacy()){
 const observer=new MutationObserver(()=>{if(watchPrivacy())observer.disconnect();});
 observer.observe(document.body,{childList:true});
}

const floatingContact=document.querySelector<HTMLElement>('.whatsapp');
if(floatingContact){
 let pending=false;
 const updateContact=()=>{
  pending=false;
  const floating=floatingContact.getBoundingClientRect();
  const overlaps=window.matchMedia('(max-width:1199px)').matches &&
   Array.from(document.querySelectorAll<HTMLElement>('main a,main button,main input,main select,main textarea,main summary,footer a')).some(control=>{
    if(!control.checkVisibility({checkVisibilityCSS:true}))return false;
    return Array.from(control.getClientRects()).some(rect=>rect.left<floating.right+8&&rect.right>floating.left-8&&rect.top<floating.bottom+8&&rect.bottom>floating.top-8);
   });
  floatingContact.toggleAttribute('data-control-overlap',overlaps);
 };
 const scheduleContact=()=>{if(!pending){pending=true;requestAnimationFrame(updateContact);}};
 window.addEventListener('scroll',scheduleContact,{passive:true});
 window.addEventListener('resize',scheduleContact,{passive:true});
 document.addEventListener('focusin',scheduleContact);
 document.addEventListener('focusout',scheduleContact);
 new ResizeObserver(scheduleContact).observe(document.body);
 scheduleContact();
}
