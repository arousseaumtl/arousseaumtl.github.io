import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const date = z.string().or(z.date()).transform((val) => new Date(val));

export const collections = {
  jobs: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
    schema: z.object({
      role: z.string().optional(),
      organization: z.string(),
      orgURL: z.string().url().optional(),
      from: date,
      to: date.optional(),
    }),
  }),
};
