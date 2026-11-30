import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Site wall-clock time, without zone: "2026-10-30T04:46:03" */
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/),
      image: image(),
      /** May contain <br> */
      excerpt: z.string(),
      /** Responsive variant of the article header; each one copies a template of the original site. */
      variant: z.enum(['actual', 'clasico', 'junio', 'mayo', 'primero']).default('actual'),
      /** The original article does not print its title. */
      hideTitle: z.boolean().default(false),
      /** 16px body text instead of 18px. */
      smallText: z.boolean().default(false),
      /** Extra space between list items. */
      looseLists: z.boolean().default(false),
    }),
});

export const collections = { posts };
