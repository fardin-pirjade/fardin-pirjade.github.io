import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file in src/content/projects = one project card + one detail page.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    where: z.string(), // e.g. "Vayugna Labs internship", "Personal project"
    summary: z.string(), // one-line outcome shown on the card
    tech: z.string(),
    cats: z.array(z.enum(['iot', 'pcb', 'robotics', 'medtech', 'radio'])),
    featured: z.boolean().default(false), // double-width card on the home page
    order: z.number().default(100), // lower = earlier
    photoHint: z.string().default('project photo'), // shown until a cover photo is added
    cover: z.string().optional(), // e.g. /images/projects/air-quality-monitor/cover.webp
    coverAlt: z.string().optional(),
    // Optional demo video. `frame` = second shown on the card when there is no cover photo.
    video: z
      .object({ src: z.string(), caption: z.string().optional(), frame: z.number().default(1) })
      .optional(),
    // Short label shown on the card photo, e.g. "Regional winner 2026".
    badge: z.string().optional(),
    // Highlighted achievement panel on the detail page.
    award: z
      .object({
        kicker: z.string(),
        title: z.string(),
        text: z.string(),
        images: z.array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
      })
      .optional(),
    gallery: z
      .array(z.object({ src: z.string(), caption: z.string().optional() }))
      .default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

export const collections = { projects };
