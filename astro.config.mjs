import { defineConfig, sharpImageService } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';
import legacyHeadings from './src/lib/legacy-headings.mjs';
import { siteUrl } from './src/lib/site.ts';

export default defineConfig({
  site: siteUrl,
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [mdx()],
  image: { service: sharpImageService({ webp: { lossless: true } }) },
  markdown: {
    processor: unified({ remarkPlugins: [legacyHeadings], smartypants: false }),
    shikiConfig: {
      theme: 'github-dark-high-contrast',
      transformers: [
        {
          pre(node) {
            const language = this.options.lang.toUpperCase();
            node.properties.tabindex = 0;
            node.properties.role = 'region';
            node.properties['aria-label'] = language + ' code';
          },
        },
      ],
    },
  },
  vite: { plugins: [tailwindcss()] },
});
