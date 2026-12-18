import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ site: process.env.SITE_URL || 'https://dasc.edu.mx', base: process.env.BASE_PATH || '/', output: 'static', build: { format: 'directory' }, vite: { plugins: [tailwindcss()] } });
