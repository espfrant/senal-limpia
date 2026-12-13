import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const apps = defineCollection({
  loader: file('src/data/apps.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    category: z.enum([
      'Mensajería',
      'Navegación',
      'Correo y Alias',
      'Contraseñas',
      'Notas y Foco',
      'Red y DNS',
      'Fotos y Mapas',
    ]),
    tagline: z.string(),
    description: z.string(),
    replaces: z.array(z.string()),
    platforms: z.array(z.string()),
    openSource: z.boolean(),
    license: z.string(),
    privacyHighlight: z.string(),
    url: z.string().url(),
  }),
});

const guias = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guias' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    level: z.enum(['Básico', 'Intermedio', 'Avanzado']),
    readMinutes: z.number().int().positive(),
    order: z.number().int().positive(),
  }),
});

const recomendaciones = defineCollection({
  loader: file('src/data/recomendaciones.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    kind: z.enum(['Libro', 'Recurso', 'Ensayo', 'Proyecto']),
    summary: z.string(),
    whyItMatters: z.string(),
    url: z.string().url(),
    challengeTitle: z.string(),
    challengeAction: z.string(),
    challengeMetric: z.string(),
  }),
});

const lecturas = defineCollection({
  loader: file('src/data/lecturas.json'),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    author: z.string(),
    year: z.number().int(),
    format: z.enum(['Libro', 'Ensayo', 'Manifiesto', 'Investigación']),
    topic: z.enum(['Minimalismo', 'Privacidad', 'Atención', 'Cultura Digital']),
    language: z.enum(['ES', 'EN']),
    readingTime: z.string(),
    summary: z.string(),
    keyTakeaway: z.string(),
    url: z.string().url(),
  }),
});

export const collections = { apps, guias, recomendaciones, lecturas };
