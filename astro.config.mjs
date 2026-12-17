import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marceloxf.dev',
  output: 'static',
  build: {
    inlineStylesheets: 'never'
  }
});
