// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Dominio de la web: subdominio de reproducIA (drterrado.reproducia.es redirige aquí)
  site: 'https://drterrado.reproducia.com',
  integrations: [sitemap()],
});
