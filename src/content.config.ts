import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Projects: one Markdown file per project in src/content/work.
// The file name becomes the URL: intellilib.md → /work/intellilib/
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(240),
      context: z.enum(['employment', 'internship', 'personal', 'research']),
      /** Shown on cards, e.g. "Internship · CodSoft". */
      contextLabel: z.string(),
      role: z.string(),
      period: z.string().optional(),
      stack: z.array(z.string()).min(1),
      /** Only numbers you can explain in an interview. */
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
      badge: z.string().optional(),
      pdf: z.url().optional(),
      pdfLabel: z.string().default('Full write-up (PDF)'),
      repo: z.url().optional(),
      live: z.url().optional(),
      cover: image().optional(),
      featured: z.boolean().default(false),
      order: z.number().int(),
      draft: z.boolean().default(false),
    }),
});

export const collections = { work };
