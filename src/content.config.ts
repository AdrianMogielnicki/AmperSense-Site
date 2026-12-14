import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    summary: z.string(),
    section: z.enum(['start', 'configuration', 'protocols', 'advanced', 'help', 'comparisons']),
    order: z.number(),
    updated: z.string().default('2026-12-13'),
  }),
});

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tutorials' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    summary: z.string(),
    protocol: z.enum(['BLE', 'MQTT', 'BLE & MQTT']),
    difficulty: z.enum(['Beginner', 'Intermediate', 'Początkujący', 'Średniozaawansowany']),
    hardware: z.array(z.string()),
    widgets: z.array(z.string()),
    order: z.number(),
    updated: z.string().default('2026-12-13'),
  }),
});

export const collections = { docs, tutorials };
