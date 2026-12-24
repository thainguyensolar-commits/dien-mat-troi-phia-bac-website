import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://dienmattroiphiabac.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' }
});
