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
    // Datos para la página de caso de estudio
    intro: z.string().optional(),
    client: z.string().optional(),
    disciplines: z.string().optional(),
    // Previsualizador: pestañas (p. ej. Antes / Ahora) con estados de la UI
    preview: z
      .object({
        caption: z.string().optional(),
        tabs: z.array(
          z.object({
            label: z.string(),
            states: z.array(
              z.object({
                label: z.string(),
                caption: z.string().optional(),
                image: z.string().optional(),
                device: z.enum(['mobile', 'desktop']).default('mobile'),
              }),
            ),
          }),
        ),
      })
      .optional(),
    related: z.array(z.object({ label: z.string(), url: z.string() })).optional(),
  }),
});

export const collections = { blog, proyectos };
