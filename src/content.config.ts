import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}', generateId: ({ entry }) => entry.replace(/\.(md|mdx)$/i, '') }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    type: z.enum(['scenarios', 'tutorials', 'prompts', 'toolkit']),
    category: z.string().min(1),
    published: z.coerce.date(),
    updated: z.coerce.date(),
    cover: z.string().regex(/^\/images\/[a-z0-9-]+\.png$/),
    coverAlt: z.string().min(1),
    draft: z.boolean().default(false),
    demo: z.boolean().default(false),
    featured: z.boolean().default(false),
    verified: z.coerce.date(),
    sources: z.array(z.object({ label: z.string().min(1), url: z.url({ protocol: /^https$/ }) })).min(1),
    faq: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).min(1),
    prompts: z.array(z.object({ title: z.string().min(1), scenario: z.string().min(1), text: z.string().trim().min(1) })).default([]),
  }).refine((entry) => entry.updated >= entry.published, { path: ['updated'], message: '更新日期应等于或晚于发布日期' })
    .refine((entry) => !['prompts', 'toolkit'].includes(entry.type) || entry.prompts.length > 0, { path: ['prompts'], message: '提示词和工具箱文章须提供可复制的模板' }),
});
export const collections = { articles };
