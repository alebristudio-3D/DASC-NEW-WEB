const catalog=document.querySelector<HTMLElement>('[data-catalog]');
if(catalog){
 const input=catalog.querySelector<HTMLInputElement>('#program-search')!;
 const filters=Array.from(catalog.querySelectorAll<HTMLButtonElement>('[data-filter]'));
 const cards=Array.from(catalog.querySelectorAll<HTMLElement>('.program-card'));
 const status=catalog.querySelector<HTMLElement>('[data-catalog-status]')!;
 const clear=catalog.querySelector<HTMLButtonElement>('[data-clear-search]')!;
 const empty=catalog.querySelector<HTMLElement>('[data-catalog-empty]')!;
 const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('es').trim();
 let category='Todos';
 function filter(){const terms=normalize(input.value).split(/\s+/).filter(Boolean);let count=0;for(const card of cards){card.hidden=(category!=='Todos'&&card.dataset.category!==category)||!terms.every(term=>normalize(card.dataset.search||'').includes(term));if(!card.hidden)count++;}status.textContent=`${count} ${count===1?'resultado':'resultados'}`;empty.hidden=count!==0;clear.hidden=!input.value;}
 input.addEventListener('input',filter);
 filters.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter!;filters.forEach(other=>{const active=button===other;other.classList.toggle('selected',active);other.setAttribute('aria-pressed',String(active));});filter();}));
 clear.addEventListener('click',()=>{input.value='';filter();input.focus();});
 catalog.querySelector('[data-reset-catalog]')?.addEventListener('click',()=>{input.value='';filters[0].click();input.focus();});
 const selected=new Map<string,string>();
 const checks=Array.from(catalog.querySelectorAll<HTMLInputElement>('[data-compare-slug]'));
 const tray=catalog.querySelector<HTMLElement>('[data-comparison-tray]')!;
 const chips=catalog.querySelector<HTMLElement>('[data-comparison-chips]')!;
 const link=catalog.querySelector<HTMLAnchorElement>('[data-open-comparison]')!;
 const target=link.getAttribute('href')!;
 function update(){
  checks.forEach(check=>{check.checked=selected.has(check.dataset.compareSlug!);check.disabled=selected.size===3&&!check.checked;});
  tray.hidden=selected.size===0;document.body.classList.toggle('comparison-active',selected.size>0);
  catalog!.querySelector('[data-comparison-count]')!.textContent=`${selected.size} de 3 carreras`;
  chips.replaceChildren();
  selected.forEach((name,slug)=>{const li=document.createElement('li');const text=document.createElement('span');text.textContent=name;const remove=document.createElement('button');remove.type='button';remove.setAttribute('aria-label',`Quitar ${name}`);remove.title=`Quitar ${name}`;remove.append(catalog!.querySelector<HTMLTemplateElement>('[data-remove-icon]')!.content.cloneNode(true));remove.addEventListener('click',()=>{const fallback=checks.find(check=>check.dataset.compareSlug===slug);selected.delete(slug);update();if(fallback?.closest<HTMLElement>('.program-card')?.hidden)input.focus();else fallback?.focus();});li.append(text,remove);chips.append(li);});
  link.href=target+'?programs='+encodeURIComponent([...selected.keys()].join(','));
  status.textContent=selected.size?`${selected.size} carreras seleccionadas para comparar`:`${cards.filter(c=>!c.hidden).length} resultados`;
 }
 checks.forEach(check=>check.addEventListener('change',()=>{const slug=check.dataset.compareSlug!;if(check.checked&&selected.size<3)selected.set(slug,check.dataset.compareName!);else selected.delete(slug);update();}));
 catalog.querySelector('[data-clear-comparison-tray]')?.addEventListener('click',()=>{selected.clear();update();input.focus();});
 new ResizeObserver(()=>document.documentElement.style.setProperty('--comparison-height',`${tray.hidden?0:tray.offsetHeight}px`)).observe(tray);
}
