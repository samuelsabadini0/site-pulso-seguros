// @ts-check
import { defineConfig } from 'astro/config';

// Publicado no GitHub Pages: https://samuelsabadini0.github.io/site-pulso-seguros/
// Para um domínio próprio, troque `site` e remova `base`.
export default defineConfig({
  site: 'https://samuelsabadini0.github.io',
  base: '/site-pulso-seguros',
  server: { port: 4321 },
});
