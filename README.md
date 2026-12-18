# DASC Instituto Tecnologico Universitario

La version actual, exportada del proyecto publicado en Sites, esta en **`web/`**.
Es un sitio Astro + Tailwind CSS + TypeScript que funciona y se publica sin ChatGPT.

## Version actual

- Codigo: [`web/src`](web/src).
- Imagenes, fuentes y PDF: [`web/public`](web/public).
- Documentacion tecnica: [`web/README.md`](web/README.md).
- Orientacion y admisiones: [`web/docs/ORIENTACION-Y-ADMISIONES.md`](web/docs/ORIENTACION-Y-ADMISIONES.md).
- Fuente de la exportacion: commit Sites `26afa21825ca314ca339600299b2e1d6d20b5b78`.

Incluye los programas educativos, cursos concentrados en Educacion Continua,
herramientas de orientacion, guia de ingreso, paginas institucionales y ajustes
responsive. Las consultas preparan mensajes de WhatsApp; no registran prospectos,
pagos ni citas en un backend.

## Trabajar localmente

Requiere Node.js 22.19 o superior.

```bash
git clone https://github.com/alebristudio-3D/DASC-NEW-WEB.git
cd DASC-NEW-WEB/web
npm ci
npm run dev
```

Para generar y revisar la web:

```bash
npm run build
npm run preview
```

El resultado esta en `web/dist/`. Esa carpeta puede alojarse en un servicio de
archivos estaticos; no requiere WordPress ni iniciar sesion en ChatGPT.

## GitHub Pages

El workflow de `.github/workflows/deploy.yml` instala y compila `web/`, y publica
solo `web/dist/`. Obtiene automaticamente el dominio y el subdirectorio desde
GitHub Pages. Un push a `main` vuelve a publicar la web.

Direccion prevista: https://alebristudio-3d.github.io/DASC-NEW-WEB/

Para otro proveedor, configurar `SITE_URL` con el origen del dominio y `BASE_PATH`
con el subdirectorio (o `/` cuando se publique en la raiz).

No se incluyen dependencias instaladas, credenciales, archivos `.env` ni datos
privados de Sites. Conservar accesos, cambios y renovaciones bajo control de DASC.

## Version anterior

Los HTML y las carpetas `assets/`, `css/` y `js/` de la raiz se conservan como
version historica. **No son la web actual ni se publican mediante el workflow.**
Para cambios actuales, editar `web/`; no editar los HTML antiguos.

### Instrucciones historicas

La siguiente informacion corresponde unicamente a la version HTML anterior.

## Ejecutar localmente

```bash
python -m http.server 8000
```

Abrir: http://localhost:8000

## Estructura

- Páginas HTML independientes listas para GitHub Pages.
- Menú institucional responsive con submenús de Oferta educativa y Alumnos.
- Estilos principales en `css/site.css`.
- Comportamiento y medición en `js/site.js`.
- Documentos públicos en `assets/documents/`.

## Medición

Reemplazar placeholders en los HTML o definir antes de `js/site.js`:

- `G-XXXXXXXXXX`
- `GTM-XXXXXXX`

Eventos incluidos: `click_whatsapp`, `click_link`, `submit_lead_form`.

## Accesos externos

- Aula Virtual: https://dasc.edu.mx/avirtual/login/index.php
- Consulta de calificaciones: https://dasc.edu.mx/integra/
