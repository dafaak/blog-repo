import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Colección 1: Escritos (Ensayos, reflexiones cotidianas y crónicas)
const escritos = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/escritos' }),
    schema: ({ image }) =>
        z.object({
            title: z.string().min(3, 'El título debe tener al menos 3 caracteres'),
            description: z
                .string()
                .max(240, 'El extracto no debe superar los 240 caracteres'),
            pubDate: z.coerce.date(),
            updatedDate: z.coerce.date().optional(),
            category: z
                .enum(['Ensayo', 'Cotidiano', 'Reflexión', 'Crónica'])
                .default('Ensayo'),
            heroImage: image(),
            heroImageAlt: z.string().default('Fotografía del escrito'),
            featured: z.boolean().default(false),
            draft: z.boolean().default(false),
            tags: z.array(z.string()).default([]),
        }),
});

// Colección 2: Lecturas (Reseñas, notas de libros y citas)
const lecturas = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/lecturas' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            author: z.string(),
            description: z.string().max(240),
            pubDate: z.coerce.date(),
            category: z
                .enum(['Filosofía', 'Literatura', 'Ensayo', 'Técnico', 'Otros'])
                .default('Filosofía'),
            coverImage: image().optional(),
            rating: z.number().min(1).max(5).optional(),
            featuredQuote: z.string().optional(),
            draft: z.boolean().default(false),
        }),
});

export const collections = { escritos, lecturas };