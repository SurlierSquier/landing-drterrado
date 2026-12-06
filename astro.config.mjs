// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Dominio de la web: subdominio de reproducIA (drterrado.reproducia.es redirige aquí)
  site: 'https://drterrado.reproducia.com',
  integrations: [
    sitemap({
      // Las páginas con noindex (aviso legal y enlaces) no deben estar en el sitemap
      filter: (page) => !page.includes('/aviso-legal') && !page.includes('/enlaces'),
      // Fecha de cada build, para que Google vuelva a pasar tras un cambio
      lastmod: new Date(),
    }),
  ],
});
