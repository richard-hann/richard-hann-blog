import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      // Running number of the post, oldest = 1.
      plate: z.number().int().positive(),
      topics: z.array(z.string()).default([]),
      excerpt: z.string().default(''),
      cover: image().optional(),
      coverAlt: z.string().default(''),
      // True when the cover image also appears inside the text.
      coverInBody: z.boolean().default(false),
      // Address of the post on the old WordPress blog, kept for redirects.
      wpUrl: z.string().url().optional(),
    }),
});

export const collections = { posts };
