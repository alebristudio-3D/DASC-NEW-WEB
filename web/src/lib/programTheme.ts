const rgb=(hex:string)=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
const hex=(values:number[])=>'#'+values.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const shade=(color:string,factor:number)=>hex(rgb(color).map(v=>v*factor));
const light=(color:string,factor:number)=>hex(rgb(color).map(v=>v+(255-v)*factor));
const luminance=(color:string)=>rgb(color).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
export function programTheme(accent?:string){
 if(!accent||!/^#[\da-f]{6}$/i.test(accent))return undefined;
 const foreground=1.05/(luminance(accent)+.05)>=4.5?'#ffffff':'#000000';
 return `--brand-color:${accent};--hero-on:${foreground};--surface-page:${shade(accent,.26)};--surface-section:${shade(accent,.32)};--surface-panel:#10243d;--surface-raised:#1b3554;--control-border:${light(accent,.6)}`;
}
