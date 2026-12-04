import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts del blog: cada archivo .md en src/content/blog es un post.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Proyectos: cada archivo .md en src/content/proyectos es un proyecto.
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.coerce.number().optional(),
    role: z.string().optional(),
    link: z.string().optional(),
    cover: z.string().optional(),
    order: z.coerce.number().default(0),
  }),
});

export const collections = { blog, proyectos };
