import {parseHTML} from 'linkedom';
export function extractPlan(html:string){
 const {document}=parseHTML(`<html><body>${html}</body></html>`);
 const plan=document.querySelector('#plan-estudios,#dasc-di-plan');
 if(!plan)return {html,plan:null};
 const panels=Array.from(plan.querySelectorAll('[role=tabpanel]'));
 const modules=Array.from(plan.querySelectorAll('details'));
 const fallback=Array.from(plan.querySelectorAll('noscript article'));
 const nodes=panels.length?panels:modules.length?modules:fallback;
 const groups=nodes.map((node,index)=>({id:node.id||`plan-periodo-${index+1}`,title:node.querySelector('summary strong,.dasc-di-semester-label,h3')?.textContent.trim()||`Periodo ${index+1}`,subjects:Array.from(node.querySelectorAll('li')).map(li=>li.textContent.trim()),subtitle:node.querySelector('.dasc-di-semester-title')?.textContent.trim()||''})).filter(group=>group.subjects.length);
 if(!groups.length)return {html,plan:null};
 const data={id:plan.id,title:plan.querySelector('h2')?.textContent.trim()||'Plan de estudios',description:plan.querySelector('.dasc-section-lead')?.textContent.trim()||'',groups,pdf:plan.querySelector('a[href$=".pdf"]')?.getAttribute('href')||null};
 plan.replaceWith(document.createTextNode('___STUDY_PLAN___'));
 return {html:document.body.innerHTML,plan:data};
}
