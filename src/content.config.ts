import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const sections = z.record(z.string(), z.array(z.string().min(20)).min(1));

const article = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().min(30),
  location: z.string().optional(),
  dateLabel: z.string().optional(),
  role: z.string().optional(),
  born: z.string().optional(),
  died: z.string().optional(),
  sections,
});

const period = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  range: z.string(),
  intro: z.array(z.string()).min(1),
  background: z.array(z.string()).min(1),
  developments: z.array(z.string()).min(3),
  milestones: z.array(z.object({ y: z.string(), t: z.string() })).min(3),
});

const theme = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  intro: z.array(z.string()).min(1),
});

const make = (dir: string, item: z.ZodTypeAny) =>
  defineCollection({
    loader: glob({ pattern: '*.json', base: `./src/content/${dir}` }),
    schema: z.object({ lang: z.enum(['en', 'id']), items: z.array(item).min(1) }),
  });

export const collections = {
  civilizations: make('civilizations', article),
  events: make('events', article),
  figures: make('figures', article),
  periods: make('periods', period),
  themes: make('themes', theme),
};
