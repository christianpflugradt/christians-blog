import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const generateId = ({ entry }: { entry: string }) => entry.split("/")[0];

const posts = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/posts", generateId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.date(),
      updated: z.date(),
      category: z.string(),
      tags: z.array(z.string()),
      description: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: "*/index.md", base: "./src/content/pages", generateId }),
  schema: z.object({
    title: z.string(),
    updated: z.date(),
    parent: z.string().optional(),
  }),
});

export const collections = { posts, pages };
