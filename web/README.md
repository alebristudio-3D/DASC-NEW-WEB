# DASC / Astro + Tailwind CSS + TypeScript

La ruta `/guia-de-ingreso/` ayuda a explorar por etapa e interes y conecta con admisiones. La consulta permite continuar sin carrera definida, revisar el mensaje y abrir WhatsApp de forma explicita. No registra prospectos ni reserva visitas. Alcance y siguientes integraciones en `docs/ORIENTACION-Y-ADMISIONES.md`.

`src/styles/readability.css` define la escala de lectura, espacios de tarjetas y superficies azul tinta sobre la marca #003399. El menu usa 15px en escritorio y 18px en movil, con grupos academicos desplegables en pantallas pequenas y estado de pagina actual. Las carreras mantienen su acento propio con superficies de lectura comunes.

`src/styles/layout-guards.css` unifica la geometria de los interiores migrados en movil, tablet y escritorio. `scripts/qa-site-layout.js` revisa las 34 paginas de contenido en cinco anchos, incluyendo desplegables abiertos; `scripts/check-anchors.mjs` valida los enlaces a secciones junto con la comprobacion de rutas y recursos.

La capa `src/styles/mobile.css` concentra los ajustes de móvil: controles táctiles, campos de 16px, menú con bloqueo de fondo, áreas seguras y coordinación de privacidad/comparador/WhatsApp. `scripts/qa-mobile-layout.js` y `scripts/qa-mobile-flows.js` revisan anchos de 320 a 430px y orientación horizontal contra el build local.

Las nueve carreras usan su color original con pares de contraste calculados. `src/lib/programTheme.ts` define la paleta por programa; el azul #003399 se mantiene en las páginas institucionales.

Educación Continua concentra los diez cursos en una sola página con desplegables y formularios de consulta. Las rutas de cursos previas redirigen a su ancla en esa página. El menú y el catálogo general muestran un único acceso a Educación Continua.

Sitio completo en Astro: inicio en `src/pages/index.astro` y 46 páginas internas mediante `src/pages/[...slug].astro`, `src/pages/404.astro` y el componente `InteriorPage`. Todas usan el layout compartido y el sistema oscuro. Las rutas canónicas terminan en `/`; los antiguos enlaces `.html` redirigen conservando consulta y fragmento.

El contenido real migrado vive en `src/content/pages/` y sus títulos, resúmenes, RVOE y dependencias están en `src/data/pages.json`. Los HTML sueltos de la raíz se archivaron en `.migration-source/pre-astro-root/` (fuera del despliegue). En `public/` quedan recursos, documentos y motores de herramientas, no páginas HTML.

`scripts/migrate-pages.mjs` permite repetir la importación desde el ZIP descomprimido en `.migration-source/`. Usa parsers HTML/CSS, aísla los estilos por página y conserva los scripts y datos de las herramientas. El build funciona con los archivos de `src/`, sin necesitar ese archivo histórico. `node scripts/check-links.mjs` valida enlaces y recursos después del build.

Requiere Node 22.19 o superior. Ejecutar `npm ci`, `npm run dev` y `npm run build`. La salida está en `dist/`. Usar `npm run preview` para revisar el build.

GitHub Pages: seleccionar Settings → Pages → GitHub Actions. El workflow `.github/workflows/deploy.yml` publica al hacer push a main o master y obtiene automáticamente dominio y subdirectorio del repositorio. `SITE_URL` y `BASE_PATH` permiten probar otra ubicación localmente.

`src/data/ofertaEducativa.ts` contiene 9 programas y 10 cursos con nombre, color, resumen, duración y RVOE extraídos de los interiores revisados. `npm run extract:data` regenera estos datos. Los recursos y PDF se conservan íntegros en `public/assets/`.

El inicio conserva `click_whatsapp`, `click_link` y `submit_lead_form`, sin parámetros de URL ni contenido de formularios y únicamente después del consentimiento. Se reutilizan las preferencias y páginas de privacidad revisadas. La analítica permanece desactivada hasta configurar un ID real y autorización institucional. Las páginas interiores conservan sus eventos y comportamiento existentes.

Componentes globales: `src/layouts/BaseLayout.astro`, `src/components/Navbar.astro`, `src/components/Footer.astro`. Estilos del inicio: `src/styles/global.css`.

## Accesos externos

- Aula Virtual: https://dasc.edu.mx/avirtual/login/index.php
- Consulta de calificaciones: https://dasc.edu.mx/integra/
