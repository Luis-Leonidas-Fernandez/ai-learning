import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { fileURLToPath } from 'node:url';

const webRoot = fileURLToPath(new URL('.', import.meta.url));
const temasDir = fileURLToPath(new URL('../temas', import.meta.url));
const assetsDir = fileURLToPath(new URL('../assets', import.meta.url));

export default defineConfig({
  output: 'static',
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
  integrations: [
    starlight({
      title: 'AI Learning',
      description: 'Plataforma personal de estudio estructurado e investigación en inteligencia artificial.',
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Español',
          lang: 'es',
        },
      },
      pagefind: true,
      pagination: false,
      expressiveCode: {
        themes: ['github-dark'],
      },
      components: {
        Header: './src/components/Header.astro',
        PageTitle: './src/components/PageTitle.astro',
      },
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
      sidebar: [
        { label: 'Inicio', link: '/' },
        { label: 'Áreas académicas', link: '/areas/' },
        { label: 'Itinerario', link: '/itinerario/' },
        { label: 'Proyectos', link: '/proyectos/' },
      ],
    }),
  ],
  vite: {
    server: {
      fs: {
        strict: true,
        allow: [webRoot, temasDir, assetsDir],
      },
    },
  },
});
