import { defineCollection, z } from "astro:content";

const toolsCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    category: z.string(),
    alternativeTo: z.string(),
    description: z.string(),
    url: z.string().url(),
  }),
});

export const collections = {
  tools: toolsCollection,
};
