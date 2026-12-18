import safeParser from 'postcss-safe-parser';
import {parseHTML} from 'linkedom';

// Preserve layout and visibility rules; the shared theme owns every painted surface.
const paint=/^(?:color|background(?:-.+)?|border(?:-(?:top|right|bottom|left|inline|block))?-color|text-shadow|box-shadow|-webkit-text-fill-color|-webkit-text-stroke(?:-color)?|background-clip|mix-blend-mode|opacity)$/i;
export function layoutOnlyCss(css:string){
 const root=safeParser(css);
 root.walkDecls(decl=>{if(paint.test(decl.prop))decl.remove();});
 return root.toString();
}
export function normalizeInlineAppearance(html:string){
 const {document}=parseHTML(`<html><body>${html}</body></html>`);
 document.querySelectorAll('link[rel=stylesheet],style').forEach(element=>element.remove());
 for(const element of document.querySelectorAll('[style]')){
  const css=safeParser(`x{${element.getAttribute('style')}}`);
  css.walkDecls(decl=>{if(paint.test(decl.prop))decl.remove();});
  const rule=css.first;
  if(rule?.type==='rule')element.setAttribute('style',rule.nodes.map(node=>node.toString()).join(';'));
 }
 return document.body.innerHTML;
}
