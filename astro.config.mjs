import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import rehypeFigure from './plugins/rehype-figure.mjs';

export default defineConfig({
  site: 'https://richardhann.com',
  trailingSlash: 'always',
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeFigure],
    }),
  },
});
