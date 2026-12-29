import { satteri } from '@astrojs/markdown-satteri'
import { defineConfig } from 'astro/config'
import { markdownLinks } from './plugins/markdown-links.mjs'

export default defineConfig({
  site: 'https://christians-blog.pflugradts.de',
  trailingSlash: 'always',
  build: { format: 'directory' },
  markdown: {
    processor: satteri({ mdastPlugins: [markdownLinks] }),
    shikiConfig: {
      themes: { light: 'github-light-default', dark: 'github-dark-default' },
      defaultColor: false,
    },
  },
})
