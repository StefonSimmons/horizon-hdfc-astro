import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
    // SSR primarily. SSG where prerender is true
    output: 'server',
    adapter: vercel({
        webAnalytics: {
            enabled: false,
          }
    })
});
