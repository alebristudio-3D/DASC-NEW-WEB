async(page)=>{
 const shots=[];
 for(const [route,text]of [['curso-power-bi','Fecha ilustrativa'],['diseno-interactivo','Aulas inteligentes'],['nosotros','Vídeo de YouTube bloqueado.'],['oferta-educativa','Elige qué quieres']]){
  await page.setViewportSize({width:390,height:900});
  await page.goto('http://127.0.0.1:4321/'+route+'/',{waitUntil:'networkidle'});
  const necessary=page.getByRole('button',{name:'Solo necesarias',exact:true});if(await necessary.isVisible())await necessary.click();
  const target=page.getByText(text,{exact:false}).first();if(await target.count())await target.scrollIntoViewIfNeeded();
  await page.screenshot({path:'output/visual-'+route+'.png'});shots.push(route);
 }
 return shots;
}
