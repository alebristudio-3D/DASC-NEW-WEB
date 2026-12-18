const host=document.querySelector<HTMLElement>('[data-orientation]');
if(host){
 const stage=host.querySelector<HTMLSelectElement>('#study-stage')!;
 const interest=host.querySelector<HTMLSelectElement>('#study-interest')!;
 const options=Array.from(host.querySelectorAll<HTMLElement>('[data-orientation-option]'));
 const status=host.querySelector<HTMLElement>('[data-orientation-status]')!;
 const render=()=>{
  const course=stage.value==='curso';
  interest.disabled=course;
  let count=0;
  options.forEach(option=>{const visible=option.dataset.stage===(stage.value==='trabajo'?'grado':stage.value)&&(course||interest.value==='todos'||option.dataset.topic===interest.value);option.hidden=!visible;if(visible)count++;});
  host.querySelector<HTMLElement>('[data-work-context]')!.hidden=stage.value!=='trabajo';
  host.querySelector<HTMLElement>('[data-course-context]')!.hidden=!course;
  host.querySelector<HTMLElement>('[data-orientation-empty]')!.hidden=count>0;
  status.textContent=`${count} ${count===1?'opción para explorar':'opciones para explorar'}.`;
 };
 stage.addEventListener('change',render);interest.addEventListener('change',render);render();
}
