type Payload = Record<string, string>;
declare global { interface Window { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void; DASCPrivacy?: { analyticsAllowed: () => boolean }; } }
function track(event: string, payload: Payload) {
  if (!window.DASCPrivacy?.analyticsAllowed()) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({event,...payload});
  window.gtag?.('event',event,payload);
}
document.addEventListener('click', event => {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a');
  if(!link) return;
  const target = new URL(link.href,location.href);
  track(/^(wa.me|api.whatsapp.com)$/.test(target.hostname) ? 'click_whatsapp' : 'click_link', {click_label:link.dataset.track || link.textContent?.trim().slice(0,90) || link.getAttribute('aria-label') || '',click_url:target.protocol === 'tel:' || target.protocol === 'mailto:' ? target.protocol : target.origin + target.pathname,page_path:location.pathname});
});
document.addEventListener('submit',event => {const form = event.target as HTMLFormElement;track('submit_lead_form',{form_name:form.name || form.id || 'lead_form',page_path:location.pathname});});
export {};
