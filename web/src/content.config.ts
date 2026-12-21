import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const temas = defineCollection({
  loader: glob({
    base: '../temas',
    pattern: ['**/index.{md,mdx}', '!**/_*/**', '!**/node_modules/**'],
  }),
  schema: z.object({
    title: z.string(),
    tema_id: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { temas };
