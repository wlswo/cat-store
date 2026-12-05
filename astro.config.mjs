import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// wlswo.me 는 wlswo.github.io 의 사용자 도메인이라, 이 저장소(cat-store)는 wlswo.me/cat-store 로 서비스된다.
export default defineConfig({
  site: 'https://wlswo.me',
  base: '/cat-store',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
