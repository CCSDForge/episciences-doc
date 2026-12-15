import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        // Optional entry for the "Recently updated" block on the homepage
        // (see src/components/DocNews.astro). Only set it for changes worth
        // announcing, not for typo fixes.
        news: z
          .object({
            date: z.coerce.date(),
            // "new" for a new page, "updated" for a significant update of an existing one
            type: z.enum(["new", "updated"]).default("new"),
            summary: z.string(),
          })
          .optional(),
      }),
    }),
  }),
};
