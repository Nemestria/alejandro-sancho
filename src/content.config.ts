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
    // Hidden from the site (card and case page) until it has real material.
    oculto: z.boolean().default(false),
    // Tool keys from i18n/ui.ts TOOLS, shown as logos on the card.
    tools: z.array(z.string()).optional(),
    resumen: tri,
  }),
});

export const collections = { trabajo };
