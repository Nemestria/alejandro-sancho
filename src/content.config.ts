import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tri = z.object({ es: z.string(), en: z.string(), ca: z.string() });

// Case studies. Body is written in Spanish first (DRAFT until the user rewrites it).
const trabajo = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/trabajo' }),
  schema: z.object({
    title: z.string(),
    orden: z.number(),
    disciplina: z.enum(['3d', 'web', 'diseno']),
    tags: z.array(z.string()),
    img: z.string().optional(),
    url: z.string().url().optional(),
    resumen: tri,
  }),
});

export const collections = { trabajo };
