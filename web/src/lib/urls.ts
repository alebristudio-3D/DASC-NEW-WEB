export const url = (path = '') => {
  let clean = path.replace(/^\//, '').replace(/^index\.html/, '').replace(/\.html(?=[?#]|$)/, '/');
  const course=clean.match(/^(curso-[a-z0-9-]+)\/?(?:\?([^#]*))?(?:#.*)?$/);
  if(course)clean='educacion-continua/'+(course[2]?'?'+course[2]:'')+'#'+course[1];
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${clean}`;
};
export const whatsapp = 'https://wa.me/522223606438?text=Hola%20DASC%2C%20quiero%20informaci%C3%B3n%20sobre%20su%20oferta%20educativa.';
export const alumnos = [
  ['Aula Virtual', 'https://dasc.edu.mx/avirtual/login/index.php'],
  ['Consulta de calificaciones', 'https://dasc.edu.mx/integra/'],
] as const;
