import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    year: z.number().int().optional(),
    featured: z.boolean().default(false),
    featuredOrder: z.number().int().nonnegative().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    video: z.string().optional(),
    mediaPosition: z.string().default('center'),
  }),
});

const yearInReview = defineCollection({
  loader: glob({
    base: './src/content/year-in-review',
    pattern: 'year-in-review-*.md',
  }),
  schema: z.object({}),
});

export const collections = { projects, yearInReview };
