import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://matiasnavio.site',
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: {
    build: {
      // Without real targets the CSS minifier (Lightning CSS) assumes "esnext" and folds
      // animation-timeline / animation-range into the `animation` shorthand, which current
      // browsers reject, silently killing every scroll-driven animation in production.
      cssTarget: ['chrome115', 'edge115', 'firefox128', 'safari17.4'],
    },
  },
});
