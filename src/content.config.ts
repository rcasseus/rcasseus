import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const facts = z.array(z.tuple([z.string(), z.string()]));

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    intro: z.string(), // **double asterisks** highlight a phrase
    seo: z.object({ title: z.string(), description: z.string() }),
    facts,
    summary: z.object({ role: z.string(), problem: z.string(), outcome: z.string() }),
    // How the project appears on the home page
    card: z.object({
      name: z.string(),
      facts,
      result: z.string(),
      image: z.string(),
      alt: z.string(),
      tone: z.enum(['paper', 'mint', 'dark']).default('paper'),
    }),
  }),
});

export const collections = { work };
